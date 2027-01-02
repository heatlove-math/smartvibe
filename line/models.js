// 3D 캐릭터, 돌, 아이템 모델
const T=THREE,TAU=Math.PI*2,rad=d=>d*Math.PI/180,rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const INK='#2c1511';
// f 털, i 속귀·포인트, m 주둥이, b 주둥이 튀어나온 정도
const ZOO=[
 {n:'쥐',f:'#aeb6cc',i:'#f7b9c5',m:'#edf0f8',b:.22,v:76},{n:'소',f:'#8d5937',i:'#edb99c',m:'#f6cfb8',b:.32,v:50},{n:'호랑이',f:'#fb9f28',i:'#ffe3b0',m:'#fff7e8',b:.18,v:55},
 {n:'토끼',f:'#fff1ee',i:'#ffafc0',m:'#ffffff',b:.12,v:74},{n:'용',f:'#2eb086',i:'#ffcf4a',m:'#cdf4d2',b:.34,v:52},{n:'뱀',f:'#93cc3b',i:'#d9ec9a',m:'#ecf8bb',b:.2,v:68},
 {n:'말',f:'#ad6838',i:'#f0c39f',m:'#f0cfab',b:.4,v:58},{n:'양',f:'#f4d3b2',i:'#ffc0b5',m:'#fde8d5',b:.18,v:70},{n:'원숭이',f:'#8a5534',i:'#f7d2a9',m:'#fbdcb7',b:.16,v:67},
 {n:'닭',f:'#fffaf0',i:'#ea3b2c',m:'#ffb020',b:0,v:72},{n:'개',f:'#e6b169',i:'#8f5a2a',m:'#fff5e2',b:.26,v:62},{n:'돼지',f:'#ffb0c1',i:'#f0849b',m:'#f0849b',b:.06,v:60},
 {n:'말랑이',f:'#54d05a',i:'#2f9e44',m:'#c9ffb8',b:0,v:74},{n:'뱅글이',f:'#ffe6b5',i:'#ff7db4',m:'#fff',b:0,v:66},{n:'콸콸이',f:'#7a4327',i:'#4c2413',m:'#b9764b',b:0,v:44},
 {n:'솜이',f:'#ffc4e4',i:'#a9dcff',m:'#fff',b:0,v:79},{n:'꽁꽁이',f:'#7fd3ff',i:'#ffffff',m:'#fff',b:0,v:60},{n:'뽑기 대왕',f:'#e8364a',i:'#ffd23e',m:'#fff',b:0,v:38},
 {n:'공장장 하품이',f:'#e7b075',i:'#ffb3b3',m:'#fff4df',b:.16,v:57},
 {n:'야금 대왕',f:'#7a5cf0',i:'#ffa9dc',m:'#f3ecff',b:.2,v:50,evil:1}];
const COL=['#e8364a','#1b7fe0','#f7b500','#0fa58f','#8f52d8','#f57c1f','#303543','#f4ead9','#ff6fae','#7a4327'];
const PAT=['민무늬','줄무늬','물방울','꽃','별'];
const HAT=['없음','왕관','리본','안경','갓','머리띠','젤리 모자','도넛 모자','초코 분수','솜사탕 머리','얼음과자','공장장 안전모','고깔모자','헤드폰','요리사 모자','탐정 모자','영웅 가면','별 더듬이','꽃 화관','해적 모자','족두리','어사화','학사모','천사 고리'];
const BACK=['없음','영웅 망토','천사 날개','나비 날개','거북 등딱지','책가방','로켓 배낭'];

