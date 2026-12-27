// 무대, 카메라, 효과
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const World=(()=>{
 const canvas=$('#gl'),R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const phone=Math.min(innerWidth,innerHeight)<600;
 R.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.98;R.autoClear=false;R.setClearColor(0,0);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.5,220);
 // 반사용 환경
 {const s=new T.Scene();s.background=new T.Color('#5d5862');const b=(c,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(2.6),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b('#fff',0,9,2,9,6);b('#ffe2bd',-9,4,3,4,8);b('#bfe0ff',9,3,-2,4,8);const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(s,.05).texture}
 const hemi=new T.HemisphereLight('#fff','#a06a50',.75),sun=new T.DirectionalLight('#fff',2.6);sun.position.set(-7,15,8);sun.castShadow=true;sun.shadow.mapSize.set(phone?1024:2048,phone?1024:2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(hemi,sun,sun.target);

 /* 바둑판 */
 const wood=canvasTex(1024,1024,c=>{c.scale(1024/600,1024/600);c.fillStyle='#e6ae5e';c.fillRect(0,0,600,600);for(let i=0;i<130;i++){c.beginPath();const y=i*4.8,q=Math.sin(i*1.7)*8;c.moveTo(0,y);c.bezierCurveTo(200,y+q,380,y-q*1.4,600,y+q*.6);c.strokeStyle=i%4?'#bd7a2e30':'#9a591f44';c.lineWidth=1+i%3;c.stroke()}
  c.strokeStyle='#5b3010';c.lineWidth=1.6;for(let i=0;i<13;i++){const q=30+i*45;c.beginPath();c.moveTo(30,q);c.lineTo(570,q);c.moveTo(q,30);c.lineTo(q,570);c.stroke()}for(const x of[165,300,435])for(const y of[165,300,435])el(c,x,y,5,5,'#5b3010')});
 const board=new T.Group();scene.add(board);
 {const top=new T.Mesh(new T.PlaneGeometry(10,10),new T.MeshStandardMaterial({map:wood,roughness:.5,color:'#f3dcc0'}));top.rotation.x=-Math.PI/2;top.receiveShadow=true;top.name='top';board.add(top);
  const side=new T.Mesh(merge([P('b','#c98438',0,-.56,0,10,1.1,10),P('b','#8a4a1d',0,-1.0,0,10.3,.24,10.3),[-1,1].map(x=>[-1,1].map(z=>[P('b',Y,x*4.72,-.5,z*5.03,.62,.9,.06),P('b',Y,x*5.03,-.5,z*4.72,.06,.9,.62),P('s','#ffe58a',x*4.72,-.5,z*5.07,.12),P('s','#ffe58a',x*5.07,-.5,z*4.72,.12)])),[-1,1].map(x=>[-1,1].map(z=>[P('s','#a5602b',x*3.9,-1.45,z*3.9,.75,.5,.75),P('c','#7d4218',x*3.9,-1.85,z*3.9,.55,.7,.55,Math.PI)])),[-1,1].map(s=>[P('b',Y,s*5.02,-.56,0,.06,.16,3),P('b',Y,0,-.56,s*5.02,3,.16,.06)])]),matV);side.position.y=-.012;side.castShadow=side.receiveShadow=true;board.add(side)}
 const slip=new T.Mesh(new T.PlaneGeometry(10,10),new T.MeshStandardMaterial({color:'#cdf1ff',transparent:true,opacity:.62,roughness:.03,metalness:.1}));slip.rotation.x=-Math.PI/2;slip.position.y=.008;slip.receiveShadow=true;slip.visible=false;board.add(slip);
 const walls=new T.Group();for(const s of[-1,1]){const m=new T.Mesh(new T.CapsuleGeometry(.24,9.6,6,14),new T.MeshStandardMaterial({color:'#17b5a6',roughness:.25}));m.rotation.x=Math.PI/2;m.position.set(s*5.24,.3,0);m.castShadow=true;walls.add(m)}walls.visible=false;board.add(walls);

 /* 배경 무대 7곳 */
 const AR=[
  {n:'대나무 숲',s:['#5fc3a5','#f6f7c4'],g:'#7fb354',h:'#eaffd0',l:'#fff4cf',p:'bamboo',d:['#9ccf4a',.16,-.7]},
  {n:'비 내리는 연못',s:['#35607f','#a9d0cf'],g:'#2d8a93',h:'#cfeeff',l:'#e6f4ff',p:'pond',d:['#d8f1ff',.09,-9]},
  {n:'먹구름 벼랑',s:['#38224f','#f0824a'],g:'#6b4d60',h:'#ffd3bd',l:'#ffc79a',p:'cliff',d:['#2a2440',.17,-.8]},
  {n:'단풍 고개',s:['#ef8d3d','#ffe7b5'],g:'#cf7a38',h:'#fff0d0',l:'#ffe2b0',p:'maple',d:['#e8372b',.18,-.8]},
  {n:'눈보라 산',s:['#6aa6e0','#f1f9ff'],g:'#eef6ff',h:'#e8f4ff',l:'#ffffff',p:'snow',d:['#ffffff',.13,-1.4]},
  {n:'달빛 궁궐',s:['#0b0d2c','#5a3a92'],g:'#4a4272',h:'#b9b4ff',l:'#cdd4ff',p:'palace',d:['#ffe9a0',.1,.35]},
  {n:'잔치 마당',s:['#e2492f','#ffd587'],g:'#e08a4c',h:'#fff0d8',l:'#fff0d0',p:'fest',d:['#ffd257',.13,-.6]}];
 // 바닥의 얼룩과 결
 const gtex=()=>memo('gt',()=>{const t=canvasTex(512,512,c=>{c.fillStyle='#e9e9e9';c.fillRect(0,0,512,512);for(let i=0;i<420;i++){const x=Math.random()*512,y=Math.random()*512,r=6+Math.random()*34,a=Math.random()*3;for(const q of[-512,0,512])for(const w of[-512,0,512])el(c,x+q,y+w,r,r*.55,i%2?'#ffffff1f':'#0000000d',a)}for(let i=0;i<900;i++)el(c,Math.random()*512,Math.random()*512,1.4,1.1,i%2?'#ffffff88':'#00000022')});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(9,9);return t});
 let arena=null,arenaI=-1;const sky=new T.Mesh(new T.SphereGeometry(120,24,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false,toneMapped:false}));scene.add(sky);
 const dN=phone?70:120,dG=new T.BufferGeometry(),dP=new Float32Array(dN*3),dR=[...Array(dN)].map(()=>Math.random());for(let i=0;i<dN;i++){dP[i*3]=(Math.random()-.5)*34;dP[i*3+1]=Math.random()*16-2;dP[i*3+2]=(Math.random()-.5)*34}dG.setAttribute('position',new T.BufferAttribute(dP,3));
 const dust=new T.Points(dG,new T.PointsMaterial({map:canvasTex(32,32,c=>el(c,16,16,14,14,'#fff')),transparent:true,depthWrite:false,alphaTest:.3}));dust.frustumCulled=false;scene.add(dust);
 function setArena(i){
  if(i===arenaI)return;arenaI=i;const A=AR[i];if(arena){scene.remove(arena);arena.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}
  arena=new T.Group();scene.add(arena);const old=sky.material.map;sky.material.map=canvasTex(8,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(.25,A.s[0]);g.addColorStop(.52,A.s[1]);g.addColorStop(1,A.g);c.fillStyle=g;c.fillRect(0,0,8,256)});sky.material.needsUpdate=true;old&&old.dispose();
  scene.fog=new T.Fog(A.s[1],44,105);hemi.color.set(A.h);hemi.groundColor.set(A.g);sun.color.set(A.l);sun.intensity=A.p==='palace'?2:A.p==='snow'?2.1:2.5;
  dust.material.color.set(A.d[0]);dust.material.size=A.d[1];
  let sd=i*97+11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,ps=[],G='#'+new T.Color(A.g).multiplyScalar(.82).getHexString();
  const ground=new T.Mesh(new T.CircleGeometry(75,48),new T.MeshStandardMaterial({color:A.g,map:gtex(),roughness:A.p==='pond'?.08:.95,metalness:A.p==='pond'?.25:0}));ground.rotation.x=-Math.PI/2;ground.position.y=-2.2;ground.receiveShadow=true;arena.add(ground);
  ps.push(P('y',G,0,-2.15,0,8.6,.2,8.6),P('y','#'+new T.Color(A.g).lerp(new T.Color('#fff'),.25).getHexString(),0,-2.08,0,7.9,.14,7.9));
  const ring=(n,a,b,f)=>{for(let k=0;k<n;k++){const q=k/n*TAU+r()*.25,d=a+r()*(b-a);const x=d*Math.sin(q),z=d*Math.cos(q),s=.75+r()*.6;if(z>5&&Math.abs(x)<z*.95)continue;f(x,z,s,q)}};
  if(A.p==='bamboo')ring(64,10,26,(x,z,s)=>{const h=(5+r()*5)*s,c=['#4f9e4a','#6db558','#3d8a4c'][k3(r)];for(let j=0;j<5;j++)ps.push(P('y',c,x,-2.2+h*(j+.5)/5,z,.17*s,h/5-.07,.17*s),P('t','#2f6d38',x,-2.2+h*(j+1)/5,z,.17*s,.17*s,.4,Math.PI/2));for(let j=0;j<5;j++)ps.push(P('s',j%2?'#8fce5c':'#62ad48',x+(r()-.5)*1.6,-2.2+h*(.65+r()*.4),z+(r()-.5)*1.6,.75,.1,.24,r(),r()*6,r()-.5))});
  if(A.p==='pond'){ring(30,9.5,26,(x,z,s)=>{ps.push(P('y','#4fae5e',x,-2.12,z,1.2*s,.08,1.2*s));if(r()<.55)for(let j=0;j<7;j++)ps.push(P('s',j<1?'#ffe06a':'#ff9cc6',x+(j?.34*Math.cos(j*1.05):0),-1.75,z+(j?.34*Math.sin(j*1.05):0),.2,.32,.2))});ring(16,14,27,(x,z)=>{for(let j=0;j<4;j++){const a=(r()-.5)*1.2,h=3+r()*2;ps.push(P('y','#5d8a45',x+a,-2.2+h/2,z+a,.06,h,.06),P('k','#8a5230',x+a,-2.2+h,z+a,.14,.4,.14))}})}
  if(A.p==='cliff'){ring(20,11,28,(x,z,s,q)=>ps.push(P(new T.DodecahedronGeometry(1,0),['#59405a','#7a5768','#4a3550'][k3(r)],x,-2+s,z,1.7*s,2.8*s,1.6*s,r(),q,r()*.3)));ring(9,10,19,(x,z,s)=>{ps.push(P('c','#2b1d2c',x,.2,z,.28,5*s,.28));for(let j=0;j<4;j++)ps.push(P('c','#2b1d2c',x+(j%2?.6:-.6),.3+j*.5,z,.1,1.6,.1,0,j,j%2?-1:1))})}
  if(A.p==='maple')ring(30,10.5,27,(x,z,s)=>{ps.push(P('y','#6b3f24',x,-1.1,z,.24*s,2.4*s,.24*s));for(let j=0;j<4;j++)ps.push(P('s',['#e8402b','#ff8420','#f9b52b','#c92a24'][rnd4(r)],x+(r()-.5)*1.7*s,.9*s+r()*1.4*s,z+(r()-.5)*1.7*s,1.25*s,1*s,1.25*s))});
  if(A.p==='snow'){ring(34,10.5,27,(x,z,s)=>{ps.push(P('y','#5d3d2a',x,-1.7,z,.25,1.2,.25));for(let j=0;j<3;j++)ps.push(P('c','#2f7a68',x,-.6+j*1.15*s,z,(1.6-j*.42)*s,1.9*s,(1.6-j*.42)*s),P('c','#fff',x,-.22+j*1.15*s,z,(1.15-j*.32)*s,1.25*s,(1.15-j*.32)*s))});ring(8,40,55,(x,z,s)=>ps.push(P('c','#a9c9ea',x,4,z,11*s,17*s,11*s),P('c','#fff',x,4+5.7*s,z,3.8*s,5.8*s,3.8*s)))}
  if(A.p==='palace'){ring(14,12.5,24,(x,z,s,q)=>{const w=2.4;ps.push(P('b','#8d2f3a',x,-1,z,w,2.6,w,0,q),P('b','#1f8a7d',x,.35,z,w+.3,.24,w+.3,0,q),P(new T.ConeGeometry(1,1,4),'#2e3468',x,1.1,z,2.7,1.4,2.7,0,q+Math.PI/4),P('s',Y,x,1.9,z,.2))});ring(12,9.4,10,(x,z)=>ps.push(P('y','#3a3158',x,-1.3,z,.1,2,.1)));const moon=new T.Mesh(new T.CircleGeometry(9,48),new T.MeshBasicMaterial({color:'#fff3b5',fog:false}));moon.position.set(14,26,-78);arena.add(moon)}
  if(A.p==='fest'){ring(12,12,21,(x,z,s,q)=>{const c=['#e8364a','#1b7fe0','#0fa58f','#f7b500'][rnd4(r)];ps.push(P('b','#fff3df',x,-1.2,z,2.6,2,2.2,0,q),P(new T.ConeGeometry(1,1,4),c,x,.7,z,2.6,1.8,2.6,0,q+Math.PI/4),P('s',Y,x,1.65,z,.18))});ring(12,9.3,9.6,(x,z)=>ps.push(P('y','#7a3a22',x,-.2,z,.1,4.2,.1)))}
  if(['palace','fest','maple'].includes(A.p)){const l=[];ring(12,9.35,9.6,(x,z,s,q)=>{const y=A.p==='palace'?-.2:A.p==='fest'?1.8:-1.2;l.push(P('s',k3(r)?'#ff5a36':'#ffc23a',x,y,z,.42,.5,.42),P('y',Y,x,y+.5,z,.2,.1,.2),P('y',Y,x,y-.5,z,.2,.1,.2))});arena.add(new T.Mesh(merge(l,1),new T.MeshBasicMaterial({vertexColors:true})))}
  // 겹겹이 이어지는 먼 산
  const far=[];for(let L=0;L<3;L++){const c='#'+new T.Color(A.s[1]).lerp(new T.Color(A.s[0]),.25+L*.2).lerp(new T.Color(A.g),.28).getHexString();for(let j=0;j<16;j++){const q=j/16*TAU+L*.2+r()*.2,d=76-L*11,h=(11-L*2.4)*(.6+r()*.8);far.push(P('s',c,d*Math.sin(q),-3,d*Math.cos(q),13+r()*8,h,9,0,q))}}
  arena.add(new T.Mesh(merge(far,1),new T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false})));
  // 뭉게구름
  if(A.p!=='palace'){const cl=[];for(let j=0;j<11;j++){const q=r()*TAU,d=62+r()*10,y=15+r()*17,s=1.6+r()*2;for(let k=0;k<5;k++)cl.push(P('s','#ffffff',d*Math.sin(q)+(k-2)*2.1*s*Math.cos(q),y+(k%2)*.9*s,d*Math.cos(q)-(k-2)*2.1*s*Math.sin(q),2*s*(1-Math.abs(k-2)*.2),1.35*s*(1-Math.abs(k-2)*.22),1.6*s))}arena.add(new T.Mesh(merge(cl,1),new T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false,transparent:true,opacity:A.p==='cliff'?.22:A.p==='pond'?.4:.8})))}
  // 비스듬한 빛줄기
  const bt=memo('beam',()=>canvasTex(64,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,128);c.globalCompositeOperation='destination-in';const h=c.createLinearGradient(0,0,64,0);h.addColorStop(0,'#fff0');h.addColorStop(.5,'#fff');h.addColorStop(1,'#fff0');c.fillStyle=h;c.fillRect(0,0,64,128)}));
  beams=[];for(let j=0;j<4;j++){const m=new T.Mesh(new T.PlaneGeometry(3+j*.8,22),new T.MeshBasicMaterial({map:bt,color:A.l,transparent:true,opacity:.2,depthWrite:false,blending:T.AdditiveBlending,fog:false,side:T.DoubleSide}));m.position.set(-9+j*5.4,6,-11-j%2*3);m.rotation.z=-.42;arena.add(m);beams.push(m)}
  // 풀·돌 잔장식
  ring(60,8.9,17,(x,z,s,q)=>{const g=A.p==='snow'?'#d7e8f8':'#'+new T.Color(A.g).multiplyScalar(.7+r()*.55).getHexString();if(A.p==='pond')return;ps.push(r()<.45?P('s',A.p==='snow'?'#b9cfe2':'#a0948c',x,-2.15,z,.3*s,.2*s,.26*s,0,q):[-.3,0,.3].map(k=>P('c',g,x+k*.4,-1.95,z,.07,.7*s,.07,0,0,-k)))});
  const m=new T.Mesh(merge(ps,1),matV);m.receiveShadow=true;m.castShadow=false;arena.add(m)}
 let beams=[];
 const k3=r=>Math.floor(r()*3),rnd4=r=>Math.floor(r()*4);

 /* 입자 */
 const N=300,pm=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({toneMapped:false}),N),pt=[];pm.frustumCulled=false;scene.add(pm);const mx=new T.Matrix4(),cc=new T.Color();for(let i=0;i<N;i++){pm.setMatrixAt(i,mx.makeScale(0,0,0));pm.setColorAt(i,cc.set('#fff'))}let pi=0;
 const puff=(x,y,z,n,cols,o={})=>{cols=[].concat(cols);const{v=4,s=.12,l=.7,g=9,u=.6}=o;for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.3+Math.random()*.7);pt[pi]={x,y,z,vx:Math.cos(a)*q,vy:Math.random()*v*u+v*.25,vz:Math.sin(a)*q,s:s*(.5+Math.random()),l:l*(.6+Math.random()*.5),m:l,g};pm.setColorAt(pi,cc.set(pick(cols)));pi=(pi+1)%N}pm.instanceColor.needsUpdate=true};
 const rings=[];const wave=(x,z,r,col='#fff3a8',l=.5,y=.1)=>{const m=new T.Mesh(memo('wv',()=>new T.RingGeometry(.82,1,48)),new T.MeshBasicMaterial({color:col,transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);rings.push({m,r,l,t:0})};

 /* 카메라: 화면 여백(HUD)을 뺀 자리 한가운데에 맞춥니다 */
 const cam={x:0,y:0,z:0,yaw:0,pitch:.9,w:11,h:11,dist:30,cx:0,cy:0},goal={x:0,y:0,z:0,yaw:0,pitch:.9,w:11,h:11},orbit={yaw:0,pitch:0};let W=1,H=1,safe=null,shake=0,speed=4;
 const go=(o,now)=>{Object.assign(goal,o);speed=o.speed||4;if(now){Object.assign(cam,goal);cam.dist=0}};
 function camStep(dt,t){
  if(innerWidth!==W||innerHeight!==H){W=innerWidth;H=innerHeight;R.setSize(W,H,false);camera.aspect=W/H}
  const s=safe?safe():{x:0,y:0,w:W,h:H},k=1-Math.exp(-dt*speed);for(const q of['x','y','z','yaw','pitch','w','h'])cam[q]=lerp(cam[q],goal[q],k);
  const ppu=Math.max(4,Math.min(s.w/cam.w,s.h/cam.h)),d=H/2/Math.tan(rad(16))/ppu;const first=!cam.dist;cam.dist=first?d:lerp(cam.dist,d,1-Math.exp(-dt*8));const sx=W/2-(s.x+s.w/2),sy=H/2-(s.y+s.h/2);cam.cx=first?sx:lerp(cam.cx,sx,1-Math.exp(-dt*8));cam.cy=first?sy:lerp(cam.cy,sy,1-Math.exp(-dt*8));
  const p=clamp(cam.pitch+orbit.pitch,.05,1.5705),y=cam.yaw+orbit.yaw,D=cam.dist;camera.position.set(cam.x+D*Math.cos(p)*Math.sin(y),cam.y+D*Math.sin(p),cam.z+D*Math.cos(p)*Math.cos(y));
  if(shake>0&&!calm){camera.position.x+=(Math.random()-.5)*shake*.7;camera.position.y+=(Math.random()-.5)*shake*.7}shake=Math.max(0,shake-dt*3);
  camera.lookAt(cam.x,cam.y,cam.z);camera.setViewOffset(W,H,cam.cx,cam.cy,W,H);camera.updateMatrixWorld();cam.p=p;cam.yw=y;
  sky.position.set(cam.x,0,cam.z)}
 const v3=new T.Vector3(),toScreen=(x,y,z)=>{v3.set(x,y,z).project(camera);return{x:(v3.x+1)/2*W,y:(1-v3.y)/2*H}};
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),toBoard=(X,Y)=>{ray.setFromCamera(new T.Vector2(X/W*2-1,1-Y/H*2),camera);return ray.ray.intersectPlane(plane,new T.Vector3())};

 /* 얼굴 창(실시간 3D 초상) */
 const face=[0,1].map(()=>{const s=new T.Scene();s.environment=scene.environment;const l=new T.DirectionalLight('#fff',2.4);l.position.set(-2,4,5);s.add(l,new T.HemisphereLight('#fff','#a06a50',1.1));const bg=new T.Mesh(new T.PlaneGeometry(14,14),new T.MeshBasicMaterial({toneMapped:false}));bg.position.z=-3;s.add(bg);const c=new T.PerspectiveCamera(28,1,.1,30);c.position.set(0,1.85,5.1);c.lookAt(0,1.62,0);return{s,c,bg,fig:null}});
 function setFace(i,look,boss){const f=face[i];if(f.fig){f.s.remove(f.fig.g);f.fig.dispose()}f.fig=makeFig(look,boss);f.fig.g.rotation.y=i?-.6:.6;f.s.add(f.fig.g);const old=f.bg.material.map;f.bg.material.map=canvasTex(256,256,c=>{const k=new T.Color(COL[look.c]);c.fillStyle='#'+k.clone().multiplyScalar(.42).getHexString();c.fillRect(0,0,256,256);c.fillStyle='#'+k.clone().multiplyScalar(.62).getHexString();for(let q=0;q<12;q++){c.beginPath();c.moveTo(128,140);c.arc(128,140,240,q*TAU/12,(q+.5)*TAU/12);c.fill()}});f.bg.material.needsUpdate=true;old&&old.dispose()}
 function render(faces){
  R.setScissorTest(false);R.setViewport(0,0,W,H);R.clear();R.render(scene,camera);
  if(faces){R.setScissorTest(true);faces.forEach((e,j)=>{const i=e.dataset.f?+e.dataset.f:j,f=face[i],r=e.getBoundingClientRect(),b={left:r.left+4.7,bottom:r.bottom-4.7,width:r.width-9.4,height:r.height-9.4};if(!f.fig||b.width<4)return;R.setViewport(b.left,H-b.bottom,b.width,b.height);R.setScissor(b.left,H-b.bottom,b.width,b.height);R.clear(true,true);f.c.aspect=b.width/b.height;f.c.updateProjectionMatrix();R.render(f.s,f.c)});R.setScissorTest(false)}}
 // 캐릭터 작은 그림 만들기
 function snap(look,e='idle',boss=false,S=180,ry=.22){const f=makeFig(look,boss),F=face[0],s=F.s,old=F.fig;if(old)s.remove(old.g);F.bg.visible=false;F.c.position.set(0,2.1,6.3);F.c.lookAt(0,1.62,0);f.g.rotation.y=ry;s.add(f.g);f.anim(1,e);f.head.children[0].material.map=f.head.children[0].material.emissiveMap=faceTex(look.a,e);F.c.aspect=1;F.c.updateProjectionMatrix();const pr=R.getPixelRatio(),w=S/pr;if(canvas.width<S||canvas.height<S)R.setSize(innerWidth,innerHeight,false);R.setScissorTest(true);R.setViewport(0,0,w,w);R.setScissor(0,0,w,w);R.clear();R.render(s,F.c);const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').drawImage(canvas,0,canvas.height-S,S,S,0,0,S,S);R.setScissorTest(false);F.c.position.set(0,1.85,5.1);F.c.lookAt(0,1.62,0);s.remove(f.g);f.dispose();F.bg.visible=true;if(old)s.add(old.g);return c.toDataURL('image/webp',.9)}
 function step(dt,t){
  const A=AR[arenaI];if(A){const p=dG.attributes.position;for(let i=0;i<dN;i++){let y=p.getY(i)+A.d[2]*dt*(.6+dR[i]);if(y<-2.2)y=13;if(y>14)y=-2;p.setY(i,y);if(A.p!=='pond')p.setX(i,p.getX(i)+Math.sin(t*.9+i)*dt*.6)}p.needsUpdate=true}
  beams.forEach((b,i)=>b.material.opacity=.13+.08*Math.sin(t*.6+i*1.7));
  for(let i=0;i<N;i++){const q=pt[i];if(!q)continue;q.l-=dt;if(q.l<=0){pt[i]=null;pm.setMatrixAt(i,mx.makeScale(0,0,0));continue}q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const s=q.s*Math.min(1,q.l/q.m*1.6);pm.setMatrixAt(i,mx.makeScale(s,s,s).setPosition(q.x,q.y,q.z))}pm.instanceMatrix.needsUpdate=true;
  for(let i=rings.length;i--;){const q=rings[i];q.t+=dt/q.l;if(q.t>=1){scene.remove(q.m);q.m.material.dispose();rings.splice(i,1);continue}const k=1-(1-q.t)**3;q.m.scale.setScalar(q.r*k+.01);q.m.material.opacity=1-q.t}}
 return{scene,camera,cam,go,orbit,camStep,render,step,setArena,AR,puff,wave,toScreen,toBoard,setFace,face,snap,slip,walls,board,shake:v=>shake=Math.max(shake,v),set safe(f){safe=f},R,canvas}
})();
