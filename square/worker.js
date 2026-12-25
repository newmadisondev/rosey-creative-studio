/* Opens a Square payment page for the basket on the website. Runs as a Cloudflare Worker.
   Prices, tax and stock come from Square, never from the visitor's browser.
   Items are matched by SKU: p|tote, p|rose-tee|M, e|sp-jan|2027-01-14.
   Secrets and settings are listed in README.md. */
const VERSION='2026-12-16';
class Problem extends Error{ constructor(status,text){super(text);this.status=status} }

const square=async(env,path,body)=>{
  const host=env.SQUARE_ENV==='production'?'https://connect.squareup.com':'https://connect.squareupsandbox.com';
  const r=await fetch(host+path,{method:'POST',headers:{Authorization:`Bearer ${env.SQUARE_TOKEN}`,'Square-Version':VERSION,'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok){console.error('Square',path,r.status,JSON.stringify(d.errors));throw new Problem(502,'Payment could not open.')}
  return d;
};
/* Every page of results, because Square returns them in batches. */
const pages=async(env,path,body,field)=>{
  const out=[]; let cursor;
  do{const d=await square(env,path,cursor?{...body,cursor}:body);out.push(...(d[field]||[]));cursor=d.cursor}while(cursor);
  return out;
};
/* Stock by variation id. Items that Square does not track are left out, meaning no limit. */
const counts=async(env,ids)=>{
  const found={};
  for(let i=0;i<ids.length;i+=100)
    for(const c of await pages(env,'/v2/inventory/counts/batch-retrieve',{catalog_object_ids:ids.slice(i,i+100),location_ids:[env.SQUARE_LOCATION],states:['IN_STOCK']},'counts'))found[c.catalog_object_id]=Number(c.quantity);
  return found;
};

const stockLeft=async env=>{
  const found=await Promise.all(['e|','p|'].map(x=>pages(env,'/v2/catalog/search',{object_types:['ITEM_VARIATION'],query:{prefix_query:{attribute_name:'sku',attribute_prefix:x}}},'objects'))), vars=found.flat();
  const n=await counts(env,vars.map(v=>v.id)), left={};
  for(const v of vars)if(v.id in n)left[v.item_variation_data.sku]=Math.max(0,n[v.id]);
  return{left};
};

const checkout=async(env,b)=>{
  const ok=Array.isArray(b?.lines)&&b.lines.length>0&&b.lines.length<=30&&b.lines.every(l=>typeof l?.sku==='string'&&/^[ep]\|[\w|-]{1,80}$/.test(l.sku)&&Number.isInteger(l.n)&&l.n>0&&l.n<=20);
  if(!ok||new Set(b.lines.map(l=>l.sku)).size!==b.lines.length)throw new Problem(400,'Something in the basket did not look right.');
  const vars=await pages(env,'/v2/catalog/search',{object_types:['ITEM_VARIATION'],query:{set_query:{attribute_name:'sku',attribute_values:b.lines.map(l=>l.sku)}}},'objects');
  const by=Object.fromEntries(vars.map(v=>[v.item_variation_data.sku,v]));
  const n=await counts(env,vars.map(v=>v.id));
  for(const l of b.lines){
    const v=by[l.sku]; if(!v)throw new Problem(409,'One of these items is not for sale online yet.');
    if(v.id in n&&n[v.id]<l.n)throw new Problem(409,n[v.id]>0?`Only ${n[v.id]} left of one of these. Please lower the number.`:'One of these just sold out.');
    if(v.item_variation_data.price_money?.amount!==l.price)throw new Problem(409,'A price just changed. Please refresh the page.');
  }
  const text=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
  const email=text(b.email,255), ship=b.ship===true&&b.lines.some(l=>l.sku.startsWith('p|'));
  const d=await square(env,'/v2/online-checkout/payment-links',{
    idempotency_key:crypto.randomUUID(),
    order:{location_id:env.SQUARE_LOCATION,line_items:b.lines.map(l=>({catalog_object_id:by[l.sku].id,quantity:String(l.n)})),pricing_options:{auto_apply_taxes:true}},
    checkout_options:{redirect_url:env.SITE_URL+'?paid=1',ask_for_shipping_address:ship,...(ship?{shipping_fee:{name:'Shipping',charge:{amount:Number(env.SHIPPING_CENTS),currency:'USD'}}}:{})},
    ...(email?{pre_populated_data:{buyer_email:email}}:{}),
    payment_note:[ship?'SHIP':'Pickup or class',text(b.name,100),text(b.phone,40)].filter(Boolean).join(', ')
  });
  if(!d.payment_link?.url)throw new Problem(502,'Payment could not open.');
  return{url:d.payment_link.url};
};

export default { async fetch(req,env){
  const origin=new URL(env.SITE_URL).origin;
  const head={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET, POST','Cache-Control':'no-store',Vary:'Origin'};
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:head});
  try{
    if(req.method==='GET')return Response.json(await stockLeft(env),{headers:head});
    if(req.method!=='POST')throw new Problem(405,'Not allowed.');
    if(req.headers.get('Origin')!==origin)throw new Problem(403,'Not allowed.');
    return Response.json(await checkout(env,await req.json().catch(()=>null)),{headers:head});
  }catch(e){
    if(!(e instanceof Problem))console.error(e);
    return Response.json({error:e instanceof Problem?e.message:'Payment could not open.'},{status:e.status||500,headers:head});
  }
}};
