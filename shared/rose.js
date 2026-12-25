/* The animated Rosey rose, drawn from the rose painted on the studio window.
   Put <button class="rosey-rose"></button> where it should appear. It unfurls, sways and re-opens
   every so often, redrawn twelve times a second with a slightly unsteady line, the way hand-drawn
   animation is. Clicking pauses it. Visitors who ask for less motion get a still rose.

   Every shape is a list of [x, y] points taken from a photo of the window. A third value of 1
   marks a sharp corner; everything else is joined with smooth curves. */
(()=>{
const RED='#cf1016',WHITE='#fff',GREEN='#3d6b46',DARK='#2b5f36';
const leaves=[
 {ink:GREEN,at:[600,1300],p:[[408,1299,1],[450,1281],[470,1250],[502,1220,1],[560,1240],[640,1300],[640,1361,1],[590,1363],[530,1349],[468,1328]]},
 {ink:GREEN,at:[720,1340],p:[[606,1602,1],[590,1560],[579,1500],[590,1455],[608,1402],[626,1364],[680,1310],[770,1310],[826,1376],[828,1412],[820,1455],[795,1505],[750,1553],[695,1580],[645,1600]]},
 {ink:DARK,at:[1080,1240],p:[[1043,1284,1],[1070,1230],[1125,1192],[1168,1202],[1192,1228],[1205,1275],[1226,1322],[1272,1365],[1330,1400],[1358,1428],[1369,1458,1],[1345,1464,1],[1308,1436],[1255,1408],[1190,1391],[1115,1352]]}];
const flower=[[557,690,1],[580,655],[610,630],[650,615],[700,611],[750,606],[790,599],[825,578,1],[850,600],[890,628],[925,655],[955,685],[972,705,1],[1000,696],[1015,712],[1030,745],[1060,780],[1097,817],[1128,852],[1144,890],[1141,925],[1133,960,1],[1156,990],[1178,1025],[1192,1062],[1190,1100],[1175,1135],[1150,1167],[1128,1197],[1095,1220,1],[1048,1258],[1000,1282,1],[985,1308,1],[1000,1345],[1013,1417,1],[993,1420,1],[968,1394],[940,1374],[895,1355],[826,1320,1],[838,1360],[851,1408,1],[825,1385],[795,1370],[770,1350],[755,1330,1],[735,1350],[700,1364],[665,1387,1],[635,1370],[605,1335],[588,1300],[582,1272,1],[535,1252],[500,1220],[450,1177],[410,1137],[400,1100],[412,1066,1],[402,1049,1],[403,1000],[410,955],[432,922],[474,897,1],[465,840],[455,790],[456,750],[465,715],[490,697],[515,691]];
// White brush lines. w is the brush width along the line, thin to thick.
const lines=[
 {w:[14,13,13,12,14,17,15,16],p:[[557,692],[580,655],[610,630],[650,616],[700,611],[750,606],[790,599],[825,579,1],[850,600],[890,628],[925,655],[955,685],[972,705]]},
 {w:[20,24,18,14,2],p:[[557,692],[576,722],[591,760],[602,805],[613,850],[623,885],[637,921]]},
 {w:[8,18,16,11,12,18,22,20,13,9,12,13,18,20,16,24,17,14],p:[[500,692],[530,699],[556,717],[574,752],[582,800],[578,850],[580,905],[591,950],[613,995],[647,1034],[692,1048],[750,1042],[800,1022],[850,1001],[879,965],[887,920],[880,872],[860,836],[825,808],[780,794],[740,798],[702,810],[676,830],[668,862],[672,900],[692,929],[730,938],[778,932],[802,914],[804,890],[788,868],[762,861],[728,867],[698,882],[684,902]]},
 {w:[10,9,8,5,5,6,6,8,6,6,8,10,9,10,13,12],p:[[558,691],[515,691],[490,697],[465,715],[456,750],[456,790],[465,840],[482,890],[501,940],[531,995],[570,1040],[610,1072],[650,1090],[700,1098],[750,1095],[800,1083],[850,1062],[900,1052],[950,1053],[1000,1062],[1045,1088],[1078,1125],[1097,1165],[1099,1197],[1085,1230],[1050,1262],[1000,1281],[950,1284],[910,1266],[880,1241],[870,1226]]},
 {w:[5,9,9,9,8,2],p:[[870,1226],[850,1250],[820,1278],[790,1286],[750,1281],[700,1270],[660,1246],[628,1223],[600,1217]]},
 {w:[17,12,9,6,7],p:[[474,880],[466,900],[438,913],[416,940],[404,985],[402,1049]]},
 {w:[13,9,10,9,4,10,6,9,10,14,13,2],p:[[402,1050],[430,1060],[455,1062],[480,1075],[510,1105],[538,1124],[562,1129],[592,1128],[622,1143],[660,1160],[710,1168],[760,1163],[810,1153],[850,1140],[890,1126],[920,1125],[950,1133],[970,1147],[986,1163]]},
 {w:[7,4,4,8,10,8,9],p:[[555,1185],[590,1176],[630,1175],[670,1187],[710,1208],[750,1217],[785,1205],[815,1180],[840,1156],[858,1141]]},
 {w:[7,7,6,6,9,12,13,10,2],p:[[412,1066],[400,1097],[408,1134],[442,1170],[480,1203],[510,1230],[540,1254],[580,1265],[612,1269],[650,1282]]},
 {w:[9,10,12,13,11,9,10,11],p:[[582,1272],[588,1300],[605,1335],[635,1370],[665,1387,1],[700,1364],[735,1350],[755,1330,1],[772,1352],[800,1373],[830,1387],[851,1408,1],[838,1360],[826,1320,1],[860,1340],[900,1357],[942,1375],[968,1396],[993,1420,1],[1013,1417,1],[1008,1370],[998,1335],[985,1308,1],[1005,1289]]},
 {w:[24,14,9,7,6,6,2],p:[[980,704],[958,728],[935,765],[918,810],[909,860],[911,910],[919,955],[930,993],[946,1018]]},
 {w:[14,18,14,14,13,16,14,10],p:[[972,705],[990,694],[1010,701],[1028,740],[1060,780],[1097,817],[1128,852],[1145,895],[1141,930],[1132,962]]},
 {w:[11,11,9,8,9,10,10],p:[[1132,962],[1156,990],[1178,1025],[1192,1062],[1190,1100],[1175,1135],[1150,1167],[1128,1197],[1092,1222]]}];

const CX=745,CY=900,TAU=Math.PI*2,still=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=x=>Math.max(0,Math.min(1,x)),spring=x=>x>=1?1:1-Math.pow(1-x,3)*Math.cos(x*4.4);
const wobble=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return (s-Math.floor(s))*2-1};

function curve(p,closed){ // smooth line through the points, stopping dead at corners
  const n=p.length,out=[],at=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
  for(let i=0;i<(closed?n:n-1);i++){
    const b=at(i),c=at(i+1),a=b[2]?b:at(i-1),d=c[2]?c:at(i+2);
    for(let k=0;k<6;k++){const t=k/6,u=t*t,v=u*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v);out.push([f(0),f(1)])}
  }
  if(!closed)out.push(p[n-1]);
  return out;
}

