/* Checkout: basket, details, payment, thank you. Card numbers are never typed into this site.
   With no endpoint in data/catalog.js it runs as a practice, so the whole path can be tried.
   With one, the payment step hands over to Square's own secure page. */
{
const C=window.ROSEY_CART, R=window.ROSEY, S=R.checkout, {cart,item,cash,drawer,X}=C;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const money=n=>'$'+n.toFixed(2), cents=n=>Math.round(n*100)/100;
const who={name:'',email:'',phone:'',how:'pickup'};
const goods=()=>cart.filter(c=>c.k[0]=='p'&&c.k!='p|gift'), seats=()=>cart.filter(c=>c.k[0]=='e');
const cost=l=>l.reduce((s,c)=>s+c.n*item(c.k).price,0);
const totals=()=>{const sub=cost(cart),ship=goods().length&&who.how=='ship'?S.shipping:0,tax=cents(cost(goods())*S.tax);return{sub,ship,tax,all:cents(sub+ship+tax)}};

/* practice sales, remembered in this browser so stock and seats count down */
const fresh=()=>document.dispatchEvent(new Event('rosey-stock'));
const store='rosey-practice-sold';
if(!S.endpoint)try{Object.assign(C.sold,JSON.parse(localStorage.getItem(store)));fresh()}catch{}
if(S.endpoint)fetch(S.endpoint).then(r=>r.ok?r.json():{}).then(d=>{Object.assign(C.stock,d.left);fresh()}).catch(()=>{});

const show=(title,html)=>{drawer.innerHTML=`<div class="in pay">${X}<h2 tabindex="-1">${title}</h2>${html}</div>`;drawer.scrollTop=0;drawer.querySelector('h2').focus()};
const sums=()=>{const t=totals();return`<dl class="sums"><div><dt>Subtotal</dt><dd>${money(t.sub)}</dd></div>${t.ship?`<div><dt>Shipping</dt><dd>${money(t.ship)}</dd></div>`:''}${S.endpoint?(t.tax?'<div><dt>Sales tax</dt><dd>Added at payment</dd></div>':''):t.tax?`<div><dt>Sales tax</dt><dd>${money(t.tax)}</dd></div>`:''}<div class="all"><dt>${S.endpoint&&t.tax?'Before tax':'Total'}</dt><dd>${money(S.endpoint?t.sub+t.ship:t.all)}</dd></div></dl>`};
const lines=l=>`<ul class="mini">${l.map(c=>{const t=item(c.k);return`<li><span>${c.n} × ${t.name}<small>${t.sub}</small></span><b>${money(c.n*t.price)}</b></li>`}).join('')}</ul>`;

const details=()=>{
  show('Your details',`<form id="pay-form" class="payform">
    <label>Name<input id="pay-name" name="name" autocomplete="name" required value="${esc(who.name)}"></label>
    <label>Email, for your receipt<input id="pay-email" name="email" type="email" autocomplete="email" required value="${esc(who.email)}"></label>
    <label>Phone, if we need to reach you<input id="pay-phone" name="phone" type="tel" autocomplete="tel" value="${esc(who.phone)}"></label>
    ${goods().length?`<fieldset class="pick wide"><legend>How should we get it to you?</legend>${[['pickup','Pick up at the studio, free'],['ship',`Ship it, ${cash(S.shipping)}`]].map(([v,t])=>`<label><input type="radio" name="how" id="how-${v}" value="${v}"${who.how==v?' checked':''}><span>${t}</span></label>`).join('')}</fieldset>`:''}
    <div id="pay-sums">${sums()}</div>
    <button class="btn">Continue to payment</button><button type="button" class="back" data-step="bag">Back to your basket</button><p class="fine" id="pay-note" role="status"></p></form>`);
};
const payment=()=>show('Payment',`<p class="practice"><strong>Practice checkout.</strong> No money moves. On the live site, Square’s secure payment page opens here${who.how=='ship'&&goods().length?' and asks for the shipping address':''}.</p>
  ${lines(cart)}${sums()}
  <div class="testcard" aria-label="Test card"><span>Test card</span><b>4111 1111 1111 1111</b><span>Good for practice only</span></div>
  <button type="button" class="btn" data-step="paid">Pay ${money(totals().all)}</button>
  <button type="button" class="btn ghost" data-step="declined">Try a declined card</button>
  <button type="button" class="back" data-step="details">Back to your details</button><p class="err" id="pay-note" role="alert"></p>`);
const paid=()=>{
  const t=totals(), got=cart.map(c=>({...c})), fee=cents(t.all*S.fee[0]+S.fee[1]), g=goods().length, s=seats().length, no=1000+Math.floor(Math.random()*9000);
  for(const c of cart)C.sold[c.k]=(C.sold[c.k]||0)+c.n;
  try{localStorage.setItem(store,JSON.stringify(C.sold))}catch{}
  const list=lines(got); cart.length=0; C.save(); fresh();
  show('Thank you, '+esc(who.name.split(' ')[0])+'!',`<p>Practice order ${no} went through. A real one would email a receipt to ${esc(who.email)}.</p>
    ${s?'<p>Your seat is saved. See you at 133 N Lexington St.</p>':''}${g?`<p>${who.how=='ship'?'We’ll pack your order and ship it.':'We’ll let you know when your order is ready to pick up.'}</p>`:''}
    <section class="desk"><h3>What the studio sees</h3><p>${esc(who.name)}, ${esc(who.email)}${who.phone?', '+esc(who.phone):''}</p>${list}
    <dl class="sums"><div><dt>Customer paid</dt><dd>${money(t.all)}</dd></div><div><dt>Square’s fee, about</dt><dd>−${money(fee)}</dd></div>${t.tax?`<div><dt>Sales tax to set aside</dt><dd>−${money(t.tax)}</dd></div>`:''}<div class="all"><dt>Studio keeps</dt><dd>${money(t.all-fee-t.tax)}</dd></div></dl></section>
    <button type="button" class="btn" data-x>Back to the site</button><button type="button" class="back" data-step="reset">Clear practice sales</button>`);
};
/* Live: send the bag to square/worker.js, which checks price and stock and returns a Square page. */
const live=async()=>{
  const note=drawer.querySelector('#pay-note'), b=drawer.querySelector('.btn'); b.disabled=true; note.textContent='Opening secure payment…';
  try{
    const r=await fetch(S.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...who,ship:who.how=='ship'&&goods().length>0,lines:cart.map(c=>({sku:c.k,n:c.n,price:Math.round(item(c.k).price*100)}))})});
    const d=await r.json(); if(!d.url)throw new Error(d.error); location.href=d.url;
  }catch(e){b.disabled=false;note.textContent=(e instanceof TypeError||e instanceof SyntaxError||!e.message?'Payment could not open.':e.message)+` You can also call us at ${R.phone}.`}
};

