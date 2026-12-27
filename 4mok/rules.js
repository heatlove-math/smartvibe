// 수학 규칙(나머지, 분수)과 컴퓨터의 생각
const F=(n,d)=>({n,d}),gcd=(a,b)=>b?gcd(b,a%b):a,red=(n,d)=>{const g=gcd(n,d);return F(n/g,d/g)};
const fh=f=>f.d?`<span class="fr"><i>${f.n}</i><i>${f.d}</i></span>`:`${f.n??f}`;
const josa=(n,a,b)=>[0,1,3,6,7,8].includes(n%10)?a:b; // 숫자 읽을 때 받침
const ro=n=>[0,3,6].includes(n%10)?'으로':'로';
const RULES=[
 {id:'r6',n:'나머지: 6으로 나누기',k:'r',N:6,max:59},{id:'r7',n:'나머지: 7로 나누기',k:'r',N:7,max:69},{id:'r8',n:'나머지: 8로 나누기',k:'r',N:8,max:79},{id:'r9',n:'나머지: 9로 나누기',k:'r',N:9,max:89},{id:'r7b',n:'나머지: 세 자리 수를 7로 나누기',k:'r',N:7,max:399,min:100},
 {id:'f8s',n:'분수: 분모가 같은 덧셈·뺄셈 (4학년)',k:'f',N:7,D:8,lo:1,pool:[1,2,3,4,5,6,7].map(k=>F(k,8)),raw:1},
 {id:'f8',n:'분수: 분모가 2, 4, 8인 덧셈·뺄셈 (5학년)',k:'f',N:7,D:8,lo:1,pool:[F(1,2),F(1,4),F(3,4),F(1,8),F(3,8),F(5,8),F(7,8)]},
 {id:'f12',n:'분수: 분모가 2, 3, 4, 6, 12인 덧셈·뺄셈 (5학년)',k:'f',N:7,D:12,lo:2,pool:[F(1,2),F(1,3),F(2,3),F(1,4),F(3,4),F(1,6),F(5,6),F(1,12),F(5,12),F(7,12),F(11,12)]}];
const ruleOf=id=>RULES.find(r=>r.id===id);
const val=(R,f)=>f.n*R.D/f.d;
const labelOf=(R,c,dup)=>{if(R.k==='r')return{n:c};const v=c+R.lo,f=R.raw?F(v,R.D):red(v,R.D);return dup?F(f.n*2,f.d*2):f};
// 식의 결과가 가리키는 줄 (없으면 -1)
const colOf=(R,e)=>{if(R.k==='r')return e.a%R.N;const v=e.op==='+'?val(R,e.a)+val(R,e.b):Math.abs(val(R,e.a)-val(R,e.b)),c=v-R.lo;return c>=0&&c<R.N?c:-1};
// 손에 든 카드로 만들 수 있는 식 모두
const exps=(R,h)=>{const o=[];if(R.k==='r')h.forEach((a,i)=>o.push({a,ix:[i]}));else for(let i=0;i<h.length;i++)for(let j=i+1;j<h.length;j++)for(const op of['+','−']){const[x,y]=val(R,h[i])>=val(R,h[j])?[i,j]:[j,i];o.push({a:h[x],b:h[y],op,ix:[x,y]})}return o.map(e=>({...e,c:colOf(R,e)})).filter(e=>e.c>=0)};
const card=(R,hard)=>R.k==='f'?pick(R.pool):(()=>{const lo=R.min||R.N+1,hi=hard&&!R.min?Math.max(99,R.max*2):hard?999:R.max;return lo+rnd(hi-lo+1)})();
const same=(a,b)=>a&&b&&(a.d?a.n===b.n&&a.d===b.d:a===b);
// 빈자리를 새 카드로 채웁니다: 만들 수 있는 줄이 충분하고, 때로는 꼭 필요한 줄도 들어오게 합니다
function deal(R,hand,open,need,hard){const n=R.k==='r'?3:4,base=hand.length?hand:Array(n).fill(null);let best=null;const min=Math.min(open.length,R.k==='r'?3:4);
 for(let t=0;t<260;t++){const h=(t<130?base:Array(n).fill(null)).map(x=>x||0);for(let i=0;i<n;i++)if(!h[i]){let c,k=0;do c=card(R,hard);while(h.some(x=>same(x,c))&&k++<20);h[i]=c}
  const s=new Set(exps(R,h).map(e=>e.c).filter(c=>open.includes(c))),q=s.size+(need.length&&need.some(c=>s.has(c))?5:0);if(!best||q>best.q)best={q,h};if(s.size>=min&&(!need.length||need.some(c=>s.has(c))))break}
 return best.h}