/* ----- 도형 합치기: 부품을 한 덩어리로 묶어 가볍게 그립니다 ----- */
const GEO={s:new T.SphereGeometry(1,20,14),c:new T.ConeGeometry(1,1,20),y:new T.CylinderGeometry(1,1,1,24),t:new T.TorusGeometry(1,.14,10,32),b:new T.BoxGeometry(1,1,1),k:new T.CapsuleGeometry(1,1,6,14)};
const P=(g,c,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>({g,c,x,y,z,sx,sy,sz,rx,ry,rz});
const M=(...a)=>{const p=P(...a);return[p,{...p,x:-p.x,ry:-p.ry,rz:-p.rz}]};
// 배경 소품은 면 수를 줄인 도형으로 그려 휴대폰에서도 가볍게 돌립니다
const LOW={s:new T.SphereGeometry(1,12,8),c:new T.ConeGeometry(1,1,12),y:new T.CylinderGeometry(1,1,1,12),t:new T.TorusGeometry(1,.14,6,14),b:GEO.b,k:new T.CapsuleGeometry(1,1,3,8)};
function merge(parts,low){
 const pos=[],nor=[],col=[],idx=[],m=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),c=new T.Color(),q=new T.Quaternion(),e=new T.Euler();
 for(const p of parts.flat(3)){const g=typeof p.g==='string'?(low||Math.max(p.sx,p.sy,p.sz)<.27?LOW:GEO)[p.g]:p.g,A=g.attributes.position,N=g.attributes.normal,o=pos.length/3;
  m.compose(new T.Vector3(p.x,p.y,p.z),q.setFromEuler(e.set(p.rx,p.ry,p.rz)),new T.Vector3(p.sx,p.sy,p.sz));nm.getNormalMatrix(m);c.set(p.c);
  for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b)}
  if(g.index)for(let i=0;i<g.index.count;i++)idx.push(o+g.index.getX(i));else for(let i=0;i<A.count;i++)idx.push(o+i)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.setIndex(idx);return G}
// 캐릭터 가장자리에 은은한 역광을 더해 장난감 피규어처럼 보이게 합니다
const rim=(m,k=.55,c='1.,.93,.82')=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float rimF=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=vec3(${c})*rimF*${k.toFixed(2)}*(.35+.65*clamp(normal.y*.5+.6,0.,1.));\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'rim'+k+c;return m};
const matV=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0,side:T.DoubleSide});
const matC=rim(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.46,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.8,side:T.DoubleSide}),.4);
const matGloss=rim(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.34,clearcoat:1,clearcoatRoughness:.08}),.35);
const matGold=new T.MeshStandardMaterial({color:'#ffb81f',roughness:.28,metalness:.35,emissive:'#c97400',emissiveIntensity:.45});
const cache={},memo=(k,f)=>cache[k]||(cache[k]=f());
const canvasTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