function grow(host){
  const cv=document.createElement('canvas'),g=cv.getContext('2d'),LOOP=13;
  cv.style.cssText='display:block;width:100%;height:100%';host.style.aspectRatio='1';
  let t=0,frame=0,last=0,seen=true,paused=false,raf=0;

  function draw(){
    // lines get a little bolder as the rose gets smaller, so they still read on a phone
    const s=Math.round(host.clientWidth*Math.min(devicePixelRatio||1,2)); if(!s)return;
    if(cv.height!==s)cv.width=cv.height=s;
    const rest=still.matches, k=s/1190,  cyc=t%LOOP;
    // open: 0 is a tight bud, 1 is in full bloom. It half closes and springs back once a loop.
    let open=rest?1:t<LOOP?clamp(t/2.1):1;
    if(!rest&&cyc>LOOP-1.5)open=1-.55*Math.sin((cyc-LOOP+1.5)/1.5*Math.PI/2);
    else if(!rest&&t>=LOOP)open=.45+.55*clamp(cyc/1.5);
    const fat=(1+.7*clamp((420-host.clientWidth)/300))*(.35+.65*clamp(open*1.6)), m=rest?0:1, sway=m*(.075*Math.sin(t*1.25)+.03*Math.sin(t*2.9)), boil=rest?0:frame%4;
    // The ragged petals at the bottom move as one piece with the bloom: 1 is lively, 0 is steady.
    const lively=y=>{const u=clamp((1200-y)/260);return u*u*(3-2*u)};
    const shaky=(p,amp)=>rest?p:p.map(q=>{const j=amp||1+2.2*lively(q[1]);return[q[0]+j*wobble(q[0],q[1],boil),q[1]+j*wobble(q[1],q[0],boil+7),q[2]]});
    // Bends any point of the flower: petals unwind from the middle out, then ripple.
    const bend=q=>{
      const x=q[0]-CX,y=q[1]-CY,r=Math.hypot(x,y),a=Math.atan2(y,x),v=lively(q[1]),o=spring(clamp(open*1.25-.22*(r*v+300*(1-v))/600));
      const f=.3+.7*o, tw=(1-o)*1.5+m*v*.16*Math.sin(t*1.7-r/170), z=r*f*(1+m*v*(.04*Math.sin(t*2.1-r/150)+.035*r/500*Math.sin(3*a+t*1.6)));
      return[CX+z*Math.cos(a-tw),CY+z*Math.sin(a-tw)+(1-o)*150,q[2]]};
    const trace=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]))};
    const brush=(p,w)=>{ // a line whose width follows w, like pressing a brush
      const n=p.length,L=[],R=[];
      for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,u=i/(n-1)*(w.length-1),j=Math.min(w.length-2,Math.floor(u)),h=(w[j]+(w[j+1]-w[j])*(u-j))*.5*fat*(1+(rest?0:.14*wobble(i>>2,n,boil)));
        L.push([p[i][0]-dy/d*h,p[i][1]+dx/d*h]);R.push([p[i][0]+dy/d*h,p[i][1]-dx/d*h])}
      trace(L.concat(R.reverse()));g.closePath();g.fill();
    };
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,s,s);
    g.setTransform(k,0,0,k,s/2-875*k,s/2-1085*k);
    g.translate(760,1300);g.rotate(sway);g.translate(-760,-1300);g.lineJoin='miter';g.miterLimit=3;
    leaves.forEach((l,i)=>{
      const o=t>LOOP-2?1:spring(clamp(open*1.6-.5)), // leaves unfold once, then stay out
        a=(1-o)*[.9,-.7,-1][i]+m*.03*Math.sin(t*1.25+i*.8),c=Math.cos(a),n=Math.sin(a),f=.15+.85*o;
      const p=curve(shaky(l.p,1).map(q=>{const x=(q[0]-l.at[0])*f,y=(q[1]-l.at[1])*f;return[l.at[0]+(1-o)*.7*(760-l.at[0])+x*c-y*n,l.at[1]+(1-o)*.8*(1130-l.at[1])+x*n+y*c,q[2]]}),true);
      trace(p);g.closePath();g.fillStyle=l.ink;g.fill();g.strokeStyle=WHITE;g.lineWidth=13*fat;g.stroke();
    });
    trace(curve(shaky(flower).map(bend),true));g.closePath();g.fillStyle=RED;g.fill();
    g.fillStyle=WHITE;lines.forEach(l=>brush(curve(shaky(l.p).map(bend)),l.w));
  }
  const tick=now=>{raf=requestAnimationFrame(tick);if(now-last<80)return;t+=Math.min(now-last,120)/1000;last=now;frame++;draw()};
  const run=()=>{const go=seen&&!paused&&!still.matches&&!document.hidden;
    if(go&&!raf)raf=requestAnimationFrame(tick);if(!go&&raf){cancelAnimationFrame(raf);raf=0}
    host.disabled=still.matches;host.setAttribute('aria-label',paused?'Play the rose animation':'Pause the rose animation')};
  host.replaceChildren(cv);host.onclick=()=>{paused=!paused;run()};
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;run()}).observe(host);
  new ResizeObserver(draw).observe(host);
  document.addEventListener('visibilitychange',run);still.addEventListener('change',()=>{run();draw()});
  host.showAt=x=>{paused=true;run();t=x;frame=Math.round(x*12);draw()};
  draw();run();
}
document.querySelectorAll('.rosey-rose').forEach(grow);
})();
