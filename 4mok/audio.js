// 소리: 배경음악과 효과음을 모두 코드로 만들어 냅니다.
const Sound=(()=>{
 let ac,master,bgmG,sfxG,rev,noise,song=null,stepI=0,nextT=0,timer=0;
 const set={bgm:.6,sfx:.9};
 const hz=m=>440*Math.pow(2,(m-69)/12);
 function wake(){
  if(ac){if(ac.state!=='running')ac.resume();return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=ac.createDynamicsCompressor();master.threshold.value=-14;master.ratio.value=5;master.connect(ac.destination);
  bgmG=ac.createGain();sfxG=ac.createGain();bgmG.connect(master);sfxG.connect(master);vol();
  // 울림
  const n=ac.sampleRate*1.6,ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}
  rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.28;rev.connect(rg).connect(master);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  if(!timer)timer=setInterval(sched,50);
 }
 const vol=()=>{if(bgmG){bgmG.gain.value=set.bgm*.5;sfxG.gain.value=set.sfx}};
 const env=(t,v,d,out,a=.004)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(out);return g};
 const osc=(ty,f,t,d,v,out,to,a)=>{const o=ac.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);const g=env(t,v,d,out,a);o.connect(g);o.start(t);o.stop(t+d+.1);return g};
 const nz=(t,d,v,out,ty,f,q=1,to)=>{const s=ac.createBufferSource();s.buffer=noise;const b=ac.createBiquadFilter();b.type=ty;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;s.connect(b).connect(env(t,v,d,out));s.start(t,Math.random()*.4);s.stop(t+d+.1)};
 // 장난감 마림바와 통통 튀는 재즈 밴드
 const mar=(m,t,v,d=.32)=>{const o=ac.createGain();o.gain.value=1;o.connect(bgmG);const s=ac.createGain();s.gain.value=.3;o.connect(s).connect(rev);osc('sine',hz(m),t,d,v*1.1,o);osc('sine',hz(m)*3.98,t,d*.3,v*.35,o);osc('triangle',hz(m)*2,t,d*.5,v*.14,o)};
 const glock=(m,t,v)=>{const s=ac.createGain();s.gain.value=.8;s.connect(bgmG);s.connect(rev);osc('sine',hz(m+12),t,.7,v,s);osc('sine',hz(m+12)*2.76,t,.25,v*.3,s)};
 const brass=(ms,t,v)=>ms.forEach(m=>{const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(2300,t+.03);f.frequency.exponentialRampToValueAtTime(500,t+.16);f.connect(bgmG);osc('sawtooth',hz(m),t,.15,v,f,0,.008)});
 const bass=(m,t,d=.26)=>{osc('triangle',hz(m),t,d,.6,bgmG);osc('sine',hz(m),t,d,.4,bgmG);nz(t,.015,.12,bgmG,'lowpass',1200)};
 const drum={k(t){osc('sine',130,t,.16,.6,bgmG,48)},s(t){nz(t,.07,.4,bgmG,'bandpass',1900,1.4);nz(t+.012,.05,.2,bgmG,'bandpass',2600,2)},h(t){nz(t,.035,.09,bgmG,'highpass',8000)},r(t){nz(t,.13,.07,bgmG,'highpass',9500)}};
 // 한 마디 = 네 박, 박마다 셋잇단 세 칸 (스윙)
 const _=0,S={
  lobby:{bpm:132,lead:[[72,_,_,76,_,79,_,_,76,_,_,_],[74,_,77,_,_,74,71,_,_,_,_,67],[72,_,_,76,_,79,_,_,84,_,_,83],[81,_,79,_,_,77,74,_,_,_,_,_],[81,_,_,84,_,81,77,_,_,76,_,77],[79,_,_,83,_,79,76,_,_,_,_,75],[74,_,77,81,_,79,77,_,74,71,_,67],[72,_,_,79,_,78,79,_,_,84,_,_]],bass:[[48,52,55,57],[50,53,55,59],[48,52,55,57],[50,53,55,47],[41,45,48,50],[40,43,47,45],[50,53,55,59],[48,55,48,47]],ch:[[64,67,71],[65,69,71],[64,67,71],[65,69,71],[64,69,72],[62,67,71],[65,69,72],[64,67,72]],dr:'r.kr.rs..r.r'},
  battle:{bpm:158,lead:[[69,_,72,_,_,76,_,_,75,76,_,72],[69,_,_,_,_,67,69,_,_,_,_,_],[74,_,77,_,_,81,_,_,80,81,_,77],[76,_,_,72,_,69,_,_,_,_,_,68],[69,_,72,76,_,81,_,_,84,_,_,81],[83,_,_,80,_,76,_,_,_,74,_,72],[77,_,76,74,_,72,71,_,74,_,_,80],[81,_,_,76,_,72,69,_,_,_,_,_]],bass:[[45,48,52,54],[45,43,41,40],[50,53,57,53],[45,48,47,44],[45,48,52,50],[40,44,47,50],[50,47,40,44],[45,52,45,44]],ch:[[60,64,67],[60,64,67],[60,65,69],[60,64,67],[60,64,69],[62,68,71],[62,68,71],[60,64,69]],dr:'k.hs.hk.ks.h'},
  boss:{bpm:172,lead:[[64,_,64,67,_,64,70,_,69,67,_,64],[63,_,63,66,_,63,69,_,_,_,_,_],[64,_,67,71,_,76,_,_,75,_,_,71],[72,_,71,69,_,66,63,_,_,_,_,_],[76,_,_,75,_,76,79,_,78,76,_,71],[72,_,_,71,_,72,76,_,_,_,_,_],[69,72,76,75,72,69,66,69,72,71,69,66],[64,_,_,71,_,_,76,_,_,63,_,_]],bass:[[40,40,43,46],[39,42,45,47],[40,43,47,46],[45,42,39,47],[40,43,47,45],[45,48,40,45],[45,42,47,39],[40,47,40,39]],ch:[[59,64,67],[57,63,66],[59,64,67],[57,60,66],[59,64,67],[60,64,69],[57,60,66],[59,64,67]],dr:'k.hs.kkhks.s'},
  story:{bpm:96,soft:1,lead:[[76,_,_,_,_,72,_,_,_,69,_,_],[71,_,_,_,_,_,_,_,_,_,_,_],[74,_,_,_,_,71,_,_,_,68,_,_],[69,_,_,_,_,_,_,_,_,_,_,_]],bass:[[45,_,52,_],[44,_,52,_],[40,_,47,_],[45,_,40,_]],ch:[[60,64,69],[59,64,68],[59,62,68],[60,64,69]],dr:'............'},
  villain:{bpm:112,soft:1,lead:[[57,_,_,60,_,_,63,_,_,62,_,_],[56,_,_,59,_,_,62,_,_,_,_,_],[57,_,_,60,_,_,63,_,_,66,_,65],[64,_,_,_,_,_,52,_,_,_,_,_]],bass:[[33,_,39,_],[32,_,38,_],[33,_,39,_],[40,_,28,_]],ch:[[57,60,63],[56,59,62],[57,60,63],[56,59,64]],dr:'h..s..h..s..'}};
 function sched(){
  if(!ac||!song||ac.state!=='running')return;const s=S[song],dt=60/s.bpm/3;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
  while(nextT<ac.currentTime+.18){const b=Math.floor(stepI/12),i=stepI%12,m=s.lead[b%s.lead.length][i],t=nextT,hi=b%16>=8;
   if(m)s.soft?glock(m,t,.16):(mar(m,t,.42),hi&&glock(m,t,.1));
   if(i%3===0){const B=s.bass[b%s.bass.length][i/3];if(B)bass(B,t,s.soft?.4:.24)}
   const c=s.ch[b%s.ch.length];if(s.soft?i===3||i===9:i===5||(i===11&&b%2))s.soft?c.forEach(q=>mar(q,t,.09,.2)):brass(c,t,.05);
   const d=drum[s.dr[i]];if(d)d(t);
   stepI++;nextT+=dt}}
 const play=n=>{if(song===n)return;song=n;stepI=0;nextT=0};
 const go=f=>(...a)=>{if(ac&&set.sfx>0)try{f(ac.currentTime,...a)}catch(e){}};
 const wet=()=>{const g=ac.createGain();g.connect(sfxG);const s=ac.createGain();s.gain.value=.5;g.connect(s).connect(rev);return g};
 const sfx={
  tap:go(t=>{osc('triangle',880,t,.06,.25,sfxG,1300);nz(t,.02,.15,sfxG,'highpass',3000)}),
  tick:go((t,k=.5)=>osc('square',700+k*900,t,.025,.07,sfxG)),
  back:go(t=>osc('triangle',620,t,.1,.25,sfxG,330)),
  clack:go((t,v=1)=>{const o=wet();osc('sine',2100+Math.random()*500,t,.05,.5*v,o,1300);osc('triangle',880+Math.random()*120,t,.08,.45*v,o,520);nz(t,.035,.7*v,o,'bandpass',3600,1.2);osc('sine',170,t,.12,.6*v,o,80)}),
  drop:go((t,v=1)=>{osc('sine',210,t,.12,.6*v,sfxG,90);nz(t,.05,.4*v,sfxG,'bandpass',1500)}),
  shoot:go((t,p=3)=>{nz(t,.3,.35,sfxG,'bandpass',500,1.5,2600+p*500);osc('sawtooth',130,t,.22,.22,sfxG,420+p*60)}),
  fall:go(t=>{const o=wet();osc('sine',1100,t,.75,.3,o,130);osc('sine',90,t+.72,.25,.7,o,45);nz(t+.72,.22,.5,o,'lowpass',500)}),
  item:go(t=>[76,81,85,88].forEach((m,i)=>osc('triangle',hz(m),t+i*.055,.2,.24,wet()))),
  ok:go(t=>[72,76,79,84].forEach((m,i)=>osc('triangle',hz(m),t+i*.08,.35,.3,wet()))),
  no:go(t=>{osc('sawtooth',196,t,.2,.2,sfxG,180);osc('sawtooth',147,t+.2,.4,.2,sfxG,120)}),
  power:go(t=>{const o=wet();osc('sawtooth',160,t,.5,.2,o,1300);[69,74,76,81].forEach((m,i)=>osc('square',hz(m),t+.25+i*.06,.25,.1,o))}),
  perfect:go(t=>[88,93,100].forEach((m,i)=>osc('sine',hz(m),t+i*.06,.5,.25,wet()))),
  splash:go(t=>{const o=wet();nz(t,.5,.8,o,'lowpass',2600,1,350);osc('sine',320,t,.2,.4,o,90)}),
  ice:go(t=>{const o=wet();[95,99,102,107].forEach((m,i)=>osc('sine',hz(m),t+i*.035,.45,.16,o));nz(t,.25,.3,o,'highpass',5000)}),
  ink:go(t=>{osc('sine',240,t,.3,.5,sfxG,55);nz(t,.25,.5,sfxG,'lowpass',900)}),
  boom:go(t=>{const o=wet();nz(t,.6,1,o,'lowpass',1500,1,90);osc('sine',110,t,.6,.9,o,34)}),
  throw:go(t=>nz(t,.55,.3,sfxG,'bandpass',600,2,1900)),
  boing:go(t=>osc('sine',230,t,.25,.4,sfxG,680)),
  gong:go(t=>{const o=wet();for(const d of[0,.13])[1318,1760,2637].forEach((f,i)=>osc('sine',f,t+d,.6-i*.12,.2/(i+1),o));nz(t,.4,.12,o,'highpass',4000)}),
  evil:go(t=>{const o=wet();[0,1,2,3,4].forEach(i=>osc('square',[220,277,220,330,185][i],t+i*.09,.08,.1,o,[277,220,330,185,110][i]));nz(t+.45,.35,.3,o,'bandpass',900,3,300)}),
  lift:go(t=>{osc('sawtooth',70,t,.9,.1,sfxG,120);nz(t,.9,.12,sfxG,'lowpass',500);nz(t+.05,.12,.4,sfxG,'lowpass',900)}),
  ding:go(t=>{const o=wet();osc('sine',1568,t,.7,.3,o);osc('sine',1245,t+.18,.9,.3,o)}),
  blip:go((t,p=60)=>osc('triangle',hz(p+Math.floor(Math.random()*5)),t,.05,.14,sfxG)),
  star:go((t,i=0)=>osc('triangle',hz(79+i*4),t,.6,.35,wet())),
  win:go(t=>{const o=wet();[[67,0],[72,.13],[76,.26],[79,.39],[76,.56],[79,.69],[84,.86]].forEach(([m,d])=>{osc('sawtooth',hz(m),t+d,.35,.14,o);osc('triangle',hz(m-12),t+d,.35,.25,o)});for(const d of[0,.39,.86])osc('sine',150,t+d,.3,.6,o,60)}),
  lose:go(t=>[[67,0],[65,.25],[62,.5],[57,.8]].forEach(([m,d])=>osc('triangle',hz(m),t+d,.5,.3,wet())))};
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
 return{wake,play,sfx,set,vol};
})();
