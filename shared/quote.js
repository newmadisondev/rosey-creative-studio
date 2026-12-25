/* Pick your shirts: browse supplier styles, fill the quote half of the basket, submit it for a quote.
   Nothing here is a purchase. Prices come from Maryrose. */
{
const C=window.ROSEY_CART, B=window.ROSEY_BLANKS, R=window.ROSEY, {X,drawer,box,shapes,say}=C;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const store='rosey-quote'; let picks=[];
/* a pick is {no,color,sizes:{M:4},note} from the list, or {other,from,color,note} for anything else */
const style=p=>B.styles.find(s=>s.no==p.no), renamed={3001:'BC3001',3719:'BC3719',C112:'C402'};
try{picks=JSON.parse(localStorage.getItem(store))||[]}catch{}
picks=Array.isArray(picks)?picks.filter(p=>p&&(p.other||style(p.no in renamed?Object.assign(p,{no:renamed[p.no]}):p))):[];
const keep=()=>{try{localStorage.setItem(store,JSON.stringify(picks))}catch{} C.save()};

/* a color is [name, one to three shades, [photos], [sizes, when it comes in fewer]] */
const hue=(s,c)=>s.colors.find(h=>h[0]==c);
const paint=(s,c)=>(hue(s,c)?.[1]||'#cccccc').match(/.{7}/g);
const draw=(s,c)=>{const[a,b=a]=paint(s,c),light=parseInt(a.slice(1,3),16)>205&&parseInt(a.slice(3,5),16)>195;
  return`<svg viewBox="0 0 200 200" aria-hidden="true"${light?' class="light"':''}>${shapes[s.shape](a,b)}</svg>`};
/* SanMar's photo when the color has one, our drawing when it does not or the photo fails to load */
const art=(s,c,big,n=0)=>{const f=hue(s,c)?.[2][n];
  return f?`<img src="${big?B.photos:B.photos.replace('mresjpg','catl')}${f}" alt=""${big==0?' loading="lazy"':''} width="300" height="450" data-no="${s.no}" data-c="${esc(c)}">`:draw(s,c)};
addEventListener('error',e=>{const d=e.target.dataset;if(e.target.tagName=='IMG'&&d.no)e.target.outerHTML=draw(B.styles.find(s=>s.no==d.no),d.c)},true);
const dot=(s,c)=>{const[a,b=a,d]=paint(s,c);return d?`background:linear-gradient(135deg,${a} 40%,${b} 40% 65%,${d} 65%)`:`background:linear-gradient(135deg,${a} 50%,${b} 50%)`};
const spread=(l,n)=>l.length<=n?l:Array.from({length:n},(_,i)=>l[Math.round(i*(l.length-1)/(n-1))]);
const count=p=>Object.values(p.sizes||{}).reduce((a,b)=>a+b,0);
const title=p=>p.other?p.other:`${style(p).brand} ${style(p).name}`;
const detail=p=>[p.other?B.suppliers[p.from].name:'Style '+p.no+', SanMar',p.color,p.other?'':count(p)?Object.entries(p.sizes).map(([s,n])=>`${n} ${s}`).join(', '):'Sizes to decide',p.note].filter(Boolean);

/* ---------- the list ---------- */
document.querySelectorAll('[data-blanks]').forEach((el,at)=>{
  const few=+el.dataset.blanks||16, types=['All',...new Set(B.styles.map(s=>s.type))]; let f='All', all=false, q='';
  const card=s=>`<li><button type="button" data-style="${s.no}"><span class="pic${s.shape=='cap'?' top':''}">${art(s,s.colors[s.show][0],0)}</span><strong>${s.brand} ${s.name}</strong><small>${s.no} · ${s.colors.length} colors</small><span class="dots" aria-hidden="true">${spread(s.colors,7).map(c=>`<i style="${dot(s,c[0])}"></i>`).join('')}</span></button></li>`;
  const list=()=>{const w=q.toLowerCase().split(/\s+/).filter(Boolean), l=B.styles.filter(s=>(f=='All'||s.type==f)&&w.every(x=>`${s.no} ${s.brand} ${s.name} ${s.type}`.toLowerCase().includes(x))), cut=f=='All'&&!all&&!q?few:999;
    el.querySelector('.found').innerHTML=`<p class="count" role="status">${q?`${l.length} ${l.length==1?'style':'styles'} found`:''}</p>${l.length?`<ul class="goods blanks">${l.slice(0,cut).map(card).join('')}</ul>`:'<p>Nothing matches that. Try a style number, or add it below.</p>'}
    ${l.length>cut?`<p class="more"><button type="button" class="btn ghost" data-all>Show all ${l.length} styles</button></p>`:''}`;
    el.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==f))};
  el.innerHTML=`<p class="deal">${B.note}</p>
    <label class="seek">Search by name or style number<input type="search" id="seek-${at}" autocomplete="off"></label>
    <div class="tabs" role="group" aria-label="Filter styles">${types.map(t=>`<button type="button" data-t="${t}">${t}</button>`).join('')}</div>
    <div class="found"></div>
    <div class="else"><div><h3>Found something else?</h3><p>These are favorites, and there are thousands more. Browse <a href="${B.suppliers.ss.site}" target="_blank" rel="noopener">S&amp;S Activewear</a> or <a href="${B.suppliers.sm.site}" target="_blank" rel="noopener">SanMar’s catalog</a>, then add the style here.</p></div>
    <form class="otherform"><label>Style number, name or link<input id="other-style-${at}" name="other" required maxlength="200"></label>
      <label>Supplier<select id="other-from-${at}" name="from"><option value="ss">S&amp;S Activewear</option><option value="sm">SanMar</option></select></label>
      <label>Color<input id="other-color-${at}" name="color" maxlength="80"></label><label>Sizes and how many<input id="other-note-${at}" name="note" maxlength="200" placeholder="6 medium, 6 large"></label>
      <button class="btn">Add to my quote</button></form></div>`;
  el.addEventListener('input',e=>{if(e.target.type=='search'){q=e.target.value.trim();list()}});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.t){f=b.dataset.t;list()}
    else if('all' in b.dataset){all=true;list();el.querySelectorAll('[data-style]')[few].focus()}
    else if(b.dataset.style)openStyle(b.dataset.style)});
  el.addEventListener('submit',e=>{e.preventDefault();if(!e.target.other)return;const d=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]));
    if(!d.other)return; picks.push(d);keep();e.target.reset();say('Added to your quote')});
  list();
});

