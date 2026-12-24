/* The animated Rosey rose: a polished scarlet flower that turns and slowly opens and closes.
   Put <button class="rose3d"></button> where it should appear. It draws itself in 3D, so there is
   no video to load. Clicking pauses it. Visitors who ask for less motion get a still rose,
   and browsers without 3D get img/rose.webp. */
(()=>{
const VERT=`
attribute vec2 uv; uniform float t; uniform mat3 rot; varying vec3 N,P; varying vec2 U;
const float PI=3.14159265;
// One long sheet wound around the centre; every notch in its edge starts a new petal.
vec3 rose(vec2 u){
  float a=u.y, x=u.x;
  float open=1.+.13*sin(t*.55);
  float phi=(PI/2.)*exp(-a/(8.*PI))*open;
  float m=1.-mod(3.6*a,2.*PI)/PI;
  float e=1.25*m*m-.25, X=1.-.5*e*e;
  float y=1.95653*x*x*(1.27689*x-1.)*(1.27689*x-1.)*sin(phi);
  float r=X*(x*sin(phi)+y*cos(phi)), h=X*(x*cos(phi)-y*sin(phi));
  float w=x*x*.045;                       // a liquid ripple, strongest at the petal edge
  h+=w*sin(a*2.+t*1.1); r+=w*sin(a*3.-t*.9+x*4.);
  return vec3(r*sin(a),h-.27,r*cos(a));
}
void main(){
  vec3 p=rose(uv), n=cross(rose(uv+vec2(0.,.012))-p, rose(uv+vec2(-.012,0.))-p);
  N=rot*n; P=rot*p; U=uv;
  gl_Position=vec4(P.xy*(1.+P.z*.12)*.88,-P.z*.4,1.);
}`;
const FRAG=`
precision highp float; varying vec3 N,P; varying vec2 U;
// The room the metal reflects: soft light above, scarlet all round, dark crimson below.
vec3 room(vec3 r){
  float y=r.y+.14*sin(r.x*3.2+1.)+.06*sin(r.x*7.);   // bent bands give the melted-metal look
  vec3 c=mix(vec3(.16,.0,.01),vec3(.74,.03,.02),smoothstep(-.55,.15,y));
  c=mix(c,vec3(.98,.11,.05),smoothstep(.15,.6,y));
  c=mix(c,vec3(.40,.0,.015),.8*smoothstep(.62,.74,y)*smoothstep(.95,.8,y));
  c=mix(c,vec3(.30,.0,.02),.7*smoothstep(.35,.9,-y+.3*r.x)*smoothstep(12.,2.,U.y));
  c=mix(c,vec3(.32,.0,.01),.7*smoothstep(.13,.0,abs(y+.08)));
  c+=vec3(.9,.80,.76)*.9*smoothstep(.915,.99,dot(r,normalize(vec3(-.45,.72,.55))));
  c+=vec3(.75,.25,.20)*.5*smoothstep(.88,.98,dot(r,normalize(vec3(.85,.15,.45))));
  return c;
}
void main(){
  vec3 n=normalize(N); if(n.z<0.) n=-n;
  vec3 c=room(reflect(vec3(0.,0.,-1.),n));
  c+=vec3(.95,.12,.08)*.3*pow(1.-n.z,3.);
  c=mix(c,vec3(.58,.0,.015),.45*smoothstep(14.,40.,U.y));   // the heart glows a deeper red
  c*=mix(.3,1.,smoothstep(.25,.95,U.x));  // shade deep between the petals
  c+=vec3(1.,.30,.22)*.24*smoothstep(.965,1.,U.x);
  gl_FragColor=vec4(pow(c,vec3(.9)),1.);
}`;
const TURNS=10.5,COLS=1600,ROWS=36,still=matchMedia('(prefers-reduced-motion:reduce)');
function grow(host){
  const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  cv.style.cssText='display:block;width:100%;height:100%';host.style.aspectRatio='1'; // sized here too, in case an old stylesheet is cached
  const flat=()=>host.innerHTML='<img src="img/rose.webp?v=3" alt="" width="640" height="640">';
  if(!gl) return flat();
  const pr=gl.createProgram();
  for(const [k,s] of [[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,FRAG]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)}
  gl.linkProgram(pr); if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) return flat();
  gl.useProgram(pr);
  const v=new Float32Array((COLS+1)*(ROWS+1)*2),ix=new Uint16Array(COLS*ROWS*6);let i=0,j=0;
  for(let c=0;c<=COLS;c++)for(let r=0;r<=ROWS;r++){v[i++]=.02+.98*r/ROWS;v[i++]=Math.PI*2*(TURNS*c/COLS-3/3.6)}
  for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++){const a=c*(ROWS+1)+r,b=a+ROWS+1;ix.set([a,b,a+1,b,b+1,a+1],j);j+=6}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  const at=gl.getAttribLocation(pr,'uv'),uT=gl.getUniformLocation(pr,'t'),uR=gl.getUniformLocation(pr,'rot');
  gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  let t=2,last=0,seen=true,paused=false,raf=0;
  const draw=()=>{
    const s=Math.round(host.clientWidth*Math.min(devicePixelRatio||1,2)); if(!s) return;
    if(cv.width!==s){cv.width=cv.height=s;gl.viewport(0,0,s,s)}
    const a=t*.5,b=1.16+.13*Math.sin(t*.4),z=.12*Math.sin(t*.31),[ca,sa,cb,sb,cz,sz]=[Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b),Math.cos(z),Math.sin(z)];
    // spin about the stem, tip the bloom toward the viewer, then sway
    const m=[[ca,0,sa],[sb*sa,cb,-sb*ca],[-cb*sa,sb,cb*ca]],q=[m[0].map((x,k)=>cz*x-sz*m[1][k]),m[0].map((x,k)=>sz*x+cz*m[1][k]),m[2]];
    gl.uniformMatrix3fv(uR,false,[0,1,2].flatMap(k=>[q[0][k],q[1][k],q[2][k]]));
    gl.uniform1f(uT,t);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
  };
  const tick=now=>{raf=requestAnimationFrame(tick);if(now-last<30)return;t+=Math.min(now-last,60)/1000;last=now;draw()};
  const run=()=>{const go=seen&&!paused&&!still.matches&&!document.hidden;
    if(go&&!raf)raf=requestAnimationFrame(tick);if(!go&&raf){cancelAnimationFrame(raf);raf=0}
    host.disabled=still.matches;host.setAttribute('aria-label',paused?'Play the turning rose':'Pause the turning rose')};
  host.replaceChildren(cv);host.type='button';host.onclick=()=>{paused=!paused;run()};
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;run()}).observe(host);
  new ResizeObserver(draw).observe(host);
  document.addEventListener('visibilitychange',run);still.addEventListener('change',run);
  cv.addEventListener('webglcontextlost',()=>{paused=true;run();flat()});
  host.showAt=x=>{paused=true;run();t=x;draw()};
  draw();run();
}
document.querySelectorAll('.rose3d').forEach(grow);
})();
