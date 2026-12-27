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

 /* 사탕 공장 일곱 곳 */
 const AR=[
  {n:'젤리 배합실',s:['#1f8f86','#8fe3c8'],w:['#b9f2dc','#8fe0c8'],g:'#d9fff0',g2:'#a6e8d2',h:'#eafff6',l:'#fff6df',p:'jelly',d:['#eaffd0',.12,.5]},
  {n:'도넛 오븐실',s:['#c9562c','#ffc98a'],w:['#ffe3b8','#ffd09a'],g:'#fff0d6',g2:'#ffc48a',h:'#fff3df',l:'#ffe3b8',p:'oven',d:['#fff',.1,-.4]},
  {n:'초콜릿 폭포',s:['#4a2030','#c98a6a'],w:['#e8c3a4','#d8a884'],g:'#f3d9bf',g2:'#a86a48',h:'#ffe9d6',l:'#ffe0bd',p:'choco',d:['#ffd9a8',.09,-.3]},
  {n:'솜사탕 방',s:['#8f7be8','#ffd3ec'],w:['#ffe0f1','#d9e8ff'],g:'#fff0f8',g2:'#ffc9e4',h:'#ffeefa',l:'#fff3e6',p:'cotton',d:['#fff',.2,-.3]},
  {n:'냉동 창고',s:['#2b62b8','#cfeeff'],w:['#d8f1ff','#b4dcf8'],g:'#eefaff',g2:'#b8e2fb',h:'#e8f7ff',l:'#ffffff',p:'ice',d:['#ffffff',.12,-1.2]},
  {n:'뽑기 대왕의 방',s:['#2a0f4f','#8a3fb0'],w:['#6d3aa8','#582d92'],g:'#9b6fe0',g2:'#5a2f9c',h:'#d9c2ff',l:'#ffe0f4',p:'crown',d:['#ffd23e',.12,.5]},
  {n:'공장 로비',s:['#221650','#6a4bc0'],w:['#4d3a9c','#40308a'],g:'#ffd3e6',g2:'#8f6fe0',h:'#e6dcff',l:'#ffe9f4',p:'hall',d:['#ffd9f0',.1,-.3]}];
 const board=new T.Group();board.visible=false;scene.add(board);let belt=null,gears=[];
 let arena=null,arenaI=-1;const sky=new T.Mesh(new T.SphereGeometry(120,24,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false,toneMapped:false}));scene.add(sky);
 const dN=phone?70:120,dG=new T.BufferGeometry(),dP=new Float32Array(dN*3),dR=[...Array(dN)].map(()=>Math.random());for(let i=0;i<dN;i++){dP[i*3]=(Math.random()-.5)*34;dP[i*3+1]=Math.random()*16-2;dP[i*3+2]=(Math.random()-.5)*34}dG.setAttribute('position',new T.BufferAttribute(dP,3));
 const dust=new T.Points(dG,new T.PointsMaterial({map:canvasTex(32,32,c=>el(c,16,16,14,14,'#fff')),transparent:true,depthWrite:false,alphaTest:.3}));dust.frustumCulled=false;scene.add(dust);
 function setArena(i){
  if(i===arenaI)return;arenaI=i;const A=AR[i];if(arena){scene.remove(arena);arena.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}
  arena=new T.Group();scene.add(arena);belt=null;gears=[];const old=sky.material.map;sky.material.map=canvasTex(8,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(.25,A.s[0]);g.addColorStop(.52,A.s[1]);g.addColorStop(1,A.g);c.fillStyle=g;c.fillRect(0,0,8,256)});sky.material.needsUpdate=true;old&&old.dispose();
  scene.fog=new T.Fog(A.s[1],40,120);hemi.color.set(A.h);hemi.groundColor.set(A.g);sun.color.set(A.l);sun.intensity=A.p==='crown'||A.p==='hall'?2.1:A.p==='ice'||A.p==='cotton'?1.9:2.3;
  dust.material.color.set(A.d[0]);dust.material.size=A.d[1];
  let sd=i*97+11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,ps=[],gl=[],CD=['#ff3b5c','#ffd23e','#5fd0ff','#54d05a','#8f52d8','#ff8a2e'];
  // 반들반들한 바둑무늬 타일 바닥
  const ft=canvasTex(256,256,c=>{c.fillStyle=A.g;c.fillRect(0,0,256,256);c.fillStyle=A.g2;c.fillRect(0,0,128,128);c.fillRect(128,128,128,128);c.strokeStyle='#ffffff66';c.lineWidth=3;c.strokeRect(0,0,128,128);c.strokeRect(128,128,128,128)});ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(26,26);
  const ground=new T.Mesh(new T.CircleGeometry(48,48),new T.MeshStandardMaterial({map:ft,roughness:.28,metalness:.05}));ground.rotation.x=-Math.PI/2;ground.position.y=-2.2;ground.receiveShadow=true;arena.add(ground);
  // 둥근 창이 난 벽
  const wt=canvasTex(512,1024,c=>{for(let k=0;k<4;k++){c.fillStyle=A.w[k%2];c.fillRect(k*128,0,128,1024)}c.fillStyle=A.g2;c.fillRect(0,800,512,224);c.fillStyle='#ffffff';c.fillRect(0,786,512,18);c.fillStyle='#ffffff40';for(let k=0;k<8;k++){c.beginPath();c.arc(k*64+32,800,32,0,Math.PI);c.fill()}
   el(c,256,360,128,128,'#fff');el(c,256,360,108,108,A.p==='ice'?'#7fc4ff':'#1b1246');for(let k=0;k<26;k++)el(c,256+Math.sin(k*7)*84,360+Math.cos(k*11)*84,2.5+k%3,2.5+k%3,'#fff6c8');if(k0(r)){c.fillStyle='#ffe9a0';c.beginPath();c.arc(290,330,30,0,TAU);c.fill();el(c,276,322,27,27,'#1b1246')}c.fillStyle='#fff';c.fillRect(249,240,14,240);c.fillRect(136,353,240,14);
   for(let k=0;k<4;k++)for(let y=560;y<760;y+=90)el(c,k*128+64,y,9,9,'#ffffff90')});wt.wrapS=T.RepeatWrapping;wt.repeat.set(9,1);
  const wall=new T.Mesh(new T.CylinderGeometry(33,33,34,72,1,true),new T.MeshStandardMaterial({map:wt,side:T.BackSide,roughness:.85,emissive:'#ffffff',emissiveMap:wt,emissiveIntensity:A.p==='crown'||A.p==='hall'?.42:.3}));wall.position.y=14.6;arena.add(wall);
  // 벽을 따라 도는 배관과 마디
  for(const[y,c2,q]of[[9.5,'#ff9dbb',.42],[11,'#ffe08a',.3],[15.5,'#8fd8ff',.5]]){ps.push(P(new T.TorusGeometry(30.5,q,8,48,Math.PI),c2,0,y,0,1,1,1,-Math.PI/2));for(let k=0;k<22;k++){const a=k/22*TAU;if(Math.cos(a)>.05)continue;ps.push(P('y','#fff',30.5*Math.sin(a),y,30.5*Math.cos(a),q*1.4,.5,q*1.4,Math.PI/2,0,-a+Math.PI/2))}}
  const ring=(n,a,b,f)=>{for(let k=0;k<n;k++){const q=k/n*TAU+r()*.2,d=a+r()*(b-a),x=d*Math.sin(q),z=d*Math.cos(q),s=.85+r()*.4;if((z>4&&Math.abs(x)<z*.95)||(z>-11&&z<-4))continue;f(x,z,s,q)}};
  const jar=(x,z,s,y=-2.2)=>{ps.push(P('y','#e8364a',x,y+.5*s,z,.95*s,1*s,.95*s),P('y',Y,x,y+1.05*s,z,1.05*s,.14*s,1.05*s),P('y',Y,x,y+3.15*s,z,.6*s,.2*s,.6*s),P('s','#e8364a',x,y+3.35*s,z,.24*s));for(let j=0;j<40;j++){const yy=((j*.618)%1)*1.5,h=Math.sqrt(Math.max(.03,1-(yy-.85)**2));ps.push(P('s',CD[j%6],x+h*.86*s*Math.sin(j*j*.7),y+(1.25+yy)*s,z+h*.86*s*Math.cos(j*j*.7),.23*s))}gl.push(P('s','#ffffff',x,y+2.1*s,z,1.12*s))};
  const lolly=(x,z,s,c2)=>{ps.push(P('y','#fff',x,-2.2+2*s,z,.12*s,4*s,.12*s));const m=[P('y',c2,x,-2.2+4.7*s,z,1.15*s,.36*s,1.15*s,Math.PI/2)];for(let j=0;j<4;j++)m.push(P('t','#fff',x,-2.2+4.7*s,z+.16*s,(.95-j*.25)*s,(.95-j*.25)*s,.5*s));ps.push(m)};
  const cane=(x,z,s,k)=>{for(let j=0;j<9;j++)ps.push(P('y',j%2?'#fff':'#ff3b5c',x,-2.2+(j+.5)*.62*s,z,.3*s,.62*s,.3*s));for(let j=0;j<7;j++){const a=j/6*Math.PI*1.05;ps.push(P('s',j%2?'#ff3b5c':'#fff',x+k*(1-Math.cos(a))*.75*s,-2.2+5.6*s+Math.sin(a)*.9*s,z,.32*s))}};
  if(A.p==='jelly'){ring(16,13,24,(x,z,s,q)=>{const c2=['#54d05a','#ff5a7a','#ffb02e','#8f52d8'][rnd4(r)],h=5.5*s;ps.push(P('y','#dfe6ee',x,-1.9,z,1.65*s,.6,1.65*s),P('y','#dfe6ee',x,-1.6+h,z,1.65*s,.4,1.65*s),P('s','#dfe6ee',x,-1.4+h,z,1.55*s,.7*s,1.55*s),P('y',c2,x,-1.7+h*.33,z,1.38*s,h*.66,1.38*s));for(let j=0;j<6;j++)ps.push(P('s','#ffffff',x+Math.sin(j*2)*1.42*s,-1.2+j*.55,z+Math.cos(j*2)*1.42*s,.12+.05*(j%3)));gl.push(P('y',c2,x,-1.7+h/2,z,1.52*s,h,1.52*s))});ring(14,10.5,13,(x,z,s)=>ps.push(P('s',['#54d05a','#ff5a7a','#ffb02e'][k3(r)],x,-1.9,z,.75*s,.6*s,.75*s)))}
  if(A.p==='oven'){ring(12,14,22,(x,z,s,q)=>{ps.push(P('b','#ff7d5a',x,.2,z,3.4*s,4.8,2.6*s,0,q),P('b','#fff',x,2.75,z,3.7*s,.3,2.9*s,0,q),P('y','#dfe6ee',x,4.6,z,.4,3.6,.4),P('b','#5a1e10',x-Math.sin(q)*1.33*s,.1,z-Math.cos(q)*1.33*s,2.4*s,2,.1,0,q),P('b','#ffd257',x-Math.sin(q)*1.39*s,.1,z-Math.cos(q)*1.39*s,2.1*s,1.7,.1,0,q))});ring(18,10.5,14,(x,z,s)=>{for(let j=0;j<3+rnd4(r);j++)ps.push(P('t','#dc9a4b',x,-1.95+j*.42,z,.62,.62,2.4,Math.PI/2),P('t',['#ff7db4','#7a4327','#fff','#5fd0ff'][rnd4(r)],x,-1.85+j*.42,z,.62,.62,2,Math.PI/2))})}
  if(A.p==='choco'){ring(13,15,24,(x,z,s,q)=>{for(let j=0;j<4;j++){const h=9-j*.9;ps.push(P('k',j%2?'#7a4327':'#8d5232',x+Math.cos(q)*(j-1.5)*.8,-2.2+h/2,z-Math.sin(q)*(j-1.5)*.8,.5,h/2.6,.42,0,q))}ps.push(P('b','#dfe6ee',x,7.2,z,4,.7,2,0,q),P('y','#6b3820',x,-2.05,z,3,.24,3),P('y','#a86a48',x,-1.98,z,2.3,.16,2.3))});ring(16,10.5,14,(x,z,s,q)=>r()<.5?ps.push(P('s','#ff3b5c',x,-1.6,z,.55*s,.7*s,.55*s),P('c','#54d05a',x,-1.0,z,.5*s,.26*s,.5*s)):[0,1,2].map(j=>[0,1].map(k=>ps.push(P('b','#6b3820',x+k*.72,-1.9+j*.34,z,.66,.3,.66,0,q)))))}
  if(A.p==='cotton'){ring(18,13,25,(x,z,s)=>{ps.push(P('y','#fff',x,-1,z,.16,2.6,.16));for(let j=0;j<8;j++)ps.push(P('s',['#ffb7dc','#a9dcff','#ffe3f2','#d3c2ff'][j%4],x+Math.sin(j*.9)*1.0*s,1.6*s+Math.cos(j*1.3)*.9*s,z+Math.cos(j*.9)*1.0*s,1.15*s))});ring(14,10.5,13,(x,z,s)=>r()<.5?lolly(x,z,.5*s,CD[rnd4(r)]):ps.push(P('s','#ffd3ec',x,-1.9,z,.9*s,.5*s,.7*s),P('s','#a9dcff',x+.7*s,-2,z,.6*s,.4*s,.6*s)))}
  if(A.p==='ice'){ring(16,13,24,(x,z,s,q)=>{if(r()<.5){for(let j=0;j<3;j++)ps.push(P('b',j%2?'#a8dcff':'#d6f2ff',x,-1.2+j*2,z,2.4*s,1.8,2.2*s,0,q+j*.3))}else{const c2=['#ff7db4','#ffd23e','#54d05a','#ff8a2e'][rnd4(r)];ps.push(P('b','#e2b070',x,-1.6,z,.5,1.4,.2,0,q),P('b',c2,x,1,z,2*s,4,.7,0,q),P('y',c2,x,3,z,1*s,.7,1*s,Math.PI/2,0,-q),P('b','#ffffff',x,2.4,z,2.06*s,1,.76,0,q))}});ring(18,10.5,14,(x,z,s)=>[-.35,0,.3].map((k,i)=>ps.push(P('c',i%2?'#bfeaff':'#ffffff',x+k,-1.6,z+k*.5,.3*s,(1.1+i*.4)*s,.3*s))));for(let k=0;k<40;k++){const a=k/40*TAU;ps.push(P('c','#e6f8ff',29*Math.sin(a),17,29*Math.cos(a),.6,3+r()*3,.6,Math.PI))}}
  if(A.p==='crown'||A.p==='hall'){ring(12,13,20,(x,z,s,q)=>k3(r)?jar(x,z,1.25*s):cane(x,z,1.1*s,x>0?-1:1));ring(12,10.5,13,(x,z,s)=>lolly(x,z,.62*s,CD[rnd4(r)]));for(let k=0;k<14;k++){const a=k/14*TAU;if(Math.cos(a)>.05)continue;ps.push(P('s',CD[k%6],25*Math.sin(a),13.5+Math.sin(k*3),25*Math.cos(a),1.1),P('y','#fff',25*Math.sin(a),17,25*Math.cos(a),.05,6,.05))}}
  // 뒤편 컨베이어 벨트
  ps.push(P('b','#5a4a78',0,-.75,-7.5,56,.3,2),P('b','#ffd23e',0,-.62,-6.45,56,.3,.14),P('b','#ffd23e',0,-.62,-8.55,56,.3,.14));for(let x=-27;x<28;x+=4.5)ps.push(P('b','#dfe6ee',x,-1.5,-7.5,.4,1.5,1.6));for(let x=-27;x<28;x+=.9)ps.push(P('y','#8d7cb8',x,-.63,-7.5,.16,1.9,.16,Math.PI/2));
  const bg=memo('candy',()=>merge([P('s','#ffffff',0,0,0,.42),M('c','#ffffff',.62,0,0,.3,.42,.3,0,0,Math.PI/2),P('t','#ffffff',0,0,0,.42,.42,.6,0,Math.PI/2)],1)).clone(),bm=new T.InstancedMesh(bg,new T.MeshStandardMaterial({roughness:.3,vertexColors:true}),18),cq=new T.Color();for(let k=0;k<18;k++)bm.setColorAt(k,cq.set(CD[k%6]));bm.frustumCulled=false;arena.add(bm);belt=bm;
  // 벽에서 도는 톱니바퀴
  for(const[x,y,s,c2,v]of[[-15,6.5,3,'#ffd23e',.5],[-10.6,9.6,2,'#ff9dbb',-.75],[15.5,7,3.2,'#7fd8ff',-.45],[11,10.4,2,'#ffd23e',.72]]){const g=[P('y',c2,0,0,0,1,.3,1,Math.PI/2),P('y','#ffffff',0,0,.06,.62,.3,.62,Math.PI/2),P('y',c2,0,0,.12,.3,.3,.3,Math.PI/2)];for(let k=0;k<10;k++)g.push(P('b',c2,1.08*Math.cos(k*.628),1.08*Math.sin(k*.628),0,.3,.3,.3,0,0,k*.628));const m=new T.Mesh(merge(g),matV);m.scale.setScalar(s);m.position.set(x,y,-22);m.userData.v=v;arena.add(m);gears.push(m)}
  // 비스듬한 조명
  const bt=memo('beam',()=>canvasTex(64,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,128);c.globalCompositeOperation='destination-in';const h=c.createLinearGradient(0,0,64,0);h.addColorStop(0,'#fff0');h.addColorStop(.5,'#fff');h.addColorStop(1,'#fff0');c.fillStyle=h;c.fillRect(0,0,64,128)}));
  beams=[];for(let j=0;j<2;j++){const m=new T.Mesh(new T.PlaneGeometry(6,24),new T.MeshBasicMaterial({map:bt,color:A.l,transparent:true,opacity:.12,depthWrite:false,blending:T.AdditiveBlending,fog:false,side:T.DoubleSide}));m.position.set(j?8:-8,8,-10);m.rotation.z=j?.45:-.45;arena.add(m);beams.push(m)}
  if(gl.length)arena.add(new T.Mesh(merge(gl,1),new T.MeshPhysicalMaterial({vertexColors:true,transparent:true,opacity:.26,roughness:.05,clearcoat:1,depthWrite:false})));
  const m=new T.Mesh(merge(ps,1),matV);m.receiveShadow=true;arena.add(m)}
 const k0=r=>r()<.6;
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
 const face=[0,1].map(()=>{const s=new T.Scene();s.environment=scene.environment;const l=new T.DirectionalLight('#fff',2.4);l.position.set(-2,4,5);s.add(l,new T.HemisphereLight('#fff','#a06a50',1.1));const bg=new T.Mesh(new T.PlaneGeometry(56,14),new T.MeshBasicMaterial({toneMapped:false}));bg.position.z=-3;s.add(bg);const c=new T.PerspectiveCamera(28,1,.1,30);c.position.set(0,1.85,5.1);c.lookAt(0,1.62,0);return{s,c,bg,fig:null}});
 function setFace(i,look,boss){const f=face[i];if(f.fig){f.s.remove(f.fig.g);f.fig.dispose()}f.fig=makeFig(look,boss);f.fig.g.rotation.y=i?-.6:.6;f.s.add(f.fig.g);const old=f.bg.material.map;f.bg.material.map=canvasTex(256,256,c=>{const k=new T.Color(COL[look.c]);c.fillStyle='#'+k.clone().lerp(new T.Color('#fff'),.45).getHexString();c.fillRect(0,0,256,256);c.fillStyle='#'+k.clone().lerp(new T.Color('#fff'),.7).getHexString();for(let y=0;y<7;y++)for(let x=0;x<7;x++)el(c,x*42+(y%2)*21,y*40+10,11,11,c.fillStyle)});f.bg.material.map.wrapS=T.RepeatWrapping;f.bg.material.map.repeat.set(4,1);f.bg.material.map.offset.x=.5;f.bg.material.needsUpdate=true;old&&old.dispose()}
 function render(faces){
  R.setScissorTest(false);R.setViewport(0,0,W,H);R.clear();R.render(scene,camera);
  if(faces){R.setScissorTest(true);faces.forEach((e,j)=>{const i=e.dataset.f?+e.dataset.f:j,f=face[i],r=e.getBoundingClientRect(),b={left:r.left+4.7,bottom:r.bottom-4.7,width:r.width-9.4,height:r.height-9.4};if(!f.fig||b.width<4)return;R.setViewport(b.left,H-b.bottom,b.width,b.height);R.setScissor(b.left,H-b.bottom,b.width,b.height);R.clear(true,true);f.c.aspect=b.width/b.height;f.c.updateProjectionMatrix();R.render(f.s,f.c)});R.setScissorTest(false)}}
 // 캐릭터 작은 그림 만들기
 function snap(look,e='idle',boss=false,S=180,ry=.22){const f=makeFig(look,boss),F=face[0],s=F.s,old=F.fig;if(old)s.remove(old.g);F.bg.visible=false;F.c.position.set(0,2.1,6.3);F.c.lookAt(0,1.62,0);f.g.rotation.y=ry;s.add(f.g);f.anim(1,e);f.face(e);F.c.aspect=1;F.c.updateProjectionMatrix();const pr=R.getPixelRatio(),w=S/pr;if(canvas.width<S||canvas.height<S)R.setSize(innerWidth,innerHeight,false);R.setScissorTest(true);R.setViewport(0,0,w,w);R.setScissor(0,0,w,w);R.clear();R.render(s,F.c);const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').drawImage(canvas,0,canvas.height-S,S,S,0,0,S,S);R.setScissorTest(false);F.c.position.set(0,1.85,5.1);F.c.lookAt(0,1.62,0);s.remove(f.g);f.dispose();F.bg.visible=true;if(old)s.add(old.g);return c.toDataURL('image/webp',.9)}
 function step(dt,t){
  const A=AR[arenaI];if(A){const p=dG.attributes.position;for(let i=0;i<dN;i++){let y=p.getY(i)+A.d[2]*dt*(.6+dR[i]);if(y<-2.2)y=13;if(y>14)y=-2;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(t*.9+i)*dt*.6)}p.needsUpdate=true}
  gears.forEach(g=>g.rotation.z+=g.userData.v*dt);if(belt){for(let i=0;i<18;i++){const x=((i*3.1+t*1.6)%55.8)-27.9;belt.setMatrixAt(i,mx.makeRotationY(i*.8).setPosition(x,-.14+Math.abs(Math.sin(t*5+i))*.05,-7.5))}belt.instanceMatrix.needsUpdate=true}
  beams.forEach((b,i)=>b.material.opacity=.1+.04*Math.sin(t*.6+i*1.7));
  for(let i=0;i<N;i++){const q=pt[i];if(!q)continue;q.l-=dt;if(q.l<=0){pt[i]=null;pm.setMatrixAt(i,mx.makeScale(0,0,0));continue}q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const s=q.s*Math.min(1,q.l/q.m*1.6);pm.setMatrixAt(i,mx.makeScale(s,s,s).setPosition(q.x,q.y,q.z))}pm.instanceMatrix.needsUpdate=true;
  for(let i=rings.length;i--;){const q=rings[i];q.t+=dt/q.l;if(q.t>=1){scene.remove(q.m);q.m.material.dispose();rings.splice(i,1);continue}const k=1-(1-q.t)**3;q.m.scale.setScalar(q.r*k+.01);q.m.material.opacity=1-q.t}}
 return{scene,camera,cam,go,orbit,camStep,render,step,setArena,AR,puff,wave,toScreen,toBoard,setFace,face,snap,board,shake:v=>shake=Math.max(shake,v),set safe(f){safe=f},R,canvas}
})();
