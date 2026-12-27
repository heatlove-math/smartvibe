/* 입체도형과 전개도 계산 */
(root=>{
const T=root.THREE||require('three'),PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y,z),EPS=1e-3;
const ek=(a,b)=>a<b?a+'_'+b:b+'_'+a;
function poly(id,name,V,F,kind){ // 면은 바깥에서 볼 때 시계 반대 방향으로 맞춘다
  const c=V.reduce((s,v)=>s.add(v),V3(0,0,0)).multiplyScalar(1/V.length);V.forEach(v=>v.sub(c));
  const N=[];F=F.map((f,i)=>{const n=V[f[1]].clone().sub(V[f[0]]).cross(V[f[2]].clone().sub(V[f[1]])).normalize(),m=f.reduce((s,k)=>s.add(V[k]),V3(0,0,0));if(n.dot(m)<0){f=[...f].reverse();n.negate()}N[i]=n;return f});
  const e={};F.forEach((f,i)=>f.forEach((a,j)=>(e[ek(a,f[(j+1)%f.length])]=e[ek(a,f[(j+1)%f.length])]||[]).push(i)));
  const nb=F.map((f,i)=>f.map((a,j)=>{const b=f[(j+1)%f.length];return{g:e[ek(a,b)].find(q=>q!=i),a,b}}));
  return{id,name,V,F,N,kind,nb,E:e}}
const prism=(id,name,pts,h)=>{const n=pts.length,V=[...pts.map(p=>V3(p[0],0,p[1])),...pts.map(p=>V3(p[0],h,p[1]))],I=[...Array(n).keys()];
  return poly(id,name,V,[I,I.map(i=>i+n),...I.map(i=>[i,(i+1)%n,(i+1)%n+n,i+n])],['base','base',...I.map(()=>'side')])};
const pyr=(id,name,pts,h)=>{const n=pts.length,I=[...Array(n).keys()];return poly(id,name,[...pts.map(p=>V3(p[0],0,p[1])),V3(0,h,0)],[I,...I.map(i=>[i,(i+1)%n,n])],['base',...I.map(()=>'side')])};
const reg=(n,e)=>{const r=e/2/Math.sin(PI/n);return[...Array(n).keys()].map(i=>[r*Math.sin(2*PI*(i+.5)/n),r*Math.cos(2*PI*(i+.5)/n)])};
const box=(a,b,c)=>[[a/2,b/2],[-a/2,b/2],[-a/2,-b/2],[a/2,-b/2]];
const MAKE={
 cube:()=>prism('cube','정육면체',box(1.1,1.1),1.1),
 cuboid:(a=1.6,b=1.2,c=.8)=>prism('cuboid','직육면체',box(a,b),c),
 pri3:()=>prism('pri3','삼각기둥',reg(3,1.2),1.5),
 pri4:()=>prism('pri4','사각기둥',[[.95,.5],[-.95,.5],[-.45,-.5],[.45,-.5]],1.25),
 pri5:()=>prism('pri5','오각기둥',reg(5,.85),1.35),
 pri6:()=>prism('pri6','육각기둥',reg(6,.72),1.3),
 pyr3:()=>pyr('pyr3','삼각뿔',reg(3,1.4),1.45),
 pyr4:()=>pyr('pyr4','사각뿔',reg(4,1.25),1.35),
 pyr5:()=>pyr('pyr5','오각뿔',reg(5,1),1.4),
 pyr6:()=>pyr('pyr6','육각뿔',reg(6,.85),1.45)};
/* 면 f를 바닥에 놓는 자세 */
function pose(p,f){const q=new T.Quaternion().setFromUnitVectors(p.N[f],V3(0,-1,0)),M=new T.Matrix4().makeRotationFromQuaternion(q);
  const P=p.F[f].map(k=>p.V[k].clone().applyMatrix4(M)),d=P[1].clone().sub(P[0]),R=new T.Matrix4().makeRotationY(Math.atan2(d.z,d.x));M.premultiply(R);
  const c=p.F[f].reduce((s,k)=>s.add(p.V[k].clone().applyMatrix4(M)),V3(0,0,0)).multiplyScalar(1/P.length);return M.premultiply(new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z))}
const about=(o,ax,t)=>new T.Matrix4().makeTranslation(o.x,o.y,o.z).multiply(new T.Matrix4().makeRotationAxis(ax,t)).multiply(new T.Matrix4().makeTranslation(-o.x,-o.y,-o.z));
/* 자세 M에서 옆면 g로 굴리기 */
function roll(p,M,f,g){const n=p.nb[f].find(n=>n.g==g),A=p.V[n.a].clone().applyMatrix4(M),B=p.V[n.b].clone().applyMatrix4(M),ax=B.clone().sub(A).normalize(),w=p.N[g].clone().transformDirection(M);
  let t=Math.acos(Math.max(-1,Math.min(1,p.N[f].dot(p.N[g]))));if(w.clone().applyAxisAngle(ax,t).y>-1+EPS)t=-t;
  return{M:about(A,ax,t).multiply(M),o:A,b:B,ax,t}}