/* ----- 얼굴 그림(표정) ----- */
const el=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()};
const ln=(c,p,w,s)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineWidth=w;c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.stroke()};
const poly=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()};
const starP=(c,x,y,r,f)=>{c.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=i*TAU/10-TAU/4;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}c.closePath();c.fillStyle=f;c.fill()};
const IRIS=['#7b5bd6','#8a4a22','#c8741a','#e0567c','#1aa27a','#6b8f14','#7a4424','#3f86c9','#8a4f22','#d9691c','#7a4a22','#c84f78'];
const fur=(c,dark)=>{let g=c.createRadialGradient(-.25,-.55,.05,0,-.1,1.25);g.addColorStop(0,dark?'#ffffff30':'#ffffff66');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#5a1c0826');c.fillStyle=g;c.fillRect(-1.1,-1.1,2.2,2.2)};
const soft=(c,x,y,r,k,sy=.72)=>{c.save();c.translate(x,y);c.scale(1,sy);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,k);g.addColorStop(.45,k);g.addColorStop(1,k.slice(0,7)+'00');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
function paint(c,id,e){if(id>11&&id<18){c.fillStyle=ZOO[id].f;c.fillRect(-1.1,-1.1,2.2,2.2);fur(c);sweetFace(c,id,e);return}const boss18=id>=18;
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
 else if(e==='win')for(const s of[-1,1]){starP(c,s*lx,ey,.29,line);starP(c,s*lx,ey,.23,'#ffc800')}
 else for(const s of[-1,1]){const w=e==='worry'?.21:.2,h=e==='worry'?.27:.25;
  if(z.evil){el(c,s*lx,ey,w+.05,h+.02,line);el(c,s*lx,ey,w,h-.03,id===17?'#ffe14a':id===14?'#ff5b4a':'#ffeeb0');el(c,s*lx,ey+.01,id===17||id===13?.055:.1,e==='worry'?.08:.17,line);el(c,s*lx-.06,ey-.1,.06,.07,'#fff');el(c,s*lx+.06,ey+.08,.03,.034,'#fff')}
  else{const W=w*.88,H=h*.92,x=s*lx;el(c,x,ey,W,H,'#241110');c.save();c.beginPath();c.ellipse(x,ey,W*.9,H*.92,0,0,TAU);c.clip();const g=c.createLinearGradient(0,ey,0,ey+H*1.1);g.addColorStop(0,IRIS[id]+'00');g.addColorStop(.55,IRIS[id]+'b0');g.addColorStop(1,tint(IRIS[id],.35)+'f0');c.fillStyle=g;c.fillRect(x-W,ey,W*2,H*1.2);c.restore();
   el(c,x-.055,ey-.1,.076,.086,'#fff');el(c,x+.065,ey+.09,.036,.04,'#ffffffe0');c.beginPath();c.arc(x,ey+.03,W*1.16,Math.PI*1.16,Math.PI*1.84);c.lineWidth=.05;c.lineCap='round';c.strokeStyle='#241110';c.stroke()}
  if(e==='aim'||e==='attack'||(z.evil&&e==='idle')){c.save();c.beginPath();c.ellipse(s*lx,ey,w+.09,h+.09,0,0,TAU);c.clip();poly(c,[[s*.68,ey-.42],[s*.12,ey-.12],[s*.12,ey-.5]],id===12||(id===10&&s>0)?z.i:id===8?z.m:z.f);c.restore();ln(c,[[s*.64,ey-.4],[s*.2,ey-.2]],.1,brow)}
  if(e==='sad'||e==='worry')ln(c,[[s*.6,ey-.31],[s*.24,ey-.43]],.08,brow)}
 if(e==='sad')for(const s of[-1,1]){el(c,s*.44,.28,.09,.18,'#4bb4f5');el(c,s*.42,.24,.03,.07,'#fff')}
 if(e==='worry'){el(c,.74,-.42,.09,.15,'#4bb4f5');el(c,.71,-.44,.03,.05,'#fff')}
 const open=e==='attack'||e==='laugh'||e==='win';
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
const faceTex=(id,e)=>memo(`f${id}${e}`,()=>canvasTex(1536,768,c=>{c.scale(1.5,1.5);for(const[x,f]of[[256,()=>paint(c,id,e)],[768,()=>paintBack(c,id,e)]]){c.save();c.beginPath();c.rect(x-256,0,512,512);c.clip();c.translate(x,256);c.scale(512/2.1,512/2.1);f();c.restore()}}));
const headGeo=id=>memo('h'+id,()=>{let g=new T.SphereGeometry(1,32,24);const p=g.attributes.position,b=ZOO[id].b;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  x*=1+.075*Math.exp(-(((y+.28)/.42)**2))-.03*Math.max(0,y);if(z>0)z+=b*Math.exp(-((x/.46)**2)-(((y+.3)/.36)**2));
  p.setXYZ(i,x,y*.94,z*.95)}
 g.computeVertexNormals();
 // 앞면은 얼굴 그림, 뒷면은 뒤통수 그림을 씁니다
 g=g.toNonIndexed();const q=g.attributes.position,u=g.attributes.uv;for(let i=0;i<q.count;i+=3){const back=q.getZ(i)+q.getZ(i+1)+q.getZ(i+2)<-.001;for(let j=i;j<i+3;j++){const x=q.getX(j),y=q.getY(j)/.94;u.setXY(j,back?.75-x/4.2:.25+x/4.2,.5+y/2.1)}}return g});

/* ----- 귀, 뿔, 갈기 ----- */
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
 case 12:return[P('s','#ff3b5c',0,1.12,.1,.24),P('k','#2f9e44',.08,1.42,.1,.03,.12,.03,0,0,-.4)];
 case 13:return[P('t','#ff7db4',0,0,-.05,.92,.92,1.9),[...Array(14)].map((_,i)=>P('k',['#fff','#ffd23e','#5fd0ff','#8f52d8'][i%4],.98*Math.cos(i*.449),.98*Math.sin(i*.449),.2,.045,.07,.045,0,0,i*1.3))];
 case 14:return[P('s','#4c2413',0,.72,0,.72,.42,.7),M('k','#4c2413',.55,.5,.5,.12,.2,.1),P('s','#ff3b5c',0,1.18,0,.22)];
 case 15:return[[...Array(9)].map((_,i)=>P('s',i%2?'#a9dcff':'#ffc4e4',.95*Math.cos(i*.7),.95*Math.sin(i*.7),-.2,.36))];
 case 16:return[P('s','#fff',0,.75,0,.8,.4,.8),M('s','#fff',.62,.5,.35,.2,.34,.2)];
 case 17:return[P('y','#ffd23e',0,.95,0,.6,.16,.6),P('s','#ffd23e',0,1.12,0,.18)];
 case 19:return[M('s',z.f,.86,.7,-.1,.44,.5,.14,0,0,-.35),M('s',z.i,.87,.7,.03,.28,.33,.09,0,0,-.35),M('c','#ffcf4a',.5,1.14,.05,.13,.52,.13,0,0,-.42),M('c',z.f,1.0,-.2,.12,.2,.5,.16,0,0,-1.9),M('c','#9d85ff',.98,.04,.05,.17,.42,.14,0,0,-1.55),[-.16,0,.16].map(x=>P('c','#b9a6ff',x,1.0,.28,.12,.42,.12,.35,0,-x*2.4)),P('c','#ffffff',-.1,-.62,1.0,.085,.2,.06,Math.PI),P('c','#ffffff',.1,-.62,1.0,.085,.2,.06,Math.PI)];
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
 case 11:{const y='#ffc81e',o='#f59a0c';return[P(memo('hl',()=>lathe([[1.0,.34],[1.02,.5],[.97,.78],[.8,1.06],[.5,1.25],[.02,1.33]])),y,0,0,-.02,1),P(memo('hb',()=>lathe([[.94,.38],[1.16,.34],[1.24,.38],[1.24,.44],[1.14,.48],[.98,.5]])),o,0,0,.04,1,1,1.06),P('s',o,0,.4,1.02,.62,.07,.34,.12),[-.34,0,.34].map(x=>P(memo('arc',()=>new T.TorusGeometry(1,.14,10,26,Math.PI)),x?o:'#ffe06a',x,.4,-.02,.93-Math.abs(x)*.28,.95-Math.abs(x)*.3,x?.42:.75,0,Math.PI/2)),P('s','#fff6cf',0,.72,.9,.24,.24,.12,-.35),P(new T.OctahedronGeometry(1),'#22a8ff',0,.72,1.0,.15,.17,.09,-.35)]}
 case 12:return[P('c','#ff5a7a',0,1.42,0,.55,1.15,.55),[0,1,2].map(i=>P('t',['#ffd23e','#fff','#5fd0ff'][i],0,1.1+i*.27,0,.47-i*.13,.47-i*.13,.6,Math.PI/2)),P('s','#ffd23e',0,2.02,0,.17),M('s','#fff',.12,2.06,0,.09)];
 case 13:return[P(new T.TorusGeometry(1.06,.08,10,30,Math.PI),'#2b2f45',0,.05,0,1),M('y','#ff4f6e',1.04,0,0,.36,.22,.36,0,0,Math.PI/2),M('y','#2b2f45',.93,0,0,.4,.12,.4,0,0,Math.PI/2),M('s','#fff',1.16,0,0,.06,.16,.16)];
 case 14:return[P('y','#ffffff',0,1.0,0,.62,.46,.62),P('t','#e8e4da',0,.82,0,.62,.62,.6,Math.PI/2),P('s','#fff',0,1.5,0,.5,.36,.5),[...Array(7)].map((_,i)=>P('s','#fff',.5*Math.sin(i*.9),1.4,.5*Math.cos(i*.9),.36,.33,.36))];
 case 15:return[P('s','#a9713f',0,.6,-.05,.97,.62,.97),P('s','#7d4d26',0,.62,.86,.6,.08,.42,.25),P('s','#7d4d26',0,.62,-.92,.6,.08,.42,-.25),M('s','#8f5a2d',.86,.62,0,.14,.4,.34),P('s','#d8a466',0,1.2,-.05,.13),[-.4,0,.4].map(x=>P('b','#c98f55',x,.98-Math.abs(x)*.25,.32,.05,.05,1,.6))];
 case 16:return[M('t','#1b45c4',.37,.08,.96,.31,.31,.7),P('b','#1b45c4',0,.12,1.03,.2,.16,.08),M('c','#1b45c4',.86,.38,.62,.2,.62,.1,.1,.6,-.75),P(starGeo(),'#ffd23e',0,.5,.9,.26,.26,.26,-.45)];
 case 17:return[P('t','#3b3f5c',0,.66,0,.76,.76,.7,Math.PI/2),M('y','#3b3f5c',.4,1.2,0,.035,.85,.035,0,0,-.3),M(starGeo(),'#ffd23e',.54,1.72,0,.3)];
 case 18:return[P('t','#4e9a3f',0,.6,0,.86,.86,.7,Math.PI/2),[...Array(9)].map((_,i)=>{const a=i*TAU/9,x=.88*Math.sin(a),z=.88*Math.cos(a),c=['#ff7eb0','#fff','#ffd23e','#b58bff'][i%4];return[...Array(5)].map((_,k)=>P('s',c,x+.13*Math.cos(k*1.257)*Math.cos(a),.66+.13*Math.sin(k*1.257),z-.13*Math.cos(k*1.257)*Math.sin(a),.1)).concat(P('s',i%4===2?'#ff8a1f':'#ffe15a',x*1.07,.66,z*1.07,.08))})];
 case 19:return[P('s','#23202e',0,.82,0,.78,.5,.72),P('s','#23202e',0,.98,.42,1.05,.5,.13,-.2),P('t','#ffd23e',0,.72,0,.86,.86,.5,Math.PI/2),P('s','#fff',0,1.02,.58,.17,.15,.07),P('s','#fff',0,.88,.59,.1,.08,.05),M('s','#23202e',.06,1.02,.64,.045),M('b','#fff',0,.98,.56,.5,.05,.04,0,0,.45)];
 case 20:return[P('y','#1f1a2b',0,1.02,.1,.42,.4,.42),P('y','#c22340',0,1.24,.1,.36,.06,.36),P('s','#3fd0a8',0,1.33,.1,.14),[...Array(6)].map((_,i)=>P('s',['#ffd23e','#ff5a7a','#fff'][i%3],.42*Math.sin(i*1.047),1.05,.1+.42*Math.cos(i*1.047),.075)),M('s','#ff5a7a',.5,.9,.3,.06),M('s','#ffd23e',.56,.74,.3,.05)];
 case 21:return[P('y','#1d1a24',0,.98,-.05,.56,.44,.56),P('s','#1d1a24',0,1.22,-.25,.46,.36,.34),M('s','#1d1a24',1.05,.82,-.35,.55,.09,.14),[-1,1].map(s=>[0,1,2,3,4,5].map(i=>{const q=i/5;return[P('s','#3f8f3a',s*(.15+q*.75),1.4+Math.sin(q*2.4)*.75,-.3+q*.25,.06),P('s',['#ff5a7a','#ffd23e','#5fb8ff'][i%3],s*(.15+q*.75),1.52+Math.sin(q*2.4)*.75,-.28+q*.25,.13)]}))];
 case 22:return[P('y','#23283f',0,.86,0,.66,.34,.66),P('b','#23283f',0,1.1,0,1.7,.09,1.7,0,Math.PI/4),P('s','#ffd23e',0,1.17,0,.08),P('b','#ffd23e',.4,1.17,.4,.04,.04,1.15,0,Math.PI/4),P('c','#ffd23e',.8,.86,.8,.1,.5,.1)];
 case 23:return[P('t','#ffe45c',0,1.42,0,.56,.56,.75,Math.PI/2-.15),[...Array(6)].map((_,i)=>P('s','#fffbe0',.56*Math.sin(i*1.047),1.42,.56*Math.cos(i*1.047),.07))];
 default:return[]}}
