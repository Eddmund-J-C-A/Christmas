/* Yuletide Hearth: shared script. Rooms swap in place (no reload) so music never stops. */
const PAGES=[["Quiet Hill","quiet-hill.html"],["The Courtyard","index.html"],["Scriptorium","scriptorium.html"],["Minstrels' Company","minstrels.html"],["Great Hall","great-hall.html"],["Chapel","chapel.html"]];
let revealClose=null;
const $=id=>document.getElementById(id),B=document.body,wait=ms=>new Promise(r=>setTimeout(r,ms));
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let timers=[],TRACKS={};

/* ---------- canvas: stars + snow (one loop, arrays reconfigured per room) ---------- */
const cv=document.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');B.prepend(cv);const cx=cv.getContext('2d');let W,H,stars=[],flakes=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
(function draw(t=0){cx.clearRect(0,0,W,H);
 stars.forEach(s=>{cx.globalAlpha=still?.8:.5+.5*Math.sin(t/900+s.p);cx.fillStyle='#fff';cx.beginPath();cx.arc(s.x*W,s.y*H,s.r,0,7);cx.fill()});
 cx.globalAlpha=.85;cx.fillStyle='#fff';
 flakes.forEach(f=>{cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill();if(still)return;f.y+=f.v;f.x+=Math.sin(t/1500+f.d)*.4;if(f.y>H){f.y=-5;f.x=Math.random()*W}});
 requestAnimationFrame(draw)})();

/* ---------- music: local audio + YouTube, one controller that outlives page swaps ---------- */
const audio=new Audio();audio.loop=true;audio.volume=+(store.get('yh-vol')||.6);let curTrack=null,yt=null,ytOK=false,ytPending=null;
const isYT=()=>!!(TRACKS[curTrack]&&TRACKS[curTrack].yt);
const keep=document.createElement('div');keep.className='ctl';keep.innerHTML='<button id="m-play" aria-pressed="false">♪ Music off</button><button id="m-prev" aria-label="Previous song">⏮</button><button id="m-next" aria-label="Next song">⏭</button><button id="m-mute" aria-pressed="false" aria-label="Mute">🔈</button><input id="m-vol" type="range" min="0" max="1" step=".05" aria-label="Volume">';B.append(keep);
const ytw=document.createElement('div');ytw.id='ytwrap';ytw.innerHTML='<div id="yt-box"></div>';B.append(ytw);
const mp=$('m-play'),mm=$('m-mute'),mv=$('m-vol');mv.value=audio.volume;let muted=false;
const playing=()=>isYT()?!!(yt&&ytOK&&yt.getPlayerState&&yt.getPlayerState()===1):!audio.paused;
const label=()=>{const on=playing();mp.textContent=on?'♪ Music on':'♪ Music off';mp.setAttribute('aria-pressed',on);mm.textContent=muted?'🔇':'🔈';mm.setAttribute('aria-pressed',muted)};
const wantMusic=()=>store.get('yh-music')==='1';
let ytFailed=false;const ytUsable=()=>location.protocol!=='file:'&&!ytFailed;
const songs=()=>Object.keys(TRACKS).filter(k=>!TRACKS[k].chapel&&(!TRACKS[k].yt||ytUsable()));
const note=m=>{let s=$('m-note');if(!s){s=document.createElement('div');s.id='m-note';s.setAttribute('role','status');B.append(s)}s.textContent=m;s.style.display=m?'block':'none'};
function ytGiveUp(why){ytFailed=true;note(why);ytw.classList.remove('on');const l=songs().find(k=>!TRACKS[k].yt);if(l&&isYT())setTrack(l,true)}
function applyVol(){audio.volume=+mv.value;audio.muted=muted;if(ytOK){yt.setVolume(+mv.value*100);muted?yt.mute():yt.unMute()}}
function start(){store.set('yh-music','1');if(isYT()){if(ytOK)yt.playVideo();else if(ytPending)ytPending.play=true}else audio.play().then(label).catch(label);setTimeout(label,400)}
function pause(){store.set('yh-music','0');audio.pause();if(ytOK&&yt.pauseVideo)yt.pauseVideo();label()}
mp.onclick=()=>playing()?pause():start();
mm.onclick=()=>{muted=!muted;applyVol();label()};
mv.oninput=()=>{muted=false;store.set('yh-vol',mv.value);applyVol();label()};
const step=n=>{const l=songs(),i=l.indexOf(curTrack);setTrack(l[(i+n+l.length)%l.length],true)};
$('m-next').onclick=()=>step(1);$('m-prev').onclick=()=>step(-1);
function loadYT(){if(window.YT&&YT.Player||document.getElementById('yt-api')||location.protocol==='file:')return;const s=document.createElement('script');s.id='yt-api';s.src='https://www.youtube.com/iframe_api';s.onerror=()=>ytGiveUp('YouTube could not be reached, so a local song is playing instead.');document.head.append(s);setTimeout(()=>{if(!ytOK)ytGiveUp('YouTube is slow or blocked here, so a local song is playing instead.')},8000)}
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt-box',{width:'220',height:'124',playerVars:{playsinline:1,rel:0,origin:location.origin},events:{
 onReady:()=>{ytOK=true;applyVol();if(ytPending){const p=ytPending;ytPending=null;p.play?yt.loadVideoById(p.id):yt.cueVideoById(p.id)}},
 onStateChange:e=>{if(e.data===0)step(1);label()},
 onError:()=>setTimeout(()=>step(1),800)}})};