const flat=(p,M,f)=>p.F[f].map(k=>{const v=p.V[k].clone().applyMatrix4(M);v.y=0;return v});
function overlap(P,Q,s=.02){for(const[A,B]of[[P,Q],[Q,P]])for(let i=0;i<A.length;i++){const a=A[i],b=A[(i+1)%A.length],l=Math.hypot(b.z-a.z,b.x-a.x),nx=(b.z-a.z)/l,nz=-(b.x-a.x)/l,d=X=>X.map(v=>v.x*nx+v.z*nz),p=d(A),q=d(B);if(Math.max(...p)<=Math.min(...q)+s||Math.max(...q)<=Math.min(...p)+s)return false}return true}
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* 전개도 = 면을 잇는 나무. easy면 교과서처럼 옆면을 한 줄로 */
function tree(p,easy){let E=shuf(Object.values(p.E));if(easy)E=E.map(e=>[e,(p.kind[e[0]]=='side')==(p.kind[e[1]]=='side')?0:1]).sort((a,b)=>p.id.startsWith('pyr')&&easy==2?b[1]-a[1]:a[1]-b[1]).map(e=>e[0]);
  const c=p.F.map((_,i)=>i),find=i=>c[i]==i?i:c[i]=find(c[i]),r=[];for(const[a,b]of E){const x=find(a),y=find(b);if(x!=y){c[x]=y;r.push([a,b])}}return r}
function center(n,tr){const ad=Array.from({length:n},()=>[]);tr.forEach(([a,b])=>{ad[a].push(b);ad[b].push(a)});let best=0,bd=99;for(let r=0;r<n;r++){const d={[r]:0},q=[r];while(q.length){const c=q.shift();for(const x of ad[c])if(!(x in d)){d[x]=d[c]+1;q.push(x)}}const m=Math.max(...Object.values(d));if(m<bd){bd=m;best=r}}return best}
function layout(p,tr,rt=center(p.F.length,tr)){const M=pose(p,rt),ps=[{f:rt,M,pts:flat(p,M,rt),ids:p.F[rt],par:-1}],q=[0];
  while(q.length){const i=q.shift(),c=ps[i];for(const[a,b]of tr){const g=a==c.f?b:b==c.f?a:-1;if(g<0||ps.some(x=>x.f==g))continue;const r=roll(p,c.M,c.f,g);ps.push({f:g,M:r.M,pts:flat(p,r.M,g),ids:p.F[g],par:i,o:r.o,b:r.b,ax:r.ax,t:r.t});q.push(ps.length-1)}}
  return ps}
const clash=ps=>ps.some((a,i)=>ps.some((b,j)=>j>i&&overlap(a.pts,b.pts)));
const bounds=ps=>{const x=ps.flatMap(a=>a.pts.map(v=>v.x)),z=ps.flatMap(a=>a.pts.map(v=>v.z));return{x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z)}};
function shift(ps){const b=bounds(ps),D=new T.Matrix4().makeTranslation(-(b.x0+b.x1)/2,0,-(b.z0+b.z1)/2);ps.forEach(a=>{a.M&&a.M.premultiply(D);a.pts.forEach(v=>v.applyMatrix4(D));if(a.o){a.o.applyMatrix4(D);a.b.applyMatrix4(D)}});return ps}
function turnY(ps,t){const D=new T.Matrix4().makeRotationY(t);ps.forEach(a=>{a.M&&a.M.premultiply(D);a.pts.forEach(v=>v.applyMatrix4(D));if(a.o){a.o.applyMatrix4(D);a.b.applyMatrix4(D);a.ax.transformDirection(D)}});return ps}
function net(p,easy){let ps,k=0;do ps=layout(p,tree(p,easy));while(clash(ps)&&k++<60);let b=bounds(ps);if(b.z1-b.z0>b.x1-b.x0)turnY(ps,PI/2);return shift(ps)}
/* 접기: t=0 펼침, 1 접힘 */
function foldM(ps,t){const r=[];ps.forEach((a,i)=>{r[i]=a.par<0?new T.Matrix4():r[a.par].clone().multiply(about(a.o,a.ax,-a.t*t))});return r}
/* 바깥으로 드러난 선분 */
function outline(p,ps){const seen={},out=[];ps.forEach((a,i)=>a.pts.forEach((A,j)=>{const B=a.pts[(j+1)%a.pts.length],x=a.ids&&a.ids[j],y=a.ids&&a.ids[(j+1)%a.pts.length];
    const hinge=(c,q)=>c.o&&((q.par===undefined)||1)&&((c.o.distanceTo(A)<EPS&&c.b.distanceTo(B)<EPS)||(c.o.distanceTo(B)<EPS&&c.b.distanceTo(A)<EPS));
    if(ps.some((c,k)=>(k==i||c.par==i)&&hinge(c,a)))return;out.push({i,A,B,key:x==null?null:ek(x,y),len:A.distanceTo(B),slot:x==null?null:p.nb[a.f][j].g})}));return out}
