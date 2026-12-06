'use strict';
const IC={
briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
cup:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"/>',
hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>',
home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 4v16M16 4v16"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
check:'<path d="M5 12l5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
flame:'<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
prev:'<path d="M9 5l7 7-7 7"/>',next:'<path d="M15 5l-7 7 7 7"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8"/>',
repeat:'<path d="M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3"/>'
};
const svg=n=>`<svg viewBox="0 0 24 24">${IC[n]||''}</svg>`;
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $=s=>document.querySelector(s);
const APP=$('#app');
/* ---------- state ---------- */
let ST=JSON.parse(localStorage.getItem('iba')||'null')||{done:{},mem:{},days:[],set:{rep:2,ara:true,slow:false,mode:'w'}};
const save=()=>localStorage.setItem('iba',JSON.stringify(ST));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function markDay(){const t=today();if(!ST.days.includes(t)){ST.days.push(t);save()}}
function streak(){let n=0;const d=new Date();const f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
 if(!ST.days.includes(f(d)))d.setDate(d.getDate()-1);
 while(ST.days.includes(f(d))){n++;d.setDate(d.getDate()-1)}return n}
/* ---------- helpers ---------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cat=id=>CATS.find(c=>c.id===id);
function nodesOf(c){const n=[];c.groups.forEach((g,gi)=>{n.push({id:'g'+gi,type:'group',gi,title:g.title,cards:g.cards});
 if(gi%3===2){const gis=[gi-2,gi-1,gi];n.push({id:'r'+((gi-2)/3),type:'review',gis,title:'مراجعة المجموعات '+AR(gi-1)+' لـ '+AR(gi+1),cards:gis.flatMap(i=>c.groups[i].cards)})}});return n}
const key=(c,n)=>c.id+'/'+n.id;
const passed=(c,n)=>ST.done[key(c,n)]!==undefined;
function unlocked(c,ns,i){return i===0||passed(c,ns[i-1])}
/* ---------- audio ---------- */
const AU=new Audio();AU.preload='auto';let audTok=0;
let PACK=null,PIDX=null,PACK2=null,PIDX2=null;const BLOBS={};
const packReady=Promise.all([fetch('audio.json').then(r=>r.json()),Promise.all(['a0.dat','a1.dat','a2.dat','a3.dat','a4.dat'].map(n=>fetch(n).then(r=>r.blob()))).then(ps=>new Blob(ps))]).then(([i,b])=>{PIDX=i;PACK=b}).catch(()=>{});
let PACK3=null,PIDX3=null;const pack3Ready=fetch('audio3.json').then(r=>r.json()).then(j=>Promise.all(Array.from({length:j.parts},(_,i)=>fetch('c'+i+'.dat').then(r=>r.blob()))).then(ps=>{PIDX3=j.idx;PACK3=new Blob(ps)})).catch(()=>{});
const pack2Ready=fetch('audio2.json').then(r=>r.json()).then(i=>fetch('b0.dat').then(r=>r.blob()).then(b=>{PIDX2=i;PACK2=b})).catch(()=>{});
const LZ={};function loadPack(n){if(LZ[n])return LZ[n].p;const p=fetch(n+'.json').then(r=>r.json()).then(j=>Promise.all(Array.from({length:j.parts},(_,i)=>fetch(n+'_'+i+'.dat').then(r=>r.blob()))).then(ps=>{LZ[n].idx=j.idx;LZ[n].blob=new Blob(ps)}));LZ[n]={p};return p}
const d14Ready=fetch('d14.json').then(r=>r.json()).then(j=>fetch('d14_0.dat').then(r=>r.blob()).then(b=>{LZ.d14={idx:j.idx,blob:b,p:Promise.resolve()}})).catch(()=>{});
function clipURL(name){if(!BLOBS[name]){let e=PIDX&&PIDX[name],P=PACK;if(!e&&PIDX2&&PIDX2[name]){e=PIDX2[name];P=PACK2}if(!e&&PIDX3&&PIDX3[name]){e=PIDX3[name];P=PACK3}if(!e)for(const n in LZ){const z=LZ[n];if(z.idx&&z.idx[name]){e=z.idx[name];P=z.blob;break}}if(!e||!P)return null;BLOBS[name]=URL.createObjectURL(P.slice(e[0],e[0]+e[1],'audio/mpeg'))}return BLOBS[name]}
function stopAudio(){audTok++;BK++;BKON=false;AU.pause()}
let BK=0,BKON=false;
function playA(name,rate){if(!playA._c){BK++;BKON=false}if(S&&S.seq){S.auto=false;S.seq=null}const my=++audTok;return new Promise(async res=>{
 if(!PACK)await packReady;if(!PACK3)await pack3Ready;await d14Ready;if(my!==audTok||!PACK){res();return}
 const u=clipURL(name);if(!u){res();return}
 AU.onended=()=>{if(my===audTok)res()};AU.onerror=()=>{res()};
 AU.muted=false;AU.src=u;AU.playbackRate=rate||1;
 const p=AU.play();if(p&&p.catch)p.catch(()=>res());
 const chk=setInterval(()=>{if(my!==audTok){clearInterval(chk);res()}},200);AU.addEventListener('ended',()=>clearInterval(chk),{once:true})})}
const rate=()=>ST.set.slow?0.75:1;
/* ---------- chrome ---------- */
const dayW=n=>n===1?'١ يوم':n===2?'يومين':AR(n)+(n>=11?' يوم':' أيام');
function brand(){return `<div class="brand"><img src="icon-192.png" alt=""><span>إيطاليا بالعربي</span><span class="chip sp">${svg('flame')} ${dayW(streak())}</span></div>`}
function nav(on){const t=[['home','الرئيسية','#/'],['user','تدرّب','#/practice'],['quiz','كويز','#/quick'],['book','القواعد','#/grammar'],['flame','تقدمي','#/progress']];
 $('#nav').innerHTML=t.map(([i,l,h])=>`<a href="${h}" class="${on===h?'on':''}">${svg(i)}${l}</a>`).join('')}
const back=(h,l)=>`<a class="back" href="${h}">${svg('prev')}${l||'رجوع'}</a>`;
/* ---------- home ---------- */
function catProg(c){const ns=nodesOf(c);return[ns.filter(n=>passed(c,n)).length,ns.length]}
function viewHome(){stopAudio();nav('#/');
 const words=CATS.flatMap(c=>c.groups.flatMap(g=>g.cards.filter(k=>k.t==='w')));const d=new Date();const w=words[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%words.length];
 APP.innerHTML=brand()+`<div class="head"><div class="h1">أهلاً يا بيتر</div><div class="sub">اختار القسم اللي عايز تذاكره · كلمات وجمل</div></div>
 <div class="today"><div class="t"><div class="l">كلمة النهارده</div><div class="it">${w.it}</div><div class="ar">${w.ar}</div></div><button class="round" onclick="A.say('${w.ai}')" aria-label="استمع">${svg('spk')}</button></div>
 ${srsDue().length?`<a class="today" href="#/srs" style="text-decoration:none;color:inherit"><div class="t"><div class="l">مراجعة النهارده</div><div class="it" style="font-family:inherit;direction:rtl;font-size:17px">${AR(srsDue().length)} كلمة مستنياك</div></div><span class="round">${svg('repeat')}</span></a>`:''}${planCard(true)}<div class="sec">تدرّب على الكلام <span class="new">جديد</span></div><div class="row3"><a href="#/practice" style="background:#c8443a">${svg('user')}<span>محادثات يومية</span></a><a href="#/practice" style="background:#2f6fb3">${svg('spk')}<span>تمارين سماع</span></a><a href="#/grammar" style="background:#7b55b5">${svg('book')}<span>قواعد أكتر</span></a></div><div class="sec">الأقسام</div>
 <div class="grid">${CATS.map(c=>{const[p,t]=catProg(c);const cards=c.groups.length*10;return `<a class="cat" href="#/cat/${c.id}" style="background:${c.color};text-decoration:none"><span class="ic">${svg(c.icon)}</span><span><b>${c.name}</b><small>${AR(c.groups.length)} ${c.groups.length>2?'مجموعات':'مجموعة'} · ${AR(cards)} كارت</small><div class="bar"><i style="width:${p/t*100}%"></i></div></span></a>`}).join('')}</div>`}
/* ---------- category ---------- */
function viewCat(id){stopAudio();nav('#/');const c=cat(id);const ns=nodesOf(c);let cur=ns.findIndex((n,i)=>unlocked(c,ns,i)&&!passed(c,n));
 APP.innerHTML=brand()+back('#/','الأقسام')+`<div class="head"><div class="h1">${c.name}</div><div class="sub">كل مجموعة ١٠ كروت · انجح في الكويز عشان تفتح اللي بعدها</div></div>`+ns.map((n,i)=>{
  const open=unlocked(c,ns,i),done=passed(c,n);const sc=ST.done[key(c,n)];const isR=n.type==='review';
  const label=isR?'مراجعة وكويز شامل':'مجموعة '+AR(n.gi+1);
  const sub=done?`اتحفظت · أعلى نتيجة ${AR(sc)} من ${AR(isR?15:10)}`:open?(isR?'٣٠ كارت مراجعة وبعدها كويز شامل':n.title):'مقفولة · هتتفتح لما تنجح في اللي قبلها';
  const col=done?'#1f8a4c':open?'#d9822b':'#b9b6aa';
  return `<button class="node ${i===cur?'cur':''} ${open?'':'lock'}" ${open?`onclick="location.hash='#/study/${c.id}/${n.id}'"`:''}><span class="num" style="background:${col}">${done?svg('check'):open?(isR?svg('trophy'):AR(n.gi+1)):svg('lock')}</span><span class="txt"><b>${label}</b><span class="s">${sub}</span></span></button>`}).join('')}
/* ---------- study ---------- */
let S=null;
function viewStudy(cid,nid){stopAudio();nav('#/');const c=cat(cid);const n=nodesOf(c).find(x=>x.id===nid);
 S={c,n,cards:n.cards,i:0,flip:false,auto:false,tok:0,panel:false};markDay();renderStudy(true);autoSnd()}