/* ----- 풀이 ----- */
const eq=(R,e)=>R.k==='r'?`${e.a} ÷ ${R.N} = ${Math.floor(e.a/R.N)} … ${e.a%R.N}`:`${fh(e.a)} ${e.op} ${fh(e.b)} = ${fh(resOf(R,e))}`;
const resOf=(R,e)=>{const v=e.op==='+'?val(R,e.a)+val(R,e.b):val(R,e.a)-val(R,e.b);return R.raw?F(v,R.D):v%R.D===0?v/R.D:red(v,R.D)};
function why(R,e){if(R.k==='r'){const q=Math.floor(e.a/R.N),r=e.a%R.N;return`${R.N} × ${q} = ${R.N*q}<br>${e.a} − ${R.N*q} = <b style="color:#d2361c">${r}</b>`}
 const a=val(R,e.a),b=val(R,e.b),v=e.op==='+'?a+b:a-b,x=F(v,R.D),y=resOf(R,e);return(e.a.d===R.D&&e.b.d===R.D?'':`${fh(e.a)} ${e.op} ${fh(e.b)} = `)+`${fh(F(a,R.D))} ${e.op} ${fh(F(b,R.D))} = ${fh(x)}`+(y.d===R.D&&y.n===v?'':` = ${fh(y)}`)}
// 그림 풀이: 나머지는 묶음 구슬, 분수는 칸 막대
function art(R,e){if(R.k==='r'){const q=Math.floor(e.a/R.N),r=e.a%R.N,N=R.N;if(q<=11){const s=16,g=(x,y,n,c)=>[...Array(n)].map((_,i)=>`<circle cx="${x+i*s+8}" cy="${y+8}" r="6" fill="${c}"/>`).join('');const two=q>5,rows=two?Math.ceil(q/2):q,w=N*s+8,full=two?w*2+8:w,H=rows*21+(r?26:4);let o='';for(let i=0;i<q;i++){const x=two&&i>=rows?w+8:0,y=(i%Math.max(1,rows))*21;o+=`<rect x="${x+1}" y="${y+1}" width="${w-4}" height="17" rx="8" fill="#d7f0ec"/>`+g(x+3,y+1.5,N,'#0b8f86')}if(r)o+=g(3,rows*21+6,r,'#ee4a2e')+`<text x="${r*s+10}" y="${rows*21+20}" font-family="Jua" font-size="14" fill="#d2361c">나머지 ${r}</text>`;return`<svg class="art" viewBox="-4 -4 ${Math.max(full,r*s+80)+8} ${H+8}">${o}</svg>`}
  const t=Math.floor(q/10)*10,u=q-t,w=[[t,'#0b8f86'],[u,'#1b7fe0']].filter(z=>z[0]);let x=0,o='';for(const[k,c]of w){const L=k*N/e.a*270;o+=`<rect x="${x}" y="24" width="${L}" height="40" rx="6" fill="${c}"/><text x="${x+L/2}" y="16" text-anchor="middle" font-family="Jua" font-size="13">${N}×${k}=${N*k}</text>`;x+=L}const L=Math.max(8,r/e.a*270);if(r)o+=`<rect x="${x+2}" y="24" width="${L}" height="40" rx="4" fill="#ee4a2e"/><text x="${Math.min(262,x+L/2)}" y="82" text-anchor="middle" font-family="Jua" font-size="14" fill="#d2361c">${r}</text>`;return`<svg class="art" viewBox="-6 0 292 92">${o}</svg>`}
 const D=R.D,a=val(R,e.a),b=val(R,e.b),W=280/D,bar=(y,f)=>[...Array(D)].map((_,i)=>`<rect x="${i*W+1}" y="${y}" width="${W-2}" height="34" rx="4" ${f(i)}/>`).join(''),no='fill="#f3e8d6"';
 if(e.op==='+'){const two=a+b>D;return`<svg class="art" viewBox="-4 0 288 ${two?92:50}">${bar(6,i=>i<a?'fill="#ee4a2e"':i<a+b?'fill="#1b7fe0"':no)}${two?bar(48,i=>i+D<a+b?'fill="#1b7fe0"':no):''}</svg>`}
 return`<svg class="art" viewBox="-4 0 288 50">${bar(6,i=>i<a-b?'fill="#ee4a2e"':i<a?'fill="#ffd2c6" stroke="#ee4a2e" stroke-width="2" stroke-dasharray="4 3"':no)}${[...Array(b)].map((_,i)=>`<path d="M${(a-b+i)*W+6} 12l${W-12} 22m0-22l-${W-12} 22" stroke="#ee4a2e" stroke-width="3"/>`).join('')}</svg>`}
