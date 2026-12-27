/* SmartVibe 피규어 캐릭터: 「넷이요! 수학 4목」·「각도대장 알까기」와 같은 방식, 의상은 십이지 비트의 밴드 무대복 */
window.Figs=(()=>{const T=THREE,TAU=Math.PI*2,rad=d=>d*Math.PI/180,INK='#2c1511';
const starShape=(r,q)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*TAU/10+TAU/4,k=i%2?r*q:r;i?s.lineTo(k*Math.cos(a),k*Math.sin(a)):s.moveTo(k*Math.cos(a),k*Math.sin(a))}s.closePath();return s};
const cap=(r,l,c,n)=>{const p=[];for(let i=0;i<=c;i++){const a=-Math.PI/2+i/c*Math.PI/2;p.push(new T.Vector2(r*Math.cos(a),r*Math.sin(a)-l/2))}for(let i=0;i<=c;i++){const a=i/c*Math.PI/2;p.push(new T.Vector2(Math.max(0,r*Math.cos(a)),r*Math.sin(a)+l/2))}return new T.LatheGeometry(p,n)};
const heart=(c,x,y,r,f)=>{c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.7,y-r*.1,x-r*.9,y-r*1.25,x,y-r*.45);c.bezierCurveTo(x+r*.9,y-r*1.25,x+r*1.7,y-r*.1,x,y+r);c.fillStyle=f;c.fill()};
const ZOO=[
 {n:'쥐',f:'#aeb6cc',i:'#f7b9c5',m:'#edf0f8',b:.22,v:76},{n:'소',f:'#8d5937',i:'#edb99c',m:'#f6cfb8',b:.32,v:50},{n:'호랑이',f:'#fb9f28',i:'#ffe3b0',m:'#fff7e8',b:.18,v:55},
 {n:'토끼',f:'#fff1ee',i:'#ffafc0',m:'#ffffff',b:.12,v:74},{n:'용',f:'#2eb086',i:'#ffcf4a',m:'#cdf4d2',b:.34,v:52},{n:'뱀',f:'#93cc3b',i:'#d9ec9a',m:'#ecf8bb',b:.2,v:68},
 {n:'말',f:'#ad6838',i:'#f0c39f',m:'#f0cfab',b:.4,v:58},{n:'양',f:'#f4d3b2',i:'#ffc0b5',m:'#fde8d5',b:.18,v:70},{n:'원숭이',f:'#8a5534',i:'#f7d2a9',m:'#fbdcb7',b:.16,v:67},
 {n:'닭',f:'#fffaf0',i:'#ea3b2c',m:'#ffb020',b:0,v:72},{n:'개',f:'#e6b169',i:'#8f5a2a',m:'#fff5e2',b:.26,v:62},{n:'돼지',f:'#ffb0c1',i:'#f0849b',m:'#f0849b',b:.06,v:60}];
const GEO={s:new T.SphereGeometry(1,20,14),c:new T.ConeGeometry(1,1,20),y:new T.CylinderGeometry(1,1,1,24),t:new T.TorusGeometry(1,.14,10,32),b:new T.BoxGeometry(1,1,1),k:cap(1,1,6,14)};
const P=(g,c,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>({g,c,x,y,z,sx,sy,sz,rx,ry,rz});
const M=(...a)=>{const p=P(...a);return[p,{...p,x:-p.x,ry:-p.ry,rz:-p.rz}]};
// 배경 소품은 면 수를 줄인 도형으로 그려 휴대폰에서도 가볍게 돌립니다
const LOW={s:new T.SphereGeometry(1,12,8),c:new T.ConeGeometry(1,1,12),y:new T.CylinderGeometry(1,1,1,12),t:new T.TorusGeometry(1,.14,6,14),b:GEO.b,k:cap(1,1,3,8)};
function merge(parts,low){
 const pos=[],nor=[],col=[],idx=[],m=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),c=new T.Color(),q=new T.Quaternion(),e=new T.Euler();
 for(const p of parts.flat(3)){const g=typeof p.g==='string'?(low||Math.max(p.sx,p.sy,p.sz)<.27?LOW:GEO)[p.g]:p.g,A=g.attributes.position,N=g.attributes.normal,o=pos.length/3;
  m.compose(new T.Vector3(p.x,p.y,p.z),q.setFromEuler(e.set(p.rx,p.ry,p.rz)),new T.Vector3(p.sx,p.sy,p.sz));nm.getNormalMatrix(m);c.set(p.c).convertSRGBToLinear();
  for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b)}
  if(g.index)for(let i=0;i<g.index.count;i++)idx.push(o+g.index.getX(i));else for(let i=0;i<A.count;i++)idx.push(o+i)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.setIndex(idx);return G}