/* ---------- one style ---------- */
const openStyle=(no,i)=>{const s=B.styles.find(s=>s.no==no), was=picks[i], known=was&&hue(s,was.color);
  const first=was?(known?was.color:s.colors[s.show][0]):s.colors[s.show][0], view=(f,v)=>/back/i.test(f)?'From the back':/_model_/.test(f)?'On a person':/flat/i.test(f)?'Laid flat':/detail|left|right/i.test(f)?'From the side':/front/.test(f)?'Front':'Photo '+(v+1);
  const sizes=(c,had={})=>`<legend>How many of each size?</legend>${(hue(s,c)[3]||s.sizes).map((z,n)=>`<label>${z}<input type="number" id="z-${n}" name="z" data-z="${z}" min="0" max="999" step="1" inputmode="numeric" value="${had[z]||''}" placeholder="0"></label>`).join('')}`;
  const pic=(c,n=0)=>{const f=hue(s,c)[2];return art(s,c,1,n)+(f.length>1?`<span class="views">${f.map((_,v)=>`<button type="button" data-view="${v}" aria-pressed="${v==n}">${view(_,v)}</button>`).join('')}</span>`:'')};
  box.innerHTML=`<div class="in prod"><div class="pic${s.shape=='cap'?' top':''}">${pic(first)}</div>${X}<h2>${s.brand} ${s.name}</h2><p>${s.about}</p><p class="fine">SanMar lists it as: ${s.full}</p>
    <form class="styleform"><fieldset class="pick swatches"><legend>Color: <span class="cname">${first}</span></legend><div>${s.colors.map(([c],n)=>`<label title="${c}"><input type="radio" name="color" id="c-${n}" value="${c}"${c==first?' checked':''} aria-label="${c}"><span style="${dot(s,c)}"></span></label>`).join('')}</div></fieldset>
    <label>Want a different color?<input id="c-other" name="another" maxlength="80" value="${was&&!known?esc(was.color):''}"></label>
    <fieldset class="sizes">${sizes(first,was?.sizes)}</fieldset>
    <p class="fine">Not sure yet? Leave the sizes empty and we’ll work it out together.</p>
    <button class="btn">${was?'Save changes':'Add to my quote'}</button></form>
    <p class="fine">Photos are from SanMar. See more at <a href="${B.suppliers.sm.site}" target="_blank" rel="noopener">SanMar’s catalog</a> by searching for ${s.no}${s.ss?`, or on <a href="${B.suppliers.ss.site+s.ss}" target="_blank" rel="noopener">S&amp;S Activewear</a>`:''}. ${B.note}</p></div>`;
  const form=box.querySelector('form'), now=()=>form.querySelector('[name=color]:checked').value;
  form.addEventListener('change',e=>{if(e.target.name!='color')return;const c=e.target.value, had={};
    for(const z of form.querySelectorAll('[data-z]'))if(z.value)had[z.dataset.z]=z.value;
    box.querySelector('.pic').innerHTML=pic(c);box.querySelector('.cname').textContent=c;form.another.value='';form.querySelector('.sizes').innerHTML=sizes(c,had)});
  box.querySelector('.pic').addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){box.querySelector('.pic').innerHTML=pic(now(),+v.dataset.view);box.querySelector(`[data-view="${v.dataset.view}"]`).focus()}});
  form.addEventListener('submit',e=>{e.preventDefault();
    const sizes={};for(const z of form.querySelectorAll('[data-z]'))if(+z.value>0)sizes[z.dataset.z]=Math.floor(+z.value);
    const p={no:s.no,color:form.another.value.trim()||now(),sizes};
    const same=picks.findIndex((q,n)=>n!==i&&q.no==p.no&&q.color==p.color);
    if(was)picks[i]=p;else if(same>=0)for(const z in sizes)picks[same].sizes[z]=(picks[same].sizes[z]||0)+sizes[z];else picks.push(p);
    keep();box.close();if(was)C.drawCart();say(was?'Saved':'Added to your quote')});
  if(!box.open)box.showModal();
};

