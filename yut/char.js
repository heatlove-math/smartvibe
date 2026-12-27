/* 12지신 캐릭터: 관절(뼈대)마다 한 덩어리로 합친 모델 + 그려 넣은 표정 + 동작.
   CH.make(look, team) → Group. look = {z:동물, o:옷, c:옷 색, h:모자, b:등 장식, a:오라} */
var CH=(()=>{
const T=window.THREE;if(!T)return{};
const ZOO=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const FUR=['#a9b4cc','#b87a48','#ffa82e','#fff4f0','#3cc492','#a3da4c','#c2733f','#fffdf6','#b0703f','#ffffff','#f1c17c','#ffb4c6'];
const IRIS=['#6a5acd','#7a3f1d','#1f9e64','#e0446e','#ff9d1f','#c9371f','#2d6fb8','#5a7fd6','#8a4b12','#d9381e','#5b3a1a','#4a78d0'];
const TEAM=['#e23d4b','#2b6fe8'];
const COLORS=['#e8404f','#ff8a2b','#ffc93a','#36b37e','#2f7fe6','#6b56d6','#f07fb0','#2f3658','#f5f3ea'];
const OUT=[['색동저고리',0],['무도복',0],['선비 도포',60],['꽃 한복 치마',60],['도깨비 옷',90],['영웅 슈트',140],['장군 갑옷',160],['우주복',160],['임금 곤룡포',220]];
const HAT=[['없음',0],['갓',40],['꽃화관',40],['도깨비 뿔',50],['헤드폰',60],['도사 고깔',70],['외눈 측량경',80],['상모',90],['장군 투구',130],['금관',200]];
const BACK=[['없음',0],['복주머니',30],['망토',50],['방패연',70],['큰 윷가락',80],['나비 날개',110],['로켓',130],['하늘 날개',180]];
const AURA=[['없음',0],['꽃잎',50],['비눗방울',50],['별빛',90],['불꽃',120],['번개',150]];

/* ── 모양 재료 ── */
const gc={},G=(k,f)=>gc[k]||(gc[k]=f());
const sph=()=>G('s',()=>new T.SphereGeometry(1,26,20)),cone=()=>G('c',()=>new T.ConeGeometry(1,1,20)),cyl=()=>G('y',()=>new T.CylinderGeometry(1,1,1,24)),
 box=()=>G('b',()=>{const s=new T.Shape(),r=.16,a=.5-r;s.absarc(a,a,r,0,Math.PI/2);s.absarc(-a,a,r,Math.PI/2,Math.PI);s.absarc(-a,-a,r,Math.PI,Math.PI*1.5);s.absarc(a,-a,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:.8,bevelEnabled:true,bevelSize:.0,bevelThickness:.1,bevelSegments:2,curveSegments:5});g.translate(0,0,-.4);return g}),
 tor=(t=.25,a=6.2832)=>G('t'+t+a,()=>new T.TorusGeometry(1,t,10,30,a)),cap=(l=1)=>G('k'+l,()=>new T.CapsuleGeometry(1,l,8,18)),
 lathe=p=>G('l'+p,()=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),32)),
 ext=(k,f,d=.2,b=.06)=>G('e'+k,()=>{const s=new T.Shape();f(s);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:14});g.translate(0,0,-d/2);return g});
const starS=s=>{for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.45:1;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}s.closePath()};
const boltS=s=>{[[.1,1],[-.5,-.1],[-.05,-.1],[-.2,-1],[.5,.2],[.05,.2],[.4,1]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath()};
class Bone{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 add(g,color,p=[0,0,0],s=1,r=[0,0,0]){const m=new T.Matrix4().compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),Array.isArray(s)?new T.Vector3(...s):new T.Vector3(s,s,s)),q=g.clone().applyMatrix4(m),c=new T.Color(color),P=q.attributes.position,N=q.attributes.normal,o=this.p.length/3;
  for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.c.push(c.r,c.g,c.b)}
  if(q.index)for(const i of q.index.array)this.i.push(i+o);else for(let i=0;i<P.count;i++)this.i.push(i+o);return this}
 build(){const g=new T.Group();if(!this.p.length)return g;const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(this.p,3));b.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));b.setAttribute('color',new T.Float32BufferAttribute(this.c,3));b.setIndex(this.i);
  const m=new T.Mesh(b,skin);m.castShadow=m.receiveShadow=true;const o=new T.Mesh(b,line);g.add(m,o);return g}}
const rim=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.)*.3*vec3(1.,.96,.88);\n#include <opaque_fragment>')};return m};
const skin=rim(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,side:T.DoubleSide}));
const line=new T.MeshBasicMaterial({color:'#38243f',side:T.BackSide});line.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normal*.013;')};

/* ── 머리 곡면: 볼과 주둥이를 하나로 빚는다 ── */
const MUZ=[.1,.14,.09,.05,.15,.08,.17,.09,.07,0,.12,.1];
function surf(x,y,z,i){const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;const ch=Math.exp(-((y+.3)**2)/.12);let X=x*(.45+.05*ch),Y=y*.41,Z=z*(.41+.02*ch);if(z>0){const w=i==1||i==6||i==11?.13:.085;Z+=MUZ[i]*Math.exp(-(x*x)/w-((y+.3)**2)/(w*.62))}return[X,Y,Z]}
function warp(g,i,k=1){g=g.clone();const p=g.attributes.position;for(let n=0;n<p.count;n++){const q=surf(p.getX(n),p.getY(n),p.getZ(n),i);p.setXYZ(n,q[0]*k,q[1]*k,q[2]*k)}g.computeVertexNormals();return g}
const headG=i=>G('h'+i,()=>warp(new T.SphereGeometry(1,40,30),i)),patchG=i=>G('f'+i,()=>warp(new T.SphereGeometry(1,40,30,Math.PI/2-1.2,2.4,.7,1.8),i,1.006));

