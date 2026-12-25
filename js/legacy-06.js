
(()=>{
 const $=id=>document.getElementById(id);
 const select=$('layoutTarget');
 const grid=$('renaiObjectGrid');
 if(!select||!grid)return;
 const targetMap={
  'identity':'#frontCard .identity',
  'phone':'#frontCard #frontPhone',
  'birth-date':'#frontCard #frontBirthDate',
  'front-status':'#frontCard #frontStatus',
  'back-status':'#backCard #backStatus',
  'back-phone-personal':'#backCard .phone-personal',
  'back-phone-company':'#backCard .phone-company',
  'back-address':'#backCard .address-detail',
  'back-email':'#backCard .email-personal, #backCard .email-company',
  'back-validity':'#backCard .validity-detail',
  'portrait-wrap' :'#frontCard .portrait-wrap',
  'company':'#frontCard .company',
  'logo':'#frontCard .logo:not(.hidden), #frontCard .logo-fallback:not(.hidden)',
  'seal-wrap':'#frontCard .seal-wrap',
  'digital-globe':'#frontCard .digital-globe',
  'front-foot':'#frontCard .front-foot',
  'front-signature':'#frontCard .front-signature',
  'side-name':'#frontCard .side-name',
  'executive-stamp':'#frontCard .executive-stamp',
  'back-main':'#backCard .back-main',
  'back-head':'#backCard .back-head',
  'back-foot':'#backCard .back-foot',
  'back-emblem':'#backCard .emblem-slot',
  'back-code':'#backCard .card-code',
  'back-sample':'#backCard .back-sample-mark',
  'qr-box':'#backCard .qr-box'
 };
 const labels={
  identity:'Identitas · kelompok nama, jabatan, dan informasi utama',
  phone:'Telepon pribadi · nomor dapat diedit',
  'birth-date':'Tanggal lahir · teks dapat diedit',
  'front-status':'Status perusahaan · sisi depan',
  'back-status':'Status perusahaan · sisi belakang',
  'back-phone-personal':'Telepon pribadi · sisi belakang',
  'back-phone-company':'Telepon perusahaan · sisi belakang',
  'back-address':'Alamat perusahaan · sisi belakang',
  'back-email':'Email perusahaan dan pribadi · sisi belakang',
  'back-validity':'Masa berlaku · sisi belakang',
  'portrait-wrap':'Foto portrait',
  company:'Identitas perusahaan',
  logo:'Logo perusahaan',
  'seal-wrap':'Emblem kanan atas',
  'digital-globe':'Globe digital',
  'front-foot':'Footer kartu',
  'front-signature':'Tanda tangan · satu kelompok',
  'side-name':'Nama sisi · teks terpisah',
  'executive-stamp':'Stempel eksekutif',
  'back-main':'Isi belakang · satu kelompok',
  'back-head':'Header belakang · satu kelompok',
  'back-foot':'Footer belakang · satu kelompok',
  'back-emblem':'Emblem belakang',
  'back-code':'Kode kartu belakang',
  'back-sample':'Watermark belakang',
  'qr-box':'QR Code'
 };
 const storeKey='renai-v132-object-transform';
 let layout={};
 try{layout=JSON.parse(localStorage.getItem(storeKey)||'{}')||{}}catch(_){}
 let chosen=targetMap[select.value]?select.value:'identity';
 function nodes(key){try{return [...document.querySelectorAll(targetMap[key]||'')].filter(el=>!el.classList.contains('hidden'))}catch(_){return []}}window.renaiSelectedLayoutNodes=nodes;
 function clearMarks(){
  document.querySelectorAll('.renai-object-selected').forEach(el=>el.classList.remove('renai-object-selected'));
 }
 function paint(key){
  const v=layout[key]||{x:0,y:0,scale:100};
  nodes(key).forEach(el=>{
   el.style.translate=`${Number(v.x)||0}px ${Number(v.y)||0}px`;
   el.style.scale=String((Number(v.scale)||100)/100);
   el.style.transformOrigin='center center';
   if(!el.dataset.renaiBaseFontSize)el.dataset.renaiBaseFontSize=String(parseFloat(getComputedStyle(el).fontSize)||14);
   const fs=Number(v.fontScale)||100;
   el.style.fontSize=(Number(el.dataset.renaiBaseFontSize)*fs/100)+'px';
  });
 }
 function paintAll(){Object.keys(targetMap).forEach(paint)}
 function syncControls(){
  const v=layout[chosen]||{x:0,y:0,scale:100};
  [['layoutScale','scale'],['layoutX','x'],['layoutY','y'],['layoutFontScale','fontScale']].forEach(([id,k])=>{
   const el=$(id);if(!el)return;
   el.value=v[k]??(k==='scale'?100:0);
   const out=$(id+'Value');if(out)out.textContent=(k==='scale'||k==='fontScale')?el.value+'%':el.value+' px';
  });
  clearMarks();
  nodes(chosen).forEach(el=>el.classList.add('renai-object-selected'));
  grid.querySelectorAll('[data-object]').forEach(btn=>{
   const active=btn.dataset.object===chosen;
   btn.classList.toggle('active',active);
   btn.setAttribute('aria-pressed',String(active));
  });
  const editField=$('layoutObjectText');
  const editSources={'phone':'personalPhone','birth-date':'birthDateInput','front-status':'statusInput','back-status':'statusInput','back-phone-personal':'personalPhone','back-phone-company':'companyPhone','back-address':'addressInput','back-email':'personalEmail','back-validity':'startDate'};
  const editTargets={'phone':'frontPhone','birth-date':'frontBirthDate','front-status':'frontStatus','back-status':'backStatus','back-phone-personal':'backPersonalPhone','back-phone-company':'backCompanyPhone','back-address':'backAddress','back-email':'backPersonalEmail','back-validity':'backValidity'};
  const sourceId=editSources[chosen];
  if(editField){editField.disabled=!sourceId;editField.value=sourceId?($(sourceId)?.value||''):'';editField.placeholder=sourceId?'Ubah teks untuk objek terpilih':'Objek ini tidak memiliki teks langsung untuk diedit';}
  const oldPhone=$('layoutPhoneText');if(oldPhone){oldPhone.disabled=chosen!=='phone';oldPhone.value=chosen==='phone'?($('personalPhone')?.value||''):'';}
  const status=$('renaiSelectedStatus');
  if(status)status.textContent='Objek aktif: '+(labels[chosen]||chosen);
 }
 function save(){try{localStorage.setItem(storeKey,JSON.stringify(layout))}catch(_){}}
 window.renaiApplyObjectLayout=function(next){layout=next&&typeof next==='object'?JSON.parse(JSON.stringify(next)):{};save();paintAll();syncControls();};
 window.renaiReadObjectLayout=function(){return JSON.parse(JSON.stringify(layout||{}));};
 function setChosen(key){
  if(!targetMap[key])return;
  chosen=key;select.value=key;syncControls();
 }
 grid.addEventListener('click',e=>{
  const btn=e.target.closest('[data-object]');
  if(!btn)return;
  setChosen(btn.dataset.object);
 });
 select.addEventListener('change',()=>setChosen(select.value));
 [['layoutScale','scale'],['layoutX','x'],['layoutY','y'],['layoutFontScale','fontScale']].forEach(([id,k])=>{
  $(id)?.addEventListener('input',e=>{
   layout[chosen]=layout[chosen]||{x:0,y:0,scale:100};
   if(layout[chosen].locked){syncControls();return;}
   layout[chosen][k]=Number(e.target.value);
   const out=$(id+'Value');if(out)out.textContent=(k==='scale'||k==='fontScale')?e.target.value+'%':e.target.value+' px';
   paint(chosen);save();
  });
 });
 $('resetLayoutControls')?.addEventListener('click',()=>{
  layout[chosen]={x:0,y:0,scale:100,fontScale:100};paint(chosen);syncControls();save();
 });
 $('resetAllLayoutControls')?.addEventListener('click',()=>{
  if(!confirm('Reset SEMUA tata letak pada kartu depan dan belakang? Semua posisi dan ukuran objek dikembalikan ke nilai awal. Data identitas, foto, logo, dan desain latar tidak dihapus.'))return;
  layout={};Object.keys(targetMap).forEach(key=>{layout[key]={x:0,y:0,scale:100,fontScale:100};});
  Object.keys(targetMap).forEach(paint);
  // Reset global typography and brightness as part of the full layout reset.
  ['frontFontScale','backFontScale','ownerNameFontScale','frontFontBrightness','backFontBrightness'].forEach(id=>{const el=$(id);if(el){el.value=100;el.dispatchEvent(new Event('input',{bubbles:true}));}});
  // Reset background brightness sliders to their original neutral setting too.
  ['frontBgBrightness','backBgBrightness'].forEach(id=>{const el=$(id);if(el){el.value=72;el.dispatchEvent(new Event('input',{bubbles:true}));}});
  syncControls();save();
 });
 // No freehand canvas drag: selection buttons + precise controls prevent accidental
 // selection of the identity group while the user is trying to resize a photo.
 paintAll();
 syncControls();
 $('layoutObjectText')?.addEventListener('input',e=>{
  const sourceIds={'phone':'personalPhone','birth-date':'birthDateInput','front-status':'statusInput','back-status':'statusInput','back-phone-personal':'personalPhone','back-phone-company':'companyPhone','back-address':'addressInput','back-email':'personalEmail','back-validity':'startDate'};
  const targetIds={'phone':['frontPhone'],'birth-date':['frontBirthDate'],'front-status':['frontStatus','backStatus'],'back-status':['backStatus','frontStatus'],'back-phone-personal':['backPersonalPhone'],'back-phone-company':['backCompanyPhone'],'back-address':['backAddress'],'back-email':['backPersonalEmail'],'back-validity':['backValidity']};
  const source=$(sourceIds[chosen]||'');if(!source)return;
  source.value=e.target.value;source.dispatchEvent(new Event('input',{bubbles:true}));source.dispatchEvent(new Event('change',{bubbles:true}));
  (targetIds[chosen]||[]).forEach(id=>{const target=$(id);if(target)target.textContent=e.target.value;});
  if(chosen==='front-status'){const back=$('backStatus');if(back)back.textContent=e.target.value;}
  if(chosen==='back-status'){const front=$('frontStatus');if(front)front.textContent=e.target.value;}
  const oldPhone=$('layoutPhoneText');if(oldPhone&&chosen==='phone')oldPhone.value=e.target.value;
  save();
 });
 $('layoutPhoneText')?.addEventListener('input',e=>{if(chosen==='phone'){$('layoutObjectText').value=e.target.value;$('layoutObjectText').dispatchEvent(new Event('input',{bubbles:true}));}});
 // PNG export uses html2canvas at exact CR80 pixel dimensions (300 dpi).
 async function exportCard(which){
  const btn=$(which==='front'?'pngFrontBtn':'pngBackBtn');const card=$(which==='front'?'frontCard':'backCard');if(!card)return;
  const old=btn?.textContent;if(btn){btn.disabled=true;btn.textContent='MENYIAPKAN PNG…'}
  try{
   if(!window.html2canvas)throw new Error('Library ekspor gambar belum termuat. Pastikan internet aktif, lalu muat ulang halaman.');
   if(document.fonts?.ready)await document.fonts.ready;
   const imgs=[...card.querySelectorAll('img')];await Promise.all(imgs.map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve()));
   const r=card.getBoundingClientRect();const vertical=card.classList.contains('card-vertical');const outW=vertical?638:1011;const outH=vertical?1011:638;const scale=outW/r.width;
   // Render a detached working copy so exporting the reverse never flashes or changes the editor preview.
   const copy=card.cloneNode(true);copy.classList.remove('hidden');copy.querySelectorAll('.renai-drag-selected').forEach(el=>el.classList.remove('renai-drag-selected'));
   copy.style.cssText += `;display:block;position:fixed;left:-12000px;top:0;width:${r.width}px;height:${r.height}px;max-width:none;min-width:0;box-shadow:none;visibility:visible;`;
   document.body.appendChild(copy);
   let canvas;
   try{canvas=await html2canvas(copy,{backgroundColor:null,scale,logging:false,useCORS:true,allowTaint:false,windowWidth:Math.max(document.documentElement.clientWidth,450)});}finally{copy.remove();}
   const final=document.createElement('canvas');final.width=outW;final.height=outH;const ctx=final.getContext('2d');ctx.drawImage(canvas,0,0,final.width,final.height);
   const blob=await new Promise(resolve=>final.toBlob(resolve,'image/png'));
   if(!blob)throw new Error('Gagal membuat PNG. Coba ulangi.');
   const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`RENAI-Identity-${which.toUpperCase()}-${vertical?'VERTICAL':'CR80'}-300dpi.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }catch(err){console.error(err);alert(err.message||'Ekspor PNG gagal. Silakan coba lagi.')}finally{if(btn){btn.disabled=false;btn.textContent=old||'UNDUH GAMBAR PNG'}}
 }
 $('pngFrontBtn')?.addEventListener('click',()=>exportCard('front'));$('pngBackBtn')?.addEventListener('click',()=>exportCard('back'));
 // When switching sides, keep the editing viewport fixed and update side tabs normally.
})();