/* ---------- the quote half of the basket ---------- */
const row=(p,i)=>`<li><span class="pic${!p.other&&style(p).shape=='cap'?' top':''}">${p.other?'<b aria-hidden="true">?</b>':art(style(p),p.color)}</span><span><strong>${esc(title(p))}</strong>${detail(p).map(esc).join('<br>')}<span class="rowacts">${p.other?'':`<button type="button" data-edit="${i}">Change</button>`}<button type="button" data-drop="${i}">Remove</button></span></span></li>`;
window.ROSEY_QUOTE={ size:()=>picks.length,
  html:()=>picks.length?`<section class="half"><h3>Shirts for a quote</h3><ul class="lines">${picks.map(row).join('')}</ul><p class="deal">${B.note}</p><button type="button" class="btn" data-ask>Submit for quote</button><p class="fine">No payment now. Maryrose will reply with a price.</p></section>`:'' };

const show=(t,html)=>{drawer.innerHTML=`<div class="in pay">${X}<h2 tabindex="-1">${t}</h2>${html}</div>`;drawer.scrollTop=0;drawer.querySelector('h2').focus()};
const ask={name:'',email:'',phone:'',when:'',how:'Screen printing',idea:''};
const list=()=>`<ul class="mini">${picks.map(p=>`<li><span>${esc(title(p))}<small>${detail(p).map(esc).join('<br>')}</small></span></li>`).join('')}</ul>`;
const form=()=>show('Submit for quote',`<form id="quote-form" class="payform">${list()}
    <label>Name<input id="q-name" name="name" autocomplete="name" required value="${esc(ask.name)}"></label>
    <label>Email<input id="q-email" name="email" type="email" autocomplete="email" required value="${esc(ask.email)}"></label>
    <label>Phone<input id="q-phone" name="phone" type="tel" autocomplete="tel" value="${esc(ask.phone)}"></label>
    <label>When do you need them?<input id="q-when" name="when" type="date" value="${esc(ask.when)}"></label>
    <fieldset class="pick"><legend>How should we decorate them?</legend>${['Screen printing','Embroidery','Not sure'].map((h,i)=>`<label><input type="radio" name="how" id="q-how-${i}" value="${h}"${ask.how==h?' checked':''}><span>${h}</span></label>`).join('')}</fieldset>
    <label>Tell us about the design<textarea id="q-idea" name="idea" rows="3" placeholder="Colors, where it goes, what it says">${esc(ask.idea)}</textarea></label>
    <button class="btn">Submit for quote</button><button type="button" class="back" data-back>Back to your basket</button><p class="err" id="quote-note" role="alert"></p></form>`);