/* ── 표정 그림 512×384 ── */
const texs={};
function faceTex(i,m){const key=i+m;if(texs[key])return texs[key];const k=document.createElement('canvas');k.width=512;k.height=384;const g=k.getContext('2d'),D='#33203a';g.lineCap=g.lineJoin='round';
 const el=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},st=(c,w,f)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();f();g.stroke()};
 /* 털 무늬 */
 if(i==2){el(256,262,80,52,'#fff8e8');for(const s of[-1,1]){st('#4a2c1a',15,()=>{g.moveTo(256+s*225,150);g.lineTo(256+s*180,160)});st('#4a2c1a',15,()=>{g.moveTo(256+s*225,205);g.lineTo(256+s*185,205)});el(256+s*88,98,30,16,'#fff8e8',s*.3)}st('#4a2c1a',14,()=>{g.moveTo(256,12);g.lineTo(256,72);g.moveTo(222,14);g.lineTo(230,55);g.moveTo(290,14);g.lineTo(282,55)})}
 if(i==8){g.fillStyle='#ffdcb5';g.beginPath();g.ellipse(190,165,82,86,0,0,7);g.ellipse(322,165,82,86,0,0,7);g.ellipse(256,245,118,82,0,0,7);g.fill()}
 if(i==10){el(256,262,74,56,'#fff6e6');el(342,155,66,74,'#a9693a',.15)}if(i==1)el(256,268,104,58,'#ffe0bd');if(i==6){g.fillStyle='#fff3e2';g.beginPath();g.moveTo(236,0);g.quadraticCurveTo(256,150,226,230);g.quadraticCurveTo(256,300,286,230);g.quadraticCurveTo(256,150,276,0);g.fill();el(256,270,86,54,'#f2cba6')}
 if(i==4)el(256,278,88,58,'#dcf8c6');if(i==5)el(256,285,104,60,'#e9f7b4');if(i==0)el(256,266,66,46,'#eef1f8');if(i==7)el(256,190,150,150,'#ffe6cf');if(i==11)el(256,254,56,38,'#ff8dab');
 for(const s of[-1,1])el(256+s*138,226,32,19,'#ff7d8e88');
 const X=88,Y=166,big=(s,o={})=>{const x=256+s*X;el(x,Y,38,o.h||50,'#fff');g.save();g.beginPath();g.ellipse(x,Y,38,o.h||50,0,0,7);g.clip();const px=x+(o.dx||0)-s*4,py=Y+(o.dy||3);const q=g.createLinearGradient(0,py-44,0,py+44);q.addColorStop(0,'#1f1327');q.addColorStop(.5,IRIS[i]);q.addColorStop(1,'#ffe9b8');el(px,py,(o.r||34),(o.r||34)*1.28,q);el(px,py+2,(o.r||34)*.5,(o.r||34)*.68,'#1b0f22');el(px-11,py-17,12,14,'#fff');el(px+12,py+17,6,7,'#ffffffdd');g.restore();st(D,9,()=>g.ellipse(x,Y,39,o.h||50,0,Math.PI*1.08,Math.PI*1.92));st(D,7,()=>{g.moveTo(x+s*36,Y-20);g.lineTo(x+s*50,Y-30)})};
 const brow=(s,a,y=0)=>st(D,9,()=>{const x=256+s*X;g.moveTo(x-22,Y-72+y+s*a);g.lineTo(x+22,Y-72+y-s*a)});
 const arc=(s,up,w=11)=>st(D,w,()=>{const x=256+s*X;up?g.arc(x,Y+18,32,Math.PI*1.1,Math.PI*1.9):g.arc(x,Y-12,32,Math.PI*.12,Math.PI*.88)});
 const my=i==9?300:i==11?300:284;
 const open=(w,h,t=1)=>{g.save();g.beginPath();g.moveTo(256-w,my);g.quadraticCurveTo(256,my-6,256+w,my);g.quadraticCurveTo(256+w*.9,my+h,256,my+h);g.quadraticCurveTo(256-w*.9,my+h,256-w,my);g.fillStyle='#8d2140';g.fill();g.clip();if(t)el(256,my+h,w*.75,h*.5,'#ff8296');g.fillStyle='#fff';g.fillRect(256-w,my-8,w*2,14);g.restore();st(D,6,()=>{g.moveTo(256-w,my);g.quadraticCurveTo(256,my-6,256+w,my);g.quadraticCurveTo(256+w*.9,my+h,256,my+h);g.quadraticCurveTo(256-w*.9,my+h,256-w,my)})};
 const smile=()=>st(D,7,()=>{g.moveTo(224,my);g.quadraticCurveTo(240,my+20,256,my+2);g.quadraticCurveTo(272,my+20,288,my)}),frown=()=>st(D,8,()=>{g.moveTo(228,my+18);g.quadraticCurveTo(256,my-12,284,my+18)});
 const bk=i==9;
 if(m=='joy'){arc(-1,1);arc(1,1);if(!bk)open(42,50)}
 else if(m=='star'){for(const s of[-1,1]){big(s,{h:54});g.fillStyle='#ffe25a';g.beginPath();for(let n=0;n<10;n++){const a=n*Math.PI/5-Math.PI/2,r=n%2?13:29;g.lineTo(256+s*X+Math.cos(a)*r,Y+4+Math.sin(a)*r)}g.fill()}if(!bk)open(44,54)}
 else if(m=='blink'){arc(-1,0,9);arc(1,0,9);if(!bk)smile()}
 else if(m=='wink'){big(-1);arc(1,1);brow(-1,-4,-6);if(!bk)open(32,34)}
 else if(m=='sad'){big(-1,{dy:10});big(1,{dy:10});brow(-1,-11);brow(1,-11);el(256+X+30,Y+52,10,15,'#6fd0ff');if(!bk)frown()}
 else if(m=='cry'){for(const s of[-1,1]){st('#6fd0ff',26,()=>{g.moveTo(256+s*X,Y+22);g.lineTo(256+s*(X+14),370)});st('#d5f3ff',8,()=>{g.moveTo(256+s*X-3,Y+26);g.lineTo(256+s*(X+12)-3,360)});st(D,11,()=>{g.moveTo(256+s*(X-32),Y+4);g.quadraticCurveTo(256+s*X,Y+30,256+s*(X+32),Y+4)});brow(s,-13,6)}if(!bk)open(40,58)}
 else if(m=='shock'){for(const s of[-1,1]){el(256+s*X,Y,45,55,'#fff');st(D,8,()=>g.ellipse(256+s*X,Y,45,55,0,0,7));el(256+s*X,Y+2,12,14,D);brow(s,-6,-20)}if(!bk){el(256,my+22,24,34,'#8d2140');st(D,6,()=>g.ellipse(256,my+22,24,34,0,0,7))}for(let n=0;n<4;n++)st('#5a6bd8',7,()=>{g.moveTo(150+n*20,30);g.lineTo(150+n*20,66)})}
 else if(m=='angry'){big(-1,{h:42});big(1,{h:42});g.lineWidth=13;for(const s of[-1,1])st(D,14,()=>{g.moveTo(256+s*(X-40),Y-34);g.lineTo(256+s*(X+36),Y-66)});if(!bk){g.fillStyle='#fff';g.beginPath();g.roundRect(220,my-4,72,30,12);g.fill();st(D,6,()=>{g.roundRect(220,my-4,72,30,12);g.moveTo(244,my-4);g.lineTo(244,my+26);g.moveTo(268,my-4);g.lineTo(268,my+26)})}}
 else if(m=='dizzy'){for(const s of[-1,1])st(D,8,()=>{for(let a=0;a<15;a+=.25)g.lineTo(256+s*X+Math.cos(a)*a*2.7,Y+Math.sin(a)*a*2.7)});if(!bk)st(D,7,()=>{for(let x=0;x<=80;x+=4)g.lineTo(216+x,my+12+Math.sin(x*.24)*9)})}
 else{big(-1);big(1);if(!bk)smile()}
 const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return texs[key]=t}

