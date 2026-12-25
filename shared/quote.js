/* Pick your shirts: browse supplier styles, fill the quote half of the basket, submit it for a quote.
   Nothing here is a purchase. Prices come from Maryrose. */
{
const C=window.ROSEY_CART, B=window.ROSEY_BLANKS, R=window.ROSEY, {X,drawer,box,shapes,say}=C;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const store='rosey-quote'; let picks=[];
/* a pick is {no,color,sizes:{M:4},note} from the list, or {other,from,color,note} for anything else */
const style=p=>B.styles.find(s=>s.no==p.no);
try{picks=JSON.parse(localStorage.getItem(store))||[]}catch{}
picks=Array.isArray(picks)?picks.filter(p=>p&&(p.other||style(p))):[];
const keep=()=>{try{localStorage.setItem(store,JSON.stringify(picks))}catch{} C.save()};

const paint=c=>{const[a,b]=c.split('/');return[B.shades[a]||'#ccc',B.shades[b]||B.shades[a]||'#ccc']};
const art=(s,c)=>{const[a,b]=paint(c),light=parseInt(a.slice(1,3),16)>205&&parseInt(a.slice(3,5),16)>195;
  return`<svg viewBox="0 0 200 200" aria-hidden="true"${light?' class="light"':''}>${shapes[s.shape](a,b)}</svg>`};
const dot=c=>{const[a,b]=paint(c);return`background:linear-gradient(135deg,${a} 50%,${b} 50%)`};
const count=p=>Object.values(p.sizes||{}).reduce((a,b)=>a+b,0);
const link=s=>B.suppliers[s.from].site+s.page;
const title=p=>p.other?p.other:`${style(p).brand} ${style(p).name}`;
const detail=p=>[p.other?B.suppliers[p.from].name:'Style '+p.no+', '+B.suppliers[style(p).from].name,p.color,p.other?'':count(p)?Object.entries(p.sizes).map(([s,n])=>`${n} ${s}`).join(', '):'Sizes to decide',p.note].filter(Boolean);

/* ---------- the list ---------- */
document.querySelectorAll('[data-blanks]').forEach((el,at)=>{
  const few=+el.dataset.blanks||99, types=['All',...new Set(B.styles.map(s=>s.type))]; let f='All', all=false;
  const draw=()=>{const l=B.styles.filter(s=>f=='All'||s.type==f), cut=f=='All'&&!all?few:99;
    el.innerHTML=`<p class="deal">${B.note}</p>
    <div class="tabs" role="group" aria-label="Filter styles">${types.map(t=>`<button type="button" data-t="${t}" aria-pressed="${t==f}">${t}</button>`).join('')}</div>
    <ul class="goods blanks">${l.slice(0,cut).map((s,i)=>`<li><button type="button" data-style="${s.no}"><span class="pic">${art(s,s.colors[(i*3+2)%s.colors.length])}</span><strong>${s.brand} ${s.name}</strong><small>${s.no}, from ${B.suppliers[s.from].name}</small><span class="dots" aria-hidden="true">${s.colors.slice(0,7).map(c=>`<i style="${dot(c)}"></i>`).join('')}</span></button></li>`).join('')}</ul>
    ${l.length>cut?`<p class="more"><button type="button" class="btn ghost" data-all>Show all ${l.length} styles</button></p>`:''}
    <div class="else"><div><h3>Found something else?</h3><p>These are favorites, and there are thousands more. Browse <a href="${B.suppliers.ss.site}" target="_blank" rel="noopener">S&amp;S Activewear</a> or <a href="${B.suppliers.sm.site}" target="_blank" rel="noopener">SanMar’s catalog</a>, then add the style here.</p></div>
    <form class="otherform"><label>Style number, name or link<input id="other-style-${at}" name="other" required maxlength="200"></label>
      <label>Supplier<select id="other-from-${at}" name="from"><option value="ss">S&amp;S Activewear</option><option value="sm">SanMar</option></select></label>
      <label>Color<input id="other-color-${at}" name="color" maxlength="80"></label><label>Sizes and how many<input id="other-note-${at}" name="note" maxlength="200" placeholder="6 medium, 6 large"></label>
      <button class="btn">Add to my quote</button></form></div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.t){f=b.dataset.t;draw();el.querySelector(`[data-t="${f}"]`).focus()}
    else if('all' in b.dataset){all=true;draw();el.querySelectorAll('[data-style]')[few].focus()}
    else if(b.dataset.style)openStyle(b.dataset.style)});
  el.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]));
    if(!d.other)return; picks.push(d);keep();e.target.reset();say('Added to your quote')});
  draw();
});

/* ---------- one style ---------- */
const openStyle=(no,i)=>{const s=B.styles.find(s=>s.no==no), was=picks[i], known=was&&s.colors.includes(was.color);
  const color=was?(known?was.color:s.colors[0]):s.colors[0], sup=B.suppliers[s.from].name;
  box.innerHTML=`<div class="in prod"><div class="pic">${art(s,color)}</div>${X}<h2>${s.brand} ${s.name}</h2><p>${s.about} Style ${s.no}.</p>
    <form class="styleform"><fieldset class="pick swatches"><legend>Color: <span class="cname">${color}</span></legend>${s.colors.map((c,n)=>`<label title="${c}"><input type="radio" name="color" id="c-${n}" value="${c}"${c==color?' checked':''} aria-label="${c}"><span style="${dot(c)}"></span></label>`).join('')}</fieldset>
    <label>Want a different color?<input id="c-other" name="another" maxlength="80" value="${was&&!known?esc(was.color):''}"></label>
    <fieldset class="sizes"><legend>How many of each size?</legend>${s.sizes.map((z,n)=>`<label>${z}<input type="number" id="z-${n}" name="z" data-z="${z}" min="0" max="999" step="1" inputmode="numeric" value="${was?.sizes[z]||''}" placeholder="0"></label>`).join('')}</fieldset>
    <p class="fine">Not sure yet? Leave the sizes empty and we’ll work it out together.</p>
    <button class="btn">${was?'Save changes':'Add to my quote'}</button></form>
    <p class="fine"><a href="${link(s)}" target="_blank" rel="noopener">See photos and every color at ${sup}</a>${s.from=='sm'?` and search for ${s.no}`:''}. ${B.note}</p></div>`;
  const form=box.querySelector('form');
  form.addEventListener('change',e=>{if(e.target.name=='color'){box.querySelector('.pic').innerHTML=art(s,e.target.value);box.querySelector('.cname').textContent=e.target.value;form.another.value=''}});
  form.addEventListener('submit',e=>{e.preventDefault();
    const sizes={};for(const z of form.querySelectorAll('[data-z]'))if(+z.value>0)sizes[z.dataset.z]=Math.floor(+z.value);
    const p={no:s.no,color:form.another.value.trim()||form.querySelector('[name=color]:checked').value,sizes};
    const same=picks.findIndex((q,n)=>n!==i&&q.no==p.no&&q.color==p.color);
    if(was)picks[i]=p;else if(same>=0)for(const z in sizes)picks[same].sizes[z]=(picks[same].sizes[z]||0)+sizes[z];else picks.push(p);
    keep();box.close();if(was)C.drawCart();say(was?'Saved':'Added to your quote')});
  if(!box.open)box.showModal();
};

/* ---------- the quote half of the basket ---------- */
const row=(p,i)=>`<li><span class="pic">${p.other?'<b aria-hidden="true">?</b>':art(style(p),p.color)}</span><span><strong>${esc(title(p))}</strong>${detail(p).map(esc).join('<br>')}<span class="rowacts">${p.other?'':`<button type="button" data-edit="${i}">Change</button>`}<button type="button" data-drop="${i}">Remove</button></span></span></li>`;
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
