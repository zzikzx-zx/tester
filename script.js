document.documentElement.classList.add('js');
// PASTE link lagu Hannah Montana dari Spotify di sini (Spotify > lagu > Share > Copy link)
// contoh: "https://open.spotify.com/track/XXXXXXXXXXXXXXXXXXXXXX"
const SPOTIFY_URL="https://music.youtube.com/watch?v=FMs5j-EWd58";
const MUSIC_SRC="hannahmontana.mp3"; // isi dengan link mp3 lagu (mis. "musik.mp3")
const START_DAY=4, DAYS=31, HEART_DATE=1; // 1 Agustus; START_DAY: 0=Min ... 4=Kam (sesuai video)
const g=document.getElementById('calg');
'SMTWTFS'.split('').forEach(d=>g.insertAdjacentHTML('beforeend','<span class="hd">'+d+'</span>'));
for(let i=0;i<START_DAY;i++)g.insertAdjacentHTML('beforeend','<span></span>');
for(let d=1;d<=DAYS;d++)g.insertAdjacentHTML('beforeend','<span'+(d===HEART_DATE?' class="hl"':'')+'>'+(d===HEART_DATE?'<svg viewBox="0 0 40 36"><path d="M20 33C6 24 2 15 4 9 6 3 14 2 20 9 26 2 34 3 36 9 38 15 34 24 20 33Z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>':'')+d+'</span>');
function split(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;f.appendChild(s)});c.replaceWith(f)}else split(c)})}
function type(el){if(el._d)return;el._d=1;const cs=el.querySelectorAll('.ch');const step=Math.max(14,Math.min(45,1800/cs.length));let i=0;const t=setInterval(()=>{cs[i++]?.classList.add('v');if(i>=cs.length)clearInterval(t)},step)}
const t0=document.getElementById('t0');split(t0);type(t0);
const els=[...document.querySelectorAll('[data-t]')];els.forEach(split);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){type(e.target);io.unobserve(e.target)}}),{threshold:.35});
const au=document.getElementById('au'),pl=document.getElementById('pl');
function toggle(){if(!MUSIC_SRC)return;if(!au.src)au.src=MUSIC_SRC;au.paused?au.play():au.pause()}
au.onplay=()=>pl.textContent='❚❚';au.onpause=()=>pl.textContent='▶';pl.onclick=toggle;
let opened=false;
function burst(){const cv=document.getElementById('cover');for(let i=0;i<18;i++){const e=document.createElement('span');e.className='hrt';e.textContent=['💗','🎀','✨','💖'][i%4];e.style.setProperty('--x',(Math.random()*280-140)+'px');e.style.setProperty('--y',(-Math.random()*260-40)+'px');e.style.left='50%';e.style.top='46%';cv.appendChild(e)}}
function openGift(){if(opened)return;opened=true;const cv=document.getElementById('cover');cv.classList.add('opening');burst();
setTimeout(()=>{cv.classList.add('off');document.getElementById('main').classList.add('on');scrollTo(0,0);els.forEach(e=>io.observe(e));pops.forEach(p=>io2.observe(p));if(MUSIC_SRC&&!au.src){au.src=MUSIC_SRC;au.play().catch(()=>{})}},900)}
window.openGift=openGift;
document.getElementById('cover').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')openGift()});
// player Spotify asli (sama kayak di video)
(function(){const m=SPOTIFY_URL.match(/track\/([A-Za-z0-9]+)/);if(!m)return;
const f=document.createElement('iframe');f.className='sp-frame';f.height='80';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';f.loading='lazy';
f.src='https://open.spotify.com/embed/track/'+m[1]+'?utm_source=generator&theme=0';
const p=document.querySelector('.player');if(p)p.replaceWith(f)})();
// munculin stiker/kartu pelan-pelan pas di-scroll
const pops=document.querySelectorAll('.hfr,.cloud,.env,.sign,.mir,.grid,.pap,.cl-ov,.big,.calwrap,.music');
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.15});


// failsafe: kalau ada yang belum muncul, paksa tampil
setTimeout(()=>{if(opened)pops.forEach(p=>p.classList.add('in'))},9000);document.getElementById('cover').addEventListener('click',()=>setTimeout(()=>pops.forEach(p=>p.classList.add('in')),10000));