/* ── 몸과 옷 ── */
const mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
function dress(B,k,c,fur){const{t,a,l}=B,W='#fff8ec',Gd='#ffc93a',dk=mix(c,'#1c1433',.4),lt=mix(c,'#ffffff',.55),hand=()=>a.forEach(b=>b.add(sph(),fur,[0,-.33,.01],[.085,.09,.085]));
 const shoes=(q,h=1)=>l.forEach(b=>b.add(sph(),q,[0,-.17,.04],[.1,.07*h,.14]));
 const body=(col,p=[[.02,.18],[.2,.18],[.27,.26],[.25,.42],[.2,.58],[.13,.68],[.02,.7]])=>t.add(lathe(p),col);
 const legs=(col,w=.105)=>l.forEach(b=>b.add(cap(.8),col,[0,-.07,0],[w,.09,w]));
 const sleeve=(col,w=.09,w2=w*1.15)=>a.forEach(b=>b.add(lathe([[.01,.05],[w*.85,.03],[w,-.05],[w2,-.27],[w2*.75,-.285]]),col));
 const collar=(col=W)=>{for(const s of[-1,1])t.add(box(),col,[s*.055,.56,.185],[.045,.24,.035],[-.32,0,s*.45])};
 const sash=(col,y=.4,r=.258)=>t.add(tor(.16),col,[0,y,0],[r,r,.17],[1.5708,0,0]);
 if(k==0){legs(lt,.12);shoes('#3a3f63');body(c);collar();const q=['#ff5d6c','#ffd447','#4fc38a','#4b9bf0','#ff9fc4'];a.forEach(b=>{q.forEach((x,i)=>b.add(cyl(),x,[0,-.02-i*.058,0],[.088+i*.006,.06,.088+i*.006]));b.add(sph(),q[0],[0,.02,0],.09)});t.add(box(),'#ff5d6c',[.07,.4,.25],[.045,.26,.03],[-.05,0,.16]);t.add(box(),'#ff5d6c',[.0,.42,.255],[.04,.2,.03],[-.05,0,-.2]);t.add(sph(),'#ff5d6c',[.04,.52,.225],.04)}
 if(k==1){legs(c,.125);shoes('#2f3658');body(c);collar('#2f3658');sash('#2f3658',.34,.262);t.add(box(),'#2f3658',[.05,.25,.27],[.05,.17,.03],[0,0,.25]);t.add(box(),'#2f3658',[-.03,.25,.27],[.05,.15,.03],[0,0,-.2]);sleeve(c,.1,.1);a.forEach(b=>b.add(cyl(),'#2f3658',[0,-.25,0],[.1,.07,.1]))}
 if(k==2){shoes('#2f3658');body(lt,[[.02,.04],[.33,.05],[.31,.2],[.25,.42],[.2,.58],[.13,.68],[.02,.7]]);collar();sash(c,.47,.235);t.add(cap(2),c,[0,.32,.265],[.028,.07,.028],[-.18,0,0]);t.add(sph(),c,[0,.18,.31],[.05,.08,.05]);sleeve(lt,.1,.17)}
 if(k==3){shoes('#ff7fa5');t.add(lathe([[.02,.03],[.4,.04],[.4,.09],[.34,.24],[.23,.44],[.19,.52],[.02,.54]]),c);for(let i=0;i<12;i++){const n=i*.5236;t.add(sph(),i%2?Gd:'#fff',[Math.cos(n)*.385,.1,Math.sin(n)*.385],.032)}t.add(lathe([[.02,.45],[.215,.46],[.2,.58],[.13,.68],[.02,.7]]),lt);collar();sleeve(lt,.09,.11);a.forEach(b=>b.add(cyl(),c,[0,-.25,0],[.107,.05,.107]));t.add(box(),c,[.06,.38,.24],[.05,.28,.03],[-.35,0,.12])}
 if(k==4){l.forEach(b=>b.add(cap(.8),fur,[0,-.07,0],[.09,.09,.09]));shoes('#6b4327');body(fur);t.add(lathe([[.02,.14],[.31,.13],[.3,.2],[.265,.4],[.02,.41]]),'#ffb42e');for(let i=0;i<9;i++){const n=i*.698;t.add(box(),'#4a2c1a',[Math.sin(n)*.288,.27,Math.cos(n)*.288],[.05,.15,.03],[0,n,.25])}t.add(box(),c,[0,.52,.19],[.11,.4,.05],[-.25,0,.75]);sash('#6b4327',.41,.25);sleeve(fur,.085,.08);a.forEach(b=>b.add(tor(.35),Gd,[0,-.24,0],[.08,.08,.08],[1.57,0,0]))}
 if(k==5){legs(c,.1);l.forEach(b=>b.add(cyl(),Gd,[0,-.11,0],[.112,.1,.112]));shoes(Gd,1.1);body(c);t.add(ext('st',starS),Gd,[0,.52,.2],[.1,.1,.14],[-.3,0,0]);sash(Gd,.32,.262);t.add(cyl(),W,[0,.32,.285],[.055,.03,.055],[1.57,0,0]);sleeve(c,.088,.085);a.forEach(b=>{b.add(cyl(),Gd,[0,-.25,0],[.1,.1,.1]);b.add(sph(),dk,[0,.02,0],[.1,.08,.1])})}
 if(k==6){legs('#3a3f63',.12);shoes('#2b2f4d',1.2);body(dk);for(let r=0;r<4;r++)for(let i=0;i<11;i++){const n=(i+r%2*.5)*.571,R=[.285,.282,.262,.238][r];t.add(box(),i%2^r%2?c:mix(c,'#ffffff',.18),[Math.sin(n)*R,.21+r*.095,Math.cos(n)*R],[.12,.1,.05],[-.12,n,0])}sash(Gd,.39,.285);t.add(sph(),Gd,[0,.4,.32],[.08,.07,.04]);t.add(tor(.3),Gd,[0,.65,0],[.13,.13,.12],[1.57,0,0]);sleeve(dk,.088,.09);a.forEach(b=>{b.add(sph(),c,[0,.02,0],[.14,.1,.14]);b.add(tor(.18),Gd,[0,-.01,0],[.135,.135,.1],[1.57,0,0]);b.add(cyl(),c,[0,-.23,0],[.1,.12,.1])})}
 if(k==7){legs(W,.125);l.forEach(b=>b.add(cyl(),c,[0,-.07,0],[.13,.05,.13]));shoes('#b9c3dc',1.3);body(W,[[.02,.17],[.22,.17],[.31,.27],[.3,.45],[.24,.6],[.15,.68],[.02,.7]]);t.add(tor(.25),'#b9c3dc',[0,.67,0],[.17,.17,.16],[1.57,0,0]);t.add(box(),'#d6deee',[0,.42,.29],[.24,.18,.07]);t.add(sph(),'#ff5d6c',[-.06,.44,.33],.028);t.add(sph(),Gd,[0,.44,.335],.028);t.add(sph(),'#4fc38a',[.06,.44,.33],.028);t.add(box(),c,[0,.38,.33],[.15,.035,.02]);sleeve(W,.11,.11);a.forEach(b=>{b.add(cyl(),c,[0,-.12,0],[.115,.05,.115]);b.add(cyl(),'#b9c3dc',[0,-.27,0],[.105,.04,.105])})}
 if(k==8){shoes('#2f3658',1.2);body(c,[[.02,.04],[.34,.05],[.32,.2],[.27,.42],[.22,.58],[.14,.68],[.02,.7]]);t.add(tor(.08),Gd,[0,.06,0],[.345,.345,.3],[1.57,0,0]);t.add(cyl(),Gd,[0,.52,.21],[.105,.03,.105],[1.35,0,0]);t.add(tor(.3,5),mix(c,'#1c1433',.25),[0,.52,.232],[.06,.06,.05],[-.22,0,.6]);sash('#2f3658',.38,.275);for(const s of[-1,0,1])t.add(box(),Gd,[s*.12,.38,.29-Math.abs(s)*.03],[.07,.06,.04],[0,s*.4,0]);t.add(tor(.2),W,[0,.67,0],[.125,.125,.12],[1.57,0,0]);sleeve(c,.1,.165);a.forEach(b=>{b.add(tor(.09),Gd,[0,-.26,0],[.165,.165,.14],[1.57,0,0]);b.add(sph(),Gd,[0,.03,0],[.07,.05,.07])})}
 hand()}