function cardHTML(){const k=S.cards[S.i];const long=k.it.length>16;
 const mem=ST.mem[S.c.id+'|'+k.it];
 if(!S.flip)return `<div class="card" onclick="A.flip()"><span class="tag">${k.t==='w'?'كلمة':'جملة'}</span><div class="big ic" style="--c:${S.c.color}">${svg(S.c.icon)}</div><div class="big it ${long?'long':''}">${k.it}</div><button class="spk pb" id="pbtn" onclick="event.stopPropagation();A.pbtn()"></button><div class="hint">دوس على الكارت عشان تشوف المعنى</div></div>`;
 return `<div class="card back" onclick="A.flip()"><span class="tag">${k.t==='w'?'كلمة':'جملة'}</span><div class="it" style="font-size:19px;opacity:.85">${k.it}</div><div class="ar">${k.ar}</div>${k.t==='w'&&k.ex?`<div class="ex"><div class="it">${k.ex}</div><div class="a">${k.exar}</div></div>`:''}<button class="spk pb" id="pbtn" onclick="event.stopPropagation();A.pbtn()"></button></div>
 <div class="row" style="margin-top:10px"><button class="btn o" style="color:${mem?'#fff':'inherit'};background:${mem?'#1f8a4c':'#fff'}" onclick="A.mem()">${mem?'اتحفظت ✓':'حافظها'}</button>${k.t==='w'&&k.ei?`<button class="btn o" onclick="A.sayEx()">${svg('spk')} الجملة</button>`:''}</div>`}
function renderStudy(full){const n=S.n,total=S.cards.length;
 if(full){APP.innerHTML=brand()+back(S.fq?'#/freq/'+S.fq.li:'#/cat/'+S.c.id,S.c.name)+`<div class="head"><div class="h1">${S.n.type==='review'?'مراجعة':'مجموعة '+AR(S.n.gi+1)}</div><div class="sub" id="cnt"></div></div><div class="prog"><i id="pb"></i></div><div id="cw"></div><div class="row" style="margin-top:12px"><button class="btn o" style="flex:1;font-size:14px;white-space:nowrap;padding:14px 4px" onclick="A.go(-1)">${svg('prev')} السابق</button><button class="btn g" style="flex:1.3;font-size:14px;white-space:nowrap" id="autob" onclick="A.auto()"></button><button class="btn o" style="flex:1;font-size:14px;white-space:nowrap;padding:14px 4px" id="nxb" onclick="A.go(1)">التالي ${svg('next')}</button></div><div id="pnl"></div><div class="note" id="rn"></div>${S.fq?'':`<div style="margin:14px 24px"><button class="btn g" style="background:#d9822b" onclick="location.hash='#/quiz/${S.c.id}/${S.n.id}'">ابدأ الكويز ${svg('next')}</button></div>`}`}
 SWIPE=d=>A.go(d);{const nb=$('#nxb');if(nb)nb.innerHTML=(S.i>=total-1?'خلّص':'التالي')+' '+svg('next')}
 $('#cnt').textContent='كارت '+AR(S.i+1)+' من '+AR(total);$('#pb').style.width=((S.i+1)/total*100)+'%';$('#cw').innerHTML=cardHTML();updatePbtn();
 $('#autob').innerHTML=S.auto?svg('pause')+' إيقاف':svg('play')+' تشغيل تلقائي';
 $('#rn').innerHTML=svg('repeat')+' تكرار: '+AR(ST.set.rep)+' مرات · '+(ST.set.mode==='ws'?'كلمة + جملة':'كلمة بس')+' · '+(ST.set.slow?'سرعة بطيئة':'سرعة عادي')+' · <a href="javascript:A.panel()" style="color:#1f8a4c;font-weight:700">إعدادات</a>';
 $('#pnl').innerHTML=S.panel?`<div class="panel"><div class="lbl">كام مرة النطق الإيطالي يتكرر</div><div class="seg">${[1,2,3,5].map(x=>`<button class="${ST.set.rep===x?'on':''}" onclick="A.set('rep',${x})">${AR(x)}</button>`).join('')}</div><div class="lbl">نمط التشغيل التلقائي</div><div class="seg"><button class="${ST.set.mode!=='ws'?'on':''}" onclick="A.set('mode','w')">كلمة بس</button><button class="${ST.set.mode==='ws'?'on':''}" onclick="A.set('mode','ws')">كلمة + جملة</button></div><div class="lbl">سرعة النطق</div><div class="seg"><button class="${!ST.set.slow?'on':''}" onclick="A.set('slow',false)">عادي</button><button class="${ST.set.slow?'on':''}" onclick="A.set('slow',true)">بطيء</button></div><div class="lbl">نطق المعنى بالعربي في التشغيل التلقائي</div><div class="seg"><button class="${ST.set.ara?'on':''}" onclick="A.set('ara',true)">شغّل</button><button class="${!ST.set.ara?'on':''}" onclick="A.set('ara',false)">اقفل</button></div></div>`:''}
function pc(n,r){playA._c=1;const p=playA(n,r);playA._c=0;return p}
async function playBack(k){const id=++BK;BKON=true;updatePbtn();const ok=()=>id===BK;
 await pc(k.aa,1);
 if(ok()&&k.t==='w'&&k.ei){await sleep(500);if(ok()){await pc(k.ei,rate());if(ok()&&k.ea){await sleep(500);if(ok())await pc(k.ea,1)}}}
 if(ok()){BKON=false;updatePbtn()}}