function setTrack(id,force){
 if(TRACKS[id]&&TRACKS[id].yt&&!ytUsable()){if(location.protocol==='file:')note('YouTube songs need the site on GitHub Pages or a web server, so a local song is playing instead.');id=Object.keys(TRACKS).find(k=>!TRACKS[k].yt&&!TRACKS[k].chapel)||id}
 const t=TRACKS[id];if(!t||id===curTrack)return;
 if(curTrack&&!isYT())store.set('yh-pos-'+curTrack,audio.currentTime);
 const was=playing()||force&&playing()||wantMusic(),yes=was;curTrack=id;if(!t.chapel)store.set('yh-main',id);
 audio.pause();
 if(t.yt){ytw.classList.add('on');loadYT();if(ytOK)yes?yt.loadVideoById(t.yt):yt.cueVideoById(t.yt);else ytPending={id:t.yt,play:yes}}
 else{ytw.classList.remove('on');if(ytOK&&yt.pauseVideo)yt.pauseVideo();ytPending=null;audio.src=t.src;
  audio.addEventListener('loadedmetadata',()=>{audio.currentTime=parseFloat(store.get('yh-pos-'+id))||0},{once:true});
  if(yes)audio.play().then(label).catch(label)}
 const np=$('np-title');if(np){np.textContent=t.title;$('np-artist').textContent=t.artist}
 label();
}
setInterval(()=>{if(curTrack&&!isYT()&&!audio.paused)store.set('yh-pos-'+curTrack,audio.currentTime)},2000);
addEventListener('pointerdown',()=>{if(wantMusic()&&!playing())start()},{once:true});
audio.onplay=audio.onpause=label;
const metaCache=(()=>{try{return JSON.parse(store.get('yh-ytmeta'))||{}}catch{return{}}})();
async function loadMeta(){let ch=0;for(const [k,t] of Object.entries(TRACKS)){if(!t.yt)continue;let m=metaCache[t.yt];
 if(!m){try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+t.yt));if(r.ok){const j=await r.json();m=metaCache[t.yt]={title:j.title,artist:j.author_name};ch=1}}catch{}}
 if(m){t.title=m.title;t.artist=m.artist}}
 if(ch)store.set('yh-ytmeta',JSON.stringify(metaCache));rooms();const np=$('np-title'),t=TRACKS[curTrack];if(np&&t){np.textContent=t.title;$('np-artist').textContent=t.artist}}

/* ---------- entrance gate (once per visit) ---------- */
function gate(){
 try{if(sessionStorage.getItem('yh-in'))return}catch{}const g=document.createElement('div');g.className='gate';
 g.innerHTML='<h1>Yuletide Hearth</h1><p>Step inside. The hearth is lit.</p><button id="g-yes">Enter the castle</button> <button id="g-no" class="quiet">Enter quietly</button>';B.append(g);
 const done=m=>{try{sessionStorage.setItem('yh-in','1')}catch{};if(m){started=true;start()}else store.set('yh-music','0');g.classList.add('gone');setTimeout(()=>g.remove(),700)};
 $('g-yes').onclick=()=>done(1);$('g-no').onclick=()=>done(0);$('g-yes').focus();
}

