// 규칙: 판의 가로 W칸이 1입니다. 화면과 상관없는 계산만 모았습니다.
const ROWS=12,gcd=(a,b)=>b?gcd(b,a%b):a,red=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]};
// 블록 모양: [상자 크기, 칸(x,y)…, 색]  y는 위쪽이 큽니다
const SH={I2:[2,[[0,1],[1,1]],'#ff8fb8'],I3:[3,[[0,1],[1,1],[2,1]],'#ff6fae'],V3:[2,[[0,0],[1,0],[0,1]],'#58c04a'],
 I4:[4,[[0,2],[1,2],[2,2],[3,2]],'#f4583f'],O4:[2,[[0,0],[1,0],[0,1],[1,1]],'#2f7df6'],T4:[3,[[0,1],[1,1],[2,1],[1,2]],'#12a594'],S4:[3,[[0,1],[1,1],[1,2],[2,2]],'#f5a300'],Z4:[3,[[0,2],[1,2],[1,1],[2,1]],'#8b5cf6'],L4:[3,[[0,1],[1,1],[2,1],[2,2]],'#1fa7d8'],J4:[3,[[0,1],[1,1],[2,1],[0,2]],'#d94a8c'],
 P5:[3,[[0,1],[1,1],[2,1],[0,2],[1,2]],'#a8703a'],I5:[5,[[0,2],[1,2],[2,2],[3,2],[4,2]],'#e0483c'],L5:[4,[[0,1],[1,1],[2,1],[3,1],[3,2]],'#3f9a5a']};
const turn=(cs,n)=>cs.map(([x,y])=>[y,n-1-x]);
const SA=['I4','O4','L4','J4','T4','I3','V3'],SB=['I4','O4','L4','J4','T4','S4','Z4','I3'],SC=['I4','O4','L4','J4','T4','S4','Z4','I3','P5','I5','L5'];
// W 가로 칸, hp 대왕 체력, sp 한 칸 내려오는 시간, atk 방해, every 몇 개마다, nm 분수 이름(w 그대로, eq 크기가 같은 분수), ms 주문 종류
const STAGES=[
 {ch:0,t:'여덟 칸 성벽',W:8,hp:40,sp:1000,set:SA,nm:'w',ms:['put'],help:1,atk:['bite'],every:9,v:'yagum',ev:[[.5,'rush']],say:['이 성벽, 바삭바삭하겠는데?','돌려 끼워서 한 줄을 1로 채우자!']},
 {ch:0,t:'여섯 칸 망루',W:6,hp:58,sp:900,set:SA,nm:'w',ms:['put','rows'],every:9,atk:['rise'],v:'rock',ev:[[.66,'shield'],[.33,'rush']],say:['내 발밑에서 돌이 솟는다! 쿵쾅!','올라온 줄의 빈칸을 읽으면 돼!']},
 {ch:0,t:'열 칸 성문',W:10,hp:75,sp:800,set:SB,nm:'w',ms:['put','rows'],every:8,atk:['bolt','cloud'],v:'storm',ev:[[.7,'rush'],[.35,'shield']],say:['번개 한 방이면 와르르지!','구름에 가려도 식은 보여!']},
 {ch:1,t:'다시 여덟 칸',W:8,hp:65,sp:900,set:SB,nm:'w',ms:['sum'],help:1,every:9,atk:['flip'],v:'witch',ev:[[.66,'key'],[.33,'shield']],say:['성벽을 통째로 뒤집어 줄까?','뒤집힌 모습을 미리 그려 보자!']},
 {ch:1,t:'아홉 칸 돌담',W:9,hp:85,sp:800,set:SB,nm:'w',ms:['sum','put'],every:8,atk:['ice','rise'],v:'owl',ev:[[.7,'key'],[.35,'rush']],say:['돌리기를 꽁꽁 얼려 주겠다!','받은 모양 그대로 끼워 보자!']},
 {ch:1,t:'빙글빙글 탑',W:10,hp:105,sp:700,set:SB,nm:'w',ms:['sum','rows','put'],every:7,atk:['slide','flip','turn'],v:'witch',ev:[[.75,'key'],[.5,'rush'],[.25,'key']],say:['밀고, 뒤집고, 빙그르 돌려 주마!','어떻게 움직여도 넓이는 그대로야!']},
 {ch:2,t:'쌍둥이 돌길',W:8,hp:75,sp:850,set:SB,nm:'eq',ms:['put'],help:1,every:9,atk:['bolt','cloud'],v:'storm',ev:[[.66,'rush'],[.33,'shield']],say:['1/4만큼? 그런 블록은 없는데?','1/4은 2/8과 크기가 같아!']},
 {ch:2,t:'무지개 다리',W:12,hp:100,sp:750,set:SC,nm:'eq',ms:['put','rows','sum'],every:8,atk:['ice','flip','bolt'],v:'owl',ev:[[.7,'key'],[.35,'rush']],say:['이름이 잔뜩이라 얼어붙겠지?','열두 칸으로 바꿔 생각하면 보여!']},
 {ch:2,t:'하늘 꼭대기',W:12,hp:125,sp:650,set:SC,nm:'eq',ms:['sum','put','rows'],every:7,atk:['turn','bolt','ice','rise','bite'],v:'shard',ev:[[.75,'rush'],[.5,'key'],[.25,'shield']],say:['온 세상을 조각조각 내 주마!','조각을 모으면 다시 1이 돼!']},
 {ch:3,t:'무한 성벽',W:12,hp:60,sp:800,set:SC,nm:'eq',ms:['put','sum','rows'],every:8,endless:1,atk:['bite','rise','cloud'],v:'yagum',ev:[[.5,'rush']],say:['끝없이 먹어 주마!','끝없이 쌓아 주지!']}];
