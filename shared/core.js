/* Calendar, cart, booking and estimate: shared by all three models. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=window.ROSEY, pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fmt=(d,o)=>d.toLocaleDateString('en-US',o);
const clock=t=>{const[h,m]=t.split(':').map(Number);return[h%12||12,m?':'+pad(m):'',h<12?'a':'p']};
const short=t=>clock(t).join(''), long=t=>{const[h,m,p]=clock(t);return`${h}${m} ${p}m`};
const range=e=>e.start?`${long(e.start)} to ${long(e.end)}`:'Time to come';
const cash=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const today=key(new Date());

/* ---------- art ---------- */
const rose=(ink,paper)=>{
  let s='';
  const petal=(r,a,w)=>`<g transform="rotate(${a})"><path d="M0 4C${-w} ${-r*.35} ${-w*1.15} ${-r*1.02} ${-w*.2} ${-r*.97}Q0 ${-r*.88} ${w*.2} ${-r*.97}C${w*1.15} ${-r*1.02} ${w} ${-r*.35} 0 4Z" fill="${ink}" stroke="${paper}" stroke-width="2.4"/><path d="M${-w*.42} ${-r*.84}L${-w*.28} ${-r*.64}M${-w*.12} ${-r*.8}L${-w*.08} ${-r*.58}M${w*.2} ${-r*.82}L${w*.14} ${-r*.62}M${w*.5} ${-r*.82}L${w*.36} ${-r*.68}" stroke="${paper}" stroke-width="1.7" stroke-linecap="round"/></g>`;
  const leaf=a=>`<g transform="rotate(${a})"><path d="M0 -44C-20 -62 -15 -86 0 -100C15 -86 20 -62 0 -44Z" fill="${ink}" stroke="${paper}" stroke-width="2"/><path d="M0 -50V-92M0 -62L-8 -70M0 -62L8 -70M0 -74L-7 -81M0 -74L7 -81" stroke="${paper}" stroke-width="1.8" fill="none"/></g>`;
  [128,158,215,250].forEach(a=>s+=leaf(a));
  [[8,72,34,0],[7,56,29,20],[6,41,23,8],[5,27,16,30]].forEach(([n,r,w,o])=>{for(let i=0;i<n;i++)s+=petal(r,o+i*360/n,w)});
  return s+`<circle r="9" fill="${ink}" stroke="${paper}" stroke-width="2"/><path d="M-4 0a4 4 0 1 1 4 4" fill="none" stroke="${paper}" stroke-width="1.8"/>`;
};
const prints={
  rose:(i,c)=>`<g transform="translate(100 104) scale(.42)">${rose(i,c)}</g>`,
  hills:(i,c)=>`<g transform="translate(70 76)"><circle cx="30" cy="16" r="11" fill="${i}"/><path d="M0 34Q14 14 30 30Q44 16 60 32V38H0Z" fill="${i}"/><path d="M0 42Q18 32 34 42T60 42V48Q42 52 28 46T0 50Z" fill="${i}"/><path d="M0 55Q16 48 32 55T60 54V60H0Z" fill="${i}"/></g>`,
  mighty:i=>`<g fill="${i}" text-anchor="middle" style="font-family:var(--head)" font-weight="700"><text x="100" y="92" font-size="13">SMALL BUT</text><text x="100" y="115" font-size="21">MIGHTY</text></g>`,
  stitch:i=>`<g fill="none" stroke="${i}" stroke-width="2.4" stroke-dasharray="6 4">${[0,1,2,3].map(n=>`<path d="M64 ${86+n*14}h72"/>`).join('')}${[0,1,2,3,4,5].map(n=>`<path d="M${66+n*14} 82v50"/>`).join('')}</g>`,
  gift:i=>`<g fill="${i}" text-anchor="middle" style="font-family:var(--head)" font-weight="600"><text x="100" y="97" font-size="17">One good</text><text x="100" y="118" font-size="17">afternoon</text></g>`
};
const shapes={
  tee:c=>`<path d="M72 30L78 25Q100 34 122 25L128 30Q100 60 72 30Z" fill="${c}"/><path d="M72 30L38 44L18 82L44 96L54 82V176H146V82L156 96L182 82L162 44L128 30Q100 54 72 30Z" fill="${c}"/><path d="M54 82V176H66V70ZM146 82V176H140V74Z" fill="#0002"/><path d="M72 30Q100 54 128 30L122 28Q100 44 78 28Z" fill="#0003"/>`,
  crew:c=>`<path d="M74 28L78 22Q100 30 122 22L126 28Q100 54 74 28Z" fill="${c}"/><path d="M74 28L42 40Q22 90 18 158L42 164L56 92V176H144V92L158 164L182 158Q178 90 158 40L126 28Q100 46 74 28Z" fill="${c}"/><path d="M56 164H144V176H56ZM18 149L16 160L42 166L44 155ZM182 149L184 160L158 166L156 155Z" fill="#fff2"/><path d="M74 28Q100 46 126 28L122 24Q100 38 78 24Z" fill="#fff3"/><path d="M56 92V164H66V84Z" fill="#0003"/>`,
  tote:c=>`<path d="M72 66V36Q72 16 100 16T128 36V66H119V38Q119 26 100 26T81 38V66Z" fill="#d8cdb2"/><path d="M46 58H154L160 182H40Z" fill="${c}"/><path d="M46 58H58L53 182H40Z" fill="#0001"/><path d="M46 58H154V65H46Z" fill="#0001"/>`,
  bandana:(c,i)=>`<path d="M100 14L186 100L100 186L14 100Z" fill="${c}"/><path d="M100 30L170 100L100 170L30 100Z" fill="none" stroke="${i}" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/><path d="M100 14L186 100L178 100L100 22Z" fill="#fff3"/>`,
  kit:c=>`<rect x="34" y="56" width="132" height="98" rx="8" fill="${c}"/><rect x="34" y="56" width="132" height="14" rx="7" fill="#0003"/><g transform="translate(150 44)"><rect x="-12" y="-14" width="24" height="7" rx="2" fill="#c99a5b"/><rect x="-9" y="-7" width="18" height="24" fill="#a9501c"/><path d="M-9 -2H9M-9 4H9M-9 10H9" stroke="#fff5"/><rect x="-12" y="17" width="24" height="7" rx="2" fill="#c99a5b"/></g>`,
  card:c=>`<rect x="22" y="52" width="156" height="98" rx="9" fill="${c}"/><rect x="22" y="132" width="156" height="8" fill="#b7a967"/>`
};
shapes.hoodie=c=>`<path d="M66 40Q64 12 100 10T134 40L126 58Q100 74 74 58Z" fill="${c}"/><path d="M78 42Q80 22 100 21T122 42Q112 58 100 58T78 42Z" fill="#0004"/>`+shapes.crew(c).replace(/<path d="M74 28Q100 46[^>]*>/,'')+`<path d="M70 34Q100 74 130 34L126 28Q118 56 100 57T74 28Z" fill="${c}"/><path d="M70 34Q100 74 130 34" fill="none" stroke="#0003" stroke-width="2"/><path d="M76 128H124L134 158H66Z" fill="#0002"/><path d="M92 58V84M108 58V84" stroke="#fff9" stroke-width="2.5" stroke-linecap="round"/>`;
shapes.polo=c=>shapes.tee(c)+`<path d="M94 46H106V88H94Z" fill="#0002"/><path d="M76 26L70 32L84 58L100 46L116 58L130 32L124 26Q100 44 76 26Z" fill="${c}"/><path d="M76 26L70 32L84 58L100 46L116 58L130 32L124 26Q100 44 76 26Z" fill="#fff2" stroke="#0003" stroke-width="1.5"/><path d="M100 60v.1M100 74v.1" stroke="#fffb" stroke-width="4" stroke-linecap="round"/>`;
shapes.cap=(c,b)=>`<path d="M96 46Q168 44 170 126H96Z" fill="${b}"/><path d="M112 60V126M128 60V126M144 72V126M158 90V126M98 74H156M98 92H164M98 110H169" stroke="#8886" stroke-width="1.5"/><path d="M106 46Q44 46 42 122Q78 132 116 126Q126 82 106 46Z" fill="${c}"/><path d="M106 46Q126 82 116 126" fill="none" stroke="#0003" stroke-width="1.5"/><path d="M42 120Q14 128 12 146Q58 156 116 138V126Q78 132 42 120Z" fill="${c}"/><path d="M42 120Q14 128 12 146Q58 156 116 138V126Q78 132 42 120Z" fill="#0002"/><circle cx="106" cy="45" r="5" fill="${c}"/>`;
const art=p=>`<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}, drawn sample">${shapes[p.shape](p.cloth,p.ink)}${prints[p.art](p.ink,p.cloth)}</svg>`;

/* ---------- events ---------- */
const all=[];
for(const e of window.ROSEY_EVENTS){
  e.blurb??=window.ROSEY_SERIES[e.series];
  if(e.from)for(let d=day(e.from),end=day(e.until);d<=end;d=add(d,7))all.push({...e,on:key(d)});
  else if(e.to)for(let d=day(e.date),end=day(e.to);d<=end;d=add(d,1))all.push({...e,on:key(d)});
  else all.push({...e,on:e.date});
}
all.sort((a,b)=>(a.on+(a.start||'')).localeCompare(b.on+(b.start||'')));
const priceOf=e=>e.kind=='closed'?'':e.donation?`$${e.price} suggested`:e.price==null?'Price to come':e.price?cash(e.price):'Free';
const upcoming=(n,f=()=>1)=>all.filter(e=>e.on>=today&&e.kind!='closed'&&f(e)).slice(0,n);
const kinds={workshop:'Workshops',gathering:'Weekly group',open:'Open studio',closed:'Closed'};

const calendar=el=>{
  const now=new Date(), left=all.filter(e=>e.on>=today&&e.on.slice(0,7)==today.slice(0,7)).length;
  let at=new Date(now.getFullYear(),now.getMonth()+(left<3?1:0),1), list=false, only='all';
  const draw=()=>{
    const m=key(at).slice(0,7), first=add(at,-at.getDay()), last=new Date(at.getFullYear(),at.getMonth()+1,0);
    const inMonth=all.filter(e=>e.on.startsWith(m)&&(only=='all'||e.kind==only||e.kind=='closed'));
    const busy=new Set(inMonth.filter(e=>e.kind!='closed').map(e=>day(e.on).getDay()));
    const chip=e=>`<button type="button" class="ev ${e.kind}" data-ev="${e.id}|${e.on}">${e.start?`<b>${short(e.start)}</b> `:e.kind=='closed'?'':'<b>Time TBA</b> '}${e.name.replace('Embroidery','Embroid\u00ADery')}</button>`;
    let rows='';
    for(let w=first;w<=last;w=add(w,7)){
      rows+='<tr>'+[0,1,2,3,4,5,6].map(i=>{const d=add(w,i),k=key(d),out=!k.startsWith(m);
        return`<td class="${busy.has(i)?'':'q '}${out?'out':''}${k==today?' now':''}">${out?'':`<span class="n">${d.getDate()}</span>${inMonth.filter(e=>e.on==k).map(chip).join('')}`}</td>`}).join('')+'</tr>';
    }
    const seen=new Set(), agenda=inMonth.filter(e=>!(e.to&&(seen.has(e.id)||!seen.add(e.id))));
    el.innerHTML=`<div class="calbar"><h3 aria-live="polite"><span>${fmt(at,{month:'long'})}</span> <small>${at.getFullYear()}</small></h3>
      <div class="calnav"><button type="button" data-go="-1" aria-label="Previous month">‹</button><button type="button" data-go="0">Today</button><button type="button" data-go="1" aria-label="Next month">›</button></div>
      <div class="calview" role="group" aria-label="Calendar view"><button type="button" data-v="0" aria-pressed="${!list}">Month</button><button type="button" data-v="1" aria-pressed="${list}">List</button></div></div>
      <div class="calkeys" role="group" aria-label="Show">${[['all','Everything'],...Object.entries(kinds).slice(0,3)].map(([k,n])=>`<button type="button" class="k-${k}" data-k="${k}" aria-pressed="${only==k}">${n}</button>`).join('')}</div>
      ${list?`<ul class="agenda">${agenda.map(e=>`<li><button type="button" data-ev="${e.id}|${e.on}"><span class="dt"><b>${day(e.on).getDate()}</b>${fmt(day(e.on),{weekday:'short'})}</span><span><strong>${e.name}</strong>${e.kind=='closed'?'Closed':range(e)}</span><em>${priceOf(e)}</em></button></li>`).join('')||'<li class="none">Nothing on the calendar yet this month.</li>'}</ul>`
      :`<table class="month"><colgroup>${[0,1,2,3,4,5,6].map(i=>`<col class="${busy.has(i)?'busy':'quiet'}">`).join('')}</colgroup><thead><tr>${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map((d,i)=>`<th scope="col" data-l="${d[0]}"${busy.has(i)?'':' class="q"'}><span>${d.slice(0,3)}</span><span>${d.slice(3)}</span></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>${inMonth.length?'':'<p class="none">Nothing on the calendar yet this month.</p>'}`}`;
  };
  el.addEventListener('click',x=>{
    const b=x.target.closest('button'); if(!b)return; const d=b.dataset; let again='';
    if(d.go){at=d.go=='0'?new Date(now.getFullYear(),now.getMonth(),1):new Date(at.getFullYear(),at.getMonth()+ +d.go,1);again=`[data-go="${d.go}"]`}
    else if(d.v){list=d.v=='1';again=`[data-v="${d.v}"]`}
    else if(d.k){only=d.k;again=`[data-k="${d.k}"]`}
    if(again){draw();$(again,el)?.focus({preventScroll:true})}
  });
  draw();
};

/* ---------- dialogs ---------- */
const box=document.createElement('dialog'); box.className='box'; document.body.append(box);
const drawer=document.createElement('dialog'); drawer.className='box drawer'; document.body.append(drawer);
const toast=document.createElement('p'); toast.className='toast'; toast.setAttribute('role','status'); document.body.append(toast);
let tt; const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2600)};
for(const d of[box,drawer])d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-x]'))d.close()});
const X='<button type="button" class="x" data-x aria-label="Close">×</button>';

const openEvent=(id,on)=>{
  const e=all.find(v=>v.id==id&&v.on==on); if(!e)return;
  const d=day(on), stamp=t=>on.replace(/-/g,'')+'T'+t.replace(':','')+'00';
  const g='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:e.name+' at Rosey Creative Studio',dates:e.start?stamp(e.start)+'/'+stamp(e.end):on.replace(/-/g,'')+'/'+key(add(d,1)).replace(/-/g,''),ctz:'America/Chicago',location:R.address,details:e.blurb});
  box.innerHTML=`<div class="in ${e.kind}">${X}<p class="when">${fmt(d,{weekday:'long',month:'long',day:'numeric'})}</p><h2>${e.name}</h2>
    ${e.kind=='closed'?'':`<dl><div><dt>Time</dt><dd>${range(e)}</dd></div><div><dt>Cost</dt><dd>${priceOf(e)}</dd></div>${e.spots?`<div><dt>Seats</dt><dd>${left(`e|${id}|${on}`)} of ${e.spots} left</dd></div>`:''}<div><dt>Where</dt><dd>133 N Lexington St</dd></div></dl>`}
    <p>${e.blurb}</p>
    ${e.kind=='closed'?'':`<div class="acts">${e.price&&!e.donation&&!left(`e|${id}|${on}`)?'<p><strong>Sold out.</strong> Call the studio to join the waiting list.</p>':e.price&&!e.donation?`<button type="button" class="btn" data-seat="${e.id}|${on}">Save my spot, ${cash(e.price)}</button>`:e.donation?`<button type="button" class="btn" data-rsvp>Let us know you’re coming</button>`:''}<a class="btn ghost" href="${g}" target="_blank" rel="noopener">Add to Google Calendar</a></div>`}
    ${e.from?'<p class="fine">Every Tuesday.</p>':e.sample?'<p class="fine">Sample date for this preview.</p>':''}</div>`;
  box.showModal();
};

/* ---------- cart ---------- */
const store='rosey-cart'; let cart=[];
/* Seats left by "e|id|date". The practice checkout counts its own sales; live numbers come from Square. */
const stock={};
const left=k=>{const[t,a,b]=k.split('|');if(k in stock)return stock[k];
  if(t!='e'){const s=R.products.find(v=>v.id==a)?.stock,n=s&&b?s[b]??0:s;return n==null?10:Math.max(0,n-(window.ROSEY_CART.sold[k]||0))}
  const e=all.find(v=>v.id==a&&v.on==b);return e?.spots==null?10:Math.max(0,e.spots-(window.ROSEY_CART.sold[k]||0))};
try{cart=JSON.parse(localStorage.getItem(store))||[]}catch{}
const item=k=>{const[t,a,b]=k.split('|');
  if(t=='e'){const e=all.find(v=>v.id==a&&v.on==b);return e&&{name:e.name,sub:fmt(day(b),{month:'long',day:'numeric'})+', '+long(e.start),price:e.price}}
  const p=R.products.find(v=>v.id==a);return p&&{name:p.name,sub:b?'Size '+b:'',price:p.price,p}};
cart=Array.isArray(cart)?cart.filter(c=>c&&item(String(c.k))&&c.n>0):[];
window.ROSEY_CART={cart,item,cash,left,stock,sold:{},X,drawer,box,shapes,say,all};
const save=()=>{try{localStorage.setItem(store,JSON.stringify(cart))}catch{} const n=cart.reduce((s,c)=>s+c.n,0)+(window.ROSEY_QUOTE?.size()||0);$$('[data-cart]').forEach(b=>{b.querySelector('i').textContent=n;b.setAttribute('aria-label',`Basket, ${n} item${n==1?'':'s'}`)})};
const put=k=>{const c=cart.find(c=>c.k==k);if((c?.n||0)>=left(k))return say(left(k)?`That’s all ${left(k)} we have, and they’re in your basket`:'Sold out');c?c.n++:cart.push({k,n:1});save();say(item(k).name+' added to your basket')};
const drawCart=()=>{
  const sum=cart.reduce((s,c)=>s+c.n*item(c.k).price,0);
  drawer.innerHTML=`<div class="in">${X}<h2>Your basket</h2>${cart.length?`<section class="half"><h3>Ready to buy</h3><ul class="lines">${cart.map((c,i)=>{const t=item(c.k);return`<li><span class="pic">${t.p?art(t.p):`<svg viewBox="-104 -104 208 208" aria-hidden="true">${rose('#a9501c','#fff')}</svg>`}</span><span><strong>${t.name}</strong>${t.sub}<span class="qty"><button type="button" data-q="${i}|-1" aria-label="One fewer ${t.name}">−</button><b>${c.n}</b><button type="button" data-q="${i}|1" aria-label="One more ${t.name}"${c.n>=left(c.k)?' disabled':''}>+</button></span></span><em>${cash(c.n*t.price)}</em></li>`}).join('')}</ul><p class="sum"><span>Subtotal</span><b>${cash(sum)}</b></p><button type="button" class="btn" data-checkout>Check out</button></section>`:''}${window.ROSEY_QUOTE?.html()||''}${cart.length||window.ROSEY_QUOTE?.size()?'':'<p>Nothing in here yet. Pick shirts for a quote, or shop what’s available now.</p>'}</div>`;
};
Object.assign(window.ROSEY_CART,{save,drawCart});
const openProduct=id=>{const p=R.products.find(v=>v.id==id), key=s=>'p|'+id+(s?'|'+s:''), first=p.sizes?.find(s=>left(key(s))), any=p.sizes?first:left(key());
  box.innerHTML=`<div class="in prod">${X}<div class="pic">${art(p)}</div><h2>${p.name}</h2><p class="price">${cash(p.price)}</p>${p.sizes?`<fieldset class="pick"><legend>Size</legend>${p.sizes.map((s,i)=>`<label><input type="radio" name="size" id="size-${i}" value="${s}"${s==first?' checked':''}${left(key(s))?'':' disabled'}><span>${s}</span></label>`).join('')}</fieldset>`:''}<div class="acts">${any?`<button type="button" class="btn" data-put="${p.id}">Add to basket</button>`:'<p><strong>Sold out for now.</strong></p>'}</div><p>Pick it up at the studio or have it shipped.</p><p class="fine">Sample product for this preview.</p></div>`;
  box.showModal()};
const inStock=p=>{if(p.stock==null)return'Always available';if(!p.sizes){const n=left('p|'+p.id);return n?n<4?`Only ${n} left`:'In stock':'Sold out'}
  const l=p.sizes.filter(s=>left(`p|${p.id}|${s}`));return l.length?'In stock: '+l.join(', '):'Sold out'};
const shop=el=>{const n=+el.dataset.shop||99, types=['All',...new Set(R.products.map(p=>p.type))]; let f='All';
  const draw=()=>{el.innerHTML=(el.dataset.filter!=null?`<div class="tabs" role="group" aria-label="Filter products">${types.map(t=>`<button type="button" data-f="${t}" aria-pressed="${t==f}">${t}</button>`).join('')}</div>`:'')+`<ul class="goods">${R.products.filter(p=>f=='All'||p.type==f).slice(0,n).map(p=>`<li><button type="button" data-prod="${p.id}"><span class="pic">${art(p)}</span><strong>${p.name}</strong><em>${cash(p.price)}</em><small>${inStock(p)}</small></button></li>`).join('')}</ul>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;draw();$(`[data-f="${f}"]`,el).focus()}});document.addEventListener('rosey-stock',draw);draw()};

