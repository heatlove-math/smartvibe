const INST={"mar@261.63":[0.3,1.099],"mar@523.25":[1.4589,1.1],"mar@1046.50":[2.6186,1.1],"bell@523.25":[3.7784,1.496],"bell@1046.50":[5.3344,1.498],"bell@2093.00":[6.8927,1.5],"vib@261.63":[8.4524,1.5],"vib@523.25":[10.0124,1.5],"plk@261.63":[11.5724,0.899],"plk@523.25":[12.5315,0.9],"ep@130.81":[13.4913,1.1],"ep@261.63":[14.6511,1.099],"bra@261.63":[15.8098,0.995],"bra@523.25":[16.8644,0.998],"lead@523.25":[17.922,0.898],"tom@65.41":[18.8801,1.1],"ok1":[20.0398,1.38],"ok2":[21.4797,1.38],"ok3":[22.9196,1.359],"ok4":[24.3391,1.45],"bad":[25.849,0.92],"win":[26.829,3.23],"mid":[30.1189,1.699],"lose":[31.878,2.338],"coin":[34.276,1.223],"jump":[35.5593,0.395],"go":[36.0139,1.3],"tick":[37.3735,0.32],"tick2":[37.7535,0.32],"tap":[38.1335,0.32],"big":[38.5132,0.719],"back":[39.2926,0.519],"up":[39.872,1.399],"crs":[41.3314,2.1],"roll":[43.4914,1.015],"step1":[44.566,0.073],"step2":[44.699,0.13],"step3":[44.8887,0.053],"lnd":[45.0022,0.115],"hit":[45.1773,0.199],"hit2":[45.4361,0.356],"boom":[45.8521,0.748],"boom2":[46.6605,1.155],"whs":[47.876,0.6],"whs2":[48.536,0.6],"pop":[49.196,0.157],"pop2":[49.4128,0.232],"boing":[49.7044,0.753],"splash":[50.5174,0.639],"spray":[51.2167,0.36],"clap":[51.6368,2.4],"siren":[54.0968,2.4],"cash":[56.5568,0.999],"chop":[57.6161,0.474],"slice":[58.15,0.323],"plate":[58.5331,0.151],"laser":[58.7439,0.235],"zap":[59.0388,0.665],"metal":[59.7637,0.143],"wood":[59.9667,0.141],"glass":[60.1676,0.259],"clank":[60.4861,0.235],"page":[60.781,0.392],"card":[61.2326,0.119],"magic":[61.4117,1.4],"gear":[62.8717,0.7],"thr":[63.6316,1.0],"bub":[64.6916,0.999],"door":[65.7509,0.512],"horn":[66.3229,0.69]};
{
let CX=null,VS=null;const C0={},$=i=>CX&&CX.m[i]||document.getElementById(i),
  grab=o=>{o.G=G;o.HW=HW;o.NL=NL;o.lanes=lanes;o.rows=rows;o.roadG=roadG;o.lineT=lineT;o.lw=lw;o.X0=X0;o.band=band;o.roadK=roadK;o.bandKey=bandKey;o.sayT=sayT},
  put=o=>{G=o.G;HW=o.HW;NL=o.NL;lanes=o.lanes;rows=o.rows;roadG=o.roadG;lineT=o.lineT;lw=o.lw;X0=o.X0;band=o.band;roadK=o.roadK;bandKey=o.bandKey;sayT=o.sayT},
  use=c=>{if(c===CX)return;grab(CX||C0);CX=c;put(c||C0)},as=(c,f)=>{const o=CX;use(c);try{return f()}finally{use(o)}},
  setTimeout=(f,ms)=>{const c=CX;return window.setTimeout(()=>{if(c){if(!c.dead)as(c,f)}else as(null,f)},ms)},fever=on=>(CX?CX.el:document.body).classList.toggle('fever',on),split=()=>VS&&VS.split,
  T=window.THREE,$$=s=>[...document.querySelectorAll(s)],ri=n=>Math.floor(Math.random()*n),pick=a=>a[ri(a.length)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LC=['#ff4f78','#1fd6a0','#2f9dff','#a974ff'],LD=['#a81743','#078560','#0b57b0','#5c2bb8'],ZC=['coral','mint','sky','lilac'],USE={2:[0,2],3:[0,1,2],4:[0,1,2,3]},GOLD='#ffd23f',MISS='#ff9db5';
const KEYS={2:['F','J'],3:['F',' ','J'],4:['D','F','J','K']};
/* ---------- 수학 ---------- */
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const jo=(n,a,b)=>n+('013678'.includes(String(n).slice(-1))?a:b),eun=n=>jo(n,'은','는'),i_=n=>jo(n,'이','가');
const nd=x=>typeof x==='number'?[1,x]:x.split('/').map(Number),val=x=>{const[n,d]=nd(x);return n/d},den=x=>nd(x)[1];
const fr=x=>{const[n,d]=nd(x);return n===d?'1':`<span class="fr"><i>${n}</i><i>${d}</i></span>`},jf=(x,a,b)=>fr(x)+jo(nd(x)[0]===nd(x)[1]?1:nd(x)[0],a,b).replace(/^\d+/,''),sum=a=>a.map(fr).join(' + ');
const LEVEL=[{n:2,t:'쉬움',s:[[2,3],[3,4],[2,5],[4,6],[6,9],[3,7]]},{n:3,t:'보통',s:[[2,3,4],[3,4,6],[2,3,5],[2,4,5],[4,6,8]]},{n:4,t:'어려움',s:[[2,3,4,6],[3,4,6,8],[2,3,5,6],[2,3,4,5]]}];
const DIV=[[[6,8],[8,12],[12,18],[10,15],[16,24],[18,27]],[[6,8,12],[12,18,24],[8,12,20],[15,20,30]],[[6,8,12,18],[12,18,24,30],[8,12,16,20]]];
const SPEED=[['아주 느리게',38],['느리게',48],['보통',60],['빠르게',76],['아주 빠르게',94]],HINT=['처음만','계속','없음'],CAT=['동요','세계·우리 노래','클래식'];
const Z=Zodiac.LIST,TH={};
/* 한 마디(1)를 단위분수로 나누는 모든 방법 가운데 하나 */
function compose(set,max=6){const U=set.map(den).reduce(lcm),u=x=>Math.round(val(x)*U);for(let k=0;k<300;k++){let r=U;const a=[];while(r>0&&a.length<max){const c=set.filter(x=>u(x)<=r);if(!c.length)break;const p=pick(c),e=pick(c),d=u(p)>u(e)?p:e;a.push(d);r-=u(d)}if(r===0)return a}const m=set.find(x=>nd(x)[0]===1)||set[0];return Array(den(m)).fill(m)}
/* 분수 비트의 네 가지 배움 */
const LES=[{t:'크기 느끼기',s:[['1/2 1/4','1/3 1/6','1/2 1/6','1/4 1/8'],['1/1 1/2 1/4','1/2 1/4 1/8','1/2 1/3 1/6'],['1/1 1/2 1/4 1/8','1/1 1/2 1/3 1/6','1/2 1/3 1/4 1/6']],i:['분수만큼 꾹!','클수록 길게, 작을수록 짧게']},
{t:'조각 세기',s:[['1/3 2/3','1/4 3/4','1/4 2/4'],['1/4 2/4 3/4','1/6 2/6 3/6','1/6 2/6 4/6'],['1/6 2/6 3/6 4/6','1/8 2/8 3/8 4/8']],i:['조각이 몇 개일까?','세어 보고 맞는 분수를 꾹']},
{t:'1 채우기',s:[['1/4 3/4','1/3 2/3','1/2 1/4'],['1/4 2/4 3/4','1/2 1/3 1/6','1/6 2/6 4/6'],['1/6 2/6 3/6 4/6','1/2 1/3 1/4 1/6']],i:['모두 더하면 1!','□에 들어갈 분수를 꾹']},
{t:'같은 크기',s:[['1/2 1/4','1/2 1/3','1/3 2/3'],['1/2 1/4 3/4','1/2 1/3 1/6','1/3 2/3 1/6'],['1/2 1/3 2/3 1/6','1/2 1/4 3/4 1/8']],i:['모양은 달라도 같아요','크기가 같은 분수를 꾹']}].map(l=>({...l,s:l.s.map(v=>v.map(q=>q.split(' ')))}));
/* ---------- 저장 ---------- */
let S={mode:0,song:0,lv:0,set:[[1,0,0],[0,0,0]],sp:1,hint:0,dv:0,ord:1,ds:[1,0,0],les:0,fs:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],sync:0,cast:['tiger','rabbit','dragon','monkey'],best:{},st:{p:0,c:0},dn:2,dk:['tiger','rabbit','dragon','monkey'],neon:1,nick:null,lite:0};
try{const o=JSON.parse(localStorage.getItem('sibiji-beat')||localStorage.getItem('baesu-beat-2')||'{}');for(const k of['mode','song','lv','sp','hint','les','fs','dv','ord','ds','sync','cast','st','dn','dk','neon','nick','lite'])if(o[k]!=null)S[k]=o[k];if(o.mode!=null){S.set=o.set;S.best=o.best}else S.song=0}catch(e){}
{const cl=(v,m,d=0)=>Number.isInteger(v)&&v>=0&&v<=m?v:d;S.mode=cl(S.mode,1);S.song=cl(S.song,SONGS.length-1);S.lv=cl(S.lv,2);S.les=cl(S.les,3);S.sp=cl(S.sp,4,1);S.hint=cl(S.hint,2);S.dv=cl(S.dv,1);S.ord=cl(S.ord,1,1);S.ds=[0,1,2].map(i=>cl((S.ds||[])[i],DIV[i].length-1));S.sync=Math.max(-300,Math.min(400,+S.sync||0));if(!S.best||typeof S.best!=='object')S.best={};
  if(!Array.isArray(S.set))S.set=[];S.set[0]=[0,1,2].map(i=>cl((S.set[0]||[])[i],LEVEL[i].s.length-1));if(!Array.isArray(S.fs))S.fs=[];S.fs=LES.map((l,k)=>[0,1,2].map(i=>cl((S.fs[k]||[])[i],l.s[i].length-1)));
  const c=(Array.isArray(S.cast)?S.cast:[]).filter((x,i,a)=>Z.some(z=>z.id===x)&&a.indexOf(x)===i);S.cast=c.concat(['tiger','rabbit','dragon','monkey'].filter(x=>!c.includes(x))).slice(0,4);const d=(Array.isArray(S.dk)?S.dk:[]).filter((x,i,a)=>Z.some(z=>z.id===x)&&a.indexOf(x)===i);S.dk=d.concat(Z.map(z=>z.id).filter(x=>!d.includes(x))).slice(0,4);S.dn=[2,3,4].includes(S.dn)?S.dn:2;S.st={p:+(S.st&&S.st.p)||0,c:+(S.st&&S.st.c)||0}}
const save=()=>{try{localStorage.setItem('sibiji-beat',JSON.stringify(S))}catch(e){}};
const sets=()=>S.mode?LES[S.les].s[S.lv]:S.dv?DIV[S.lv]:LEVEL[S.lv].s,si=()=>S.mode?S.fs[S.les][S.lv]:S.dv?S.ds[S.lv]:S.set[0][S.lv],setSi=i=>{if(S.mode)S.fs[S.les][S.lv]=i;else if(S.dv)S.ds[S.lv]=i;else S.set[0][S.lv]=i},nums=()=>sets()[si()],bk=(q=nums())=>S.mode+'/'+(S.mode?S.les+'/':S.dv?'d/':'')+q.join('.');

/* ---------- 소리 ---------- */
let ac,out,noise,buf,off=0,pv,stuck=false;const live=()=>ac&&ac.state==='running';
/* 깨우기를 기다리되, 답이 없으면 그냥 간다 */
const wake=f=>{let d=0;const go=()=>{if(!d){d=1;f()}};try{ac.resume().then(go,go)}catch(e){}setTimeout(go,450)};
function audio(){
  if(ac&&!stuck){ac.resume().catch(()=>{});return}
  if(ac){try{ac.close()}catch(e){}pv=null}stuck=false;
  ac=new(window.AudioContext||window.webkitAudioContext)();
  const c=ac.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=4;out=ac.createGain();out.gain.value=.9;out.connect(c);c.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  ac.resume().catch(()=>{});if(buf)return;
  fetch('inst.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>{
    const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate*.3);let i=0;while(i<n&&Math.abs(d[i])<.35)i++;off=i<n?i/b.sampleRate-.05:0;buf=b}).catch(()=>{});
}
const IN={};Object.keys(INST).forEach(k=>{const[n,f]=k.split('@');(IN[n]||(IN[n]=[])).push({t:INST[k][0],l:INST[k][1],f:+f||0})});
const hz=m=>440*2**((m-69)/12);
function tone(type,f,t,dur,g,to,dst=out,tt=.1){if(!live())return;const s=ac.createOscillator(),v=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+tt);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.005);v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(v);v.connect(dst);s.start(t);s.stop(t+dur+.02)}
function hiss(t,dur,g,f,dst=out,type='highpass'){if(!live())return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();s.buffer=noise;q.type=type;q.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(q);q.connect(v);v.connect(dst);s.start(t,Math.random()*.4);s.stop(t+dur)}
function play(k,t,v=1,m=0,d=9,dst=out){if(!live())return;
  const L=IN[k];if(!buf||!L){if(m)tone('triangle',hz(m),t,Math.min(.7,d+.2),v*.28,0,dst);return}
  const f=m?hz(m):0;let s=L[0];if(f)L.forEach(q=>{if(Math.abs(Math.log(q.f/f))<Math.abs(Math.log(s.f/f)))s=q});
  const n=ac.createBufferSource(),g=ac.createGain(),rt=f&&s.f?f/s.f:1,l=Math.min(s.l/rt,d+.12);n.buffer=buf;n.playbackRate.value=rt;
  g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+Math.max(0,l-.09));g.gain.linearRampToValueAtTime(0,t+l);n.connect(g);g.connect(dst);n.start(t,s.t+off,l*rt+.02)}
const chAt=(s,b)=>s.chd[Math.floor(((b%s.len)+s.len)%s.len/s.cb)];
function beatSnd(s,b,t,sb,dst,mel,hot){
  const L=s.len,p=((b%L)+L)%L,c=mel?chAt(s,b):s.chd[0],k=((b%s.m)+s.m)%s.m,d=sb;
  if(k===0){tone('sine',135,t,.24,.62,44,dst);play('plk',t,.55,c[0]-12,.9*d,dst)}
  else if(s.m===4&&k===2||s.m===2){hiss(t,.12,.2,1800,dst,'bandpass');play('plk',t,.4,c[2]-12,.8*d,dst)}
  hiss(t,.035,.06,8000,dst);hiss(t+d/2,.05,.08,7600,dst);
  if(hot){hiss(t,.09,.2,2400,dst,'bandpass');hiss(t+d/4,.03,.07,9000,dst);hiss(t+d*.75,.03,.07,9000,dst);play('tom',t+d/2,.3,40,.4,dst)}
  if(k>0||s.m===2)c.forEach(m=>play('ep',t+(s.m===3?0:d/2),.13,m+12,.45*d,dst));
  if(k===0)c.forEach(m=>play('ep',t,.12,m,1.6*d,dst));
  if(mel||s.pk&&b<0&&b>=-Math.ceil(s.pk))for(const e of s.ev)if(e.t>=p-1e-6&&e.t<p+1-1e-6){if(b<0&&e.t<L-s.pk-1e-6)continue;const u=t+(e.t-p)*d,md=dst.mel||dst;play(s.lead,u,s.lead==='bra'?.5:.72,e.m,e.d*d*.95,md);if(s.top&&(hot||Math.floor(b/L)%2))play(s.top,u,.26,e.m+12,e.d*d,md)}
}
/* 맞음·틀림 소리 */
/* 노래 b박에서 울리고 있는 가락 음 (쉬는 곳이면 화음의 음) */
function melAt(b){const s=G.song,p=((b%s.len)+s.len)%s.len;let e=null;for(const x of s.ev)if(x.t<=p+1e-6&&p<x.t+x.d-1e-6&&(!e||x.t>e.t||x.t===e.t&&x.m>e.m))e=x;return e?{m:e.m,d:Math.max(.5,e.t+e.d-p)}:{m:chAt(s,b)[0]+12,d:1}}
const songB=q=>(q?q.at/G.spb-G.lead:Math.max(0,now()/G.spb-G.lead))*G.k;
/* 조금 일찍 눌러도 소리는 노래의 박에 맞춰 난다 */
const onBeat=q=>{const t=ac.currentTime;return q&&!G.dead?Math.max(t,Math.min(t+.34,G.t0+q.at)):t};
function padSnd(h,ok,perf,q){if(!G||!live())return;const t=ok?onBeat(q):ac.currentTime,b=songB(q),c=chAt(G.song,Math.max(0,b));
  tone('sine',150+h*30,t,.16,ok?.42:.3,60+h*10);hiss(t,.025,.13,3000);if(!ok)return;
  const n=melAt(b),d=n.d*G.sb,first=q.w.filter(x=>q.s[x]>0||q.on===x).length<2,m=first?n.m:c[h%3]+12,late=t-(G.t0+q.at)>.05&&!G.dead,v=late?.42:1;
  if(!G.F){const g=G.gain.mel.gain;g.cancelScheduledValues(ac.currentTime);g.setTargetAtTime(1.2,ac.currentTime,.012);g.setTargetAtTime(.5,t+Math.min(1.1,Math.max(.3,d)),.08)}
  play(G.song.lead,t,(first?(G.song.lead==='bra'?.6:.85):.5)*v,m,Math.max(.25,d));play('bell',t,first?.3:.18,m+12,Math.min(1,d));if(perf)hiss(t,.16,.04,9000)}