/* 바깥 꼭짓점 묶음 */
function corners(ps){const r=[];ps.forEach((a,i)=>a.pts.forEach((v,j)=>{const id=a.ids[j],o=r.find(c=>c.v.distanceTo(v)<EPS&&c.id==id);o?o.at.push(i):r.push({v,id,at:[i]})}));return r}
/* 조각 c를 ps[i]의 선분(슬롯 q)에 붙이기 */
function attach(p,ps,c,ed){const base=ps[ed.i],q=ed.slot,r=roll(p,base.M,base.f,q);
  if(q==c)return{f:c,M:r.M,pts:flat(p,r.M,c),ids:p.F[c],par:ed.i,o:r.o,b:r.b,ax:r.ax,t:r.t,slot:q};
  let P=null;const near=flat(p,r.M,q),src=flat(p,pose(p,c),c),n=src.length;
  for(let k=0;k<n&&!P;k++){const u=src[k],w=src[(k+1)%n];if(Math.abs(u.distanceTo(w)-ed.len)>.01)continue;const a0=Math.atan2(w.z-u.z,w.x-u.x),a1=Math.atan2(ed.A.z-ed.B.z,ed.A.x-ed.B.x),D=new T.Matrix4().makeTranslation(ed.B.x,0,ed.B.z).multiply(new T.Matrix4().makeRotationY(a0-a1)).multiply(new T.Matrix4().makeTranslation(-u.x,0,-u.z));P=src.map(v=>v.clone().applyMatrix4(D))}
  return P&&{f:c,pts:P,ids:null,par:ed.i,o:r.o,b:r.b,ax:r.ax,t:r.t,slot:q}}
const leaves=ps=>ps.map((_,i)=>i).filter(i=>i&&!ps.some(a=>a.par==i));
const drop=(ps,i)=>ps.filter((_,k)=>k!=i).map(a=>({...a,par:a.par>i?a.par-1:a.par}));
function fake(p,easy){for(let k=0;k<80;k++){const ps=net(p,easy),L=shuf(leaves(ps));
    for(const l of L){const c=ps[l].f,rest=drop(ps,l),Q=shuf(outline(p,rest).filter(e=>e.slot!=c));
      for(const e of Q){const a=attach(p,rest,c,e);if(!a||rest.some((b,i)=>overlap(b.pts,a.pts)))continue;
        const all=[...rest,a];all.dup=[rest.findIndex(b=>b.f==e.slot),rest.length];return shift(all)}}}
  return null}
function autos(p){const n=p.V.length,D=(i,j)=>p.V[i].distanceTo(p.V[j]),R=[];const rec=m=>{if(m.length==n)return R.push(m);for(let k=0;k<n;k++)if(!m.includes(k)&&m.every((q,i)=>Math.abs(D(i,m.length)-D(q,k))<EPS))rec([...m,k])};rec([]);
  const key=f=>[...f].sort((a,b)=>a-b).join(),idx=Object.fromEntries(p.F.map((f,i)=>[key(f),i]));return R.map(m=>p.F.map(f=>idx[key(f.map(k=>m[k]))]))}
const canon=(p,tr)=>{p.aut=p.aut||autos(p);let b=null;for(const m of p.aut){const s=tr.map(([x,y])=>ek(m[x],m[y])).sort().join();if(b==null||s<b)b=s}return b};
function count(p){const E=Object.values(p.E),n=p.F.length,S=new Set();const rec=(i,c,r)=>{if(r.length==n-1){S.add(canon(p,r));return}if(E.length-i<n-1-r.length)return;const[a,b]=E[i];if(c[a]!=c[b]){const x=c[a],y=c[b];rec(i+1,c.map(q=>q==x?y:q),[...r,E[i]])}rec(i+1,c,r)};rec(0,[...Array(n).keys()],[]);return[...S].sort()}
const parallel=(p,a,b)=>a!=b&&p.N[a].dot(p.N[b])<-1+EPS,square=(p,a,b)=>Math.abs(p.N[a].dot(p.N[b]))<EPS;
root.SOLID={MAKE,poly,pose,roll,flat,overlap,tree,layout,net,foldM,outline,corners,attach,leaves,drop,fake,canon,count,parallel,square,bounds,shift,turnY,clash,shuf,rnd,ek,about};
if(typeof module!='undefined')module.exports=root.SOLID;
})(typeof window!='undefined'?window:globalThis);
