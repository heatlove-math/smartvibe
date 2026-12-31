{
const wait=ms=>new Promise(r=>setTimeout(r,ms)),sfx=Sound.sfx,W=World;
/* ---------- 카드, 던지기, 이벤트 ---------- */
const CARDS={
 rocket:{n:'예각 로켓',c:'예각으로 쏘면',e:'힘이 1.5배',ok:a=>a<90,k:'#ee4a2e',a:45},
 giant:{n:'둔각 거인',c:'둔각으로 쏘면',e:'돌이 크고 무거워져요',ok:a=>a>90,k:'#8f52d8',a:130},
 bolt:{n:'직각 번개',c:'딱 90°로 쏘면',e:'부딪친 곳에 충격파',ok:a=>a===90,k:'#f7a600',a:90},
 ice:{n:'예각 얼음',c:'예각으로 쏘면',e:'맞은 돌이 꽁꽁 얼어요',ok:a=>a<90,k:'#1b9be0',a:55},
 wall:{n:'둔각 철벽',c:'둔각으로 쏘면',e:'내 돌이 다음 공격을 버텨요',ok:a=>a>90,k:'#0b8f86',a:120},
 again:{n:'짝꿍 각',c:'지난 각과 더해 180°가 넘으면',e:'한 번 더 쏘기',ok:(a,p)=>a+p.last>180,k:'#e0447f',a:150}};
const icon=(k)=>{const d=CARDS[k],e=pt(18,36,26,d.a),sq=d.a===90?'<path d="M18 28h8v8" fill="none" stroke="#fff" stroke-width="3"/>':`<path d="M${pt(18,36,11,0)}A11 11 0 0 0 ${pt(18,36,11,d.a)}" fill="none" stroke="#fff" stroke-width="3"/>`;return`<svg class="cd" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="11" fill="${d.k}" stroke="#2c1511" stroke-width="3"/><g transform="translate(${d.a>90?10:0} 0) ${d.a>90?'scale(.85 1)':''}"><path d="M${e}L18 36H42" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${sq}</g></svg>`};
const orb=(a,b)=>`<svg class="cd" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="${a}" stroke="#2c1511" stroke-width="3"/><ellipse cx="17" cy="15" rx="7" ry="5" fill="${b}"/></svg>`;
const THROW={water:{n:'물풍선',e:'떨어진 곳 둘레의 상대 돌을 밀어내요',k:'#2f9bf0',i:orb('#2f9bf0','#cfeaff')},freeze:{n:'얼음 구슬',e:'상대 돌 하나를 한 차례 얼려요',k:'#aee9ff',i:orb('#8fdcff','#fff')},ink:{n:'먹물 폭탄',e:'상대의 다음 각도기에 먹물을 뿌려요',k:'#221c2c',i:orb('#221c2c','#8a7fa3')}};
const EVENTS=[{k:'wall',n:'고무 벽',d:'들어간 각과 나온 각이 같아요',t:2},{k:'slip',n:'얼음판',d:'돌이 훨씬 멀리 미끄러져요',t:2},{k:'acute',n:'예각 타임',d:'예각으로 쏘면 힘이 1.3배',t:2},{k:'obtuse',n:'둔각 타임',d:'둔각으로 쏘면 힘이 1.3배',t:2},{k:'rain',n:'아이템 소나기',d:'판 위에 아이템이 쏟아져요',t:0},{k:'quiz',n:'깜짝 문제',d:'이번 차례 선수에게 기회!',t:0}];
const SKILL={};STAGES.slice(0,5).forEach(q=>SKILL[q.skill]=q);
const SAY={aim:['어디 보자…','집중!','각이 보인다'],attack:['받아라!','간다!','이얍!'],hit:['으악!','아야!','밀린다~'],laugh:['하하하!','통했다!','봤지?'],worry:['위험해…','제발 빗나가라'],sad:['내 돌이…','흑흑'],win:['내가 이겼다!'],frozen:['추, 추워!'],ink:['앞이 안 보여!']};
const LV=['쉬움','보통','어려움'],LVN=['화살표를 점선에 맞추며 각도를 읽어요','각도기 눈금을 바르게 읽어야 쏠 수 있어요','각도기 없이 어림해요. 10° 안이면 통과'];
const STAR=(on)=>`<svg viewBox="0 0 48 48" class="${on?'so':'sx'}"><path d="M24 3.5l6.2 13 14.3 1.9-10.5 9.9 2.7 14.200L24 35.6 11.3 42.5 14 28.3 3.5 18.400l14.300-1.900z" fill="${on?'url(#sgA)':'#4a3a78'}" stroke="${on?'#7a3a05':'#2a1c55'}" stroke-width="2.600" stroke-linejoin="round"/>${on?'<path d="M24 8l4.6 10 10.6 1.400-4 3.800C27 20 19 21 11.5 24.500L8.8 19.400l10.600-1.400z" fill="#fff" opacity=".5"/>':''}</svg>`;
const HEART='<svg viewBox="0 0 24 22"><path d="M12 20C-4 9 5-2 12 5c7-7 16 4 0 15z" fill="#ff3f5c" stroke="#2c1511" stroke-width="2.5"/></svg>';
STAGES[5].reward=11;

/* ---------- 저장 ---------- */
let sv={p:[{a:2,c:0,t:0,h:5},{a:4,c:1,t:0,h:0}],level:1,stars:[0,0,0,0,0,0],all:false,bgm:.6,sfx:.9,pro:false};
try{sv={...sv,...JSON.parse(localStorage.getItem('alkkagi3d')||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem('alkkagi3d',JSON.stringify(sv))}catch(e){}};
Object.assign(Sound.set,{bgm:sv.bgm,sfx:sv.sfx});
const total=()=>sv.stars.reduce((a,b)=>a+b,0);
const HATSTAR={1:12,16:3,21:9,23:15},BACKSTAR={6:6,2:10};
const lockOf=(t,i)=>{if(sv.all)return'';if(t===4)return total()<(BACKSTAR[i]||0)?`별 ${BACKSTAR[i]}개`:'';if(i>5&&i<12)return sv.stars[i-6]?'':`${i-5}장 보상`;return total()<(HATSTAR[i]||0)?`별 ${HATSTAR[i]}개`:''};

/* ---------- 화면 전환 ---------- */
let scr='load',actors=[],G=null,ts=1,edit=0,dressTab=0,duel=false,gold=null,snaps={};
const SCR=['load','title','lobby','map','dress','story'];
const show=n=>{scr=n;SCR.forEach(k=>$('#'+k).hidden=k!==n);$('#hud').hidden=n!=='hud'};
let poster=null;
const clearActors=()=>{if(poster){W.scene.remove(poster.g);poster=null}actors.forEach(a=>{W.scene.remove(a.f.g);a.f.dispose()});actors=[];if(gold){W.scene.remove(gold);gold=null}};
const actor=(look,x,z,s,ry,boss=false)=>{const a={f:makeFig(look,boss),x,y:0,z,s,ry,e:'idle',vy:0,look,boss,vis:true};W.scene.add(a.f.g);actors.push(a);return a};
const full=()=>({x:0,y:0,w:innerWidth,h:innerHeight}),wide=()=>innerWidth>=900||(innerWidth>innerHeight&&innerWidth>=700);
const snap=(look,e,b,ry)=>snaps[JSON.stringify(look)+e]||(snaps[JSON.stringify(look)+e]=W.snap(look,e,b,b?320:200,ry));
const flash=()=>{if(calm)return;const f=$('#flash');f.style.transition='none';f.style.opacity=.85;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition='';f.style.opacity=0}))};
function reset3d(){endBattle();clearActors();W.orbit.yaw=W.orbit.pitch=0;W.slip.visible=W.walls.visible=false}

// 첫 화면: 달밤의 궁궐, 거대한 황금 각도기와 묘왕 앞에 선 열두 띠 영웅들
function toTitle(){reset3d();show('title');W.setArena(5);Sound.play('lobby');const up=!wide(),P0=new T.Group(),add=(m,x,y,z)=>{m.position.set(x,y,z);P0.add(m);return m},bm=o=>new T.MeshBasicMaterial({fog:false,toneMapped:false,depthWrite:false,transparent:true,...o});poster={g:P0};
 const glow=canvasTex(256,256,c=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#fff6c8');g.addColorStop(.3,'#ffcf6acc');g.addColorStop(.62,'#b65bff44');g.addColorStop(1,'#5a2fd000');c.fillStyle=g;c.fillRect(0,0,256,256)}),rays=canvasTex(512,512,c=>{c.translate(256,256);for(let i=0;i<18;i++){const a=i*TAU/18,w=.075+(i%3)*.035,g=c.createRadialGradient(0,0,20,0,0,256);g.addColorStop(0,'#ffe9a8');g.addColorStop(1,'#ffb84a00');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,256,a-w,a+w);c.fill()}});
 const cy=up?6.2:6.4;add(new T.Mesh(new T.PlaneGeometry(34,34),bm({map:glow,opacity:.62})),0,cy,-19);poster.rays=add(new T.Mesh(new T.PlaneGeometry(54,54),bm({map:rays,color:'#c77bff',opacity:.3,blending:T.AdditiveBlending})),0,cy,-18);
 const G0=makeGold();G0.scale.setScalar(up?3.3:3.7);poster.gold=add(G0,0,up?1.2:.4,-7.4);W.scene.add(P0);
 // 뒤에서 내려다보는 묘왕과 부하 대장들
 const boss=(i,x,y,z,s,ry)=>{const k=actor(STAGES[i].look,x,z,s,ry,true);k.y=y;k.e='idle';k.bob=y;return k};
 // 폰에서는 로고에 가려지므로 뒤쪽 악당은 넓은 화면에만
 if(!up){boss(5,0,.75,-5.6,3.6,0);[[4,-5.4,0],[3,5.4,1],[2,-8.4,2],[1,8.4,3]].forEach(([i,x])=>boss(i,x,-.7,-5,2.3,-x*.045))}
 // 앞줄 영웅: 한가운데는 내 캐릭터
 const me=sv.p[0],o=[[4,1,1],[3,5,2],[8,4,3],[11,2,4],[2,0,5],[10,3,0]].filter(q=>q[0]!==me.a).slice(0,4),L=[{...o[0]},me,{...o[1]}];const sp=up?[[-2.05,.9,1.5],[2.05,.9,1.5],[-3.1,-1.5,1.2],[3.1,-1.5,1.2]]:[[-2.35,1,1.5],[2.35,1,1.5],[-4.1,-.9,1.3],[4.1,-.9,1.3]];
 const hero=(l,x,z,s,i,e)=>{const k=actor(l,x,z,s,-x*.12);k.y=7+i*2.1;k.drop=true;k.e=e;return k};hero(me,0,2.5,up?2:2.05,0,'attack');o.forEach(([a,c,h],i)=>hero({a,c,t:(i+1)%5,h},...sp[i],i*.6+.7,['aim','win','laugh','attack'][i]));
 W.board.visible=true;W.safe=()=>up?{x:0,y:innerHeight*.4,w:innerWidth,h:innerHeight*.46}:{x:innerWidth*.42,y:innerHeight*.05,w:innerWidth*.56,h:innerHeight*.9};W.go(up?{x:0,y:1.75,z:.8,yaw:0,pitch:.13,w:7.4,h:6}:{x:0,y:3.25,z:.8,yaw:0,pitch:.1,w:9.8,h:9.4},true)}
function toLobby(){if(G||scr!=='map'){reset3d();W.setArena(5);const a=actor(sv.p[0],0,.6,2.1,0);a.e='idle';a.hero=true}
 show('lobby');Sound.play('lobby');$('#ib0').src=snap(STAGES[5].look,'idle',true);$('#ib1').src=snap({...sv.p[0]},'attack');$('#ib2').src=snap({...sv.p[1]},'aim');$('#lbName').textContent=ZOO[sv.p[0].a].n+' 선수';$('#lbStar').innerHTML=STAR(1)+`${total()} / 18`;
 W.safe=()=>wide()?{x:0,y:60,w:innerWidth,h:innerHeight-270}:{x:0,y:70,w:innerWidth,h:innerHeight-320};W.go({x:0,y:2.1,z:.6,yaw:0,pitch:.16,w:5.4,h:5.8})}
function toMap(){if(G||scr!=='lobby')toLobby();show('map');Sound.play('lobby');
 const n=sv.stars.filter(x=>x).length;let s='<path d="M6 110A104 104 0 0 1 214 110Z" fill="#ffffff22" stroke="#fff" stroke-width="2"/>';for(let i=0;i<6;i++){const a=i*30+1,b=i*30+29,on=sv.stars[i];s+=`<path d="M${pt(110,110,100,a)}A100 100 0 0 0 ${pt(110,110,100,b)}L${pt(110,110,44,b)}A44 44 0 0 1 ${pt(110,110,44,a)}Z" fill="${on?'#ffc628':'#ffffff18'}" stroke="${on?'#2c1511':'#ffffff88'}" stroke-width="2" ${on?'':'stroke-dasharray="4 4"'}/><text x="${pt(110,110,73,i*30+15).split(' ')[0]}" y="${pt(110,110,73,i*30+15).split(' ')[1]}" font-size="15" text-anchor="middle" dominant-baseline="middle" font-family="Jua,sans-serif" fill="${on?'#2c1511':'#fff'}">30°</text>`}
 $('#pieces').innerHTML=s;$('#piecesT').textContent=n===6?'30° × 6 = 180°! 황금 각도기를 완성했어요.':n?`되찾은 각은 30° × ${n} = ${n*30}°. 180°까지 ${180-n*30}° 남았어요.`:'30° 조각 여섯 개를 모으면 180° 황금 각도기가 완성돼요.';
 $('#stages').innerHTML=STAGES.map((q,i)=>{const open=sv.all||i===0||sv.stars[i-1]>0;return`<button class="stg" data-i="${i}" ${open?'':'disabled'} style="--a:${W.AR[q.a].s[0]};--z:${W.AR[q.a].g}"><img alt="" src="${snap(q.look,'idle',true)}"><span><small>${i+1}장 · ${W.AR[q.a].n}</small><b>${open?q.n:'???'}</b><span class="k">${open?'열쇠: '+q.key:'앞 대장을 이기면 열려요'}</span><span class="st">${[0,1,2].map(k=>STAR(k<sv.stars[i])).join('')}</span></span></button>`}).join('')}
$('#stages').onclick=e=>{const b=e.target.closest('.stg');if(b&&!b.disabled)playStage(+b.dataset.i)};
$('#replay').onclick=async()=>{sfx.tap();await prologue();toMap()};

/* ---------- 꾸미기 ---------- */
function toDress(d){duel=d;edit=0;if(!G&&scr==='lobby'||scr==='dress')clearActors();else reset3d();W.setArena(5);show('dress');dressActors();dressUI()}
function dressActors(){clearActors();if(duel){actor(sv.p[0],-1.75,.6,1.7,.75);actor(sv.p[1],1.75,.6,1.7,-.75)}else actor(sv.p[0],0,.6,2.1,0);if(dressTab===4)actors.forEach((a,i)=>{if(!duel||i===edit)a.ry=duel?(i?-2.5:2.5):2.6});actors.forEach((a,i)=>a.e=duel?(i===edit?'laugh':'idle'):'laugh');
 W.safe=()=>{const t=$('.tray').getBoundingClientRect();return{x:0,y:64,w:innerWidth,h:Math.max(120,t.top-76)}};W.go({x:0,y:2.25,z:.6,yaw:0,pitch:.14,w:duel?7.2:4.8,h:6.3})}
function dressUI(){const L=sv.p[edit],o=sv.p[1-edit];$('#drT').textContent=duel?'2인 대결':'캐릭터 꾸미기';$('#who').hidden=$('#duelbar').hidden=!duel;
 $('#who').innerHTML=[0,1].map(i=>`<button data-i="${i}" aria-pressed="${i===edit}">${i+1}번 선수</button>`).join('');
 $('#tabs').innerHTML=['동물','돌 색','무늬','머리','등'].map((x,i)=>`<button data-i="${i}" aria-pressed="${i===dressTab}">${x}</button>`).join('');
 const b=(i,on,inner,dis)=>`<button data-i="${i}" aria-pressed="${on}" ${dis?'disabled':''}>${inner}</button>`;
 $('#opts').innerHTML=dressTab===0?ZOO.slice(0,12).map((z,i)=>b(i,i===L.a,`<img alt="" src="${snap({a:i,c:[1,0,4,2,0,5,3,8,2,0,1,4][i],t:0,h:0},'idle')}">${z.n}`)).join(''):dressTab===1?COL.slice(0,8).map((k,i)=>b(i,i===L.c,`<span class="sw" style="background:${k}"></span>`,duel&&i===o.c)).join(''):dressTab===2?PAT.map((k,i)=>b(i,i===L.t,`<img alt="" src="${snap({...L,h:0,t:i},'idle')}">${k}`)).join(''):dressTab===3?HAT.map((k,i)=>{const no=lockOf(3,i);return b(i,i===L.h,`<img alt="" src="${snap({...L,h:i,k:0},'laugh')}">${no||k}`,!!no)}).join(''):BACK.map((k,i)=>{const no=lockOf(4,i);return b(i,i===(L.k||0),`<img alt="" src="${snap({...L,h:0,k:i},'idle',false,2.7)}">${no||k}`,!!no)}).join('')}
$('#who').onclick=e=>{const b=e.target.closest('button');if(b){edit=+b.dataset.i;sfx.tap();dressActors();dressUI()}};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){dressTab=+b.dataset.i;sfx.tap();dressActors();dressUI()}};
$('#opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;sv.p[edit]={...sv.p[edit],[['a','c','t','h','k'][dressTab]]:+b.dataset.i};save();sfx.item();const y=$('#opts').scrollTop;dressActors();dressUI();$('#opts').scrollTop=y;const a=actors[duel?edit:0];W.puff(a.x,2,a.z,14,['#ffcf3f','#fff','#ff8a5e'],{v:5})};
$('#drBack').onclick=()=>{sfx.back();toLobby()};
$('#arenaS').innerHTML=[6,0,1,2,3,4,5].map(i=>`<option value="${i}">${W.AR[i].n}</option>`).join('');
$('#duelGo').onclick=()=>{sfx.gong();if(sv.p[0].c===sv.p[1].c)sv.p[1].c=(sv.p[0].c+1)%8;startBattle({mode:'duel',arena:+$('#arenaS').value,n:+$('#cntS').value})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;sfx.tap();const g=b.dataset.go;if(g==='lobby')toLobby();if(g==='map')sv.pro?toMap():prologue().then(()=>{sv.pro=true;save();toMap()});if(g==='duel')toDress(true);if(g==='dress')toDress(false);if(g==='set')settings()});