/* 노래의 화음으로 차르르 */
function arp(n,v=.32,g=.055){if(!live())return;const t=ac.currentTime,c=G?chAt(G.song,Math.max(0,songB())):[48,52,55];for(let i=0;i<n;i++)play('bell',t+i*g,v,c[i%3]+24+12*Math.floor(i/3),1)}
const meetSnd=()=>{const t=ac.currentTime;play('crs',t,.5);play('boom',t,.4);play('clap',t+.1,.45);arp(5)};
function badSnd(){const t=ac.currentTime;play('bad',t,.5);tone('sawtooth',150,t,.28,.13,55,out,.25);muffle(.55)}
function missSnd(){play('whs2',ac.currentTime,.4);tone('sine',180,ac.currentTime,.25,.2,70,out,.22);muffle(.4)}
const muffle=d=>{if(!G||!G.lp||split())return;const f=G.lp.frequency,t=ac.currentTime;f.cancelScheduledValues(t);f.setValueAtTime(420,t);f.setValueAtTime(420,t+d*.5);f.exponentialRampToValueAtTime(20000,t+d+.25)};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function stopPv(){if(pv){pv.gain.setTargetAtTime(0,ac.currentTime,.04);const p=pv;setTimeout(()=>p.disconnect(),300);pv=null}}
let pvT=0;function preview(wait=.08){clearTimeout(pvT);if(!ac)return;stopPv();if(!buf){pvT=setTimeout(()=>(mode==='title'||mode==='lobby')&&preview(),500);return}const s=SONGS[S.song],sb=60/s.ideal;pv=ac.createGain();pv.gain.value=.8;pv.connect(out);const t=ac.currentTime+wait,n=s.m===3?24:32;for(let i=0;i<n;i++)beatSnd(s,i,t+i*sb,sb,pv,true)}

/* ---------- 3D ---------- */
let R;try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})}catch(e){}
if(!R){$('enter').textContent='이 브라우저에서는 열 수 없어요';$('enter').disabled=true;$('promo').insertAdjacentHTML('beforeend','<p style="text-align:center;margin-top:12px">크롬이나 사파리 최신판에서 열어 주세요.</p>');throw Error('no webgl')}
const RAW=R,pr0=R.setPixelRatio.bind(R);let prV=1;R.setPixelRatio=v=>{prV=v;pr0(S.lite?Math.max(.6,v*.62):v)};Figs.init(R);R=Zodiac.Gfx.wrap(T,R);RAW.shadowMap.enabled=true;RAW.shadowMap.type=T.PCFSoftShadowMap;const V=Zodiac.getV();
const sc=new T.Scene();sc.background=new T.Color('#14163c');sc.fog=new T.Fog(0x14163c,40,95);
const cam=new T.PerspectiveCamera(50,1,.1,200),C=c=>new T.Color(c);
sc.userData.hemi=new T.HemisphereLight(0xffffff,0x6a6ab8,.7);sc.add(sc.userData.hemi);const sun=new T.DirectionalLight(0xffffff,.55);sun.position.set(-8,16,-10);sun.target.position.set(0,0,-28);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-17,right:17,top:13,bottom:-12,near:1,far:48});sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;sc.add(sun,sun.target);
const O=new T.Object3D(),bas=(c,o={})=>new T.MeshBasicMaterial({color:C(c),...o}),addm=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const tex=(w,h,f)=>{const t=V.canvasTex(w,h,f);t.anisotropy=8;return t};
const AD={transparent:true,blending:T.AdditiveBlending,depthWrite:false};
const up=tex(8,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#000');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,8,128)});
/* 배경 세 가지: 낮의 들판 섬(동요) · 노을 섬(세계) · 별밤 섬(클래식) */
Object.assign(Zodiac.Gfx.ENV.title,{top:0x2f8bff,mid:0x8fd8ff,bot:0xcfeaff,disc:0,cloud:0});Object.assign(Zodiac.Gfx.ENV.lobby,{top:0x4a3aa8,mid:0xff9a8a,bot:0xffc0a0,disc:0,cloud:0});Zodiac.Gfx.ENV.neon={...Zodiac.Gfx.ENV.bell,top:0x0b0630,mid:0x4b1c9c,bot:0xb03bc0,disc:0,cloud:0};
const ENV=[{e:'title',gr:0x5fc46f,gs:0x3f9f58,ri:'#ffffff',eq:['#ffb648','#ff7f9f'],bm:.015},{e:'lobby',gr:0x3fae98,gs:0x2b8a78,ri:'#ffd23f',eq:['#ffe08a','#ff6f9f'],bm:.05},{e:'bell',gr:0x5a49b8,gs:0x3f318f,ri:'#ffd23f',eq:['#7fd6ff','#d08aff'],bm:.1},{e:'neon',gr:0,gs:0,ri:'#35e6ff',eq:['#35e6ff','#ff4fd0'],bm:.17}];
const want=i=>{if(!places[i]){land.add((places[i]=Place.build(i)).g);places[i].g.visible=false}return places[i]};
/* 공연장은 처음 보일 때 짓고, 그 뒤로는 갈아 끼우기만 한다 */
const lin=c=>C(c).convertSRGBToLinear(),land=new T.Group(),places=[];sc.add(land);
/* 뒷벽 이퀄라이저 */
const EN=22,eqG=Place.bake(Place.merge([Place.P('r','#ffffff',0,.5,0,.62,1,.62)])),eqT=Place.bake(Place.merge([Place.P('s','#ffffff',0,0,0,.72,.42,.72),Place.P('t','#fff3c4',0,-.12,0,.66,.66,1,Math.PI/2)])),eqM=[0,1].map(k=>Place.flat({},'q'+k)),eq=[0,1].map(i=>{const a=[eqG,eqT].map(g=>{const m=new T.InstancedMesh(g,eqM[i],EN);m.frustumCulled=false;sc.add(m);return m});return a});
/* 고리: 배수 = 최소공배수 한 바퀴, 분수 = 한 마디 1 */
const DZ=-37,RR=6,ring=new T.Group();ring.position.z=DZ+1.6;sc.add(ring);
addm(ring,new T.CircleGeometry(RR+.95,72),bas('#14163c',{fog:false}),0,0,-.3);const rimM=bas('#fff',{fog:false});addm(ring,new T.CircleGeometry(RR+.72,72),rimM,0,0,-.2);addm(ring,new T.CircleGeometry(RR+.2,72),bas('#1d2160',{fog:false}),0,0,-.1);
const pieC=document.createElement('canvas');pieC.width=pieC.height=256;const pieT=new T.CanvasTexture(pieC),pie=addm(ring,new T.CircleGeometry(RR+.05,72),new T.MeshBasicMaterial({map:pieT,transparent:true,fog:false}),0,0,0);
function drawPie(L){if(CX)return;const x=pieC.getContext('2d');x.clearRect(0,0,256,256);let a=-Math.PI/2;L.forEach(([d,c,k=1])=>{const e=a+Math.PI*2/d,b=a+Math.PI*2/d*k;if(k<1){x.fillStyle='#3a429c';x.beginPath();x.moveTo(128,128);x.arc(128,128,126,a,e);x.fill()}x.fillStyle=c;x.beginPath();x.moveTo(128,128);x.arc(128,128,126,a,b);x.closePath();x.fill();x.lineWidth=6;x.strokeStyle='#14163c';x.stroke();a=e});pieT.needsUpdate=true}
let beads=[];const bG=new T.SphereGeometry(1,16,12),BD='#4a51a8';
function setBeads(n){if(CX)return;beads.forEach(b=>{ring.remove(b.m);b.m.material.dispose()});beads=[];if(!n)return;const r=Math.min(.42,Math.PI*RR/n*.62);for(let i=1;i<=n;i++){const q=Math.PI*2*i/n,s=i===n?Math.min(.7,r*1.7):r,m=addm(ring,bG,bas(BD,{fog:false}),Math.sin(q)*(RR-.5),Math.cos(q)*(RR-.5),.1);m.scale.setScalar(s);beads.push({m,r:s,k:0})}}
const bead=(i,c)=>{const b=beads[i];if(b&&!CX){b.m.material.color.copy(C(c));b.k=1}},clearBeads=()=>CX||beads.forEach(b=>b.m.material.color.copy(C(BD)));
const cone=new T.ConeGeometry(2.8,30,24,1,true);cone.translate(0,-15,0);const beams=[-14,-7,7,14].map(x=>addm(sc,cone,bas('#fff',{...AD,map:up,opacity:.1,side:T.DoubleSide,fog:false}),x,26,-34));
/* 무대 */
const SZ=-26,stage=new T.Group();stage.position.z=SZ;sc.add(stage);
const st=addm(stage,new T.BufferGeometry(),Place.shine,0,0,-3.2),arc=addm(sc,new T.BufferGeometry(),Place.shine,0,0,-38.4);st.receiveShadow=true;
const BN=64,blb=new T.InstancedMesh(new T.SphereGeometry(.2,8,6),bas('#fff',{fog:false}),BN),blP=[];blb.frustumCulled=false;sc.add(blb);
/* 길 */
const RL=33,GAP=3.7;let HW=3,NL=2,lanes=[],lineT;
let roadG=new T.Group(),X0=0;sc.add(roadG);
const slab=(w,h,d,b=.05,r=.2)=>{const s=new T.Shape(),a=w/2-b,c=h/2-b;s.moveTo(-a+r,-c);s.lineTo(a-r,-c);s.quadraticCurveTo(a,-c,a,-c+r);s.lineTo(a,c-r);s.quadraticCurveTo(a,c,a-r,c);s.lineTo(-a+r,c);s.quadraticCurveTo(-a,c,-a,c-r);s.lineTo(-a,-c+r);s.quadraticCurveTo(-a,-c,-a+r,-c);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6});g.translate(0,0,-d/2);return g};
let rows=[],lw=1;const plateG=[slab(1.95,1.25,.12),slab(1.5,1.72,.12)],backG=[slab(2.13,1.43,.1,.05,.26),slab(1.68,1.9,.1,.05,.26)],numG=[new T.PlaneGeometry(1.6,1.06),new T.PlaneGeometry(1.25,1.56)],box1=new T.BoxGeometry(1,1,1),numT={};box1.translate(0,.5,-.5);
const font=(x,p)=>x.font=`900 ${p}px "Pretendard Variable","Noto Sans KR",sans-serif`;
const numTex=n=>numT[n]||(numT[n]=typeof n==='number'?tex(256,170,x=>{x.fillStyle='#14163c';x.textAlign='center';x.textBaseline='middle';font(x,152);x.letterSpacing='-7px';x.fillText(n,125,92,240)}):tex(200,250,x=>{x.fillStyle='#14163c';x.textAlign='center';x.textBaseline='middle';
  if(n==='□'){x.lineWidth=18;x.strokeStyle='#14163c';x.strokeRect(45,68,110,110);return}if(n[0]==='p'){x.beginPath();x.roundRect?x.roundRect(8,8,184,234,34):x.rect(8,8,184,234);x.fillStyle='#fff';x.fill();x.lineWidth=14;x.strokeStyle='#14163c';x.stroke();x.fillStyle='#14163c'}const[u,d]=nd(n.slice(1));if(u===d){font(x,210);x.fillText('1',100,136);return}font(x,n[0]==='p'?104:124);x.fillText(u,100,68,150);x.fillRect(38,119,124,12);x.fillText(d,100,190,150)}));
let roadK='';
function buildRoad(){
  const rk=[S.mode,NL,HW.toFixed(3),S.mode?nums().join():''].join('|');if(rk===roadK)return;roadK=rk;const keep=new Set([...plateG,...backG,...numG,box1]);[roadG,...rows.map(r=>r.g)].forEach(o=>o.traverse(m=>{if(m.isMesh){if(!keep.has(m.geometry))m.geometry.dispose();m.material.dispose()}}));
  [...roadG.children].forEach(c=>roadG.remove(c));rows.forEach(r=>sc.remove(r.g));rows=[];lanes=[];lw=HW*2/NL;const z0=7-RL/2,F=S.mode;
  roadG.position.x=X0;const flat=(w,l,m,x,y,z)=>{const p=addm(roadG,new T.PlaneGeometry(w,l),m,x,y,z);p.rotation.x=-Math.PI/2;return p};
  const U=F?nums().map(den).reduce(lcm):1;if(lineT)lineT.dispose();lineT=tex(16,F?1024:256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle=F?'#5a64c8':'#a0aaf8';for(let i=0;i<U;i++)x.fillRect(0,h-h*i/U-2,w,F?4:5);if(F){x.fillStyle='#ffffff';x.fillRect(0,0,w,9)}});lineT.wrapT=T.RepeatWrapping;lineT.per=F?4:1;lineT.repeat.set(1,RL/GAP/lineT.per);
  addm(roadG,new T.BoxGeometry(HW*2+.5,.6,RL),bas('#ffffff'),0,-.36,z0);addm(roadG,new T.BoxGeometry(HW*2+.2,.6,RL),bas('#14163c'),0,-.34,z0);
  flat(HW*2,RL,bas('#1d2160'),0,-.03,z0);flat(HW*2,RL,bas('#fff',{...AD,map:lineT,opacity:.55}),0,-.015,z0);
  for(let i=1;i<NL;i++)addm(roadG,new T.BoxGeometry(.05,.03,RL),bas('#5a63c4'),-HW+i*lw,0,z0);
  for(let i=0;i<NL;i++){const c=LC[USE[NL][i]],x=-HW+(i+.5)*lw,b=flat(lw*.97,17,bas(c,{...AD,map:up,opacity:.2}),x,.002,-8.5);b.rotation.z=Math.PI;b.scale.y=-1;
    const key=addm(roadG,new T.BoxGeometry(lw*.9,.12,.7),bas(c),x,.03,0),pil=addm(roadG,new T.PlaneGeometry(lw*.9,8),bas(c,{...AD,map:up,opacity:0,side:T.DoubleSide}),x,4,-.1);lanes.push({x:x+X0,rx:x,c,b,key,pil,k:0,bad:0})}
  addm(roadG,new T.BoxGeometry(HW*2,.07,.1),bas('#fff'),0,.08,-.42);
  const nG=slab(lw*.84,.74,.16);
  for(let i=0;i<(split()?10:14);i++){const g=new T.Group();g.position.x=X0;sc.add(g);const pg=new T.Group();pg.position.set(0,F?1.35:1.05,F?-.55:-1);pg.rotation.x=-.3;g.add(pg);addm(pg,backG[F],bas('#14163c'),0,0,-.06);const p=addm(pg,plateG[F],bas('#fff')),t=addm(pg,numG[F],new T.MeshBasicMaterial({transparent:true}),0,F?0:.1,.125);
    const ns=F?[]:lanes.map(l=>{const m=addm(g,nG,bas('#3a429c'),l.rx,.12,0);m.rotation.x=-Math.PI/2;return m});
    const pw=1.6/NL,ds=F?[]:lanes.map((l,i)=>addm(pg,new T.PlaneGeometry(Math.min(.42,pw-.07),.15),bas(l.c),(i-(NL-1)/2)*Math.min(.5,pw),-.45,.125));
    let bo=null,be=null,tk=[],pc=[];if(F){for(let j=0;j<8;j++){const m=addm(g,box1,bas('#4d58b8'),0,.31,0);m.scale.set(HW*1.6,.02,.06);tk.push(m)}for(let j=0;j<4;j++){const m=addm(g,new T.PlaneGeometry(1.5,1.88),new T.MeshBasicMaterial({transparent:true}),0,1,0);m.rotation.x=-.82;pc.push(m)}be=addm(g,box1,bas('#14163c'),0,-.01,0);bo=addm(g,box1,bas('#fff'),0,0,0)}
    g.visible=false;rows.push({g,pg,p,t,ns,ds,bo,be,tk,pc,q:null})}
}
/* 십이지 연주자 */
let band=[],bandKey='';
function badge(n,c){if(CX)return tex(128,128,x=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.fillStyle='#14163c';x.textAlign='center';x.textBaseline='middle';font(x,66);x.fillText(CX.i+1+'P',64,69)});return tex(128,128,x=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.fillStyle='#14163c';x.textAlign='center';x.textBaseline='middle';if(!S.mode||val(n)===1){font(x,88);x.fillText(S.mode?1:n,64,69)}else{font(x,46);x.fillText(nd(n)[0],64,39);x.fillRect(38,60,52,7);x.fillText(nd(n)[1],64,90)}})}
const cache={};
function makePlayer(kind,li){const k=kind+li;if(cache[k])return cache[k];const g=new T.Group(),f=Figs.make(kind,LC[li]),ch=f.g,u=ch.userData;g.add(ch);
  const d=new T.Group();d.position.set(0,0,1.02);g.add(d);d.add(Figs.drum(LC[li]));
  const bd=addm(d,new T.PlaneGeometry(.62,.62),new T.MeshBasicMaterial({transparent:true}),0,.3,.66);['blink','happy','star','sad','heart'].forEach((m,i)=>window.setTimeout(()=>RAW.initTexture&&RAW.initTexture(f.warm(m)),900+i*260+li*70));
  return cache[k]={g,ch,u,d,bd,f,hit:9,side:0,jump:9,sad:9,hop:9,joy:0,face:'',kind,ph:li*.7}}
function setBand(){const ns=nums(),key=S.cast.slice(0,NL).join()+ns.join()+HW+S.mode;if(key===bandKey)return;bandKey=key;band.forEach(p=>stage.remove(p.g));
  band=ns.map((n,i)=>{const p=makePlayer(S.cast[i],USE[NL][i]);p.bd.visible=true;p.bd.material.map&&p.bd.material.map.dispose();p.bd.material.map=badge(n);p.bd.material.needsUpdate=true;p.hit=p.jump=p.sad=p.hop=9;stage.add(p.g);return p});placeBand()}
const strike=p=>{p.hit=0;p.side^=1};
function face(p,m){if(p.face===m)return;p.face=m;p.f.face(m)}
function pose(p,dt,beat,t){p.hit+=dt;p.jump+=dt;p.sad+=dt;p.hop+=dt;p.joy=Math.max(0,p.joy-dt);const u=p.u,w=Math.abs(Math.sin(beat*Math.PI)),J=p.jump<1?p.jump:9,j=J<1?Math.sin(J*Math.PI):0,h=p.hop<.42?Math.sin(p.hop/.42*Math.PI):0,hk=Math.max(0,1-p.hit/.26),s=p.sad<1.1,sk=s?Math.max(0,1-p.sad/1.1):0;
  p.ch.position.y=w*.07+j*.62+h*.2;p.ch.position.z=-sk*.35;p.ch.position.x=s?Math.sin(p.sad*34)*.1*sk:0;p.ch.rotation.x=s?-.4*sk:0;p.ch.rotation.y=J<.6&&!atr()?(1-(1-J/.6)**2)*Math.PI*2:Math.sin(beat*Math.PI*.5)*.14;const q=1-.13*hk+.02*w+.1*h-(s?.12*sk:0);p.ch.scale.set(2-q,q,2-q);
  u.head.rotation.z=s?Math.sin(p.sad*24)*.2*sk:Math.sin(beat*Math.PI)*.1;u.head.rotation.x=s?.3:hk*.24-(j+h*.5)*.3;const cel=j>.05||p.joy>0&&p.hit>.2;
  [u.al,u.ar].forEach((a,i)=>{const me=i===p.side,k=me&&p.hit<.26?1-Math.abs(p.hit-.05)/.21:0;a.rotation.x=cel?-2.8+Math.sin(t*16+i)*.25:s?-.3:-1.15+(me?k*.9:-hk*.7)-w*.16;a.rotation.z=(i?1:-1)*(cel?.5:s?.5:-.12)});
  [u.ll,u.lr].forEach((l,i)=>l.rotation.x=j+h>.1?(i?.8:-.8)*(j+h):0);
  p.d.scale.y=1-.2*hk;p.d.position.y=p.hit<.2?Math.sin(p.hit/.2*Math.PI)*.06:0;p.bd.scale.setScalar(1+.35*hk);
  face(p,s?'sad':p.jump<1.8?'star':p.joy>0?p.jf||'star':p.hit<.45?'happy':(t+p.ph*2)%3.6<.13?'blink':'idle')}