const starShape=(a,b)=>{const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?b:a,q=i*TAU/10+TAU/4;s[i?'lineTo':'moveTo'](r*Math.cos(q),r*Math.sin(q))}s.closePath();return s};
const starGeo=()=>memo('sg',()=>{const g=new T.ExtrudeGeometry(starShape(1,.5),{depth:.25,bevelSize:.08,bevelThickness:.08,bevelSegments:2});g.center();return g});
// 등 장식
function backParts(k){const wing=(f)=>[f(1),f(-1)];switch(k){
 case 1:return[P(new T.CylinderGeometry(.4,.95,1.15,24,1,true,Math.PI*.55,Math.PI*.9),'#e02b3c',0,.68,-.06,1),P(new T.CylinderGeometry(.385,.93,1.13,24,1,true,Math.PI*.55,Math.PI*.9),'#ffb02e',0,.68,-.05,1),M('s','#ffd23e',.33,1.18,.16,.09),P(starGeo(),'#ffd23e',0,.72,-.79,.24,.24,.24,.42)];
 case 2:return wing(s=>[0,1,2,3,4].map(i=>P('s',i%2?'#eaf4ff':'#ffffff',s*(.5+i*.19),1.28-i*.2,-.52-i*.02,.42-i*.05,.17,.09,0,s*.25,s*(.75-i*.32))));
 case 3:return wing(s=>[P('s','#ff7ab8',s*.72,1.3,-.5,.55,.42,.05,0,s*.25,s*.55),P('s','#ffd23e',s*.78,1.34,-.53,.3,.22,.06,0,s*.25,s*.55),P('s','#7a7bff',s*.62,.62,-.5,.4,.33,.05,0,s*.25,-s*.5),P('s','#9ff0ff',s*.66,.6,-.53,.2,.17,.06,0,s*.25,-s*.5)]).concat([P('k','#3b2a55',0,.95,-.46,.07,.4,.07)]);
 case 4:return[P('s','#3f8f4c',0,.8,-.34,.66,.62,.42),P('t','#d9c27a',0,.8,-.3,.64,.6,1,0),[[0,0],[.3,.18],[-.3,.18],[.3,-.2],[-.3,-.2],[0,.36],[0,-.37]].map(([x,y],i)=>P('s',i?'#2c6f3c':'#5fb35f',x,.8+y,-.72+(x*x+y*y)*.75,.15,.14,.06))];
 case 5:return[P('b','#2f7be0',0,.8,-.55,.82,.8,.34),P('s','#2f7be0',0,1.2,-.55,.41,.13,.17),P('b','#ffcf3f',0,.62,-.74,.6,.34,.1),P('b','#fff',0,.84,-.73,.62,.05,.04),P('s','#ff5a4a',0,.66,-.81,.07),M('b','#1d58aa',.27,1.0,.1,.1,.52,.72)];
 case 6:return[M('k','#e9edf5',.26,.86,-.56,.21,.4,.21),M('c','#ff4a36',.26,1.5,-.56,.22,.32,.22),M('y','#4a5068',.26,.32,-.56,.16,.16,.16),M('c','#ffb01f',.26,.08,-.56,.14,.36,.14,Math.PI),M('c','#fff2a0',.26,.12,-.56,.07,.24,.07,Math.PI),P('b','#4a5068',0,.86,-.52,.3,.18,.16),M('t','#ff4a36',.26,.95,-.56,.21,.21,.6,Math.PI/2)];
 default:return[]}}