function headParts(H,i,hat){const f=FUR[i],p2=mix(f,'#5a2a10',.22),at=(x,y,z,k=1)=>surf(x,y,z,i).map(v=>v*k);H.add(headG(i),f);const D='#33203a',lift=hat&&[1,5,8,9].includes(hat);
 for(const s of[-1,1]){const E=(r,p,c,c2,rz=0)=>{H.add(sph(),c,[s*p[0],p[1],p[2]],r,[0,0,-s*rz]);if(c2)H.add(sph(),c2,[s*p[0],p[1],p[2]+r[2]*.55],[r[0]*.62,r[1]*.68,r[2]*.6],[0,0,-s*rz])};
  if(i==0)E([.2,.2,.05],[.36,.3,-.02],f,'#ffb9cb');if(i==1){E([.17,.09,.06],[.52,.1,-.02],f,'#ffc9ad',-.25);H.add(cone(),'#fff0d0',[s*.27,.44,0],[.08,.24,.08],[0,0,-s*.45]);H.add(cone(),'#d8a25c',[s*.345,.56,0],[.045,.12,.045],[0,0,-s*.05])}
  if(i==2)E([.13,.13,.06],[.31,.35,-.02],f,'#fff3e0');if(i==3)E([.1,.33,.06],[.18,.62,-.05],f,'#ffadc4',.14);
  if(i==4){H.add(cap(2),'#ffd34d',[s*.2,.47,-.05],[.045,.09,.045],[0,0,-s*.35]);H.add(cap(1),'#ffd34d',[s*.31,.54,-.05],[.036,.07,.036],[0,0,-s*1.1]);H.add(cap(1),'#ffd34d',[s*.25,.62,-.05],[.034,.06,.034],[0,0,s*.1]);for(let n=0;n<3;n++)H.add(cone(),'#ff8a3c',[s*(.46+n*.015),.06-n*.12,-.06],[.06,.2,.045],[0,0,-s*(1.2+n*.3)]);H.add(cap(3),'#ffb347',[s*.3,-.16,.4],[.013,.07,.013],[0,0,s*1.1])}
  if(i==6)E([.085,.18,.06],[.2,.46,-.04],f,'#ffd0b5',.18);if(i==7){E([.16,.075,.05],[.5,-.02,0],'#ffe6cf','#ffb9b9',-.35);H.add(tor(.36,4.9),'#d79c55',[s*.43,.16,0],[.12,.12,.13],[0,s*.35,s>0?-.6:.6+Math.PI*.55])}
  if(i==8)E([.15,.16,.05],[.49,.02,-.02],f,'#ffcfa6');if(i==10)E([.11,.24,.07],[.44,.08,-.02],'#a9693a',0,-.35);if(i==11){H.add(cone(),f,[s*.29,.38,.02],[.13,.22,.06],[.35,0,-s*.5]);H.add(cone(),'#ff8dab',[s*.285,.37,.05],[.08,.15,.04],[.35,0,-s*.5])}}
 const nose=(c,w=.05,h=.036,y=-.2)=>H.add(sph(),c,at(0,y,1,1.0),[w,h,.035]);
 if(i==0)nose('#ff7f9c',.045,.038);if(i==2||i==10)nose(D,.058,.04);if(i==3)nose('#ff85a2',.036,.026,-.15);if(i==7)nose('#e58a93',.04,.026);
 if(i==1||i==6||i==4||i==11)for(const s of[-1,1])H.add(sph(),i==11?'#c94f72':'#8a5035',at(s*.13,-.2,1,1.008),[.026,.032,.015]);if(i==8)for(const s of[-1,1])H.add(sph(),'#8a4b22',at(s*.05,-.15,1,1.005),[.014,.01,.01]);
 if(i==0)for(const s of[-1,1])for(const y of[-.22,-.32])H.add(cyl(),'#6f7893',[s*.33,y*.42,.34],[.006,.22,.006],[0,s*-.3,1.57+s*(y+.27)*3]);
 if(i==5){H.add(ext('tg',s=>{s.moveTo(-.12,0);s.lineTo(.12,0);s.lineTo(.12,.6);s.lineTo(.35,1);s.lineTo(0,.75);s.lineTo(-.35,1);s.lineTo(-.12,.6);s.closePath()},.1,.03),'#ff4d63',[0,-.18,.46],[.09,.17,.09],[1.8,0,0]);for(const s of[-1,1])H.add(sph(),'#6fb52c',[s*.24,.33,.1],[.09,.05,.07])}
 if(i==6)for(let n=0;n<7;n++)H.add(sph(),'#5a321f',[n%2*.03,.4-n*.115,-.13-Math.sin(n*.5)*.27],[.1,.11,.13]);if(i==6)H.add(sph(),'#5a321f',[0,.42,.12],[.1,.08,.15]);
 if(i==7){for(let n=0;n<26;n++){const y=1-n/25*1.35,r=Math.sqrt(1-Math.min(1,y*y)),a=n*2.4,z=Math.sin(a)*r;if(z>.55&&y<.55)continue;H.add(sph(),n%3?'#ffffff':'#f6efe0',[Math.cos(a)*r*.44,y*.4,z*.38-.03],.14)}for(const x of[-.13,0,.13])H.add(sph(),'#ffffff',[x,.35,.22],.1)}
 if(i==9){H.add(cone(),'#ffb01f',at(0,-.12,1,1.12),[.085,.2,.07],[1.5,0,0]);H.add(sph(),'#ff4358',[0,-.2,.42],[.05,.085,.045]);if(!lift)for(let n=0;n<4;n++)H.add(sph(),'#ff4358',[0,.41+[.04,.1,.08,0][n],.17-n*.11],[.05,.12,.085])}
 if(i==8&&!lift)for(const x of[-.06,.0,.06])H.add(cone(),f,[x,.45,.05],[.045,.16,.045],[.3,0,-x*7]);if(i==2&&!lift)H.add(sph(),f,[0,.42,.02],[.1,.05,.08]);
 if(i==11||i==0||i==3)H.add(sph(),f,[0,.4,.08],[.08,.05,.08]);}