/* 관객 불빛 */
const PN=50,pen=new T.InstancedMesh(Place.chick(),Place.flat({},'c'),PN),pp=[];sc.add(pen);pen.frustumCulled=false;
for(let i=0;i<PN;i++)pp.push([(i%2?1:-1),Math.random()**1.3*6.5,-21+(i>>1)/25*21,Math.random()]);
/* 조각·물결 */
const CF=calm?40:340,cf=new T.InstancedMesh(new T.PlaneGeometry(.24,.17),bas('#fff',{side:T.DoubleSide,fog:false}),CF),cs=[];sc.add(cf);cf.frustumCulled=false;let ci=0;
O.scale.setScalar(0);O.updateMatrix();for(let i=0;i<CF;i++){cs.push({l:0});cf.setColorAt(i,C('#fff'));cf.setMatrixAt(i,O.matrix)}O.scale.setScalar(1);
function burst(x,y,z,n,cols,pw,o={}){if(calm)n=Math.min(6,n);for(let i=0;i<n;i++){const c=cs[ci],q=o.ring?i/n*6.283:Math.random()*6.28,v=pw*(o.ring?1:.4+Math.random()*.6);Object.assign(c,{l:o.l||1,x,y,z,vx:Math.cos(q)*v*(o.ring?1:.55),vy:o.ring?Math.sin(q)*v:v*(.5+Math.random()*.7),vz:o.ring?0:Math.sin(q)*v*.4,g:o.g??10,r:Math.random()*6,s:(.6+Math.random()*.8)*(z<-15?3:1)*(o.s||1)});cf.setColorAt(ci,C(cols[i%cols.length]));ci=(ci+1)%CF}cf.instanceColor.needsUpdate=true}
const firework=(n=3)=>{for(let i=0;i<n;i++)setTimeout(()=>{const x=(Math.random()-.5)*Math.min(24,26*W/H),y=9+Math.random()*7;burst(x,y,-32,22,[pick(LC),GOLD,'#fff'],9+Math.random()*4,{ring:1,g:3,l:1.1})},i*170)};
const waves=[...Array(10)].map(()=>{const m=addm(sc,new T.RingGeometry(.8,1,56),bas('#fff',{...AD,opacity:0,side:T.DoubleSide}),0,.16,0);m.rotation.x=-Math.PI/2;m.visible=false;m.k=0;return m});let wi=0;
const wave=(x,c,s)=>{const w=waves[wi++%10];w.position.x=x;w.material.color.copy(C(c));w.k=1;w.S=s;w.visible=true};

/* ---------- 화면 맞춤 ---------- */
let W=1,H=1,mode='splash',shake=0,shk=0,ty=0,rs=1,env=-1;
const atr=()=>mode==='splash'||mode==='lobby';const padH=()=>Math.max(62,Math.min(150,H*.15));
function view(){const tall=W/H<.95,low=H<500;
  if(atr()){const a=performance.now()/4000;cam.position.set(Math.sin(a)*(tall?1.4:2.4),tall?5.4:5,tall?-1:0);cam.lookAt(0,4.2,-28)}
  else{cam.position.set(0,tall?7.4:low?4.3:5.3,tall?9:9.6);cam.lookAt(0,tall?.6:1.2,-13)}cam.updateMatrixWorld()}
const px=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]};
function fit(){
  W=innerWidth;H=innerHeight;const tall=W/H<.95;R.setSize(W,H,false);cam.aspect=W/H;cam.clearViewOffset();
  if(atr()){const lo=mode==='lobby';cam.fov=lo?tall?66:46:tall?54:40;cam.updateProjectionMatrix();view();const y=px(0,2.5,-25)[1];cam.setViewOffset(W,H,lo&&!tall?W*.26:0,y-H*(lo?tall?.305:.62:tall?.61:H<520?.42:.6),W,H);ring.visible=false;placeHero();return}
  ring.visible=!split();cam.fov=tall?60:46;cam.updateProjectionMatrix();view();
  const o=px(0,.05,0)[1]-(H-padH()-Math.max(30,H*.055));cam.setViewOffset(W,H,0,o,W,H);cam.updateMatrixWorld();NL=nums().length;
  const u=px(1,0,.3)[0]-W/2;HW=Math.min(NL===2?3.1:NL===3?3.7:4.4,(W/2-8)/u);buildRoad();
  const w=px(HW,0,.3)[0]-W/2;$('pads').style.width=Math.min(W,w*2+10)+'px';$('pads').style.height=padH()+17+'px';
  ty=H*(tall?.147:H<520?.17:.15);let lo=-30,hi=60;for(let i=0;i<32;i++){const m=(lo+hi)/2;px(0,m,ring.position.z)[1]>ty?lo=m:hi=m}ring.position.y=lo;
  rs=Math.min(H*(tall?.092:.112),W*.3)/((px(0,lo-1,ring.position.z)[1]-px(0,lo+1,ring.position.z)[1])/2)/RR;ring.scale.setScalar(rs);
  $('disp').style.top=H<520?'92px':ty+(tall?4:H*.008)+'px';$('say').style.top=H<520?'104px':ty+'px';hero.forEach(p=>stage.remove(p.g));hero=[];bandKey='';setBand();if(split())vsFit();theme()}
function placeBand(){const tall=W/H<.95,z=SZ,half=W/2/(px(1,1,z)[0]-W/2),mx=half*1.92/NL,un=px(0,0,z)[1]-px(0,1,z)[1],s=Math.min(mx/1.6,H*(tall?.138:.165)/(2.75*un)),sp=Math.min(mx,s*2.15);
  band.forEach((p,i)=>{p.g.position.set((i-(NL-1)/2)*sp,.32,-.6);p.g.rotation.y=0;p.g.scale.setScalar(s)});sc.updateMatrixWorld();
  $('chips').innerHTML=band.map((p,i)=>{const[x,y]=px(p.g.position.x,.3,SZ+1),z=Z.find(q=>q.id===S.cast[i]);return`<button data-i="${i}" style="left:${x}px;top:${y+4}px;width:${sp*un*.94}px;height:${s*un*2.7}px" aria-label="${z.n} 바꾸기"><svg viewBox="0 0 24 24"><path d="M20 11A8 8 0 0 0 5.600 6.500L3 9M3 3.500V9h5.500M4 13a8 8 0 0 0 14.400 4.500L21 15m0 5.500V15h-5.500"/></svg></button>`}).join('')}
const headAt=i=>{const p=band[i];return px(p.g.position.x,.32+p.g.scale.x*2.5,SZ-.6)};
/* 첫 화면 주인공 */
let hero=[];function placeHero(){const tall=W/H<.95;band.forEach(p=>stage.remove(p.g));hero.forEach(p=>stage.remove(p.g));hero=(mode==='lobby'?[...S.cast.slice(0,3),...Z.map(z=>z.id).filter(k=>!S.cast.includes(k))]:['tiger','rabbit','dragon','rat','pig']).slice(0,5).map((k,i)=>{const p=makePlayer(k,[0,3,1,2,0][i]);p.bd.visible=false;const x=[0,-1,1,-1.8,1.8][i]*(tall?2.7:H<520?2.5:3.4)+(H<520&&!tall?3:0),z=[2.6,.4,.4,-2.8,-2.8][i];p.g.position.set(x,.32,z);p.g.rotation.y=-x*.05;p.g.scale.setScalar([2.7,2.35,2.35,2.3,2.3][i]*(tall?.94:.82));stage.add(p.g);p.hit=p.jump=p.sad=p.hop=9;return p})}
function theme(){const i=atr()?0:S.neon||mode==='play'&&G&&G.hot>0&&!split()?3:SONGS[S.song].g,e=ENV[i];document.body.classList.toggle('neon',i===3);if(env!==i){env=i;V.T&&Zodiac.Gfx.env(T,sc,e.e);sc.fog.near=45;sc.fog.far=130;want(i);places.forEach((d,k)=>d.g.visible=k===i);Place.apply(i);rimM.color.copy(C(e.ri));
  const w=places[i];if(!w.sg){w.sg=Place.stage(w.st);w.ag=Place.arch(w.ar)}st.geometry=w.sg.geo;arc.geometry=w.ag.geo;blP.length=0;w.ag.bulbs.forEach(b=>blP.push([b[0],b[1],b[2]-38.4]));w.sg.bulbs.forEach(b=>blP.push([b[0],b[1],b[2]+SZ-3.2]));eqM.forEach((m,k)=>m.color.copy(C(e.eq[k])))}
  for(let k=0;k<PN;k++)pen.setColorAt(k,C(['#ffe27a','#ffffff','#ffd23f','#ffb3cf','#a9e6ff','#ffe9a8'][k%6]));pen.instanceColor.needsUpdate=true}

/* ---------- 놀이 ---------- */
const fits=(a,n,dv)=>dv?a%n===0:n%a===0;
/* 한 자리를 기본으로 두 자리를 섞고, 아홉 수마다 최소공배수(최대공약수)를 한 번씩 */
function mixed(ns,dv,N,top){const mx=dv?Math.max(...ns):Math.min(99,Math.max(50,top*3)),P=[...Array(mx)].map((_,i)=>i+1),all=P.filter(n=>n!==top&&ns.every(a=>fits(a,n,dv))),one=ns.map(a=>P.filter(n=>fits(a,n,dv)&&!ns.every(b=>fits(b,n,dv)))),non=P.filter(n=>!ns.some(a=>fits(a,n,dv))),o=[];let sp=0,cm=0;
  for(let i=0;i<N;i++){const j=i%9;if(!j){sp=4+ri(4);cm=all.length?1+ri(3):-1}if(j===sp){o.push(top);continue}if(j===cm){o.push(pick(all));continue}
    const two=Math.random()<.1+.34*i/N,h=one[ri(ns.length)],src=Math.random()<.52&&h.length?h:non.length?non:h,ok=n=>!o.slice(-4).includes(n)&&n!==top;let c=src.filter(n=>ok(n)&&n>9===two);if(!c.length)c=src.filter(ok);if(!c.length)c=P.filter(ok);o.push(pick(c))}return o}
const pieFor=(q,t)=>drawPie(G.notes.filter(n=>n.m===q.m&&n.i<=q.i).map(n=>{const c=LC[USE[NL][n.w[0]]];return n.on!=null?[1/val(n.d),c,Math.max(.02,Math.min(1,(t-n.at)/n.len))]:[1/val(n.d),need(n)?c:n.s.some(x=>x<0)?'#6b6f9a':'#3a429c']}));
const one=q=>fr('1/'+den(q.d));
const calc=(a,n)=>G.dv?`${a} ÷ ${n} = ${a/n}`:`${a} × ${n/a} = ${n}`;
function explain(q){if(G.les===1)return`${one(q)}이 ${q.pcs}개니까 ${fr(q.d)}`;if(G.les===3)return`${fr(q.shown)} = ${fr(q.d)}`;if(q.lab==='□')return sum(q.c)+' = 1';return`이 조각은 ${jf(q.d,'이에요','예요')}`}
/* 분수 비트: 조각의 길이만큼 꾹 */
/* 누르고 있는 동안 노래가 커진다: 길이만큼 노래를 부르는 느낌 */
function hum(on){const g=G&&G.gain&&G.gain.mel;if(!g)return;if(CX&&!on)on=VS.ps.some(p=>p!==CX&&p.G.held);const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(on?1.25:.34,t,on?.02:.05)}
function holdOn(h,q,perf){if(G.held)holdEnd(true);q.on=h;q.pf=perf;G.held=q;hum(1);padSnd(h,1,perf,q);buzz(15);wave(lanes[h].x,lanes[h].c,2);burst(lanes[h].x,.5,0,8,[lanes[h].c,'#fff'],6);const e=$('pads').children[h],rr=rows.find(z=>z.q===q);if(rr&&q.lab==='□')rr.t.material.map=numTex('f'+q.d);e.classList.add('hold');q.cn=0;
  if(G.les!==1)say(G.les===3?fr(q.shown):sum(q.c.slice(0,q.i+1)),'끝까지 꾹!',lanes[h].c,q.len+.4)}
function holdEnd(ok){const q=G.held;if(!q)return;const h=q.on,e=$('pads').children[h];G.held=null;hum(0);e.classList.remove('hold');e.style.setProperty('--h','0%');const k=Math.max(0,Math.min(1,(now()-q.at)/q.len)),r=rows.find(z=>z.q===q);q.on=null;
  if(ok){good(h,q,q.pf);const last=q.i===q.c.length-1;pieFor(q,0);
    if(last&&G.notes.every(n=>n.m!==q.m||need(n))){big(q);say(G.les===3?explain(q):'한 마디 완성!',sum(q.c)+(q.c.length>1?' = 1':''),GOLD,1.9);slam('딱 맞는','1')}
    else{const nx=G.notes[G.notes.indexOf(q)+1];if(nx&&nx.m===q.m&&nx.lab==='□')say(sum(q.c.slice(0,-1))+' + □ = 1','□만큼 남았어요. 몇 분의 1일까요?',GOLD,3);else if(G.les===1||G.les===3)say(G.les===1?`${one(q)}이 ${q.pcs}개`:explain(q),G.les===1?`= ${fr(q.d)}`:'누른 길이가 같아요',LC[USE[NL][h]],1.3);else say(sum(q.c.slice(0,q.i+1)),'',LC[USE[NL][h]],1)}}
  else{q.s[h]=-1;q.done=true;hurt(h,0,'짧아요!');if(r)r.bo.material.color.copy(C('#6b6f9a'));pieFor(q,0);say('조금 더 꾹!',`${fr(q.d)} 조각이 끝날 때까지 눌러요`,MISS,1.8)}
  hud()}
function release(h){if(mode!=='play'||!G||!G.F||G.auto||!G.held||G.held.on!==h)return;const q=G.held;holdEnd(now()>=q.at+q.len-Math.max(.16,Math.min(.4,q.len*.2)))}
let G=null;
const need=q=>q.w.every(h=>q.s[h]>0);
function begin(auto){
  audio();stopPv();clearTimeout(pvT);const F=S.mode,ns=nums(),dv=!F&&S.dv,L=(F?ns.map(den):ns).reduce(lcm),top=F?0:dv?ns.reduce(gcd):L,seq=!F&&!S.ord,s=SONGS[S.song],lead=4;let spb=60/SPEED[S.sp][1],N,k,notes=[],hint;
  if(!F){const mx=dv?Math.max(...ns):0;N=!seq?VS?27:36:dv?mx*Math.ceil((VS?18:24)/mx):L*Math.ceil((VS?24:36)/L);const line=seq?[...Array(N)].map((_,i)=>dv?i%mx+1:i+1):mixed(ns,dv,N,top);k=1;for(const q of s.m===3?[1,3]:[1,2,4])if(Math.abs(Math.log(q/spb*60/s.ideal))<Math.abs(Math.log(k/spb*60/s.ideal)))k=q;spb*=Math.max(.93,Math.min(1.07,k/spb*60/s.ideal));
    hint=[seq&&!dv?Math.max(L>30?Math.ceil(N/3):L,8):9,N,0][S.hint];if(!S.hint&&hint>=N)hint=Math.floor(N/2);
    line.forEach((n,i)=>notes.push({n,i,lab:n,w:ns.map((a,h)=>fits(a,n,dv)?h:-1).filter(h=>h>=0),at:(lead+i)*spb,len:0,hi:i<hint}))}
  else{ /* 분수: 마디 8개, 한 마디 = 4 spb */
    const M=VS?6:8;N=M*4;let best=0,bd=99;for(let j=2;j<=24;j++){if(j*2%L)continue;const x=j/(4*spb)*60/s.ideal,d=Math.abs(Math.log(x))+(j%s.m?.3:0);if(d<bd){bd=d;best=j}}k=best/4;spb*=Math.max(.93,Math.min(1.07,best/(4*spb)*60/s.ideal));
    hint=[2,M,0][S.hint];let pr='';for(let m=0;m<M;m++){let c,g=0;do c=compose(ns,ns.length===2?6:5);while((c.join()===pr||m<ns.length&&!c.includes(ns[m])||c.length<2&&(m!==0||S.les))&&g++<80);pr=c.join();let u=0;c.forEach((d,i)=>{
      const[n,b]=nd(d);let shown=d,pcs=1,lab='f'+d;if(S.les===1)pcs=n;if(S.les===2&&m>0&&i===c.length-1)lab='□';if(S.les===3){const ks=[2,3,4,5].filter(k=>b*k<=12&&n*k<=8);const k=pick(ks.length?ks:[1]);shown=`${n*k}/${b*k}`;pcs=n*k;lab='f'+shown}
      notes.push({d,m,i,c,shown,pcs,lab,w:[ns.indexOf(d)],at:(lead+(m+u)*4)*spb,len:4*spb*val(d),hi:m<hint});u+=val(d)})}}
  if(VS){if(!VS.sh){VS.sh=notes;VS.gl=[...Array(12)].reduce(a=>[...a,pick(['tri','sh','fr'].filter(k=>k!==a[a.length-1]))],[])}notes=VS.sh.map(q=>({...q}))}
  notes.forEach(q=>{q.s=ns.map(()=>0);q.bad={}});
  if(G&&G.lp){hum(0);G.lp.disconnect()}
  const mg=notes.reduce((a,q,i)=>i?Math.min(a,q.at-notes[i-1].at):a,9);
  G={F,dv,top,seq,W:dv?'약수':'배수',tri:0,sh:0,fr:0,cnt:0,les:S.les,ns,L,N,spb,k,song:s,sb:spb/k,auto,t0:ac.currentTime+.35,p0:performance.now()/1000+.35,lc:-1,lp0:performance.now()/1000,lead,sched:0,score:0,combo:0,max:0,nbad:0,win:Math.max(.13,Math.min(.33,mg*.36)),hint,last:-1,notes,ptr:0,fev:0,hot:0,tot:notes.reduce((a,q)=>a+q.w.length,0)};
  if(CX&&VS.M){const M=VS.M;G.t0=M.t0;G.p0=M.p0;G.gain=M.gain;G.lp=M.lp}else bus(G);if(CX&&!VS.M)VS.M=G;setBeads(F?0:seq&&!dv?L:12);drawPie([]);rows.forEach(reset);advUI();band.forEach(p=>{p.hit=p.jump=p.sad=p.hop=9;p.joy=0});fever(false);
  $('pads').innerHTML=ns.map((a,i)=>{const u=USE[NL][i];return`<div class="pad" style="--k:${LC[u]};--d:${LD[u]}"><img data-z="${S.cast[i]}" src="${TH[S.cast[i]]||''}" alt=""><b>${F?fr(a):a}</b>${F?'':`<span>의 ${G.W}</span>`}${CX&&VS.ps.length>2?'':`<kbd>${CX?['ASDF','JKL;'][CX.i][i]:KEYS[NL][i]===' '?'Space':KEYS[NL][i]}</kbd>`}</div>`}).join('');
  const mk=[];if(F)for(let m=1;m<N/4;m++)mk.push(m*4/N);else notes.forEach((q,i)=>{if(q.n===top||seq&&!dv&&q.n%L===0)mk.push((i+1)/N)});$('mk').innerHTML=mk.map(x=>`<i style="left:${x*100}%"></i>`).join('');{const f=VS&&!CX?VS.ps[VS.turn].k:S.cast[0];$('runr').dataset.z=f;$('runr').src=TH[f]||''}
  mode='play';show('play');whoTx();if(!CX){if(!S.neon&&!split())want(3);theme();sideStart()}hud();gauge();say('','')}