/* ----- 돌과 몸 ----- */
const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString(),tint=(c,k)=>'#'+new T.Color(c).lerp(new T.Color('#fff'),k).getHexString();
// 공장 작업복: 멜빵바지, 장화, 스카프. 무늬는 앞주머니에 붙습니다
const lathe=p=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),30);
// 석공 옷: 이어진 멜빵바지, 허리띠, 스카프, 장화
function heroParts(L){const z=ZOO[L.a],k=COL[L.c],dk=shade(k,.62),li=tint(k,.3),ac=L.c===2||L.c===5?'#2f86ff':'#ffc21f',br='#8a4b22',bd='#5c2e14',go='#ffcb3a';
 return[P(memo('lb',()=>lathe([[.02,.3],[.3,.32],[.45,.44],[.505,.6],[.5,.76],[.45,.9],[.38,1.0],[.02,1.02]])),k,0,0,0,1,1,.9),P(memo('ls',()=>lathe([[.455,.86],[.44,.98],[.385,1.1],[.28,1.2],[.02,1.24]])),'#fffdf6',0,0,0,1,1,.9),
  P('t',br,0,.74,0,.5,.45,.5,Math.PI/2),P(slab(.2,.17,.07,.025),go,0,.74,.475,1),P(slab(.1,.08,.09,.015),br,0,.74,.475,1),
  P(slab(.5,.36,.08,.035),k,0,.98,.365,1,1,1,-.3),P(slab(.27,.19,.08,.025),li,0,.95,.405,1,1,1,-.3),P('b',dk,0,1.005,.43,.2,.018,.02,-.3),
  M('k',k,.2,1.15,.235,.055,.11,.035,-1.05,0,.1),M('s',go,.19,1.1,.375,.048,.048,.03),
  P('s',ac,0,1.2,.03,.34,.12,.33),P('s',shade(ac,.86),0,1.15,.05,.3,.1,.31),P('s',ac,.13,1.12,.34,.085,.075,.07),P('k',ac,.2,.98,.4,.055,.1,.03,-.25,0,.35),P('k',shade(ac,.86),.1,.98,.42,.05,.08,.03,-.25,0,-.15),
  M('k',k,.215,.36,.02,.165,.1,.165),M('t',li,.215,.27,.02,.16,.16,.34,Math.PI/2),M('s',br,.225,.16,.06,.2,.15,.24),M('s',br,.225,.12,.19,.195,.12,.2),M('y',bd,.225,.035,.11,.205,.07,.31),M('s','#b56a35',.225,.17,.3,.1,.05,.07),
  [2,3,8,10,0].includes(L.a)?P('k',L.a===3?'#fff':z.f,.35,.7,-.48,.08,.34,.08,-.75,0,-.5):[]]}