function tailParts(Q,i){const f=FUR[i];if([3,7].includes(i))Q.add(sph(),'#ffffff',[0,.0,-.07],.11);else if(i==11)Q.add(tor(.24),f,[0,.05,-.06],[.075,.075,.09],[0,1.2,0]);
 else if(i==9){['#ff4358','#ffb01f','#2f9f78','#2f7fe6'].forEach((c,n)=>Q.add(sph(),c,[(n-1.5)*.08,.16,-.12],[.05,.2,.05],[-.6,0,(1.5-n)*.3]))}
 else if(i==4||i==5)for(let n=0;n<7;n++)Q.add(sph(),n%2?mix(f,'#fff',.2):f,[0,-.1+n*n*.013,-.05-n*.065],.1-n*.011);
 else if(i==6)for(let n=0;n<5;n++)Q.add(sph(),'#5a321f',[0,.03-n*n*.018,-.05-n*.05],[.06,.09,.07]);
 else for(let n=0;n<8;n++)Q.add(sph(),i==2&&n%2?'#4a2c1a':i==0?'#ffb9cb':f,[0,n*.045+(n>5?.02:0),-.04-Math.sin(n*.42)*.17],i==1&&n==7?[.08,.09,.08]:i==10?.075:.042)}

function hatParts(H,h,c,top){const Gd='#ffc93a',K='#2c2540',y=.39;
 if(h==1){H.add(cyl(),K,[0,y+.0,0],[.56,.025,.56]);H.add(lathe([[.02,0],[.27,0],[.22,.3],[.02,.31]]),K,[0,y,0]);H.add(tor(.12),'#e8404f',[0,y+.05,0],[.26,.26,.2],[1.57,0,0]);for(const s of[-1,1])for(let n=0;n<6;n++)H.add(sph(),n%2?Gd:'#e8404f',[s*(.47-n*n*.006),y-.1-n*.09,.12],.025)}
 if(h==2)for(let n=0;n<11;n++){const a=n*.571;const x=Math.sin(a)*.36,z=Math.cos(a)*.33;H.add(sph(),['#ff7fb0','#ffd447','#ff8a5c','#b18cff'][n%4],[x,y-.09+Math.cos(a)*-.03,z],[.075,.065,.075]);H.add(sph(),'#fff6c8',[x*1.17,y-.07,z*1.17],.03);H.add(sph(),'#4fb36a',[Math.sin(a+.28)*.37,y-.12,Math.cos(a+.28)*.33],[.06,.03,.04])}
 if(h==3)for(const s of[-1,1]){for(let n=0;n<3;n++)H.add(cyl(),n%2?'#e8404f':'#ffd447',[s*(.17+n*.012),y+.03+n*.07,.1],[.075-n*.016,.075,.075-n*.016],[0,0,-s*.15]);H.add(cone(),'#ffd447',[s*.21,y+.25,.1],[.035,.14,.035],[0,0,-s*.15])}
 if(h==4){H.add(tor(.07,Math.PI),K,[0,.02,0],[.5,.5,.6]);for(const s of[-1,1]){H.add(cyl(),c,[s*.49,-.0,0],[.15,.1,.15],[0,0,1.57]);H.add(cyl(),Gd,[s*.54,-.0,0],[.09,.05,.09],[0,0,1.57])}}
 if(h==5){H.add(cyl(),c,[0,y-.02,0],[.47,.035,.47]);H.add(lathe([[.02,0],[.3,0],[.2,.28],[.1,.52],[.01,.68]]),c,[0,y-.02,0]);H.add(tor(.13),Gd,[0,y+.04,0],[.295,.295,.25],[1.57,0,0]);H.add(ext('st',starS),Gd,[0,y+.23,.22],[.09,.09,.12],[-.3,0,0]);H.add(sph(),Gd,[0,y+.67,0],.05)}
 if(h==6){H.add(tor(.12),Gd,[.185,.05,.42],[.14,.14,.2],[0,.35,0]);H.add(cyl(),'#8fe9ff',[.185,.05,.415],[.13,.015,.13],[1.57,0,-.35]);H.add(box(),K,[.45,.05,.1],[.06,.09,.4],[0,.2,0]);H.add(sph(),'#ff5d6c',[.49,.13,.05],.035)}
 if(h==7){H.add(lathe([[.38,-.06],[.37,.0],[.3,.13],[.1,.2],[.01,.2]]),K,[0,y-.05,0]);H.add(tor(.12),'#e8404f',[0,y-.07,0],[.385,.385,.3],[1.57,0,0]);H.add(sph(),Gd,[0,y+.18,0],.055)}
 if(h==8){H.add(lathe([[.44,-.12],[.45,-.04],[.4,.12],[.2,.28],[.01,.32]]),c,[0,y-.08,0]);H.add(tor(.11),Gd,[0,y-.17,0],[.45,.45,.35],[1.57,0,0]);H.add(cyl(),Gd,[0,y+.32,0],[.022,.24,.022]);for(let n=0;n<6;n++)H.add(sph(),'#e8404f',[Math.sin(n*1.05)*.05,y+.4-n%2*.05,Math.cos(n*1.05)*.05],[.045,.08,.045]);H.add(ext('st',starS),Gd,[0,y+.03,.42],[.08,.08,.12],[-.35,0,0])}
 if(h==9){H.add(tor(.16),Gd,[0,y-.03,0],[.33,.33,.35],[1.57,0,0]);for(let n=-2;n<=2;n++){const a=n*.55,x=Math.sin(a)*.33,z=Math.cos(a)*.33,q=.34-Math.abs(n)*.05;H.add(box(),Gd,[x,y+q/2,z],[.05,q,.035],[0,a,0]);H.add(sph(),'#5fe0b0',[x*1.08,y+q*.55,z*1.08],.035);H.add(sph(),n%2?'#5fe0b0':'#ff5d6c',[x,y+q+.02,z],.045)}}}
