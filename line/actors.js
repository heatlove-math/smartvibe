// 움직이는 배우들: 대결 화면, 컷인, 이벤트 게임에서 실제 3D 캐릭터가 연기합니다
const FIG={};const VS={yagum:1.12,rock:.96,storm:.86,witch:.72,owl:.86,shard:.78},VH0={yagum:2.7,rock:3.0,storm:3.1,witch:3.1,owl:3.1,shard:3.5};
function mkDizzy(y,r=.85){const g=new T.Group();for(let i=0;i<4;i++){const m=new T.Mesh(starGeo(),memo('dzM',()=>new T.MeshBasicMaterial({color:'#ffe14d',toneMapped:false})));m.userData.nl=1;m.scale.setScalar(.2);m.position.set(Math.cos(i*TAU/4)*r,0,Math.sin(i*TAU/4)*r*.7);g.add(m)}g.position.y=y;g.visible=false;return g}
const spinDizzy=(g,t)=>{g.rotation.y=t*6;g.children.forEach((m,i)=>{m.rotation.y=-t*6;m.position.y=Math.sin(t*9+i*1.6)*.1})};
function heroFig(){const f=makeFig(SV.look),h=new T.Mesh(hamG,matC);f.arms=f.up.children.filter(o=>o.isGroup&&o!==f.head);h.position.set(0,-.48,.1);h.rotation.x=-1.15;f.arms[1].add(h);outline(f.g,.03);return f}
const figOf=w=>{const k=w==='m'?'m'+Object.values(SV.look):w;if(!FIG[k]){const f=FIG[k]=w==='m'?heroFig():makeVil(w);f.dz=mkDizzy(w==='m'?2.75:VH0[w]);f.g.add(f.dz)}return FIG[k]};
let AS,AC;const STG=[],AF=[];
function actInit(){AS=new T.Scene();AS.environment=scene.environment;AS.fog=new T.Fog('#fff',1e4,2e4);const l=new T.DirectionalLight('#fff3dc',2.6);l.position.set(-3,5,7);AS.add(l,new T.HemisphereLight('#fff','#b58a9a',1.15));AC=new T.PerspectiveCamera(22,1,.1,120)}
const afx=i=>AF[i]||(AF[i]=new T.Mesh(new T.PlaneGeometry(1,1),fxMat()),AS.add(AF[i]),AF[i]);
// 첫 장면이 덜컥거리지 않게 캐릭터와 효과를 미리 그려 둡니다
function warm(v){if(!AS)actInit();const K=['tboom','tback','twave','tpuff','tstar','tslash','tbolt','tline','glow'],F=[figOf('m'),figOf(v)];F.forEach(f=>{f.g.visible=true;f.dz.visible=true;f.g.position.set(0,0,0);AS.add(f.g)});[...K,'@퍽!','@쾅!','@콰과광!','@으악!'].forEach((k,i)=>{const m=afx(i);fxSet(m,fxO(k,0,0,{c:k[0]==='@'?k==='@으악!'?'#ff7a66':'#ffcf1f':'#fff'}));m.visible=true;m.position.set(0,1,2);m.scale.setScalar(1)});AC.aspect=1;AC.position.set(0,1.5,14);AC.updateProjectionMatrix();R.setScissorTest(true);R.setViewport(0,0,4,4);R.setScissor(0,0,4,4);R.render(AS,AC);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);F.forEach(f=>AS.remove(f.g));AF.forEach(m=>m.visible=false)}
// 동작: p는 0~1. back은 뒤로 밀리는 방향
const MOVE={
 enter:{ms:620,f:(p,b)=>{const q=p<.55?p/.55:1,l=p<.55?0:(p-.55)/.45;return{y:7*(1-q)**2*(1-q*.2),sy:1-.34*Math.sin(l*Math.PI),sx:1+.24*Math.sin(l*Math.PI),e:'attack'}}},
 roar:{ms:900,f:p=>{const k=Math.sin(Math.min(1,p*1.25)*Math.PI);return{s:1+.22*k,y:.25*k,x:Math.sin(p*95)*.07*k,z:.9*k,e:'attack'}}},
 hit:{ms:900,f:(p,b)=>{const k=Math.sin(Math.min(1,p*1.1)**.6*Math.PI);return{x:b*.5*k,y:Math.abs(Math.sin(p*Math.PI*2))*.45*(1-p),rz:-b*.5*k,sx:1-.12*k,sy:1+.1*k,e:'hit'}}},
 big:{ms:1300,dz:1900,f:(p,b)=>{const q=Math.min(1,p/.62),k=Math.sin(q*Math.PI),l=p<.62?0:(p-.62)/.38;return{piv:1,x:b*.3*k,y:1.1*k,rz:-b*TAU*(q<1?q*q*(3-2*q):1),sy:1-.42*Math.sin(l*Math.PI),sx:1+.3*Math.sin(l*Math.PI),e:'hit'}}},
 ko:{ms:1500,dz:1500,f:(p,b)=>({piv:1,x:b*3.6*p,y:3.4*p-1.2*p*p,rz:-b*p*9,s:1-.45*p,e:'hit'})},
 lunge:{ms:760,f:(p,b)=>{const a=p<.25?-Math.sin(p/.25*Math.PI/2)*.35:p<.5?-.35+2.3*((p-.25)/.25)**2:1.95*(1-(p-.5)/.5);return{x:-b*a,y:p>.25&&p<.6?.35*Math.sin((p-.25)/.35*Math.PI):0,rz:b*.28*Math.sin(p*Math.PI),s:1+.16*Math.sin(p*Math.PI),e:'attack'}}},
 taunt:{ms:1500,f:(p,b)=>({y:Math.abs(Math.sin(p*Math.PI*4))*.5,rz:Math.sin(p*Math.PI*4)*.2,ry:Math.sin(p*Math.PI*2)*.5,sy:1+.08*Math.sin(p*Math.PI*8),e:'laugh'})},
 flinch:{ms:520,f:(p,b)=>({x:b*.3*Math.sin(p*Math.PI),y:.18*Math.sin(p*Math.PI),sy:1+.1*Math.sin(p*Math.PI),e:'worry'})},
 swing:{ms:820,f:(p,b)=>{const a=p<.45?(p/.45)**.8:1-(p-.45)/.55,A=p<.3?-2.7*p/.3:p<.46?-2.7+3.7*(p-.3)/.16:1-(p-.46)/.54;return{x:-b*1.5*a,y:1.1*Math.sin(Math.min(1,p/.5)*Math.PI)*(p<.5?1:0),rz:b*.3*Math.sin(p*Math.PI),arm:A,e:'attack'}}},
 hurt:{ms:950,f:(p,b)=>{const k=Math.sin(Math.min(1,p*1.1)**.6*Math.PI);return{x:b*.45*k,y:Math.abs(Math.sin(p*Math.PI*2))*.4*(1-p),rz:-b*.55*k,e:'hit'}}},
 pop:{ms:320,f:p=>{const k=backE(p);return{s:.25+.75*k,rz:(1-p)*-.25,e:'attack'}}},
 leap:{ms:420,f:(p,b)=>{const l=p<.75?0:(p-.75)/.25,q=Math.min(1,p/.75);return{x:b*4.5*(1-q),y:2.2*Math.sin(q*Math.PI)*(1-q*.3),rz:b*.5*(1-q),arm:-2.6+2.4*q,sy:1-.25*Math.sin(l*Math.PI),sx:1+.2*Math.sin(l*Math.PI),e:'attack'}}},
 smash:{ms:900,f:(p,b)=>{const A=p<.36?-2.9*Math.sin(p/.36*Math.PI/2):p<.46?-2.9+4*(p-.36)/.1:1.1-1.3*Math.max(0,(p-.62)/.38),l=p<.46||p>.72?0:(p-.46)/.26;return{y:p<.46?1.0*Math.sin(p/.46*Math.PI):0,s:1+.16*Math.sin(Math.min(1,p/.5)*Math.PI*.5),sy:1-.2*Math.sin(l*Math.PI),sx:1+.16*Math.sin(l*Math.PI),arm:A,ry:b*.25,e:'attack'}}},
 clash:{ms:900,f:(p,b,c)=>{const k=p<.22?-.16*Math.sin(p/.22*Math.PI/2):p<.42?-.16+1.16*((p-.22)/.2)**2:1-.8*((p-.42)/.58);return{x:(c.cx-c.home)*k,y:(c.cy-c.y0)*k,rz:b*.3*k,s:1+.18*Math.max(0,k),arm:p<.24?-2.8*p/.24:p<.42?-2.8+3.8*(p-.24)/.18:1,e:'attack'}}},
 cheer:{ms:1300,f:p=>({y:Math.abs(Math.sin(p*Math.PI*3))*.6,ry:p<.5?p*2*TAU:0,arm:-2.5,e:'win'})}};