const heroArm=L=>{const k=COL[L.c];return merge([P('s','#fffdf6',0,-.04,0,.16),P('k','#fffdf6',0,-.16,0,.13,.13,.13),P('t',k,0,-.3,0,.125,.125,.36,Math.PI/2),P('y','#ffffff',0,-.37,0,.15,.08,.15),P('s','#fff',0,-.5,.01,.17,.16,.165),[-.085,0,.085].map(x=>P('s','#fff',x,-.56,.11,.062,.075,.062)),P('s','#fff',-.14,-.46,.08,.06,.085,.06,0,0,.5)])};
function bodyParts(L){if(L.a<12)return heroParts(L);const z=ZOO[L.a],k=COL[L.c],dk=shade(k,.6),lt=tint(k,.7),ac=L.c===2||L.c===5?'#1b7fe0':'#ffc93c',pj=L.a>=18;
 const pt=[];if(L.t===1)for(const y of[.6,.72,.84])pt.push(P('t',lt,0,y,0,.505-(y-.6)*.05,.435,.22,Math.PI/2));if(L.t===2)for(let i=0;i<9;i++)pt.push(P('s',lt,.5*Math.sin(i*.7-2.8),.62+(i%3)*.12,.43*Math.cos(i*.7-2.8),.065,.065,.04,0,i*.7-2.8));if(L.t===3)for(const s of[-1,1])for(let i=0;i<5;i++)pt.push(P('s','#fff',s*.27+.07*Math.cos(i*1.257),.66+.07*Math.sin(i*1.257),.39,.045),P('s','#ffd23e',s*.27,.66,.42,.04));if(L.t===4)for(const s of[-1,1])pt.push(P(starGeo(),'#ffd23e',s*.27,.68,.39,.17,.17,.17,0,s*.5));
 return[P('s',pj?k:'#fffaf0',0,.93,0,.455,.38,.385),pj?[]:[.86,1.0,1.12].map(y=>P('t','#ff9dbb',0,y,0,.445-(y-.86)*.5,.38-(y-.86)*.42,.2,Math.PI/2)),P('s',k,0,.7,0,.51,.33,.44),P('t',dk,0,.8,0,.49,.42,.3,Math.PI/2),
  pj?[.7,.86,1.02].map(y=>P('s','#fff',0,y,.45-(y-.7)*.16,.045)):[P('b',k,0,.93,.355,.42,.34,.09,-.16),M('b',k,.18,1.1,.27,.085,.26,.06,-.75),M('s',ac,.16,1.06,.385,.05),P('b',dk,0,.86,.415,.2,.13,.03,-.12)],pt,
  M('k',k,.23,.38,.02,.15,.12,.16),M('s',pj?'#fff':'#ffcf3f',.24,.13,.09,.2,.14,.28),M('s',pj?'#e6e0ff':'#7a4327',.24,.05,.1,.21,.06,.3),
  P('t',ac,0,1.19,.02,.27,.25,.7,Math.PI/2),pj?[]:[P('b',ac,.12,1.02,.42,.1,.24,.04,-.2,0,-.3)],
  [2,3,8,10].includes(L.a)?P('k',L.a===3?'#fff':z.f,.35,.75,-.5,.1,.38,.1,-.7,0,-.5):[]]}