const C0g=()=>G;const lat=()=>{const l=+(ac.outputLatency||ac.baseLatency)||0;return l>0&&l<.5?l:0};
function clock(){const G=CX?VS.M:C0g(),p=performance.now()/1000,c=ac.currentTime;if(c!==G.lc){G.lc=c;G.lp0=p}
  if(live()&&p-G.lp0<.3){G.dead=0;const t=c-G.t0;G.p0=p-t;return t}
  if(!G.dead){G.dead=1;G.dn=p}const t=p-G.p0;G.t0=c-t;if(p-G.dn>1.5)stuck=true;return t}
const now=()=>clock()-lat()-S.sync/1000;
/* 화면을 누를 때마다 멈춘 소리를 깨워 본다 */
function revive(){if(!ac||live()&&!stuck)return;if(!stuck){ac.resume().catch(()=>{});return}
  const o=G;audio();if(o&&mode==='play'){const t=performance.now()/1000-o.p0;bus(o);if(split())VS.ps.forEach(p=>{p.G.gain=o.gain;p.G.lp=o.lp});o.t0=ac.currentTime-t;o.lc=-1}}
function bus(g){g.gain=ac.createGain();g.lp=ac.createBiquadFilter();g.lp.type='lowpass';g.lp.frequency.value=20000;g.gain.connect(g.lp);g.lp.connect(out);const m=ac.createGain();m.gain.value=g.F?.34:.5;m.connect(g.gain);g.gain.mel=m}
addEventListener('pointerdown',revive,true);addEventListener('keydown',revive,true);
function show(id){if(CX)return;const pl=split()?'vs':'play';if(id==='play')id=pl;for(const x of['splash','lobby','title','play','vs','duel','turn','vres','res','pau','syn'])$(x).hidden=x!==id;if(id==='pau')$(pl).hidden=false;id=id===pl?'play':id;if(id!=='play'&&id!=='pau')fever(false)}
let sayT=0;function say(b,s,c='#fff',hold=.95){const e=$('say');e.children[0].innerHTML=b;e.children[1].innerHTML=s;e.children[0].style.color=c;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');sayT=hold}
function drop(cls,html,x,y,c){const e=document.createElement('div');e.className=cls;e.innerHTML=html;e.style.left=x+'px';e.style.top=y+'px';if(c)e.style.color=c;(CX?$('vs'):$('play')).append(e);setTimeout(()=>e.remove(),920)}
const laneX=h=>{const r=$('pads').children[h].getBoundingClientRect();return r.left+r.width/2};
const judge=(h,t,c)=>drop('jd',t,laneX(h),H-padH()-Math.max(70,H*.12),c);
/* 말풍선은 위쪽 설명을 가리지 않게 친구의 바깥쪽 아래에 */
const bub=(i,t)=>{const[x,y]=headAt(i),p=band[i],b=px(p.g.position.x,.32,SZ)[1],o=Math.sign(i-(NL-1)/2),e=Math.min(70,W*.17);drop('bub',t,Math.max(62,Math.min(W-62,x+o*e)),o?y+(b-y)*.62:b+34,'')};
const flash=(id,o,ms=380)=>{if(calm)o*=.4;$(id).animate([{opacity:o},{opacity:0}],{duration:ms,easing:'ease-out'})};
function slam(a,b,c=GOLD){const e=$('slam');e.children[0].innerHTML=a;e.children[1].innerHTML=b;e.children[1].style.color=c;e.animate(calm?[{opacity:1},{opacity:0}]:[{opacity:0,transform:'scale(2.4) rotate(-8deg)'},{opacity:1,transform:'scale(1) rotate(-4deg)',offset:.2},{opacity:1,transform:'scale(1.06) rotate(-3deg)',offset:.72},{opacity:0,transform:'scale(1.3) rotate(-3deg)'}],{duration:850,easing:'cubic-bezier(.2,.9,.3,1)'})}
setInterval(()=>{if(mode!=='play'||CX||!G||!live()||G.dead)return;const tot=Math.round((G.lead+G.N)*G.k);while(G.sched<tot&&G.t0+G.sched*G.sb<ac.currentTime-.12)G.sched++;
  while(G.sched<tot&&G.t0+G.sched*G.sb<ac.currentTime+.2){const t=Math.max(ac.currentTime,G.t0+G.sched*G.sb),b=G.sched-Math.round(G.lead*G.k);beatSnd(G.song,b,t,G.sb,G.gain,b>=0,G.hot>0);G.sched++;if(G.sched===tot){const e=G.t0+tot*G.sb;G.song.chd[0].forEach(m=>play('ep',e,.3,m+12,1.5,G.gain));play('crs',e,.4,0,9,G.gain);play('clap',e+.25,.8,0,9,G.gain);tone('sine',130,e,.3,.6,42,G.gain)}}},25);
/* 넓은 화면의 정보판 */
const SDF=document.querySelector('.sdf i'),tally=g=>{let p=0,o=0,m=0;g.notes.forEach(q=>q.s.forEach(x=>x===1?p++:x===2?o++:x===-1&&m++));return[p,o,m,g.nbad]},CN=['완벽','좋아요','놓침','땡'];
function sideStart(){const s=SONGS[S.song],k=ORD.indexOf(S.song)%7;$('sd1').style.cssText=`--a:${PAL[k][0]};--b:${PAL[k][1]}`;$('sd1').innerHTML=`<img data-z="${s.z}" src="${TH[s.z]||''}" alt=""><b>${s.n}</b><span>${S.mode?LES[S.les].t:S.dv?'약수 비트':'배수 비트'} ${lab(nums())}</span>`;G.goal=(board()[bk()]||[]).map(r=>r.s)[0]||0;sideTx()}
function sideTx(){if(CX)return;$('sdS').textContent=G.score.toLocaleString();const t=tally(G);$('sdC').innerHTML=CN.map((n,i)=>`<span class="n${i}">${n}<b>${t[i]}</b></span>`).join('');$('sdG').textContent=G.auto||VS?'':G.goal?G.score>G.goal?'지금 1등이에요!':`1등까지 ${(G.goal-G.score).toLocaleString()}점`:'첫 기록에 도전!'}
/* 순위표: 이 기기에만 남고, 이름 대신 별명을 쓴다 */
const board=()=>{try{return JSON.parse(localStorage.getItem('sibiji-rank')||'{}')||{}}catch(e){return{}}},keep=o=>{try{localStorage.setItem('sibiji-rank',JSON.stringify(o))}catch(e){}},ADJ=['신나는','반짝이는','용감한','춤추는','달리는','웃는','빛나는','씩씩한','노래하는','뛰노는'];
const newNick=()=>{const z=pick(Z);return{n:pick(ADJ)+' '+z.n+' '+(1+ri(99)),z:z.id}};let myR=null;
function rankIn(g,gr){const o=board(),k=bk(),L=o[k]||(o[k]=[]);if(!S.nick||!S.nick.n||!TH[S.nick.z]&&!Z.some(z=>z.id===S.nick.z))S.nick=newNick();myR={n:S.nick.n,z:S.nick.z,s:g.score,g:gr,t:Date.now()};L.push(myR);L.sort((a,b)=>b.s-a.s||a.t-b.t);o[k]=L.slice(0,20);keep(o);save();rankTx(L)}
function rankTx(L){const me=L.indexOf(myR),row=(r,i)=>`<li class="${r===myR?'me':''} p${i+1}"><i>${i+1}</i><img src="${TH[r.z]||''}" alt=""><span>${r.n}</span><b>${(+r.s||0).toLocaleString()}</b></li>`,show=L.slice(0,5).map(row);if(me>4)show.push(row(L[me],me));$('rank').innerHTML=`<div class="rkh"><b>${me+1}등</b><span>이 기기의 순위 · ${lab(nums())}</span><button id="reN">별명 바꾸기</button></div><ol>${show.join('')}</ol>${me>0?`<p>한 등 위까지 <b>${(L[me-1].s-myR.s).toLocaleString()}점</b></p>`:''}`;
  $('reN').onclick=()=>{S.nick=newNick();const o=board(),A=o[bk()]||[],h=A.find(r=>r.t===myR.t&&r.s===myR.s);if(h){h.n=S.nick.n;h.z=S.nick.z;keep(o)}myR.n=S.nick.n;myR.z=S.nick.z;save();tap();rankTx(L)}}
/* 피버 게이지 */
const gauge=()=>{$('fev').firstChild.style.transform=`scaleX(${G.hot>0?G.hot/G.hotT:G.fev/100})`;if(!CX)SDF.style.transform=$('fev').firstChild.style.transform};
function addFev(v){if(G.hot>0)return;G.fev=Math.max(0,Math.min(100,G.fev+v));if(G.fev>=100&&performance.now()<(G.wait||0))return gauge();if(G.fev>=100){G.fev=0;G.hot=G.hotT=G.spb*9;fever(true);if(!CX)theme();slam('점수 두 배','피버!','#ff7ab0');flash('fl',.6);play('crs',ac.currentTime,.4);arp(6,.3);firework(4);band.forEach(p=>{p.jump=0;p.joy=2})}gauge()}
const CH1=['좋아!','둥둥!','신난다!','나이스!','그거야!'],CH2=['최고야!','불타오른다!','멈출 수 없어!','완전 멋져!'],CH3=['앗, 괜찮아!','다시 해 보자!','아이코!','다음엔 될 거야!'];
function good(h,q,perf){const l=lanes[h],p=band[h];q.s[h]=perf?1:2;const x=(G.hot>0?2:1)*(G.tri>0?3:1);G.score+=(perf?100:60)*x;G.combo++;G.max=Math.max(G.max,G.combo);
  if(!G.F)padSnd(h,1,perf,q);else if(live()){const t=ac.currentTime;tone('sine',190,t,.12,.3,90);hiss(t,.05,.1,6000)}buzz(perf?18:10);p.hop=0;p.joy=perf?.5:.25;p.jf=G.combo>=20?'heart':'star';
  l.pk=1;wave(l.x,l.c,perf?3:2);if(perf)wave(l.x,'#ffffff',1.7);burst(l.x,.5,0,perf?16:8,[l.c,'#fff',GOLD],perf?8:5.5);burst(p.g.position.x,2.4,SZ+2,perf?7:4,[l.c,'#fff'],8);
  judge(h,perf?(G.F?'딱 맞아!':'완벽!'):'좋아요',perf?GOLD:'#fff');$('combo').dataset.j=perf?'완벽!':'좋아요';$('combo').classList.toggle('hi',G.combo>=20);if(G.combo%5===0)bub(h,pick(G.combo>=15?CH2:CH1));addFev((perf?1:.7)*340/G.tot);
  if(G.combo%10===0){arp(4,.28);play('clap',ac.currentTime,.35);firework(2);band.forEach(b=>b.hop=0);const c=$('combo');c.animate([{transform:'scale(1.9)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.2,1.6,.4,1)'})}
  else $('combo').animate([{transform:'scale(1.3)'},{transform:'scale(1)'}],{duration:180})}
const IC={tri:'<path d="M12 2.500 15 9l7 .8-5.200 4.700 1.500 7L12 18l-6.300 3.500 1.500-7L2 9.800 9 9z"/>',sh:'<path d="M12 2 4 5v6.500c0 5 3.400 8.700 8 10.500 4.600-1.800 8-5.500 8-10.500V5z"/>',fr:'<path d="M8.500 11a3.800 3.800 0 1 0 0-7.600 3.800 3.800 0 0 0 0 7.600m7.500 0a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400M1.500 20c0-4 3-6.800 7-6.800s7 2.800 7 6.800zm15.500 0h5.500c0-3.600-2.300-6.200-6-6.300 1.300 1.600 1 4 .5 6.300"/>'},ico=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const ADV={tri:['점수 세 배!','다음 여덟 수 동안 점수가 세 배'],sh:['방패 두 개!','실수해도 콤보가 이어져요'],fr:['친구 찬스!','다음 다섯 번은 친구가 대신 쳐 줘요']};
function advUI(){$('adv').innerHTML=[['tri',G.tri],['sh',G.sh],['fr',G.fr]].filter(x=>x[1]>0).map(([k,n])=>`<span class="a-${k}">${ico(k)}${n}</span>`).join('')}
/* 최소공배수·최대공약수를 치면 깜짝 선물 */
function jackpot(q){const g=G,bag=['tri','sh','fr'].filter(k=>k!==G.lastA);const k=G.lastA=VS?VS.gl[G.gi=(G.gi+1||0)%12]:pick(bag);G.score+=500;addFev(30);setTimeout(()=>{if(G===g&&mode==='play')addFev(0)},2900);$('rb').animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.7},{opacity:0}],{duration:calm?600:1700});arp(9,.36,.05);firework(6);buzz([40,30,40,30,90]);
  for(let i=0;i<4;i++)setTimeout(()=>burst(X0+(Math.random()-.5)*HW*1.6,7,-8,20,[GOLD,'#fff3a0','#ffb02e'],4,{g:9,l:1.3}),i*130);band.forEach((b,i)=>{b.jf='heart';b.joy=2.6;bub(i,['잭팟!','찾았다!','대박!','우와!'][i])});
  setTimeout(()=>{if(G!==g||mode!=='play')return;if(k==='tri')G.tri=8;else if(k==='sh')G.sh=Math.min(4,G.sh+2);else G.fr=5;advUI();const e=$('gift');e.className='a-'+k;e.innerHTML=`${ico(k)}<div><b>${ADV[k][0]}</b><small>${ADV[k][1]}</small></div>`;e.animate(calm?[{opacity:1},{opacity:1,offset:.9},{opacity:0}]:[{opacity:0,transform:'translate(-50%,-50%) scale(.2) rotate(-25deg)'},{opacity:1,transform:'translate(-50%,-50%) scale(1.12) rotate(3deg)',offset:.14},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.22},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.84},{opacity:0,transform:'translate(-50%,-160%) scale(.5)'}],{duration:1900});if(live()){play('crs',ac.currentTime,.3);arp(4,.3,.04)}},Math.min(850,G.spb*700))}
function hurt(h,wrong,tx){const p=band[h],l=lanes[h];if(G.sh>0){G.sh--;advUI();judge(h,'방패!','#8fe3ff');wave(l.x,'#8fe3ff',3.4);burst(l.x,.8,0,14,['#8fe3ff','#fff'],7);l.pk=.8;if(live())play('metal',ac.currentTime,.5);buzz(20);return}G.combo=0;p.sad=0;p.joy=0;l.bad=1;addFev(-14);flash('vg',wrong?.95:.6,wrong?520:420);if(!calm&&!CX)shk=wrong?1:.55;burst(p.g.position.x,3.4,SZ+1.5,7,['#8fd8ff','#ffffff'],7,{s:.8});
  if(wrong){const e=$('pads').children[h];e.classList.remove('bad');void e.offsetWidth;e.classList.add('bad');judge(h,'땡!','#ff5f7e');buzz([30,40,30]);badSnd()}else{judge(h,tx||'놓침',MISS);buzz(25);missSnd()}bub(h,pick(CH3));band.forEach((b,i)=>{if(i!==h&&b.hit>.3)b.sad=.75})}
function big(q){G.score+=100*NL*(G.hot>0?2:1)*(G.tri>0?3:1);band.forEach(p=>{p.jump=0;p.joy=1.4});meetSnd();flash('fl',.55);buzz([30,30,60]);wave(X0,GOLD,HW*2);if(!CX)shake=1;firework(3);
  burst(X0,1,-1,split()?24:48,[...lanes.map(l=>l.c),GOLD],11);band.forEach((b,i)=>burst(b.g.position.x,5,SZ+1,12,[lanes[i].c,GOLD,'#fff'],13));addFev(9)}
