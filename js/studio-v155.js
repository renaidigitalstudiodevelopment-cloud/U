/* RENAI GVTL Identity Studio V155 — portrait layouts, template studio, stickers and safe project duplication. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const style=document.createElement('style');style.id='renai-v155-studio-style';style.textContent=`
/* Portrait card: use a deliberate vertical composition rather than compressing landscape rules. */
#frontCard.card-vertical,#backCard.card-vertical{box-sizing:border-box;width:min(100%,340px)!important;height:auto!important;aspect-ratio:53.98/85.60!important;max-height:none!important;min-height:0!important;padding:4.2%!important;overflow:hidden!important;}
#frontCard.card-vertical .card-head{height:14%!important;min-height:0!important;display:grid!important;grid-template-columns:28px minmax(0,1fr) 26px!important;gap:7px!important;align-items:center!important;padding:0 0 3%!important;}
#frontCard.card-vertical .logo,#frontCard.card-vertical .logo-fallback{width:27px!important;height:27px!important;min-width:27px!important;}
#frontCard.card-vertical .company{min-width:0!important;max-width:none!important;overflow:hidden!important;}
#frontCard.card-vertical .company strong{display:block!important;font-size:clamp(8px,2.7vw,12px)!important;line-height:1.12!important;letter-spacing:.07em!important;white-space:normal!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .company span{display:block!important;font-size:6px!important;line-height:1.2!important;letter-spacing:.08em!important;white-space:normal!important;}
#frontCard.card-vertical .seal-wrap{min-width:0!important;gap:2px!important;}
#frontCard.card-vertical .seal,#frontCard.card-vertical .seal-img{width:24px!important;height:24px!important;}
#frontCard.card-vertical .front-body{height:78%!important;min-height:0!important;display:grid!important;grid-template-columns:1fr!important;grid-template-rows:minmax(0,35%) minmax(0,1fr)!important;gap:2.5%!important;align-content:start!important;justify-items:center!important;padding:3% 0 0!important;}
#frontCard.card-vertical .portrait-wrap{width:30%!important;height:auto!important;aspect-ratio:3/4!important;max-height:none!important;min-height:0!important;flex:none!important;padding:3px!important;}
#frontCard.card-vertical .identity{width:100%!important;max-width:100%!important;min-width:0!important;padding:0 1%!important;text-align:center!important;overflow:hidden!important;}
#frontCard.card-vertical .eyebrow{font-size:6px!important;line-height:1.2!important;margin:0 0 3px!important;letter-spacing:.16em!important;}
#frontCard.card-vertical .person{font-size:clamp(11px,3.5vw,15px)!important;line-height:1.12!important;overflow-wrap:anywhere!important;margin:0 0 3px!important;}
#frontCard.card-vertical .nickname,#frontCard.card-vertical .role{font-size:clamp(6px,1.9vw,8px)!important;line-height:1.2!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .rule{margin:4px 0!important;}
#frontCard.card-vertical .meta{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;width:100%!important;font-size:6px!important;line-height:1.2!important;text-align:left!important;}
#frontCard.card-vertical .meta>span{min-width:0!important;overflow-wrap:anywhere!important;}
#frontCard.card-vertical .meta>span+span{border-left:1px solid #b99a61!important;padding-left:4px!important;}
#frontCard.card-vertical .meta b{display:block!important;font-size:5px!important;line-height:1.2!important;letter-spacing:.04em!important;}
#frontCard.card-vertical .front-signature{display:flex!important;justify-content:center!important;align-items:center!important;gap:6px!important;max-width:100%!important;margin:5px auto 0!important;}
#frontCard.card-vertical .signature-placeholder{font-size:15px!important;width:72px!important;height:18px!important;}
#frontCard.card-vertical .signature-img{width:72px!important;height:18px!important;object-fit:contain!important;}
#frontCard.card-vertical .front-foot{left:4%!important;right:4%!important;bottom:2.5%!important;font-size:5px!important;line-height:1.2!important;letter-spacing:.04em!important;}
#frontCard.card-vertical .digital-globe{right:3%!important;top:20%!important;width:17%!important;opacity:.45!important;}
#frontCard.card-vertical .side-name,#frontCard.card-vertical .card-code{display:none!important;}
#backCard.card-vertical{padding:4.2%!important;}
#backCard.card-vertical .back-head{height:13%!important;min-height:0!important;padding:0 0 3%!important;}
#backCard.card-vertical .back-title{font-size:clamp(9px,2.7vw,12px)!important;line-height:1.15!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .back-main{height:78%!important;display:flex!important;flex-direction:column!important;gap:5px!important;padding-top:3%!important;min-height:0!important;}
#backCard.card-vertical .details{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;min-height:0!important;}
#backCard.card-vertical .detail{min-width:0!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .detail label{font-size:5px!important;line-height:1.15!important;}
#backCard.card-vertical .detail div{font-size:6px!important;line-height:1.25!important;overflow-wrap:anywhere!important;}
#backCard.card-vertical .qr-box{gap:3px!important;}
#backCard.card-vertical #qr{width:62px!important;}
#backCard.card-vertical .back-foot{bottom:2.5%!important;left:4%!important;right:4%!important;}
#backCard.card-vertical .legal{font-size:5px!important;line-height:1.2!important;}
.renai-v155-template-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0;}
.renai-v155-template{border:1px solid #555b63;border-radius:12px;padding:9px;background:#171a1f;color:#eee;text-align:left;min-width:0;}
.renai-v155-template strong{display:block;font-size:11px;margin-bottom:4px;color:#e5c58b;}
.renai-v155-template span{display:block;font-size:9px;line-height:1.35;color:#b8bdc5;}
.renai-v155-template.active{border-color:#16b88b;box-shadow:0 0 0 2px #16b88b33;}
.renai-v155-preview{height:54px;border-radius:6px;margin-bottom:7px;border:1px solid #bda46e;background:linear-gradient(135deg,#07090d,#24364a 55%,#0b1017);position:relative;overflow:hidden;}
.renai-v155-preview:before{content:'';position:absolute;inset:10% 8%;border:1px solid #d8bc7c66;border-radius:4px;}
.renai-v155-preview:after{content:'';position:absolute;left:12%;top:22%;width:17%;height:56%;border-radius:4px;background:linear-gradient(135deg,#c7a968,#1a2936);box-shadow:25px 0 0 -9px #18a982;}
#frontCard.renai-tpl-02{background:linear-gradient(135deg,#071c22,#0b3940 55%,#061317)!important;border-color:#42d6bd!important;}
#frontCard.renai-tpl-02:before{background:repeating-linear-gradient(0deg,transparent 0 12px,#54dfce12 13px),linear-gradient(120deg,transparent 35%,#41d7c433 36%,transparent 39%)!important;}
#frontCard.renai-tpl-03{background:linear-gradient(145deg,#101018,#29233e 55%,#090910)!important;border-color:#b6a0ff!important;}
#frontCard.renai-tpl-04{background:linear-gradient(145deg,#071b16,#163b2c 52%,#050c09)!important;border-color:#8ac9a0!important;}
#frontCard.renai-tpl-05{background:linear-gradient(145deg,#f0eee7,#d6d0c2 60%,#b8b09e)!important;color:#17191b!important;border-color:#b69b62!important;}
#frontCard.renai-tpl-05 .person,#frontCard.renai-tpl-05 .meta,#frontCard.renai-tpl-05 .company strong{color:#17191b!important;}
#frontCard.renai-tpl-06{background:linear-gradient(145deg,#081a33,#143c70 60%,#050d1c)!important;border-color:#6db4ff!important;}
#frontCard.renai-tpl-07{background:linear-gradient(145deg,#2a160d,#5b3218 55%,#120b07)!important;border-color:#e0a86c!important;}
#frontCard.renai-tpl-08{background:linear-gradient(145deg,#080a0e,#222a32 55%,#050607)!important;border-color:#9ba8b7!important;}
#frontCard.renai-tpl-09{background:linear-gradient(145deg,#21130b,#4b321b 50%,#0d0906)!important;border-color:#e4c47e!important;}
#frontCard.renai-tpl-10{background:linear-gradient(145deg,#10191f,#263b43 50%,#090f13)!important;border-color:#b5d2d8!important;}
#frontCard.renai-tpl-05 .eyebrow,#frontCard.renai-tpl-05 .role,#frontCard.renai-tpl-05 .meta b{color:#795c2b!important;}
.renai-v155-company-stack{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:3px auto 0;max-width:100%;position:relative;z-index:5;}
.renai-v155-company-stack span{font-size:5px;line-height:1.2;padding:2px 4px;border:1px solid currentColor;border-radius:10px;letter-spacing:.06em;overflow-wrap:anywhere;}
.renai-v155-sticker{position:absolute;z-index:20;left:50%;top:50%;transform:translate(-50%,-50%);padding:6px 10px;border:1px solid #f2d58f;border-radius:8px;background:linear-gradient(135deg,#17130c,#49371b);color:#f8dfaa;font:700 10px/1.15 Arial,sans-serif;letter-spacing:.12em;text-align:center;box-shadow:0 2px 10px #0009;max-width:65%;overflow-wrap:anywhere;cursor:move;touch-action:none;}
.renai-v155-sticker.round{border-radius:50%;width:58px;height:58px;display:grid;place-items:center;padding:5px;}
.renai-v155-sticker.minimal{background:#f5f2e9;color:#17191b;border-color:#a88b53;box-shadow:none;}

/* Each preset changes composition as well as color. */
#frontCard.renai-tpl-02 .front-body{grid-template-columns:27% minmax(0,1fr)!important;display:grid!important;align-items:center!important;}
#frontCard.renai-tpl-02 .portrait-wrap{width:100%!important;}
#frontCard.renai-tpl-02 .identity{text-align:left!important;padding-right:17%!important;}
#frontCard.renai-tpl-03 .card-head{justify-content:center!important;text-align:center!important;}
#frontCard.renai-tpl-03 .front-body{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;gap:2%!important;}
#frontCard.renai-tpl-03 .portrait-wrap{width:24%!important;height:auto!important;aspect-ratio:3/4!important;}
#frontCard.renai-tpl-03 .identity{text-align:center!important;padding:0!important;width:100%!important;}
#frontCard.renai-tpl-04 .front-body{grid-template-columns:minmax(0,1fr) 24%!important;display:grid!important;}
#frontCard.renai-tpl-04 .portrait-wrap{grid-column:2;grid-row:1;width:100%!important;}
#frontCard.renai-tpl-04 .identity{grid-column:1;grid-row:1;text-align:left!important;padding:0 2% 0 0!important;}
#frontCard.renai-tpl-05 .front-body{grid-template-columns:20% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-05 .portrait-wrap{width:100%!important;border-radius:2px!important;}
#frontCard.renai-tpl-05 .identity{padding:0 0 0 4%!important;text-align:left!important;}
#frontCard.renai-tpl-06 .card-head{border-bottom:2px solid #6db4ff!important;}
#frontCard.renai-tpl-06 .front-body{grid-template-columns:30% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-06 .portrait-wrap{width:100%!important;border-radius:18px!important;}
#frontCard.renai-tpl-07 .front-body{grid-template-columns:34% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-07 .portrait-wrap{width:100%!important;border:3px double #e0a86c!important;}
#frontCard.renai-tpl-08 .front-body{grid-template-columns:22% minmax(0,1fr)!important;display:grid!important;}
#frontCard.renai-tpl-08 .portrait-wrap{width:100%!important;filter:grayscale(.25);}
#frontCard.renai-tpl-09 .company{max-width:60%!important;}
#frontCard.renai-tpl-09 .renai-v155-company-stack{justify-content:flex-start!important;}
#frontCard.renai-tpl-09 .renai-v155-company-stack span{font-size:6px!important;background:#4b321b66;}
#frontCard.renai-tpl-10 .company{max-width:58%!important;}
#frontCard.renai-tpl-10 .renai-v155-company-stack{justify-content:flex-start!important;gap:2px!important;}
#frontCard.renai-tpl-10 .renai-v155-company-stack span{font-size:5px!important;padding:2px 3px!important;background:#263b4388;}
#frontCard.card-vertical.renai-tpl-02 .front-body,#frontCard.card-vertical.renai-tpl-04 .front-body,#frontCard.card-vertical.renai-tpl-05 .front-body,#frontCard.card-vertical.renai-tpl-06 .front-body,#frontCard.card-vertical.renai-tpl-07 .front-body,#frontCard.card-vertical.renai-tpl-08 .front-body{display:grid!important;grid-template-columns:1fr!important;grid-template-rows:minmax(0,35%) minmax(0,1fr)!important;}
#frontCard.card-vertical.renai-tpl-03 .front-body{display:flex!important;flex-direction:column!important;}
#frontCard.card-vertical.renai-tpl-09 .renai-v155-company-stack,#frontCard.card-vertical.renai-tpl-10 .renai-v155-company-stack{margin-top:4px!important;}
@media(max-width:600px){.renai-v155-template-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}

`;document.head.appendChild(style);
const templates=[
['01','Executive Signature','Hitam dan champagne gold; hierarki eksekutif klasik.',''],
['02','Corporate Tech','Grid digital teal dan garis sirkuit.','renai-tpl-02'],
['03','Royal Violet','Aksen ungu premium dengan komposisi formal.','renai-tpl-03'],
['04','Green Holdings','Identitas grup perusahaan bernuansa emerald.','renai-tpl-04'],
['05','Ivory Minimal','Latar terang, tipografi kontras, tampilan bersih.','renai-tpl-05'],
['06','Blue Authority','Biru korporat dengan karakter institusional.','renai-tpl-06'],
['07','Copper Prestige','Tembaga gelap untuk identitas premium.','renai-tpl-07'],
['08','Graphite Industrial','Abu grafit untuk perusahaan industri.','renai-tpl-08'],
['09','Double Company','Dua identitas perusahaan dalam satu kartu.','renai-tpl-09'],
['10','Triple Company','Tiga identitas perusahaan dalam satu kartu.','renai-tpl-10']
];
function navButton(nav,key,label){if(!nav||nav.querySelector(`[data-page="${key}"]`))return;const b=document.createElement('button');b.type='button';b.dataset.page=key;b.className=nav.classList.contains('editor-nav')?'editor-nav-btn':'';b.innerHTML=nav.classList.contains('editor-nav')?label:`<span class="nav-icon">✦</span><span class="nav-label">${label}</span>`;nav.appendChild(b);}
function makePage(key,title,subtitle,html){const pages=document.querySelector('.editor-pages');if(!pages||pages.querySelector(`[data-page="${key}"]`))return;const s=document.createElement('section');s.className='editor-page';s.dataset.page=key;s.innerHTML=`<div class="page-intro"><h2>${title}</h2><p>${subtitle}</p></div>${html}`;pages.appendChild(s);}
navButton(document.querySelector('.editor-nav'),'templates','Template kartu');navButton(document.querySelector('.editor-nav'),'stickers','Sticker studio');makePage('templates','Template kartu perusahaan','Sepuluh komposisi desain. Pilih template, sesuaikan data, lalu simpan sebagai proyek.','<p class="hint">Template mengubah karakter visual kartu tanpa menghapus data identitas atau aset. Varian dua dan tiga perusahaan menyediakan kolom identitas tambahan.</p><div class="renai-v155-template-grid" id="renaiV155Templates"></div><div class="field"><label>Identitas perusahaan kedua</label><input id="renaiCompanyTwo" maxlength="48" placeholder="Nama perusahaan kedua"></div><div class="field"><label>Identitas perusahaan ketiga</label><input id="renaiCompanyThree" maxlength="48" placeholder="Nama perusahaan ketiga"></div><button type="button" id="renaiApplyCompanyStack">TERAPKAN IDENTITAS PERUSAHAAN</button>');
makePage('stickers','Executive Sticker Studio','Buat label dekoratif untuk kartu bank atau kartu perusahaan.','<div class="field"><label>Teks stiker</label><input id="renaiStickerText" maxlength="30" placeholder="PRIVATE BANKING / EXECUTIVE / VIP"></div><div class="field"><label>Gaya stiker</label><select id="renaiStickerStyle"><option value="premium">Premium gold</option><option value="round">Emblem bulat</option><option value="minimal">Ivory minimal</option></select></div><div class="field"><label>Ukuran</label><input id="renaiStickerSize" type="range" min="7" max="18" value="10"><output id="renaiStickerSizeValue">10 px</output></div><div class="actions"><button type="button" id="renaiAddSticker">PASANG PADA KARTU AKTIF</button><button type="button" class="secondary" id="renaiRemoveStickers">HAPUS STIKER</button></div><p class="hint">Stiker dapat digeser langsung pada preview kartu. Posisi dan desain stiker ikut tersimpan dalam proyek.</p>');
const grid=$('renaiV155Templates');let activeTemplate='01';
function applyTemplate(id){activeTemplate=id;const item=templates.find(t=>t[0]===id);if(!item)return;['frontCard','backCard'].forEach(cid=>{const c=$(cid);if(!c)return;[...c.classList].filter(x=>/^renai-tpl-/.test(x)).forEach(x=>c.classList.remove(x));if(item[3])c.classList.add(item[3]);c.dataset.renaiTemplate=id;});grid?.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.template===id));window.dispatchEvent(new Event('renai:studio-change'));}
templates.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='renai-v155-template';b.dataset.template=t[0];b.innerHTML=`<div class="renai-v155-preview"></div><strong>${t[0]} · ${t[1]}</strong><span>${t[2]}</span>`;b.addEventListener('click',()=>{applyTemplate(t[0]);});grid.appendChild(b);});
function renderCompanyStack(){const names=[$('companyNameInput')?.value,$('renaiCompanyTwo')?.value,$('renaiCompanyThree')?.value].map(x=>(x||'').trim()).filter(Boolean);document.querySelectorAll('#frontCard .renai-v155-company-stack').forEach(x=>x.remove());if(names.length<2)return;const wrap=document.createElement('div');wrap.className='renai-v155-company-stack';names.slice(0,3).forEach(n=>{const span=document.createElement('span');span.textContent=n;wrap.appendChild(span);});const target=$('frontCard')?.querySelector('.identity')||$('frontCard');target?.prepend(wrap);const id=$('frontCard')?.querySelector('.identity');if(id)id.style.paddingTop='2px';window.dispatchEvent(new Event('renai:studio-change'));}
$('renaiApplyCompanyStack')?.addEventListener('click',()=>{renderCompanyStack();if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
function activeCard(){return $('backCard')&&!$('backCard').classList.contains('hidden')?$('backCard'):$('frontCard');}
$('renaiStickerSize')?.addEventListener('input',e=>{if($('renaiStickerSizeValue'))$('renaiStickerSizeValue').textContent=e.target.value+' px';});
$('renaiAddSticker')?.addEventListener('click',()=>{const text=($('renaiStickerText')?.value||'').trim();if(!text){alert('Masukkan teks stiker terlebih dahulu.');return;}const card=activeCard();if(!card)return;const s=document.createElement('div');s.className='renai-v155-sticker '+($('renaiStickerStyle')?.value||'');s.textContent=text.toUpperCase();s.style.fontSize=($('renaiStickerSize')?.value||10)+'px';s.dataset.sticker='1';card.appendChild(s);makeDraggable(s,card);if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
$('renaiRemoveStickers')?.addEventListener('click',()=>{document.querySelectorAll('.renai-v155-sticker').forEach(s=>s.remove());if(typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();});
function makeDraggable(node,root){if(node.dataset.dragReady==='1')return;node.dataset.dragReady='1';let start=null;node.addEventListener('pointerdown',e=>{e.preventDefault();const r=root.getBoundingClientRect(),n=node.getBoundingClientRect();start={x:e.clientX,y:e.clientY,left:(n.left-r.left)/r.width*100,top:(n.top-r.top)/r.height*100};node.setPointerCapture?.(e.pointerId);});node.addEventListener('pointermove',e=>{if(!start)return;const r=root.getBoundingClientRect();const left=Math.max(0,Math.min(100,start.left+(e.clientX-start.x)/r.width*100));const top=Math.max(0,Math.min(100,start.top+(e.clientY-start.y)/r.height*100));node.style.left=left+'%';node.style.top=top+'%';});const end=()=>{if(start&&typeof window.renaiQueueProjectSave==='function')window.renaiQueueProjectSave();start=null;};node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);}
function restoreDecorations(){document.querySelectorAll('#frontCard .renai-v155-sticker,#backCard .renai-v155-sticker').forEach(s=>makeDraggable(s,s.closest('.card')));document.querySelectorAll('#frontCard,#backCard').forEach(c=>{const t=c.dataset.renaiTemplate;if(t)applyTemplate(t);});}
const observer=new MutationObserver(()=>{document.querySelectorAll('.renai-v155-sticker:not([data-drag-ready])').forEach(s=>{const root=s.closest('.card');if(root){s.dataset.dragReady='1';makeDraggable(s,root);}});});['frontCard','backCard'].forEach(id=>$(id)&&observer.observe($(id),{childList:true,subtree:true}));
// Add an explicit duplicate command to each saved project.
const projectListObserver=new MutationObserver(()=>{document.querySelectorAll('.project-card').forEach(card=>{if(card.querySelector('.renai-v155-duplicate'))return;const actions=card.querySelector('.actions');if(!actions)return;const b=document.createElement('button');b.type='button';b.className='secondary renai-v155-duplicate';b.textContent='SALIN PROYEK';actions.appendChild(b);});});const projectList=$('projectList');if(projectList)projectListObserver.observe(projectList,{childList:true,subtree:true});
document.addEventListener('click',async e=>{const b=e.target.closest('.renai-v155-duplicate');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const card=b.closest('.project-card'),title=card?.querySelector('strong')?.textContent||'Proyek';const all=await readProjects().catch(()=>[]);const rec=all.find(p=>p.id===card?.dataset.projectId)||all.find(p=>p.name===title);if(!rec)return;const name=prompt('Nama salinan proyek:',title+' - Salinan');if(!name||!name.trim())return;try{const copy={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:name.trim(),data:JSON.parse(JSON.stringify(rec.data)),updated:Date.now(),forkedFrom:rec.id};await putProject(copy);if(window.renaiActivateProjectCopy)await window.renaiActivateProjectCopy(copy);alert('Salinan dibuat dan sekarang aktif. Proyek asal tetap tersimpan.');}catch(err){alert('Gagal menyalin proyek: '+(err.message||'kesalahan penyimpanan'));}},true);
// Capture old-project rename as "save as new project"; original record is never renamed or deleted.
document.addEventListener('click',async e=>{const b=e.target.closest('.project-card .actions button');if(!b)return;const label=(b.textContent||'').trim().toUpperCase();if(label!=='GANTI NAMA')return;e.preventDefault();e.stopImmediatePropagation();const card=b.closest('.project-card'),title=card?.querySelector('strong')?.textContent||'Proyek';const all=await readProjects().catch(()=>[]);const rec=all.find(p=>p.id===card?.dataset.projectId)||all.find(p=>p.name===title);if(!rec)return;const name=prompt(rec.forkedFrom?'Nama proyek kerja:':'Nama untuk salinan proyek baru:',title+(rec.forkedFrom?'':' - Salinan'));if(!name||!name.trim())return;try{const activeId=localStorage.getItem('renai-active-project-v151');if(rec.forkedFrom){rec.name=name.trim();rec.updated=Date.now();if(rec.id===activeId)rec.data=await captureCurrentSnapshot(rec.data);await putProject(rec);if($('projectName'))$('projectName').value=rec.name;if(card?.querySelector('strong'))card.querySelector('strong').textContent=rec.name;window.renaiRefreshProjects?.();alert('Nama salinan kerja diperbarui. Proyek asal tetap dipertahankan.');return;}let data=rec.data;if(rec.id===activeId){await new Promise(r=>setTimeout(r,150));data=await captureCurrentSnapshot(rec.data);}const copy={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:name.trim(),data:JSON.parse(JSON.stringify(data)),updated:Date.now(),forkedFrom:rec.id};await putProject(copy);if(window.renaiActivateProjectCopy)await window.renaiActivateProjectCopy(copy);alert('Salinan proyek baru dibuat dan diaktifkan. Proyek asal tetap dipertahankan.');}catch(err){console.error(err);alert('Salinan proyek gagal dibuat: '+(err.message||'kesalahan penyimpanan'));}},true);
function openDb(){return new Promise((resolve,reject)=>{const q=indexedDB.open('renai-gvtl-projects-v151',1);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});}
async function readProjects(){const db=await openDb();return new Promise((resolve,reject)=>{const q=db.transaction('projects','readonly').objectStore('projects').getAll();q.onsuccess=()=>resolve(q.result||[]);q.onerror=()=>reject(q.error);});}
async function putProject(p){const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('projects','readwrite');tx.objectStore('projects').put(p);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
async function captureCurrentSnapshot(fallback){const s=JSON.parse(JSON.stringify(fallback||{}));s.cards=s.cards||{};['frontCard','backCard'].forEach(id=>{const c=$(id);if(c)s.cards[id]={html:c.innerHTML,className:c.className,style:c.getAttribute('style')||''};});s.inputs=s.inputs||{};s.controls=s.controls||{};document.querySelectorAll('.editor-page input,.editor-page select,.editor-page textarea').forEach(el=>{if(el.id&&el.type!=='file')s.controls[el.id]=el.type==='checkbox'?el.checked:el.value;});try{s.layout=JSON.parse(localStorage.getItem('renai-v132-object-transform')||'{}');}catch(_){}s.savedAt=Date.now();return s;}
window.addEventListener('load',()=>{setTimeout(()=>{restoreDecorations();const front=$('frontCard');if(front?.dataset.renaiTemplate)applyTemplate(front.dataset.renaiTemplate);},600);});
})();
