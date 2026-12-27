/* 12지신 캐릭터 — 부드러운 덩어리를 합쳐 찰흙처럼 빚은 뒤(SDF) 표면을 뽑아낸다 */
(()=>{
const T=THREE,PI=Math.PI,{abs,min,max,sqrt,hypot,sin,cos,round}=Math;
const hex=c=>{const n=new T.Color(c).convertSRGBToLinear();return[n.r,n.g,n.b]};
/* ── 덩어리 재료 ── E 타원, C 끝 굵기가 다른 캡슐, O 고리 */
const rotM=(a)=>{const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(a[0],a[1],a[2])).invert().elements;return[m[0],m[4],m[8],m[1],m[5],m[9],m[2],m[6],m[10]]};
const E=(x,y,z,rx,ry,rz,col,k=.12,rot)=>({t:0,x,y,z,rx,ry,rz,col:hex(col),k,m:rot&&rotM(rot),R:max(rx,ry,rz)});
const C=(x,y,z,X,Y,Z,a,b,col,k=.1)=>({t:1,x,y,z,dx:X-x,dy:Y-y,dz:Z-z,a,b,col:hex(col),k,X,Y,Z});
const O=(x,y,z,R,r,col,k=.05,rot,sy=1)=>({t:2,x,y,z,R:R+r,Q:R,r,sy,col:hex(col),k,m:rot&&rotM(rot)});
const cut=p=>(p.sub=1,p);
const both=f=>[...f(1),...f(-1)];
function dist(p,x,y,z){x-=p.x;y-=p.y;z-=p.z;
  if(p.m){const m=p.m,a=m[0]*x+m[1]*y+m[2]*z,b=m[3]*x+m[4]*y+m[5]*z;z=m[6]*x+m[7]*y+m[8]*z;x=a;y=b}
  if(p.t==0){const a=x/p.rx,b=y/p.ry,c=z/p.rz,k0=sqrt(a*a+b*b+c*c),k1=hypot(a/p.rx,b/p.ry,c/p.rz);return k1<1e-6?-min(p.rx,p.ry,p.rz):k0*(k0-1)/k1}
  if(p.t==1){const L=p.dx*p.dx+p.dy*p.dy+p.dz*p.dz,h=max(0,min(1,(x*p.dx+y*p.dy+z*p.dz)/L));x-=p.dx*h;y-=p.dy*h;z-=p.dz*h;return sqrt(x*x+y*y+z*z)-(p.a+(p.b-p.a)*h)}
  const q=sqrt(x*x+z*z)-p.Q;return sqrt(q*q+y*y/(p.sy*p.sy))-p.r}
function field(ps,x,y,z,col){let d=9;for(let i=0;i<ps.length;i++){const p=ps[i],e=dist(p,x,y,z),k=p.k;
    if(p.sub){const h=max(0,min(1,.5-.5*(d+e)/k));d=d+(-e-d)*h+k*h*(1-h);if(col&&h>.5){col[0]=p.col[0];col[1]=p.col[1];col[2]=p.col[2]}continue}
    const h=max(0,min(1,.5+.5*(d-e)/k));if(h<=0)continue;
    if(col){const w=max(0,min(1,.5+.5*(d-e)/(k*.22+.012)));for(let j=0;j<3;j++)col[j]+=(p.col[j]-col[j])*w}
    d=d+(e-d)*h-k*h*(1-h)}
  return d}
function sculpt(ps,res=84,paint){
  const lo=[9,9,9],hi=[-9,-9,-9];for(const p of ps){if(p.sub)continue;const b=p.t==1?[[p.x,p.y,p.z,p.a],[p.X,p.Y,p.Z,p.b]]:[[p.x,p.y,p.z,p.R]];for(const q of b)for(let i=0;i<3;i++){lo[i]=min(lo[i],q[i]-q[3]);hi[i]=max(hi[i],q[i]+q[3])}}
  const h=max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/res;for(let i=0;i<3;i++)lo[i]-=h*2.5;
  const S=4,n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h/S+1)*S+1),[nx,ny,nz]=n,g=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);g.fill(1);
  for(let k=0;k<nz-1;k+=S)for(let j=0;j<ny-1;j+=S)for(let i=0;i<nx-1;i+=S){const d=field(ps,lo[0]+(i+S/2)*h,lo[1]+(j+S/2)*h,lo[2]+(k+S/2)*h),far=abs(d)>S*h*1.7;
    for(let c=0;c<=S;c++)for(let b=0;b<=S;b++)for(let a=0;a<=S;a++){const q=I(i+a,j+b,k+c);if(far){if(d<0&&g[q]==1)g[q]=d}else g[q]=field(ps,lo[0]+(i+a)*h,lo[1]+(j+b)*h,lo[2]+(k+c)*h)}}
  const id=new Int32Array(g.length).fill(-1),P=[],N=[],K=[],X=[];
  const ed=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[];let s=0;for(let c=0;c<8;c++){v[c]=g[I(i+(c&1),j+(c>>1&1),k+(c>>2))];if(v[c]<0)s++}
    if(!s||s==8)continue;let x=0,y=0,z=0,m=0;for(const[a,b]of ed)if(v[a]<0!=v[b]<0){const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;m++}
    let px=lo[0]+(i+x/m)*h,py=lo[1]+(j+y/m)*h,pz=lo[2]+(k+z/m)*h,gx,gy,gz;const e=h*.35;
    for(let r=0;r<2;r++){const d=field(ps,px,py,pz);gx=field(ps,px+e,py,pz)-field(ps,px-e,py,pz);gy=field(ps,px,py+e,pz)-field(ps,px,py-e,pz);gz=field(ps,px,py,pz+e)-field(ps,px,py,pz-e);const l=hypot(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;if(!r){const w=max(-h*.6,min(h*.6,d));px-=gx*w;py-=gy*w;pz-=gz*w}}
    const col=[0,0,0];field(ps,px,py,pz,col);if(paint)paint(px,py,pz,col);
    id[I(i,j,k)]=P.length/3;P.push(px,py,pz);N.push(gx,gy,gz);K.push(...col)}
  const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?X.push(a,b,c,a,c,d):X.push(a,c,b,a,d,c)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=g[I(i,j,k)]<0;
    if(s!=g[I(i+1,j,k)]<0)quad(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],s);
    if(s!=g[I(i,j+1,k)]<0)quad(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],s);
    if(s!=g[I(i,j,k+1)]<0)quad(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],s)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('color',new T.Float32BufferAttribute(K,3));G.setIndex(X);return G}