/* ---------- 창 ---------- */
// 창: kind 에 따라 모양이 달라집니다 (brief 대장 소개, vict 승리, lose 패배, deck 카드, quiz 문제)
const open=(h,kind='')=>{const B=$('#box');B.className=kind;B.innerHTML=h;B.style.animation='none';void B.offsetWidth;B.style.animation='';$('#modal').className=kind;$('#modal').hidden=false;$('#modal').scrollTop=0},close=()=>$('#modal').hidden=true;
const rib=t=>`<h2 class="rb"><span>${t}</span></h2>`;
const KEYI=['<path d="M8 34H40M8 34L32 12"/><path d="M22 34A14 14 0 0 0 18.5 24.5"/>','<path d="M20 34H42M20 34L7 12"/><path d="M31 34A11 11 0 0 0 14.5 24.5"/>','<path d="M5 34A19 19 0 0 1 43 34Z"/><path d="M24 34L34 19M24 15V20M10.5 20.5L14 24"/>','<path d="M41 6V42M7 10L38 24L7 38"/><path d="M14 32L7 38L16 40"/>','<path d="M9 38V30M19 38V24M29 38V17M39 38V9"/>','<path d="M24 36L43 36M24 36L36 14M24 36V9M24 36L9 17"/>'].map(p=>`<svg class="ki" viewBox="0 0 48 48"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`);
const hero=(q,i,e='attack')=>`<div class="hero" style="--a:${W.AR[q.a].s[0]};--z:${W.AR[q.a].g}"><i class="ray"></i><img alt="" src="${snap(q.look,e,true)}"><div><em>${i+1}장</em><b data-t="${q.n}">${q.n}</b><small>${q.t}</small></div></div>`;
const keyBox=(q,i)=>`<div class="key">${KEYI[i]}<div><b>열쇠: ${q.key}</b><p>${q.tip}</p></div></div>`;
const tile=(v,l,ok)=>`<div class="tl ${ok?'y':'n'}"><b>${v}</b><small>${l}</small><i>${ok?'✓':'–'}</i></div>`;
const PIECE=n=>{let o='<svg viewBox="0 0 120 68">';for(let i=0;i<6;i++){const on=i<n,a=i*30+2,b=i*30+28;o+=`<path d="M${pt(60,62,56,a)}A56 56 0 0 0 ${pt(60,62,56,b)}L${pt(60,62,25,b)}A25 25 0 0 1 ${pt(60,62,25,a)}Z" fill="${on?'url(#sgA)':'#ffffff18'}" stroke="${on?'#7a3a05':'#ffffff55'}" stroke-width="1.5"/>`}return o+'</svg>'};
const confetti=()=>calm?'':`<div class="conf">${[...Array(26)].map((_,i)=>`<i style="left:${rnd(100)}%;background:${pick(['#ffcf3f','#ff5a6e','#4cc3ff','#5fe0a0','#c78bff'])};animation-delay:${(Math.random()*2.4).toFixed(2)}s;animation-duration:${(2.4+Math.random()*1.8).toFixed(2)}s"></i>`).join('')}</div>`;
const lvBtns=()=>`<div class="tabs" id="lvs">${LV.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===sv.level}">${x}</button>`).join('')}</div><p id="lvn">${LVN[sv.level]}</p>`;
const bindLv=()=>$('#lvs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sv.level=+b.dataset.i;save();sfx.tap();$$('#lvs button').forEach((x,i)=>x.setAttribute('aria-pressed',i===sv.level));$('#lvn').textContent=LVN[sv.level];if(G)ui()};
const volH=()=>`<div class="set"><label for="vB">배경음악</label><input id="vB" type="range" min="0" max="1" step=".05" value="${sv.bgm}"><label for="vS">효과음</label><input id="vS" type="range" min="0" max="1" step=".05" value="${sv.sfx}"></div>`;
const bindVol=()=>{$('#vB').oninput=e=>{sv.bgm=Sound.set.bgm=+e.target.value;Sound.vol();save()};$('#vS').oninput=e=>{sv.sfx=Sound.set.sfx=+e.target.value;Sound.vol();save()};$('#vS').onchange=()=>sfx.clack(1)};
function settings(){open(`${rib('설정')}<div class="sec"><h3>소리</h3>${volH()}</div><div class="sec"><h3>조준 난이도</h3>${lvBtns()}</div><div class="sec set"><label for="vA">선생님 모드<br><small>모든 단계와 장식 열기</small></label><input id="vA" type="checkbox" ${sv.all?'checked':''}></div><button class="btn teal" id="x">닫기</button>`);bindVol();bindLv();$('#vA').onchange=e=>{sv.all=e.target.checked;save();sfx.tap()};$('#x').onclick=()=>{sfx.back();close()}}

/* ---------- 이야기 ---------- */
let sTap=null,sSkip=null;
$('#story').onclick=e=>{if(e.target.closest('#skip')){sfx.back();sSkip&&sSkip();return}sTap&&sTap()};
const storySafe=()=>({x:0,y:innerHeight*.08,w:innerWidth,h:innerHeight*.92-190});
async function story(lines,o){ // o:{arena,v:악당 모습,vis,song,piece}
 reset3d();show('story');W.setArena(o.arena);Sound.play(o.song||'story');W.safe=storySafe;const h=actor(sv.p[0],-2.1,.6,1.75,1.05),v=actor(o.v,2.1,.4,2.05,-1.05,true);v.vis=!!o.vis;
 const cams={h:{x:-2.1,y:2,z:.6,yaw:.5,pitch:.08,w:4.6,h:4.7},v:{x:2.1,y:2.35,z:.4,yaw:-.5,pitch:.02,w:5.4,h:5.6},n:{x:0,y:1.7,z:.4,yaw:0,pitch:.2,w:9.4,h:6}};
 W.go(cams.n,true);W.go({...cams.n,w:8.2,speed:.8});let skip=false,wake=null;sSkip=()=>{skip=true;wake&&wake()};
 for(const[w,e,t,act]of lines){if(skip)break;const who=w==='h'?h:v;actors.forEach(a=>{if(a!==who&&!a.keep)a.e=a.e==='attack'||a.e==='win'?'idle':a.e});if(w!=='n')who.e=e;
  if(act==='v'||act==='cat'){v.vis=true;v.y=9;v.drop=true;Sound.play('villain');setTimeout(()=>{if(scr==='story'&&!skip)sfx.evil()},650);h.e='worry'}
  if(act==='gold'){gold=makeGold();gold.position.set(0,5.2,.2);gold.scale.setScalar(1.15);W.scene.add(gold);W.puff(0,6.2,.4,40,['#ffd257','#fff'],{v:5,g:3});sfx.perfect()}
  if(act==='break'&&gold){W.shake(1.2);flash();sfx.boom();gold.children.forEach((m,i)=>m.userData.v=[Math.cos(rad(i*30+15))*7,Math.sin(rad(i*30+15))*8+3,2])}
  if(act==='piece'){gold=makeGold();gold.children.forEach((m,i)=>m.visible=i===o.piece);gold.position.set(0,5.2,.2);W.scene.add(gold);W.puff(0,6.2,.4,40,['#ffd257','#fff'],{v:5,g:3});sfx.item();h.e='win'}
  if(act==='all'){for(let i=0;i<12;i++){const a=i/12*TAU+.26;const k=actor({a:i,c:i%8,t:i%5,h:0},4*Math.sin(a),4*Math.cos(a)-.2,.95,0);k.e='win';k.keep=true;k.y=5+i*.5;k.drop=true}Sound.play('lobby');for(let i=0;i<5;i++)setTimeout(()=>W.puff((Math.random()-.5)*8,5,0,34,['#ff4f6e','#ffcf3f','#36b3ff','#3fd08f'],{v:6,g:4,l:1.6}),i*350)}
  W.go(gold&&(w==='n'||['all','gold','piece','break'].includes(act))?{...cams.n,y:act==='all'?2.6:3.5,h:act==='all'?11:8.6,w:act==='all'?10.5:8.8,pitch:act==='all'?.42:.12,speed:2.5}:{...cams[w],speed:3.2});
  const d=$('.dlg');d.className='dlg '+w;$('#who2').textContent=w==='n'?'':w==='h'?ZOO[sv.p[0].a].n:o.name;const L=$('#line');L.textContent='';let full_=false;sTap=()=>{full_=true};
  for(let i=1;i<=t.length&&!skip;i++){if(full_){L.textContent=t;break}L.textContent=t.slice(0,i);if(w!=='n'&&i%2&&t[i-1]!==' ')sfx.blip((w==='h'?ZOO[sv.p[0].a]:ZOO[o.v.a]).v);await wait(34)}
  if(skip)break;await new Promise(r=>{wake=r;sTap=()=>{sfx.tap();r()}});wake=null}
 sTap=sSkip=null}
const prologue=()=>story(PROLOGUE,{arena:6,v:STAGES[5].look,name:'묘왕'});
async function playStage(i){const q=STAGES[i];sfx.gong();await story(q.intro,{arena:q.a,v:q.look,name:q.n,song:'story'});brief(i)}
const ABI={t:'<svg viewBox="0 0 24 24"><path d="M12 2l8 3.5v6c0 5-3.5 8.5-8 10.5-4.5-2-8-5.5-8-10.5v-6z"/></svg>',u:'<svg viewBox="0 0 24 24"><path d="M13.5 1.5L4 13.5h6.5L9 22.5 20 9.5h-7z"/></svg>'};
const info=q=>`<div class="abil"><div class="t"><b>${ABI.t}특성</b><span>${q.trait[0]}</span><small>${q.trait[1]}</small></div><div class="u"><b>${ABI.u}필살기</b><span>${q.ult[0]}</span><small>${q.ult[1]}</small></div></div>`;
function brief(i){const q=STAGES[i];open(`${hero(q,i)}${keyBox(q,i)}${info(q)}<div class="sec lv"><h3>조준 난이도</h3>${lvBtns()}</div><div class="gl"><span>${STAR(1)}대장<br>이기기</span><span>${STAR(1)}내 돌 3개<br>남기기</span><span>${STAR(1)}첫 답 차이<br>5° 이하</span></div><div class="opts go2"><button class="btn vio" id="bk">지도</button><button class="btn red" id="go">대결 시작!</button></div>`,'brief');bindLv();$('#bk').onclick=()=>{sfx.back();close();toMap()};$('#go').onclick=()=>{sfx.gong();close();startBattle({mode:'story',st:i,arena:q.a})}}

/* ---------- 대결 준비 ---------- */
const V0=[330,460,600,750,900],RS=29,X=x=>(x-300)/60;
let settle=null,tapFn=null,acc=0,items3=[];
const mk=(p,x,y,look,o={})=>({p,x,y,vx:0,vy:0,r:RS,R:RS,m:1,M:1,on:true,ice:0,mood:'idle',mt:0,h:9,hv:0,look,yaw:0,...o});
function endBattle(){if(!G)return;G.s.forEach(s=>{W.scene.remove(s.f.g);s.f.dispose()});G.items.forEach(i=>W.scene.remove(i.g));if(G.ball)W.scene.remove(G.ball.m);G=null;settle=tapFn=null;ts=1;aim.visible=false;marks.forEach(m=>m.visible=false);$('#pops').innerHTML='';$('#banner').className='';$('#vs').hidden=$('#cut').hidden=true;$('#hud').style.visibility='';big=null;close()}
function startBattle(o){
 reset3d();show('hud');W.setArena(o.arena);const st=o.mode==='story'?STAGES[o.st]:null,s=[],vl=st&&{...st.look,c:st.look.c===sv.p[0].c?(st.look.c+1)%8:st.look.c};
 (o.n===3?[[180,500],[300,470],[420,500]]:[[90,470],[195,520],[300,470],[405,520],[510,470]]).forEach(([x,y])=>{s.push(mk(0,x,y,sv.p[0]));if(!st)s.push(mk(1,600-x,600-y,sv.p[1]))});
 if(st){const k={...vl,h:0,t:0};[[150,125],[450,125],[300,190],[90,215]].slice(0,st.min).forEach(([x,y],i)=>{if(st.min===4){x=[110,490,205,395][i];y=[95,95,175,175][i]}s.push(mk(1,x,y,k,{r:27,R:27}))});s.push(mk(1,300,85,vl,{r:40,R:40,m:o.st===1?2.3:1.6,M:o.st===1?2.3:1.6,boss:true,hp:st.hp}))}
 G={o,st,s,items:[],turn:0,shots:0,ev:null,sel:null,tg:null,deg:90,pw:3,arm:-1,phase:'wait',fxs:{},top:null,p:[0,1].map(i=>{const look=i&&st?vl:sv.p[i];return{look,cards:[],last:90,ink:0,shield:0,err:[],q:[0,0],e:'idle',et:0,ai:!!st&&i===1,n:st?(i?st.n:ZOO[look.a].n):`${i+1}번 ${ZOO[look.a].n}`,tn:0}})};
 s.forEach((k,i)=>{k.f=makeFig(k.look,!!k.boss);k.h=9+i*1.1;k.drop=true;W.scene.add(k.f.g)});G.p.forEach((q,i)=>W.setFace(i,q.look,!!st&&i===1));
 G.p[0].cards.push(st&&st.key==='둔각'?'giant':'rocket');G.p[1].cards.push(st?'rocket':'giant');
 if(st&&st.ev)G.ev={...EVENTS.find(e=>e.k===st.ev),left:999};
 W.safe=()=>{const H=$('#ctl').getBoundingClientRect(),F=$('#pl0').getBoundingClientRect();return wide()?{x:F.right+8,y:14,w:Math.max(200,H.left-F.right-16),h:innerHeight-28}:{x:4,y:F.bottom+8,w:innerWidth-8,h:Math.max(160,(G&&G.phase==='move'?innerHeight-70:H.top)-F.bottom-10)}};
 const g=G;ui();begin(g)}
async function begin(g){
 Sound.play(g.st?(g.o.st===5?'boss':'battle'):'battle');hint('');
 if(g.st){W.go({x:0,y:1.2,z:-3.6,yaw:0,pitch:.16,w:5,h:4},true);W.go({x:0,y:1.2,z:-3.6,yaw:.25,pitch:.2,w:5.6,h:4.5,speed:1});await wait(1500);if(G!==g)return;await banner(`대장 ${g.st.n}`,g.st.t,1300,COL[g.st.look.c])}
 else{W.go({x:0,y:.5,z:0,yaw:-.9,pitch:.35,w:13,h:8},true);W.go({x:0,y:0,z:0,yaw:0,pitch:.9,w:11.4,h:10,speed:1.3});await wait(1300)}
 if(G!==g)return;play3d();await versus(g);if(G!==g)return;drop('box');drop('star');await wait(700);if(G!==g)return;sfx.gong();await banner('시작!','',700);if(G!==g)return;startTurn()}
let big=null;const slide=(e,k,x)=>e.animate(calm?[{opacity:0},{opacity:1}]:[{transform:`translate${x}`},{transform:'none'}],{duration:k,easing:'cubic-bezier(.15,1.2,.4,1)',fill:'both'});
async function versus(g){const v=$('#vs'),H=$$('#vs .half');H.forEach((h,i)=>{h.querySelector('b').textContent=g.p[i].n;h.style.setProperty('--c',COL[g.p[i].look.c])});v.hidden=false;$('#hud').style.visibility='hidden';big=$$('#vs .win');g.p.forEach(q=>{q.e='aim';q.et=1.3});const up=!wide();sfx.shoot(5);slide(H[0],380,up?'Y(-100%)':'X(-100%)');slide(H[1],380,up?'Y(100%)':'X(100%)');const i=$('#vs i');i.style.opacity=0;await wait(430);if(G!==g)return;i.style.opacity=1;sfx.boom();flash();if(!calm)i.animate([{transform:'translate(-50%,-50%) scale(4) rotate(-20deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(-8deg)',opacity:1}],{duration:230,easing:'ease-in'});await wait(800);if(G!==g)return;g.p.forEach(q=>{q.e='attack';q.et=.8});await wait(750);if(G!==g)return;v.hidden=true;$('#hud').style.visibility='';big=null}
async function cutin(g,a,b,c){const v=$('#cut');v.style.setProperty('--c',c);v.querySelector('b').textContent=a;v.querySelector('small').textContent=b;v.hidden=false;big=[$('#cut .win')];slide(v,260,'X(110%)');sfx.power();await wait(1500);if(G!==g)return;v.hidden=true;big=null}
const yawNow=()=>G&&!G.st&&G.turn?Math.PI:0;
const play3d=o=>W.go({x:0,y:0,z:0,yaw:yawNow(),pitch:.98,w:10.8,h:10.4,speed:4,...o});
const left=p=>G.s.filter(s=>s.on&&s.p===p),alive=p=>G.s.filter(s=>s.p===p&&(s.on||s.hp>0));
const hasEv=k=>G.ev&&G.ev.k===k;
function emo(p,e,dur=1.6,talk=true){const q=G.p[p];if(G.over&&e!=='win'&&e!=='sad')return;q.e=e;q.et=dur;const b=$(`#pl${p} .say`),m=SAY[e];if(talk&&m){b.textContent=pick(m);b.classList.add('show');clearTimeout(q.st);q.st=setTimeout(()=>b.classList.remove('show'),Math.min(dur,2)*1000)}}
function drop(k){k=k||pick(['box','box','star','star','heart']);for(let i=0;i<60;i++){const x=60+rnd(480),y=200+rnd(200);if(G.s.every(s=>!s.on||Math.hypot(s.x-x,s.y-y)>72)&&G.items.every(s=>Math.hypot(s.x-x,s.y-y)>78)){const g=makeItem(k);W.scene.add(g);G.items.push({k,x,y,g,h:7,b:Math.random()*6});return}}}
const pop=(x,y,t,c='#fff',z=34)=>{const q=W.toScreen(X(x),1.3,X(y)),b=document.createElement('b');b.textContent=t;b.style.cssText=`left:${clamp(q.x,70,innerWidth-70)}px;top:${clamp(q.y,150,innerHeight-60)}px;--c:${c};--z:${z}px`;$('#pops').append(b);setTimeout(()=>b.remove(),1150)};
async function banner(a,b='',ms=1200,col='#ee4a2e'){const e=$('#banner');e.className='';const c=new T.Color(col);e.style.setProperty('--b','#'+c.getHexString());e.style.setProperty('--b2','#'+c.clone().multiplyScalar(.82).getHexString());e.querySelector('b').textContent=a;e.querySelector('small').textContent=b;const d=e.firstElementChild;d.style.transition='none';void d.offsetWidth;d.style.transition='';e.className='show';await wait(ms);e.className='show out';await wait(230);if(e.className==='show out')e.className=''}