/* ---------- per-room setup; runs on first load and after every swap ---------- */
function init(){
 timers.forEach(clearInterval);timers=[];const d=B.dataset;
 document.querySelectorAll('[data-room]').forEach(e=>e.remove());
 /* ribbon */
 const mode=d.ribbon||'bottom';
 if(mode!=='none'){const r=document.createElement('nav');r.dataset.room=1;r.className='ribbon '+(mode==='top'?'top':mode==='reveal'?'reveal':'bottom');r.setAttribute('aria-label','Castle rooms');
  const here=location.pathname.split('/').pop()||'index.html';
  r.innerHTML=PAGES.map(p=>`<a href="${p[1]}"${p[1]===here?' aria-current="page"':''}>${p[0]}</a>`).join('');B.append(r);
  if(mode==='reveal'){const t=document.createElement('button');t.dataset.room=1;t.className='tab';t.textContent='Rooms';t.setAttribute('aria-expanded','false');const set=o=>{r.classList.toggle('open',o);t.classList.toggle('hide',o);t.setAttribute('aria-expanded',o)};t.onclick=()=>set(true);revealClose=()=>{if(r.classList.contains('open'))set(false)};B.append(t)}else revealClose=null
 }else if(d.home){const a=document.createElement('a');a.dataset.room=1;a.href='index.html';a.textContent='Home Page';a.className='ribbon bottom';a.style.justifyContent='center';B.append(a)}
 /* sky */
 stars=d.stars?Array.from({length:140},()=>({x:Math.random(),y:Math.random()*.6,r:Math.random()*1.4+.3,p:Math.random()*6})):[];
 flakes=d.snow?Array.from({length:110},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.8,v:Math.random()*.8+.3,d:Math.random()*6})):[];
 /* music */
 const def=(window.YH&&YH.default)||songs()[0];let tid=d.track;if(tid==='hill')tid=store.get('yh-hill')||store.get('yh-main')||def;else if(!tid)tid=store.get('yh-main')||def;
 setTrack(tid);const np=$('np-title');if(np&&TRACKS[curTrack]){np.textContent=TRACKS[curTrack].title;$('np-artist').textContent=TRACKS[curTrack].artist}
 courtyard();rooms();
}

/* ---------- Courtyard: countdown, verse, advent ---------- */
function season(n=new Date()){ /* returns {label,end} or {special} */
 const y=n.getFullYear(),m=n.getMonth(),dd=n.getDate();
 if(m===11&&dd===25)return{special:'christmas'};if(m===0&&dd===6)return{special:'epiphany'};
 if((m===11&&dd>25)||(m===0&&dd<6))return{label:'Until Epiphany',end:new Date(m===11?y+1:y,0,6)};
 return{label:'Until Christmas',end:new Date(m===11||m===0&&dd>6?(m===11?y:y):y,11,25)};
}
function courtyard(){
 const cd=$('countdown');
 if(cd){const s=season();const lab=$('cd-label');
  if(s.special){lab.textContent='';cd.className='';cd.innerHTML=s.special==='christmas'
   ?'<div class="reveal-box"><p class="black big">Christ is born!</p><button id="nat">Hear the good tidings</button><p id="nat-text" hidden>And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. <cite>Luke 2:10–11, KJV</cite></p></div>'
   :'<div class="reveal-box"><p class="black big">Epiphany</p><p>Wise men from the east have come to worship him. <cite>Matthew 2:1–2</cite></p></div>';
   const nb=$('nat');if(nb)nb.onclick=()=>{const t=$('nat-text');t.hidden=!t.hidden}}
  else{lab.textContent=s.label;cd.className='timer';const tick=()=>{let t=Math.max(0,(s.end-new Date())/1000|0);const v=[t/86400|0,t/3600%24|0,t/60%60|0,t%60];
   cd.innerHTML=['days','hours','minutes','seconds'].map((l,i)=>`<div><b>${v[i]}</b>${l}</div>`).join('')};tick();timers.push(setInterval(tick,1000))}}
 const V=[["Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel.","Matthew 1:23"],["And the Word was made flesh, and dwelt among us.","John 1:14"],["For unto us a child is born, unto us a son is given.","Isaiah 9:6"],["Glory to God in the highest, and on earth peace, good will toward men.","Luke 2:14"],["The people that walked in darkness have seen a great light.","Isaiah 9:2"],["But thou, Bethlehem, though thou be little among the thousands of Judah, out of thee shall he come forth unto me.","Micah 5:2"],["Arise, shine; for thy light is come.","Isaiah 60:1"]];
 const vb=$('verse');if(vb){const n=new Date(),dy=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5),v=V[dy%V.length];vb.innerHTML=`${v[0]}<cite>${v[1]}, KJV</cite>`}
 const adv=$('advent');if(!adv)return;const KEY='yuletide-advent-open';let open=[];try{open=JSON.parse(store.get(KEY))||[]}catch{}
 const n=new Date(),m=n.getMonth(),dd=n.getDate(),today=m===11?Math.min(dd,25):(m===0&&dd<=6?99:0),dlg=$('door');
 Promise.resolve((window.YH&&YH.advent)||{}).then(data=>{
  for(let i=1;i<=25;i++){const e=data[i]||{icon:'✦',title:'Day '+i,text:'This window is still being prepared.'},lock=i>today;
   const b=document.createElement('button');b.className='win'+(i===25?' nat':'')+(open.includes(i)?' open':'')+(lock?' locked':'');
   b.setAttribute('aria-label','Window '+i+(lock?', locked until December '+i:open.includes(i)?', open':', closed'));
   b.innerHTML=`<span class="inside"><span>${e.icon}<small>${e.title}</small></span></span><span class="shutter">${i===25?'25 · Christmas Day':i}</span>`;if(i===25)b.classList.add('wide');
   b.onclick=()=>{if(lock)return;if(!open.includes(i)){open.push(i);store.set(KEY,JSON.stringify(open));b.classList.add('open')}
    dlg.innerHTML=`<h3>${e.icon} ${e.title}</h3>${e.verse&&!e.passages?'<cite>'+e.verse+'</cite>':''}${e.text||''}<div id="dpass"></div>${e.after||''}<form method="dialog"><button>Close</button></form>`;dlg.showModal();if(e.passages)loadPassages(e.passages,$('dpass'),e.verse)};
   adv.append(b)}})}