function updatePbtn(){const b=document.getElementById('pbtn');if(!b)return;const pl=!!(S&&S.auto)||BKON||(!AU.paused&&!AU.ended);b.classList.toggle('stop',pl);b.innerHTML=pl?svg('pause')+'<span>وقّف</span>':svg('repeat')+'<span>إعادة تشغيل</span>'}
['playing','pause','ended','emptied','error'].forEach(ev=>AU.addEventListener(ev,()=>setTimeout(updatePbtn,0)));
function autoSnd(){if(!S||S.auto)return;const k=S.cards[S.i];if(!k)return;if(S.flip)playBack(k);else playA(k.ai,rate())}
let UNL=false;function unlockAudio(){if(UNL)return;UNL=true;if(AU.src&&!AU.paused)return;try{AU.muted=true;AU.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';const p=AU.play();const done=()=>{AU.muted=false};if(p&&p.then)p.then(()=>{if(AU.src.indexOf('data:audio/wav')===0)AU.pause();done()}).catch(done);else done()}catch(e){}}
['touchend','click'].forEach(ev=>document.addEventListener(ev,unlockAudio,{once:true,passive:true,capture:true}));

/* ---------- continuous playback (one audio element, works with screen off) ---------- */
const SILB=Uint8Array.from(atob('//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NkxHwAAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'),c=>c.charCodeAt(0));
const BPS=6000,FR=144;
function silence(frames){return SILB.slice(0,frames*FR)}
function clipBlob(name){let e=PIDX&&PIDX[name],P=PACK;if(!e&&PIDX2&&PIDX2[name]){e=PIDX2[name];P=PACK2}if(!e&&PIDX3&&PIDX3[name]){e=PIDX3[name];P=PACK3}if(!e)for(const n in LZ){const z=LZ[n];if(z.idx&&z.idx[name]){e=z.idx[name];P=z.blob;break}}if(!e||!P)return null;return P.slice(e[0],e[0]+e[1])}
async function buildSeq(){await packReady;await pack2Ready.catch(()=>{});
 const idx=[];for(let i=S.i;i<S.cards.length;i++)idx.push(i);for(let p=0;p<2;p++)for(let i=0;i<S.cards.length;i++)idx.push(i);
 const parts=[],segs=[];let t=0;
 const add=(name)=>{const b=clipBlob(name);if(!b)return false;parts.push(b);t+=b.size/BPS;return true};
 const gap=(f)=>{parts.push(silence(f));t+=f*FR/BPS};
 for(const i of idx){const k=S.cards[i];const sg={i,start:t,flip:0,end:0};
  for(let r=0;r<ST.set.rep;r++){if(!add(k.ai))throw new Error('clip');gap(25)}
  sg.flip=t;
  if(ST.set.ara){if(!add(k.aa))throw new Error('clip');gap(25)}
  if(ST.set.mode==='ws'&&k.ei){if(!add(k.ei))throw new Error('clip');gap(25);if(ST.set.ara&&k.ea){if(!add(k.ea))throw new Error('clip');gap(25)}}
  gap(58);sg.end=t;segs.push(sg)}
 return {blob:new Blob(parts,{type:'audio/mpeg'}),segs}}
async function startSeq(tok){let q;try{q=await buildSeq()}catch(e){if(S&&S.auto&&tok===S.tok)autoLoop(tok);return}
 if(!(S&&S.auto&&tok===S.tok))return;
 if(S.seqUrl)URL.revokeObjectURL(S.seqUrl);S.seqUrl=URL.createObjectURL(q.blob);S.seq=q;++audTok;
 AU.onended=null;AU.onerror=null;AU.muted=false;AU.src=S.seqUrl;AU.playbackRate=ST.set.slow?0.75:1;AU.defaultPlaybackRate=AU.playbackRate;
 let p=AU.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError'&&S&&S.seq===q){AU.muted=false;AU.play().catch(()=>{S.auto=false;S.seq=null;renderStudy()})}else{S.auto=false;S.seq=null;renderStudy()}});mediaMeta()}
function seqSync(){if(!S||!S.auto||!S.seq)return;const ct=AU.currentTime,sg=S.seq.segs;let n=0;for(let j=0;j<sg.length;j++){if(sg[j].start<=ct)n=j;else break}
 const g=sg[n],fl=ct>=g.flip;if(S.i!==g.i||S.flip!==fl){const ch=S.i!==g.i;S.i=g.i;S.flip=fl;renderStudy();if(ch)mediaMeta()}}
function seqSeek(d){if(!S||!S.seq)return;const ct=AU.currentTime,sg=S.seq.segs;let n=0;for(let j=0;j<sg.length;j++){if(sg[j].start<=ct)n=j;else break}
 if(d<0&&ct-sg[n].start>3)d=0;n=Math.max(0,Math.min(sg.length-1,n+d));AU.currentTime=sg[n].start;seqSync()}
function mediaMeta(){if(!('mediaSession' in navigator)||!S||!S.cards)return;const k=S.cards[S.i];if(!k)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:k.it+' · '+k.ar,artist:'إيطاليا بالعربي',album:(S.c&&S.c.name)||'',artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-192.png',sizes:'192x192',type:'image/png'}]})}catch(e){}}
AU.addEventListener('timeupdate',seqSync);
AU.addEventListener('ended',()=>{if(S&&S.seq&&S.auto){S.auto=false;S.seq=null;S.flip=false;renderStudy()}});
AU.addEventListener('play',()=>{if('mediaSession' in navigator)navigator.mediaSession.playbackState='playing'});
AU.addEventListener('pause',()=>{if('mediaSession' in navigator)navigator.mediaSession.playbackState='paused'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)seqSync()});
if('mediaSession' in navigator){const h=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};
 h('play',()=>{AU.play()});h('pause',()=>{AU.pause()});h('nexttrack',()=>seqSeek(1));h('previoustrack',()=>seqSeek(-1));
 h('seekforward',()=>seqSeek(1));h('seekbackward',()=>seqSeek(-1))}
async function autoLoop(tok){while(S&&S.auto&&tok===S.tok){const k=S.cards[S.i];S.flip=false;renderStudy();
  for(let r=0;r<ST.set.rep&&S.auto&&tok===S.tok;r++){await playA(k.ai,rate());await sleep(600)}
  const ws=ST.set.mode==='ws'&&k.ei;
  if(!(S.auto&&tok===S.tok))return;S.flip=true;renderStudy();
  if(ST.set.ara){await playA(k.aa,1)}
  if(ws&&S.auto&&tok===S.tok){await sleep(600);if(!(S.auto&&tok===S.tok))return;await playA(k.ei,rate());
   if(ST.set.ara&&k.ea&&S.auto&&tok===S.tok){await sleep(600);await playA(k.ea,1)}}
  await sleep(1400);
  if(!(S.auto&&tok===S.tok))return;
  if(S.i<S.cards.length-1){S.i++}else{S.auto=false;S.flip=false;renderStudy();return}}}
/* ---------- quiz ---------- */
let Q=null;
function makeQ(cards,n,c){const pool=c?c.groups.flatMap(g=>g.cards):cards;
 const base=shuffle(cards);const sel=[];while(sel.length<n)sel.push(...shuffle(base).slice(0,n-sel.length));
 const types=['m','p','m','p','r'];
 return sel.map((k,i)=>{const t=types[i%5];const same=pool.filter(x=>x.t===k.t&&x.it!==k.it);const others=shuffle(same.length>=2?same:pool.filter(x=>x.it!==k.it));
  const field=t==='r'?'it':(t==='p'?'it':'ar');const seen=new Set([k[field]]);const d=[];for(const o of others){if(!seen.has(o[field])){seen.add(o[field]);d.push(o);if(d.length===2)break}}
  const opts=shuffle([k,...d]).map(o=>o[field]);return{k,t,opts,ans:k[field]}})}
function viewQuiz(cid,nid){stopAudio();nav('#/');const c=cat(cid);const n=nodesOf(c).find(x=>x.id===nid);const isR=n.type==='review';
 Q={c,n,qs:makeQ(n.cards,isR?15:10,c),i:0,score:0,pass:isR?12:8,ans:false,mode:'node'};markDay();renderQ()}
function viewQuick(){stopAudio();nav('#/quick');
 const cards=CATS.flatMap(c=>nodesOf(c).filter(n=>n.type==='group'&&(passed(c,n)||(ST.visited||{})[key(c,n)])).flatMap(n=>n.cards));
 if(cards.length<5){APP.innerHTML=brand()+`<div class="head"><div class="h1">كويز سريع</div><div class="sub">كويز عشوائي على الكروت اللي ذاكرتها</div></div><div class="gbox"><p>لسه مذاكرتش كروت كفاية. افتح أي قسم وابدأ أول مجموعة، وبعدها الكويز السريع هيشتغل هنا.</p></div><div style="margin:14px 24px"><a class="btn g" href="#/" style="text-decoration:none">روح للأقسام</a></div>`;return}
 Q={c:null,n:null,qs:makeQ(cards,10,null),i:0,score:0,pass:0,ans:false,mode:'quick'};renderQ()}
function renderQ(){const q=Q.qs[Q.i];const tot=Q.qs.length;
 if(Q.i>=tot)return renderRes();
 const head=brand()+(Q.mode==='node'?back('#/study/'+Q.c.id+'/'+Q.n.id,'رجوع للكروت'):back('#/','خروج'))+`<div class="head"><div class="h1">كويز${Q.mode==='node'?' · '+Q.c.name:' سريع'}</div><div class="sub">سؤال ${AR(Q.i+1)} من ${AR(tot)}</div></div><div class="prog"><i style="width:${Q.i/tot*100}%"></i></div>`;
 let qb='';
 if(q.t==='m')qb=`<div class="p">إيه معنى الكلمة دي؟</div><div class="w it">${q.k.it}</div><button class="round" style="margin:0 auto" onclick="A.say('${q.k.ai}')">${svg('spk')}</button>`;
 if(q.t==='p')qb=`<div class="p">اسمع وقول إيه اللي سمعته</div><button class="spk" style="margin:12px auto" onclick="A.say('${q.k.ai}')">${svg('spk')}</button>`;
 if(q.t==='r')qb=`<div class="p">إزاي تقول بالإيطالي؟</div><div class="w">${q.k.ar}</div>`;
 const it=q.t!=='m';
 APP.innerHTML=head+`<div class="q">${qb}</div>`+q.opts.map((o,i)=>`<button class="opt ${it?'it':''}" id="o${i}" onclick="A.pick(${i})">${o}</button>`).join('')+`<div id="fb"></div>`;
 if(q.t==='p'&&!Q.ans)setTimeout(()=>playA(q.k.ai,1),300)}
function renderRes(){const ok=Q.mode==='quick'||Q.score>=Q.pass;const tot=Q.qs.length;const perfect=Q.score===tot;
 if(Q.mode==='node'){const k=key(Q.c,Q.n);if(ok&&(ST.done[k]===undefined||Q.score>ST.done[k])){ST.done[k]=Q.score}if(perfect)ST.perfect=(ST.perfect||0)+1;if(ok)Q.n.cards.forEach(k=>srsAdd(Q.c.id+'|'+k.it));save()}
 const ns=Q.mode==='node'?nodesOf(Q.c):[];const nxt=ns[ns.findIndex(n=>n.id===Q.n.id)+1];
 APP.innerHTML=brand()+`<div class="res"><div class="c" style="background:${ok?'#1f8a4c':'#c8443a'}">${svg(ok?'trophy':'x')}</div><div class="big">${AR(Q.score)} من ${AR(tot)}</div><div class="h1" style="margin-top:8px">${Q.mode==='quick'?'برافو! خلّصت الكويز':ok?'برافو! نجحت':'قريب! محتاج '+AR(Q.pass)+' على الأقل'}</div><div class="sub" style="margin:8px 0 18px">${Q.mode==='node'?(ok?(nxt?'المجموعة اللي بعدها اتفتحت':'خلّصت القسم ده كله'):'راجع الكروت وجرب تاني'):'كمّل كل يوم عشان السلسلة متتقطعش'}</div>
 ${Q.mode==='node'?(ok?(nxt?`<button class="btn g" onclick="location.hash='#/cat/${Q.c.id}'">كمّل للمجموعة اللي بعدها</button>`:`<button class="btn g" onclick="location.hash='#/'">رجوع للأقسام</button>`):`<button class="btn g" onclick="location.hash='#/study/${Q.c.id}/${Q.n.id}'">راجع الكروت</button><div style="height:10px"></div><button class="btn o" onclick="location.hash='#/quiz/${Q.c.id}/${Q.n.id}';location.reload()">جرب الكويز تاني</button>`):`<button class="btn g" onclick="location.hash='#/quick';A.rq()">كويز تاني</button>`}</div>`}
/* ---------- grammar ---------- */
function viewGrammar(){stopAudio();nav('#/grammar');
 APP.innerHTML=brand()+`<div class="head"><div class="h1">القواعد</div><div class="sub">شرح قصير بالمصري، مثال، وكويز صغير</div></div>`+GRAM.map((g,i)=>`<button class="node" onclick="location.hash='#/gram/${i}'"><span class="num" style="background:#2f6fb3">${AR(i+1)}</span><span class="txt"><b class="it" style="direction:rtl">${g.title}</b><span class="s">${AR(g.ex.length)} أمثلة · كويز من ${AR(g.q.length)} أسئلة${ST.done['gram/'+i]!==undefined?' · خلّصته':''}</span></span></button>`).join('')}
let G=null;
function viewGram(i){stopAudio();nav('#/grammar');const g=GRAM[i];G={i,qi:0,score:0,ans:false,opts:g.q.map(q=>shuffle([q[1],...q[2]]))};markDay();renderGram()}
function renderGram(){const g=GRAM[G.i];
 APP.innerHTML=brand()+back('#/grammar','القواعد')+`<div class="head"><div class="h1">${g.title}</div></div><div class="gbox"><p>${g.text}</p><div class="gt">${g.table.map((t,j)=>`<div><span class="it">${t[0]}</span><span>${t[1]}</span></div>`).join('')}</div></div>
 <div class="gbox"><b>أمثلة</b>${g.ex.map((e,j)=>`<div class="exr"><div class="t"><div class="it">${e[0]}</div><div class="a">${e[1]}</div></div><button class="round sm" onclick="A.say('${g.exA[j]}')">${svg('spk')}</button></div>`).join('')}</div>
 <div class="gbox" id="gq"></div>`;renderGQ()}
function renderGQ(){const g=GRAM[G.i];const el=$('#gq');
 if(G.qi>=g.q.length){const ok=G.score===g.q.length;if(ok){ST.done['gram/'+G.i]=G.score;save()}
  el.innerHTML=`<b>النتيجة: ${AR(G.score)} من ${AR(g.q.length)}</b><p style="margin-top:6px">${ok?'ممتاز! خلّصت الدرس.':'قريب! اقرا الشرح وجرب تاني.'}</p><button class="btn g" style="margin-top:10px" onclick="A.regram()">${ok?'كرر الكويز':'جرب تاني'}</button>${G.i<GRAM.length-1?`<button class="btn o" style="margin-top:8px" onclick="location.hash='#/gram/${G.i+1}'">الدرس اللي بعده</button>`:''}`;return}
 const q=g.q[G.qi];el.innerHTML=`<b>كويز صغير: سؤال ${AR(G.qi+1)} من ${AR(g.q.length)}</b><div class="it" style="font-size:22px;font-weight:700;margin:12px 0;text-align:center">${q[0]}</div>`+G.opts[G.qi].map((o,i)=>`<button class="opt it" style="margin:8px 0;width:100%" id="go${i}" onclick="A.gpick(${i})">${o}</button>`).join('')+'<div id="gfb"></div>'}
/* ---------- progress ---------- */
function viewProgress(){stopAudio();nav('#/progress');
 const sk=streak();const mem=Object.keys(ST.mem).length;const groups=CATS.reduce((a,c)=>a+nodesOf(c).filter(n=>n.type==='group'&&passed(c,n)).length,0);
 const catsDone=CATS.filter(c=>{const ns=nodesOf(c);return ns.every(n=>passed(c,n))}).length;
 const dn=['أ','ا','ث','أ','خ','ج','س'];const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const f=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');days.push([['ح','ن','ث','ر','خ','ج','س'][d.getDay()],ST.days.includes(f)])}
 const B=[['star','أول نجاح',groups>=1],['book','١٠ مجموعات',groups>=10],['flame','٣ أيام ورا بعض',sk>=3],['flame','٧ أيام ورا بعض',sk>=7],['check','٢٠ كلمة محفوظة',mem>=20],['trophy','كويز كامل ١٠/١٠',(ST.perfect||0)>=1],['cup','سيد الأكل',(()=>{const c=cat('food');return nodesOf(c).every(n=>passed(c,n))})()],['briefcase','سيد الشغل',(()=>{const c=cat('work');return nodesOf(c).every(n=>passed(c,n))})()],['hash','عمّ الأرقام',(()=>{const c=cat('numbers');return nodesOf(c).every(n=>passed(c,n))})()]];
 APP.innerHTML=brand()+`<div class="head"><div class="h1">تقدمي</div><div class="sub">السلسلة اليومية والإنجازات</div></div>${planCard()}
 <div class="streak">${svg('flame')}<div class="n">${AR(sk)} ${sk===1?'يوم':'أيام'} ورا بعض</div><div style="font-size:13px;opacity:.92">${ST.days.includes(today())?'برافو! كده خلّصت نشاط النهارده':'ذاكر النهارده عشان تحافظ على السلسلة'}</div><div class="days">${days.map(d=>`<i class="${d[1]?'on':''}">${d[0]}</i>`).join('')}</div></div>
 <div class="stats"><div>${svg('book')}<b>${AR(mem)}</b><small>كلمة محفوظة</small></div><div>${svg('check')}<b>${AR(groups)}</b><small>مجموعات خلصت</small></div><div>${svg('grid')}<b>${AR(catsDone)}</b><small>أقسام خلصت</small></div></div>
 <div class="gbox"><b>إنجازاتك</b><div class="badges">${B.map(b=>`<div class="badge ${b[2]?'on':''}"><div class="b">${svg(b[0])}</div>${b[1]}</div>`).join('')}</div></div>
 <div class="note">تقدمك متسجّل على موبايلك.</div>`}
/* ---------- actions ---------- */
const A={
 say(n){playA(n,1)},
 sayCard(){playA(S.cards[S.i].ai,rate())},sayAr(){playBack(S.cards[S.i])},sayEx(){playA(S.cards[S.i].ei,rate())},
 flip(){S.flip=!S.flip;renderStudy();autoSnd()},
 pbtn(){const pl=S.auto||BKON||(!AU.paused&&!AU.ended);if(pl){S.auto=false;S.tok++;stopAudio();renderStudy();return}if(S.flip)A.sayAr();else A.sayCard()},
 go(d){if(d>0&&S.i>=S.cards.length-1){S.auto=false;S.tok++;stopAudio();if(S.fq){A.fqfin();return}location.hash='#/cat/'+S.c.id;return}S.auto=false;S.tok++;stopAudio();S.i=Math.max(0,Math.min(S.cards.length-1,S.i+d));S.flip=false;renderStudy();autoSnd()},
 auto(){if(S.auto){S.auto=false;S.seq=null;S.tok++;stopAudio();renderStudy();return}S.auto=true;const t=++S.tok;renderStudy();startSeq(t)},
 mem(){const k=S.c.id+'|'+S.cards[S.i].it;if(ST.mem[k])delete ST.mem[k];else ST.mem[k]=1;save();renderStudy()},
 panel(){S.panel=!S.panel;renderStudy()},
 set(k,v){ST.set[k]=v;save();renderStudy()},
 pick(i){if(Q.ans)return;Q.ans=true;const q=Q.qs[Q.i];const ok=q.opts[i]===q.ans;if(ok)Q.score++;
  q.opts.forEach((o,j)=>{const b=$('#o'+j);b.disabled=true;if(o===q.ans)b.classList.add('ok');else if(j===i)b.classList.add('no')});
  if(q.t!=='m')playA(q.k.ai,1);
  $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'صح! ':'غلط. '}<span class="it" style="font-weight:800">${q.k.it}</span> = ${q.k.ar}</div><div style="margin:10px 24px"><button class="btn g" onclick="A.nextQ()">${Q.i===Q.qs.length-1?'شوف النتيجة':'السؤال اللي بعده'}</button></div>`},
 nextQ(){Q.i++;Q.ans=false;renderQ()},
 rq(){location.reload()},
 gpick(i){const q=GRAM[G.i].q[G.qi];if(G.ans)return;G.ans=true;const ok=G.opts[G.qi][i]===q[1];if(ok)G.score++;
  G.opts[G.qi].forEach((o,j)=>{const b=$('#go'+j);b.disabled=true;if(o===q[1])b.classList.add('ok');else if(j===i)b.classList.add('no')});
  $('#gfb').innerHTML=`<div class="fb ${ok?'ok':'no'}" style="margin:8px 0">${ok?'صح!':'غلط. الصح: '+q[1]}</div><button class="btn g" onclick="A.gnext()">${G.qi===GRAM[G.i].q.length-1?'النتيجة':'التالي'}</button>`},
 gnext(){G.qi++;G.ans=false;renderGQ()},
 regram(){viewGram(G.i)}
};
window.A=A;

/* ---------- practice: dialogues + listening ---------- */
ST.dlg=ST.dlg||{};ST.lst=ST.lst||{};
function viewPractice(){stopAudio();nav('#/practice');D=null;L=null;
 const due=srsDue().length;
 const tile=(href,ic,col,t,sub,badge)=>`<a class="tile" href="${href}" style="background:${col}">${badge?`<span class="dueb">${AR(badge)}</span>`:''}<span class="tic">${svg(ic)}</span><span><b>${t}</b><small>${sub}</small></span></a>`;
 APP.innerHTML=brand()+`<div class="head"><div class="h1">تدرّب</div><div class="sub">اختار القسم اللي عايزه</div></div><div class="tiles">`+
 tile('#/read','book','#2f6fb3','اسمع واقرا',AR(LST.length)+' نصوص مع تلوين الجملة')+
 tile('#/dlgs','cup','#c8443a','محادثات يومية',AR(DLG.length)+' محادثات')+
 tile('#/srs','repeat','#1f8a4c','مراجعة النهارده',due?AR(due)+' كلمات مستنياك':'مفيش كلمات دلوقتي',due)+
 tile('#/freq','star','#d9822b','الأكتر استخدامًا',AR(FREQN)+' كلمة · ٤ مستويات')+
 tile('#/pron','spk','#a8456b','نطق: قول وقارن','سجّل صوتك وقارن')+
 tile('#/sit','file','#2a8a8a','مواقف من حياتك',AR(SIT.length)+' مواقف')+`</div>`}
function viewDlgs(){stopAudio();nav('#/practice');
 const row=(href,ic,col,t,s,done)=>`<a class="li" href="${href}"><span class="ic" style="background:${col}">${svg(ic)}</span><span class="txt"><b>${t}</b><span class="s">${s}</span></span>${done!==undefined?`<span class="pill ok">${svg('check')} ${AR(done)}</span>`:'<span class="pill">ابدأ</span>'}</a>`;
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">محادثات يومية</div><div class="sub">اختار محادثة واتدرّب على الردود</div></div>`+DLG.map((d,i)=>row('#/dlg/'+i,d.icon,d.color,d.title,AR(d.steps.length)+' ردود · '+AR(d.voc.length)+' كلمات',ST.dlg[d.id])).join('')}
let D=null;
async function viewDlg(i){stopAudio();nav('#/practice');const d=DLG[i];if(!d)return viewPractice();markDay();
 try{await loadPack('dv')}catch(e){}if(location.hash!=='#/dlg/'+i)return;
 D={i,d,step:0,hist:[],score:0,miss:0,wrong:[],done:false,ch:null,tok:0};dlgStep()}
function dlgStep(){const st=D.d.steps[D.step];D.ch=shuffle(st.ch.map((c,j)=>j));D.wrong=[];D.got=false;renderDlg();const t=++D.tok;playA(st.ai,rate())}
function renderDlg(){const d=D.d,st=d.steps[D.step];
 const hist=D.hist.map(h=>`<div class="bub l"><small class="who">هي · صوت ست</small><button class="play" onclick="A.dsay('${h.n}')">${svg('spk')}</button><span class="it">${h.s.it}</span><div class="tr">${h.s.ar}</div></div><div class="bub r"><small class="who">أنت · صوت راجل</small><span class="it">${h.c.it}</span><div class="tr">${h.c.ar}</div></div>`).join('');
 if(D.done){const tot=d.steps.length,good=D.score;ST.dlg[d.id]=Math.max(ST.dlg[d.id]||0,good);save();
  APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">${d.title}</div><div class="sub">خلّصت الحوار</div></div>`+hist+`<div class="res" style="padding:14px 24px"><div class="big">${AR(good)} من ${AR(tot)}</div><div class="sub">رديت صح من أول مرة ${AR(good)} مرة من ${AR(tot)}</div></div>
  <div style="margin:4px 24px 8px"><a class="btn g" href="#/dlgfull/${D.i}" style="text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px">${svg('play')} اسمع الحوار كامل واقراه</a></div>
  <div class="sec">كلمات الحوار</div>`+d.voc.map((v,j)=>`<div class="vc"><div class="w"><b class="it">${v.it}</b><span>${v.ar}</span><button class="play" onclick="A.dvoc(${j})">${svg('spk')}</button></div><div class="it ex">${v.ex}</div><div class="exa">${v.exar}</div><button class="mini ${ST.mem['dlg|'+v.it]?'on':''}" onclick="A.dmem(${j})">${ST.mem['dlg|'+v.it]?'اتحفظت ✓':'حافظها'}</button></div>`).join('')+`<div style="margin:12px 24px"><button class="btn g" onclick="viewDlg(${D.i})">إعادة الحوار</button></div><div style="margin:8px 24px"><button class="btn o" onclick="location.hash='#/practice'">رجوع</button></div>`;return}
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">${d.title}</div><div class="sub">رد ${AR(D.step+1)} من ${AR(d.steps.length)}</div></div><div class="prog"><i style="width:${D.step/d.steps.length*100}%"></i></div><div style="height:8px"></div>`+hist+
 (D.got?'':`<div class="bub l"><small class="who">هي · صوت ست</small><button class="play" onclick="A.dsay('${D.step}')">${svg('spk')}</button><span class="it">${st.it}</span><div class="tr">${st.ar}</div></div>`)+
 (D.got?'':'<div class="sub" style="text-align:center;margin:10px 0 2px">اختار ردك</div>')+
 (D.got?[]:D.ch).map((j,k)=>{const c=st.ch[j];const ok=j===0;const w=D.wrong.includes(j);const show=D.got&&ok;
  return `<button class="opt it ch ${show?'ok':''} ${w?'no':''}" ${D.got?'disabled':''} onclick="A.dpick(${j})">${c.it}<small>${c.ar}</small>${w?`<em>${c.why}</em>`:''}</button>`}).join('')+
 (D.got?`<div style="margin:12px 24px"><button class="btn g" onclick="A.dnext()">${D.step===d.steps.length-1?'خلّص':'التالي'}</button></div>`:'')}
let L=null;
function viewRead(){stopAudio();nav('#/practice');
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">اسمع واقرا</div><div class="sub">اسمع النص وهو مكتوب قدامك، والجملة اللي بتتقال بتتلوّن. بعدها أسئلة فهم.</div></div>`+LST.map((l,i)=>`<a class="li" href="#/lst/${i}"><span class="ic" style="background:${l.color}">${svg('book')}</span><span class="txt"><b>${l.title}</b><span class="s">${AR(l.s.length)} جمل · ${AR(l.q.length)} أسئلة</span></span>${ST.lst[l.id]!==undefined?`<span class="pill ok">${svg('check')} ${AR(ST.lst[l.id])}</span>`:'<span class="pill">ابدأ</span>'}</a>`).join('')}
async function viewDlgFull(i){stopAudio();nav('#/practice');const d=DLG[i];if(!d)return viewDlgs();markDay();
 try{await loadPack('dv')}catch(e){}if(location.hash!=='#/dlgfull/'+i)return;
 const s=[];d.steps.forEach(st=>{s.push({it:st.it,ar:st.ar,ai:st.ai,who:'them'});const c=st.ch.find(x=>!x.why)||st.ch[0];s.push({it:c.it,ar:c.ar,ai:c.ai,who:'me'})});
 L={i:-1,l:{title:d.title,s,q:[],dlg:true,di:i},cur:-1,play:false,tok:0,tr:false,slow:false,ph:'listen',q:0,score:0,ans:false,opts:[]};renderLst()}
async function viewLst(i){stopAudio();nav('#/practice');const l=LST[i];if(!l)return viewPractice();markDay();
 if(l.pk){APP.innerHTML=brand()+back('#/read','اسمع واقرا')+`<div class="head"><div class="h1">${l.title}</div><div class="sub">جاري تحميل الصوت...</div></div>`;try{await loadPack(l.pk)}catch(e){}if(location.hash!=='#/lst/'+i)return}
 L={i,l,cur:-1,play:false,tok:0,tr:false,slow:false,ph:'listen',q:0,score:0,ans:false,opts:l.q.map(q=>shuffle([q.ok.it,...q.no.map(x=>x.it)]))};renderLst()}
function renderLst(){const l=L.l;
 if(L.ph==='res'){const tot=l.q.length;ST.lst[l.id]=Math.max(ST.lst[l.id]||0,L.score);save();
  APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="res"><div class="c" style="background:${L.score>=2?'#1f8a4c':'#c8443a'}">${svg(L.score>=2?'trophy':'x')}</div><div class="big">${AR(L.score)} من ${AR(tot)}</div><div class="h1" style="margin-top:8px">${L.score===tot?'ممتاز! فهمت كل حاجة':L.score>=2?'كويس! اسمع تاني وجرب':'اسمع النص تاني وجرب'}</div></div><div style="margin:8px 24px"><button class="btn g" onclick="viewLst(${L.i})">اسمع تاني</button></div><div style="margin:8px 24px"><button class="btn o" onclick="location.hash='#/practice'">رجوع</button></div>`;return}
 if(L.ph==='quiz'){const q=l.q[L.q];const opts=L.opts[L.q];const ans=q.ok.it;
  APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">${l.title}</div><div class="sub">سؤال ${AR(L.q+1)} من ${AR(l.q.length)}</div></div><div class="prog"><i style="width:${L.q/l.q.length*100}%"></i></div>
  <div class="q"><div class="p">اسمع تاني لو محتاج</div><div class="w it" style="font-size:22px">${q.it}</div><div class="p">${q.ar}</div><button class="round" style="margin:10px auto 0" onclick="A.lsay(${L.q})">${svg('spk')}</button></div>`+
  opts.map((o,j)=>{const ar=[q.ok,...q.no].find(x=>x.it===o).ar;const st=L.ans?(o===ans?'ok':(L.pick===j?'no':'')):'';return `<button class="opt it ch ${st}" ${L.ans?'disabled':''} onclick="A.lpick(${j})">${o}<small>${ar}</small></button>`}).join('')+
  (L.ans?`<div class="fb ${L.pickOk?'ok':'no'}">${L.pickOk?'صح!':'غلط. الصح: '}<span class="it" style="font-weight:800">${L.pickOk?'':ans}</span></div><div style="margin:8px 24px"><button class="btn g" onclick="A.lnext()">${L.q===l.q.length-1?'النتيجة':'التالي'}</button></div>`:'');return}
 APP.innerHTML=brand()+(l.dlg?back('#/dlg/'+l.di,'رجوع'):back('#/practice','تدرّب'))+`<div class="head"><div class="h1">${l.title}</div><div class="sub">${l.dlg?'الحوار كامل: اسمعه واقراه وانت بتتابع':'اسمع واقرا النص وانت بتتابع'}</div></div>
  <div class="gbox"><div class="row" style="padding:0;align-items:center"><button class="round" style="width:56px;height:56px" onclick="A.lplay()">${svg(L.play?'pause':'play')}</button><button class="chip ${L.slow?'on':''}" onclick="A.lslow()">${L.slow?'سرعة بطيئة':'سرعة عادي'}</button><button class="chip ${L.tr?'on':''}" onclick="A.ltr()">${L.tr?'الترجمة ظاهرة':'الترجمة'}</button></div></div>
  <div class="gbox lt">${l.s.map((s,j)=>`<div class="ls ${L.cur===j?'cur':''}" onclick="A.lsent(${j})" ${s.who==='me'?'style="margin-right:26px;background:#e4f3ea;border-color:#1f8a4c"':s.who?'style="margin-left:26px;background:#fff"':''}>${s.who?`<small style="color:${s.who==='me'?'#1f8a4c':'#a8456b'};font-weight:700">${s.who==='me'?'أنت · صوت راجل':'هي · صوت ست'}</small>`:''}<div class="it">${s.it}</div>${L.tr?`<div class="a">${s.ar}</div>`:''}</div>`).join('')}</div>
  ${l.dlg?'':'<div style="margin:10px 24px"><button class="btn g" onclick="A.lq()">ابدأ الأسئلة</button></div>'}<div class="note">دوس على أي جملة تسمعها لوحدها</div>`}
async function lstPlay(from){const my=++L.tok;L.play=true;renderLst();const l=L.l;
 for(let j=from;j<l.s.length;j++){if(!L||L.tok!==my)return;L.cur=j;renderLst();await playA(l.s[j].ai,L.slow?0.75:1);if(!L||L.tok!==my)return;await sleep(500)}
 if(L&&L.tok===my){L.play=false;L.cur=-1;renderLst()}}
Object.assign(A,{
 dsay(n){const st=D.d.steps[+n];playA(st.ai,rate())},
 dpick(j){if(D.got)return;const st=D.d.steps[D.step];const c=st.ch[j];playA(c.ai,rate());
  if(j===0){D.got=true;if(!D.wrong.length)D.score++;D.hist.push({n:String(D.step),s:st,c});renderDlg()}else{if(!D.wrong.includes(j))D.wrong.push(j);renderDlg()}},
 dnext(){D.hist.pop&&0;if(D.step>=D.d.steps.length-1){D.done=true;stopAudio();renderDlg()}else{D.step++;dlgStep()}},
 dvoc(j){const v=D.d.voc[j];(async()=>{const id=++BK;const ok=()=>id===BK;await pc(v.ai,rate());if(ok()){await sleep(400);await pc(v.aa,1)}if(ok()){await sleep(400);await pc(v.ei,rate())}if(ok()){await sleep(400);await pc(v.ea,1)}})()},
 dmem(j){const v=D.d.voc[j];const k='dlg|'+v.it;if(ST.mem[k])delete ST.mem[k];else{ST.mem[k]=1;srsAdd(k)}save();renderDlg()},
 lplay(){if(L.play){L.tok++;L.play=false;stopAudio();renderLst()}else lstPlay(L.cur>=0?L.cur:0)},
 lslow(){L.slow=!L.slow;renderLst()},ltr(){L.tr=!L.tr;renderLst()},
 lsent(j){L.tok++;L.cur=j;L.play=false;renderLst();playA(L.l.s[j].ai,L.slow?0.75:1)},
 lq(){L.tok++;L.play=false;stopAudio();L.ph='quiz';L.q=0;L.ans=false;renderLst();A.lsay(0)},
 lsay(i){playA(L.l.q[i].ai,1)},
 lpick(j){if(L.ans)return;const q=L.l.q[L.q];L.ans=true;L.pick=j;L.pickOk=L.opts[L.q][j]===q.ok.it;if(L.pickOk)L.score++;renderLst()},
 lnext(){L.q++;L.ans=false;if(L.q>=L.l.q.length)L.ph='res';renderLst();if(L.ph==='quiz')A.lsay(L.q)}
});

/* ---------- spaced repetition ---------- */
ST.srs=ST.srs||{};ST.fq=ST.fq||{};
const FREQN=FREQ.reduce((a,l)=>a+l.words.length,0);
const DAY=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5)};
const INT=[1,3,7,14,30,60];
const ivl=n=>({1:'بكرة',3:'بعد ٣ أيام',7:'بعد أسبوع',14:'بعد أسبوعين',30:'بعد شهر',60:'بعد شهرين'}[n]);
let _SI=null;
function srsIndex(){if(_SI)return _SI;const m={};
 CATS.forEach(c=>c.groups.forEach(g=>g.cards.forEach(k=>{m[c.id+'|'+k.it]={it:k.it,ar:k.ar,ai:k.ai,aa:k.aa,pk:null}})));
 FREQ.forEach(l=>l.words.forEach(w=>{m['f|'+w.it]={it:w.it,ar:w.ar,ai:w.ai,aa:w.aa,pk:l.id}}));
 DLG.forEach(d=>d.voc.forEach(v=>{m['dlg|'+v.it]={it:v.it,ar:v.ar,ai:v.ai,aa:v.aa,pk:null}}));
 SIT.forEach(s=>s.ph.forEach(p=>{m['sit|'+p.it]={it:p.it,ar:p.ar,ai:p.ai,aa:p.aa,pk:'sit'}}));
 return _SI=m}
function srsAdd(key){if(!ST.srs[key]&&srsIndex()[key])ST.srs[key]={b:0,d:DAY()}}
function srsDue(){const t=DAY(),m=srsIndex();return Object.keys(ST.srs).filter(k=>ST.srs[k].d<=t&&m[k])}
if(!ST.srsInit){ST.srsInit=1;CATS.forEach(c=>nodesOf(c).forEach(n=>{if(passed(c,n))n.cards.forEach(k=>srsAdd(c.id+'|'+k.it))}));Object.keys(ST.mem).forEach(k=>{if(k.startsWith('dlg|'))srsAdd(k)});save()}
let R=null;
async function viewSrs(){stopAudio();nav('#/practice');markDay();R=null;
 const keys=shuffle(srsDue()).slice(0,15);const m=srsIndex();
 if(!keys.length){APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">مراجعة النهارده</div><div class="sub">${Object.keys(ST.srs).length?'خلصت مراجعة النهارده. ارجع بكرة!':'لسه مفيش كلمات للمراجعة. ذاكر مجموعة أو مستوى من الكلمات الأكتر استخدام وهتلاقيها هنا.'}</div></div><div style="margin:12px 24px"><a class="btn g" href="#/freq" style="text-decoration:none">الكلمات الأكتر استخدام</a></div>`;return}
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">مراجعة النهارده</div><div class="sub">جاري تحميل الصوت...</div></div>`;
 const pk=[...new Set(keys.map(k=>m[k].pk).filter(Boolean))];
 try{await Promise.all(pk.map(loadPack))}catch(e){}
 if(location.hash!=='#/srs')return;
 R={keys,i:0,show:false,good:0};renderSrs();playA(m[keys[0]].ai,rate())}
function renderSrs(){const m=srsIndex();const tot=R.keys.length;
 if(R.i>=tot){APP.innerHTML=brand()+`<div class="res"><div class="c" style="background:#1f8a4c">${svg('trophy')}</div><div class="big">${AR(tot)} كلمة</div><div class="h1" style="margin-top:8px">خلّصت مراجعة النهارده</div><div class="sub">الكلمات اللي غلطت فيها هترجع بكرة.</div></div><div style="margin:8px 24px"><button class="btn g" onclick="location.hash='#/practice'">رجوع</button></div>`;return}
 const key=R.keys[R.i],k=m[key],b=ST.srs[key].b;
 const nb={h:0,o:Math.max(1,Math.min(5,b+1)),e:Math.max(2,Math.min(5,b+2))};
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">مراجعة النهارده</div><div class="sub">كارت ${AR(R.i+1)} من ${AR(tot)}</div></div><div class="prog"><i style="width:${R.i/tot*100}%"></i></div>
 <div class="q" style="margin-top:14px"><div class="p">إيه معنى الكلمة دي؟</div><div class="w it" style="font-size:${k.it.length>22?22:34}px">${k.it}</div><button class="round" style="margin:6px auto 0" onclick="A.ssay(0)">${svg('spk')}</button>
 ${R.show?`<div class="ans">${k.ar}</div><button class="round sm" style="margin:6px auto 0" onclick="A.ssay(1)">${svg('spk')}</button>`:''}</div>`+
 (R.show?`<div class="sub" style="text-align:center;margin:12px 0 2px">كانت الكلمة دي عليك إزاي؟</div><div class="grade"><button style="background:#c8443a" onclick="A.sgrade('h')">صعبة<small>${ivl(INT[nb.h])}</small></button><button style="background:#d9822b" onclick="A.sgrade('o')">تمام<small>${ivl(INT[nb.o])}</small></button><button style="background:#1f8a4c" onclick="A.sgrade('e')">سهلة<small>${ivl(INT[nb.e])}</small></button></div>`:`<div style="margin:12px 24px"><button class="btn g" onclick="A.sshow()">اكشف المعنى</button></div>`)}
/* ---------- most-frequent words ---------- */
function groupsOf(l){const g=[];for(let i=0;i<l.words.length;i+=10)g.push(l.words.slice(i,i+10));return g}
function viewFreq(){stopAudio();nav('#/practice');F=null;
 const done=FREQ.reduce((a,l)=>a+groupsOf(l).reduce((x,g,gi)=>x+(ST.fq[l.id+'/'+gi]?g.length:0),0),0);
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">الكلمات الأكتر استخدام</div><div class="sub">ابدأ بالأهم وكمّل</div></div>
 <div class="gbox"><b>تقدمك: ${AR(done)} من ${AR(FREQN)} كلمة</b><div class="bar" style="background:#e3e0d6;margin-top:8px"><i style="width:${done/FREQN*100}%;background:#1f8a4c"></i></div><div class="sub" style="margin-top:6px">الترتيب من قايمة تردد الكلمات في الكلام الإيطالي الحقيقي (أفلام ومسلسلات)</div></div>`+
 FREQ.map((l,i)=>{const gs=groupsOf(l);const d=gs.filter((g,gi)=>ST.fq[l.id+'/'+gi]).length;return `<a class="li" href="#/freq/${i}"><span class="ic" style="background:${l.color};font-size:17px;font-weight:800">${AR(i+1)}</span><span class="txt"><b>${l.title}</b><span class="s">${l.sub} · ${AR(l.words.length)} كلمة</span></span><span class="pill ${d===gs.length?'ok':''}">${AR(d)}/${AR(gs.length)}</span></a>`}).join('')}
function viewFreqLevel(i){stopAudio();nav('#/practice');const l=FREQ[i];if(!l)return viewFreq();const gs=groupsOf(l);
 APP.innerHTML=brand()+back('#/freq','الكلمات الأكتر استخدام')+`<div class="head"><div class="h1">${l.title}</div><div class="sub">${l.sub} · كل مجموعة ١٠ كلمات</div></div>`+gs.map((g,gi)=>{const d=ST.fq[l.id+'/'+gi];return `<a class="node" href="#/freq/${i}/${gi}" style="text-decoration:none;color:inherit"><span class="num" style="background:${d?'#1f8a4c':l.color}">${d?svg('check'):AR(gi+1)}</span><span class="txt"><b>مجموعة ${AR(gi+1)}</b><span class="s it" style="display:block;font-size:12.5px">${g.slice(0,4).map(w=>w.it).join(' · ')}…</span></span></a>`}).join('')}
let F=null;
async function viewFreqGroup(li,gi){stopAudio();nav('#/practice');const l=FREQ[li];const g=l&&groupsOf(l)[gi];if(!g)return viewFreq();markDay();F=null;
 APP.innerHTML=brand()+back('#/freq/'+li,l.title)+`<div class="head"><div class="h1">مجموعة ${AR(gi+1)}</div><div class="sub">جاري تحميل الصوت...</div></div>`;
 try{await loadPack(l.id)}catch(e){}
 if(location.hash!=='#/freq/'+li+'/'+gi)return;
 F={li,gi,l,g,i:0,flip:false,done:false,tok:0};S={c:{id:l.id,name:l.title,color:l.color,icon:'star'},n:{type:'group',gi,id:'f'+gi,cards:g},cards:g.map(w=>Object.assign({t:'w'},w)),i:0,flip:false,auto:false,tok:0,panel:false,fq:{li,gi,l}};renderStudy(true);autoSnd()}
function renderFq(){SWIPE=null;const{l,g}=F;
 if(F.done){APP.innerHTML=brand()+`<div class="res"><div class="c" style="background:#1f8a4c">${svg('trophy')}</div><div class="h1">خلّصت المجموعة ${AR(F.gi+1)}</div><div class="sub" style="margin-top:6px">ضفنا ${AR(g.length)} كلمات لمراجعة النهارده.</div></div><div style="margin:8px 24px"><a class="btn g" href="#/srs" style="text-decoration:none">راجعهم دلوقتي</a></div><div style="margin:8px 24px"><button class="btn o" onclick="location.hash='#/freq/${F.li}'">رجوع للمستوى</button></div>`;return}
 const w=g[F.i];SWIPE=d=>{if(d<0&&F.i===0)return;A.fqgo(d)};
 APP.innerHTML=brand()+back('#/freq/'+F.li,l.title)+`<div class="head"><div class="h1">مجموعة ${AR(F.gi+1)}</div><div class="sub">كلمة ${AR(F.i+1)} من ${AR(g.length)}</div></div><div class="prog"><i style="width:${(F.i+1)/g.length*100}%"></i></div>
 <div id="cw">${F.flip?`<div class="card back" onclick="A.fqflip()"><span class="tag">كلمة رقم ${AR(l.from+gi10())}</span><div class="it" style="font-size:19px;opacity:.85">${w.it}</div><div class="ar">${w.ar}</div>${w.ex?`<div class="ex"><div class="it">${w.ex}</div><div class="a">${w.exar}</div></div>`:''}<button class="spk pb" onclick="event.stopPropagation();A.fqsay()">${svg('repeat')}<span>إعادة تشغيل</span></button></div>`:
 `<div class="card" onclick="A.fqflip()"><span class="tag">كلمة رقم ${AR(l.from+gi10())}</span><div class="big it ${w.it.length>16?'long':''}">${w.it}</div><button class="spk pb" onclick="event.stopPropagation();A.fqsay()">${svg('spk')}<span>استمع</span></button><div class="hint">دوس على الكارت عشان تشوف المعنى</div></div>`}</div>
 <div class="row" style="margin-top:6px"><button class="btn o" onclick="A.fqgo(-1)" ${F.i===0?'disabled':''}>${svg('next')} السابق</button><button class="btn g" onclick="A.fqgo(1)">${F.i===g.length-1?'خلّص':'التالي'} ${svg('prev')}</button></div>`}
const gi10=()=>F.gi*10+F.i;
async function fqBack(w){const id=++BK;BKON=true;const ok=()=>id===BK;await pc(w.aa,1);if(ok()&&w.ei){await sleep(500);if(ok()){await pc(w.ei,rate());if(ok()&&w.ea){await sleep(500);if(ok())await pc(w.ea,1)}}}if(ok())BKON=false}
function fqSnd(){const w=F.g[F.i];if(F.flip)fqBack(w);else playA(w.ai,rate())}
/* ---------- situations ---------- */
let SI=null;
function viewSit(){stopAudio();nav('#/practice');SI=null;
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">مواقف من حياتك</div><div class="sub">جمل هتحتاجها فعلاً</div></div><div class="grid">`+SIT.map((s,i)=>`<a class="cat" href="#/sit/${i}" style="background:${s.color};text-decoration:none;min-height:112px"><span class="ic">${svg(s.icon)}</span><span><b>${s.title}</b><small>${AR(s.ph.length)} جملة</small></span></a>`).join('')+`</div>`}
async function viewSitOne(i){stopAudio();nav('#/practice');const s=SIT[i];if(!s)return viewSit();markDay();SI=null;
 APP.innerHTML=brand()+back('#/sit','المواقف')+`<div class="head"><div class="h1">${s.title}</div><div class="sub">جاري تحميل الصوت...</div></div>`;
 try{await loadPack('sit')}catch(e){}
 if(location.hash!=='#/sit/'+i)return;
 SI={i,s,cur:-1,play:false,tok:0};renderSit()}
function renderSit(){const s=SI.s;
 APP.innerHTML=brand()+back('#/sit','المواقف')+`<div class="head"><div class="h1">${s.title}</div><div class="sub">دوس على أي جملة تسمعها وترجمتها</div></div><div class="row" style="margin:6px 0 10px"><button class="btn g" onclick="A.sitall()">${svg(SI.play?'pause':'play')} ${SI.play?'وقّف':'شغّل الكل'}</button></div>`+
 s.ph.map((p,j)=>`<div class="vc ${SI.cur===j?'cur':''}" onclick="A.sitsay(${j})"><div class="it" style="font-size:17px;font-weight:700">${p.it}</div><div class="exa" style="font-size:14px;margin-top:3px;color:#4b5a51">${p.ar}</div><button class="mini ${ST.srs['sit|'+p.it]?'on':''}" onclick="event.stopPropagation();A.sitmem(${j})">${ST.srs['sit|'+p.it]?'في المراجعة ✓':'ضيف للمراجعة'}</button></div>`).join('')}
async function sitPlay(j,both){const my=++SI.tok;SI.cur=j;renderSit();const p=SI.s.ph[j];await playA(p.ai,rate());if(!SI||SI.tok!==my)return;await sleep(400);if(!SI||SI.tok!==my)return;await playA(p.aa,1);return my}
/* ---------- pronunciation ---------- */
const MA=new Audio();let P=null;
function viewPron(){stopAudio();nav('#/practice');P=null;
 APP.innerHTML=brand()+back('#/practice','تدرّب')+`<div class="head"><div class="h1">نطق</div><div class="sub">اختار الكلمات اللي عايز تتدرب عليها</div></div>`+
 [['f','أكتر ١٠٠ كلمة استخدام','#1f8a4c']].concat(CATS.map(c=>['c:'+c.id,c.name,c.color])).map(([id,t,col])=>`<a class="li" href="#/pron/${id}" style="text-decoration:none;color:inherit"><span class="ic" style="background:${col}">${svg('spk')}</span><span class="txt"><b>${t}</b></span><span class="pill">ابدأ</span></a>`).join('')}
async function viewPronWord(id){stopAudio();nav('#/practice');markDay();let words,pk=null;
 if(id==='f'){words=FREQ[0].words.slice(0,100);pk='fq1'}else{const c=cat(id.slice(2));if(!c)return viewPron();words=c.groups.flatMap(g=>g.cards.filter(k=>k.t==='w'))}
 APP.innerHTML=brand()+back('#/pron','نطق')+`<div class="head"><div class="h1">نطق</div><div class="sub">جاري تحميل الصوت...</div></div>`;
 if(pk)try{await loadPack(pk)}catch(e){}
 if(location.hash!=='#/pron/'+id)return;
 P={id,words:shuffle(words),i:0,rec:false,mine:null,wm:null,wc:null,err:''};await pronCoachWave();renderPron();playA(P.words[0].ai,0.9)}
async function waveOf(blob,n){try{const ctx=new (window.AudioContext||window.webkitAudioContext)();const buf=await ctx.decodeAudioData(await blob.arrayBuffer());ctx.close&&ctx.close();const d=buf.getChannelData(0);const step=Math.floor(d.length/n)||1;const out=[];for(let i=0;i<n;i++){let m=0;for(let j=i*step;j<Math.min(d.length,(i+1)*step);j+=8)m=Math.max(m,Math.abs(d[j]));out.push(m)}const mx=Math.max(...out)||1;return out.map(v=>v/mx)}catch(e){return null}}
async function pronCoachWave(){const w=P.words[P.i];const b=clipBlob(w.ai);P.wc=b?await waveOf(b,28):null}
const bars=(a,c)=>a?`<div class="wave">${a.map(v=>`<i style="height:${6+Math.round(v*38)}px;background:${c}"></i>`).join('')}</div>`:`<div class="sub" style="text-align:center;padding:12px">—</div>`;
function renderPron(){const w=P.words[P.i];
 APP.innerHTML=brand()+back('#/pron','نطق')+`<div class="head"><div class="h1">نطق</div><div class="sub">كلمة ${AR(P.i+1)} من ${AR(P.words.length)}</div></div>
 <div class="q" style="margin-top:6px"><div class="p">قول الكلمة دي</div><div class="w it">${w.it}</div><div class="p">${w.ar}</div></div>
 <div class="gbox"><div class="wrow"><button class="play" onclick="A.pcoach()">${svg('spk')}</button><b>المدرب</b></div>${bars(P.wc,'#1f8a4c')}
 <div class="wrow"><button class="play" style="background:#c8443a" onclick="A.pmine()" ${P.mine?'':'disabled'}>${svg('play')}</button><b>صوتك</b></div>${bars(P.wm,'#c8443a')}</div>
 ${P.err?`<div class="fb no">${P.err}</div>`:''}
 <button class="mic ${P.rec?'on':''}" onclick="A.prec()">${svg(P.rec?'pause':'spk')}</button><div class="sub" style="text-align:center">${P.rec?'بسجّل... دوس تاني عشان توقف':'دوس وقول الكلمة'}</div>
 <div class="row" style="margin-top:12px"><button class="btn o" onclick="A.pboth()" ${P.mine?'':'disabled'}>اسمع الاتنين ورا بعض</button><button class="btn g" onclick="A.pnext()">كلمة بعدها</button></div>
 <div class="note">المقارنة بالسمع: اسمع المدرب وبعدين صوتك وركّز على الفرق. مفيش تصحيح أوتوماتيك.</div>`}
Object.assign(A,{
 sshow(){R.show=true;renderSrs();A.ssay(1)},
 ssay(w){const k=srsIndex()[R.keys[R.i]];playA(w?k.aa:k.ai,w?1:rate())},
 sgrade(g){const key=R.keys[R.i],b=ST.srs[key].b;const nb=g==='h'?0:g==='o'?Math.max(1,Math.min(5,b+1)):Math.max(2,Math.min(5,b+2));ST.srs[key]={b:nb,d:DAY()+INT[nb]};save();R.i++;R.show=false;renderSrs();if(R.i<R.keys.length)playA(srsIndex()[R.keys[R.i]].ai,rate())},
 fqflip(){F.flip=!F.flip;renderFq();fqSnd()},fqsay(){fqSnd()},
 fqfin(){const{li,gi,l}=S.fq;const g=l.words?groupsOf(l)[gi]:S.cards;g.forEach(w=>srsAdd('f|'+w.it));ST.fq[l.id+'/'+gi]=1;save();F={li,gi,l,g,i:0,flip:false,done:true,tok:0};renderFq()},
 fqgo(d){stopAudio();BK++;if(d>0&&F.i===F.g.length-1){F.g.forEach(w=>srsAdd('f|'+w.it));ST.fq[F.l.id+'/'+F.gi]=1;save();F.done=true;renderFq();return}F.i=Math.max(0,F.i+d);F.flip=false;renderFq();fqSnd()},
 sitsay(j){SI.tok++;SI.play=false;sitPlay(j).then(()=>{if(SI)renderSit()})},
 async sitall(){if(SI.play){SI.tok++;SI.play=false;stopAudio();renderSit();return}SI.play=true;const my=SI.tok+1;for(let j=0;j<SI.s.ph.length;j++){if(!SI||!SI.play)return;const t=await sitPlay(j);if(!SI||SI.tok!==t)return;await sleep(500)}if(SI){SI.play=false;SI.cur=-1;renderSit()}},
 sitmem(j){const k='sit|'+SI.s.ph[j].it;if(ST.srs[k])delete ST.srs[k];else srsAdd(k);save();renderSit()},
 pcoach(){stopAudio();playA(P.words[P.i].ai,0.9)},
 pmine(){stopAudio();MA.src=P.mine;MA.play()},
 async pboth(){stopAudio();await playA(P.words[P.i].ai,0.9);await sleep(300);MA.src=P.mine;MA.play()},
 async pnext(){stopAudio();MA.pause();if(P.mine)URL.revokeObjectURL(P.mine);P.mine=null;P.wm=null;P.err='';P.i=(P.i+1)%P.words.length;await pronCoachWave();renderPron();playA(P.words[P.i].ai,0.9)},
 async prec(){if(P.rec){P.mr.stop();return}
  stopAudio();MA.pause();
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);const ch=[];mr.ondataavailable=e=>ch.push(e.data);
   mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());P.rec=false;const b=new Blob(ch,{type:mr.mimeType||'audio/mp4'});if(P.mine)URL.revokeObjectURL(P.mine);P.mine=URL.createObjectURL(b);P.wm=await waveOf(b,28);renderPron()};
   P.mr=mr;mr.start();P.rec=true;P.err='';renderPron();setTimeout(()=>{if(P&&P.rec&&P.mr===mr)mr.stop()},6000)}
  catch(e){P.err='مش قادر أفتح الميكروفون. اسمح للمتصفح بالميكروفون وجرب تاني.';renderPron()}}
});
/* ---------- router ---------- */
let SWIPE=null;(()=>{let sx=0,sy=0,t0=0,on=false;document.addEventListener('touchstart',e=>{if(!SWIPE||e.touches.length!==1){on=false;return}sx=e.touches[0].clientX;sy=e.touches[0].clientY;t0=Date.now();on=true},{passive:true});
document.addEventListener('touchend',e=>{if(!on||!SWIPE)return;on=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-t0<1200){if(e.cancelable)e.preventDefault();SWIPE(dx<0?1:-1)}},{passive:false})})();