function backParts(K,b,c,team){const Gd='#ffc93a';
 if(b==1){K.add(sph(),'#e8404f',[0,-.1,-.17],[.21,.2,.15]);K.add(tor(.3),Gd,[0,.07,-.15],[.09,.09,.09],[1.57,0,0]);K.add(sph(),'#e8404f',[0,.13,-.15],[.13,.06,.09]);K.add(ext('st',starS),Gd,[0,-.1,-.32],[.09,.09,.1])}
 if(b==3){K.add(ext('ky',s=>{s.moveTo(-.5,-.65);s.lineTo(.5,-.65);s.lineTo(.5,.65);s.lineTo(-.5,.65);s.closePath();const h=new T.Path();h.absarc(0,.02,.2,0,7,true);s.holes.push(h)},.04,.02),'#fffaf0',[0,.1,-.16],.62);K.add(box(),'#e8404f',[0,.4,-.17],[.62,.14,.045]);K.add(box(),'#2f7fe6',[0,-.2,-.17],[.62,.14,.045]);K.add(tor(.18),Gd,[0,.11,-.17],[.13,.13,.13])}
 if(b==4)for(const s of[-1,1]){K.add(cap(8),'#8a5230',[0,.1,-.14-(s>0)*.09],[.07,.075,.05],[0,0,s*.6]);for(const n of[-.2,0,.2])K.add(box(),'#ffe0a3',[s*-n*.57*1.4,.1+n*1.15,-.2-(s>0)*.09],[.1,.025,.03],[0,0,s*.6+.6])}
 if(b==6){for(const s of[-1,1]){K.add(cap(2.4),'#f5f7ff',[s*.13,-.02,-.16],[.1,.12,.1]);K.add(cone(),'#e8404f',[s*.13,.26,-.16],[.1,.16,.1]);K.add(cyl(),'#6b7390',[s*.13,-.28,-.16],[.075,.07,.075]);K.add(cone(),'#ffb01f',[s*.13,-.42,-.16],[.07,-.22,.07]);K.add(cyl(),c,[s*.13,.06,-.16],[.105,.06,.105])}}}
function wing(k){const w=new Bone();if(k==5){w.add(sph(),'#8d6bff',[.3,.2,0],[.3,.25,.02],[0,0,.5]);w.add(sph(),'#ff8fd0',[.32,.22,0],[.19,.15,.03],[0,0,.5]);w.add(sph(),'#5cc8ff',[.22,-.14,0],[.2,.17,.02],[0,0,-.5]);w.add(sph(),'#fff2a8',[.24,-.15,0],[.1,.08,.03],[0,0,-.5])}else for(let n=0;n<6;n++)w.add(sph(),n%2?'#ffffff':'#e6f3ff',[.14+n*.075,.2-n*.055+(n<3?n*.06:.12),0],[.08,.27-n*.02,.035],[0,0,-.35-n*.2]);return w.build()}