const text=()=>['Shirt quote request','',...picks.map(p=>'- '+title(p)+': '+detail(p).join('; ')),'',`Decoration: ${ask.how}`,`Needed by: ${ask.when||'no date given'}`,`Design: ${ask.idea||'to talk about'}`,'',ask.name,ask.email,ask.phone].join('\n').trim();
const send=async f=>{
  const b=f.querySelector('.btn');
  if(B.endpoint){b.disabled=true;
    try{const r=await fetch(B.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:ask.name,email:ask.email,phone:ask.phone,message:text()})});if(!r.ok)throw 0}
    catch{b.disabled=false;drawer.querySelector('#quote-note').textContent=`That did not go through. Please try again, or call us at ${R.phone}.`;return}}
  const body=text(), items=list(), hi=esc(ask.name.split(' ')[0]);
  picks=[];keep();
  if(B.endpoint)return show(`Thank you, ${hi}!`,'<p>Your request is with Maryrose. She’ll reply with a price.</p><button type="button" class="btn" data-x>Back to the site</button>');
  show(`Thank you, ${hi}!`,`<p class="practice"><strong>Practice request.</strong> Nothing was sent. On the live site this goes straight to the studio.</p>
    <section class="desk"><h3>What the studio sees</h3><p>${esc(ask.name)}, ${esc(ask.email)}${ask.phone?', '+esc(ask.phone):''}</p>${items}<p>${esc(ask.how)}. Needed by ${ask.when?esc(ask.when):'no set date'}.</p>${ask.idea?`<p>${esc(ask.idea)}</p>`:''}</section>
    <button type="button" class="btn" data-x>Back to the site</button><a class="back" href="mailto:${R.email}?subject=${encodeURIComponent('Shirt quote request')}&body=${encodeURIComponent(body)}">Email it to the studio for real</a>`);
};
const read=f=>{for(const[k,v]of new FormData(f))ask[k]=v.trim()};
drawer.addEventListener('input',e=>{if(e.target.form?.id=='quote-form')read(e.target.form)});
drawer.addEventListener('submit',e=>{if(e.target.id!='quote-form')return;e.preventDefault();read(e.target);send(e.target)});
drawer.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
  if('ask' in d)form(); else if('back' in d)C.drawCart();
  else if(d.edit){drawer.close();openStyle(picks[d.edit].no,+d.edit);box.addEventListener('close',()=>{C.drawCart();drawer.showModal()},{once:true})}
  else if(d.drop){picks.splice(+d.drop,1);keep();C.drawCart();drawer.querySelector('.x').focus()}});
C.save();
}