/* ---------- room content ---------- */
function playNow(id){setTrack(id,true);start()}
function rooms(){const Y=window.YH||{};
 const tl=$('tracklist');if(tl){tl.innerHTML='';Object.entries(TRACKS).forEach(([id,t])=>{const r=document.createElement('div');r.className='row';
  r.innerHTML=`<span><b>${t.title}</b><br><small>${t.artist}</small></span><span><button data-p>Play</button> <button data-h>Play on Quiet Hill</button></span>`;
  r.querySelector('[data-p]').onclick=()=>playNow(id);
  r.querySelector('[data-h]').onclick=e=>{store.set('yh-hill',id);e.target.textContent='Set for Quiet Hill ✓'};tl.append(r)})}
 const sh=$('shelf');if(sh){const draw=q=>{const L=(Y.works||[]).filter(w=>(w.title+w.sub).toLowerCase().includes(q.toLowerCase()));
  sh.innerHTML=L.map((w,i)=>w.open||w.bible||w.fathers?`<button class="book${w.cover?' has-cover':''}" data-w="${i}" style="background:linear-gradient(90deg,#0004,transparent 30%),${w.color}" aria-label="Open ${w.title}">${w.cover?`<img src="${w.cover}" alt="${w.title}, ${w.sub}">`:`<b>${w.title}</b><small>${w.sub}</small>`}</button>`:`<div class="book" style="background:linear-gradient(90deg,#0004,transparent 30%),${w.color}"><b>${w.title}</b><small>${w.sub}</small></div>`).join('')||'<p>No works match.</p>';
  sh.querySelectorAll('button.book').forEach(b=>b.onclick=()=>{const w=L[b.dataset.w];w.fathers?openFathers():openBible(w.open||'genesis/1')})};draw('');$('search').oninput=e=>draw(e.target.value);if(/^#bible/.test(location.hash))openBible(location.hash.slice(7));if(/^#fathers/.test(location.hash))openFathers(location.hash.slice(9))}
 const fb=$('father-body');if(fb&&!fb.dataset.on){fb.dataset.on=1;(async()=>{let L=[],why='';
  try{L=JSON.parse(await getText('fathers/index.json'))}catch{why='The file fathers/index.json was not found. Upload the fathers folder next to chapel.html.'}
  if(!why&&!L.length)why='fathers/index.json is empty. Run tools/build_fathers.py again and check it reports readings written.';
  if(why){fb.innerHTML='<p class="soon">'+why+'</p>';const bt=$('father-next');if(bt)bt.hidden=true;return}
  const n=new Date();let i=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5)%L.length;
  const show=async()=>{try{fb.innerHTML=await getText('fathers/'+L[i].file)}catch{fb.innerHTML='<p class="soon">The file fathers/'+L[i].file+' could not be loaded.</p>'}};
  await show();const bt=$('father-next');if(bt){bt.hidden=L.length<2;bt.onclick=()=>{i=(i+1)%L.length;show()}}})()}
 const rd=$('reading');if(rd&&Y.readings){const n=new Date(),dy=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5),r=Y.readings[dy%Y.readings.length];rd.innerHTML=`<h3>${r.ref}</h3><p>${r.text}</p>`;if(r.passages)loadPassages(r.passages,rd,null,true)}
}