function stage(cv,who,o={}){if(!AS)actInit();const s={cv,c2:cv.getContext('2d'),o,cast:who.map((w,i)=>{const duo=who.length>1,m=w==='m',b=duo?(m?-1:1):(o.back??(m?-1:1));return{w,m,f:figOf(w),b,home:duo?(o.gap||1.42)*b:0,ry:duo?-b*.62:-b*.3,sc:m?(duo?1.0:1.1):(duo?VS[w]:VS[w]*1.08),base:m?'aim':'aim',adv:0,y0:(o.y||0)+((o.at&&o.at[i]&&o.at[i][1])||0),q:[],ph:i*2.1}}),fx:[],t0:performance.now(),stop:-1e9,jolt:-1e9,jp:1};if(o.at)s.cast.forEach((c,i)=>{c.home=o.at[i][0];if(o.at[i][2])c.sc*=o.at[i][2]});
 s.get=w=>s.cast.find(c=>w==='m'?c.m:!c.m);
 // act('v','hit',지연)
 s.act=(w,k,d=0)=>{const c=s.get(w);if(c)c.q.push({k,at:s.time()+d});return s};s.time=()=>s.now??performance.now();
 // 효과: 누가(또는 [x,y]) 맞았는지, 세기, 지연, 글자. 글자도 같은 장면 안에서 캐릭터와 함께 터집니다
 s.hit=(w,p=1,d=0,o={})=>{const g=Array.isArray(w)?{x:w[0],y:w[1]}:{c:s.get(w),y:o.y??1.35};boomFx(0,0,p,o).forEach(f=>s.fx.push({...f,g,t:s.time()+d+f.wait}));s.stop=s.time()+d;s.jolt=s.stop;s.jp=p;return s};
 s.add=(w,L,d=0,y=0)=>{const g=Array.isArray(w)?{x:w[0],y:w[1]}:{c:s.get(w),y};L.forEach(f=>s.fx.push({...f,g,t:s.time()+d+f.wait}));return s};
 s.dust=(w,d=0,p=1)=>s.add(w,[fxO('twave',0,0,{a:.6*p,b:6*p,sy:.26,ms:520,z:.8,ro:5}),...[-1,1].flatMap(q=>[0,1,2].map(i=>fxO('tpuff',q*.5,.15,{a:.3*p,b:(.95-i*.15)*p,ms:560+i*90,vx:q*(1+i*.75)*p,vy:.2+i*.22,z:1+i*.1,sp:q,ro:4})))],d,.1);
 s.zap=(d=0)=>s.add('v',[0,90].map(q=>fxO('tbolt',q?.25:-.1,1.9,{a:4.6,b:5.2,sx:.72,ms:240,wait:q,z:1.3,rz:q?-.16:.1,ro:5})),d);
 s.slash=(w,d=0,p=1)=>s.add(w,[fxO('tslash',0,0,{a:2.2*p,b:3.3*p,ms:260,z:2,rz:.4,sp:-5,ro:7})],d,1.5);s.base=(w,e)=>{const c=s.get(w);if(c)c.base=e;return s};STG.push(s);return s}