const read=f=>{for(const[k,v]of new FormData(f))who[k]=v.trim()};
drawer.addEventListener('input',e=>{const f=e.target.form;if(f?.id=='pay-form'){read(f);drawer.querySelector('#pay-sums').innerHTML=sums()}});
drawer.addEventListener('submit',e=>{if(e.target.id!='pay-form')return;e.preventDefault();read(e.target);S.endpoint?live():payment()});
drawer.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return; const step=b.dataset.step;
  if('checkout' in b.dataset||step=='details')details();
  else if(step=='bag')C.drawCart();
  else if(step=='paid')paid();
  else if(step=='declined')drawer.querySelector('#pay-note').textContent='That card was declined. Nothing was charged. Please try another card.';
  else if(step=='reset'){for(const k in C.sold)delete C.sold[k];try{localStorage.removeItem(store)}catch{}fresh();b.textContent='Cleared. Everything is back in stock.'}
});
/* Square sends buyers back here after they pay. */
if(S.endpoint&&new URLSearchParams(location.search).has('paid')){cart.length=0;C.save();history.replaceState(null,'',location.pathname+location.hash);
  show('Thank you!','<p>Square has emailed your receipt. We’ll see you at the studio.</p><button type="button" class="btn" data-x>Back to the site</button>');drawer.showModal()}
}