/* ---------- room navigation without reloading ---------- */
let going=false;
const artOf=doc=>{const s=doc.querySelector('.scene');const m=s&&/url\(['"]?([^'")]+)/.exec(s.getAttribute('style')||'');return m&&m[1]};
const preload=src=>new Promise(r=>{if(!src)return r();const i=new Image();i.onload=i.onerror=()=>r();i.src=src;i.decode&&i.decode().then(r,r);setTimeout(r,5000)});
async function go(url,push=true){
 if(going)return;going=true;
 B.classList.add('leaving');
 try{const html=await fetch(url).then(r=>{if(!r.ok)throw 0;return r.text()});
  const doc=new DOMParser().parseFromString(html,'text/html');
  await Promise.all([preload(artOf(doc)),wait(650)]);
  document.querySelectorAll('.scene,main,dialog').forEach(e=>e.remove());
  Object.keys(B.dataset).forEach(k=>delete B.dataset[k]);Object.assign(B.dataset,doc.body.dataset);
  B.prepend(doc.querySelector('.scene'));B.querySelector('.scene').after(cv);
  const mn=document.importNode(doc.querySelector('main'),true);B.insertBefore(mn,keep);
  const dg=doc.querySelector('dialog');if(dg)B.insertBefore(document.importNode(dg,true),keep);
  document.title=doc.title;if(push)history.pushState({},'',url);scrollTo(0,0);init();
 }catch{going=false;location.href=url;return}
 await wait(80);requestAnimationFrame(()=>{B.classList.remove('leaving');going=false});
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||location.protocol==='file:')return;e.preventDefault();go(a.href)});
addEventListener('popstate',()=>go(location.href,false));
addEventListener('pageshow',()=>requestAnimationFrame(()=>B.classList.add('ready')));

TRACKS=(window.YH&&YH.tracks)||{};init();gate();loadMeta();

addEventListener('pointerdown',e=>{if(revealClose&&!e.target.closest('.ribbon,.tab'))revealClose()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&revealClose)revealClose()});

addEventListener('load',()=>setTimeout(()=>['courtyard','quiet-hill','scriptorium','minstrels','great-hall','chapel'].forEach(n=>{new Image().src='assets/img/'+n+'.jpg'}),1200));


/* ---------- content source: Scriptorium API first (if enabled), then files in this repo ---------- */
async function getText(path){
 const S=(window.YH&&YH.source)||{};
 if(S.enabled&&S.api){
  try{const url=S.api.replace(/\/$/,'')+S.pathTemplate.replace('{folder}',S.folder).replace('{path}',path);
   const h={};if(S.key)h[S.keyHeader||'Authorization']=(S.keyPrefix||'')+S.key;
   const r=await fetch(url,{headers:h});
   if(r.ok){const ct=r.headers.get('content-type')||'';if(ct.includes('json')){const j=await r.json();const t=typeof j==='string'?j:(j.content??j.html??j.text??j.body);if(typeof t==='string')return t}else return await r.text()}
  }catch{}
 }
 const r=await fetch(path);if(!r.ok)throw 0;return r.text()}

/* ---------- KJV passages (readings/*.html) ---------- */
async function loadPassages(ids,box,fallbackRef,replace){try{const parts=await Promise.all(ids.map(id=>getText('readings/'+id+'.html')));box.innerHTML=parts.join('')}catch{if(!replace)box.innerHTML='<p class="soon">'+(fallbackRef||'')+' will appear when the site is served from GitHub Pages or a web server.</p>'}}