function actPose(c,t){const{f,b}=c;while(c.q.length&&c.q[0].at<=t){const q=c.q.shift();c.k=q.k;c.at=q.at;if(MOVE[q.k].dz)c.dz=q.at+MOVE[q.k].ms+500}
 const T1=t/1000+c.ph;let r={};if(c.k){const m=MOVE[c.k],p=(t-c.at)/m.ms;if(p<1)r=m.f(Math.max(0,p),b,c);else if(c.k==='ko'){f.g.visible=false;return}else c.k=null}
 if(!c.k&&!c.seen&&c.q[0]&&/enter|leap|pop/.test(c.q[0].k)){f.g.visible=false;return}c.seen=1;f.g.visible=true;const dz=c.dz&&t<c.dz&&!c.k,e=r.e||(dz?'hit':c.base),idle=!c.k,wr=c.base==='worry';
 // 가만히 있지 않습니다: 숨쉬기, 좌우 스텝, 가끔 앞으로 으름장
 const st=idle?Math.sin(T1*1.5)*.13:0,fe=idle&&!wr?Math.max(0,Math.sin(T1*.9)-.82)*2.2:0;
 f.anim(T1,e);f.dz.visible=!!(c.dz&&t<c.dz);if(f.dz.visible)spinDizzy(f.dz,T1);
 const S=c.sc*(r.s||1);f.g.scale.set(S*(r.sx||1),S*(r.sy||1),S*(r.sx||1));f.g.position.set(c.home-b*c.adv+(r.x||0)+st-b*fe+(idle&&wr?Math.sin(T1*34)*.03:0),c.y0+(r.y||0)+(idle?Math.abs(Math.sin(T1*3))*.07:0),(r.z||0));if(r.piv){const H=1.35*S,q=r.rz||0;f.g.position.x+=Math.sin(q)*H;f.g.position.y+=(1-Math.cos(q))*H}f.g.rotation.set(0,c.ry+(r.ry||0)+(idle?Math.sin(T1*.8)*.1:0),(r.rz||0)+(idle?Math.sin(T1*1.5)*-.05+b*fe*.12:0)+(dz?Math.sin(T1*5)*.13:0));
 if(c.m)f.arms[1].rotation.x=r.arm!==undefined?r.arm:idle?-.5+Math.sin(T1*3)*.16:0}