/* ---------- 각도 ---------- */
const th0=(p,f)=>(p?Math.PI:0)+(f?Math.PI:0);
function measure(p,a,b){let d=(Math.atan2(-(b.y-a.y),b.x-a.x)-th0(p,0))*180/Math.PI;d=(d%360+360)%360;const f=d>=180;return{deg:f?d-180:d,f}}
const vec=(p,f,deg)=>{const t=th0(p,f)+rad(deg);return[Math.cos(t),-Math.sin(t)]};

/* ---------- 물리 ---------- */
function step(S,dt,env,cb){let mv=false;
 for(const s of S){if(!s.on)continue;const v=Math.hypot(s.vx,s.vy);if(v>0){const n=Math.max(0,v-env.mu*(s.grip||1)*dt);s.vx*=n/v;s.vy*=n/v;s.x+=s.vx*dt;s.y+=s.vy*dt;if(n>0)mv=true;
  if(env.wall&&(s.x<s.r&&s.vx<0||s.x>600-s.r&&s.vx>0)){s.vx*=-.9;cb&&cb.wall(s)}
  if(s.x<0||s.x>600||s.y<0||s.y>600){s.on=false;cb&&cb.out(s)}}}
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i],b=S[j];if(!a.on||!b.on)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,o=a.r+b.r-d;if(o<=0)continue;
  const nx=dx/d,ny=dy/d,m=a.m+b.m;a.x-=nx*o*b.m/m;a.y-=ny*o*b.m/m;b.x+=nx*o*a.m/m;b.y+=ny*o*a.m/m;const rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rv<=0)continue;const J=1.88*rv/(1/a.m+1/b.m);a.vx-=J*nx/a.m;a.vy-=J*ny/a.m;b.vx+=J*nx/b.m;b.vy+=J*ny/b.m;mv=true;cb&&cb.hit(a,b,rv,(a.x+b.x)/2,(a.y+b.y)/2)}
 return mv}
const env=()=>({mu:hasEv('slip')?400:660,wall:hasEv('wall')});
const mood=(s,m,t)=>{s.mood=m;s.mt=t};
let slowT=0;const slow=(k,t)=>{ts=k;slowT=t};
const CB={
 wall(s){sfx.boing();W.puff(X(s.x),.3,X(s.y),8,'#5fe0d2')},
 out(s){sfx.fall();const v=Math.hypot(s.vx,s.vy)||1;s.fly={x:s.vx/60*.7+s.vx/v,y:3.2,z:s.vy/60*.7+s.vy/v,r:0};mood(s,'hit',9);W.shake(.7);if(s.boss)s.hp--;pop(s.x,s.y,s.boss&&s.hp>0?`대장 체력 -1`:'탈락!','#ffcf3f',42);
  const foe=s.p!==G.turn;emo(s.p,foe?'hit':'sad',1.8);if(foe){emo(G.turn,'laugh',1.8);const last=!alive(s.p).length;slow(last?.22:.45,last?1:.35);if(last){flash();W.go({x:X(s.x)*.8,y:.3,z:X(s.y)*.8,yaw:yawNow()+.3,pitch:.5,w:6,h:5,speed:9})}}ui()},
 hit(a,b,v,x,y){const F=G.fxs,k=clamp(v/800,.12,1);if(v>30){sfx.clack(k);W.puff(X(x),.45,X(y),Math.ceil(4+k*16),['#fff3c4','#ffcf3f','#fff'],{v:2+k*5,s:.09+k*.07});W.shake(k*.6);if(v>320)W.wave(X(x),X(y),1.1+k*1.4,'#fff',.35,.3)}
  mood(a,'hit',.8);mood(b,'hit',.8);const foe=a.p!==b.p,vic=a.p===G.turn?b:a;
  if(foe&&G.lead&&(a===G.lead||b===G.lead))G.lead.grip=2.4; // 맞힌 돌은 발끝에 힘을 주어 덜 미끄러짐
  if(foe&&v>60){if(!G.touched){G.touched=true;emo(1-G.turn,'hit',1.4);if(v>480)slow(.35,.16)}
   if(F.ice&&!vic.ice){vic.ice=1;F.ice=0;sfx.ice();pop(vic.x,vic.y,'꽁꽁!','#aee9ff');emo(vic.p,'frozen',1.8)}
   if(F.bolt){F.bolt=0;blast(x,y,170,620,1-G.turn,'#ffe65a');pop(x,y,'번쩍!','#ffe65a',44);flash()}}}};