/* ---------- booking ---------- */
const booking=el=>{const B=R.booking,days=[];
  for(let d=add(new Date(),1),i=0;i<B.weeks*7;i++,d=add(d,1))if(B.days.includes(d.getDay())&&!B.skip.includes(key(d).slice(5)))days.push(d);
  el.innerHTML=`<form class="book" id="book-form"><fieldset class="pick wide"><legend>What do you need?</legend>${B.services.map((s,i)=>`<label><input type="radio" name="svc" id="svc-${i}" value="${s}"${i?'':' checked'}><span>${s}</span></label>`).join('')}</fieldset>
  <fieldset class="pick days"><legend>Pick a day</legend>${days.slice(0,8).map((d,i)=>`<label><input type="radio" name="day" id="day-${key(d)}" value="${key(d)}"${i?'':' checked'}><span><small>${fmt(d,{weekday:'short'})}</small><b>${d.getDate()}</b><small>${fmt(d,{month:'short'})}</small></span></label>`).join('')}</fieldset>
  <fieldset class="pick"><legend>Pick a time</legend>${B.times.map((t,i)=>`<label><input type="radio" name="time" id="time-${i}" value="${t}"${i?'':' checked'}><span>${long(t)}</span></label>`).join('')}</fieldset>
  <div class="two"><label>Your name<input id="book-name" name="name" autocomplete="name" required></label><label>Email<input id="book-email" name="email" type="email" autocomplete="email" required></label></div>
  <label>Anything we should know?<textarea id="book-note" name="note" rows="3"></textarea></label>
  <button class="btn">Request this time</button><p class="done" id="book-done" role="status"></p></form>`;
  $('form',el).addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const s=`${f.get('svc')}: ${fmt(day(f.get('day')),{weekday:'long',month:'long',day:'numeric'})} at ${long(f.get('time'))}.`;e.target.reset();$('#book-done').textContent=s+' That is how a request will look. This is a preview, so nothing was sent.'})};