// 기기가 버거워하면 무대 해상도를 낮춰 끊김을 줄입니다
let AQ=1.6,aL=0,aE=16;
function actDraw(){for(let i=STG.length-1;i>=0;i--)if(!STG[i].cv.isConnected)STG.splice(i,1);let any=0;if(STG.length){const n=Date.now(),d=n-aL;aL=n;if(d>0&&d<200){aE+=(d-aE)*.08;if(aE>27&&AQ>.9){AQ-=.25;aE=18}}}
 for(const s of STG){const w=s.cv.clientWidth,h=s.cv.clientHeight;if(!w||!h)continue;any=1;const P0=R.getPixelRatio(),pr=Math.min(P0,AQ),W=Math.min(R.domElement.width,Math.round(w*pr)),H=Math.min(R.domElement.height,Math.round(h*pr));if(s.cv.width!==W||s.cv.height!==H){s.cv.width=W;s.cv.height=H}
  const t=s.time(),u=(t-s.stop)/230,ta=u>=0&&u<1?s.stop+230*(u<.5?0:(u-.5)*2):t;for(const c of s.cast){actPose(c,ta);AS.add(c.f.g)}
  let n=0;s.fx=s.fx.filter(f=>t<f.t+f.ms);for(const f of s.fx){if(t<f.t)continue;const g=f.g;if(g.c){g.x=g.c.f.g.position.x;g.y+=g.c.y0;g.c=0}const m=afx(n++);if(f.m!==m||m.userData.f!==f){f.m=m;m.userData.f=f;fxSet(m,f)}fxPut(m,f,(t-f.t)/f.ms);m.position.x+=g.x;m.position.y+=g.y;m.visible=true}for(let i=n;i<AF.length;i++)AF[i].visible=false;
  // 무대 자리(box)를 기준으로 카메라를 맞추고, 그림은 화면 전체에 그려 뛰거나 날아가도 잘리지 않습니다
  const o=s.o,ht=o.h||4.2;let vh,cx=0,cy;if(o.box){const b=o.box.getBoundingClientRect(),q=s.cv.getBoundingClientRect(),z=q.width/w||1,bw=b.width/z,bh=b.height/z,up=Math.max(ht/bh,(o.w||0)/bw);vh=h*up;cx=((q.left+q.width/2)-(b.left+b.width/2))/z*up;cy=-.2+(b.bottom-(q.top+q.height/2))/z*up}else{vh=Math.max(ht,(o.w||0)/(W/H));cy=vh/2-.2}
  const D=vh/2/Math.tan(11*Math.PI/180),e=t-s.jolt,jt=e>=0&&!calm?Math.max(0,1-e/420)**2*s.jp*vh/5:0;AC.aspect=W/H;AC.far=D+40;AC.position.set(cx+Math.sin(t*.09)*jt*.2,cy+Math.cos(t*.11)*jt*.17,D);AC.updateProjectionMatrix();
  R.setRenderTarget(null);R.setScissorTest(true);R.setViewport(0,0,W/P0,H/P0);R.setScissor(0,0,W/P0,H/P0);R.setClearColor(0,0);R.clear();R.render(AS,AC);s.c2.clearRect(0,0,W,H);s.c2.drawImage(R.domElement,0,R.domElement.height-H,W,H,0,0,W,H);for(const c of s.cast)AS.remove(c.f.g)}
 if(any){R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight)}return any}
const fullOver=()=>!$('#ev').hidden||!$('#cut').hidden||(!$('#vs').hidden&&!$('#vs').classList.contains('out'));