function press(h,q0){
  if(mode!=='play'||!G||h<0||h>=NL)return;
  const el=$('pads').children[h];el.classList.add('on');setTimeout(()=>el.classList.remove('on'),130);
  const p=band[h],l=lanes[h],a=G.ns[h],t=now();let q=q0;if(!q){q=G.notes[0];for(const n of G.notes)if(Math.abs(n.at-t)<Math.abs(q.at-t))q=n}const d=q0?0:t-q.at,is=q.w.includes(h);
  strike(p);l.k=1;
  if(Math.abs(d)>G.win){padSnd(h);if(is&&!q.s[h]&&Math.abs(d)<G.spb*.5&&t>0)judge(h,d<0?'빨라요':'늦어요','#cfe0ff');return}
  if(q.s[h]||q.bad[h]||q.on!=null){padSnd(h);return}
  if(!is){if(G.F&&need(q)){padSnd(h);return}q.bad[h]=1;G.nbad++;hurt(h,1);
    if(G.F){say(`${jf(a,'이','가')} 아니에요`,q.lab==='□'?`${sum(q.c.slice(0,-1))} + □ = 1`:explain(q),MISS,1.7)}else say('앗!',`${eun(q.n)} ${a}의 ${G.W}가 아니에요`,MISS,1.4);return hud()}
  const perf=Math.abs(d)<Math.min(G.win*.55,q.w.length>1||G.F?.17:.1);if(G.F)return holdOn(h,q,perf);if(q.n===G.top)G.wait=performance.now()+2800;good(h,q,perf);
  const r=rows.find(z=>z.q===q),m=q.w.length;
  {if(r){r.ns[h].material.color.copy(C(l.c));r.ds[h].visible=true}
    if(G.seq&&!G.dv)bead((q.n-1)%G.L,m===NL&&need(q)?GOLD:m>1&&need(q)?'#ffffff':l.c);else if(need(q)){bead(G.cnt%12,m===NL?GOLD:l.c);if(++G.cnt%12===0){G.score+=300;arp(6);firework(2);setTimeout(clearBeads,400)}}
    if(need(q)&&m===NL){const sp=q.n===G.top,nm=(sp?(G.dv?'최대공약수':'최소공배수'):'공'+G.W);big(q);if(r)r.p.material.color.copy(C(GOLD));say(`${nm} ${q.n}!`,G.ns.map(x=>G.dv?`${x} ÷ ${q.n} = ${x/q.n}`:`${x} × ${q.n/x}`).join(G.dv?', ':' = '),GOLD,1.7);slam(nm,q.n);if(sp)jackpot(q)}
    else if(m>1&&need(q)){G.score+=50;say(q.n,`${q.w.map(x=>G.ns[x]).join(', ')}의 공${G.W}`,'#fff',1.3)}else say(calc(a,q.n),'',l.c,1.1)}
  hud()}
function hud(){if(CX)crown();$('score').textContent=G.score.toLocaleString();const c=$('combo');c.hidden=G.combo<3;c.firstChild.textContent=G.combo;if(!CX)sideTx()}
const reset=r=>{r.q=null;r.g.visible=false};
let nxK='';
function nextUp(t){const e=$('nx');if(!G.F||CX){e.hidden=true;return}const L=G.notes.filter(q=>q.at>t+(G.held?.02:-G.win)&&q.on==null&&!q.s.some(x=>x)).slice(0,W/H<.95&&NL>3?1:3),k=L.map(q=>q.lab+q.at).join();e.hidden=!L.length;if(k===nxK)return;nxK=k;
  e.innerHTML='<span>다음</span>'+L.map(q=>`<b style="--k:${q.hi?LC[USE[NL][q.w[0]]]:q.lab==='□'?GOLD:'#fff'}">${q.lab==='□'?'□':G.les===1?`<u>${'<i></i>'.repeat(q.pcs)}</u>`:fr(q.shown)}</b>`).join('')}