/* ── 조립 ── */
const DEF={y:0,rx:0,ry:0,rz:0,sq:1,hx:0,hy:0,hz:0,al:.3,ar:.3,ax:0,bx:0,lx:0,mx:0,ll:0,ty:0};
function make(L,team=0){const o={z:3,o:0,c:0,h:0,b:0,a:0,...L},g=new T.Group(),hip=new T.Group(),c=COLORS[o.c]||COLORS[0],f=FUR[o.z];g.add(hip);
 const disc=new Bone().add(cyl(),'#fff8ec',[0,.03,0],[.47,.06,.47]).add(tor(.13),TEAM[team],[0,.045,0],[.47,.47,.5],[1.57,0,0]).add(cyl(),TEAM[team],[0,.055,0],[.38,.03,.38]).build();g.add(disc);
 const B={t:new Bone,a:[new Bone,new Bone],l:[new Bone,new Bone]};dress(B,o.o,c,f);const bone=(b,x,y,z)=>{const q=b.build();q.position.set(x,y,z);hip.add(q);return q};
 bone(B.t,0,.06,0);const aL=bone(B.a[0],-.235,.66,0),aR=bone(B.a[1],.235,.66,0),lL=bone(B.l[0],-.12,.3,0),lR=bone(B.l[1],.12,.3,0);
 const H=new Bone;headParts(H,o.z,o.h);hatParts(H,o.h,c);const head=bone(H,0,1.08,0);
 const fm=rim(new T.MeshStandardMaterial({map:faceTex(o.z,''),transparent:true,roughness:.45,polygonOffset:true,polygonOffsetFactor:-2})),fp=new T.Mesh(patchG(o.z),fm);fp.receiveShadow=false;head.add(fp);
 const Q=new Bone;tailParts(Q,o.z);const tail=bone(Q,0,.32,o.o==2||o.o==3||o.o==8?-.3:-.24);
 const K=new Bone;backParts(K,o.b,c,team);bone(K,0,.55,-.17);
 let cape,wings,rib,orb;
 if(o.b==2){const q=new T.PlaneGeometry(.62,.72,10,10);q.translate(0,-.36,0);cape=new T.Mesh(q,new T.MeshStandardMaterial({color:mix(c,'#e8404f',.5),side:T.DoubleSide,roughness:.6}));cape.position.set(0,.72,-.2);cape.castShadow=true;cape.userData.b=q.attributes.position.array.slice();hip.add(cape)}
 if(o.b==5||o.b==7){wings=[1,-1].map(s=>{const w=new T.Group(),q=wing(o.b);q.scale.x=s;w.add(q);w.position.set(s*.05,.6,-.27);hip.add(w);w.userData.s=s;return w})}
 if(o.h==7){rib=new T.Group();const m=new Bone;for(let n=0;n<26;n++){const a=n*.13;m.add(box(),n%6<3?'#ffffff':'#ff5d6c',[Math.cos(a)*(.2+n*.022),-n*.004,Math.sin(a)*(.2+n*.022)],[.1,.012,.045],[0,-a+1.57,0])}rib.add(m.build());rib.position.y=.6;head.add(rib)}
 if(o.a){orb=new T.Group();for(let n=0;n<9;n++){let m;const S=(k,fn,col,em)=>new T.Mesh(ext(k,fn,.12,.04),new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:em}));if(o.a==1)m=new T.Mesh(sph(),new T.MeshStandardMaterial({color:n%2?'#ffb0cf':'#ff86b6'})),m.scale.set(.05,.014,.035);if(o.a==2)m=new T.Mesh(sph(),new T.MeshStandardMaterial({color:'#bff0ff',transparent:true,opacity:.5,roughness:.05})),m.scale.setScalar(.035+n%3*.018);if(o.a==3)m=S('st',starS,'#ffe04a',.6),m.scale.setScalar(.05+n%3*.015);if(o.a==4)m=new T.Mesh(cone(),new T.MeshBasicMaterial({color:n%2?'#ff7a1f':'#ffd23e',transparent:true,opacity:.85})),m.scale.set(.06,.2,.06);if(o.a==5)m=S('bo',boltS,'#6fe3ff',1),m.scale.setScalar(.09);orb.add(m)}g.add(orb)}
 const U=g.userData={head,look:o},cur={...DEF};let mood='',mt=0,act='idle',at=0,ad=0,blink=1+Math.random()*3,ph=Math.random()*6;
 U.mood=(m,s=0)=>{mood=m;mt=s;fm.map=faceTex(o.z,m)};
 U.act=(a,d=0)=>{act=a;at=0;ad=d;return g};U.now=()=>act;
 U.tick=(dt,q)=>{at+=dt;q+=ph;if(mt>0&&(mt-=dt)<=0)U.mood('');if(ad&&at>ad){act='idle';ad=0;at=0}
  if(!mood){blink-=dt;if(blink<0){fm.map=faceTex(o.z,'blink');if(blink<-.13){blink=1.5+Math.random()*3.5;fm.map=faceTex(o.z,'')}}}
  const p={...DEF},s=Math.sin,w=s(q*2.4);p.sq=1+w*.018;p.hz=s(q*1.2)*.05;p.al=p.ar=.32+w*.05;p.ty=s(q*5)*.25;
  if(act=='walk'){const k=s(at*18);p.al=p.ar=1.15;p.ax=k*.6;p.bx=-k*.6;p.lx=k*.8;p.mx=-k*.8;p.rx=.12}
  if(act=='cheer'){const j=Math.abs(s(at*7));p.y=j*.42;p.al=2.05+s(at*14)*.2;p.ar=2.05-s(at*14)*.2;p.ax=p.bx=-.45;p.ll=j*.4;p.sq=1+(j-.4)*.13;p.hx=-.18}
  if(act=='dance'){const k=at*6;p.rz=s(k)*.16;p.y=Math.abs(s(k))*.14;p.ry=s(k*.5)*.6;p.al=1.5+s(k)*1.1;p.ar=1.5-s(k)*1.1;p.hz=-s(k)*.2;p.lx=s(k)*.35;p.mx=-s(k)*.35}
  if(act=='spin'){p.ry=at*13;p.al=p.ar=1.6;p.y=Math.abs(s(at*6))*.3}
  if(act=='sad'){p.hx=.42;p.al=p.ar=.08;p.rx=.1;p.sq=.95;p.hz=s(at*3)*.1}
  if(act=='cry'){p.hx=-.22;p.ax=p.bx=-2.2;p.al=p.ar=-.25;p.y=Math.abs(s(at*12))*.03;p.hz=s(at*12)*.06}
  if(act=='shock'){p.al=p.ar=2.3;p.sq=1.1;p.rx=-.15;p.y=Math.max(0,s(Math.min(at*9,Math.PI)))*.4;p.hz=s(at*40)*.05}
  if(act=='dizzy'){p.rz=s(at*4)*.2;p.rx=Math.cos(at*4)*.14;p.hz=s(at*4+1)*.3;p.al=p.ar=.6}
  if(act=='shiver'){p.rz=s(at*50)*.03;p.sq=.93;p.ax=p.bx=-1;p.al=p.ar=-.1}
  if(act=='throw'){const k=Math.min(1,at/.9);p.ax=p.bx=k<.45?-3*k/.45*.3+.5:-2.9*Math.min(1,(k-.45)*4);p.al=p.ar=.2;p.sq=k<.45?.86:1.1;p.y=k>.45?s(Math.min(1,(k-.45)*2)*Math.PI)*.25:0;p.hx=k>.45?-.35:.15}
  if(act=='punch'){const k=at*4;p.bx=k<1?.9:-1.6;p.ar=.1;p.ax=k<1?-1:.5;p.ry=k<1?.6:-.5;p.rx=k<1?-.1:.3}
  if(act=='kick'){p.ry=at*16;p.mx=-1.5;p.al=p.ar=1.3;p.rx=-.2}
  if(act=='butt'){p.rx=1.15;p.hx=-.15;p.ax=p.bx=.9;p.lx=p.mx=.5}
  if(act=='stomp'){p.lx=p.mx=-1.35;p.al=p.ar=2.2;p.rx=-.15;p.hx=.3}
  if(act=='fly'){p.al=p.ar=2.1;p.lx=.6;p.mx=-.6;p.hx=-.3}
  if(act=='plant'){const k=at/1;p.ax=p.bx=k<.45?-2.8:-.75;p.al=p.ar=.05;p.y=k<.45?s(k/.45*Math.PI)*.4:0;p.sq=k>.45&&k<.65?.82:1}
  if(act=='think'){p.bx=-2;p.ar=-.35;p.hz=.18;p.hx=.08+s(at*3)*.05}
  if(act=='sit'){p.lx=p.mx=-1.3;p.y=-.12;p.al=.7;p.ar=.7;p.ax=p.bx=-.7}
  const k=1-Math.exp(-dt*16),free=act=='spin'||act=='kick';for(const n in cur)cur[n]=n=='ry'&&free?p.ry:cur[n]+(p[n]-cur[n])*k;if(!free&&Math.abs(cur.ry)>4)cur.ry%=6.2832;
  hip.position.y=cur.y;hip.rotation.set(cur.rx,cur.ry,cur.rz);hip.scale.set(1/Math.sqrt(cur.sq),cur.sq,1/Math.sqrt(cur.sq));head.rotation.set(cur.hx,cur.hy,cur.hz);aL.rotation.set(cur.ax,0,-cur.al);aR.rotation.set(cur.bx,0,cur.ar);lL.rotation.set(cur.lx,0,-cur.ll);lR.rotation.set(cur.mx,0,cur.ll);tail.rotation.y=cur.ty;
  if(cape){const P=cape.geometry.attributes.position,b=cape.userData.b;for(let n=0;n<P.count;n++){const x=b[n*3],y=-b[n*3+1];P.setXYZ(n,x*(1+y*.45),-y*.97,-y*.3-y*y*.25*(1+s(q*4+x*5+y*4)*.45)-Math.abs(x)*-.12)}P.needsUpdate=true;cape.geometry.computeVertexNormals()}
  if(wings)wings.forEach(v=>v.rotation.y=v.userData.s*(.35+s(q*(o.b==5?9:4))*.35));if(rib)rib.rotation.y=-q*7;
  if(orb)orb.children.forEach((m,n)=>{const a=q*(1+o.a*.12)+n*.698,u=(q*.35+n*.111)%1;if(o.a==4){m.position.set(Math.cos(n*.698)*.48,.12+Math.abs(s(q*9+n))*.08,Math.sin(n*.698)*.48);m.scale.y=.2+s(q*13+n*2)*.08}else{m.position.set(Math.cos(a)*(.6+.05*s(n)),.15+u*1.4,Math.sin(a)*.6);m.rotation.set(o.a==1?q*2+n:0,a,o.a==1?q+n:0);m.visible=o.a!=5||s(q*11+n*2)>-.2}})};
 U.tick(.3,0);return g}