const CH=[{t:'1단계',g:'3학년',u:'분수와 소수 · 전체의 몇 분의 몇'},{t:'2단계',g:'4학년',u:'분수의 덧셈과 뺄셈, 평면도형의 이동'},{t:'3단계',g:'5학년',u:'약분과 통분 · 크기가 같은 분수'}];
class Grid{
 constructor(W){this.W=W;this.g=Array.from({length:ROWS+5},()=>Array(W).fill(null))}
 hit(cs,x,y){return cs.some(([a,b])=>{const X=x+a,Y=y+b;return X<0||X>=this.W||Y<0||(Y<this.g.length&&this.g[Y][X])})}
 low(cs,x,y){while(!this.hit(cs,x,y-1))y--;return y}
 sum(r){return this.g[r].reduce((s,c)=>s+!!c,0)}
 full(){const o=[];for(let r=0;r<this.g.length;r++)if(this.sum(r)===this.W)o.push(r);return o}
 top(){for(let r=this.g.length-1;r>=0;r--)if(this.sum(r))return r+1;return 0}
 take(rs){const out=[];for(const r of rs)this.g[r].forEach((c,x)=>c&&out.push({c,x,r}));this.g=this.g.filter((_,i)=>!rs.includes(i));while(this.g.length<ROWS+5)this.g.push(Array(this.W).fill(null));return out}
 rise(hole,w,mk){this.g.pop();this.g.unshift(Array.from({length:this.W},(_,x)=>x>=hole&&x<hole+w?null:mk()))}
 best(){let b=-1,s=0;for(let r=0;r<ROWS;r++){const q=this.sum(r);if(q<this.W&&q>s){s=q;b=r}}return b}
}
const rowsOf=cs=>{const m={};for(const[,y]of cs)m[y]=(m[y]||0)+1;return m};
const turns=k=>{const[n,c]=SH[k],o=[c];for(let i=1;i<4;i++)o.push(turn(o[i-1],n));return o};
function places(G,k){const out=[];turns(k).forEach((cs,t)=>{for(let x=-3;x<G.W+2;x++)if(!G.hit(cs,x,ROWS)){out.push({t,x,y:G.low(cs,x,ROWS),cs})}});return out}
// 자동 풀이: 첫 화면 시범과 난이도 확인에 씁니다
function auto(G,k){let b=null;for(const p of places(G,k)){const on=(x,y)=>G.g[y]&&G.g[y][x]||p.cs.some(([a,c])=>p.x+a===x&&p.y+c===y);let hs=[],holes=0,lines=0,maxh=0;for(let x=0;x<G.W;x++){let h=0;for(let y=ROWS+3;y>=0;y--){if(on(x,y)){if(!h)h=y+1}else if(h)holes++}hs.push(h);maxh=Math.max(maxh,h)}
  for(let y=0;y<ROWS;y++){let f=1;for(let x=0;x<G.W;x++)if(!on(x,y)){f=0;break}lines+=f}const s=hs.reduce((a,h)=>a+h,0)*.51+holes*3.6+hs.slice(1).reduce((a,h,i)=>a+Math.abs(h-hs[i]),0)*.18-lines*7.6*.1*G.W;if(!b||s<b.s)b={...p,s}}return b}
