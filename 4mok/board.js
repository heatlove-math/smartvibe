// 4목 판과 알: 사탕 자판기 모양 판, 은테 구멍, 불 켜진 번호판
const ROWS=6;
const headMat=(id,e)=>memo('hm'+id+e,()=>rim(new T.MeshStandardMaterial({map:faceTex(id,e),emissive:'#fff',emissiveMap:faceTex(id,e),emissiveIntensity:.2,roughness:.6,envMapIntensity:.8}),.4));
const coinGeo=c=>memo('coin'+c,()=>{const l=tint(COL[c],.62),d=shade(COL[c],.62);return merge([P('y',COL[c],0,0,-.1,.47,.2,.47,Math.PI/2),P('y',d,0,0,.004,.35,.02,.35,Math.PI/2),[...Array(10)].map((_,i)=>P('k',l,.405*Math.cos(i*TAU/10),.405*Math.sin(i*TAU/10),-.005,.04,.05,.03,0,0,i*TAU/10-.65)),P('t',l,0,0,.0,.345,.345,.12)])});
// 얼굴이 박힌 알사탕
function makeBall(look){const g=new T.Group(),coin=new T.Mesh(coinGeo(look.c),matGloss),h=new T.Group();coin.castShadow=true;const f=new T.Mesh(headGeo(look.a),headMat(look.a,'idle')),e=new T.Mesh(memo('e'+look.a,()=>merge(headParts(look.a))),matC);h.add(f,e);h.scale.setScalar(.3);h.position.set(0,-.02,.1);g.add(coin,h);let cur='idle';
 return{g,h,look,face(x){if(x!==cur){cur=x;f.material=headMat(look.a,x)}}}}
// 이름판 그림: 수 또는 위아래로 쌓은 분수
function plateTex(l,st){return memo('pl'+JSON.stringify(l)+st,()=>canvasTex(256,256,c=>{const r=(x,y,w,h,q,f)=>{c.beginPath();c.roundRect(x,y,w,h,q);c.fillStyle=f;c.fill()};
 const ice=st==='ice',on=st==='on',ink=st==='ink';r(4,4,248,248,70,'#35154a');r(12,12,232,232,62,ice?'#7fd0f5':'#ffffff');r(24,24,208,208,50,on?'#ffe14f':ice?'#d8f3ff':ink?'#6b3820':'#d4fff3');c.fillStyle='#ffffff80';c.beginPath();c.ellipse(128,52,82,16,0,0,TAU);c.fill();
 c.fillStyle=ice?'#2a7fb0':'#35154a';c.textAlign='center';c.textBaseline='middle';
 if(st==='ink');else if(l.d){c.font='124px Jua,sans-serif';c.fillText(l.n,128,76);c.fillText(l.d,128,192);c.fillRect(56,125,144,11)}else{c.font='176px Jua,sans-serif';c.fillText(l.n,128,140)}
 if(ink){for(const[x,h]of[[50,70],[92,120],[134,84],[176,140],[212,60]]){c.fillStyle='#4c2413';c.beginPath();c.roundRect(x-20,18,40,h,20);c.fill()}c.fillStyle='#ffffff50';c.fillRect(44,30,8,26);c.fillStyle='#fff3dc';c.font='120px Jua,sans-serif';c.fillText('?',130,150)}}))}