function makeFig(look,boss=false){if(look.a>11&&look.a<18)return makeSweet(look);
 const g=new T.Group(),up=new T.Group(),head=new T.Group();g.add(up);
 const body=new T.Mesh(memo(`b${look.a}_${look.c}_${look.t||0}`,()=>merge(bodyParts(look,boss))),matC);up.add(body);
 const bk=backParts(look.k||0);if(bk.length)up.add(new T.Mesh(memo('k'+look.k,()=>merge(bk)),matC));
 const skull=new T.Mesh(headGeo(look.a),rim(new T.MeshStandardMaterial({map:faceTex(look.a,'idle'),emissive:'#fff',emissiveMap:faceTex(look.a,'idle'),emissiveIntensity:.13,roughness:.62,envMapIntensity:.8}),.4));head.add(skull);
 head.add(new T.Mesh(memo('e'+look.a,()=>merge(headParts(look.a))),matC));
 const hp=hatParts(look.h||0);if(hp.length)head.add(new T.Mesh(memo('t'+look.h,()=>merge(hp)),matC));
 head.position.y=1.72;head.scale.setScalar(.76);up.add(head);
 const arm=look.a<12?memo(`ha${look.c}`,()=>heroArm(look)):memo(`a${look.a}${look.c}`,()=>merge([P('k',look.a>=18?COL[look.c]:'#fffaf0',0,-.17,0,.135,.17,.135),P('y',COL[look.c],0,-.36,0,.16,.12,.16),P('s','#fff',0,-.5,.01,.165,.16,.165),M('s','#fff',.1,-.45,.09,.07)])),arms=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.44,1.02,.04);p.add(new T.Mesh(arm,matC));up.add(p);return p});
 const ice=new T.Mesh(memo('ice',()=>new T.IcosahedronGeometry(1.25,1)),memo('iceM',()=>new T.MeshStandardMaterial({color:'#a9e6ff',transparent:true,opacity:.42,roughness:.08,flatShading:true})));ice.position.y=1.2;ice.scale.set(.9,1.15,.9);ice.visible=false;g.add(ice);
 g.traverse(o=>{if(o.isMesh&&o!==ice){o.castShadow=true;o.receiveShadow=true}});
 let cur='idle',ph=Math.random()*9;
 return{g,up,head,look,boss,ice,face(e){skull.material.map=skull.material.emissiveMap=faceTex(look.a,e);cur=e},dispose(){skull.material.dispose()},
  anim(t,e='idle',pitch=0){t+=ph;const b=(e==='idle'||e==='aim')&&t%3.3<.12?'blink':e;if(b!==cur){cur=b;skull.material.map=skull.material.emissiveMap=faceTex(look.a,b)}
   const jump=e==='win'||e==='laugh'?Math.abs(Math.sin(t*7))*.2:0,q=Math.sin(t*2.4)*.02;up.position.y=jump;up.scale.set(1-q,1+q,1-q);
   head.rotation.x=-Math.max(0,pitch-.2)*1.02+(e==='sad'?.25:0);head.rotation.z=e==='hit'?Math.sin(t*38)*.14:e==='laugh'?Math.sin(t*9)*.09:Math.sin(t*1.6)*.045;head.position.z=pitch>1?-.12:0;
   const a={idle:.32,aim:.6,attack:1.9,hit:1.5,laugh:2.5,win:2.8,worry:1.2,sad:.15,frozen:.2,ink:1.6}[e]||.32,w=e==='win'||e==='laugh'?Math.sin(t*14)*.25:e==='hit'?Math.sin(t*30)*.3:Math.sin(t*2.4)*.05;
   arms[0].rotation.z=-a-w;arms[1].rotation.z=(e==='attack'?a+.6:a)+w}}}