/* ---------- weekly plan ---------- */
ST.plan=ST.plan||{run:null,t:{}};
const DS=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const WDAYS=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
const WDN=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
const SKL=[['star','#d9822b','كلمات الأسبوع الجديدة'],['cup','#c8443a','محادثة + نطق'],['cap','#7b55b5','درس قواعد + كويز'],['book','#2f6fb3','اسمع واقرا نص'],['file','#2a8a8a','مواقف من حياتك + نطق'],['quiz','#d9822b','مراجعة شاملة + كويز'],['trophy','#c8443a','تحدي الأسبوع (كويز)']];
const weekNo=()=>Math.floor((Date.now()/864e5+4)/7);
function weekDates(){const d=new Date();d.setDate(d.getDate()-d.getDay());return Array.from({length:7},(_,i)=>{const x=new Date(d);x.setDate(d.getDate()+i);return DS(x)})}
function nextGroups(n){const o=[];for(let li=0;li<FREQ.length&&o.length<n;li++){const gs=groupsOf(FREQ[li]);for(let gi=0;gi<gs.length&&o.length<n;gi++)if(!ST.fq[FREQ[li].id+'/'+gi])o.push([li,gi])}return o}
function pick(arr,doneFn){const w=weekNo();let i=arr.findIndex((x,k)=>!doneFn(x,k));return i<0?w%arr.length:i}
function planSteps(d){
 const W=[],K=[];const due=srsDue().length;const ng=nextGroups(2);
 if(due)W.push({h:'#/srs',l:'مراجعة النهارده',sub:AR(due)+' كلمة مستنياك',ic:'repeat',c:'#1f8a4c'});
 if(d!==6&&ng[0])W.push({h:'#/freq/'+ng[0][0]+'/'+ng[0][1],l:'كلمات جديدة',sub:FREQ[ng[0][0]].title+' · مجموعة '+AR(ng[0][1]+1),ic:'star',c:'#d9822b'});
 const pr={h:'#/pron/f',l:'نطق: قول وقارن',sub:'سجّل صوتك وقارن',ic:'spk',c:'#a8456b'};
 if(d===0){if(ng[1])K.push({h:'#/freq/'+ng[1][0]+'/'+ng[1][1],l:'كلمات الأسبوع الجديدة',sub:FREQ[ng[1][0]].title+' · مجموعة '+AR(ng[1][1]+1),ic:'star',c:'#d9822b'});else if(ng[0]&&d===0&&!W.some(x=>x.l==='كلمات جديدة'))0}
 if(d===1){const i=pick(DLG,x=>ST.dlg[x.id]);K.push({h:'#/dlg/'+i,l:'محادثة: '+DLG[i].title,sub:AR(DLG[i].steps.length)+' ردود',ic:DLG[i].icon,c:DLG[i].color},pr)}
 if(d===2){const i=pick(GRAM,(x,k)=>ST.done['gram/'+k]);K.push({h:'#/gram/'+i,l:'درس قواعد + كويز',sub:GRAM[i].title,ic:'cap',c:'#7b55b5'})}
 if(d===3){const i=pick(LST,x=>ST.lst[x.id]!==undefined);K.push({h:'#/lst/'+i,l:'اسمع واقرا',sub:LST[i].title,ic:'book',c:'#2f6fb3'})}
 if(d===4){const i=weekNo()%SIT.length;K.push({h:'#/sit/'+i,l:'موقف: '+SIT[i].title,sub:AR(SIT[i].ph.length)+' جمل',ic:'file',c:'#2a8a8a'},pr)}
 if(d===5)K.push({h:'#/quick',l:'مراجعة شاملة: كويز',sub:'أسئلة من كل الأقسام',ic:'quiz',c:'#d9822b'});
 if(d===6)K.push({h:'#/quick',l:'تحدي الأسبوع: كويز',sub:'اختبر نفسك',ic:'trophy',c:'#c8443a'});
 return {W,K}}