function step(t,dt){nextUp(t);
  const be=t/G.spb,kk=Math.floor(be);
  if(be<G.lead&&kk!==G.last){G.last=kk;if(kk===0)G.F?say(...LES[G.les].i,'#fff',9):say(G.W+'가 오면 둥!',G.ns.map(a=>`${a}의 ${G.W}`).join(', '),'#fff',9);if(kk===1)G.F?say('끝까지 꾹!','조각이 다 지나갈 때까지 눌러요','#fff',9):say(G.dv?'최대공약수를 찾아요':'최소공배수를 찾아요','함께 치면 깜짝 선물이 나와요','#fff',9);if(kk===2)slam('','준비','#fff');if(kk===3){slam('','시작!');$('say').children[0].innerHTML=$('say').children[1].innerHTML=''}}
  if(G.hot>0){G.hot-=dt;if(G.hot<=0){G.hot=0;fever(false);if(!CX)theme()}gauge()}
  if(G.held){const q=G.held,h=q.on,k=Math.min(1,(t-q.at)/q.len),p=band[h],l=lanes[h];if(t>=q.at+q.len-.02)holdEnd(true);
    else{l.k=Math.max(l.k,.75);l.pk=.35+k*.4;$('pads').children[h].style.setProperty('--h',Math.max(0,k*100)+'%');pieFor(q,t);if(p.hit>.13)strike(p);q.tk=(q.tk||0)-dt;if(G.les===1){const n=Math.min(q.pcs,Math.floor(Math.max(0,k)*q.pcs+.02)+1);if(n!==q.cn){q.cn=n;say(`${one(q)}이 ${n}개`,'',l.c,q.len);if(n>1&&live()){const c=chAt(G.song,Math.max(0,songB()));play('bell',ac.currentTime,.34,c[(n-1)%3]+24+12*Math.floor((n-1)/3),.5)}wave(l.x,'#fff',1.6)}}if(q.tk<=0){q.tk=.12;burst(l.x,.4,0,3,[l.c,'#fff',GOLD],5+k*3);hiss(ac.currentTime,.03,.05+k*.05,3200);buzz(8)}}}
  for(let i=G.ptr;i<G.notes.length;i++){const q=G.notes[i];if(q.at>t+.01)break;
    if((G.auto||G.fr>0&&q.w.length&&!need(q))&&!q.au){q.au=1;if(!G.auto){G.fr--;advUI()}q.w.forEach(h=>{if(!q.s[h])press(h,q)})}
    if(!q.tc&&!G.F){q.tc=1;if(G.tri>0&&!(q.n===G.top&&need(q))){G.tri--;advUI()}}
    if(!q.done&&t>q.at+G.win){q.done=true;if(i===G.ptr)G.ptr++;const ms=q.on!=null?[]:q.w.filter(h=>!q.s[h]);
      if(ms.length){ms.forEach((h,k)=>{q.s[h]=-1;if(k)band[h].sad=0;lanes[h].bad=1});const a=G.ns[ms[0]],r=rows.find(z=>z.q===q);hurt(ms[0],0);
        if(G.F){say('놓쳤어요',explain(q),MISS,1.7);if(r){r.bo.material.color.copy(C('#6b6f9a'));if(q.lab==='□')r.t.material.map=numTex('f'+q.d)}pieFor(q,0)}
        else{if(q.w.length>ms.length)say('하나 더!',`${eun(q.n)} ${ms.map(h=>G.ns[h]).join(', ')}의 ${G.W}이기도 해요`,MISS,1.5);else if(ms.length>1)say('놓쳤어요',`${eun(q.n)} ${ms.map(h=>G.ns[h]).join(', ')}의 공${G.W}예요`,MISS,1.5);else say('놓쳤어요',calc(a,q.n),MISS,1.2);if(r)ms.forEach(h=>r.ns[h].material.color.copy(C('#8a2348')))}hud()}
      else if(!q.w.length&&G.seq&&!G.dv)bead((q.n-1)%G.L,'#8d96e8');
      if(G.seq&&!G.dv&&q.n%G.L===0)setTimeout(clearBeads,Math.min(500,G.spb*500));
      const hl=G.F?q.m===G.hint-1&&q.i===q.c.length-1:q.i===G.hint-1;if(S.hint===0&&hl)setTimeout(()=>{if(mode!=='play')return;if(!G.F)say('이제 수만 보고!','색 힌트가 사라졌어요',GOLD,1.5);else slam('색 없이',['분수만!','세어 봐!','빈칸!','찾아봐!'][G.les])},(G.F?q.len*1000+300:G.spb*280))}}
  const pr=Math.max(0,Math.min(1,(be-G.lead+(G.F?0:1))/G.N));$('prog').firstChild.style.transform=`scaleX(${pr})`;$('runr').style.left=pr*100+'%';$('runr').style.transform=`translateY(${-Math.abs(Math.sin(t/G.sb*Math.PI/2))*5}px)`;
  const FAR=6.7;for(const r of rows)if(r.q){const c=(t-r.q.at)/G.spb;if(c>(G.F?r.q.len/G.spb:1.05)||c<-FAR-.1)reset(r)}
  for(let i=Math.max(0,G.ptr-3);i<G.notes.length;i++){const q=G.notes[i],c=(t-q.at)/G.spb;if(c<-FAR)break;if(c>(G.F?q.len/G.spb:1.05))continue;let r=rows.find(o=>o.q===q);
    if(!r){r=rows.find(o=>!o.q);if(!r)break;r.q=q;r.g.visible=true;r.pg.visible=true;if(G.F){r.pg.visible=G.les!==1;r.pc.forEach((m,j)=>{m.visible=false;if(G.les===1&&j<q.pcs){m.material.map=numTex('p1/'+den(q.d));m.material.needsUpdate=true}});const L=q.len/G.spb*GAP,z=r.zs=Math.max(.66,Math.min(1.12,L/3.1));r.pg.position.set((i%2?1:-1)*HW*.44,.42+.62*z,-Math.min(L*.5,1.5));r.pg.rotation.x=-.82}r.t.material.map=numTex(q.lab);r.t.material.needsUpdate=true;r.p.material.color.copy(C(!G.F&&q.hi&&q.n===G.top?'#ffe88a':'#fff'));r.ns.forEach((m,i)=>m.material.color.copy(C(q.hi&&q.w.includes(i)?lanes[i].c:'#3a429c')));r.ds.forEach((m,i)=>m.visible=q.hi&&q.w.includes(i));
      if(G.F)r.bo.material.color.copy(C(q.hi?lanes[q.w[0]].c:q.lab==='□'?GOLD:i%2?'#eef1ff':'#b4bffa'))}
    const won=q.w.length&&need(q),past=Math.max(0,c),f=Math.min(1,(c+FAR)*1.4);r.g.scale.setScalar(Math.max(.001,f));
    if(G.F){const L=q.len/G.spb*GAP,z=Math.min(0,c*GAP),rest=Math.max(.001,L-Math.max(0,c*GAP)-.42),hit=won||q.s.some(x=>x<0);r.g.position.z=z;r.pg.position.z=-Math.min(L*.5,1.5);r.bo.scale.set(HW*1.84,.3,rest);r.be.scale.set(HW*1.84+.18,.26,rest+.16);r.be.position.z=.08;const eat=Math.max(0,c*GAP),pl=L/q.pcs;r.tk.forEach((m,j)=>{const y=-(j+1)*pl+eat;m.visible=j<q.pcs-1&&y<-.05;m.position.z=y});if(G.les===1)r.pc.forEach((m,j)=>{const y=-(j+.5)*pl+eat;m.visible=j<q.pcs&&y<-pl*.12;const k=Math.max(.5,Math.min(1.05,pl/3.2));m.scale.setScalar(k);m.position.set(((i+j)%2?1:-1)*HW*.44,.4+.6*k,y)});const on=q.on!=null;if(on){r.bo.scale.y=.42+.14*Math.abs(Math.sin(t*16));r.bo.material.color.copy(C(lanes[q.on].c)).lerp(C('#fff'),.18+.18*Math.sin(t*16))}const e=Math.max(0,past-(G.win/G.spb))*3;r.pg.scale.setScalar(r.zs*(on?Math.max(.001,1.05-Math.max(0,past*G.spb/q.len-.55)*2.2):hit?.001:Math.max(.001,1-Math.min(1,e))))}
    else if(won){const e=Math.min(1,past*3.6);r.g.position.z=0;r.pg.position.y=1.05+e*1.4;r.pg.scale.setScalar(Math.max(.001,1+Math.sin(e*3.14)*.4-e*e));r.ns.forEach(m=>m.scale.setScalar(Math.max(.001,1-e*1.6)))}
    else{r.g.position.z=c*GAP;r.pg.position.y=1.05;const s=past>.4?Math.max(.001,1-(past-.4)*1.7):1;r.pg.scale.setScalar(s);r.ns.forEach(m=>m.scale.setScalar(s))}}
  if(!G.end&&be>G.lead+G.N-.05){G.end=true;const ok=G.notes.reduce((a,q)=>a+q.s.filter(x=>x>0).length,0)/G.tot;slam('',ok>.95?'퍼펙트!':ok>.6?'멋져요!':'수고했어요');band.forEach(p=>{p.jump=0;p.joy=3});firework(7);flash('fl',.6);const me=G;setTimeout(()=>{if(G===me&&mode==='play')VS?vsDone():result()},2300)}
}
/* ---------- 결과 ---------- */
const star=(on,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.900z" fill="${on?GOLD:'#3a3f8c'}"/></svg>`;
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function result(){mode='res';const g=G,L=g.L;let ok=0,hit=0;g.notes.forEach(q=>q.w.forEach(h=>{if(q.s[h]>0){hit++;ok+=q.s[h]===1?1:.85}}));
  const pct=Math.round(100*ok/(g.tot+g.nbad)),st=pct>=90?3:pct>=70?2:pct>=40?1:0;if(!g.auto){S.st.p++;S.st.c=Math.max(S.st.c,g.max);if((S.best[bk()]||0)<st)S.best[bk()]=st;save()}
  const tl=tally(g),full=!tl[2]&&!tl[3],gr=pct>=95?'S':pct>=85?'A':pct>=70?'B':'C';$('grade').textContent=gr;$('grade').className='g'+gr;$('rs').innerHTML=`<b>${g.score.toLocaleString()}</b>점`;$('cnt').innerHTML=CN.map((n,i)=>`<span class="n${i}">${n}<b>${tl[i]}</b></span>`).join('')+`<span class="n4">최고 콤보<b>${g.max}</b></span>`;$('rank').innerHTML='';if(!g.auto&&g.score>0)rankIn(g,gr);
  $('rface').src=TH[S.cast[ri(NL)]]||'';$('rt').textContent=g.auto?'시범 연주':['다시 도전!','좋은 출발!','멋진 연주!',full?'풀 콤보!':'완벽한 합주!'][st];$('stars').innerHTML=[1,2,3].map(i=>star(i<=st,28)).join('');
  const t0=performance.now(),up=()=>{const k=Math.min(1,(performance.now()-t0)/700);$('pct').textContent=Math.round(pct*k)+'%';if(k<1)requestAnimationFrame(up)};up();
  $('stat').textContent=`${g.tot}번 중 ${hit}번 쳤어요. 정확도 ${pct}%`;
  const co=h=>LC[USE[NL][h]],fb=$('fb2');fb.hidden=true;delete $('opts').dataset.k;let opts,ans,why;$('leg').innerHTML='';
  if(g.F){$('grid').style.gridTemplateColumns='minmax(0,1fr)';const by=[];g.notes.forEach(q=>(by[q.m]||(by[q.m]=[])).push(q));
    $('grid').innerHTML=by.slice(0,8).map(b=>`<div class="bar">${b.map(q=>`<span class="x ${need(q)?'':'m'}" style="flex:${12*val(q.d)} 1 0;background:${co(q.w[0])}">${fr(q.d)}</span>`).join('')}</div>`).join('');$('leg').innerHTML='<span>한 줄이 한 마디, 길이는 모두 1</span>'+(hit<g.tot?'<span>흐린 칸은 놓친 조각</span>':'');
    const more=(a,n=3)=>{const o=[a];for(const x of shuf([...g.ns]).concat(['1/2','1/3','3/4','1/4','2/3','1/6']))if(o.length<n&&!o.some(y=>Math.abs(val(y)-val(x))<1e-6))o.push(x);return shuf(o)};let o;
    if(g.les===0){const a=shuf([...g.ns]).slice(0,2).sort((x,y)=>val(y)-val(x));ans=a[0];o=shuf(a);$('qt').innerHTML='둘 중 더 오래 누른 분수는?';why=x=>x===ans?`맞아요! 더 오래 눌렀으니 ${jf(a[0],'이','가')} ${fr(a[1])}보다 커요. 1을 적게 나눌수록 한 조각이 커져요.`:`${jf(x,'은','는')} 1을 ${den(x)}조각으로 나눈 것 중 하나라 더 짧아요.`}
    else if(g.les===1){ans=pick(g.ns.filter(x=>nd(x)[0]>1));const[n,d]=nd(ans);o=more(ans);$('qt').innerHTML=`${fr('1/'+d)}이 ${n}개이면?`;why=x=>x===ans?`맞아요! ${fr('1/'+d)}을 ${n}번 이어서 누른 길이가 ${jf(ans,'이에요','예요')}.`:den(x)===d?`${jf(x,'은','는')} ${fr('1/'+d)}이 ${nd(x)[0]}개예요.`:`${jf(x,'은','는')} 1을 ${den(x)}조각으로 나눈 거예요. 여기서는 ${d}조각으로 나눴어요.`}
    else if(g.les===2){let c,z=0;do c=compose(g.ns,4);while((c.length<2||c.length>4)&&z++<60);ans=c[c.length-1];o=more(ans);$('qt').innerHTML=`${sum(c.slice(0,-1))} + □ = 1<br>□에 알맞은 분수는?`;why=x=>x===ans?`맞아요! ${sum(c)} = 1이에요.`:val(x)>val(ans)?`${jf(x,'은','는')} 너무 길어요. 1을 넘어가요.`:`${jf(x,'은','는')} 짧아서 1이 되기에 모자라요.`}
    else{ans=pick(g.ns);const[n,d]=nd(ans),k=pick([2,3].filter(k=>d*k<=12)),e=`${n*k}/${d*k}`;o=more(ans);$('qt').innerHTML=`${jf(e,'과','와')} 크기가 같은 분수는?`;why=x=>x===ans?`맞아요! 분모와 분자를 똑같이 ${jo(k,'으로','로').replace('3으로','3으로')} 나누면 ${jf(ans,'이에요','예요')}. 누르는 길이도 같아요.`:`${jf(x,'은','는')} ${fr(e)}보다 누르는 길이가 ${val(x)>val(e)?'길어요':'짧아요'}.`}
    opts=o.map(x=>[x,fr(x)])}
  else{const top=g.top,W=g.W;let cols=1;for(let d=1;d<=Math.min(12,L);d++)if(L%d===0)cols=d;if(!g.seq)cols=9;else if(g.dv)cols=Math.min(12,Math.max(...g.ns));$('grid').style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;
    $('grid').innerHTML=g.notes.map(q=>{const m=q.w.length;if(!m)return`<span>${q.n}</span>`;const b=m===NL?GOLD:m===1?co(q.w[0]):`linear-gradient(90deg,${q.w.map((h,i)=>`${co(h)} ${100*i/m}% ${100*(i+1)/m}%`).join(',')})`;return`<span class="x ${q.s.some(x=>x<0)?'m':''}" style="background:${b}">${q.n}</span>`}).join('');
    $('leg').innerHTML=g.ns.map((a,i)=>`<span><i style="background:${co(i)}"></i>${a}의 ${W}</span>`).join('')+`<span><i style="background:${GOLD}"></i>모두의 공${W}</span>`+(hit<g.tot?'<span>흐린 칸은 놓친 수</span>':'');
    if(!g.seq||g.dv){const cand=x=>x>0&&x!==top,w=[];const all=[...Array(120)].map((_,i)=>i+1).filter(n=>n!==top&&g.ns.every(a=>fits(a,n,g.dv)));if(all.length)w.push(g.dv?all[all.length-1]:all[0]);for(const x of shuf(g.ns.concat(g.dv?[top*2,top+1,g.ns[0]]:[top+g.ns[0],top-g.ns[0],top+g.ns[1]])))if(cand(x)&&!w.includes(x)&&w.length<2)w.push(x);ans=top;
      const nm=g.dv?'최대공약수':'최소공배수';$('qt').textContent=`${g.ns.join(', ')}의 ${jo(nm,'는','는')}?`;opts=[top,...w].sort((x,y)=>x-y).map(x=>[x,x]);
      why=x=>{if(x===ans)return`맞아요! ${jo(top,'은','는')} ${g.ns.join(', ')} 모두의 ${W} 가운데 가장 ${g.dv?'큰':'작은'} 수예요.`;const no=g.ns.filter(a=>!fits(a,x,g.dv));return no.length?`${eun(x)} ${no.join(', ')}의 ${W}가 아니에요.`:`${eun(x)} 공${W}지만, 더 ${g.dv?'큰':'작은'} 수가 있어요.`}}
    else{const cm=[];for(let n=L;n<=g.N;n+=L)cm.push(n);const last=cm[cm.length-1],P=g.ns.reduce((a,b)=>a*b),w=[];ans=last+L;for(const x of[P!==L&&P<200?last+P:0,last+g.ns[NL-1],last+g.ns[NL-2],last+g.ns[0],ans+1])if(x&&x!==ans&&!w.includes(x)&&w.length<2)w.push(x);
    $('qt').textContent=`모두 함께 친 수는 ${cm.join(', ')}. 연주가 계속되면 다음은?`;opts=[ans,...w].sort((x,y)=>x-y).map(x=>[x,x]);
    why=x=>{if(x===ans)return`맞아요! ${L}씩 커지니까 ${ans}. 처음 만난 ${i_(L)} ${g.ns.join(', ')}의 최소공배수예요.`+(NL===2&&P!==L?` ${g.ns[0]} × ${g.ns[1]} = ${P}보다 먼저 만났어요.`:'');const no=g.ns.filter(a=>x%a);return no.length?`${eun(x)} ${no.join(', ')}의 배수가 아니에요.`:`${eun(x)} 공배수지만, 그보다 먼저 만나는 수가 있어요.`}}}
  $('opts').innerHTML=opts.map(([v,h])=>`<button data-v="${v}">${h}</button>`).join('');
  $('opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||$('opts').dataset.k)return;const x=g.F?b.dataset.v:+b.dataset.v;fb.hidden=false;fb.innerHTML=why(x);if(x===ans){b.className='ok';$('opts').dataset.k=1;meetSnd();firework(4);band.forEach(p=>{p.jump=0;p.joy=2})}else{b.className='no';b.disabled=true;play('bad',ac.currentTime,.4);b.animate([{translate:'-6px'},{translate:'6px'},{translate:'0'}],{duration:200})}};
  $('next').textContent=g.auto?'내가 해 보기':si()<sets().length-1?(g.F?'다음 분수':'다음 수'):g.F&&S.les<3?'다음 배움':'새 곡 고르기';show('res');$('res').scrollTop=0;rows.forEach(reset);fever(false);drawPie([]);theme()}

/* ---------- 고르기 화면 ---------- */

const PAL=[['#ff6f91','#ffb35c'],['#3aa0ff','#5fe0d0'],['#8a5cf6','#f07ad8'],['#19b37d','#b4e04f'],['#ff8a3c','#ffd84a'],['#4a63f0','#8ab8ff'],['#e8457a','#b06af5']];
const lab=q=>S.mode?q.map(fr).join('&nbsp; '):q.join(' · ');
/* 넘기는 소리: 실로폰을 주르륵 훑듯 한 음씩, 바람 소리는 넘기는 쪽에서 */
let flT=0,flN=0;function flick(k,dir){if(!live())return;const t=ac.currentTime,p=performance.now(),fast=p-flT<130;flN=fast?flN+1:0;flT=p;if(pv)stopPv();const S5=[0,2,4,7,9],m=67+S5[k%5]+12*Math.floor((k%15)/5),pan=ac.createStereoPanner?ac.createStereoPanner():null,o=pan||out;if(pan){pan.pan.value=dir*.55;pan.connect(out);setTimeout(()=>pan.disconnect(),1600)}
  play('mar',t,fast?.5:.62,m,.5,o);play('bell',t+.012,.16,m+12,.5,o);if(flN%2===0){const s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();s.buffer=noise;q.type='bandpass';q.Q.value=1.1;q.frequency.setValueAtTime(700,t);q.frequency.exponentialRampToValueAtTime(3800,t+.07);q.frequency.exponentialRampToValueAtTime(900,t+.2);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.17,t+.06);v.gain.exponentialRampToValueAtTime(.0001,t+.21);s.connect(q);q.connect(v);v.connect(o);s.start(t,Math.random()*.5,.24)}}
/* 멈추는 소리: 톡 내려앉고 화음이 반짝 */
function landSnd(){if(!live())return;const t=ac.currentTime,c=SONGS[S.song].chd[0];tone('sine',150,t,.3,.75,44);play('boom',t,.32);play('crs',t,.22);hiss(t,.04,.2,2200);[0,1,2,0].forEach((j,i)=>play('vib',t+.02+i*.035,.24,c[j]+(i===3?24:12),.7));play('bell',t+.13,.2,c[0]+36,.9)}
/* 노래 고르기: 앨범을 휙휙 넘긴다. 가운데 온 앨범이 지금 곡 */
const CV=$('cov'),ORD=SONGS.map((_,i)=>i).sort((a,b)=>SONGS[a].g-SONGS[b].g||a-b),N1=ORD.length,mod=k=>((k%N1)+N1)%N1;let cards=[],cen=null,wd,disc,CW=120,pos=0,goal=0,idle=true,dg=null;
/* 진짜 원통: 앨범이 둥근 회전판 둘레에 서 있고, 끝 없이 돈다 */
const TH1=30,curK=()=>mod(Math.round(pos));
function covers(){CV.innerHTML='<div id="wd"><div id="disc"><i></i></div>'+ORD.map((i,k)=>{const s=SONGS[i];return`<button data-k="${k}" aria-label="${s.n}" style="--a:${PAL[k%7][0]};--b:${PAL[k%7][1]}"><i class="th"></i><i class="th"></i><i class="th"></i><div class="face"></div><img data-z="${s.z}" src="${TH[s.z]||''}" alt="" draggable="false"><b>${s.n}</b><u><i></i><i></i><i></i></u></button>`}).join('')+'</div>';
  $('tabs').innerHTML=CAT.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');wd=$('wd');disc=$('disc').firstChild;cards=[...wd.querySelectorAll('button')];cen=null;fitCov();goCard(ORD.indexOf(S.song),false)}
/* 친구들 발밑과 조작판 사이를 꽉 채운다 */
function fitCov(){const e=document.querySelector('.songs'),low=H<520,b=px(0,0,SZ+1)[1]+(low?-6:6),c=document.querySelector('.ctl').offsetTop+(low?0:12),h=Math.max(96,c-b),tiny=!low&&h<150,t=low||tiny?6:52;e.classList.toggle('tiny',tiny);e.style.top=c-h+'px';e.style.height=h+'px';CW=Math.round(Math.max(64,Math.min((h-t)/1.42,W*.36,200)));CV.style.setProperty('--cw',CW+'px');CV.style.height=h-t+'px'}
function goCard(k,sm=true){const c=Math.round(goal);let d=mod(k-c);if(d>N1/2)d-=N1;turn(c+d,sm)}
function turn(p,sm=true){goal=p;idle=false;if(!sm||calm){pos=goal;flow(0)}}
const step1=d=>{audio();turn(Math.round(goal)+d)};
function spinCov(dt,pl){if(!cards.length)return;if(!dg&&!idle){const d=goal-pos;pos+=d*(1-Math.exp(-dt*(Math.abs(d)>2?6.5:10)));if(Math.abs(goal-pos)<.012){pos=goal;idle=true;flow(pl);settle();return}}flow(pl)}
function flow(pl=0){const R1=CW*2.12;wd.style.transform=`translateZ(${-R1}px) rotateX(-7deg)`;disc.style.transform=`rotate(${-pos*TH1}deg)`;
  cards.forEach((c,k)=>{let d=mod(k-pos);if(d>N1/2)d-=N1;const a=Math.abs(d);if(a>5.5){if(c.style.display!=='none')c.style.display='none';return}if(c.style.display)c.style.display='';
    const f=Math.max(0,1-a),l=a<.5?1:Math.max(.34,1-.17*a),L=l.toFixed(2);
    c.style.transform=`rotateY(${d*TH1}deg) translateZ(${R1+f*CW*.2}px) translateY(${-f*CW*.03-(a<.5?pl*CW*.025:0)}px) rotateY(${a>3?180:-d*(a<1.5?4:0)}deg) scale(${1+f*.06})`;if(c.L!==L){c.L=L;c.style.setProperty('--l',L);c.classList.toggle('far',a>2.6)}});
  const u=Math.round(pos);if(u!==cen){const old=cen;cen=u;const k=mod(u),s=SONGS[ORD[k]];cards.forEach((c,j)=>{c.setAttribute('aria-pressed',j===k);c.tabIndex=j===k?0:-1});[...$('tabs').children].forEach((t,i)=>t.setAttribute('aria-pressed',i===s.g));titleTx(s);if(old!==null&&u!==old)whip(k,Math.sign(u-old),Math.abs(u-old))}}
/* 제목 크기: 글자 수로 정해 폭을 꽉 채운다 */
function titleTx(s){const low=H<520,em=[...s.n].reduce((a,c)=>a+(c===' '?.26:.88),0),w=low?W*.3:W/H<.95?W*.64:460,e=$('sn');e.textContent=s.n;e.style.fontSize=Math.max(24,Math.min(w/em,low?30:Math.min(H*(W/H<.95?.048:.05),50)))+'px';$('sb').textContent=s.by;const p=PAL[ORD.indexOf(SONGS.indexOf(s))%7];$('disp').style.setProperty('--a',p[0]);$('disp').style.setProperty('--b',p[1]);eqM[0].color.set(p[0]);eqM[1].color.set(p[1]);return p}
/* 한 장 넘길 때: 제목이 날아들고 색 띠가 지나가며 무대가 휙 돌아간다 */
let swing=0,spinV=0,spinA=0,eqJ=0;
function whip(k,dir,n){flick(k,-dir);buzz(8);const pw=Math.min(1.6,.8+n*.3+(flN>1?.35:0));swing=Math.max(-1.7,Math.min(1.7,swing-dir*pw));spinV-=dir*11*pw;eqJ=1;band.forEach((p,i)=>{p.hop=-.04*i;p.joy=.35;p.jf='star'});
  if(calm)return;$('disp').getAnimations().forEach(a=>a.cancel());$('disp').animate([{transform:`translateY(-50%) perspective(500px) translateX(${dir*60}%) rotateY(${dir*85}deg) scale(1.1)`,opacity:0},{transform:`translateY(-50%) perspective(500px) translateX(${-dir*4}%) rotateY(${-dir*16}deg) scale(1.04)`,opacity:1,offset:.55},{transform:'translateY(-50%) perspective(500px) translateX(0%) rotateY(0deg) scale(1)',opacity:1}],{duration:290,easing:'cubic-bezier(.15,.8,.3,1)'});
  const e=document.createElement('i'),p=PAL[k%7];e.className='sweep';e.style.background=`linear-gradient(90deg,#fff0,${p[0]},#fff,${p[1]},#fff0)`;$('fx').append(e);e.animate([{transform:`translateX(${dir*130}%) skewX(-18deg)`},{transform:`translateX(${-dir*130}%) skewX(-18deg)`}],{duration:340,easing:'cubic-bezier(.3,.1,.5,1)'}).onfinish=()=>e.remove()}
/* 멈춰서 곡이 정해질 때: 제목이 쾅 */
function impact(){const p=PAL[ORD.indexOf(S.song)%7],card=cards[curK()];shake=.7;eqJ=1.6;firework(3);wave(0,p[0],HW*1.9);band.forEach(q=>{q.jump=0;q.joy=1.2;q.jf='star';burst(q.g.position.x,3,SZ+2,9,[...p,GOLD,'#fff'],11)});buzz(24);flash('fl',.3,300);
  if(calm)return;$('disp').getAnimations().forEach(a=>a.cancel());$('disp').animate([{transform:'translateY(-50%) scale(1.75) rotate(-5deg)',opacity:.2},{transform:'translateY(-50%) scale(.9) rotate(1.5deg)',opacity:1,offset:.42},{transform:'translateY(-50%) scale(1.05)',offset:.7},{transform:'translateY(-50%)'}],{duration:430,easing:'cubic-bezier(.2,.8,.3,1)'});
  const d=card;d.classList.remove('hit');void d.offsetWidth;d.classList.add('hit')}
function settle(){if(!cards.length)return;goal=pos=Math.round(pos);idle=true;flow();const i=ORD[curK()];if(i===S.song){if(!pv&&mode==='title'&&ac)preview();return}S.song=i;theme();const s=SONGS[i];titleTx(s);save();landSnd();impact();preview(.5)}
/* 끌면 끄는 만큼 돌고, 휙 던지면 관성으로 여러 장이 돈다. 무대 위에서도 똑같다 */
const TT=$('title');let dgT=0;
TT.addEventListener('pointerdown',e=>{if(e.target.closest('.ctl,.top,.ar,#tabs')||e.button>0||dg)return;dg={id:e.pointerId,x:e.clientX,p:pos,l:e.clientX,t:performance.now(),v:0,m:0}});
addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const n=performance.now(),dx=e.clientX-dg.x;dg.m=Math.max(dg.m,Math.abs(dx));if(n>dg.t){dg.v=.5*dg.v+.5*(e.clientX-dg.l)/(n-dg.t);dg.t=n;dg.l=e.clientX}if(dg.m>6){if(!dg.g){dg.g=1;dg.x=e.clientX;return}pos=goal=dg.p-dx/(CW*.95);idle=false}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(!dg||e.pointerId!==dg.id)return;const g=dg;dg=null;if(!g.g)return;audio();dgT=performance.now();const v=performance.now()-g.t>90?0:g.v,b=Math.round(g.p);let t=Math.round(pos-Math.max(-9,Math.min(9,v*230/CW)));if(t===b&&Math.abs(e.clientX-g.x)>24)t=b-Math.sign(e.clientX-g.x);turn(t)});
TT.addEventListener('click',e=>{if(performance.now()-dgT<350){e.stopPropagation();e.preventDefault()}},true);
CV.addEventListener('wheel',e=>{e.preventDefault();const d=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX,n=performance.now();if(Math.abs(d)>3&&n-(CV.w||0)>110){CV.w=n;step1(Math.sign(d))}},{passive:false});
CV.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();const k=+b.dataset.k;if(k===curK()&&idle){band.forEach(p=>p.jump=0);preview()}else goCard(k)});
CV.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step1(d)}});
/* 화살표는 꾹 누르면 계속 돈다 */
[['cprev',-1],['cnext',1]].forEach(([id,d])=>{let t=0,h=0;const off=()=>{clearTimeout(t);clearInterval(t)};$(id).addEventListener('pointerdown',()=>{h=0;off();t=setTimeout(()=>{h=1;step1(d);t=setInterval(()=>mode==='title'?step1(d):off(),150)},380)});for(const n of['pointerup','pointercancel','pointerleave'])$(id).addEventListener(n,off);$(id).onclick=()=>{if(h){h=0;return}step1(d)}});
/* 조작판: 누른 쪽으로 살짝 기울고, 노래를 돌리면 함께 기운다 */
const DK=document.querySelector('.ctl');let tx=0,tz=0,tl='';DK.addEventListener('pointerdown',e=>{tx=(e.clientX/W-.5)*9;tz=3});
function deck(dt){tx*=Math.exp(-7*dt);tz*=Math.exp(-7*dt);const t=calm?'':`perspective(900px) rotateX(${(11+tz).toFixed(2)}deg) rotateY(${(tx-swing*4).toFixed(2)}deg)`;if(t!==tl)DK.style.transform=tl=t}
function flip(){if(!calm)DK.animate([{transform:'perspective(900px) translateY(30%) rotateX(-80deg)'},{transform:'perspective(900px) rotateX(20deg)',offset:.65},{transform:'perspective(900px) rotateX(11deg)'}],{duration:460,easing:'cubic-bezier(.2,.8,.3,1)'})}
function menu(){const s=SONGS[S.song],ns=nums();titleTx(s);
  $('modes').innerHTML=['배수','약수','분수'].map((t,i)=>`<button data-i="${i}" aria-pressed="${(S.mode?2:S.dv)===i}">${t} 비트</button>`).join('');
  $('les').hidden=!S.mode;$('les').innerHTML=LES.map((l,i)=>`<button data-i="${i}" aria-pressed="${S.les===i}">${l.t}</button>`).join('');
  $('keys').innerHTML=LEVEL.map((l,i)=>`<button data-i="${i}" aria-pressed="${S.lv===i}"><span>${USE[l.n].map(c=>`<i style="--k:${LC[c]}"></i>`).join('')}</span>${l.t} ${l.n}버튼</button>`).join('');
  $('sets').innerHTML=sets().map((q,i)=>{const b=S.best[bk(q)]||0;return`<button data-i="${i}" aria-pressed="${si()===i}">${lab(q)}${b?' '+star(1,14).repeat(b):''}</button>`}).join('');
  $('demo').textContent=duel?S.dn+'명':'시범';$('start').textContent=duel?'대결 시작':'연주 시작';spd();hintTx();fit();
  if(S.mode){setBeads(0);const c=compose(ns,5);drawPie(c.map(d=>[1/val(d),LC[USE[NL][ns.indexOf(d)]]]))}else{drawPie([]);const L=S.dv?Math.max(...ns):ns.reduce(lcm);setBeads(L);beads.forEach((b,i)=>{const w=ns.map((a,h)=>fits(a,i+1,S.dv)?h:-1).filter(h=>h>=0);if(w.length)b.m.material.color.copy(C(w.length===NL?GOLD:w.length>1?'#fff':LC[USE[NL][w[0]]]))})}save()}