/* ---------- estimate ---------- */
const estimate=el=>{const E=R.estimate;
  el.innerHTML=`<form class="est" id="est-form"><fieldset class="pick"><legend>What are we printing?</legend>${Object.keys(E.items).map((s,i)=>`<label><input type="radio" name="it" id="it-${i}" value="${s}"${i?'':' checked'}><span>${s}</span></label>`).join('')}</fieldset>
  <label class="rng">How many? <output id="est-n">48</output><input type="range" id="est-qty" min="12" max="200" step="6" value="48"></label>
  <fieldset class="pick"><legend>Ink colors</legend>${[1,2,3,4].map(n=>`<label><input type="radio" name="col" id="col-${n}" value="${n}"${n==1?' checked':''}><span>${n}</span></label>`).join('')}</fieldset>
  <p class="tot"><b id="est-each"></b> each <span id="est-all"></span></p></form>`;
  const calc=()=>{const f=new FormData($('form',el)),n=+$('#est-qty').value,c=+f.get('col'),t=E.tiers.filter(t=>n>=t[0]).pop()[1];
    const total=n*(E.items[f.get('it')]+t+E.extraColor*(c-1))+E.screen*c;$('#est-n').textContent=n;$('#est-each').textContent='$'+(total/n).toFixed(2);$('#est-all').textContent=`about ${cash(Math.round(total))} for ${n}, screens included`};
  el.addEventListener('input',calc);el.addEventListener('submit',e=>e.preventDefault());calc()};