function planProg(){const ds=weekDates();let n=0;ds.forEach(x=>{const t=ST.plan.t[x]||{};n+=(t.w?1:0)+(t.s?1:0)});return n}
function planCard(home){const d=new Date().getDay(),t=ST.plan.t[DS(new Date())]||{};const n=(t.w?1:0)+(t.s?1:0);
 return `<a class="plc" href="#/plan" style="background:#1f8a4c"><span class="pi">${svg('check')}</span><span class="pt"><b>خطة الأسبوع</b><small>${n>=2?'خلّصت مهام النهارده ✓':'النهارده ('+WDAYS[d]+'): '+SKL[d][2]+' · ٢٠ دقيقة'}</small></span><span class="pp">${AR(planProg())}/١٤</span></a>`}
function viewPlan(a,b){stopAudio();nav('#/progress');markDay();const today=new Date().getDay(),ds=weekDates();
 if(a==='done'){APP.innerHTML=brand()+`<div class="res"><div class="c" style="background:#1f8a4c">${svg('trophy')}</div><div class="h1">خلّصت خطة النهارده</div><div class="sub" style="margin-top:6px">أحسنت، كمّل بكره. تقدم الأسبوع: ${AR(planProg())} من ١٤ مهمة</div></div><div style="margin:8px 24px"><a class="btn g" href="#/plan" style="text-decoration:none">رجوع للخطة</a></div>`;return}
 if(a==='d'){const d=+b;const isT=d===today;const {W,K}=planSteps(d);const t=ST.plan.t[ds[d]]||{};
  const stp=x=>`<div class="step"><div class="ic2" style="background:${x.c}">${svg(x.ic)}</div><div class="t"><b>${x.l}</b><span>${x.sub}</span></div></div>`;
  const run=ST.plan.run&&ST.plan.run.date===DS(new Date());
  APP.innerHTML=brand()+back('#/plan','خطة الأسبوع')+`<div class="head"><div class="h1">${WDAYS[d]}${isT?' · النهارده':''}</div><div class="sub">٢٠ دقيقة · مهمتين${t.w&&t.s?' · خلّصتهم ✓':''}</div></div>
  <div class="sec">١. الكلمات (٨ دقايق) ${t.w?'✓':''}</div>${W.length?W.map(stp).join(''):`<div class="gbox"><p>مفيش كلمات مستحقة دلوقتي. خد المهمة دي خلصانة.</p></div>`}
  <div class="sec">٢. ${SKL[d][2]} (١٢ دقيقة) ${t.s?'✓':''}</div>${K.length?K.map(stp).join(''):`<div class="gbox"><p>${SKL[d][2]}</p></div>`}`+
  (isT?`<div style="margin:16px 24px"><button class="btn g" style="font-size:18px;padding:18px" onclick="A.plstart()">${run&&ST.plan.run.i>0?'كمّل اليوم':'ابدأ اليوم'}</button></div><div class="note">بعد كل مهمة دوس "خلّصت" في الشريط اللي تحت عشان تروح للمهمة اللي بعدها.</div>`:`<div class="note">${d>today?'الأيام الجاية بتتفتح في يومها.':'اليوم ده عدّى.'}</div>`);return}
 const rows=WDAYS.map((n,i)=>{const t=ST.plan.t[ds[i]]||{};const dot=ok=>`<span class="dot ${ok?'ok':''}">${ok?svg('check'):''}</span>`;
  return `<a class="day ${i===today?'today':''}" href="#/plan/d/${i}"><div class="dh"><span class="dn">${n}${i===today?' · النهارده':''}</span><span class="dm">٢٠ د</span></div><div class="tk"><i style="background:#1f8a4c">${svg('repeat')}</i><b>${i===6?'كلمات: مراجعة الأسبوع':'كلمات: جديد + مراجعة'}</b><small>٨ د</small>${dot(t.w)}</div><div class="tk"><i style="background:${SKL[i][1]}">${svg(SKL[i][0])}</i><b>${SKL[i][2]}</b><small>١٢ د</small>${dot(t.s)}</div></a>`}).join('');
 const n=planProg();
 APP.innerHTML=brand()+back('#/progress','تقدمي')+`<div class="head"><div class="h1">خطة الأسبوع</div><div class="sub">٢٠ دقيقة في اليوم · كلمات كل يوم + مهارة مختلفة</div></div><div class="prg"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>تقدم الأسبوع</span><span>${AR(n)} من ١٤ مهمة</span></div><div class="bar" style="background:#e3e0d6;margin-top:8px"><i style="width:${n/14*100}%;background:#1f8a4c"></i></div></div>`+rows+`<div style="margin:12px 24px"><a class="btn g" href="#/plan/d/${today}" style="text-decoration:none;font-size:18px;padding:18px;display:block;text-align:center">ابدأ اليوم</a></div>`}
