/* RENAI GVTL Identity Studio V156 — responsive shell, mobile navigation and home dashboard. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.id='renai-v156-responsive-style';style.textContent=`
:root{--renai-v156-cyan:#27c5d5;--renai-v156-green:#12b98b;--renai-v156-nav:72px}
/* Shared responsive shell */
.app{width:100%;max-width:1440px;margin-inline:auto}
.layout,.preview,aside.panel,.editor-pages,.editor-page{min-width:0}
.editor-nav{grid-template-columns:repeat(3,minmax(0,1fr))!important}
.editor-nav-btn{min-width:0;white-space:normal;overflow-wrap:anywhere}
/* Brand home */
.renai-home{display:grid;gap:14px}
.renai-home-hero{position:relative;overflow:hidden;border:1px solid #286b70;border-radius:18px;padding:22px;background:radial-gradient(ellipse at 90% 0%,#0d777255,transparent 45%),linear-gradient(135deg,#101c25,#101d20 55%,#101216);}
.renai-home-hero:after{content:'RG';position:absolute;right:12px;bottom:-34px;font-size:120px;font-weight:900;letter-spacing:-.12em;color:#4de0ce0d;pointer-events:none}
.renai-home-kicker{font-size:10px;letter-spacing:.22em;color:#45d4c2;font-weight:800}
.renai-home-hero h2{font-size:clamp(22px,4vw,34px)!important;line-height:1.1;margin:10px 0 7px!important;color:#f4f0e8!important;letter-spacing:.04em!important}
.renai-home-hero p{max-width:580px;color:#aab8bd;font-size:12px;line-height:1.6;margin:0}
.renai-home-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:17px}
.renai-home-actions button{min-height:46px!important;white-space:normal}
.renai-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.renai-home-tile{display:flex;flex-direction:column;gap:6px;text-align:left;min-height:94px;padding:13px!important;background:#1a2229!important;color:#e8edf0!important;border:1px solid #35434c!important;border-radius:13px!important;letter-spacing:0!important}
.renai-home-tile .tile-icon{font-size:20px;color:#44d0c1}
.renai-home-tile strong{font-size:12px}.renai-home-tile small{font-size:10px;color:#9eabb3;line-height:1.4;font-weight:400}
.renai-home-section-title{font-size:11px;letter-spacing:.16em;color:#55cfc5;font-weight:800;margin:4px 0 0}
.renai-home-recent{border:1px solid #343e45;background:#151a1f;border-radius:13px;padding:13px}
.renai-home-recent .project-card{margin-top:8px}
/* Mobile bottom bar: five stable destinations plus a full-screen menu for every page. */
.renai-bottom-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important}
.renai-bottom-nav button{min-width:0!important;overflow:hidden}
.renai-bottom-nav .nav-label{display:block;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.renai-menu-sheet{position:fixed;inset:0;z-index:10020;display:none;align-items:flex-end;background:#0009;backdrop-filter:blur(5px)}
.renai-menu-sheet.open{display:flex}
.renai-menu-card{width:100%;max-height:min(82dvh,720px);overflow:auto;padding:18px 15px calc(18px + env(safe-area-inset-bottom));background:#151a20;border:1px solid #3a4b53;border-radius:20px 20px 0 0;box-shadow:0 -15px 50px #0009}
.renai-menu-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.renai-menu-head strong{font-size:13px;letter-spacing:.15em;color:#59d7c9}
.renai-menu-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.renai-menu-grid button{min-height:52px!important;text-align:left;background:#202831!important;color:#e6edf1!important;border:1px solid #3c4a53!important;letter-spacing:0!important;white-space:normal}
.renai-menu-grid button span{display:block;font-size:10px;color:#9baab2;font-weight:400;margin-top:3px}
/* Loading screen */
.renai-v156-loader{position:fixed;inset:0;z-index:20000;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 40%,#17353b,#080c12 68%);opacity:1;visibility:visible;transition:opacity .28s ease,visibility .28s ease}
.renai-v156-loader.done{opacity:0;visibility:hidden;pointer-events:none}
.renai-loader-inner{text-align:center;padding:24px}
.renai-loader-mark{width:64px;height:64px;margin:0 auto 16px;border:1px solid #4bd6c4;border-radius:18px;display:grid;place-items:center;color:#62e4d3;font-weight:900;font-size:22px;box-shadow:0 0 35px #22c8ad30}
.renai-loader-title{font-size:12px;letter-spacing:.22em;color:#edf6f3;font-weight:800}
.renai-loader-caption{font-size:10px;color:#8fa7a8;margin-top:8px}
.renai-loader-bar{width:150px;height:2px;background:#283d42;margin:17px auto 0;overflow:hidden}
.renai-loader-bar:after{content:'';display:block;width:40%;height:100%;background:#4dd9c4;animation:renaiLoad 1s ease-in-out infinite alternate}
@keyframes renaiLoad{from{transform:translateX(-5%)}to{transform:translateX(155%)}}
@media(max-width:899px){
 :root{--renai-nav:70px}
 html,body{width:100%;max-width:100%;overflow-x:hidden!important}
 .app{max-width:none!important}
 .layout{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(0,1fr)!important}
 .preview{min-width:0!important}
 .stage{width:100%!important}
 aside.panel{min-width:0!important}
 .editor-pages{width:100%!important;max-width:100%!important}
 .editor-page{width:100%!important;max-width:100%!important;overflow-wrap:anywhere}
 .editor-page input,.editor-page select,.editor-page textarea{max-width:100%!important}
 .editor-page .actions{display:flex;flex-wrap:wrap}
 .editor-page .actions button{flex:1 1 145px;max-width:100%}
 .renai-home-hero{padding:18px 15px}
 .renai-home-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .renai-home-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
 .renai-bottom-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important;height:calc(var(--renai-nav) + env(safe-area-inset-bottom))!important;padding:5px 6px calc(5px + env(safe-area-inset-bottom))!important}
 .renai-bottom-nav button{min-height:0!important;height:100%!important;padding:3px 2px!important;font-size:9px!important}
 .renai-bottom-nav .nav-icon{font-size:19px!important}
}
@media(max-width:380px){.renai-home-grid{grid-template-columns:1fr}.renai-menu-grid{grid-template-columns:1fr}.renai-home-actions button{font-size:11px!important;padding:10px 7px!important}}
@media(min-width:900px){
 .renai-home-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .renai-menu-sheet{display:none!important}
}
@media(prefers-reduced-motion:reduce){.renai-v156-loader,.renai-loader-bar:after{animation:none!important;transition:none!important}}
`;
document.head.appendChild(style);
// Add a dedicated branded home page without removing existing editor sections.
const pages=document.querySelector('.editor-pages');
if(pages&&!pages.querySelector('[data-page="home"]')){
 const home=document.createElement('section');home.className='editor-page';home.dataset.page='home';
 home.innerHTML=`<div class="renai-home">
 <div class="renai-home-hero"><div class="renai-home-kicker">RENAI GVTL · DIGITAL IDENTITY SYSTEM</div><h2>Identity Studio</h2><p>Ruang kerja terpadu untuk merancang identitas perusahaan, mengelola proyek kartu, membuat stiker eksekutif, dan menyiapkan hasil cetak.</p><div class="renai-home-actions"><button type="button" data-home-action="new">＋ BUAT PROYEK BARU</button><button type="button" class="secondary" data-home-page="projects">BUKA PROJECT CENTER</button></div></div>
 <div class="renai-home-section-title">WORKSPACE</div><div class="renai-home-grid">
 <button class="renai-home-tile" data-home-page="company"><span class="tile-icon">▦</span><strong>Identitas perusahaan</strong><small>Profil organisasi dan informasi penerbit.</small></button>
 <button class="renai-home-tile" data-home-page="identity"><span class="tile-icon">♙</span><strong>Data pemegang</strong><small>Nama, jabatan, foto, dan informasi identitas.</small></button>
 <button class="renai-home-tile" data-home-page="design"><span class="tile-icon">◇</span><strong>Design Studio</strong><small>Layout kartu depan, belakang, dan elemen.</small></button>
 <button class="renai-home-tile" data-home-page="templates"><span class="tile-icon">▧</span><strong>Template Gallery</strong><small>Sepuluh varian komposisi kartu.</small></button>
 <button class="renai-home-tile" data-home-page="stickers"><span class="tile-icon">✦</span><strong>Sticker Studio</strong><small>Stiker dekoratif eksekutif.</small></button>
 <button class="renai-home-tile" data-home-page="export"><span class="tile-icon">▤</span><strong>Export & Print</strong><small>PNG, JPG, dan persiapan PDF.</small></button>
 </div><div class="renai-home-section-title">PROJECT ACTIVITY</div><div class="renai-home-recent"><strong>Proyek tersimpan</strong><div id="renaiHomeRecent" class="hint">Buka Project Center untuk melihat dan mengelola semua proyek.</div><button type="button" class="secondary" data-home-page="projects">LIHAT SEMUA PROYEK</button></div>
 </div>`;
 pages.insertBefore(home,pages.firstChild);
}
// Desktop navigation keeps every destination visible in a compact, adaptive grid.
const deskNav=document.querySelector('.editor-nav');
if(deskNav&&!deskNav.querySelector('[data-page="home"]')){
 const b=document.createElement('button');b.type='button';b.className='editor-nav-btn';b.dataset.page='home';b.textContent='Beranda';deskNav.insertBefore(b,deskNav.firstChild);
}
// Replace the cramped phone tab strip with five primary destinations and an all-pages menu.
const bottom=document.querySelector('.renai-bottom-nav');
if(bottom){
 bottom.innerHTML=`<button type="button" data-page="home" class="active"><span class="nav-icon">⌂</span><span class="nav-label">Beranda</span></button>
 <button type="button" data-page="design"><span class="nav-icon">◇</span><span class="nav-label">Desain</span></button>
 <button type="button" data-page="templates"><span class="nav-icon">▧</span><span class="nav-label">Template</span></button>
 <button type="button" data-page="projects"><span class="nav-icon">▣</span><span class="nav-label">Proyek</span></button>
 <button type="button" data-menu-open="1"><span class="nav-icon">☰</span><span class="nav-label">Menu</span></button>`;
}
// Existing delegated navigation handler listens on this nav element; new buttons keep the same data-page contract.
const menu=document.createElement('div');menu.className='renai-menu-sheet';menu.id='renaiV156Menu';menu.innerHTML=`<div class="renai-menu-card" role="dialog" aria-modal="true" aria-label="Menu aplikasi"><div class="renai-menu-head"><strong>RENAI GVTL · MENU</strong><button type="button" class="secondary" data-menu-close>✕ TUTUP</button></div><div class="renai-menu-grid">
 <button data-menu-page="home">⌂ Beranda<span>Dashboard utama</span></button><button data-menu-page="company">▦ Perusahaan<span>Profil organisasi</span></button><button data-menu-page="identity">♙ Identitas<span>Data pemegang kartu</span></button><button data-menu-page="appearance">◉ Tampilan<span>Foto, warna, dan aset</span></button><button data-menu-page="design">◇ Desain kartu<span>Layout dan elemen</span></button><button data-menu-page="templates">▧ Template kartu<span>Sepuluh varian desain</span></button><button data-menu-page="stickers">✦ Sticker studio<span>Stiker eksekutif</span></button><button data-menu-page="export">▤ Cetak & ekspor<span>PNG, JPG, PDF</span></button><button data-menu-page="projects">▣ Project center<span>Simpan dan salin proyek</span></button><button data-menu-page="privacy">⚙ Pengaturan<span>Keamanan dan data</span></button>
 </div></div>`;
document.body.appendChild(menu);
function navigate(key){const target=deskNav?.querySelector(`[data-page="${key}"]`);if(target)target.click();else{document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page===key));document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===key));}menu.classList.remove('open');}
bottom?.addEventListener('click',e=>{const open=e.target.closest('[data-menu-open]');if(open){menu.classList.add('open');return;}});
menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('[data-menu-close]')){menu.classList.remove('open');return;}const b=e.target.closest('[data-menu-page]');if(b)navigate(b.dataset.menuPage);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-home-page]');if(b)navigate(b.dataset.homePage);const n=e.target.closest('[data-home-action="new"]');if(n){menu.classList.remove('open');$('newProjectBtn')?.click();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.classList.remove('open');});
// Make home the initial landing page; preserve all existing project data and current editor state.
const activateHome=()=>{if(!pages)return;document.querySelectorAll('.editor-page').forEach(p=>p.classList.toggle('active',p.dataset.page==='home'));document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page==='home'));};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',activateHome,{once:true});else activateHome();
// Render recent project names from the existing project workspace without opening or changing them.
async function renderRecent(){try{const db=indexedDB.open('renai-gvtl-projects-v151',1);db.onsuccess=()=>{const d=db.result;if(!d.objectStoreNames.contains('projects'))return;const q=d.transaction('projects','readonly').objectStore('projects').getAll();q.onsuccess=()=>{const target=$('renaiHomeRecent');if(!target)return;const list=(q.result||[]).sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,3);if(!list.length){target.textContent='Belum ada proyek tersimpan.';return;}target.innerHTML='';list.forEach(p=>{const row=document.createElement('div');row.className='project-card';const name=document.createElement('strong');name.textContent=p.name||'Proyek tanpa nama';const date=document.createElement('small');date.textContent=p.updated?new Date(p.updated).toLocaleString('id-ID'):'Tersimpan';row.append(name,date);target.appendChild(row);});};};}catch(_){}}
window.addEventListener('load',renderRecent,{once:true});
// Branded startup loader; waits for project restore and fonts where available.
const loader=document.createElement('div');loader.className='renai-v156-loader';loader.id='renaiV156Loader';loader.innerHTML='<div class="renai-loader-inner"><div class="renai-loader-mark">RG</div><div class="renai-loader-title">RENAI GVTL</div><div class="renai-loader-caption">IDENTITY STUDIO · MENYIAPKAN WORKSPACE</div><div class="renai-loader-bar"></div></div>';document.body.appendChild(loader);
const finish=async()=>{try{await Promise.race([window.renaiProjectReady||Promise.resolve(),new Promise(r=>setTimeout(r,6500))]);if(document.fonts?.ready)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))]);}catch(_){}setTimeout(()=>loader.classList.add('done'),180);};
if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});
})();
