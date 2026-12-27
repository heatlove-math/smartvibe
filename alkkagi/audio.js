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
 // 가야금 느낌의 뜯는 소리
 const pluck=(m,t,v,d=.55)=>{const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(600,t+d);lp.connect(bgmG);const s=ac.createGain();s.gain.value=.35;lp.connect(s).connect(rev);osc('sawtooth',hz(m),t,d,v*.4,lp);osc('triangle',hz(m)*1.004,t,d*1.2,v*.7,lp)};
 const flute=(m,t,d,v)=>{const g=osc('sine',hz(m),t,d,v,bgmG,0,.05);osc('triangle',hz(m),t,d,v*.35,bgmG,0,.06);const s=ac.createGain();s.gain.value=.5;g.connect(s).connect(rev)};
 const bass=(m,t,d=.32)=>{osc('triangle',hz(m),t,d,.5,bgmG);osc('sine',hz(m-12),t,d,.35,bgmG)};
 const drum={D(t){osc('sine',150,t,.28,.8,bgmG,62);nz(t,.08,.25,bgmG,'bandpass',900)},k(t){osc('sine',120,t,.2,.55,bgmG,60)},d(t){osc('triangle',620,t,.05,.22,bgmG,420);nz(t,.06,.3,bgmG,'bandpass',2400,2)},c(t){nz(t,.09,.13,bgmG,'highpass',6500);osc('square',1870,t,.07,.04,bgmG)}};
 // 12칸 = 자진모리 한 장단
 const _=0,S={
  lobby:{bpm:118,lead:[[67,_,69,72,_,74,76,_,74,72,_,69],[67,_,69,72,_,69,67,_,64,62,_,_],[64,_,67,69,_,72,74,_,76,79,_,76],[74,_,72,69,_,67,72,_,_,_,_,_],[76,_,79,81,_,79,76,_,74,72,_,74],[76,_,74,72,_,69,67,_,69,72,_,_],[69,_,72,74,_,76,74,_,72,69,_,67],[64,_,67,69,_,67,60,_,_,72,_,_]],bass:[48,45,41,43,48,45,41,48],dr:['D..k.dk.dkd.','D..k.dk.d.d.'],ch:[[60,64,67],[60,64,69],[60,65,69],[59,62,67]]},
  battle:{bpm:142,lead:[[69,_,72,74,_,76,79,_,76,74,_,72],[69,_,_,69,72,74,76,_,74,72,69,67],[72,_,74,76,_,79,81,_,79,76,_,74],[76,_,_,74,72,_,69,_,_,_,_,_],[81,_,79,76,_,79,81,_,84,81,_,79],[76,_,74,72,_,74,76,_,_,79,_,_],[74,_,76,74,72,69,67,_,69,72,_,74],[69,_,_,69,_,_,57,_,60,62,64,67]],bass:[45,45,41,43,45,41,43,45],dr:['D.ck.dk.dkdc','D.ckddk.dDdc'],ch:[[57,60,64],[57,60,64],[57,60,65],[59,62,67]]},
  boss:{bpm:156,lead:[[62,_,62,65,_,62,68,_,67,65,_,62],[62,_,62,65,_,69,70,_,69,65,_,61],[74,_,72,70,_,69,70,_,69,65,_,62],[61,_,64,67,_,70,69,_,_,_,_,_],[74,_,77,74,_,70,69,_,70,74,_,77],[76,_,73,70,_,67,69,_,_,57,_,_],[62,65,68,69,68,65,62,65,68,74,72,68],[69,_,_,69,_,_,57,58,61,64,67,70]],bass:[38,38,34,33,38,33,36,33],dr:['DkcDkdDkcdDd','DkcDkdDkdddd'],ch:[[62,65,69],[62,65,69],[58,62,65],[57,61,64]]},
  story:{bpm:84,soft:1,lead:[[69,_,_,72,_,_,74,_,_,76,_,_],[74,_,_,72,_,_,69,_,_,_,_,_],[67,_,_,69,_,_,72,_,_,74,_,_],[69,_,_,_,_,_,_,_,_,_,_,_]],bass:[45,41,48,43],dr:['............'],ch:[[57,60,64],[53,57,60],[55,60,64],[55,59,62]]},
  villain:{bpm:100,soft:1,lead:[[50,_,_,53,_,_,56,_,55,53,_,_],[50,_,_,49,_,_,50,_,_,_,_,_],[50,_,_,53,_,_,56,_,57,59,_,_],[57,_,_,56,_,_,50,_,_,_,_,_]],bass:[38,37,38,34],dr:['k.....k..d..'],ch:[[50,53,56],[49,53,56],[50,53,56],[50,53,58]]}};
 function sched(){
  if(!ac||!song||ac.state!=='running')return;const s=S[song],dt=60/s.bpm/3;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
  while(nextT<ac.currentTime+.18){const b=Math.floor(stepI/12),i=stepI%12,L=s.lead[b%s.lead.length],m=L[i],t=nextT;
   if(m)s.soft?flute(m,t,dt*2.6,.22):(pluck(m,t,.42),b%16>=8&&pluck(m+12,t,.12,.3));
   const B=s.bass[b%s.bass.length];if(i===0||i===6||(!s.soft&&(i===3||i===9)))bass(B+(i===9?7:0),t,s.soft?.9:.28);
   const c=s.ch[b%s.ch.length];if(s.soft?i%2===0:i%3===2)pluck(c[(i>>1)%c.length]+(s.soft?0:0),t,s.soft?.13:.1,.5);
   const d=s.dr[b%s.dr.length][i];if(drum[d])drum[d](t+(Math.random()*.006));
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
  gong:go(t=>{const o=wet();[98,147,233,311,415].forEach((f,i)=>osc('sine',f*1.01,t,2.2-i*.25,.3/(i*.5+1),o));nz(t,.3,.3,o,'bandpass',1200)}),
  evil:go(t=>{const o=wet();[0,1,2,3].forEach(i=>osc('sawtooth',170-i*13,t+i*.16,.13,.2,o,110-i*8))}),
  blip:go((t,p=60)=>osc('triangle',hz(p+Math.floor(Math.random()*5)),t,.05,.14,sfxG)),
  star:go((t,i=0)=>osc('triangle',hz(79+i*4),t,.6,.35,wet())),
  win:go(t=>{const o=wet();[[67,0],[72,.13],[76,.26],[79,.39],[76,.56],[79,.69],[84,.86]].forEach(([m,d])=>{osc('sawtooth',hz(m),t+d,.35,.14,o);osc('triangle',hz(m-12),t+d,.35,.25,o)});for(const d of[0,.39,.86])osc('sine',150,t+d,.3,.6,o,60)}),
  lose:go(t=>[[67,0],[65,.25],[62,.5],[57,.8]].forEach(([m,d])=>osc('triangle',hz(m),t+d,.5,.3,wet())))};
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
 return{wake,play,sfx,set,vol};
})();