/* ---------- Bible reader in the Scriptorium (bible/*.html) ---------- */
const BK={};let BOOKS=null,cur=null;
const bookHTML=async s=>BK[s]||(BK[s]=await getText('bible/'+s+'.html'));
const nkey=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function parseRef(q){const m=/^\s*((?:[123]\s*)?[a-z][a-z .]*?)\s*(\d+)?(?:\s*[:.]\s*(\d+))?\s*$/i.exec(q);if(!m)return null;let k=nkey(m[1]);const AL={jn:'john',mt:'matthew',mk:'mark',lk:'luke',rv:'revelation',rev:'revelation',ps:'psalms',psalm:'psalms',song:'songofsolomon',sos:'songofsolomon'};k=AL[k]||k;
 const b=BOOKS.find(b=>nkey(b.name)===k)||BOOKS.find(b=>nkey(b.name).startsWith(k));return b?{b,ch:+m[2]||1,v:+m[3]||0}:null}
async function showChapter(slug,ch,v){const b=BOOKS.find(x=>x.slug===slug);if(!b)return;ch=Math.min(Math.max(1,ch),b.chapters);cur={slug,ch};
 $('r-book').value=slug;$('r-ch').innerHTML=Array.from({length:b.chapters},(_,i)=>`<option value="${i+1}"${i+1===ch?' selected':''}>${i+1}</option>`).join('');
 let h;try{h=await bookHTML(slug)}catch{$('r-text').innerHTML='<p class="soon">The Bible files could not be loaded. Check that the bible folder is uploaded next to this page.</p>';return}
 const t=document.createElement('div');t.innerHTML=h;const sec=t.querySelector('#c'+ch);
 $('r-text').innerHTML=`<h2>${b.name} ${ch}</h2>`+(sec?sec.innerHTML.replace(/<h3>.*?<\/h3>/,''):'');$('r-res').innerHTML='';
 if(v){const e=$('r-text').querySelector('#v'+ch+'-'+v);if(e){e.classList.add('hl');e.scrollIntoView({block:'center'})}}else scrollTo(0,0);
 try{history.replaceState(null,'','#bible/'+slug+'/'+ch+(v?'/'+v:''))}catch{}}
async function openBible(spec){const R=$('reader');if(!R)return;
 if(!BOOKS){try{BOOKS=JSON.parse(await getText('bible/books.json'))}catch{$('shelfpanel').insertAdjacentHTML('beforeend','<p class="soon">The Bible needs the site to be served from GitHub Pages or a web server, and the bible folder uploaded.</p>');return}}
 if(!R.dataset.on){R.dataset.on=1;const bs=$('r-book');bs.innerHTML=['Old Testament','New Testament'].map((g,i)=>`<optgroup label="${g}">${BOOKS.filter(b=>b.ot===!i).map(b=>`<option value="${b.slug}">${b.name}</option>`).join('')}</optgroup>`).join('');
  bs.onchange=()=>showChapter(bs.value,1);$('r-ch').onchange=e=>showChapter(cur.slug,+e.target.value);
  const nav=d=>{const i=BOOKS.findIndex(b=>b.slug===cur.slug),b=BOOKS[i];let c=cur.ch+d;if(c<1){if(i)showChapter(BOOKS[i-1].slug,BOOKS[i-1].chapters);return}if(c>b.chapters){if(i<BOOKS.length-1)showChapter(BOOKS[i+1].slug,1);return}showChapter(cur.slug,c)};
  $('r-prev').onclick=()=>nav(-1);$('r-next').onclick=()=>nav(1);
  $('r-back').onclick=()=>{R.hidden=true;$('shelfpanel').hidden=false;try{history.replaceState(null,'',location.pathname)}catch{}};
  $('r-go').onkeydown=e=>{if(e.key!=='Enter')return;const r=parseRef(e.target.value);if(r)showChapter(r.b.slug,r.ch,r.v);else $('r-res').innerHTML='<p class="soon">Try a reference like “Luke 2:8”.</p>'};
  $('r-find').onkeydown=async e=>{if(e.key!=='Enter')return;const terms=e.target.value.toLowerCase().split(/\s+/).filter(Boolean);if(!terms.length)return;const res=$('r-res'),hits=[];
   for(let i=0;i<BOOKS.length&&hits.length<150;i++){res.innerHTML='<p class="soon">Searching '+BOOKS[i].name+'…</p>';let h;try{h=await bookHTML(BOOKS[i].slug)}catch{break}
    const re=/<span class="v" id="v(\d+)-(\d+)"><sup>\d+<\/sup>(.*?)<\/span>/g;let m;while((m=re.exec(h))){const low=m[3].toLowerCase();if(terms.every(t=>low.includes(t)))hits.push({b:BOOKS[i],c:+m[1],v:+m[2],t:m[3]})}}
   res.innerHTML=hits.length?`<p class="soon">${hits.length>=150?'First 150 verses':hits.length+' verse'+(hits.length>1?'s':'')} found:</p>`+hits.map((x,i)=>`<button class="hit" data-i="${i}"><b>${x.b.name} ${x.c}:${x.v}</b> ${x.t.replace(/&amp;/g,'&')}</button>`).join(''):'<p class="soon">No verses found.</p>';
   res.querySelectorAll('.hit').forEach(b=>b.onclick=()=>{const x=hits[b.dataset.i];showChapter(x.b.slug,x.c,x.v)})}}
 const p=(spec||'genesis/1').split('/');R.hidden=false;$('shelfpanel').hidden=true;showChapter(p[0],+p[1]||1,+p[2]||0)}