const Board=(()=>{
 let g=null,N=7,plates=[],balls=[],glow,ring,bulbs,fx=[],line=null;
 const X=c=>c-(N-1)/2,Y0=r=>.62+r;
 function build(n,scene){clear();N=n;g=new T.Group();scene.add(g);const w=N+.34,h=ROWS+.34;
  const s=new T.Shape(),x0=-w/2,y0=-.05,q=.2;s.moveTo(x0+q,y0);s.lineTo(x0+w-q,y0);s.quadraticCurveTo(x0+w,y0,x0+w,y0+q);s.lineTo(x0+w,y0+h);s.lineTo(x0,y0+h);s.lineTo(x0,y0+q);s.quadraticCurveTo(x0,y0,x0+q,y0);
  const rg=[];for(let c=0;c<N;c++)for(let r=0;r<ROWS;r++){const p=new T.Path();p.absarc(X(c),Y0(r),.415,0,TAU,true);s.holes.push(p);rg.push(P(new T.TorusGeometry(.43,.04,8,28),'#ff9dc4',X(c),Y0(r),.4,1))}
  const front=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:18}),rim(new T.MeshPhysicalMaterial({color:'#fff6fa',emissive:'#ffdcec',emissiveIntensity:.14,roughness:.25,clearcoat:1,clearcoatRoughness:.1}),.3,'1.,.8,.95'));front.position.z=.28;front.castShadow=front.receiveShadow=true;g.add(front);
  g.add(new T.Mesh(merge(rg),matGold2));
  // 구멍 사이에 박힌 색색 알갱이
  const fl=[];for(let c=0;c<N-1;c++)for(let r=0;r<ROWS-1;r++)fl.push(P('s',['#ff5a7a','#ffd23e','#5fd0ff','#54d05a','#8f52d8'][(c*2+r*3)%5],X(c)+.5,Y0(r)+.5,.4,.075,.075,.045));if(fl.length)g.add(new T.Mesh(merge(fl,1),matGloss));
  const back=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({color:'#5a3a94',roughness:.7,emissive:'#4a2f8c',emissiveIntensity:.55}));back.position.set(0,y0+h/2,-.42);back.receiveShadow=true;g.add(back);
  const W2=w/2+.24,top=y0+h;
  const f=new T.Mesh(merge([
   P('b','#ffd3e6',0,y0+h/2,-.5,w,h,.12),P('b','#ff5f9e',0,top+.46,-.02,w+.1,.92,.94),P('b','#fff',0,top+.02,.02,w+.12,.08,.98),P('y','#fff',0,top+.92,.0,.09,w+.3,.6,0,0,Math.PI/2),P('b','#ff8fbc',0,top+.9,-.02,w+.3,.1,1.1),
   // 사탕 지팡이 기둥
   [...Array(18)].map((_,i)=>M('y',i%2?'#ffffff':'#ff3b5c',W2,.0+(i+.5)*(top+.05)/18,0,.24,(top+.05)/18+.005,.24)),M('t','#ffd23e',W2,.12,0,.26,.26,.8,Math.PI/2),
   M('y','#19b8a6',W2,top+.48,0,.4,.92,.4),M('y','#fff',W2,top+.95,0,.52,.1,.52),
   // 받침: 사탕이 나오는 곳과 동전 투입구
   P('b','#19b8a6',0,-.62,0,w+1.2,1.14,1.7),P('b','#fff',0,-.06,0,w+1.24,.09,1.76),P('b','#0e8f82',0,-1.62,0,w+1.6,.95,2.1),P('b','#fff',0,-1.17,0,w+1.64,.08,2.14),P('b','#35154a',0,-.62,.84,2.6,.62,.06),P('b','#ffd23e',0,-.27,.88,2.8,.1,.12),P('b','#ffd23e',0,-.97,.88,2.8,.1,.12),M('b','#ffd23e',1.38,-.62,.88,.1,.72,.12),[-.7,-.2,.35,.8].map((x,i)=>P('s',['#ff5a7a','#ffd23e','#5fd0ff','#54d05a'][i],x,-.76,.84,.17)),
   P('b','#c9d2e0',w/2-.35,-.62,.86,.8,.7,.06),P('b','#35154a',w/2-.35,-.5,.9,.07,.3,.04),P('y','#ffd23e',w/2-.35,-.82,.9,.1,.06,.1,Math.PI/2),P('s','#ff3b5c',-w/2+.35,-.6,.86,.26,.26,.12),P('t','#fff',-w/2+.35,-.6,.88,.28,.28,.4)
  ]),matGloss);f.castShadow=f.receiveShadow=true;g.add(f);
  // 머리판을 따라 켜지는 전구
  bulbs=new T.InstancedMesh(memo('bulb',()=>new T.SphereGeometry(.07,10,8)),new T.MeshBasicMaterial({toneMapped:false}),(N+1)*2);const bx=new T.Matrix4();for(let i=0;i<=N;i++)for(const k of[0,1])bulbs.setMatrixAt(i*2+k,bx.makeTranslation(X(i)-.5,top+(k?.85:.1),.49));g.add(bulbs);
  plates=[];for(let c=0;c<N;c++){const m=new T.Mesh(memo('plg',()=>new T.PlaneGeometry(.95,.88)),new T.MeshBasicMaterial({transparent:true,toneMapped:false}));m.position.set(X(c),top+.47,.47);g.add(m);plates.push(m)}
  glow=new T.Mesh(new T.PlaneGeometry(1,ROWS+.1),new T.MeshBasicMaterial({color:'#ffdf4a',transparent:true,opacity:.6,toneMapped:false}));glow.position.set(0,y0+h/2,-.4);glow.visible=false;g.add(glow);
  ring=new T.Mesh(new T.RingGeometry(.3,.38,32),new T.MeshBasicMaterial({color:'#fff',transparent:true,toneMapped:false,side:T.DoubleSide}));ring.visible=false;ring.position.z=-.36;g.add(ring);return g}
 const matGold2=new T.MeshStandardMaterial({vertexColors:true,roughness:.2,metalness:.15,emissive:'#ff5fa0',emissiveIntensity:.12});
 function clear(){if(!g)return;g.parent&&g.parent.remove(g);g.traverse(o=>{if(o.isMesh&&!Object.values(cache).includes(o.geometry))o.geometry.dispose()});g=null;balls=[];fx=[];line=null}
 const plate=(c,l,st='')=>{const m=plates[c].material,t=plateTex(l,st);if(m.map!==t){m.map=t;m.needsUpdate=true}};
 const mark=(c,r)=>{glow.visible=c>=0;ring.visible=c>=0&&r<ROWS;if(c>=0){glow.position.x=X(c);ring.position.set(X(c),Y0(Math.min(r,5)),-.36)}};
 // 알 떨어뜨리기
 const drop=(look,p,c,r,y=8.6)=>new Promise(res=>{const b=makeBall(look);Object.assign(b,{p,c,r,y,vy:-6,z:-.06,mood:'laugh',mt:.9,res,n:0});b.g.position.set(X(c),y,b.z);g.add(b.g);balls.push(b)});
 const loose=(b,vx,vy,vz)=>{b.free={vx,vy,vz,rx:rnd(9)-4,rz:rnd(9)-4,t:0};balls=balls.filter(q=>q!==b);fx.push(b)};
 function bounceOff(look,c){const b=makeBall(look);b.y=8.3;b.g.position.set(X(c),8.3,.2);b.face('hit');g.add(b.g);loose(b,(Math.random()-.5)*3,4.5,5.5)}
 // 맨 아래 알 빼기
 const popBottom=c=>new Promise(res=>{const col=balls.filter(b=>b.c===c),b=col.find(b=>b.r===0);if(!b){res();return}b.face('hit');loose(b,(Math.random()-.5)*4,3.5,7);col.filter(q=>q!==b).forEach(q=>{q.r--;q.vy=0;q.n=0;q.res=()=>{};q.mood='hit';q.mt=.8});setTimeout(res,750)});
 function setLine(cells){const a=cells[0],b=cells[3],x0=X(a[0]),y=Y0(a[1]),x1=X(b[0]),y1=Y0(b[1]),L=Math.hypot(x1-x0,y1-y);const m=new T.Mesh(new T.CapsuleGeometry(.47,L,8,20),new T.MeshBasicMaterial({color:'#ffe45c',transparent:true,opacity:.16,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}));m.position.set((x0+x1)/2,(y+y1)/2,.5);m.scale.z=.2;m.rotation.z=Math.atan2(y1-y,x1-x0)-Math.PI/2;g.add(m);line=m;
  balls.forEach(q=>{q.win=cells.some(k=>k[0]===q.c&&k[1]===q.r);q.mood=q.win?'win':'sad';q.mt=999})}
 const spill=()=>{balls.slice().forEach(b=>{if(!b.win)setTimeout(()=>g&&loose(b,(Math.random()-.5)*7,2+Math.random()*3,5+Math.random()*4),b.r*70+Math.random()*120)})};
 const bc=new T.Color();function step(dt,t){if(!g)return;
  if((t*6|0)!==step.k){step.k=t*6|0;for(let i=0;i<bulbs.count;i++)bulbs.setColorAt(i,bc.set((i+step.k)%3?'#fff2b0':line?'#ff3b5c':'#ff9a2e'));bulbs.instanceColor.needsUpdate=true}
  if(glow.visible){glow.material.opacity=.45+.2*Math.sin(t*6);ring.scale.setScalar(1+.12*Math.sin(t*7))}if(line)line.material.opacity=.15+.1*Math.sin(t*8);
  for(const b of balls){const ty=Y0(b.r);if(b.y>ty||b.vy>0){b.vy-=42*dt;b.y+=b.vy*dt;if(b.y<=ty){b.y=ty;b.n++;const v=-b.vy;if(v>3&&b.n<4){Sound.sfx.clack(clamp(v/16,.25,1));b.vy=v*.32;if(b.n===1){World.shake(.28);World.puff(g.position.x+X(b.c)*g.scale.x,g.position.y+ty*g.scale.x,g.position.z+.6,9,['#fff3c4','#ffcf3f'],{v:3,s:.07,g:6});const under=balls.filter(q=>q.c===b.c&&q.r<b.r);under.forEach(q=>{q.sq=1;if(q.mt<=0){q.mood='hit';q.mt=.4}})}}else{b.vy=0}if(b.res&&b.n>=1){const r=b.res;b.res=null;setTimeout(r,170)}}}
   b.mt-=dt;b.sq=Math.max(0,(b.sq||0)-dt*5);b.face(b.mt>0?b.mood:(t+b.c*1.7+b.r*.9)%4.1<.12?'blink':'idle');
   const settled=b.y===ty;b.z=lerp(b.z,b.win?.3+.12*Math.sin(t*9+b.c):settled?.06:-.06,Math.min(1,dt*12));b.g.position.set(X(b.c),b.y,b.z);b.h.rotation.z=b.win?Math.sin(t*9+b.r)*.22:Math.sin(t*1.7+b.c+b.r)*.05;b.h.rotation.x=0;b.g.scale.set(1+b.sq*.05,1-b.sq*.1,1)}
  for(let i=fx.length;i--;){const b=fx[i],f=b.free,p=b.g.position;f.t+=dt;f.vy-=22*dt;p.x+=f.vx*dt;p.y+=f.vy*dt;p.z+=f.vz*dt;b.g.rotation.x+=f.rx*dt;b.g.rotation.z+=f.rz*dt;if(p.y<-1.7&&f.vy<0&&f.t<2.2){f.vy*=-.45;f.vx*=.7;f.vz*=.6;Sound.sfx.clack(.25)}if(f.t>2.4){g.remove(b.g);fx.splice(i,1)}}}
 return{build,clear,plate,mark,drop,bounceOff,popBottom,setLine,spill,step,X,Y0,get g(){return g},get N(){return N},get balls(){return balls}}
})();