/* ---------- wiring ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-go-to]'); if(!b)return; const d=b.dataset;
  if(d.ev)openEvent(...d.ev.split('|'));
  else if(d.seat){put('e|'+d.seat);box.close()}
  else if('rsvp' in d){b.replaceWith(Object.assign(document.createElement('p'),{className:'fine',textContent:'Thanks! On the live site this sends a note to the studio. Nothing was sent from this preview.'}))}
  else if(d.prod)openProduct(d.prod);
  else if(d.put){const s=$('[name=size]:checked',box);put('p|'+d.put+(s?'|'+s.value:''));box.close()}
  else if('cart' in d){drawCart();drawer.showModal()}
  else if(d.q){const[i,n]=d.q.split('|').map(Number);cart[i].n+=n;if(cart[i].n<1)cart.splice(i,1);save();drawCart();$('.x',drawer).focus()}
});
$$('[data-rose]').forEach(e=>e.innerHTML=`<svg viewBox="-104 -104 208 208" aria-hidden="true">${rose(e.dataset.rose,e.dataset.paper||'#fff')}</svg>`);
$$('[data-services]').forEach(e=>e.innerHTML=R.services.map(s=>`<li><h3>${s.name}</h3><p>${s.text}</p><p class="from">From <b>${s.from}</b> ${s.unit}</p></li>`).join(''));
$$('[data-live]').forEach(e=>e.innerHTML=R.live.map(s=>`<li><h3>${s.name}</h3><p class="big">${cash(s.price)}</p><p>Three hours of printing, screens included. ${s.more}.</p></li>`).join(''));
$$('[data-next]').forEach(e=>e.innerHTML=upcoming(+e.dataset.next,v=>!e.dataset.kind||v.kind==e.dataset.kind).map(v=>`<li><button type="button" data-ev="${v.id}|${v.on}"><span class="dt"><b>${day(v.on).getDate()}</b>${fmt(day(v.on),{month:'short'})}</span><span><strong>${v.name}</strong>${fmt(day(v.on),{weekday:'long'})}, ${range(v)}</span><em>${priceOf(v)}</em></button></li>`).join(''));
$$('[data-calendar]').forEach(calendar); $$('[data-shop]').forEach(shop); $$('[data-booking]').forEach(booking); $$('[data-estimate]').forEach(estimate);
save();
}