// 칸 수를 분수 이름으로
function fr(S,k,R=Math.random){if(S.nm==='w'||k===S.W)return[k,S.W];const o=[];for(let d=2;d<S.W;d++)if(S.W%d===0&&k*d%S.W===0)o.push([k*d/S.W,d]);return o.length?o[Math.floor(R()*o.length)]:[k,S.W]}
// 주문: 곧 나올 블록으로 반드시 할 수 있는 것만 냅니다
function order(S,G,ks,last,R=Math.random){const pk=a=>a[Math.floor(R()*a.length)];for(let tr=0;tr<12;tr++){const ty=pk(S.ms),k=pk(ks);let m=null;
  if(ty==='sum'){const c=[];for(const p of places(G,k)){const q=rowsOf(p.cs);for(const y in q){const r=p.y+ +y,s=G.sum(r);if(s>0&&s+q[y]<S.W&&r<ROWS)c.push(s+q[y])}}if(c.length){const v=pk([...new Set(c)]);if(S.nm==='w'||gcd(v,S.W)>1||tr>6)m={ty,k:v}}}
  else{const q=rowsOf(pk(turns(k))),v=Object.values(q);if(ty==='put'){const o=v.filter(a=>S.nm==='w'||S.W%a===0||gcd(a,S.W)>1||tr>6);if(o.length)m={ty,k:pk(o)}}else{const a=pk(v),n=v.filter(b=>b===a).length;if(n>1)m={ty,k:a,n}}}
  if(m&&(tr>8||!last||last.ty!==m.ty||last.k!==m.k)){m.f=fr(S,m.k,R);m.left=5;return m}}
 const a=Object.values(rowsOf(SH[ks[0]][1]))[0];return{ty:'put',k:a,f:fr(S,a,R),left:5}}