function blast(x,y,r,pow,p,col){W.wave(X(x),X(y),r/60*1.15,col,.6,.15);W.wave(X(x),X(y),r/60*.8,'#fff',.45,.2);W.shake(1);for(const s of G.s)if(s.on&&s.p===p){const d=Math.hypot(s.x-x,s.y-y)||1;if(d<r){const v=pow*(1-d/r*.7)/s.m;s.vx+=(s.x-x)/d*v;s.vy+=(s.y-y)/d*v;mood(s,'hit',1)}}}
const roll=()=>new Promise(r=>{settle=r});
function collect(){for(const i of G.items)if(G.s.some(s=>s.on&&s.p===G.turn&&(s.vx||s.vy)&&Math.hypot(s.x-i.x,s.y-i.y)<s.r+22)){i.got=true;G.got.push(i.k);sfx.item();W.puff(X(i.x),.7,X(i.y),18,['#ffd62e','#fff'],{v:4});pop(i.x,i.y,{box:'카드 상자',star:'문제 별',heart:'부활 떡'}[i.k],'#ffcf3f',30);W.scene.remove(i.g)}G.items=G.items.filter(i=>!i.got)}

/* ---------- 조준 표시 ---------- */
const aim=new T.Group();aim.visible=false;W.scene.add(aim);
const flat=(o={})=>new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,side:T.DoubleSide,...o});
const bar=(w,o,ord)=>{const g=new T.PlaneGeometry(1,w);g.translate(.5,0,0);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,flat(o));m.renderOrder=ord;aim.add(m);return m};
const RP=4.05,proT=[];function proTex(){for(const dn of[0,1]){proT.push(canvasTex(1024,1024,c=>{c.translate(512,512);const R=470,u=dn?-1:1;c.beginPath();dn?c.arc(0,0,R,0,Math.PI):c.arc(0,0,R,Math.PI,TAU);c.closePath();c.fillStyle='#fffbeed0';c.fill();c.lineWidth=7;c.strokeStyle='#0b8f86';c.stroke();const Q=(a,r)=>[u*r*Math.cos(rad(a)),-u*r*Math.sin(rad(a))];
  for(let a=0;a<=180;a++)ln(c,[Q(a,R),Q(a,R-(a%10===0?38:a%5===0?28:15))],a%10===0?4.5:2,INK);c.textAlign='center';c.textBaseline='middle';for(let a=0;a<=180;a+=10){const q=Q(a,R-74);if(a%180===0)q[1]-=u*22;c.font='45px Jua,sans-serif';c.fillStyle=a===90?'#d2361c':INK;c.save();c.translate(q[0],q[1]);if(a>99)c.scale(.86,1);c.fillText(a,0,0);c.restore()}}))}}