/* ── 재질: 비닐 피규어 느낌 + 가장자리 빛 ── */
function rim(m,c='#bfe6ff',p=.38){const k=hex(c);m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=vec3(${k.map(v=>v.toFixed(3))})*fr*${p.toFixed(2)}*(.45+.55*normal.y);}`)};return m}
const skin=rim(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.5,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.55}));
const gloss=c=>new T.MeshPhysicalMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.18,clearcoat:1,clearcoatRoughness:.08});

/* ── 열두 친구 ── f 털색, l 밝은색, o 옷, p 바지, a 포인트, b 신발, e 눈동자 */
const LIST=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const D={
쥐:{f:'#8fa3bf',l:'#f3f0ec',in:'#ffb5c2',o:'#ffc23d',p:'#3b4f86',a:'#e8483f',b:'#7a4a2b',e:'#3b2a5c',nose:'#ff7d95',
  head:c=>[E(0,-.27,.72,.36,.27,.36,c.l,.25),...both(s=>[E(s*.86,.72,-.1,.56,.56,.16,c.f,.1,[0,-s*.25,0]),E(s*.88,.72,.02,.4,.4,.11,c.in,.02,[0,-s*.25,0])]),C(0,.8,.2,.12,1.12,.12,.12,.03,c.f,.12),C(-.05,.8,.2,-.16,1.02,.1,.1,.03,c.f,.1)],nosep:[0,-.13,1.06,.1],tail:c=>chain([[0,0,0],[0,-.1,-.4],[.2,0,-.8],[.45,.35,-.95],[.5,.75,-.8]],.075,.04,c.in)},
소:{f:'#fffaf2',l:'#f7c3ad',in:'#f4a79b',o:'#c8452f',p:'#4a3a63',a:'#ffc233',b:'#5b3a26',e:'#3d2317',
  head:c=>[E(0,-.4,.6,.6,.34,.42,c.l,.2),...both(s=>[C(s*.5,.68,0,s*.86,.86,.04,.17,.14,'#f3dfb8',.06),C(s*.86,.86,.04,s*.93,1.22,.1,.14,.035,'#d8b878',.06),E(s*1.12,.3,-.08,.36,.19,.12,s>0?'#5b4238':c.f,.1,[0,-s*.3,-s*.25]),E(s*1.13,.29,.01,.25,.11,.07,c.in,.02,[0,-s*.3,-s*.25]),cut(E(s*.2,-.33,1.02,.075,.055,.07,'#a45b52',.03))]),E(0,.86,.12,.3,.22,.28,'#5b4238',.12),E(-.1,.8,.42,.16,.18,.14,'#5b4238',.1)],
  paint:(x,y,z,k,c)=>{mixc(k,'#5b4238',sm(.5-hypot(x-.6,(y-.16)*.95,(z-.55)*.8))*sm(y+.3));mixc(k,'#5b4238',sm(.5-hypot(x+.6,y-.25,z+.6)))},mouth:-.5,tail:c=>[...chain([[0,0,0],[0,-.2,-.35],[.1,-.55,-.5]],.07,.05,c.f),E(.12,-.75,-.52,.13,.2,.13,'#5b4238',.08)]},
호랑이:{f:'#ff9d2f',l:'#fff6e8',in:'#ffd9b8',o:'#2468c9',p:'#28304f',a:'#ffd23f',b:'#e2e8f2',e:'#7a4a00',nose:'#e0566a',
  head:c=>[E(0,-.34,.66,.44,.28,.32,c.l,.16),...both(s=>[E(s*.66,.74,-.02,.33,.33,.17,c.f,.12,[0,-s*.3,0]),E(s*.67,.73,.09,.2,.2,.1,c.l,.03,[0,-s*.3,0]),E(s*.95,-.3,.1,.24,.2,.24,c.l,.16)])],nosep:[0,-.2,.98,.11],
  paint:(x,y,z,k)=>{const a=abs(x);mixc(k,'#4a2413',sm(sin(y*15+a*2.5)-.5-max(0,z-.1)*.7,.55)*sm(a-.55,.06)*sm(y+.6)*sm(.42-y));mixc(k,'#4a2413',sm(sin(z*13)-.45,.5)*sm(y-.4)*sm(.3-z)*sm(.6-a))},
  brow:(g,u)=>{g.fillStyle='#4a2413';for(const[x,w,h]of[[0,.075,.34],[-.2,.06,.25],[.2,.06,.25]]){g.beginPath();g.ellipse(...u(x,.5-abs(x)*.12),w*595,h*300,-x*.7,0,7);g.fill()}},tail:c=>chain([[0,0,0],[0,-.15,-.4],[.12,.1,-.75],[.2,.55,-.85],[.12,.9,-.7]],.13,.14,c.f),tp:(x,y,z,k)=>{mixc(k,'#4a2413',sm(sin(y*9-z*9)-.3,.4))}},
토끼:{f:'#ffffff',l:'#ffffff',in:'#ffb0c6',o:'#ff6f91',p:'#5c6bc0',a:'#7be0d0',b:'#ffffff',e:'#a02348',nose:'#ff86a2',
  head:c=>[E(0,-.32,.68,.36,.22,.26,c.l,.16),...both(s=>[C(s*.34,.7,-.05,s*.5,1.75,-.12,.2,.2,c.f,.12),C(s*.36,.92,.12,s*.5,1.7,.05,.09,.1,c.in,.02)]),E(0,.86,.35,.17,.15,.16,c.f,.12),E(.13,.92,.25,.14,.15,.14,c.f,.1)],nosep:[0,-.2,.94,.075],tail:c=>[E(0,.02,-.12,.26,.26,.24,'#ffffff',.05),E(.1,.16,-.2,.15,.15,.15,'#ffffff',.08)]},
용:{f:'#22b89a',l:'#ffe9a8',in:'#ffcf4d',o:'#7a3fd0',p:'#2c2a5e',a:'#ffcf3a',b:'#ffb326',e:'#8a1f00',
  head:c=>[E(0,-.33,.7,.5,.28,.4,c.l,.18),...both(s=>[C(s*.36,.7,-.02,s*.56,1.15,-.18,.14,.1,'#ffd463',.05),C(s*.56,1.15,-.18,s*.5,1.5,-.12,.1,.03,'#ffb81f',.05),C(s*.53,1.08,-.15,s*.82,1.3,-.1,.08,.03,'#ffb81f',.05),
    C(s*.88,.2,-.1,s*1.32,.48,-.28,.15,.03,'#ff8a3c',.05),C(s*.92,-.02,-.1,s*1.42,.08,-.3,.15,.03,'#ff8a3c',.05),C(s*.88,-.24,-.1,s*1.28,-.3,-.28,.13,.03,'#ff8a3c',.05),cut(E(s*.17,-.2,1.12,.06,.05,.07,'#0f6b5a',.03)),C(s*.34,-.24,.98,s*.62,-.36,1.16,.045,.018,'#ffcf3a',.04)]),...[0,1,2,3].map(i=>{const a=.35+i*.48;return C(0,.8*cos(a),-.8*sin(a),0,1.22*cos(a),-1.24*sin(a),.17,.03,'#ff8a3c',.05)})],mouth:-.44,
  tail:c=>[...chain([[0,0,0],[0,-.2,-.4],[.1,-.3,-.85],[.25,-.1,-1.25],[.3,.2,-1.4]],.24,.07,c.f),C(.3,.2,-1.4,.35,.6,-1.5,.14,.02,'#ff8a3c',.05),C(0,.05,-.35,0,.3,-.5,.1,.02,'#ff8a3c',.04),C(.07,-.05,-.8,.08,.2,-.95,.09,.02,'#ff8a3c',.04)]},
뱀:{f:'#7fcb3b',l:'#fff3b0',in:'#ffe066',o:'#1f8a70',p:'#51308a',a:'#ff5f7e',b:'#ffd23f',e:'#b88900',slit:1,
  head:c=>[E(0,-.28,.5,.7,.32,.5,c.f,.25),E(0,-.45,.55,.6,.19,.45,c.l,.1),E(0,-.42,-.34,1.42,.98,.2,c.f,.12),E(0,-.44,-.2,1.17,.76,.16,c.in,.04),...both(s=>[E(s*.42,.42,.34,.36,.36,.4,c.f,.2),cut(E(s*.12,-.2,1.0,.035,.03,.06,'#3d7a12',.03))]),...[0,1,2].map(i=>E(0,.84-i*.12,.1-i*.34,.16,.13,.16,c.in,.05))],mouth:-.37,tongue:1,
  paint:(x,y,z,k)=>{mixc(k,'#4d9a22',sm(cos(x*10)*cos((y+z)*8)-.4,.3)*max(sm(y-.42)*sm(.5-z),sm(-.2-z)))},tail:c=>chain([[0,0,0],[0,-.35,-.4],[.35,-.62,-.75],[.8,-.6,-.6],[.95,-.35,-.25],[1.1,-.05,-.2]],.25,.05,c.f)},
말:{f:'#b5713c',l:'#ffe8cf',in:'#f2b691',o:'#2b9348',p:'#f2ead8',a:'#d62839',b:'#4b2e1f',e:'#3a1c0b',
  head:c=>[C(0,-.1,.4,0,-.42,.78,.45,.38,c.f,.25),E(0,-.46,.86,.42,.31,.3,c.l,.12),...both(s=>[C(s*.42,.72,-.08,s*.56,1.22,-.05,.19,.05,c.f,.1),C(s*.44,.8,.05,s*.55,1.1,.04,.09,.03,c.in,.02),cut(E(s*.15,-.38,1.16,.055,.045,.06,'#8a4a35',.03))]),E(.06,.84,.42,.2,.26,.2,'#3d2217',.08,[.4,0,.3]),E(-.13,.92,.3,.2,.24,.2,'#3d2217',.1),...[0,1,2,3,4].map(i=>{const a=.1+i*.45;return E(0,1.0*cos(a),-1.0*sin(a),.17,.26,.26,'#3d2217',.1)})],mouth:-.56,eyeY:.08,
  tail:c=>[...chain([[0,.05,0],[0,.1,-.3],[.05,-.25,-.55],[.1,-.75,-.5]],.12,.16,'#3d2217'),C(.1,-.7,-.5,.2,-1.05,-.38,.15,.03,'#3d2217',.08)]},
양:{f:'#ffe3cf',l:'#ffeede',in:'#ffb9b0',o:'#8ecae6',p:'#f6bd60',a:'#ff8fab',b:'#6d597a',e:'#4a3b8f',nose:'#e58b86',
  head:c=>[...wool(),...both(s=>[...chain(Array.from({length:9},(_,i)=>{const a=-1.9+i*.72,r=.4-i*.026;return[s*(.98+i*.02),.18+r*cos(a+PI)*1.0,-.12+r*sin(a+PI)]}),.17,.06,'#d9a05b',.05),E(s*1.12,-.22,.12,.25,.14,.1,c.f,.08,[0,-s*.3,-s*.5])])],nosep:[0,-.27,.9,.07],tail:()=>[0,1,2,3,4].map(i=>E(.12*cos(i*1.3),.02+.1*sin(i*2),-.15-.03*i,.17,.17,.17,'#fffdf7',.05))},
원숭이:{f:'#8a5230',l:'#ffdcb8',in:'#ffc19a',o:'#f94144',p:'#f9c74f',a:'#43aa8b',b:'#31406b',e:'#3a1c0b',
  head:c=>[...both(s=>[E(s*.37,.08,.42,.4,.46,.5,c.l,.06),E(s*1.03,.02,-.02,.33,.36,.14,c.f,.08,[0,-s*.3,0]),E(s*1.05,.02,.08,.21,.24,.08,c.in,.02,[0,-s*.3,0]),cut(E(s*.07,-.2,1.03,.035,.028,.06,'#a5623a',.03))]),E(0,-.36,.56,.56,.36,.44,c.l,.12),C(0,.84,.1,.1,1.18,.22,.14,.03,c.f,.12),C(-.06,.82,.1,-.2,1.08,.2,.12,.03,c.f,.1)],mouth:-.45,
  tail:c=>chain([[0,0,0],[0,-.15,-.45],[0,.2,-.95],[.05,.75,-1.1],[.15,1.05,-.85],[.2,.9,-.6],[.2,.7,-.68]],.1,.085,c.f)},
닭:{f:'#fffdf6',l:'#ffffff',in:'#ffd6a8',o:'#f4511e',p:'#ffb703',a:'#1976d2',b:'#ff9f1c',e:'#5a1600',
  head:c=>[C(0,-.14,.78,0,-.22,1.28,.25,.05,'#ffa91f',.05),C(0,-.3,.76,0,-.33,1.08,.17,.05,'#f58a07',.03),...both(s=>[E(s*.1,-.62,.84,.12,.2,.1,'#e5293a',.06)]),E(0,.98,.34,.17,.25,.2,'#e5293a',.08),E(0,1.12,.02,.18,.32,.22,'#e5293a',.08),E(0,.95,-.32,.17,.27,.2,'#e5293a',.08)],mouth:9,wing:1,
  tail:()=>[-1,0,1].flatMap(i=>[C(i*.05,0,0,i*.34,.6,-.6,.17,.15,['#1976d2','#f4511e','#ffb703'][i+1],.04),C(i*.34,.6,-.6,i*.46,.75,-.95,.15,.05,['#1976d2','#f4511e','#ffb703'][i+1],.04)])},
개:{f:'#e8a860',l:'#fff5e6',in:'#ffd0b0',o:'#3a86ff',p:'#8d5a3a',a:'#ffbe0b',b:'#f2f2f2',e:'#3a1f0e',nose:'#33231d',
  head:c=>[E(0,-.36,.66,.42,.3,.38,c.l,.14),...both(s=>[E(s*.88,.28,.02,.24,.56,.2,'#8f5730',.1,[0,0,s*.35]),E(s*.98,.0,.08,.2,.32,.17,'#8f5730',.12,[0,0,s*.1])]),E(0,.86,.2,.2,.17,.2,c.f,.12)],nosep:[0,-.2,1.02,.13],
  paint:(x,y,z,k)=>{mixc(k,'#fff5e6',max(sm(-.42-y,.06)*sm(z),sm(.14-.11*(y-.2)-abs(x),.05)*sm(y+.12)*sm(z)))},tail:c=>[...chain([[0,0,0],[0,.05,-.35],[.05,.45,-.6],[.1,.8,-.42]],.17,.14,c.f),E(.1,.86,-.38,.14,.16,.14,c.l,.1)]},
돼지:{f:'#ffa8b8',l:'#ffc4cf',in:'#ff7f99',o:'#06a77d',p:'#005377',a:'#f1a208',b:'#8d3b56',e:'#5a1230',
  head:c=>[C(0,-.24,.7,0,-.25,1.02,.32,.31,'#ff8ba2',.08),...both(s=>[C(s*.56,.68,0,s*.8,1.02,.16,.28,.08,c.f,.1),C(s*.62,.76,.13,s*.79,.98,.24,.12,.04,c.in,.03),cut(E(s*.12,-.24,1.33,.06,.095,.09,'#c04a66',.02))]),E(0,-.62,.5,.4,.2,.3,c.f,.2)],mouth:-.66,
  tail:c=>chain(Array.from({length:12},(_,i)=>[.16*sin(i*.85),.1+.16*cos(i*.85),-.05-i*.05]),.075,.05,c.in)}};
const sm=(v,w=.05)=>max(0,min(1,v/w+.5));
D.대왕={f:'#8f70f5',l:'#f1e9ff',in:'#c4b0ff',o:'#2f2670',p:'#241c58',a:'#fffaf0',b:'#ffb81f',e:'#d01848',fat:1.28,bw:30,fang:1,mouth:-.5,
  head:c=>[E(0,-.42,.55,.5,.28,.42,c.l,.16),...both(s=>[C(s*.7,.42,-.05,s*1.28,.98,-.1,.26,.05,c.f,.1),C(s*.74,.5,.1,s*1.18,.92,.04,.13,.03,c.in,.03),C(s*.92,.0,-.2,s*1.36,.1,-.38,.2,.04,'#7a59e6',.08),
    ...chain([[s*.06,-.31,1.0],[s*.2,-.37,1.0],[s*.36,-.38,.97],[s*.5,-.33,.91],[s*.56,-.25,.87],[s*.52,-.18,.89],[s*.46,-.2,.92]],.08,.035,'#2b1d5e',.035)]),...[0,1,2,3].map(i=>{const a=.5+i*.55;return C(0,.75*cos(a),-.78*sin(a),0,1.18*cos(a),-1.28*sin(a),.24,.04,'#7a59e6',.08)})],
  nosep:[0,-.18,1.0,.1],nose:'#5a36c9',tail:c=>chain([[0,0,0],[0,-.15,-.4],[.25,-.1,-.75],[.45,.2,-.8],[.4,.45,-.7]],.13,.06,c.f)};
function mixc(k,c,w){c=mixc[c]||(mixc[c]=hex(c));for(let i=0;i<3;i++)k[i]+=(c[i]-k[i])*w}
function chain(p,a,b,col,k=.06){return p.slice(1).map((q,i)=>C(...p[i],...q,a+(b-a)*i/(p.length-1),a+(b-a)*(i+1)/(p.length-1),col,k))}
function wool(){const r=[],n=46;for(let i=0;i<n;i++){const y=1-(i+.5)/n*1.75,t=i*2.39996,q=sqrt(max(0,1-y*y)),x=q*cos(t),z=q*sin(t);if(z>.3&&y<.52)continue;if(y<-.45&&z>-.1)continue;r.push(E(x*.95,y*.88+.04,z*.9-.04,.29,.29,.29,'#fffdf7',.045))}return r}

/* ── 얼굴 그림 ── */
const FW=1024,FH=800,U=595;const px=(x,y)=>[FW/2+x*U,(.68-y)*U];
function drawFace(g,d,mood,look=0){g.clearRect(0,0,FW,FH);const ey=(d.eyeY??.04);g.lineCap=g.lineJoin='round';
  d.brow&&d.brow(g,px);
  for(const s of[-1,1]){const[cx,cy]=px(s*.6,-.3);const r=g.createRadialGradient(cx,cy,4,cx,cy,74);r.addColorStop(0,'#ff5f7a88');r.addColorStop(1,'#ff5f7a00');g.fillStyle=r;g.fillRect(cx-80,cy-80,160,160)}
  for(const s of[-1,1]){const[x,y]=px(s*.4,ey),w=94,h=126;
    g.strokeStyle='#2a1a2c';g.lineWidth=22;
    if(mood=='happy'){g.beginPath();g.lineWidth=30;g.arc(x,y+42,76,PI*1.13,PI*1.87);g.stroke();continue}
    if(mood=='blink'){g.beginPath();g.arc(x,y-28,78,PI*.17,PI*.83);g.stroke();continue}
    if(mood=='oops'){g.beginPath();g.lineWidth=28;g.moveTo(x-s*56,y-54);g.lineTo(x+s*46,y);g.lineTo(x-s*56,y+54);g.stroke();continue}
    g.fillStyle='#fffdfb';g.beginPath();g.ellipse(x,y,w+7,h+6,0,0,7);g.fill();
    g.save();g.beginPath();g.ellipse(x,y,w+3,h+3,0,0,7);g.clip();
    const ix=x+look*20-s*7,gr=g.createLinearGradient(0,y-h,0,y+h);gr.addColorStop(0,'#1c0f1e');gr.addColorStop(.45,d.e);gr.addColorStop(1,shade(d.e,1.9));
    g.fillStyle=gr;g.beginPath();g.ellipse(ix,y+5,w-7,h-8,0,0,7);g.fill();
    g.fillStyle='#140a16';g.beginPath();d.slit?g.ellipse(ix,y+4,20,66,0,0,7):g.ellipse(ix,y+2,40,54,0,0,7);g.fill();
    const lg=g.createRadialGradient(ix,y+70,4,ix,y+66,62);lg.addColorStop(0,'#ffffff80');lg.addColorStop(1,'#ffffff00');g.fillStyle=lg;g.fillRect(ix-90,y,180,130);
    g.fillStyle='#fff';g.beginPath();g.ellipse(ix-25,y-45,30,36,-.3,0,7);g.fill();g.beginPath();g.arc(ix+34,y+40,14,0,7);g.fill();
    g.fillStyle='#2a1a2c38';g.beginPath();g.ellipse(x,y-h-30,w+30,60,0,0,7);g.fill();g.restore();
    g.lineWidth=17;g.beginPath();g.ellipse(x,y+3,w+5,h+4,0,PI*1.08,PI*1.92);g.stroke();
    g.beginPath();g.moveTo(x+s*(w-3),y-44);g.lineTo(x+s*(w+24),y-62);g.stroke()}
  // 눈썹
  g.strokeStyle=d.bw?'#2b1d5e':'#2a1a2cb0';g.lineWidth=d.bw||17;for(const s of[-1,1]){const[x,y]=px(s*.42,ey+.32),t=mood=='oops'?-s*.35:mood=='brave'||d.bw&&mood!='happy'?s*.42:-s*.06;g.save();g.translate(x,y+(mood=='happy'?-12:d.bw?34:0));if(d.bw)g.scale(1.75,1);g.rotate(-t);g.beginPath();g.moveTo(-34,3);g.quadraticCurveTo(0,-13,34,3);g.stroke();g.restore()}
  // 입
  const my=d.mouth??-.42;if(my<5){const[x,y]=px(0,my);g.strokeStyle='#4a1d2a';g.lineWidth=13;g.beginPath();
    if(mood=='happy'){g.moveTo(x-58,y-8);g.quadraticCurveTo(x,y+4,x+58,y-8);g.quadraticCurveTo(x+44,y+72,x,y+72);g.quadraticCurveTo(x-44,y+72,x-58,y-8);g.closePath();g.fillStyle='#8f1d33';g.fill();g.save();g.clip();g.fillStyle='#ff7d8f';g.beginPath();g.ellipse(x,y+68,38,26,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x-60,y-14,120,20);g.restore();g.stroke()}
    else if(mood=='oops'){g.fillStyle='#8f1d33';g.ellipse(x,y+22,24,28,0,0,7);g.fill();g.stroke()}
    else if(d.fang){g.lineWidth=13;g.moveTo(x-54,y-2);g.quadraticCurveTo(x,y+36,x+62,y-14);g.stroke();g.fillStyle='#fff';g.lineWidth=7;g.beginPath();g.moveTo(x+20,y+11);g.lineTo(x+33,y+40);g.lineTo(x+46,y);g.closePath();g.fill();g.stroke()}
    else{g.moveTo(x-48,y-3);g.quadraticCurveTo(x-24,y+27,x,y);g.quadraticCurveTo(x+24,y+27,x+48,y-3);g.stroke();if(d.tongue){g.strokeStyle='#ff3b5c';g.lineWidth=12;g.beginPath();g.moveTo(x,y+12);g.lineTo(x,y+62);g.moveTo(x,y+58);g.lineTo(x-16,y+84);g.moveTo(x,y+58);g.lineTo(x+16,y+84);g.stroke()}}}
}
const shade=(c,k)=>'#'+[1,3,5].map(i=>min(255,round(parseInt(c.substr(i,2),16)*k+30)).toString(16).padStart(2,'0')).join('');
function facePatch(ps,d){const nx=52,ny=40,P=[],N=[],V=[],X=[],ok=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*FW/U,y=.68-j/ny*FH/U;let z=1.7,h=0;for(let q=0;q<60;q++){const e=field(ps,x,y,z);if(e<.002){h=1;break}z-=e*.8;if(z<-.05)break}
    const e=.01;let a=field(ps,x+e,y,z)-field(ps,x-e,y,z),b=field(ps,x,y+e,z)-field(ps,x,y-e,z),c=field(ps,x,y,z+e)-field(ps,x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;ok.push(h&&c>.12);P.push(x+a*.011,y+b*.011,z+c*.011);N.push(a,b,c);V.push(i/nx,1-j/ny)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,e=c+1;if(ok[a]&&ok[b]&&ok[c]&&ok[e]&&max(P[a*3+2],P[b*3+2],P[c*3+2],P[e*3+2])-min(P[a*3+2],P[b*3+2],P[c*3+2],P[e*3+2])<.22)X.push(a,c,b,b,c,e)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(V,2));G.setIndex(X);return G}

/* ── 조립 ── */
const cache={};
function geo(name){if(cache[name])return cache[name];const c=D[name],g={};
  const base=[E(0,0,0,1.0,.88,.9,c.f,.1),...both(s=>[E(s*.44,-.33,.34,.52,.42,.46,c.f,.35)])],H=[...base,...c.head(c)];
  g.head=sculpt(H,96,c.paint&&((x,y,z,k)=>c.paint(x,y,z,k,c)));g.face=facePatch(H,c);
  // 몸: 점퍼 + 안쪽 티 + 허리띠 + 목도리
  const B=[E(0,-1.42,0,.52,.5,.44,c.o,.1),E(0,-1.74,0,.5,.28,.43,c.p,.12),E(0,-1.2,.0,.44,.32,.36,c.o,.15),O(0,-1.0,.02,.36,.14,c.a,.03,[.12,0,0],.9),E(.16,-1.14,.42,.13,.13,.1,c.a,.05),C(.18,-1.18,.42,.3,-1.52,.46,.09,.12,c.a,.04)];
  g.body=sculpt(B,64,(x,y,z,k)=>{if(z>.1&&y<-1.1&&y>-1.68){const u=max(0,min(1,(-1.18-y)/.34)),s=sm(hypot(x-.18-.12*u,y+1.18+.34*u)-.15,.03)*sm(-1.17-y,.03);mixc(k,shade(c.o,1.35),s*sm(.21-abs(x+.03),.04));mixc(k,'#fffaf0',s*sm(.165-abs(x+.03),.04))}if(y<-1.63&&y>-1.75&&hypot(x,z)<.56)mixc(k,abs(x)<.1&&z>.2?'#ffd447':'#4a2c1a',1)});
  const hand=c.wing?c.f:c.l==='#f3f0ec'||name=='호랑이'||name=='개'?c.l:c.f;
  g.arm=sculpt(c.wing?[C(0,0,0,.05,-.42,0,.17,.2,c.o,.06),E(.06,-.6,.02,.13,.24,.2,c.f,.08),E(.05,-.72,-.12,.1,.2,.12,c.f,.08),E(.05,-.7,.16,.1,.2,.1,c.f,.08)]:[C(0,0,0,.05,-.4,.02,.16,.18,c.o,.06),O(.055,-.46,.025,.12,.065,shade(c.o,1.35),.03),E(.06,-.64,.05,.165,.17,.17,hand,.05),E(-.05,-.6,.16,.075,.09,.08,hand,.06)],44);
  g.leg=sculpt([C(0,0,0,0,-.24,0,.21,.2,c.p,.05),C(0,-.32,0,0,-.42,0,.17,.18,c.b,.04),E(0,-.5,.1,.215,.15,.32,c.b,.08),E(0,-.6,.1,.235,.055,.345,shade(c.b,.35),.02),O(0,-.32,0,.14,.06,'#ffffff',.02)],48);
  g.tail=sculpt(c.tail(c),56,c.tp);return cache[name]=g}
const sph=new T.SphereGeometry(1,24,18);
const HATS={없음:null,
 탐험모:()=>[O(0,0,0,.42,.05,'#a9743a',.08,null,.6),E(0,0,0,.5,.045,.5,'#a9743a',.06),E(0,.12,0,.31,.27,.33,'#c08a4a',.06),cut(E(0,.42,0,.09,.09,.3,'#a9743a',.1)),O(0,.05,0,.29,.045,'#e8483f',.02)],
 마법모자:()=>[E(0,0,0,.52,.05,.52,'#4a2fa8',.05),C(0,.05,0,.06,.45,-.03,.32,.19,'#5a3bc4',.08),C(.06,.45,-.03,.3,.78,-.08,.19,.03,'#5a3bc4',.08),O(0,.07,0,.3,.05,'#ffd23f',.02),E(.2,.33,.19,.07,.07,.05,'#ffd23f',.03)],
 왕관:()=>[O(0,.02,0,.33,.06,'#ffc21a',.03,null,1.6),...Array.from({length:6},(_,i)=>{const a=i/6*PI*2;return[C(.33*cos(a),.05,.33*sin(a),.39*cos(a),.34,.39*sin(a),.09,.025,'#ffc21a',.05),E(.4*cos(a),.36,.4*sin(a),.055,.055,.055,i%2?'#ff4d6d':'#4dabf7',.01)]}).flat(),E(0,.05,.38,.08,.08,.05,'#ff4d6d',.01)],
 새싹:()=>[C(0,-.05,0,.02,.3,0,.05,.045,'#3f9b3a',.03),E(.2,.36,.02,.22,.07,.13,'#66cc4e',.03,[0,0,.4]),E(-.17,.33,.02,.19,.06,.12,'#7fdc5f',.03,[0,0,-.5])],};
const HY={쥐:.86,소:.86,호랑이:.84,토끼:.86,용:.84,뱀:.84,말:.9,양:1.02,원숭이:.88,닭:1.0,개:.84,돼지:.84,대왕:.88};
const hatG={};
function make(name,hat='없음',cape=''){const c=D[name],g=geo(name),root=new T.Group(),fig=new T.Group(),P={};root.add(fig);
  const m=(q,mat=skin)=>{const a=new T.Mesh(q,mat);a.castShadow=true;a.receiveShadow=true;return a};
  const body=new T.Group(),bm=m(g.body);if(c.fat){bm.scale.set(c.fat,1,c.fat*.95)}body.add(bm);fig.add(body);
  const head=new T.Group();head.position.y=-.98;const hin=new T.Group();hin.position.y=.98-.02;head.add(hin);hin.add(m(g.head));body.add(head);
  const cv=document.createElement('canvas');cv.width=FW;cv.height=FH;const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
  const fm=m(g.face,new T.MeshPhysicalMaterial({map:tx,transparent:true,roughness:.35,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2}));fm.castShadow=false;hin.add(fm);
  if(c.nosep){const n=m(sph,gloss(c.nose));n.position.set(...c.nosep);const r=c.nosep[3];n.scale.set(r*1.25,r*.85,r*.8);hin.add(n)}
  if(HATS[hat]){const h=m(hatG[hat]||(hatG[hat]=sculpt(HATS[hat](),60)));h.position.set(hat=='새싹'?0:-.06,HY[name]-(hat=='헬멧'?.02:.06),.02);h.rotation.z=hat=='새싹'?0:.09;if(c.fat){h.position.y+=.06;h.rotation.z=.12}h.scale.setScalar(c.fat?1.3:name=='용'||name=='소'||name=='토끼'?.82:1);hin.add(h)}
  for(const s of[1,-1]){const a=new T.Group();a.position.set(s*.44*(c.fat||1),-1.13,0);const am=m(g.arm);am.scale.x=s;a.add(am);body.add(a);P['a'+s]=a;
    const l=new T.Group();l.position.set(s*.25,-1.78,0);l.add(m(g.leg));fig.add(l);P['l'+s]=l}
  const tl=new T.Group();tl.position.set(0,-1.68,-.38);tl.add(m(g.tail));body.add(tl);P.tail=tl;
  if(cape){const gc=new T.PlaneGeometry(1,1,14,16),q=gc.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)*2,v=.5-q.getY(i);q.setXYZ(i,u*(.42+v*.42),-1.02-v*1.05,-.4-v*.42+u*u*(.3-.1*v)+sin(u*7)*.05*v)}gc.computeVertexNormals();
    const cp=m(gc,new T.MeshPhysicalMaterial({color:new T.Color(cape).convertSRGBToLinear(),side:T.DoubleSide,roughness:.55,sheen:new T.Color(.3,.3,.3)}));body.add(cp);P.cape=cp}
  body.scale.setScalar(1);fig.position.y=2.41;const sc=.3;root.scale.setScalar(sc);
  let cur='',look=0,back=0;const draw=q=>{drawFace(cv.getContext('2d'),c,q,look);tx.needsUpdate=true};draw('');
  const wrap=new T.Group();wrap.add(root);
  return{g:wrap,fig,head,body,P,name,mood(q,ms=0){clearTimeout(back);if(ms)back=setTimeout(()=>{cur='';draw('')},ms);cur=q;draw(q)},blink(){if(!cur){draw('blink');setTimeout(()=>{if(!cur)draw('')},120)}},look(v){if(look!=v){look=v;if(!cur)draw('')}},
    run:0,cheer:0,dizzy:0,walk:0,t:Math.random()*9,nb:2,
    step(dt){const h=this,t=h.t+=dt,s=sin;
      h.head.rotation.z=h.dizzy?s(t*13)*.2:s(t*1.6)*.045;h.head.rotation.x=h.run?.12:s(t*2.2)*.03;h.head.rotation.y=h.dizzy?s(t*9)*.3:h.gaze||0;if(h.fly)h.head.rotation.x=.1;
      const br=s(t*3)*.012;h.body.scale.set(1+br,1-br,1+br);h.body.position.y=-br*1.8;h.body.rotation.x=h.run?.13:0;h.fig.rotation.x=0;h.body.rotation.z=h.cheer?s(t*8)*.06:0;
      for(const q of[1,-1]){const L=P['l'+q],A=P['a'+q];L.rotation.x=h.fly?q*.16:h.run?s(t*24)*q*.95:0;A.rotation.z=h.fly?(q>0?.95+(h.scout||0)*1.15:1.05*-1)*(q>0?1:1)+s(t*2.2+q)*.07:h.cheer?q*(2.15+s(t*13+q)*.25):h.run?q*.9:q*(.3+s(t*3)*.05);A.rotation.x=h.run?-s(t*24)*q*1.1:h.cheer?0:s(t*1.5+q)*.08}
      P.tail.rotation.y=s(t*(h.cheer||h.run?9:2.4))*.28;P.tail.rotation.x=h.run?-.25:s(t*1.9)*.08;if(P.cape)P.cape.rotation.x=h.fly?-.45+s(t*14)*.14:h.run?-.35+s(t*18)*.06:s(t*2)*.03;
      h.fig.position.y=2.41+(h.cheer?abs(s(t*7))*.75:0);
      h.nb-=dt;if(h.nb<0){h.nb=2+Math.random()*3;h.blink()}}}}
window.CHAR={LIST,D,make,HATS:Object.keys(HATS),sculpt,E,C,O,cut,both,chain,skin,rim,gloss,hex,shade};
})();