function free(g){g.traverse(m=>{if(m.isMesh&&!Object.values(gc).includes(m.geometry))m.geometry.dispose()})}

/* ── 초상화 ── */
const pics={};let R,S,C;
function pic(L,team=0,m='',view='bust'){const k=JSON.stringify([L,team,m,view]);if(pics[k])return pics[k];if(!R){R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(176,176);S=new T.Scene();S.add(new T.HemisphereLight(0xffffff,0xd8c6c0,2.2));const d=new T.DirectionalLight(0xfff2dd,2);d.position.set(-2,3,4);S.add(d);C=new T.PerspectiveCamera(24,1,.1,20)}
 const g=make(L,team);g.userData.mood(m);if(view=='back')g.rotation.y=2.6;S.add(g);if(view=='full'||view=='back'){C.position.set(.7,1.3,5);C.lookAt(0,.82,0)}else{C.position.set(.5,1.35,3.5);C.lookAt(0,1.16,0)}R.render(S,C);S.remove(g);free(g);return pics[k]=R.domElement.toDataURL()}
function shot(obj,d=4,y=0){pic({z:3});S.add(obj);C.position.set(d*.35,y+d*.35,d);C.lookAt(0,y,0);R.render(S,C);S.remove(obj);return R.domElement.toDataURL()}
return{make,free,pic,shot,ZOO,FUR,TEAM,COLORS,OUT,HAT,BACK,AURA,ext,starS,boltS}})();