const proM=(()=>{const g=new T.PlaneGeometry(RP*1024/470,RP*1024/470);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,flat());m.renderOrder=10;aim.add(m);return m})();
const inkM=(()=>{const g=new T.PlaneGeometry(RP*2.2,RP*2.2);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,flat({map:canvasTex(512,512,c=>{c.translate(256,256);for(const a of[22,58,95,128,160]){const x=178*Math.cos(rad(a)),y=-178*Math.sin(rad(a));el(c,x,y,40,30,'#15111cf2',a);for(let i=0;i<5;i++)el(c,x+(Math.random()-.5)*90,y+(Math.random()-.5)*70,7,7,'#15111cf2');el(c,x-10,y-9,8,5,'#ffffff44')}})}));m.renderOrder=14;aim.add(m);return m})();
const baseB=bar(.09,{color:'#0b8f86'},11),liveB=new T.Group();
// 내가 쏘는 방향: 힘에 따라 색과 굵기가 바뀌는 화살표
aim.add(liveB);
// 꼬리는 가늘고 흐리게, 촉은 날렵하고 또렷하게
const arShape=(L,w,e)=>{const h=.62*w,s=new T.Shape();s.moveTo(-e,-.022*w-e);s.lineTo(L-h+.1*w,-.068*w-e);s.lineTo(L-h-.06*w-e*1.2,-.25*w-e*1.5);s.quadraticCurveTo(L-h*.45,-.1*w-e,L+e*2.1,0);s.quadraticCurveTo(L-h*.45,.1*w+e,L-h-.06*w-e*1.2,.25*w+e*1.5);s.lineTo(L-h+.1*w,.068*w+e);s.lineTo(-e,.022*w+e);s.closePath();const g=new T.ShapeGeometry(s,10),q=g.attributes.position,u=g.attributes.uv;for(let i=0;i<q.count;i++)u.setXY(i,q.getX(i)/L,.5+q.getY(i));return g.rotateX(-Math.PI/2)};
const fade=canvasTex(256,4,c=>{const g=c.createLinearGradient(0,0,256,0);g.addColorStop(0,'#ffffff00');g.addColorStop(.3,'#ffffffb0');g.addColorStop(.6,'#ffffff');c.fillStyle=g;c.fillRect(0,0,256,4)}),flow=canvasTex(256,4,c=>{const g=c.createLinearGradient(0,0,256,0);g.addColorStop(.3,'#ffffff00');g.addColorStop(.62,'#ffffffcc');g.addColorStop(.7,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,256,4)});flow.wrapS=T.RepeatWrapping;
const arL=[['#2c1511',.55,fade],['#ffffff',1,fade],['#ffffff',1,fade],['#ffffff',.75,flow]].map(([color,opacity,map],i)=>{const m=new T.Mesh(new T.BufferGeometry(),flat({color,opacity,map}));m.renderOrder=13+i;liveB.add(m);return m}),ARK=['#7fc81e','#ffc21a','#ff9812','#ff6414','#f52a18'];arL[0].position.set(.03,0,.05);let arKey='';
const dash=canvasTex(64,16,c=>{c.fillStyle='#e0331a';c.fillRect(4,0,38,16)});dash.wrapS=T.RepeatWrapping;const lineB=bar(.1,{map:dash},12);
const tring=new T.Mesh(new T.RingGeometry(.56,.68,40).rotateX(-Math.PI/2),flat({color:'#e0331a'}));tring.renderOrder=12;aim.add(tring);
const arcM=new T.Mesh(new T.BufferGeometry(),flat({color:'#ffb400'}));arcM.renderOrder=12;aim.add(arcM);let arcD=-1;
const marks=[...Array(6)].map(()=>{const m=new T.Mesh(new T.RingGeometry(1.1,1.28,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#fff',transparent:true,toneMapped:false,depthWrite:false}));m.visible=false;W.scene.add(m);return m});
function drawAim(t){const p=G.turn,on=G.sel&&G.tg&&(G.phase==='aim'||G.phase==='ai');aim.visible=!!on;
 let k=0;if(G.phase==='aim'){for(const s of G.sel?[G.sel]:left(p).filter(s=>!s.ice)){const m=marks[k++];if(!m)break;m.visible=true;m.position.set(X(s.x),.03,X(s.y));m.scale.setScalar(s.r/60*(1+Math.sin(t*6)*.06));m.material.color.set(G.sel?'#ffcf3f':'#fff')}}for(;k<marks.length;k++)marks[k].visible=false;
 if(!on)return;const m=measure(p,G.sel,G.tg),yaw=yawNow(),dn=m.f!==(p===1&&!!G.st),hu=G.phase==='aim',x=X(G.sel.x),z=X(G.sel.y);aim.position.set(x,.03,z);
 const lv=hu?(sv.level===2&&G.ok?1:sv.level):1;proM.visible=lv<2;proM.material.map=proT[dn?1:0];proM.rotation.y=yaw;inkM.visible=!!G.p[p].ink&&hu;inkM.rotation.y=yaw+(dn?Math.PI:0);
 baseB.rotation.y=th0(p,m.f);baseB.scale.x=RP;const dx=X(G.tg.x)-x,dz=X(G.tg.y)-z,L=Math.max(Math.hypot(dx,dz),RP+.1);lineB.rotation.y=Math.atan2(-dz,dx);lineB.scale.x=L;dash.repeat.x=L/.42;tring.position.set(dx,0,dz);tring.scale.setScalar(1+Math.sin(t*7)*.07);
 const real=Math.round(m.deg),shown=!hu||G.ok||sv.level===0,ad=shown?G.deg:real;liveB.visible=shown;arcM.visible=shown||(lv===1&&G.tries>0);const th=th0(p,m.f);liveB.rotation.y=th+rad(G.deg);{const len=hu?5.2:2.7,w=.95+G.pw*.11,key=len+'_'+G.pw;if(key!==arKey){arKey=key;[.05,.04,0,0].forEach((e,i)=>{arL[i].geometry.dispose();arL[i].geometry=arShape(len,w,e)});arL[2].material.color.set(ARK[G.pw-1])}flow.offset.x=-(t*(.5+G.pw*.18))%1}arcM.rotation.y=th;if(arcD!==ad){arcD=ad;arcM.geometry.dispose();arcM.geometry=new T.RingGeometry(.95,1.1,40,1,0,rad(ad)).rotateX(-Math.PI/2)}}
function camAim(){if(!G||G.phase!=='aim')return;const top=G.top===null?!!(G.sel&&G.tg):G.top;if(!top)return play3d();W.orbit.yaw=W.orbit.pitch=0;let x=0,z=0;if(G.sel&&G.tg&&(sv.level<2||G.ok)){const m=measure(G.turn,G.sel,G.tg),ox=X(G.sel.x),oz=X(G.sel.y),d=vec(G.turn,m.f,90)[1];x=wide()?0:clamp(0,ox-1.05,ox+1.05);z=d<0?clamp(0,oz-4.6,oz+1):clamp(0,oz-1,oz+4.6)}W.go({x,y:0,z,yaw:yawNow(),pitch:1.5705,w:wide()?11.4:10.5,h:10.3,speed:6})}

/* ---------- 조작 ---------- */
const hint=s=>$('#hint').textContent=s;
function ui(){if(!G)return;const me=G.phase==='aim',q=G.p[G.turn];$('#ctl').classList.toggle('off',!me);$('#view').disabled=!me;
 degUI();$('#pwN').textContent=G.pw;$$('#pow [data-p]').forEach(b=>b.classList.toggle('f',+b.dataset.p<=G.pw));
 $('#cards').innerHTML=q.ai?'':q.cards.map((k,i)=>{const d=CARDS[k];return`<button data-c="${i}" style="--k:${d.k}" aria-pressed="${G.arm===i}" ${me?'':'disabled'}>${icon(k)}<span>${d.n}</span><small>${k==='again'?`+${q.last}° > 180°`:d.c}</small></button>`}).join('');
 G.p.forEach((r,i)=>{const b=$('#pl'+i);b.classList.toggle('on',i===G.turn&&!G.over);b.querySelector('.nm').textContent=r.n;b.querySelector('.pips').innerHTML=G.s.filter(s=>s.p===i).sort((a,b)=>(b.boss|0)-(a.boss|0)).map(s=>s.boss?HEART.repeat(Math.max(0,s.hp)).replace(/<svg/g,'<i class="h"><svg').replace(/<\/svg>/g,'</svg></i>'):`<i class="${s.on?'':'x'}" style="--c:${COL[r.look.c]}"></i>`).join('')});
 const ug=$('#ult');ug.hidden=!G.st||!bossUp(G);if(G.st){const n=G.gauge??1;ug.classList.toggle('hot',n===2);ug.innerHTML=[0,1,2].map(i=>`<i class="${i<n?'f':''}"></i>`).join('')+`<span>${n===2?'필살기 준비!':'필살기'}</span>`}const v=$('#ev');v.hidden=!G.ev;if(G.ev)v.textContent=G.ev.left>99?G.ev.n:`${G.ev.n} ${G.ev.left}번`;W.slip.visible=!!hasEv('slip');W.walls.visible=!!hasEv('wall');
 if(me){const d=G.arm>=0?CARDS[q.cards[G.arm]]:null;$('#ctl').classList.toggle('read',!G.ok);$('#fire b').textContent=G.ok?'발사':'확인';hint(G.msg?G.msg:!G.sel?'쏠 돌을 눌러요':!G.tg?'맞힐 곳을 눌러요':d?`${d.n}: ${d.c} ${d.e}`:['상대는 몇 도에? 화살표를 맞추고 확인!','상대가 있는 각도는? 읽고 확인!','상대가 있는 각도는? 어림하고 확인!'][sv.level])}}
const degUI=()=>{$('#deg').innerHTML=`${G.deg}°<small style="color:${G.deg<90?'#ffcf3f':G.deg===90?'#fff':'#8edcff'}">${type(G.deg)}</small>`;drawDial();};
const setDeg=d=>{if(G&&G.phase==='aim'){d=clamp(Math.round(d),1,179);if(d===G.deg)return;sfx.tick(d/180);G.deg=d;degUI();if(G.ok){const r=Math.round(measure(G.turn,G.sel,G.tg).deg);G.msg=G.free?`${d}° ${type(d)}으로 쏘기`:d===r?`${d}° ${type(d)}, 빨간 점선 그대로!`:`${d}° ${type(d)}으로 쏘기 (빨간 점선은 ${r}°)`;hint(G.msg)}}};
$('#ang').onclick=e=>{const b=e.target.closest('button');if(b)setDeg(G.deg+ +b.dataset.d)};
// 각도 다이얼: 손가락으로 돌려서 각도를 정합니다
const CX=130,CY=122,DP=(r,a)=>pt(CX,CY,r,a);let dialI='';
function drawDial(){const big=[0,30,60,90,120,150,180];if(!dialI){
  const w=(r,q,a,b,c)=>`<path d="M${DP(r,a)}A${r} ${r} 0 0 0 ${DP(r,b)}L${DP(q,b)}A${q} ${q} 0 0 1 ${DP(q,a)}Z" fill="${c}"/>`;
  dialI=`<defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".3" stop-color="#f0b429"/><stop offset=".55" stop-color="#a86410"/><stop offset=".8" stop-color="#ffd75e"/><stop offset="1" stop-color="#9a560c"/></linearGradient><radialGradient id="fc" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#f6e3bb"/></radialGradient><linearGradient id="ye" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe45c"/><stop offset="1" stop-color="#ff9c1a"/></linearGradient><linearGradient id="bl" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe0ff"/><stop offset="1" stop-color="#2c7df0"/></linearGradient><linearGradient id="nd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8368"/><stop offset=".5" stop-color="#f0361c"/><stop offset="1" stop-color="#a81507"/></linearGradient></defs>
  <path d="M4 122A126 126 0 0 1 256 122V130a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8Z" fill="#1d0a05"/><path d="M9 122A121 121 0 0 1 251 122V127a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6Z" fill="url(#gd)"/><path d="M19 122A111 111 0 0 1 241 122Z" fill="#1d0a05"/><path d="M22 122A108 108 0 0 1 238 122Z" fill="url(#fc)"/>`+w(108,86,0,90,'url(#ye)')+w(108,86,90,180,'url(#bl)');
  for(let a=0;a<=180;a+=5){const q=a%30===0,h=a%10===0;dialI+=`<path d="M${DP(107,a)}L${DP(q?86:h?93:99,a)}" stroke="#2c1511" stroke-width="${q?3:h?2:1}"/>`}
  for(const a of big){const[x,y]=DP(72,a===0?5:a===180?175:a).split(' ');dialI+=`<text x="${x}" y="${y}" font-size="16" text-anchor="middle" dominant-baseline="middle" font-family="Jua,sans-serif" fill="${a===90?'#d2361c':'#5a2a14'}">${a}</text>`}
  for(const x of[14,246])dialI+=`<circle cx="${x}" cy="125" r="3.5" fill="#7a430a" stroke="#fff0a8"/>`}
 if(!$('#dialS').firstChild)$('#dialS').innerHTML=dialI;const d=$('#dialBox'),a=G.deg,[kx,ky]=DP(97,a).split(' ');d.setAttribute('aria-valuenow',a);d.setAttribute('aria-valuetext',`${a}° ${type(a)}`);
 $('#dialN').innerHTML=`<path d="M${CX} ${CY}L${DP(56,0)}A56 56 0 0 0 ${DP(56,a)}Z" fill="${a<90?'#ffb31a':a===90?'#ff6b45':'#3f95f5'}" opacity=".45"/><path d="M${CX} ${CY}H186" stroke="#0b8f86" stroke-width="5" stroke-linecap="round"/><g transform="rotate(${90-a} ${CX} ${CY})"><path d="M122 124L127 36H133L138 124Z" fill="#0004" transform="translate(3 4)"/><path d="M122 124L127 34H133L138 124Z" fill="url(#nd)" stroke="#2c1511" stroke-width="2.5" stroke-linejoin="round"/></g><circle cx="${kx}" cy="${ky}" r="16" fill="#1d0a05"/><circle cx="${kx}" cy="${ky}" r="13.5" fill="url(#gd)"/><circle cx="${kx}" cy="${ky}" r="9.5" fill="#f0361c"/><ellipse cx="${kx-3}" cy="${ky-4}" rx="4" ry="2.5" fill="#fff" opacity=".75"/><circle cx="${CX}" cy="${CY}" r="13" fill="#1d0a05"/><circle cx="${CX}" cy="${CY}" r="10.5" fill="url(#gd)"/><path d="M34 88A104 104 0 0 1 112 20A150 150 0 0 0 44 100Z" fill="#fff" opacity=".28"/>`}
// 손가락이 닿는 투명 판(#dialHit)은 다시 그리지 않아 돌리는 도중 끊기지 않습니다
{const d=$('#dialHit'),box=$('#dialBox');let on=false;const mv=(X,Y)=>{const r=$('#dial').getBoundingClientRect(),k=r.width/260,x=X-r.left-CX*k,y=r.top+CY*k-Y;if(Math.hypot(x,y)<10)return;let a=Math.atan2(y,x)*180/Math.PI;if(a<0)a=x>0?1:179;setDeg(a)},T1=e=>{if(e.cancelable)e.preventDefault();const t=e.targetTouches[0]||e.changedTouches[0];if(t)mv(t.clientX,t.clientY)};
 const touch='ontouchstart'in window;d.addEventListener('touchstart',T1,{passive:false});d.addEventListener('touchmove',T1,{passive:false});
 d.addEventListener('pointerdown',e=>{if(touch&&e.pointerType==='touch')return;on=true;mv(e.clientX,e.clientY)});addEventListener('pointermove',e=>on&&mv(e.clientX,e.clientY));addEventListener('pointerup',()=>on=false);
 box.onkeydown=e=>{const k={ArrowLeft:1,ArrowUp:1,ArrowRight:-1,ArrowDown:-1}[e.key];if(k&&G){e.preventDefault();setDeg(G.deg+k)}}}
// 힘 게이지: 눌러도 되고 위아래로 밀어도 됩니다
{const d=$('#pow');let on=false;const set=e=>{if(!G||G.phase!=='aim')return;const b=$$('#pow [data-p]').map(b=>[b,Math.abs(b.getBoundingClientRect().top+12-e.clientY)]).sort((a,b)=>a[1]-b[1])[0][0],v=+b.dataset.p;if(v!==G.pw){G.pw=v;sfx.tick(v/5);ui()}};d.onpointerdown=e=>{on=true;set(e)};addEventListener('pointermove',e=>on&&set(e));addEventListener('pointerup',()=>on=false);addEventListener('pointercancel',()=>on=false);d.onclick=e=>{const b=e.target.closest('[data-p]');if(b&&e.detail===0&&G.phase==='aim'){G.pw=+b.dataset.p;ui()}}}
$('#cards').onclick=e=>{const b=e.target.closest('button');if(b&&G.phase==='aim'){const i=+b.dataset.c;G.arm=G.arm===i?-1:i;G.msg='';sfx.tap();ui()}};
// 각도를 바르게 읽어야 발사할 수 있습니다: 확인 → 정답이면 발사
const TOL=[3,2,10];const unread=()=>{G.ok=G.sharp=false;G.tries=0;G.lastTry=undefined;G.msg=''};
function check(){const real=Math.round(measure(G.turn,G.sel,G.tg).deg),d=G.deg,e=Math.abs(d-real),q=G.p[G.turn],lv=sv.level;
 // 다이얼을 돌리지 않고 확인만 누르면 답으로 치지 않습니다
 if(e>TOL[lv]&&d===(G.lastTry??G.start)){G.msg=G.tries?'다시 읽고 다이얼을 돌려 봐요':'먼저 각도를 읽고 다이얼을 돌려요';sfx.back();ui();return}G.lastTry=d;
 G.tries=(G.tries||0)+1;if(G.tries===1){q.err.push(e);G.sharp=lv>0&&e<=(lv===2?5:1)}
 if(e<=TOL[lv]){G.ok=true;G.msg=lv===2?`어림 ${d}°, 실제 ${real}°! 그대로 쏘거나 각도를 바꿔요`:`맞아요, ${d}°! 그대로 쏘거나 각도를 바꿔요`;sfx.ok();emo(G.turn,'laugh',1.2);pop(G.sel.x,G.sel.y,G.tries===1?'한 번에 정답!':'정답!','#ffcf3f',34);W.puff(X(G.sel.x),.5,X(G.sel.y),16,['#ffcf3f','#fff'],{v:4});ui();camAim();return}
 const lo=Math.floor(real/10)*10;G.msg=lv<2&&Math.abs(180-d-real)<=3&&Math.abs(d-real)>10?`반대로 읽었어요. 초록 밑변의 0°부터 세어요`:G.tries===1?(d<real?'더 큰 각이에요. ':'더 작은 각이에요. ')+(lv===2?'직각과 견주어 봐요':'노란 호를 따라 눈금을 세어 봐요'):G.tries===2?(real%10?`${lo}°와 ${lo+10}° 사이예요`:`${real-5}°와 ${real+5}° 사이예요`):real%10&&lv<2?`${lo}°에서 작은 눈금 ${real-lo}칸 더! 답은 ${real}°`:`답은 ${real}°예요. 다이얼을 맞춰 봐요`;
 sfx.no();emo(G.turn,'worry',1,false);const h=$('#hint');if(!calm)h.animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-5px)'},{transform:'none'}],{duration:260});ui()}
$('#fire').onclick=()=>{if(G&&G.phase==='aim'&&G.sel&&G.tg)G.ok?fire():check()};
$('#view').onclick=()=>{if(G&&G.phase==='aim'){sfx.tap();G.top=!(G.top===null?!!(G.sel&&G.tg):G.top);camAim()}};
$('#pause').onclick=()=>{if(!G||!$('#modal').hidden)return;sfx.tap();const o=G.o;open(`${rib('잠시 멈춤')}<div class="sec"><h3>소리</h3>${volH()}</div><div class="sec"><h3>조준 난이도</h3>${lvBtns()}</div><button class="btn red" id="x">계속하기</button><div class="opts"><button class="btn yel" id="re">다시 하기</button><button class="btn vio" id="qt">나가기</button></div>`);bindVol();bindLv();$('#x').onclick=()=>{sfx.back();close()};$('#re').onclick=()=>startBattle(o);$('#qt').onclick=()=>{sfx.back();o.mode==='story'?toMap():toLobby()}};
// 악당 얼굴을 누르면 특성과 필살기 설명
$('#pl1').onclick=()=>{if(!G||!G.st||G.phase!=='aim')return;sfx.tap();open(`${hero(G.st,G.o.st)}${keyBox(G.st,G.o.st)}${info(G.st)}<button class="btn teal" id="x">닫기</button>`,'brief');$('#x').onclick=()=>{sfx.back();close()}};
let pd=null;const gl=W.canvas;
gl.onpointerdown=e=>{pd={x:e.clientX,y:e.clientY,mv:false,yaw:W.orbit.yaw,pitch:W.orbit.pitch};try{gl.setPointerCapture(e.pointerId)}catch(_){}};
gl.onpointermove=e=>{if(!pd)return;const dx=e.clientX-pd.x,dy=e.clientY-pd.y;if(!pd.mv&&Math.hypot(dx,dy)<9)return;pd.mv=true;if(G&&W.cam.p>1.3&&W.orbit.pitch===0){if(G.phase==='aim'&&G.sel&&G.tg&&(sv.level===0||G.ok)){const b=W.toBoard(e.clientX,e.clientY);if(b){const q={x:b.x*60+300,y:b.z*60+300};if(Math.hypot(q.x-G.sel.x,q.y-G.sel.y)>25){const m=measure(G.turn,G.sel,q),t=measure(G.turn,G.sel,G.tg);setDeg(m.f===t.f?m.deg:m.deg<90?179:1)}}}return}W.orbit.yaw=pd.yaw-dx*.006;W.orbit.pitch=clamp(pd.pitch+dy*.004,G?-.6:-.1,.5)};
gl.onpointerup=e=>{const d=pd;pd=null;if(d&&!d.mv&&G)tap(e.clientX,e.clientY)};gl.onpointercancel=()=>pd=null;
function tap(x,y){const b=W.toBoard(x,y),q=b?{x:b.x*60+300,y:b.z*60+300}:null;if(tapFn){if(q)tapFn(q);return}if(G.phase!=='aim')return;
 // 읽기 전에는 돌도 목표도 바꿀 수 없습니다
 if(!G.ok&&G.sel&&G.tg){pop(G.sel.x,G.sel.y,'먼저 이 각도를 읽어요','#ffcf3f',25);sfx.back();return}
 const near=(a,h=.45)=>a.map(s=>{const p=W.toScreen(X(s.x),h,X(s.y)),e=W.toScreen(X(s.x)+(s.r||26)/60,h,X(s.y));return[s,Math.hypot(p.x-x,p.y-y),Math.max(24,Math.hypot(e.x-p.x,e.y-p.y)*1.45)]}).filter(v=>v[1]<v[2]).sort((a,b)=>a[1]-b[1])[0]?.[0];
 const own=near(left(G.turn));if(own){if(own.ice){pop(own.x,own.y,'얼어 있어요','#aee9ff',26);sfx.no();return}G.sel=own;G.free=true;G.msg=`${G.deg}° ${type(G.deg)}으로 쏘기`;sfx.tap();mood(own,'laugh',.7);ui();camAim();return}
 if(!G.sel){sfx.back();return}const o=near(left(1-G.turn))||near(G.items);if(!o&&G.ok)return;if(!o&&(!q||q.x<-30||q.x>630||q.y<-30||q.y>630))return;G.tg=o?{x:o.x,y:o.y}:{x:clamp(q.x,0,600),y:clamp(q.y,0,600)};G.free=true;G.msg='화살표를 돌려 겨눠 봐요';sfx.tap();ui();camAim()}

/* ---------- 차례 ---------- */
async function startTurn(){const g=G,q=g.p[g.turn];g.phase='wait';g.sel=g.tg=null;g.top=null;g.arm=-1;g.deg=90;g.ok=g.sharp=false;g.tries=0;g.lastTry=undefined;g.msg='';g.fxs={};W.orbit.yaw=W.orbit.pitch=0;ui();play3d({speed:3});if(left(g.turn).every(s=>s.ice))left(g.turn).forEach(s=>s.ice=0);
 await banner(g.st?(g.turn?`${q.n} 차례`:'내 차례'):`${q.n} 차례`,q.ink?'각도기에 먹물이 묻었어요!':'',g.st?650:850,COL[q.look.c]);if(G!==g)return;emo(g.turn,q.ink?'ink':'aim',1.4);emo(1-g.turn,'worry',1.2,false);
 if(q.ai)return aiTurn(g);await assign(g);if(G!==g)return;g.phase='aim';ui();camAim()}
// 가장 가까운 상대를 미리 겨눠 각도기를 바로 보여 줍니다
// 읽을 각도는 게임이 정합니다: 예각·직각·둔각을 섞은 묶음에서 하나씩 꺼내고, 상대 돌이 있는 방향으로 냅니다
async function assign(g){const p=g.turn,q=g.p[p],C=[];for(const s of left(p).filter(s=>!s.ice))for(const o of left(1-p)){const m=measure(p,s,o),d=Math.round(m.deg);if(d>=5&&d<=175)C.push({s,o,d,f:m.f,t:type(d)})}
 const set=c=>{g.sel=c.s;g.tg={x:c.o.x,y:c.o.y};unread();g.free=false;g.start=g.deg=pick([15,30,45,60,120,135,150,165].filter(x=>Math.abs(x-c.d)>=25));q.last2=[c.d,...(q.last2||[])].slice(0,4)};q.bag=q.bag||[];if(!q.bag.length){do q.bag=shuffle(['예각','직각','둔각']);while(q.bag[0]===q.lastT)}
 // 되도록 앞쪽 상대, 최근에 나오지 않은 각, 딱 떨어지지 않는 각을 먼저 고릅니다
 const best=L=>shuffle(L).map(c=>[c,(c.f?6:0)+((q.last2||[]).some(x=>Math.abs(x-c.d)<4)?4:0)+(c.t!=='직각'&&Math.abs(c.d-90)<8?3:0)+(c.t!=='직각'&&c.d%10===0?1:0)]).sort((x,y)=>x[1]-y[1])[0]?.[0];
 for(const t of[...q.bag]){let c=best(C.filter(c=>c.t===t));
  if(!c&&t==='직각'){ // 거의 정면인 상대가 있으면 내 돌을 살짝 옆으로 옮겨 정확히 90°로 맞춥니다
   const n=C.filter(c=>{const x=c.o.x;return Math.abs(x-c.s.x)<=48&&x>36&&x<564&&Math.abs(c.o.y-c.s.y)>70&&g.s.every(k=>k===c.s||!k.on||Math.hypot(k.x-x,k.y-c.s.y)>k.r+c.s.r+4)}).sort((x,y)=>(x.f-y.f)||Math.abs(x.o.x-x.s.x)-Math.abs(y.o.x-y.s.x))[0];
   if(n){await hop(n.s,n.o.x,n.s.y,.5,.3);if(G!==g)return;const m=measure(p,n.s,n.o);c={...n,d:90,f:m.f,t}}}
  if(c){q.bag.splice(q.bag.indexOf(t),1);q.lastT=t;set(c);return}}
 // 돌이 거의 남지 않아 고를 수 없으면 가능한 것 가운데 하나
 const c=best(C);if(c){q.lastT=c.t;set(c);return}const s0=left(p).find(s=>!s.ice),o=left(1-p)[0];if(s0&&o)set({s:s0,o,d:Math.round(measure(p,s0,o).deg)})}
async function fire(){const g=G,p=g.turn,q=g.p[p],s=g.sel,m=measure(p,s,g.tg),real=Math.round(m.deg),err=Math.abs(real-g.deg);g.phase='move';g.got=[];g.touched=false;let v=V0[g.pw-1],k=q.cards[g.arm],msg='',good=false;
 const bonus=!q.ai&&g.sharp;if(hasEv('acute')&&g.deg<90||hasEv('obtuse')&&g.deg>90)v*=1.3;g.again=false;
 if(k){const d=CARDS[k];if(d.ok(g.deg,q)){q.cards.splice(g.arm,1);good=true;msg=d.n;if(k==='rocket')v*=1.5;if(k==='giant'){s.r=46;s.m=3}if(k==='bolt')g.fxs.bolt=1;if(k==='ice')g.fxs.ice=1;if(k==='wall')q.shieldNew=1;if(k==='again')g.again=true}else msg='카드 불발'}
 const why=k&&!good?(k==='again'?`${g.deg}° + ${q.last}° = ${g.deg+q.last}°, 180°를 넘지 않아요`:`${g.deg}°는 ${type(g.deg)}이에요`):good?CARDS[k].e:'';g.arm=-1;q.last=g.deg;const[x,y]=vec(p,m.f,g.deg);ui();
 play3d({w:10.4,h:9,pitch:.78,speed:5});if(msg){good?sfx.power():sfx.no();if(good)W.wave(X(s.x),X(s.y),2.4,'#ffcf3f',.7);await banner(msg,why,good?800:1200,good?'#0b8f86':'#7a6257')}else await wait(q.ai?250:330);if(G!==g)return;
 if(g.st&&g.o.st===4&&p===1)g.fxs.ice=1;if(!q.ai&&g.tries>2)v*=g.tries>3?.75:.87; // 여러 번 틀리면 힘이 약해짐
 if(bonus){v*=1.15;sfx.perfect();pop(s.x,s.y,'정조준!','#ffcf3f',40);W.puff(X(s.x),.5,X(s.y),20,['#ffcf3f','#fff'],{v:4})}
 hint(q.ai?`${q.n}: ${g.deg}° ${type(g.deg)}`:`${g.deg}° ${type(g.deg)}으로 발사!`);
 emo(p,'attack',1);mood(s,'attack',.7);sfx.shoot(g.pw);W.puff(X(s.x)-x*.4,.2,X(s.y)-y*.4,14,['#fff','#ffe9b8'],{v:3});left(1-p).forEach(o=>o.m=o.M*(g.p[1-p].shield?3.2:1));s.vx=x*v;s.vy=y*v;g.lead=s;g.sel=g.tg=null;
 await roll();if(G!==g)return;g.lead=null;if(!g.over)play3d({speed:3});await afterShot(g,!g.touched&&!g.got.length)}
async function afterShot(g,miss){const p=g.turn,q=g.p[p];g.s.forEach(s=>{s.r=s.R;s.m=s.M;s.grip=1});if(miss&&q.et<=0){q.e='sad';q.et=1}ui();await wait(550);if(G!==g)return;if(over(g))return;await bossBack(g);if(G!==g)return;
 for(const k of g.got){if(k==='box')await cardPick(g);if(k==='star')await quizThrow(g);if(k==='heart')await revive(g);if(G!==g||over(g))return;await bossBack(g);if(G!==g)return}
 if(q.shieldNew){q.shieldNew=0;q.shield=1}g.p[1-p].shield=0;g.shots++;if(g.ev&&--g.ev.left<=0)g.ev=null;
 if(g.again){g.again=false;g.shots--;await banner('한 번 더!','두 각의 합이 180°를 넘었어요',900,'#e0447f');if(G===g)startTurn();return}
 q.ink=Math.max(0,q.ink-1);g.s.forEach(s=>{if(s.p===p)s.ice=0});g.turn=1-p;if(g.shots%2===0&&g.items.length<4)drop();
 if(g.shots%4===0){await event(g);if(G!==g||over(g))return;await bossBack(g);if(G!==g)return}startTurn()}
async function bossBack(g){const b=g.s.find(s=>s.boss&&!s.on&&s.hp>0);if(!b)return;let x=300,y=85;for(let i=0;i<60&&g.s.some(s=>s.on&&Math.hypot(s.x-x,s.y-y)<s.r+b.r+4);i++){x=80+rnd(440);y=60+rnd(120)}
 Object.assign(b,{x,y,vx:0,vy:0,on:true,h:9,hv:0,drop:true,fly:null,ice:0});b.f.g.visible=true;emo(1,'attack',2);W.go({x:X(x),y:.8,z:X(y),yaw:.2,pitch:.3,w:5.4,h:4.4,speed:5});sfx.evil();await banner(`${g.st.n} 다시 등장!`,g.o.st===5?`체력 ${b.hp}, 화가 나서 더 정확해졌어요!`:`체력 ${b.hp} 남음`,1300,COL[b.look.c]);if(G===g){play3d();ui()}}
async function event(g){const st=g.st,l=EVENTS.filter(e=>e!==g.lastEv&&!(st&&st.ev&&e.t)),e=pick(l);g.lastEv=e;if(e.t)g.ev={...e,left:e.t};sfx.gong();ui();await banner(e.n,e.d,1900,'#8f52d8');if(G!==g)return;if(e.k==='rain')for(let i=0;i<3;i++){drop();await wait(160);if(G!==g)return}if(e.k==='quiz')await quizThrow(g)}
function over(g){const a=left(0).length,b=alive(1).length;if(a&&b)return false;if(g.over)return true;g.over=true;g.phase='over';const w=a?0:b?1:-1;ui();Sound.play(null);
 if(w>=0){emo(w,'win',999);emo(1-w,'sad',999);g.s.filter(s=>s.on).forEach(s=>mood(s,'win',99))}(g.st&&w!==0?sfx.lose:sfx.win)();if(!(g.st&&w!==0))for(let i=0;i<6;i++)setTimeout(()=>G===g&&W.puff((Math.random()-.5)*9,5,(Math.random()-.5)*6,30,['#ff4f6e','#ffcf3f','#36b3ff','#3fd08f'],{v:6,g:4,l:1.7}),i*260);
 play3d({pitch:.5,w:9,h:7,speed:2});W.orbit.yaw=0;(async()=>{await wait(2300);if(G!==g)return;g.st?w===0?await winStage(g):result(g,`<h2>${g.st.n}에게 졌어요</h2><p>${g.st.tip}</p>`,0):result(g,`<h2>${w<0?'비겼어요!':g.p[w].n+' 승리!'}</h2>`,-1,w)})();return true}
const avg=q=>q.err.length?q.err.reduce((a,b)=>a+b,0)/q.err.length:0;
async function winStage(g){const i=g.o.st,q=g.st,first=!sv.stars[i],lf=left(0).length,ok=[true,lf>=3,avg(g.p[0])<=5],n=ok.filter(Boolean).length,d=g.p[0],o=g.o;sv.stars[i]=Math.max(sv.stars[i],n);save();
 await story(q.outro,{arena:q.a,v:q.look,name:q.n,vis:true,piece:i,song:'story'});
 const obj=(q.n.charCodeAt(q.n.length-1)-44032)%28?'을':'를',got=sv.stars.filter(x=>x).length,me=sv.p[0];
 open(`${confetti()}<div class="top"><i class="ray"></i><img alt="" src="${snap(me,'win')}"><b class="wt" data-t="승리!">승리!</b></div>${rib(`${q.n}${obj} 이겼어요`)}<div class="stars">${ok.map(x=>STAR(x)).join('')}</div><div class="tls">${tile(d.q[0]+'/'+d.q[1],'맞힌 문제',1)}${tile(lf+'개','남은 내 돌',ok[1])}${tile(avg(d).toFixed(1)+'°','첫 답 차이',ok[2])}</div>${first?`<div class="rew"><h3>새로 얻은 보상</h3><div><div>${PIECE(got)}<small>30° 조각<br>지금까지 ${got*30}°</small></div><div><img alt="" src="${snap({...me,h:q.reward,k:0},'laugh')}"><span><small>${HAT[q.reward]}</small><button id="eq">바로 쓰기</button></span></div></div></div>`:''}<div class="opts go2"><button class="btn vio" id="re">다시</button><button class="btn red" id="nx">${i<5?'다음 대장':'지도로'}</button></div>`,'vict');
 if($('#eq'))$('#eq').onclick=()=>{me.h=q.reward;save();sfx.item();$('#eq').textContent='착용했어요';$('#eq').disabled=true};
 $$('.stars svg').forEach((s,k)=>setTimeout(()=>{s.classList.add('on');if(ok[k])sfx.star(k)},350+k*380));$('#re').onclick=()=>{sfx.tap();close();startBattle(o)};$('#nx').onclick=()=>{sfx.tap();close();i<5?playStage(i+1):toMap()}}
function result(g,h,n,w){const o=g.o,W2=!g.st,me=W2?g.p[Math.max(0,w)]:null;open(W2?`${confetti()}<div class="top"><i class="ray"></i><img alt="" src="${snap(me.look,w<0?'laugh':'win')}"><b class="wt" data-t="${w<0?'무승부':'승리!'}">${w<0?'무승부':'승리!'}</b></div>${rib(w<0?'막상막하였어요':me.n)}<div class="vsr"><span></span><small>첫 답 차이</small><small>맞힌 문제</small>${g.p.map((q,i)=>`<span class="${i===w?'w':''}"><img alt="" src="${snap(q.look,'idle')}">${q.n}</span><b>${avg(q).toFixed(1)}°</b><b>${q.q[0]}/${q.q[1]}</b>`).join('')}</div><div class="opts go2"><button class="btn vio" id="hm">로비</button><button class="btn red" id="re">한 판 더!</button></div>`:`<div class="top"><img alt="" src="${snap(g.st.look,'laugh',true)}"><b class="wt" data-t="아쉬워요">아쉬워요</b></div>${rib(`${g.st.n}에게 졌어요`)}${keyBox(g.st,o.st)}<div class="tls">${tile(g.s.filter(x=>x.p===1&&(x.on||x.hp>0)).length+'개','남은 상대 돌',0)}${tile(avg(g.p[0]).toFixed(1)+'°','첫 답 차이',avg(g.p[0])<=5)}${tile(g.p[0].q[0]+'/'+g.p[0].q[1],'맞힌 문제',g.p[0].q[0]>0)}</div><div class="opts go2"><button class="btn vio" id="hm">지도</button><button class="btn red" id="re">다시 도전!</button></div>`,W2?'vict':'vict lose');$('#hm').onclick=()=>{sfx.back();g.st?toMap():toLobby()};$('#re').onclick=()=>{sfx.tap();startBattle(o)}}

/* ---------- 카드, 문제, 던지기 ---------- */
const choose=h=>new Promise(r=>{open(h,'deck');$$('#box .pick button').forEach(b=>b.onclick=()=>{sfx.tap();close();r(b.dataset.v)})});
async function cardPick(g){const q=g.p[g.turn],o=shuffle(Object.keys(CARDS)).slice(0,3);let k;if(q.ai){k=o[0];await banner(CARDS[k].n,`${q.n} 카드 획득`,900,CARDS[k].k)}else k=await choose(`${rib('카드를 골라요')}<div class="pick">${o.map((k,i)=>`<button data-v="${k}" style="--k:${CARDS[k].k};--d:${i*.09}s">${icon(k)}<b>${CARDS[k].n}</b><em>${CARDS[k].c}</em><small>${CARDS[k].e}</small></button>`).join('')}</div>`);if(G!==g)return;q.cards.push(k);if(q.cards.length>3)q.cards.shift();ui()}
function raise(g,s){let x=300,y=s.p?70:530;for(let i=0;i<80;i++){x=60+rnd(480);if(g.s.every(q=>!q.on||Math.hypot(q.x-x,q.y-y)>q.r+s.R+5))break}Object.assign(s,{x,y,vx:0,vy:0,on:true,ice:0,h:8,hv:0,drop:true,fly:null});s.f.g.visible=true;mood(s,'win',1.6);sfx.item()}
async function revive(g){const p=g.turn,s=g.s.find(s=>s.p===p&&!s.on&&!s.boss);if(!s){await banner('부활 떡','쓰러진 돌이 없어 카드로 바뀌어요',1200,'#e0447f');if(G===g)await cardPick(g);return}raise(g,s);emo(p,'laugh');ui();await banner('돌 하나 부활!',g.p[p].n,1000,'#e0447f')}
async function quiz(g){const q=g.p[g.turn];q.q[1]++;if(q.ai){await banner('문제 도전!',q.n,900,'#f7a600');const ok=Math.random()<.45+g.o.st*.08;if(ok)q.q[0]++;return ok}
 const z=Quiz.next(g.st?Math.min(2,g.o.st):2);
 return new Promise(r=>{open(`${rib('각도 문제')}<div class="qb"><p class="qq ${z.q.length>19?'lq':''}">${z.q}</p>${z.f}</div><div class="opts ${z.o.some(o=>o.length>7)?'o1':z.o.length===3?'o3':''} ${z.ox?'ox':''}">${z.o.map((o,i)=>`<button class="btn ${['blue','yel','red','teal'][i]}" data-v="${o}">${o}</button>`).join('')}</div><p id="why" hidden></p><button class="btn red" id="nx" hidden>계속</button>`,'quiz');$$('#box .opts button').forEach(b=>b.onclick=()=>{const ok=b.dataset.v===z.a;if(ok){q.q[0]++;sfx.ok();emo(g.turn,'laugh')}else{sfx.no();emo(g.turn,'sad')}$$('#box .opts button').forEach(x=>{x.disabled=true;x.classList.remove('blue','yel','red','teal');if(x.dataset.v===z.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});$('#box').classList.add(ok?'good':'bad');$('#why').innerHTML=`<b>${ok?'정답!':'아쉬워요'}</b>${z.w}`;$('#why').hidden=$('#nx').hidden=false;$('#nx').focus();$('#nx').onclick=()=>{close();r(ok)}})})}
async function quizThrow(g){const p=g.turn,q=g.p[p],ok=await quiz(g);if(G!==g)return;if(!ok){if(q.ai)await banner('땡!',`${q.n}이(가) 틀렸어요`.replace('이(가)',(q.n.charCodeAt(q.n.length-1)-44032)%28?'이':'가'),800,'#7a6257');return}
 let k,at;const foe=left(1-p);if(!foe.length)return;if(q.ai){k=pick(Object.keys(THROW));const f=pick(foe);at={x:f.x,y:f.y-20}}else{k=await choose(`${rib('무엇을 던질까요?')}<div class="pick">${Object.keys(THROW).map((k,i)=>`<button data-v="${k}" style="--k:${{water:'#1f86e8',freeze:'#3bb4e0',ink:'#4a3d66'}[k]};--d:${i*.09}s">${THROW[k].i}<b>${THROW[k].n}</b><em>${{water:'밀어내기',freeze:'얼리기',ink:'가리기'}[k]}</em><small>${THROW[k].e}</small></button>`).join('')}</div>`);if(G!==g)return;if(k==='ink')at={x:300,y:p?480:120};else{g.phase='throw';ui();play3d();hint(k==='water'?'물풍선을 떨어뜨릴 곳을 눌러요':'얼릴 상대 돌을 눌러요');at=await new Promise(r=>tapFn=q=>{tapFn=null;r({x:clamp(q.x,0,600),y:clamp(q.y,0,600)})})}}
 if(G===g)await toss(g,p,k,at)}
async function toss(g,p,k,at){g.phase='move';emo(p,'attack',1);sfx.throw();const m=new T.Mesh(new T.SphereGeometry(.38,20,14),new T.MeshStandardMaterial({color:THROW[k].k,roughness:.1}));m.castShadow=true;W.scene.add(m);g.ball={m,t:0,x0:0,z0:p?-7:7,x1:X(at.x),z1:X(at.y)};await wait(720);if(G!==g)return;W.scene.remove(m);g.ball=null;g.got=g.got||[];g.touched=true;const x=X(at.x),z=X(at.y),foe=left(1-p);
 if(k==='water'){sfx.splash();W.puff(x,.3,z,46,['#2f9bf0','#bfe6ff','#fff'],{v:7,s:.16});blast(at.x,at.y,155,480,1-p,'#6fc6ff');emo(1-p,'hit');await roll()}
 if(k==='freeze'&&foe.length){const f=foe.sort((a,b)=>Math.hypot(a.x-at.x,a.y-at.y)-Math.hypot(b.x-at.x,b.y-at.y))[0];f.ice=1;sfx.ice();W.puff(X(f.x),.6,X(f.y),26,['#aee9ff','#fff'],{v:4});pop(f.x,f.y,'꽁꽁!','#aee9ff');emo(1-p,'frozen')}
 if(k==='ink'){g.p[1-p].ink=1;sfx.ink();W.puff(x,.5,z,50,['#15111c','#3a3150'],{v:7,s:.17});emo(1-p,'ink')}if(G!==g)return;ui();await wait(700)}

/* ---------- 악당 ---------- */
// 돌이 포물선으로 뛰어 자리를 옮김
const hop=(s,x,y,h=2.6,d=.6)=>new Promise(r=>{if(!s||!s.on){r();return}s.hop={x0:s.x,y0:s.y,x1:x,y1:y,h,d,t:0,r}});
const spot=(g,s,x0,x1,y0,y1)=>{for(let i=0;i<120;i++){const x=x0+Math.random()*(x1-x0),y=y0+Math.random()*(y1-y0);if(g.s.every(q=>q===s||!q.on||Math.hypot(q.x-x,q.y-y)>q.r+s.r+7))return[x,y]}return null};
const bossOf=g=>g.s.find(s=>s.boss),bossUp=g=>{const b=bossOf(g);return!!b&&b.on};
// 특성: 차례가 올 때마다 저절로 발동
async function trait(g){const i=g.o.st,b=bossOf(g),q=g.p[1],say=(t,c)=>pop(b.x,b.y,t,c,28);
 if(i===0&&g.items.length&&Math.random()<.55){const it=g.items.sort((m,n)=>m.y-n.y)[0];say('잽싼 손!','#ffcf3f');sfx.throw();const x=b.x,y=b.y;await hop(b,it.x,it.y,1.6,.4);if(G!==g)return;W.scene.remove(it.g);g.items=g.items.filter(o=>o!==it);sfx.item();W.puff(X(it.x),.6,X(it.y),14,['#ffd62e','#fff']);q.cards.push(pick(Object.keys(CARDS)));if(q.cards.length>3)q.cards.shift();await hop(b,x,y,1.6,.4);if(G!==g)return;await wait(250)}
 if(i===2){const p=spot(g,b,70,530,55,215);if(p){say('검은 날개!','#cbb8ff');sfx.throw();W.puff(X(b.x),.6,X(b.y),18,['#2a2440','#5a5570'],{v:4,g:3});await hop(b,...p,3,.75);if(G!==g)return}}
 if(i===3){const m=pick(g.s.filter(s=>s.p===1&&s.on&&!s.boss));if(m){say('바꿔치기!','#ffb27a');sfx.power();for(const s of[b,m])W.puff(X(s.x),.6,X(s.y),24,['#fff','#ff8a2e'],{v:4,g:2,s:.2});const[x,y]=[b.x,b.y];await Promise.all([hop(b,m.x,m.y,1.2,.35),hop(m,x,y,.6,.35)]);if(G!==g)return}}
 ui();await wait(200)}
async function castSkill(g){let k=g.st.skill,who=g.st;const all=['steal','jump','ink','clone','wind'];if(k==='all'){k=all[g.moon=((g.moon??-1)+1)%5];if(k==='steal'&&!g.p[0].cards.length)k=all[++g.moon]}if(k==='clone'&&(g.clones=(g.clones||0)+1)>3)k='ink';const S=SKILL[k],me=g.p[0],b=bossOf(g);
 W.go({x:X(b.x),y:1,z:X(b.y),yaw:-.25,pitch:.22,w:4.6,h:3.8,speed:6});mood(b,'attack',2.4);emo(1,'attack',2,false);sfx.evil();await cutin(g,S.ult[0],who===S?S.ult[1]:`${S.n}의 힘을 빌려요!`,COL[g.p[1].look.c]);if(G!==g)return;play3d();await wait(300);if(G!==g)return;
 if(k==='steal'){const f=left(0).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0],x=b.x,y=b.y,p=spot(g,b,f.x-90,f.x+90,f.y-110,f.y-55);if(p){await hop(b,clamp(p[0],50,550),clamp(p[1],50,550),2.4,.55);if(G!==g)return}
  if(me.cards.length){const c=me.cards.splice(rnd(me.cards.length),1)[0];g.p[1].cards.push(c);emo(0,'sad');pop(b.x,b.y,`${CARDS[c].n} 빼앗김!`,'#ffcf3f',28)}else{pop(b.x,b.y,'훔칠 카드가 없네?','#fff',26);emo(0,'laugh')}sfx.back();ui();await wait(700);if(G!==g)return;if(p)await hop(b,x,y,2.4,.55)}
 if(k==='jump'){const f=pick(left(0));let p=null;for(let i=0;i<8&&!p;i++)p=spot(g,b,clamp(f.x-80,60,500),clamp(f.x+80,100,540),clamp(f.y-140,200,430),clamp(f.y-50,240,470));if(!p)p=spot(g,b,80,520,230,400);if(p){sfx.boing();await hop(b,...p,7,1.05);if(G!==g)return;sfx.boom();W.shake(1.6);W.puff(X(b.x),.1,X(b.y),50,['#fff','#cfe9a0','#8fd3e8'],{v:8,s:.18});g.touched=true;g.got=[];blast(b.x,b.y,175,430,0,'#bdf07a');emo(0,'hit');await roll()}}
 if(k==='ink'){await toss(g,1,'ink',{x:300,y:480});if(G!==g)return;me.ink=2;ui()}
 if(k==='clone'){const d=g.s.find(s=>s.p===1&&!s.on&&!s.boss);if(d)raise(g,d);else{const n=mk(1,300,70,{...g.p[1].look,h:0,t:0,k:0},{r:27,R:27});n.f=makeFig(n.look);W.scene.add(n.f.g);g.s.push(n);raise(g,n)}for(const s of g.s)if(s.on&&s.p===1)W.puff(X(s.x),.6,X(s.y),10,['#fff','#ff8a2e'],{v:3,g:2});sfx.power();ui();await wait(900)}
 if(k==='wind'){const a=pick([30,60,90,120,150]),[x,y]=vec(1,false,a);await banner(`${a}° 방향 눈보라!`,`${type(a)}으로 바람이 불어요`,1100,'#3f95f5');if(G!==g)return;sfx.shoot(5);sfx.ice();for(let i=0;i<40;i++)setTimeout(()=>G===g&&W.puff((Math.random()-.5)*11-x*3,.4+Math.random()*2,(Math.random()-.5)*11-y*3,3,['#fff','#cfeaff'],{v:7,g:0,l:.8,s:.13}),i*22);g.touched=true;g.got=[];for(const s of left(0)){s.vx+=x*(hasEv('slip')?200:250);s.vy+=y*(hasEv('slip')?200:250);mood(s,'frozen',1.4)}emo(0,'frozen');await roll();if(G!==g)return;await wait(500)}}
async function aiTurn(g){const q=g.p[1];q.tn++;g.phase='ai';ui();hint(`${q.n}의 각도 재기`);if(!bossUp(g)){ // 대장이 쓰러지면 특성과 필살기는 사라지고 부하들은 겁을 먹음
  g.gauge=0;ui();if(!g.fled){g.fled=true;left(1).forEach(s=>mood(s,'worry',2.5));await banner('대장이 쓰러졌다!','남은 부하들이 겁을 먹었어요',1300,'#0b8f86');if(G!==g)return}}
 else if(g.gauge=(g.gauge??1)+1,ui(),g.gauge>=3){g.gauge=0;await castSkill(g);if(G!==g||over(g))return;g.phase='ai';ui()}else{await wait(250);if(G!==g)return;await trait(g)}if(G!==g)return;g.phase='ai';hint(`${q.n}의 각도 재기`);await wait(250);if(G!==g)return;
 let best=null;const E=env(),lv=g.o.st,on=g.s.filter(s=>s.on);const pure=on.map(({p,x,y,r,m,boss})=>({p,x,y,r,m,boss,vx:0,vy:0,on:true}));
 const cand=[];on.forEach((s,i)=>{if(s.p!==1||s.ice)return;for(const o of[...left(0),...g.items])for(const pw of [[2,3],[2,3,4],[2,3,4],[3,4],[3,4],[3,4,5]][lv])cand.push([s,i,o,pw])});
 for(const[s,i,o,pw]of shuffle(cand).slice(0,[4,6,9,13,18,26][lv])){const m=measure(1,s,o),a=clamp(Math.round(m.deg),1,179),S=pure.map(q=>({...q})),me=S[i],[x,y]=vec(1,m.f,a);me.vx=x*V0[pw-1];me.vy=y*V0[pw-1];let n=0,it=0;while(step(S,1/80,E)&&n++<300)if(o.k&&Math.hypot(me.x-o.x,me.y-o.y)<50)it=1;let v=Math.random()*(1.9-lv*.3)+it*.7,ko=0;S.forEach(q=>{if(q.p===0){if(q.on)v+=.25*(1-Math.min(q.x,q.y,600-q.x,600-q.y)/300);else v+=ko++?(lv<4?-1.2:.4):2}else if(!q.on)v-=q.boss?3:1.7});if(!best||v>best.v)best={v,s,o,a,pw}}
 if(!best){g.phase='move';g.got=[];return afterShot(g,true)}
 const no=g.st.noise*(!bossUp(g)?1.6:lv===5?[.55,.55,.78,1][bossOf(g).hp]||1:1)*[1.25,1,.85][sv.level];g.sel=best.s;g.tg={x:best.o.x,y:best.o.y};g.pw=best.pw;const gd=clamp(Math.round(best.a+(Math.random()+Math.random()-1)*no),1,179);mood(best.s,'aim',2.5);
 for(let i=1;i<=14;i++){g.deg=Math.round(90+(gd-90)*i/14);sfx.tick(g.deg/180);hint(`${q.n}: ${g.deg}° ${type(g.deg)}`);await wait(55);if(G!==g)return}
 g.arm=Math.random()<.3+lv*.1?q.cards.findIndex(k=>CARDS[k].ok(gd,q)):-1;await wait(650);if(G===g)fire()}

/* ---------- 매 화면 ---------- */
// 안전장치: 아무 변화 없이 10초가 지나면 다음 차례로 이어 갑니다
let wdKey='',wdT=0;function watchdog(dt){if(!G||G.over||G.phase==='aim'||G.phase==='throw'||!$('#modal').hidden||scr!=='hud'){wdT=0;return}
 let k=G.phase+G.turn+G.shots+(G.gauge||0)+$('#hint').textContent+$('#banner').className+$('#vs').hidden+$('#cut').hidden;for(const s of G.s)if(s.on)k+=(s.x|0)+','+(s.y|0)+(s.h>.01?s.h.toFixed(1):'');if(k!==wdKey){wdKey=k;wdT=0;return}
 wdT+=dt;if(wdT<10)return;wdT=0;const old=G,g={...old};G=g;/* 멈춘 흐름은 옛 G를 들고 있어 저절로 끝납니다 */settle=null;tapFn=null;acc=0;ts=1;big=null;$('#vs').hidden=$('#cut').hidden=true;$('#hud').style.visibility='';if(g.ball){W.scene.remove(g.ball.m);g.ball=null}
 g.s.forEach(s=>{s.hop=null;s.vx=s.vy=0;s.r=s.R;s.m=s.M;s.grip=1});g.lead=null;g.again=false;console.warn('자동 복구');(async()=>{if(over(g))return;await bossBack(g);if(G!==g)return;g.shots++;g.turn=1-g.turn;startTurn()})()}
let lt=0,T0=0;
function frame(ms){requestAnimationFrame(frame);tick(ms)}
// 기기가 느리면 해상도를 조금씩 낮춰 부드럽게 유지합니다
let slowN=0,seen=0;function adapt(d){if(++seen<40||d>.3)return;slowN=lerp(slowN,d>.03?1:0,.03);if(slowN>.7){const p=W.R.getPixelRatio();if(p>.9){W.R.setPixelRatio(Math.max(.85,p*.8));slowN=0;seen=0}}}
function tick(ms){adapt(ms/1000-lt);const t=ms/1000,dt=Math.min(.05,Math.max(0,t-lt));lt=t;const cy=W.cam.yw||0,cp=W.cam.p||0;
 for(const a of actors){if(a.drop){a.vy-=30*dt;a.y+=a.vy*dt;if(a.y<=0){a.y=0;if(a.vy<-5){W.shake(a.boss?.9:.15);sfx.drop(a.boss?1:.4);W.puff(a.x,.1,a.z,a.boss?26:8,['#fff','#ffe9b8'],{v:a.boss?6:3});a.vy*=-.28}else{a.vy=0;a.drop=false}}}const g=a.f.g;g.visible=a.vis;g.position.set(a.x,a.y,a.z);g.scale.setScalar(a.s*.9);g.rotation.y=a.ry+(a.hero?Math.sin(t*.5)*.18:0);a.f.anim(t,a.e||'idle',0)}
 if(poster){poster.rays.rotation.z=t*.05;poster.gold.rotation.y=Math.sin(t*.5)*.12;W.orbit.yaw=calm?0:Math.sin(t*.35)*.07;for(const a of actors)if(a.bob!==undefined)a.y=a.bob+Math.sin(t*.9+a.x)*.07;if(Math.random()<.25)W.puff((Math.random()-.5)*11,-.5,(Math.random()-.5)*5,1,['#ffd257','#ff9a3e','#fff2b0'],{v:1.2,g:-1.3,l:2.6,s:.07})}
 if(gold){gold.rotation.y=Math.sin(t*1.2)*.5;gold.position.y+=Math.sin(t*2)*.002;for(const m of gold.children){const v=m.userData.v;if(v){m.position.x+=v[0]*dt;m.position.y+=v[1]*dt;m.position.z+=v[2]*dt;m.rotation.z+=dt*4;v[1]-=6*dt}}}
 if(G){if(slowT>0){slowT-=dt;if(slowT<=0)ts=1}const gd=dt*ts,paused=!!$('#re')&&!$('#modal').hidden&&!G.over;
  if(settle&&!paused){acc+=gd;let mv=true;while(acc>1/240&&mv&&settle){acc-=1/240;mv=step(G.s,1/240,env(),CB);collect()}if(!mv){acc=0;const r=settle;settle=null;r()}}
  for(const s of G.s){const f=s.f,g=f.g;s.mt-=dt;if(s.hop&&!s.on){const o=s.hop;s.hop=null;o.r()}let e=s.mt>0?s.mood:s===G.sel?'aim':s.ice?'frozen':Math.min(s.x,s.y,600-s.x,600-s.y)<34?'worry':'idle';
   if(s.fly){const v=s.fly;v.y-=17*gd;s.x+=v.x*60*gd;s.y+=v.z*60*gd;s.h+=v.y*gd;v.r+=gd*6;if(s.h<-2.2){s.fly=null;g.visible=false;W.puff(X(s.x),-1.7,X(s.y),26,['#fff','#ffe9b8',COL[s.look.c]],{v:5,s:.17})}}
   else if(s.on&&s.hop){const o=s.hop;o.t=Math.min(1,o.t+dt/o.d);s.x=lerp(o.x0,o.x1,o.t);s.y=lerp(o.y0,o.y1,o.t);s.h=Math.sin(o.t*Math.PI)*o.h;s.vx=s.vy=0;if(o.t>=1){s.hop=null;s.h=0;sfx.drop(s.boss?1:.5);W.puff(X(s.x),.05,X(s.y),12,['#fff','#ffe9b8'],{v:3});o.r()}}
   else if(s.on){if(s.h>0||s.drop){s.hv-=32*dt;s.h+=s.hv*dt;if(s.h<=0){s.h=0;if(s.hv<-4){sfx.drop(s.boss?1:.5);if(s.boss)W.shake(.9);W.puff(X(s.x),.05,X(s.y),s.boss?20:6,['#fff','#ffe9b8'],{v:3});s.hv*=-.25}else{s.hv=0;s.drop=false}}}const v=Math.hypot(s.vx,s.vy);if(v>230&&Math.random()<.6)W.puff(X(s.x),.12,X(s.y),1,['#fff',COL[s.look.c]],{v:.5,s:.12,l:.45,g:0})}
   if(!s.on&&!s.fly)continue;s.sc=lerp(s.sc||s.r,s.r,.2);g.position.set(X(s.x),s.h,X(s.y));g.scale.setScalar(s.sc/60);// 평소에는 상대를 바라보고, 위에서 볼 때와 감정이 터질 때는 화면을 봅니다
   let to=cy;if(cp<1.35&&!(s.mt>0&&['laugh','win','hit','sad'].includes(s.mood))&&!G.over){let o=s===G.sel&&G.tg;if(!o){let m=1e9;for(const q of G.s)if(q.on&&q.p!==s.p){const d=(q.x-s.x)**2+(q.y-s.y)**2;if(d<m){m=d;o=q}}}if(o)to=Math.atan2(o.x-s.x,o.y-s.y)}
   s.yaw+=Math.atan2(Math.sin(to-s.yaw),Math.cos(to-s.yaw))*Math.min(1,dt*9);g.rotation.set(s.fly?s.fly.r:0,s.yaw,s.fly?s.fly.r*.6:0);f.ice.visible=!!s.ice;f.anim(t,e,s.fly?0:cp*Math.max(0,Math.cos(s.yaw-cy)))}
  for(const i of G.items){i.h=Math.max(0,i.h-dt*14);i.g.position.set(X(i.x),.55+i.h+Math.sin(t*3+i.b)*.08,X(i.y));i.g.rotation.y=i.k==='box'?t*1.2:cy+Math.sin(t*2+i.b)*.4;if(i.k==='star')i.g.children[0].rotation.x=-Math.max(0,cp-.3)}
  if(G.ball){const b=G.ball;b.t=Math.min(1,b.t+dt/.72);b.m.position.set(lerp(b.x0,b.x1,b.t),1+Math.sin(b.t*Math.PI)*4.2-b.t*.8,lerp(b.z0,b.z1,b.t));W.puff(b.m.position.x,b.m.position.y,b.m.position.z,1,'#'+b.m.material.color.getHexString(),{v:.4,l:.35,g:0})}
  if(G.lead&&settle&&!G.over){const s=G.lead;if(s.on&&ts===1&&slowT<=0)W.go({x:clamp(X(s.x)*.45,-2,2),y:0,z:clamp(X(s.y)*.45,-2,2),yaw:yawNow()+clamp(X(s.x)*-.03,-.15,.15),pitch:.72,w:wide()?9.4:9.2,h:8.2,speed:3.5})}
  watchdog(dt);drawAim(t);G.p.forEach((q,i)=>{q.et-=dt;const few=left(i).length<=1,e=q.et>0?q.e:q.ink?'ink':i===G.turn?'aim':few?'worry':'idle';W.face[i].fig&&W.face[i].fig.anim(t,e,0)})}
 W.step(G?dt*Math.max(.4,ts):dt,t);W.camStep(dt,t);W.render(big||(G&&scr==='hud'?[$('#pl0 .win'),$('#pl1 .win')]:null))}

/* ---------- 시작 ---------- */
$('#touch').onclick=()=>{Sound.wake();sfx.gong();flash();toLobby()};
document.addEventListener('pointerdown',()=>Sound.wake(),{passive:true});
(async()=>{const bar=$('.bar i'),pr=(v,s)=>{bar.style.width=v+'%';if(s)$('#loadT').textContent=s;return wait(20)};
 try{await Promise.race([Promise.all([document.fonts.load('40px Jua','각도0123456789°?'),document.fonts.load('16px "Noto Sans KR"','각도')]),wait(3000)])}catch(e){}
 await pr(30,'각도기를 닦는 중…');proTex();W.setArena(6);W.camStep(0,0);for(let i=0;i<12;i++){snap({a:i,c:[1,0,4,2,0,5,3,8,2,0,1,4][i],t:0,h:0},'idle');await pr(32+i*4,'열두 띠를 부르는 중…')}
 for(let i=0;i<6;i++){snap(STAGES[i].look,'idle',true);await pr(80+i*3,'대장들이 숨는 중…')}await pr(100);toTitle();requestAnimationFrame(frame)})();
window.__alk={get G(){return G},sv,QZ,measure,ui,camAim,startBattle,toMap,toLobby,toDress,story,playStage,brief,STAGES,tick,W,over,get scr(){return scr},test(k){const mk=(st)=>({turn:0,o:{st:0},st:st?STAGES[0]:null,s:[{p:1,on:true}],p:[{n:'1번 호랑이',look:sv.p[0],err:[2,4],q:[1,2],cards:[],e:''},{n:'2번 용',look:sv.p[1],err:[6],q:[2,2],cards:[],e:''}]});const g=mk(k!=='duel');if(k==='card')cardPick(g);if(k==='quiz')quiz(G||g);if(k==='lose')result(g,'',0);if(k==='duel')result(g,'',-1,0)},winNow(){G.s.forEach(s=>{if(s.p===1){s.on=false;s.hp=0}});over(G)}};
}