/* ---------- Fathers library in the Scriptorium (fathers/*.html) ---------- */
let FL=null;
async function openFathers(id){const P=$('fathersview');if(!P)return;$('shelfpanel').hidden=true;$('reader').hidden=true;P.hidden=false;
 if(!FL){try{FL=JSON.parse(await getText('fathers/index.json'))}catch{FL=null}}
 if(!P.dataset.on){P.dataset.on=1;
  $('f-back').onclick=()=>{P.hidden=true;$('shelfpanel').hidden=false;try{history.replaceState(null,'',location.pathname)}catch{}};
  $('f-find').onkeydown=async e=>{if(e.key!=='Enter'||!FL)return;const terms=e.target.value.toLowerCase().split(/\s+/).filter(Boolean);if(!terms.length)return;const res=$('f-res'),hits=[];
   for(let i=0;i<FL.length;i++){res.innerHTML='<p class="soon">Searching…</p>';let h='';try{h=await getText('fathers/'+FL[i].file)}catch{continue}
    for(const m of h.matchAll(/<p>(.*?)<\/p>/gs)){const t=m[1].replace(/<[^>]+>/g,'');if(terms.every(x=>t.toLowerCase().includes(x)))hits.push({i,t})}}
   res.innerHTML=hits.length?`<p class="soon">${hits.length} passage${hits.length>1?'s':''} found:</p>`+hits.slice(0,60).map((x,k)=>`<button class="hit" data-i="${x.i}"><b>${FL[x.i].author}, ${FL[x.i].title}</b><br>${x.t.slice(0,220)}…</button>`).join(''):'<p class="soon">Nothing found.</p>';
   res.querySelectorAll('.hit').forEach(b=>b.onclick=()=>{res.innerHTML='';showFather(+b.dataset.i)})}}
 if(!FL||!FL.length){$('f-list').innerHTML='';$('f-text').innerHTML='<p class="soon">'+(FL?'fathers/index.json is empty. Run tools/build_fathers.py again.':'The fathers folder was not found. Upload it next to scriptorium.html.')+'</p>';return}
 $('f-list').innerHTML=FL.map((f,i)=>`<button class="hit" data-i="${i}"><b>${f.title}</b><br><small>${f.author}</small></button>`).join('');
 $('f-list').querySelectorAll('.hit').forEach(b=>b.onclick=()=>showFather(+b.dataset.i));
 const k=FL.findIndex(f=>f.id===id);showFather(k<0?0:k)}
async function showFather(i){const f=FL[i];$('f-text').innerHTML='<p class="soon">Loading…</p>';try{$('f-text').innerHTML=await getText('fathers/'+f.file)}catch{$('f-text').innerHTML='<p class="soon">This reading could not be loaded.</p>';return}
 $('f-list').querySelectorAll('.hit').forEach((b,k)=>b.classList.toggle('on',k===i));scrollTo(0,0);try{history.replaceState(null,'','#fathers/'+f.id)}catch{}}