// 놓은 자리가 주문에 맞는지 봅니다 (sum은 놓은 뒤의 줄 합)
function meets(m,cs,y,sumAfter){const q=rowsOf(cs),v=Object.entries(q);return m.ty==='put'?v.some(([,n])=>n===m.k):m.ty==='rows'?v.filter(([,n])=>n===m.k).length>=m.n:v.some(([r])=>sumAfter(y+ +r)===m.k)}
// 맞춤 돌 카드: 1이 되려면 얼마가 더 필요할까요
function fitCards(S,sum,R=Math.random){const need=S.W-sum,ok=fr(S,need,R),v=need/S.W,out=[{ok:1,f:ok}],seen=[v],add=f=>{const q=f[0]/f[1];if(f[0]>0&&f[1]>1&&q<.999&&out.length<3&&!seen.some(s=>Math.abs(s-q)<1e-9)){seen.push(q);out.push({f})}};
 const c=[fr(S,sum,R),[need,sum],need+1<S.W?fr(S,need+1,R):[0,1],need>1?fr(S,need-1,R):[0,1],need+2<S.W?fr(S,need+2,R):[0,1],[1,2],[1,3]];if(R()<.5)[c[0],c[2]]=[c[2],c[0]];c.forEach(add);for(let i=2;i>0;i--){const j=Math.floor(R()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
// 평면도형의 이동: 시계 방향, 반대 방향, 좌우 뒤집기, 위아래 뒤집기
const OPS={cw:([x,y])=>[y,-x],ccw:([x,y])=>[-y,x],fh:([x,y])=>[-x,y],fv:([x,y])=>[x,-y]},ONM={cw:'시계 방향으로 90° 돌리기',ccw:'시계 반대 방향으로 90° 돌리기',fh:'오른쪽으로 뒤집기',fv:'아래쪽으로 뒤집기'};
const KEYS=[[[0,0],[0,1],[0,2],[1,0]],[[0,0],[0,1],[0,2],[1,2],[1,1]],[[1,0],[1,1],[1,2],[0,1],[2,2]],[[0,0],[0,1],[0,2],[0,3],[1,0]],[[0,0],[0,1],[0,2],[0,3],[1,2]],[[0,0],[0,1],[1,1],[1,2],[1,3]]];
const shape0=c=>{const a=Math.min(...c.map(p=>p[0])),b=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-a,y-b]).sort((p,q)=>p[0]-q[0]||p[1]-q[1])},keyOf=c=>shape0(c).join(';'),op=(c,o)=>shape0(c.map(OPS[o]));
const far2=(a,b)=>{let S=[[a,[]]],seen=new Set([keyOf(a)]);while(S.length){const[c,p]=S.shift();if(keyOf(c)===keyOf(b))return p;for(const o in OPS){const n=op(c,o),k=keyOf(n);if(!seen.has(k)){seen.add(k);S.push([n,[...p,o]])}}}return[]};
// 번개 대결: 크기가 다른 두 수
function duo(ch,R=Math.random){const r=n=>Math.floor(R()*n);for(;;){let a,b;const t=r(3);if(ch===0){if(t===0){const d=[5,6,7,8,9][r(5)];a=[1+r(d-1),d];b=[1+r(d-1),d]}else if(t===1){a=[1,2+r(9)];b=[1,2+r(9)]}else{const x=1+r(9),y=1+r(9);a=[x,10,'0.'+x];b=R()<.5?[y,10,'0.'+y]:[y,10]}}
  else if(ch===1){const d=[6,7,8,9][r(4)],k=2+r(d-2),p=1+r(k-1);a=[k,d,`${Ff(p,d)} + ${Ff(k-p,d)}`];if(R()<.45){const q=1+r(d-1);a=[d-q,d,`1 − ${Ff(q,d)}`]}b=[1+r(d-1),d]}
  else{const D=[2,3,4,6,8,12],d=D[r(6)],e=D[r(6)];if(d===e)continue;a=[1+r(d-1),d];b=[1+r(e-1),e]}
  const v=a[0]/a[1],w=b[0]/b[1];if(Math.abs(v-w)<.04||Math.abs(v-w)>.55)continue;return R()<.5?[a,b]:[b,a]}}
if(typeof module!=='undefined')module.exports={STAGES,Grid,SH,ROWS,places,auto,order,meets,fitCards,turns,rowsOf,fr};
// 분수를 식으로: 칸 수 k를 학년에 맞는 여러 가지 말로 나타냅니다. note는 풀이, ref는 견줄 막대
const EX=[['frac','unit'],['frac','unit'],['dec','frac'],['add','sub'],['sub','add'],['sub','add'],['eqv'],['eqv','big'],['eqv','big','low'],['eqv','big','add']];
const Fh=(n,d)=>n===d?'1':`<span class="fr"><i>${n}</i><i>${d}</i></span>`,Ff=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
function expr(S,i,k,R=Math.random){const W=S.W,pk=a=>a[Math.floor(R()*a.length)];for(let t=0;t<14;t++){const e=pk(EX[i]);
  if(e==='frac')return{e,h:Fh(k,W),note:`${Fh(k,W)}: 똑같이 나눈 ${W}칸 가운데 ${k}칸`,ref:[k,W]};
  if(e==='unit'&&k>1)return{e,h:`${Ff(1,W)}이 ${k}개인`,note:`${Ff(1,W)}이 ${k}개면 ${Fh(k,W)}`,ref:[k,W]};
  if(e==='dec'&&W===10)return{e,h:`0.${k}`,note:`0.${k} = ${Ff(k,10)}, 0.1이 ${k}개`,ref:[k,10]};
  if(e==='add'&&k>1){const a=1+Math.floor(R()*(k-1));return{e,h:`${Ff(a,W)} + ${Ff(k-a,W)}`,note:`${Ff(a,W)} + ${Ff(k-a,W)} = ${Fh(k,W)}`,ref:[k,W]}}
  if(e==='sub'&&k<W){const a=R()<.45?W:k+1+Math.floor(R()*(W-k)),b=a-k;return{e,h:`${Fh(a,W)} − ${Ff(b,W)}`,note:`${a===W?`1 − ${Ff(b,W)} = `:''}${Ff(a,W)} − ${Ff(b,W)} = ${Fh(k,W)}`,ref:[k,W]}}
  const q=fr({nm:'eq',W},k,R);
  if(e==='eqv'&&q[1]!==W){const m=W/q[1];return{e,h:Ff(...q),note:`${Ff(...q)} = <span class="fr"><i>${q[0]}×${m}</i><i>${q[1]}×${m}</i></span> = ${Ff(k,W)}`,ref:q}}
  if(e==='low'&&q[1]!==W){const m=W/q[1];return{e,h:`${Ff(k,W)}`,note:`${Ff(k,W)} = <span class="fr"><i>${k}÷${m}</i><i>${W}÷${m}</i></span> = ${Ff(...q)}`,ref:q}}
  if(e==='big'&&q[1]!==W&&k>1){const c=[];for(let j=Math.max(1,k-3);j<k;j++){const z=fr({nm:'eq',W},j,R);if(z[1]!==W&&z[1]!==q[1])c.push([j,z])}if(c.length){const[j,z]=pk(c),two=R()<.5?[q,z]:[z,q];return{e,h:`${Ff(...two[0])}, ${Ff(...two[1])} 중 큰`,note:`${Ff(...q)} = ${Ff(k,W)}, ${Ff(...z)} = ${Ff(j,W)}. ${Ff(...q)}${'2459'.includes(String(q[0]).slice(-1))?'가':'이'} 더 커요`,ref:q}}}
 }return{e:'frac',h:Fh(k,W),note:`${Fh(k,W)}: 똑같이 나눈 ${W}칸 가운데 ${k}칸`,ref:[k,W]}}
if(typeof module!=='undefined')Object.assign(module.exports,{expr,EX});
if(typeof module!=='undefined')Object.assign(module.exports,{OPS,KEYS,op,keyOf,far2,duo});