const spd=()=>$$('.spn').forEach(o=>{o.innerHTML=SPEED[S.sp][0]+'<i></i>';o.style.setProperty('--p',(S.sp+1)*20+'%')});
function home(){vsEnd();mode='title';document.body.classList.toggle('frac',S.mode===1);if(G&&G.lp){hum(0);G.lp.disconnect()}G=null;rows.forEach(reset);if(ac)ac.resume().catch(()=>{});show('title');menu();covers();flip();preview()}
const btn=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b){audio();f(+b.dataset.i)}},tap=()=>ac&&play('tap',ac.currentTime,.5);
btn('modes',i=>{settle();S.mode=+(i===2);if(i<2)S.dv=i;tap();document.body.classList.toggle('frac',i===2);menu();fitCov();flow();flip();band.forEach(p=>p.jump=0)});btn('tabs',i=>goCard(ORD.findIndex(k=>SONGS[k].g===i)));
btn('les',i=>{S.les=i;tap();menu();$('sets').scrollLeft=0;band.forEach(p=>p.hop=0)});btn('keys',i=>{S.lv=i;tap();menu();$('sets').scrollLeft=0;band.forEach(p=>p.jump=0)});btn('sets',i=>{const x=$('sets').scrollLeft;setSi(i);tap();menu();$('sets').scrollLeft=x});
btn('chips',i=>{let k=Z.findIndex(q=>q.id===S.cast[i]);do k=(k+1)%12;while(S.cast.slice(0,NL).includes(Z[k].id));const j=S.cast.indexOf(Z[k].id);if(j>=0)S.cast[j]=S.cast[i];S.cast[i]=Z[k].id;menu();band[i].jump=0;play('pop',ac.currentTime,.6);bub2(i,Z[k].n)});
function bub2(i,t){const[x,y]=headAt(i),e=document.createElement('div');e.className='bub';e.textContent=t;e.style.cssText=`left:${x}px;top:${y+8}px`;$('title').append(e);setTimeout(()=>e.remove(),900)}
$$('[data-sp]').forEach(b=>b.onclick=()=>{S.sp=Math.max(0,Math.min(4,S.sp+ +b.dataset.sp));spd();save();tap()});
const hintTx=()=>{$('hint').innerHTML=`색 힌트<b>${HINT[S.hint]}</b>`;$('ord').hidden=!!S.mode;$('ord').innerHTML=`수<b>${S.ord?'섞어서':'차례로'}</b>`};
$('ord').onclick=()=>{audio();S.ord=+!S.ord;hintTx();save();tap()};
$('hint').onclick=()=>{audio();S.hint=(S.hint+1)%3;hintTx();save();tap()};
$('start').onclick=()=>{settle();duel?vsStart():begin(false)};$('demo').onclick=()=>{settle();if(duel)return openDuel();begin(true)};$('home').onclick=home;$('again').onclick=()=>begin(G.auto);
$('next').onclick=()=>{if(G.auto)return begin(false);if(si()<sets().length-1){setSi(si()+1);menu();begin(false)}else if(S.mode&&S.les<3){S.les++;home()}else{S.song=(S.song+1)%SONGS.length;home()}};
const sy=d=>()=>{S.sync=Math.max(-300,Math.min(400,S.sync+d));$('syncv').textContent=S.sync/1000+'초';save()};const neoTx=()=>{for(const[i,v]of[['neo',S.neon],['lit',S.lite]])[...$(i).children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===v))};btn('lit',i=>{S.lite=i;save();tap();neoTx();lite()});btn('neo',i=>{S.neon=i;save();tap();neoTx();theme()});$('syncBtn').onclick=()=>{sy(0)();neoTx();show('syn');$('title').hidden=false};$('sm').onclick=sy(-20);$('sp').onclick=sy(20);$('sok').onclick=()=>show('title');
let cd=0;const paused=()=>{clearInterval(cd);$('pbtn').hidden=false;$('pt').textContent='잠깐 멈춤'};
function pause(){if(mode!=='play'||G.end)return;if(G.held)hum(0);G.pt=clock();mode='pause';ac.suspend().catch(()=>{});paused();show('pau')}
$('pause').onclick=$('vpause').onclick=pause;$('resume').onclick=()=>{let n=3;$('pbtn').hidden=true;$('pt').textContent=n;clearInterval(cd);cd=setInterval(()=>{if(--n)$('pt').textContent=n;else{clearInterval(cd);show('play');fever(!split()&&G.hot>0);const g=G;wake(()=>{if(G!==g||mode!=='pause')return;const p=performance.now()/1000;g.t0=ac.currentTime-g.pt;g.p0=p-g.pt;g.lc=-1;g.lp0=p;g.dead=0;mode='play'})}},600)};
$('re2').onclick=()=>{const a=G.auto;wake(()=>split()?vsStart():begin(a))};$('quit').onclick=home;
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='play')pause();else if(mode==='pause')paused();else if(ac)stopPv()}});
/* 첫 화면 */
$$('[data-f]').forEach(e=>e.innerHTML=fr(+e.dataset.f));
$('fc1').innerHTML=['rabbit','dragon','pig'].map(z=>`<img data-z="${z}" alt="">`).join('');$('fc2').innerHTML=['tiger','monkey','rooster'].map(z=>`<img data-z="${z}" alt="">`).join('');
const SL=$('slides'),arts=[...SL.children];$('dots').innerHTML=arts.map(()=>'<i></i>').join('');const curS=()=>{const m=SL.scrollLeft+SL.clientWidth/2;let b=0;arts.forEach((a,i)=>{if(Math.abs(a.offsetLeft-SL.offsetLeft+a.offsetWidth/2-m)<Math.abs(arts[b].offsetLeft-SL.offsetLeft+arts[b].offsetWidth/2-m))b=i});return b};
const goS=i=>{const a=arts[(i+arts.length)%arts.length];SL.scrollTo({left:a.offsetLeft-SL.offsetLeft-(SL.clientWidth-a.offsetWidth)/2,behavior:calm?'auto':'smooth'})},tilt3=()=>{if(!calm)arts.forEach(a=>{const d=(a.offsetLeft-SL.offsetLeft+a.offsetWidth/2-SL.scrollLeft-SL.clientWidth/2)/a.offsetWidth,m=Math.max(-1,Math.min(1,d));a.style.transform=`perspective(800px) translateZ(${-Math.abs(m)*90}px) rotateY(${-m*48}deg)`})},dot=()=>[...$('dots').children].forEach((d,i)=>d.className=i===curS()?'on':'');SL.addEventListener('scroll',()=>{dot();tilt3()},{passive:true});dot();tilt3();
let hold=0;SL.addEventListener('pointerdown',()=>hold=performance.now()+9000);SL.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();hold=performance.now()+9000;goS(curS()+d)}});
if(!calm)setInterval(()=>{if(mode==='splash'&&performance.now()>hold)goS(curS()+1)},3600);
$('enter').onclick=()=>{audio();const t=ac.currentTime;play('crs',t,.4);[72,76,79,84].forEach((m,i)=>play('bell',t+i*.06,.3,m,1));flash('fl',.9,600);lobby()};
$('back').onclick=()=>lobby();$('lback').onclick=()=>{if(ac)stopPv();clearTimeout(pvT);mode='splash';show('splash');fit();theme();introLogo()};
/* 누르기 */
const at={},laneAt=x=>{const r=$('pads').getBoundingClientRect();return Math.max(0,Math.min(NL-1,Math.floor((x-r.left)/r.width*NL)))},P=$('play');
P.addEventListener('pointerdown',e=>{if(e.target.closest('#pause')||G.auto)return;e.preventDefault();press(at[e.pointerId]=laneAt(e.clientX))});
P.addEventListener('pointermove',e=>{if(at[e.pointerId]==null||S.mode)return;const l=laneAt(e.clientX);if(l!==at[e.pointerId])press(at[e.pointerId]=l)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{const l=at[e.pointerId];delete at[e.pointerId];if(l!=null&&!Object.values(at).includes(l))release(l)});
P.addEventListener('touchstart',e=>{if(!e.target.closest('#pause'))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>mode==='play'&&e.preventDefault());
addEventListener('keydown',e=>{if(e.repeat||mode!=='play'&&mode!=='pause')return;if(mode==='play'&&split()&&vk(e,press))return;if(e.code==='Escape')return mode==='play'?pause():$('pbtn').hidden||$('resume').click();if(mode!=='play'||G.auto)return;
  const c=e.code==='Space'?' ':e.code.replace('Key',''),n=+e.key,i=KEYS[NL].indexOf(c),j=i>=0?i:n>=1&&n<=NL?n-1:-1;if(j>=0){e.preventDefault();press(j)}});
addEventListener('keyup',e=>{if(!G||!G.F)return;if(split())return vk(e,release);const c=e.code==='Space'?' ':e.code.replace('Key',''),i=KEYS[NL].indexOf(c),n=+e.key,j=i>=0?i:n>=1&&n<=NL?n-1:-1;if(j>=0)release(j)});
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(split()&&mode!=='play'&&mode!=='pause'&&mode!=='res')return;fit();rows.forEach(reset);theme();if(mode==='title'){fitCov();flow()}},120)});

/* 얼굴 사진: 한 명씩 틈틈이 찍는다 */
function thumbs(){const q=[...Z.map(z=>z.id)].sort((a,b)=>S.cast.includes(b)-S.cast.includes(a)),shot=Figs.shots(RAW);const one=()=>{const k=q.shift();if(!k){bootDone();return}
  try{const lc=LC[Z.findIndex(z=>z.id===k)%4];if(!booted)FC[k]=shot(k,lc,true);TH[k]=shot(k,lc);$$(`img[data-z=${k}]`).forEach(i=>i.src=TH[k])}catch(e){}bootTick(k);setTimeout(one,30)};one()}