// 거꾸로 묻기: 원하는 줄에 맞는 수 찾기
function inverse(R,c){if(R.k==='r'){for(let t=0;t<200;t++){const T=(2+rnd(6))*10,ds=shuffle4([...Array(10).keys()]),ok=ds.filter(d=>(T+d)%R.N===c),no=ds.filter(d=>(T+d)%R.N!==c);if(!ok.length)continue;const a=ok[0];return{q:`${T/10}□ ÷ ${R.N}의 나머지가 ${c}${josa(c,'이','가')} 되려면 □는?`,a:''+a,o:shuffle4([a,...no.slice(0,3)]).map(x=>({v:''+x,h:x})),w:`${T+a} ÷ ${R.N} = ${Math.floor((T+a)/R.N)} … ${c}`}}}
 const v=c+R.lo,P2=R.pool.filter(f=>val(R,f)!==v),f=pick(P2),x=val(R,f),plus=x<v,z=Math.abs(v-x),s=n=>R.raw?F(n,R.D):red(n,R.D),o=new Set([z]);while(o.size<4)o.add(1+rnd(R.D-1));const L=s(v);
 return{q:`${fh(f)} ${plus?'+':'−'} □ = ${fh(L)}`,a:''+z,o:shuffle4([...o]).map(n=>({v:''+n,h:fh(s(n))})),w:`${fh(F(x,R.D))} ${plus?'+':'−'} ${fh(F(z,R.D))} = ${fh(F(v,R.D))}`}}
const shuffle4=a=>{a=[...a];for(let i=a.length;i-->1;){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* ----- 4목 판정과 컴퓨터 ----- */
const DIR=[[1,0],[0,1],[1,1],[1,-1]];
const at=(g,c,r)=>g[c]?g[c][r]:undefined;
function lineAt(g,p){for(let c=0;c<g.length;c++)for(let r=0;r<g[c].length;r++)if(g[c][r]===p)for(const[x,y]of DIR){let k=1;while(k<4&&at(g,c+x*k,r+y*k)===p)k++;if(k===4)return[0,1,2,3].map(i=>[c+x*i,r+y*i])}return null}
function madeBy(g,c){const r=g[c].length-1,p=g[c][r];for(const[x,y]of DIR){let n=1;for(const s of[1,-1])for(let k=1;k<4&&at(g,c+x*k*s,r+y*k*s)===p;k++)n++;if(n>=4)return true}return false}
const wins=(g,p,open)=>open.filter(c=>{g[c].push(p);const w=madeBy(g,c);g[c].pop();return w});
function score(g,p){let s=0;const N=g.length;for(let c=0;c<N;c++)for(let r=0;r<6;r++)for(const[x,y]of DIR){const c3=c+x*3,r3=r+y*3;if(c3>=N||r3<0||r3>5)continue;let a=0,b=0;for(let k=0;k<4;k++){const q=at(g,c+x*k,r+y*k);if(q===p)a++;else if(q===1-p)b++}if(!b)s+=[0,1,6,28,0][a];else if(!a)s-=[0,1,6,30,0][b]}return s}
function nega(g,p,d,al,be){let any=false,best=-1e9;const N=g.length;for(let i=0;i<N;i++){const c=(N>>1)+(i%2?-1:1)*((i+1)>>1);if(!g[c]||g[c].length>5)continue;any=true;g[c].push(p);const v=madeBy(g,c)?9000+d:d<=1?score(g,p):-nega(g,1-p,d-1,-be,-al);g[c].pop();if(v>best)best=v;if(v>al)al=v;if(al>=be)break}return any?best:0}
const rate=(g,p,c,d)=>{g[c].push(p);const v=madeBy(g,c)?9999:d<=0?score(g,p):-nega(g,1-p,d,-1e9,1e9);g[c].pop();return v};