/* 이 재질만 사진처럼 계산한다: 선형 색 → 필름 톤 → 화면 색. 배경의 만화 칠은 그대로 둔다 */
const film=(m,k,key)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('void main() {',`vec3 aces(vec3 c){c*=.98/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);return clamp(c,0.,1.);}
void main() {`).replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=1.42;reflectedLight.directSpecular*=1.3;reflectedLight.indirectDiffuse*=.4;').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`float rimF=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=vec3(1.,.95,.88)*rimF*${k.toFixed(2)}*(.35+.65*clamp(normal.y*.5+.6,0.,1.));
outgoingLight=aces(outgoingLight*.86);outgoingLight=clamp(mix(vec3(dot(outgoingLight,vec3(.2126,.7152,.0722))),outgoingLight,1.16),0.,1.);outgoingLight=mix(pow(outgoingLight,vec3(.41666))*1.055-.055,outgoingLight*12.92,vec3(lessThanEqual(outgoingLight,vec3(.0031308))));
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`)};m.customProgramCacheKey=()=>'film'+k+key;m.fog=false;return m};
const matC=film(new T.MeshStandardMaterial({vertexColors:true,roughness:.52,envMapIntensity:.8,side:T.DoubleSide}),.42,'c'),matG=film(new T.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.12,envMapIntensity:1.15,side:T.DoubleSide}),.3,'g');
const cache={},memo=(k,f)=>cache[k]||(cache[k]=f());let env=null,rawR=null;
/* 버튼 색과 같은 계열이면서 천 느낌이 나는 진한 색 */
const DEEP={'#ff4f78':'#f21d50','#1fd6a0':'#00b384','#2f9dff':'#0a78f0','#a974ff':'#7f3dee'},deep=c=>DEEP[c]||c;
const canvasTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};

const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineWidth=w;c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.stroke()};
const poly=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()};
const starP=(c,x,y,r,f)=>{c.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=i*TAU/10-TAU/4;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();c.fillStyle=f;c.fill()};
const IRIS=['#7b5bd6','#8a4a22','#c8741a','#e0567c','#1aa27a','#6b8f14','#7a4424','#3f86c9','#8a4f22','#d9691c','#7a4a22','#c84f78'];
const fur=(c,dark)=>{let g=c.createRadialGradient(-.25,-.55,.05,0,-.1,1.25);g.addColorStop(0,dark?'#ffffff30':'#ffffff66');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#5a1c0826');c.fillStyle=g;c.fillRect(-1.1,-1.1,2.2,2.2)};
const soft=(c,x,y,r,k,sy=.72)=>{c.save();c.translate(x,y);c.scale(1,sy);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,k);g.addColorStop(.45,k);g.addColorStop(1,k.slice(0,7)+'00');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
function paint(c,id,e){const boss18=false;
 const z=ZOO[id];if(boss18)id=0;const D=(x,y,a,b,f,r=0)=>{el(c,-x,y,a,b,f,r);el(c,x,y,a,b,f,-r)},dark=false,line=dark?'#0f0c18':INK;
 c.fillStyle=z.f;c.fillRect(-1.1,-1.1,2.2,2.2);fur(c,dark);
 if(id===2){ln(c,[[-.2,-.72],[.2,-.72]],.075,INK);ln(c,[[-.15,-.58],[.15,-.58]],.07,INK);ln(c,[[0,-.98],[0,-.46]],.075,INK);for(const s of[-1,1])ln(c,[[s*.5,-.92],[s*.34,-.68]],.09,INK);for(const s of[-1,1])for(const y of[-.12,.14,.4])ln(c,[[s*1.05,y-.05],[s*.72,y+.03]],.09,INK)}
 if(id===5)for(const[x,y]of[[-.3,-.66],[.3,-.66],[0,-.5],[0,-.8]])el(c,x,y,.13,.09,'#69a324');
 if(id===8){D(.34,-.12,.4,.42,z.m);el(c,0,.36,.66,.5,z.m)}
 if(id===10)el(c,.38,-.16,.34,.38,z.i);
 if(id===12){D(.42,-.06,.44,.27,z.i,.35);ln(c,[[0,-1],[0,-.3]],.16,'#c9bfb0');for(const s of[-1,1])ln(c,[[s*.75,-.42],[s*.3,-.42]],.1,z.m)}
 if(id===13)for(const[x,y,r]of[[-.55,-.6,.08],[.2,-.72,.1],[.62,.3,.08],[-.7,.2,.07],[.45,-.55,.06]])el(c,x,y,r,r,z.i);
 if(id===15){for(const s of[-1,1]){c.beginPath();c.moveTo(s*1.1,-.1);c.quadraticCurveTo(s*.5,.05,s*.12,.2);c.lineTo(0,1.1);c.lineTo(s*1.1,1.1);c.fillStyle=z.m;c.fill()}}
 if([0,2,3,10,12,16,17].includes(id)){D(.17,.3,.27,.22,z.m);el(c,0,.42,.27,.2,z.m)}
 if([1,4,5,6].includes(id))el(c,0,.4,.55,.36,z.m);if(id===13)el(c,0,.62,.95,.4,z.m);
 if(id===16){ln(c,[[.2,-.5],[.52,.1]],.06,'#f1c7b0');for(const k of[.15,.5,.8])ln(c,[[.2+.32*k-.08,-.5+.6*k+.04],[.2+.32*k+.08,-.5+.6*k-.04]],.045,'#f1c7b0')}
 if(id===6)poly(c,[[-.13,-1],[.13,-1],[.17,-.1],[0,.12],[-.17,-.1]],'#fff3e2');if(id===1){el(c,.62,-.5,.3,.26,'#f7e6d4');el(c,-.75,.42,.22,.26,'#f7e6d4')}if(id===0||id===11||id===7)soft(c,0,-.62,.42,'#ffffff55');
 for(const s of[-1,1]){soft(c,s*.66,.2,.25,dark?'#ff5a8a55':'#ff5a6a66');}
 const lx=.37,ey=-.1,brow=dark?'#e9d9ff':line;
 if(e==='hit'||e==='frozen')for(const s of[-1,1])ln(c,[[s*(lx+.15),ey-.15],[s*(lx-.13),ey],[s*(lx+.15),ey+.15]],.09,dark?'#ffe08a':line);
 else if(e==='laugh'||e==='blink')for(const s of[-1,1]){c.beginPath();if(e==='blink')c.arc(s*lx,ey-.06,.16,.15*Math.PI,.85*Math.PI);else c.arc(s*lx,ey+.1,.17,Math.PI*1.05,TAU*.975);c.lineWidth=.09;c.lineCap='round';c.strokeStyle=dark?'#ffe08a':line;c.stroke()}
 else if(e==='love')for(const s of[-1,1]){heart(c,s*lx,ey,.27,line);heart(c,s*lx,ey,.21,'#ff4f78');el(c,s*lx-.07,ey-.07,.045,.035,'#fff')}
 else if(e==='win')for(const s of[-1,1]){starP(c,s*lx,ey,.29,line);starP(c,s*lx,ey,.23,'#ffc800')}
 else for(const s of[-1,1]){const w=e==='worry'?.21:.2,h=e==='worry'?.27:.25;
  if(z.evil){el(c,s*lx,ey,w+.05,h+.02,line);el(c,s*lx,ey,w,h-.03,id===17?'#ffe14a':id===14?'#ff5b4a':'#ffeeb0');el(c,s*lx,ey+.01,id===17||id===13?.055:.1,e==='worry'?.08:.17,line);el(c,s*lx-.06,ey-.1,.06,.07,'#fff');el(c,s*lx+.06,ey+.08,.03,.034,'#fff')}
  else{const W=w*.88,H=h*.92,x=s*lx;el(c,x,ey,W,H,'#241110');c.save();c.beginPath();c.ellipse(x,ey,W*.9,H*.92,0,0,TAU);c.clip();const g=c.createLinearGradient(0,ey,0,ey+H*1.1);g.addColorStop(0,IRIS[id]+'00');g.addColorStop(1,IRIS[id]+'b8');c.fillStyle=g;c.fillRect(x-W,ey,W*2,H*1.2);c.restore();
   el(c,x-.055,ey-.095,.066,.075,'#fff');el(c,x+.06,ey+.085,.03,.034,'#ffffffcc')}
  if(e==='aim'||e==='attack'||(z.evil&&e==='idle')){c.save();c.beginPath();c.ellipse(s*lx,ey,w+.09,h+.09,0,0,TAU);c.clip();poly(c,[[s*.68,ey-.42],[s*.12,ey-.12],[s*.12,ey-.5]],id===12||(id===10&&s>0)?z.i:id===8?z.m:z.f);c.restore();ln(c,[[s*.64,ey-.4],[s*.2,ey-.2]],.1,brow)}
  if(e==='sad'||e==='worry')ln(c,[[s*.6,ey-.31],[s*.24,ey-.43]],.08,brow)}
 if(e==='sad')for(const s of[-1,1]){el(c,s*.44,.28,.09,.18,'#4bb4f5');el(c,s*.42,.24,.03,.07,'#fff')}
 if(e==='worry'){el(c,.74,-.42,.09,.15,'#4bb4f5');el(c,.71,-.44,.03,.05,'#fff')}
 const open=e==='love'||e==='attack'||e==='laugh'||e==='win';
 if(id!==9&&id!==14){
  if([0,2,3,10,12,15,16,17].includes(id)){el(c,0,.17,.12,.09,id===0||id===3||id===17?'#f0708c':line);el(c,-.03,.14,.04,.025,'#ffffffaa')}
  if(id===1||id===4||id===6||id===5||id===13)D(id===5||id===13?.08:.2,id===13?.12:.28,.05,.06,dark?'#000':'#6a3524');
  const my=[1,4,5,6,11,13].includes(id)?.5:.36;
  if(open){c.beginPath();c.moveTo(-.29,my);c.quadraticCurveTo(0,my-.05,.29,my);c.quadraticCurveTo(.25,my+.38,0,my+.38);c.quadraticCurveTo(-.25,my+.38,-.29,my);c.fillStyle='#7a1a22';c.fill();el(c,0,my+.27,.14,.08,'#ff7f86');c.fillStyle='#fff';if(z.evil){poly(c,[[-.2,my-.01],[-.08,my-.02],[-.14,my+.12]],'#fff');poly(c,[[.2,my-.01],[.08,my-.02],[.14,my+.12]],'#fff')}else c.fillRect(-.13,my-.02,.26,.07)}
  else if(e==='hit')el(c,0,my+.12,.12,.15,'#7a1a22');
  else{c.beginPath();if(e==='sad'||e==='worry')c.arc(0,my+.22,.17,Math.PI*1.15,Math.PI*1.85);else if(e==='frozen')for(let i=-3;i<4;i++)c.lineTo(i*.08,my+.1+(i%2?.05:-.05));else if(z.evil){c.moveTo(-.22,my+.02);c.quadraticCurveTo(.05,my+.18,.27,my-.06)}else{c.arc(-.1,my,.1,0,Math.PI);c.moveTo(.2,my);c.arc(.1,my,.1,0,Math.PI)}c.lineWidth=.065;c.lineCap='round';c.strokeStyle=dark?'#ffe08a':line;c.stroke();if(z.evil&&e==='idle')poly(c,[[.1,my+.07],[.2,my+.04],[.17,my+.17]],'#fff')}
  if(id===3&&!open){c.fillStyle='#fff';c.fillRect(-.08,my+.08,.16,.15);ln(c,[[0,my+.09],[0,my+.2]],.02,'#d9b9b9')}
  if([0,2,15,17].includes(id))for(const s of[-1,1])for(const y of[.24,.4])ln(c,[[s*.48,y],[s*.95,y+(y-.33)]],.028,dark?'#cfc6e6':'#2c151199')}
 if(e==='ink')for(const[x,y,r]of[[-.35,-.25,.42],[.4,.05,.36],[-.1,.45,.27],[.55,-.55,.18],[-.75,.3,.15]]){el(c,x,y,r,r*.92,'#15111c');el(c,x-r*.35,y-r*.35,r*.2,r*.13,'#ffffff55')}
 if(e==='frozen'){c.fillStyle='#7fd4ff77';c.fillRect(-1.1,-1.1,2.2,2.2)}
}
// 뒤통수 무늬
function paintBack(c,id,e){if(id>11){c.fillStyle=ZOO[id].f;c.fillRect(-1.1,-1.1,2.2,2.2);return}const z=ZOO[id];c.fillStyle=z.f;c.fillRect(-1.1,-1.1,2.2,2.2);fur(c,id===14||id===17);
 if(id===2){for(const x of[-.24,0,.24])ln(c,[[x,-1.05],[x*.8,-.45]],.11,INK);for(const s of[-1,1])for(const y of[-.17,.09,.35,.6])ln(c,[[s*1.05,y],[s*.5,y+.05]],.09,INK)}
 if(id===1){el(c,-.4,-.1,.34,.28,'#f3e3d3');el(c,.42,.3,.27,.32,'#f3e3d3');el(c,.3,-.6,.2,.15,'#f3e3d3')}
 if(id===10){el(c,-.35,-.2,.36,.4,z.i);el(c,.45,.4,.22,.24,z.i)}
 if(id===5||id===4||id===13)for(const[x,y,r]of[[0,-.45,.16],[-.4,-.1,.13],[.4,-.1,.13],[0,.2,.17],[-.35,.5,.11],[.35,.5,.11]])el(c,x,y,r,r*.8,id===5?'#69a324':id===4?'#1f8f6b':z.i);
 if(id===12){ln(c,[[0,-1.05],[0,.7]],.24,z.i);for(const s of[-1,1])ln(c,[[s*.45,-.7],[s*.5,.5]],.1,'#a79e92')}
 if(id===15)el(c,0,1.0,.8,.45,z.m);
 if(e==='frozen'){c.fillStyle='#7fd4ff77';c.fillRect(-1.1,-1.1,2.2,2.2)}}
const faceTex=(id,e)=>memo(`f${id}${e}`,()=>canvasTex(1024,512,c=>{for(const[x,f]of[[256,()=>paint(c,id,e)],[768,()=>paintBack(c,id,e)]]){c.save();c.beginPath();c.rect(x-256,0,512,512);c.clip();c.translate(x,256);c.scale(512/2.1,512/2.1);f();c.restore()}}));
const headGeo=id=>memo('h'+id,()=>{let g=new T.SphereGeometry(1,32,24);const p=g.attributes.position,b=ZOO[id].b;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  x*=1+.075*Math.exp(-(((y+.28)/.42)**2))-.03*Math.max(0,y);if(z>0)z+=b*Math.exp(-((x/.46)**2)-(((y+.3)/.36)**2));
  p.setXYZ(i,x,y*.94,z*.95)}
 g.computeVertexNormals();
 // 앞면은 얼굴 그림, 뒷면은 뒤통수 그림을 씁니다
 g=g.toNonIndexed();const q=g.attributes.position,u=g.attributes.uv;for(let i=0;i<q.count;i+=3){const back=q.getZ(i)+q.getZ(i+1)+q.getZ(i+2)<-.001;for(let j=i;j<i+3;j++){const x=q.getX(j),y=q.getY(j)/.94;u.setXY(j,back?.75-x/4.2:.25+x/4.2,.5+y/2.1)}}return g});

function headParts(id){const z=ZOO[id],e=(x,y,r,t=.16)=>[M('s',z.f,x,y,-.06,r,r,t),M('s',z.i,x,y,.06,r*.64,r*.64,t*.62)];switch(id){
 case 0:return[e(.8,.74,.52),P('c',z.f,.04,1.02,.12,.1,.3,.1,.4,0,-.3),P('c',z.f,-.07,1.0,.1,.08,.24,.08,.4,0,.4)];
 case 1:return[M('c','#fff3d6',.62,1.02,0,.17,.62,.17,0,0,-.35),M('s','#5a3a26',.55,.8,0,.2,.12,.2),M('s',z.f,1.06,.36,0,.36,.18,.13,0,0,.25),M('s',z.i,1.08,.36,.08,.24,.1,.08,0,0,.25),P('s','#5a3a26',0,.92,.2,.32,.16,.3)];
 case 2:return[e(.66,.78,.33),M('s','#fff7e8',.66,.79,-.12,.2,.2,.1),M('c','#fff7e8',1.0,-.22,.1,.16,.4,.16,0,0,-2),M('c',z.f,1.02,-.02,.06,.15,.36,.15,0,0,-1.75)];
 case 3:return[M('s',z.f,.36,1.45,-.06,.22,.7,.14,0,0,-.15),M('s',z.i,.37,1.45,.05,.12,.52,.08,0,0,-.15),M('s','#ffffff',.92,-.3,.12,.2,.24,.2),P('s','#ffffff',0,.94,.18,.22,.17,.24),M('s','#ffffff',.14,.9,.22,.14)];
 case 4:return[M('k',z.i,.44,1.2,0,.075,.4,.075,0,0,-.3),M('k',z.i,.72,1.42,0,.06,.22,.06,0,0,-1.1),M('k',z.i,.4,1.5,0,.06,.2,.06,0,0,.5),[-.5,-.1,.3,.65].map((y,i)=>M('c','#f2683a',1.02,y,-.2,.2,.62,.12,0,0,-1.35+i*.22)),[.9,.55,.1].map((y,i)=>P('c','#f2683a',0,y+.12,-.35-i*.32,.14,.5,.22,-.5-i*.4)),M('s',z.f,.22,-.02,1.14,.13,.1,.13),[1,-1].map(k=>P(new T.TubeGeometry(new T.CatmullRomCurve3([[.42,-.36,1.08],[.78,-.42,.98],[1.12,-.28,.84],[1.26,-.02,.76]].map(q=>new T.Vector3(q[0]*k,q[1],q[2]))),18,.034,6),z.i,0,0,0,1))];
 case 5:return[P('s','#69a324',0,-.12,-.34,1.32,1,.42),M('s','#ffd257',.86,-.2,-.02,.16,.2,.08),P('c','#69a324',0,1.0,-.1,.14,.36,.3,-.3)];
 case 6:return[M('c',z.f,.42,1.06,-.05,.19,.56,.13,0,0,-.15),M('c',z.i,.42,1.04,.03,.11,.4,.08,0,0,-.15),[[0,.92,.42],[0,1.06,.08],[0,.98,-.32],[0,.66,-.7],[0,.2,-.94],[0,-.25,-.98]].map(([x,y,q])=>P('s','#43240f',x,y,q,.27,.26,.3)),P('s','#43240f',.12,.72,.72,.2,.26,.16)];
 case 7:return[[...Array(13)].map((_,i)=>{const a=rad(165+i*17.5-360*(i>99));return P('s','#fffdf6',.86*Math.cos(a+Math.PI*.0),-.86*Math.sin(a),-.12,.34)}),[...Array(6)].map((_,i)=>P('s','#fffdf6',.5*Math.cos(i*1.05),.5+.42*Math.sin(i*1.05),-.62,.42)),[-.38,0,.38].map(x=>P('s','#fffdf6',x,.78,.45,.3)),P('s','#fffdf6',0,0,-.5,.92),M('t','#c99b61',1.02,.12,.02,.27,.27,.5,0,.5,0),M('t','#c99b61',1.12,.1,.12,.13,.13,.45,0,.5,0)];
 case 8:return[M('s',z.f,1.05,.02,-.05,.36,.4,.15),M('s',z.i,1.07,.02,.05,.23,.27,.1),P('c',z.f,0,1.02,.1,.2,.32,.2,.3)];
 case 9:return[P('s',z.i,0,1.0,.38,.16,.3,.26),P('s',z.i,0,1.16,.05,.16,.38,.27),P('s',z.i,0,1.02,-.32,.16,.3,.26),P('c',z.m,0,-.16,1.12,.24,.52,.2,Math.PI/2),P('c','#e08a10',0,-.34,1.02,.17,.34,.1,Math.PI/2),M('s',z.i,.1,-.56,.88,.12,.22,.1)];
 case 10:return[M('s',z.i,.98,.18,-.02,.2,.58,.34,0,0,.2),P('s',z.f,0,.97,.1,.16,.15,.2),M('s',z.f,.12,.93,.12,.12,.12,.16)];
 case 11:return[P('s','#ffb0c1',0,.95,.1,.07,.16,.07),P('s','#ffb0c1',.08,1.0,.1,.06,.13,.06,0,0,-.6),M('c',z.i,.62,.88,.1,.3,.5,.14,.25,0,-.55),P('y',z.m,0,-.2,1.02,.33,.3,.25,Math.PI/2),M('s','#9d3f57',.11,-.2,1.17,.055,.09,.04)];
}}
function hatParts(h){switch(h){
 case 1:return[P('y',Y,0,.94,0,.52,.24,.52),[...Array(6)].map((_,i)=>[P('c',Y,.46*Math.sin(i*TAU/6),1.2,.46*Math.cos(i*TAU/6),.15,.38,.12),P('s',i%2?'#2aa7ff':'#ff3b5c',.5*Math.sin(i*TAU/6),.96,.5*Math.cos(i*TAU/6),.08),P('s','#fff3b8',.46*Math.sin(i*TAU/6),1.41,.46*Math.cos(i*TAU/6),.06)])];
 case 2:return[P('c','#ff4f86',.3,.86,.42,.26,.44,.16,0,0,-1.25),P('c','#ff4f86',.84,.66,.42,.26,.44,.16,0,0,1.9),P('s','#d62463',.57,.76,.46,.14)];
 case 3:return[M('t','#1656b8',.37,.08,.98,.27,.27,.35),P('b','#1656b8',0,.1,1.04,.22,.06,.06),M('b','#1656b8',.82,.1,.6,.06,.06,.8,0,.45)];
 case 4:return[P('y','#1d1918',0,.86,0,1.28,.05,1.28),P('y','#2a2423',0,1.2,0,.48,.66,.48),P('y','#a3282f',0,.94,0,.5,.12,.5),M('s','#a3282f',.92,-.05,.25,.05,.5,.05)];
 case 5:return[P('t','#ffffff',0,.46,0,.93,.93,1.1,Math.PI/2),P('s','#ff3030',0,.5,.92,.14,.14,.08),M('c','#fff',.25,.32,-1.05,.12,.5,.06,.4,0,.6)];
 case 12:return[P('s','#ff3b5c',0,1.12,.1,.24),P('k','#2f9e44',.08,1.42,.1,.03,.12,.03,0,0,-.4)];
 case 13:return[P('t','#ff7db4',0,0,-.05,.92,.92,1.9),[...Array(14)].map((_,i)=>P('k',['#fff','#ffd23e','#5fd0ff','#8f52d8'][i%4],.98*Math.cos(i*.449),.98*Math.sin(i*.449),.2,.045,.07,.045,0,0,i*1.3))];
 case 17:return[P('y','#ffd23e',0,.95,0,.6,.16,.6),P('s','#ffd23e',0,1.12,0,.18)];
 case 18:return[M('s',z.f,.72,.72,-.05,.3,.3,.14),M('s',z.i,.72,.72,.05,.18,.18,.09),P('c','#6f63d9',.12,1.2,-.1,.72,1.1,.72,0,0,-.35),P('t','#fff',0,.78,-.05,.72,.72,1.2,Math.PI/2),P('s','#fff',.62,1.66,-.1,.2),M('s','#ffd23e',.3,1.1,.5,.08)];}}
const Y='#ffc628';
function hatParts(h){switch(h){
 case 1:return[P('y',Y,0,.94,0,.52,.24,.52),[...Array(6)].map((_,i)=>[P('c',Y,.46*Math.sin(i*TAU/6),1.2,.46*Math.cos(i*TAU/6),.15,.38,.12),P('s',i%2?'#2aa7ff':'#ff3b5c',.5*Math.sin(i*TAU/6),.96,.5*Math.cos(i*TAU/6),.08),P('s','#fff3b8',.46*Math.sin(i*TAU/6),1.41,.46*Math.cos(i*TAU/6),.06)])];
 case 2:return[P('c','#ff4f86',.3,.86,.42,.26,.44,.16,0,0,-1.25),P('c','#ff4f86',.84,.66,.42,.26,.44,.16,0,0,1.9),P('s','#d62463',.57,.76,.46,.14)];
 case 3:return[M('t','#1656b8',.37,.08,.98,.27,.27,.35),P('b','#1656b8',0,.1,1.04,.22,.06,.06),M('b','#1656b8',.82,.1,.6,.06,.06,.8,0,.45)];
 case 4:return[P('y','#1d1918',0,.86,0,1.28,.05,1.28),P('y','#2a2423',0,1.2,0,.48,.66,.48),P('y','#a3282f',0,.94,0,.5,.12,.5),M('s','#a3282f',.92,-.05,.25,.05,.5,.05)];
 case 5:return[P('t','#ffffff',0,.46,0,.93,.93,1.1,Math.PI/2),P('s','#ff3030',0,.5,.92,.14,.14,.08),M('c','#fff',.25,.32,-1.05,.12,.5,.06,.4,0,.6)];
 case 6:return[P('s','#54d05a',0,.8,0,.9,.62,.9),P('t','#8bea7e',0,.66,0,.86,.86,.9,Math.PI/2),P('s','#fff',0,1.4,0,.3,.18,.3),P('s','#ff3b5c',0,1.6,0,.18)];
 case 7:return[P('t','#e0a458',0,.92,0,.62,.62,2,Math.PI/2),P('t','#ff7db4',0,1.0,0,.62,.62,1.8,Math.PI/2),[...Array(12)].map((_,i)=>P('k',['#fff','#ffd23e','#5fd0ff'][i%3],.62*Math.sin(i*.524),1.16,.62*Math.cos(i*.524),.035,.05,.035,1.4,i))];
 case 8:return[P('y','#d9dfe8',0,.92,0,.66,.12,.66),P('y','#d9dfe8',0,1.25,0,.1,.6,.1),P('y','#7a4327',0,1.0,0,.6,.08,.6),P('y','#d9dfe8',0,1.4,0,.36,.1,.36),P('s','#7a4327',0,1.5,0,.3,.22,.3),[...Array(8)].map((_,i)=>P('k','#7a4327',.34*Math.sin(i*.785),1.24,.34*Math.cos(i*.785),.06,.13,.06))];
 case 9:return[[...Array(8)].map((_,i)=>P('s',i%2?'#a9dcff':'#ffb7dc',.5*Math.sin(i*.785),1.05,.5*Math.cos(i*.785),.42)),P('s','#ffd3ec',0,1.42,0,.5)];
 case 10:return[P('b','#7fd3ff',0,1.35,0,.62,.95,.34),P('y','#7fd3ff',0,1.82,0,.31,.34,.31,Math.PI/2),P('b','#fff',0,1.0,0,.66,.3,.38),P('b','#d9a868',0,.8,0,.16,.4,.1)];
 case 11:return[P('s','#ffd23e',0,.58,0,1.02,.72,1.02),P('y','#ffd23e',0,.62,.2,1.12,.08,1.16),P('b','#fff',0,1.05,.1,.2,.5,1.4),P('s','#ff3b5c',0,.86,.93,.16,.16,.08)];
 case 12:return[P('c','#ff5a7a',0,1.42,0,.55,1.15,.55),[0,1,2].map(i=>P('t',['#ffd23e','#fff','#5fd0ff'][i],0,1.1+i*.27,0,.47-i*.13,.47-i*.13,.6,Math.PI/2)),P('s','#ffd23e',0,2.02,0,.17),M('s','#fff',.12,2.06,0,.09)];
 case 13:return[P(new T.TorusGeometry(1.06,.08,10,30,Math.PI),'#2b2f45',0,.05,0,1),M('y','#ff4f6e',1.04,0,0,.36,.22,.36,0,0,Math.PI/2),M('y','#2b2f45',.93,0,0,.4,.12,.4,0,0,Math.PI/2),M('s','#fff',1.16,0,0,.06,.16,.16)];
 case 14:return[P('y','#ffffff',0,1.0,0,.62,.46,.62),P('t','#e8e4da',0,.82,0,.62,.62,.6,Math.PI/2),P('s','#fff',0,1.5,0,.5,.36,.5),[...Array(7)].map((_,i)=>P('s','#fff',.5*Math.sin(i*.9),1.4,.5*Math.cos(i*.9),.36,.33,.36))];
 case 15:return[P('s','#a9713f',0,.6,-.05,.97,.62,.97),P('s','#7d4d26',0,.62,.86,.6,.08,.42,.25),P('s','#7d4d26',0,.62,-.92,.6,.08,.42,-.25),M('s','#8f5a2d',.86,.62,0,.14,.4,.34),P('s','#d8a466',0,1.2,-.05,.13),[-.4,0,.4].map(x=>P('b','#c98f55',x,.98-Math.abs(x)*.25,.32,.05,.05,1,.6))];
 case 16:return[M('t','#1b45c4',.37,.08,.96,.31,.31,.7),P('b','#1b45c4',0,.12,1.03,.2,.16,.08),M('c','#1b45c4',.86,.38,.62,.2,.62,.1,.1,.6,-.75),P(starGeo(),'#ffd23e',0,.5,.9,.26,.26,.26,-.45)];
 case 17:return[P('t','#3b3f5c',0,.66,0,.76,.76,.7,Math.PI/2),M('y','#3b3f5c',.4,1.2,0,.035,.85,.035,0,0,-.3),M(starGeo(),'#ffd23e',.54,1.72,0,.3)];
 case 18:return[P('t','#4e9a3f',0,.6,0,.86,.86,.7,Math.PI/2),[...Array(9)].map((_,i)=>{const a=i*TAU/9,x=.88*Math.sin(a),z=.88*Math.cos(a),c=['#ff7eb0','#fff','#ffd23e','#b58bff'][i%4];return[...Array(5)].map((_,k)=>P('s',c,x+.13*Math.cos(k*1.257)*Math.cos(a),.66+.13*Math.sin(k*1.257),z-.13*Math.cos(k*1.257)*Math.sin(a),.1)).concat(P('s',i%4===2?'#ff8a1f':'#ffe15a',x*1.07,.66,z*1.07,.08))})];
 case 50:return[P('y','#d7263d',0,1.06,-.02,.56,.62,.52),P('y','#ffffff',0,1.33,-.02,.6,.1,.56),P('y',Y,0,.8,-.02,.59,.1,.55),P('s','#1f1a2b',0,.74,.42,.52,.05,.3,.18),P(starGeo(),Y,0,1.06,.52,.17,.17,.2),P('k','#fff',0,1.5,.12,.12,.16,.12),P('s','#fff6d8',0,1.7,.12,.16,.18,.16)];
 case 51:return[P('t','#fff',0,.56,0,.93,.93,1,Math.PI/2),P(starGeo(),'#ffd23e',0,.6,.93,.24,.24,.2,-.3),M(starGeo(),'#ff6fae',.42,.6,.85,.13,.13,.2,-.3,.45)];
 default:return[]}}
const starGeo=()=>memo('sg',()=>{const g=new T.ExtrudeGeometry(starShape(1,.5),{depth:.25,bevelSize:.08,bevelThickness:.08,bevelSegments:2});g.center();return g});

/* 동물마다 어울리는 무대 소품 */
const ID=['rat','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'],HATS=[13,51,50,2,1,17,51,18,3,13,50,12];
const tint=(c,k)=>'#'+new T.Color(c).lerp(new T.Color('#fff'),k).getHexString(),shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
/* 마칭 밴드 무대복: 금줄 재킷, 금술 어깨, 흰 바지, 금띠 장화 */
function suit(a,k){const z=ZOO[a],d=shade(k,.62),pt='#fffaf2';return[
 P('s',pt,0,.6,0,.45,.28,.38),P('s',k,0,.9,0,.5,.4,.42),P('s',k,0,.72,0,.545,.2,.46),P('t',Y,0,.62,0,.535,.455,.36,Math.PI/2),
 P('b',pt,0,.93,.375,.24,.44,.1,-.13),[.76,.9,1.04].map((y,i)=>[M('k',Y,.13,y,.425-i*.035,.022,.13,.022,0,0,Math.PI/2),M('s','#ffe27a',.25-i*.012,y,.375-i*.03,.052),P('s','#ffe27a',0,y,.45-i*.035,.045)]),
 P('b',pt,.02,.86,.02,.13,.98,.94,0,0,.62),P('t',Y,0,1.2,.01,.27,.25,.75,Math.PI/2),P('t',d,0,1.14,.01,.3,.27,.7,Math.PI/2),
 P('c','#fff',0,1.08,.36,.16,.2,.08,Math.PI-.2),P('s',Y,0,1.12,.4,.055),
 M('s',Y,.45,1.13,0,.2,.09,.2,0,0,-.35),[...Array(6)].map((_,i)=>{const q=i/5*Math.PI-.0;return M('k',Y,.5+.13*Math.sin(q),1.0,.17*Math.cos(q),.028,.06,.028)}),
 [1,2,7,9,10].includes(a)?[]:[],[2,3,8,10,0,6].includes(a)?P('k',a===3?'#fff':a===6?'#43240f':z.f,.34,.74,-.52,.1,.36,.1,-.75,0,-.5):[],a===11?P('t',z.f,.0,.72,-.5,.12,.12,1):[]]}
const legG=k=>memo('l'+k,()=>merge([P('k','#fffaf2',0,-.13,0,.155,.12,.165),P('s',k,0,-.36,.07,.2,.16,.28),P('t',Y,0,-.25,.02,.165,.175,.5,Math.PI/2),P('s',shade(k,.5),0,-.45,.08,.21,.06,.3),P('s','#fff',0,-.34,.27,.09,.08,.07)]));
const armG=k=>memo('a'+k,()=>merge([P('k',k,0,-.17,0,.145,.18,.145),P('y',Y,0,-.33,0,.165,.05,.165),P('y','#fffaf2',0,-.38,0,.17,.08,.17),P('s','#fff',0,-.5,.01,.17,.165,.17),M('s','#fff',.1,-.45,.1,.07),
 P('y','#f0c98b',0,-.52,.42,.036,.95,.036,Math.PI/2),P('s','#fffdf5',0,-.52,.93,.12,.12,.15),P('y',k,0,-.52,.05,.05,.2,.05,Math.PI/2)]));
/* 북: 광택 나는 통, 금테, 조임쇠 */
const drumG=k=>memo('d'+k,()=>merge([P('y',k,0,.3,0,.6,.46,.6),P('y',tint(k,.35),0,.3,0,.606,.1,.606),P('t',Y,0,.53,0,.605,.605,.5,Math.PI/2),P('t',Y,0,.07,0,.6,.6,.5,Math.PI/2),P('y','#fffdf6',0,.55,0,.565,.05,.565),P('t','#ffe9bd',0,.585,0,.33,.33,.12,Math.PI/2),
 [...Array(8)].map((_,i)=>{const q=(i+.5)*TAU/8,x=Math.sin(q),y=Math.cos(q);return[P('k','#fff2c2',.625*x,.3,.625*y,.022,.17,.022),P('s',Y,.63*x,.42,.63*y,.05),P('s',Y,.63*x,.18,.63*y,.05)]})]));
const EX={idle:'idle',blink:'blink',happy:'laugh',star:'win',heart:'love',sad:'sad',wow:'attack'};
function init(R){rawR=R.render.bind(R);const s=new T.Scene();s.background=new T.Color('#5d5862').convertSRGBToLinear();const b=(c,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear().multiplyScalar(2.6),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b('#fff',0,9,2,9,6);b('#ffe2bd',-9,4,3,4,8);b('#bfe0ff',9,3,-2,4,8);
 const p=new T.PMREMGenerator(R);env=p.fromScene(s,.05).texture;matC.envMap=matG.envMap=env;matC.needsUpdate=matG.needsUpdate=true}
function make(kind,col,bare){col=deep(col);const a=Math.max(0,ID.indexOf(kind)),g=new T.Group(),up=new T.Group();up.scale.setScalar(.95);g.add(up);up.add(new T.Mesh(memo('b'+a+col,()=>merge(suit(a,col))),matC));
 const sk=film(new T.MeshStandardMaterial({map:faceTex(a,'idle'),emissive:'#fff',emissiveMap:faceTex(a,'idle'),emissiveIntensity:.13,roughness:.6,envMapIntensity:.8,envMap:env}),.4,'f'),head=new T.Group();head.add(new T.Mesh(headGeo(a),sk),new T.Mesh(memo((bare?'n':'e')+a,()=>merge([headParts(a),bare?[]:hatParts(HATS[a])])),matC));head.position.y=1.74;head.scale.setScalar(.78);up.add(head);
 const [al,ar]=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.47,1.04,.03);p.add(new T.Mesh(armG(col),matC));up.add(p);return p}),[ll,lr]=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.22,.5,.02);p.add(new T.Mesh(legG(col),matC));up.add(p);return p});
 g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});g.userData={head,al,ar,ll,lr};
 return{g,up,head,face(m){sk.map=sk.emissiveMap=faceTex(a,EX[m]||'idle')},warm(m){return faceTex(a,EX[m]||'idle')},dispose(){sk.dispose()}}}
const drum=col=>{col=deep(col);const m=new T.Mesh(drumG(col),matG);m.castShadow=m.receiveShadow=true;return m};
/* 얼굴 사진: 두 배로 그려 줄인다 */
function shots(R){const n=360,rt=new T.WebGLRenderTarget(n,n),s=new T.Scene(),c=new T.PerspectiveCamera(30,1,.1,20),l=new T.DirectionalLight(0xffffff,.75),px=new Uint8Array(n*n*4),cv=document.createElement('canvas'),ot=document.createElement('canvas');cv.width=cv.height=n;ot.width=ot.height=n/2;l.position.set(-2,4,5);s.add(l,new T.HemisphereLight(0xffffff,0xa06a50,.7));
 return(kind,col,only)=>{const f=make(kind,col,only);if(only){f.up.children.forEach(o=>o.visible=o===f.head);c.position.set(0,1.72,3.62);c.lookAt(0,1.7,0)}else{c.position.set(0,2.12,5.35);c.lookAt(0,2.02,0)}f.g.rotation.y=0;f.g.userData.al.rotation.set(-.2,0,-.25);f.g.userData.ar.rotation.set(-.2,0,.25);s.add(f.g);const bg=new T.Color(),ba=R.getClearAlpha(),old=R.getRenderTarget(),sh=R.shadowMap.enabled;R.getClearColor(bg);R.shadowMap.enabled=false;R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();rawR(s,c);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(old);R.setClearColor(bg,ba);R.shadowMap.enabled=sh;s.remove(f.g);f.dispose();
  const x=cv.getContext('2d'),im=x.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(px.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(im,0,0);const o=ot.getContext('2d');o.imageSmoothingQuality='high';o.clearRect(0,0,n/2,n/2);o.drawImage(cv,0,0,n/2,n/2);return ot.toDataURL()}}
return{init,make,drum,shots,ID,kit:{film,starGeo,cap,env:()=>env}}})();