/* 문제가 생기면 멈춰 있지 말고 알려 준다 */
function trouble(m){const e=$('oops');e.hidden=false;e.querySelector('span').textContent=m}
$('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();trouble('화면이 지워졌어요')});$('gl').addEventListener('webglcontextrestored',()=>{$('oops').hidden=true});
/* 느린 기기: 관객·그림자·뒷벽 막대·전구를 쉬게 한다 */
function lite(){const v=!S.lite;pen.visible=blb.visible=sun.castShadow=v;eq.flat().forEach(m=>m.visible=v);RAW.setPixelRatio(prV);R.setSize(innerWidth,innerHeight,false)}lite();
let errN=0;

/* ---------- 문 열기: 친구 열둘이 하나씩 모이면 시작 ---------- */
const FC={};let booted=0,bN=0;$('bring').innerHTML=Z.map((z,i)=>`<i style="--r:${i*30}deg;--c:${LC[i%4]}" data-b="${z.id}"></i>`).join('');
function bootTick(k){const e=document.querySelector(`[data-b=${k}]`);if(booted)return;if(e&&FC[k])e.innerHTML=`<img src="${FC[k]}" alt="">`;$('bbar').firstChild.style.transform=`scaleX(${++bN/12})`}
function bootDone(){if(booted)return;booted=1;setTimeout(()=>{$('boot').classList.add('open');introLogo();setTimeout(()=>$('boot').remove(),900)},260)}
window.setTimeout(bootDone,9000);
function introLogo(){hero.forEach((p,i)=>{p.jump=calm?9:0;p.joy=1.5});firework(5);if(calm)return;const L=$$('#logo h1 span'),sp=$('splash');sp.classList.remove('in');void sp.offsetWidth;sp.classList.add('in');
  L.forEach((e,i)=>e.animate([{transform:'perspective(700px) translate3d(0,-60vh,420px) rotateX(-70deg) rotateZ(-20deg)',opacity:0},{transform:'perspective(700px) translate3d(0,6%,0) scale(1.18,.8)',opacity:1,offset:.6},{transform:'perspective(700px) translate3d(0,-7%,0) scale(.95,1.07)',offset:.8},{transform:'none'}],{duration:620,delay:120+i*130,fill:'backwards',easing:'cubic-bezier(.4,0,.5,1)'}));
  setTimeout(()=>{if(mode==='splash'){flash('fl',.7,500);firework(6);shake=0;hero.forEach(p=>{p.jump=0})}},120+4*130+400)}
/* ---------- 로비 ---------- */
let duel=false;const starsOf=p=>Object.entries(S.best).filter(([k])=>p(k)).reduce((a,[,v])=>a+v,0),RANK=[[0,'새싹 드러머'],[6,'두드림 연주자'],[15,'리듬 탐험가'],[30,'비트 대장'],[55,'십이지 마에스트로']];
const TILE=[['배수 비트','배수가 오면 둥!',['#ff5c86','#ff9a4a'],k=>k[0]==='0'&&!k.startsWith('0/d'),'<div class="art mul"><i>3</i><i>4</i><b>12</b></div>'],['약수 비트','나누어떨어지면 둥!',['#7a4df0','#d45fe0'],k=>k.startsWith('0/d'),'<div class="art mul dv"><b>12</b><i>3</i><i>4</i></div>'],['분수 비트','크기만큼 꾹!',['#1787f0','#18c7c0'],k=>k[0]==='1','<div class="art fra"><i>'+fr('1/2')+'</i><i>'+fr('1/4')+'</i><i>'+fr('1/4')+'</i></div>'],['친구와 대결','2명에서 4명까지',['#0fa36f','#a4d32e'],null,'']];
function lobby(){vsEnd();duel=false;mode='lobby';if(G&&G.lp){hum(0);G.lp.disconnect()}G=null;rows.forEach(reset);document.body.classList.remove('frac');show('lobby');lobTx();fit();if(!calm){[$('cont'),...$('tiles').children].forEach((e,i)=>e.animate([{transform:'perspective(700px) translateY(70px) rotateX(-75deg)',opacity:0},{transform:'perspective(700px) translateY(-6px) rotateX(12deg)',opacity:1,offset:.65},{transform:'perspective(700px) rotateX(0deg)',opacity:1}],{duration:480,delay:60+i*70,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1)'}))}hero.forEach(p=>p.jump=0);preview(.3)}
function lobTx(){const all=starsOf(()=>true),i=RANK.filter(x=>all>=x[0]).length-1,nx=RANK[i+1],s=SONGS[S.song],me=Z.find(z=>z.id===S.cast[0]),face=k=>`<img data-z="${k}" src="${TH[k]||''}" alt="">`;
  $('mef').innerHTML=face(S.cast[0]);$('men').textContent=RANK[i][1];$('mebar').firstChild.style.transform=`scaleX(${nx?(all-RANK[i][0])/(nx[0]-RANK[i][0]):1})`;$('mes').innerHTML=star(1,20)+`<b>${all}</b>`;
  const k=ORD.indexOf(S.song)%7,nm=S.mode?LES[S.les].t:(S.dv?'약수 비트':'배수 비트');
  $('cont').style.cssText=`--a:${PAL[k][0]};--b:${PAL[k][1]}`;$('cont').innerHTML=`<span class="cv">${face(s.z)}</span><span class="tx"><small>${S.st.p?'이어서 연주하기':'바로 연주하기'}</small><b>${s.n}</b><em>${nm} ${lab(nums())}</em></span><span class="pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>`;
  $('tiles').innerHTML=TILE.map((t,i)=>`<button data-i="${i}" style="--a:${t[2][0]};--b:${t[2][1]}">${i<3?t[4]:`<div class="art duo">${face(S.dk[0])}<b>VS</b>${face(S.dk[1])}</div>`}<b>${t[0]}</b><small>${t[1]}</small>${t[3]&&starsOf(t[3])?`<u>${star(1,13)}${starsOf(t[3])}</u>`:''}</button>`).join('');
  $('rec').innerHTML=S.st.p?`<span>연주 <b>${S.st.p}번</b></span><span>최고 콤보 <b>${S.st.c}</b></span>`:''}
$('cont').onclick=()=>{audio();stopPv();begin2()};
function begin2(){mode='title';document.body.classList.toggle('frac',S.mode===1);menu();begin(false)}
$('tiles').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();const i=+b.dataset.i;tap();if(i===3)return openDuel();duel=false;S.mode=+(i===2);if(i<2)S.dv=i;save();home()};
$('mef').onclick=()=>{audio();let k=Z.findIndex(z=>z.id===S.cast[0]);k=(k+1)%12;const j=S.cast.indexOf(Z[k].id);if(j>0)S.cast[j]=S.cast[0];S.cast[0]=Z[k].id;save();lobTx();placeHero();hero[0].jump=0;play('pop',ac.currentTime,.6)};
/* ---------- 대결 ---------- */
const PC=['#ff8a3c','#35c8ff','#b4e04f','#ff8fd0'],wide=()=>innerWidth>=820&&innerHeight>=480&&innerWidth/innerHeight>1.15;let dw=null,dFrom='lobby';
const DW=()=>wide()&&dw!==0;
function openDuel(){dFrom=mode;duelTx();show('duel');$(mode==='title'?'title':'lobby').hidden=false}
function duelTx(){const w=DW();[...$('dn').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===S.dn));[...$('dw').children].forEach(b=>b.setAttribute('aria-pressed',!!+b.dataset.i===w));$('dw').hidden=!wide();
  $('dp').innerHTML=S.dk.slice(0,S.dn).map((k,i)=>`<button data-i="${i}" style="--c:${PC[i]}" aria-label="${i+1}P 친구 바꾸기"><img data-z="${k}" src="${TH[k]||''}" alt=""><b>${i+1}P</b></button>`).join('');
  $('dhelp').textContent=w?`화면을 ${S.dn}칸으로 나누어 모두 함께 쳐요. 전자칠판에 좋아요.`:'한 기기로 한 명씩 돌아가며 쳐요. 문제는 모두 똑같이 나와요.';$('dgo').textContent=dFrom==='title'?'이대로 하기':'노래 고르기'}
btn('dn',i=>{S.dn=i;save();tap();duelTx()});btn('dw',i=>{dw=i;tap();duelTx()});btn('dp',i=>{let k=Z.findIndex(z=>z.id===S.dk[i]);do k=(k+1)%12;while(S.dk.slice(0,S.dn).includes(Z[k].id));const j=S.dk.indexOf(Z[k].id);if(j>=0)S.dk[j]=S.dk[i];S.dk[i]=Z[k].id;save();play('pop',ac.currentTime,.6);duelTx()});
$('dx').onclick=()=>{show(dFrom);if(dFrom==='lobby')lobTx()};$('dgo').onclick=()=>{audio();const f=dFrom;duel=true;if(f==='title'){show('title');menu()}else home()};
/* 한 사람 몫의 화면 조각 */
const ZONE=(i,k)=>`<div class="zone" style="--c:${PC[i]}"><i data-m="vg" id="vg"></i><i data-m="fl" id="fl"></i><i data-m="rb" id="rb"></i><div class="vh"><img data-z="${k}" src="${TH[k]||''}" alt=""><div><span><em>${i+1}P</em><svg class="cr" viewBox="0 0 24 24"><path d="M3 18 2 7l5.500 4L12 4l4.500 7L22 7l-1 11z"/></svg></span><b data-m="score">0</b><div data-m="fev" id="fev"><i></i></div></div><div data-m="combo" id="combo" hidden><b></b><span>콤보</span></div></div><div data-m="adv" id="adv"></div><div data-m="gift" id="gift"></div><div data-m="nx" hidden></div><div data-m="say" id="say"><b></b><span></span></div><div data-m="slam" id="slam"><small></small><b></b></div><div data-m="pads" id="pads"></div><div hidden><div data-m="prog"><i></i></div><span data-m="mk"></span><img data-m="runr" alt=""></div></div>`;
function vsStart(){
  audio();stopPv();clearTimeout(pvT);vsEnd();if(G&&G.lp){hum(0);G.lp.disconnect()}G=null;const sp=DW();
  VS={split:sp,turn:0,sh:null,M:null,ps:S.dk.slice(0,S.dn).map((k,i)=>({i,k,m:{}}))};
  if(!sp){mode='turn';return turnUp()}
  $('zones').innerHTML=VS.ps.map(p=>ZONE(p.i,p.k)).join('');const n=nums().length;
  VS.ps.forEach((p,i)=>{p.el=$('zones').children[i];p.el.querySelectorAll('[data-m]').forEach(e=>p.m[e.dataset.m]=e);const g=new T.Group();sc.add(g);Object.assign(p,{G:null,HW:1.9,NL:n,lanes:[],rows:[],roadG:g,lineT:null,lw:1,X0:0,band:[],roadK:'',bandKey:'',sayT:0})});
  mode='play';show('play');fit();VS.ps.forEach(p=>as(p,()=>begin(false)));G=VS.M;mode='play';show('play');crown()}
function vsFit(){band.forEach(p=>stage.remove(p.g));rows.forEach(reset);const n=VS.ps.length,z=W/n,u=px(1,0,.3)[0]-W/2,un=px(0,0,SZ)[1]-px(0,1,SZ)[1],hs=Math.min(H*.17/(2.75*un),(z/u)*1.02/1.75);
  VS.ps.forEach((p,i)=>as(p,()=>{X0=((i+.5)*z-W/2)/u;HW=Math.min(z/2/u*.93,NL===2?2.9:NL===3?3.5:4.2);buildRoad();$('pads').style.width=Math.min(z,HW*u*2+8)+'px';$('pads').style.height=padH()+17+'px';
    const q=makePlayer(p.k,i);q.bd.visible=true;if(p.b!==q){p.b=q;q.bd.material.map&&q.bd.material.map.dispose();q.bd.material.map=badge();q.bd.material.needsUpdate=true}stage.add(q.g);q.g.position.set(X0*1.02,.32,-.6);q.g.rotation.y=0;q.g.scale.setScalar(hs);band=Array(NL).fill(q)}));sc.updateMatrixWorld()}
function vsEnd(){if(!VS)return;const v=VS;if(v.split){v.ps.forEach(p=>{p.dead=1;as(p,()=>{band.forEach(q=>stage.remove(q.g));const keep=new Set([...plateG,...backG,...numG,box1]);[roadG,...rows.map(r=>r.g)].forEach(o=>{o.traverse(m=>{if(m.isMesh){if(!keep.has(m.geometry))m.geometry.dispose();m.material.dispose()}});sc.remove(o)});if(lineT)lineT.dispose()})});v.ps.forEach(p=>p.b&&(bandKey=''));$('zones').innerHTML=''}VS=null;whoTx();bandKey=''}
/* 앞선 친구에게 왕관 */
function crown(){if(!split())return;const sc=VS.ps.map(p=>p===CX?G.score:p.G?p.G.score:0),m=Math.max(...sc);VS.ps.forEach((p,i)=>p.el.classList.toggle('top1',m>0&&sc[i]===m))}
function whoTx(){const e=document.getElementById('who'),on=VS&&!VS.split;e.hidden=!on;if(on){const p=VS.ps[VS.turn];e.style.setProperty('--c',PC[p.i]);e.textContent=p.i+1+'P'}}
const accOf=g=>{let ok=0,hit=0;g.notes.forEach(q=>q.w.forEach(h=>{if(q.s[h]>0){hit++;ok+=q.s[h]===1?1:.85}}));return{pct:Math.round(100*ok/(g.tot+g.nbad)),hit}};
function turnUp(){const p=VS.ps[VS.turn],done=VS.ps.slice(0,VS.turn);show('turn');$('tface').innerHTML=`<img data-z="${p.k}" src="${TH[p.k]||''}" alt="">`;$('tface').style.setProperty('--c',PC[p.i]);$('tn').textContent=`${p.i+1}P 차례`;$('tm').textContent=VS.turn?'기기를 다음 친구에게 건네주세요.':'첫 번째 친구가 기기를 들어 주세요.';
  $('tb').innerHTML=done.map(q=>`<span style="--c:${PC[q.i]}"><em>${q.i+1}P</em>${q.sc.toLocaleString()}점</span>`).join('');if(VS.turn)play('horn',ac.currentTime,.3)}
$('tgo').onclick=()=>{audio();mode='title';menu();const p=VS.ps[VS.turn];begin(false)};
function vsDone(){if(!VS)return;if(VS.split){if(VS.fin)return;VS.fin=1;const v=VS;v.ps.forEach(p=>{const g=p===CX?G:p.G;p.sc=g.score;p.mx=g.max;p.G2=g;Object.assign(p,accOf(g))});window.setTimeout(()=>{if(VS===v)as(null,vsRes)},0);return}
  const p=VS.ps[VS.turn];p.sc=G.score;p.mx=G.max;p.G2=G;Object.assign(p,accOf(G));if(++VS.turn<VS.ps.length){mode='turn';turnUp()}else{VS.turn--;vsRes()}}
function vsRes(){mode='res';const v=VS,g=v.ps[0].G2,R=[...v.ps].sort((a,b)=>b.sc-a.sc),top=R[0].sc,rk=p=>v.ps.filter(q=>q.sc>p.sc).length+1,win=R.filter(p=>p.sc===top);S.st.p++;S.st.c=Math.max(S.st.c,...v.ps.map(p=>p.mx));save();show('vres');
  $('vt').textContent=win.length===v.ps.length?'모두 비겼어요!':win.map(p=>p.i+1+'P').join(', ')+' 승리!';const n=R.length,order=n===2?[R[1],R[0]]:n===3?[R[1],R[0],R[2]]:[R[2],R[1],R[0],R[3]].filter(Boolean);if(n===2)order.reverse();
  $('pod').innerHTML=order.map((p,j)=>`<div class="po r${rk(p)}" style="--c:${PC[p.i]};--d:${(n-rk(p))*.22}s"><img data-z="${p.k}" src="${TH[p.k]||''}" alt=""><div class="bl"><strong>${rk(p)}</strong><em>${p.i+1}P</em><b>${p.sc.toLocaleString()}</b><small>정확도 ${p.pct}%<br>최고 ${p.mx}콤보</small></div></div>`).join('');
  /* 함께 돌아보기: 가장 많이 놓친 문제 */
  const ms={};v.ps.forEach(p=>p.G2.notes.forEach(q=>{if(q.s.some(x=>x<0)){const k=g.F?q.d:q.n;ms[k]=(ms[k]||0)+1}}));const wk=Object.entries(ms).sort((a,b)=>b[1]-a[1])[0];let t='';
  if(g.F)t=wk?`<b>함께 다시 보기</b>가장 많이 놓친 분수는 ${fr(wk[0])}. 1을 ${den(wk[0])}조각으로 나눈 것 중 ${nd(wk[0])[0]}조각이에요.`:`<b>함께 다시 보기</b>놓친 분수가 하나도 없어요!`;
  else{const nm=g.dv?'최대공약수':'최소공배수',a=wk&&+wk[0];t=`<b>함께 다시 보기</b>${g.ns.join(', ')}의 ${nm}는 ${g.top}이에요.`.replace('배수는 ','배수는 ').replace(/(\d+)이에요/,(m,x)=>jo(x,'이에요','예요'));if(a&&a!==g.top)t+=` 가장 많이 놓친 수는 ${a}, ${g.ns.filter(x=>fits(x,a,g.dv)).map(x=>g.dv?`${x} ÷ ${a} = ${x/a}`:`${x} × ${a/x} = ${a}`).join(', ')}.`}
  $('vq').innerHTML=t;firework(7);arp(9,.34,.06);play('clap',ac.currentTime+.5,.8);if(v.split)v.ps.forEach(p=>as(p,()=>{band.forEach(b=>{b.jump=p.sc===top?0:9;b.joy=p.sc===top?6:0;b.sad=9})}))}
$('vagain').onclick=()=>vsStart();$('vsong').onclick=home;$('vhome').onclick=lobby;
/* 나눈 화면 누르기: 손가락마다 어느 칸, 어느 버튼인지 기억한다 */
const va={},VZ=$('vs'),who2=x=>VS.ps[Math.max(0,Math.min(VS.ps.length-1,Math.floor(x/W*VS.ps.length)))];
VZ.addEventListener('pointerdown',e=>{if(e.target.closest('#vpause')||!split()||mode!=='play')return;e.preventDefault();const p=who2(e.clientX);as(p,()=>{const l=laneAt(e.clientX);va[e.pointerId]={p,l};press(l)})});
VZ.addEventListener('pointermove',e=>{const a=va[e.pointerId];if(!a||S.mode||!split())return;as(a.p,()=>{const l=laneAt(e.clientX);if(l!==a.l)press(a.l=l)})});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{const a=va[e.pointerId];delete va[e.pointerId];if(a&&split()&&a.p.G&&!a.p.dead&&!Object.values(va).some(b=>b.p===a.p&&b.l===a.l))as(a.p,()=>release(a.l))});
VZ.addEventListener('touchstart',e=>{if(!e.target.closest('#vpause'))e.preventDefault()},{passive:false});
/* 자판으로 두 명까지: 1P는 A S D F, 2P는 J K L ; */
const VK=[['KeyA','KeyS','KeyD','KeyF'],['KeyJ','KeyK','KeyL','Semicolon']],vk=(e,f)=>{if(!split()||VS.ps.length>2)return false;for(let i=0;i<2;i++){const h=VK[i].indexOf(e.code);if(h>=0&&h<VS.ps[i].NL){as(VS.ps[i],()=>f(h));return true}}return e.code!=='Escape'};
/* ---------- 그리기 ---------- */
let lt=performance.now();
function draw(ts){requestAnimationFrame(draw);const dt=Math.min(.05,Math.max(0,(ts-lt)/1000));lt=ts;if(mode==='pause')return;
  const s=SONGS[S.song];let beat=ts/1000*(mode==='splash'?1.8:s.ideal/60/(s.ideal>120?2:1));
  if(mode==='play'&&G){const t=now(),run=()=>{step(t,dt);if(CX){const p=(t/G.spb-7/GAP)/lineT.per;lineT.offset.y=((p%1)+1)%1;if(sayT>0&&(sayT-=dt)<=0)say('','')}};try{if(split()){VS.ps.forEach(p=>as(p,run));$('vbar').firstChild.style.transform=`scaleX(${Math.max(0,Math.min(1,(t/G.spb-G.lead)/G.N))})`}else run()}catch(e){console.error(e);if(++errN===3)trouble(String(e.message||e).slice(0,80))}beat=t/G.sb;if(G.sb<.45)beat/=2;if(lineT){const p=(t/G.spb-7/GAP)/lineT.per;lineT.offset.y=((p%1)+1)%1}}
  if(mode==='play'&&sayT>0&&(sayT-=dt)<=0)say('','');
  const pulse=Math.max(0,1-(((beat%1)+1)%1)*2.6),hot=G&&G.hot>0&&mode==='play',B=atr()?hero:split()?VS.ps.map(p=>p.band[0]):band;
  if(atr()){const k=Math.floor(beat);if(k!==draw.k){draw.k=k;strike(hero[k%5]);hero[k%5].joy=.5;hero[k%5].hop=0;if(k%8===7){hero.forEach(p=>p.jump=0);firework(3)}}if(!calm)view()}
  B.forEach(p=>pose(p,dt,beat,ts/1000));
  for(let i=0;i<EN;i++){const x=(i-(EN-1)/2)*1.95,h=(1.4+(.5+.5*Math.sin(i*.9+ts/340))*(.5+.5*Math.sin(i*2.3-ts/510))*(hot?10:5)+pulse*(hot?3.500:1.600)*(.5+.5*Math.sin(i*1.700))+eqJ*5*(.4+.6*Math.abs(Math.sin(i*2.1+ORD.indexOf(S.song)))))*(.6+Math.abs(x)/26);O.rotation.set(0,0,0);O.position.set(x,-.5,DZ);O.scale.set(1,h,1);O.updateMatrix();eq[i%2][0].setMatrixAt(i,O.matrix);O.position.y=h-.5;O.scale.set(1,1,1);O.updateMatrix();eq[i%2][1].setMatrixAt(i,O.matrix);O.scale.set(0,0,0);O.updateMatrix();eq[1-i%2].forEach(m=>m.setMatrixAt(i,O.matrix))}O.scale.setScalar(1);eq.flat().forEach(m=>m.instanceMatrix.needsUpdate=true);if(places[env])places[env].tick(calm?0:ts/1000,calm?0:pulse);
  {const on=Math.floor(beat*2);for(let i=0;i<BN;i++){const b=blP[i];if(b){O.position.set(...b);O.rotation.set(0,0,0);const k=(i+on)%3===0||hot;O.scale.setScalar(k?1.15:.85);blb.setColorAt(i,C(hot?LC[(i+on)%4]:k?'#fffbe0':'#ffbf4a'))}else O.scale.setScalar(0);O.updateMatrix();blb.setMatrixAt(i,O.matrix)}O.scale.setScalar(1);blb.instanceMatrix.needsUpdate=blb.instanceColor.needsUpdate=true}
  if(hot)eqM.forEach((m,k)=>m.color.setHSL((ts/900+k*.3)%1,.95,.66));else if(draw.hot)eqM.forEach((m,k)=>m.color.copy(C(ENV[env].eq[k])));draw.hot=hot;
  const wd=atr()?6:split()?9:HW+1.6;for(let i=0;i<PN;i++){const p=pp[i];const up=Math.abs(Math.sin(beat*Math.PI+p[3]*2)),q=1+(up-.5)*.16;O.position.set(p[0]*(wd+p[1]),-.72+up*(hot?.75:.28),p[2]);O.rotation.set(0,-p[0]*.55,Math.sin(beat*Math.PI+p[3]*6)*.12);O.scale.set((2-q)*.82,q*.82,(2-q)*.82);O.updateMatrix();O.scale.setScalar(1);pen.setMatrixAt(i,O.matrix)}pen.instanceMatrix.needsUpdate=true;
  for(let i=0;i<CF;i++){const c=cs[i];if(c.l<=0)continue;c.l-=dt*.8;c.vy-=c.g*dt;c.vx*=1-dt*.8;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=dt*8;O.position.set(c.x,c.y,c.z);O.rotation.set(c.r,c.r*.7,c.r*.4);O.scale.setScalar(Math.max(0,Math.min(1,c.l*3))*c.s);O.updateMatrix();cf.setMatrixAt(i,O.matrix)}O.scale.setScalar(1);cf.instanceMatrix.needsUpdate=true;
  const lit=()=>{roadG.visible=!atr();lanes.forEach(l=>{l.k=Math.max(0,l.k-dt*5);l.pk=Math.max(0,(l.pk||0)-dt*3.2);l.bad=Math.max(0,l.bad-dt*2.6);l.b.material.color.copy(C(l.bad>0?'#ff1f4a':l.c));l.b.material.opacity=(hot?.32:.2)+l.k*.6+l.bad*.6;l.key.scale.set(1,1+l.k*2,1+l.k*.6);l.pil.material.opacity=l.pk*.85;l.pil.scale.x=.6+l.pk*.4});};if(split()){roadG.visible=false;VS.ps.forEach(p=>as(p,lit))}else lit();
  for(const w of waves)if(w.visible){w.k-=dt*2.5;if(w.k<=0)w.visible=false;else{w.scale.setScalar(.5+(1-w.k)*w.S);w.material.opacity=w.k*.75}}
  if(mode==='title'){spinCov(dt,pulse);deck(dt);spinA+=spinV*dt;spinV*=Math.exp(-3.4*dt);if(Math.abs(spinV)<1.2){spinA-=Math.round(spinA/6.2832)*6.2832;spinA*=Math.exp(-5*dt)}ring.rotation.z=spinA}else if(spinA||spinV)ring.rotation.z=spinA=spinV=0;eqJ=Math.max(0,eqJ-dt*2.6);
  beads.forEach(b=>{b.k=Math.max(0,b.k-dt*2.2);b.m.scale.setScalar(b.r*(1+b.k*1.1))});ring.scale.setScalar(rs*(1+pulse*.02));
  beams.forEach((b,i)=>{b.rotation.z=Math.sin(ts/1500+i*1.8)*.3;b.material.opacity=(env>=0?ENV[env].bm:.1)+(hot?.14:0)+(B[0]&&B[0].jump<1?.12:0)});
  if(mode==='title'&&!calm&&Math.abs(swing)>.004){swing*=Math.exp(-6.5*dt);view();cam.position.x+=swing*3.4;cam.rotation.z+=swing*.075;if(shake<=0&&Math.abs(swing)<=.004)view()}
  if(!atr()&&(shake>0||shk>0)){if(mode!=='title'||Math.abs(swing)<=.004)view();if(!calm){cam.position.z-=shake*.7;cam.position.x+=Math.sin(ts/14)*.32*shk;cam.position.y+=Math.sin(ts/11)*.14*(shk+shake*.5)}shake=Math.max(0,shake-dt*2.6);shk=Math.max(0,shk-dt*3.2);if(shake<=0&&shk<=0)view()}
  R.render(sc,cam)}
NL=nums().length;
const go=()=>{fit();theme();requestAnimationFrame(draw);setTimeout(thumbs,350)};
Promise.race([document.fonts?document.fonts.load('900 100px "Pretendard Variable"','0123456789?'):0,new Promise(r=>setTimeout(r,2500))]).then(go,go);
}