function planBar(){let b=document.getElementById('plb');const r=ST.plan.run;const on=r&&r.date===DS(new Date())&&!/^#\/plan/.test(location.hash);
 if(!on){if(b)b.remove();document.body.classList.remove('hasplb');return}
 if(!b){b=document.createElement('div');b.id='plb';b.className='plbar';document.body.appendChild(b)}
 document.body.classList.add('hasplb');const s=r.steps[r.i];
 b.innerHTML=`<span class="pl">خطة اليوم · ${AR(r.i+1)} من ${AR(r.steps.length)}<small>${s.l}</small></span><button onclick="A.plnext()">${r.i>=r.steps.length-1?'خلّصت اليوم':'خلّصت ‹'}</button><button class="x" onclick="A.plstop()" aria-label="إيقاف">${svg('x')}</button>`}
Object.assign(A,{
 plstart(){const d=new Date().getDay(),k=DS(new Date());const r=ST.plan.run;if(r&&r.date===k&&r.i>0&&r.i<r.steps.length){location.hash=r.steps[r.i].h;return}
  const {W,K}=planSteps(d);const steps=[...W.map(x=>({...x,task:'w'})),...K.map(x=>({...x,task:'s'}))];
  ST.plan.t[k]=ST.plan.t[k]||{};if(!W.length)ST.plan.t[k].w=1;if(!K.length)ST.plan.t[k].s=1;
  if(!steps.length){save();location.hash='#/plan/done';return}
  ST.plan.run={date:k,steps,i:0};save();location.hash=steps[0].h},
 plnext(){const r=ST.plan.run;if(!r)return;stopAudio();const k=r.date;ST.plan.t[k]=ST.plan.t[k]||{};const cur=r.steps[r.i],nx=r.steps[r.i+1];
  if(!nx||nx.task!==cur.task)ST.plan.t[k][cur.task]=1;
  r.i++;if(r.i>=r.steps.length){ST.plan.run=null;save();location.hash='#/plan/done';return}
  save();location.hash=r.steps[r.i].h},
 plstop(){ST.plan.run=null;save();planBar();if(!/^#\/plan/.test(location.hash))0}
});
function route(){SWIPE=null;const h=location.hash.replace(/^#\/?/,'').split('/');window.scrollTo(0,0);
 try{
 if(!h[0])viewHome();
 else if(h[0]==='cat')viewCat(h[1]);
 else if(h[0]==='study'){viewStudy(h[1],h[2]);ST.visited=ST.visited||{};ST.visited[h[1]+'/'+h[2]]=1;save()}
 else if(h[0]==='quiz')viewQuiz(h[1],h[2]);
 else if(h[0]==='quick')viewQuick();
 else if(h[0]==='grammar')viewGrammar();
 else if(h[0]==='gram')viewGram(+h[1]);
 else if(h[0]==='progress')viewProgress();
 else if(h[0]==='practice')viewPractice();
 else if(h[0]==='dlg')viewDlg(+h[1]);
 else if(h[0]==='read')viewRead();
 else if(h[0]==='plan')viewPlan(h[1],h[2]);
 else if(h[0]==='dlgfull')viewDlgFull(+h[1]);
 else if(h[0]==='dlgs')viewDlgs();
 else if(h[0]==='lst')viewLst(+h[1]);
 else if(h[0]==='srs')viewSrs();
 else if(h[0]==='freq'){if(h[1]===undefined)viewFreq();else if(h[2]===undefined)viewFreqLevel(+h[1]);else viewFreqGroup(+h[1],+h[2])}
 else if(h[0]==='sit'){if(h[1]===undefined)viewSit();else viewSitOne(+h[1])}
 else if(h[0]==='pron'){if(h[1]===undefined)viewPron();else viewPronWord(h.slice(1).join('/'))}
 else viewHome()}catch(e){APP.innerHTML='<div class="gbox"><p>حصلت مشكلة. <a href="#/">ارجع للرئيسية</a></p></div>';console.error(e)}planBar()}
window.addEventListener('hashchange',route);route();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
