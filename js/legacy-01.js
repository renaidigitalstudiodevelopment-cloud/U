
const $ = id => document.getElementById(id);
// One source field may feed multiple card locations. Keep every mapping explicit.
const fieldTargets = {
 companyNameInput:['frontCompanyName','backCompanyName'],
 companyTaglineInput:['frontCompanyTagline'],
 companyFooterInput:['frontCompanyFooter','frontFooterText'],
 companySeriesInput:['frontSeriesText','frontSampleSeries','backSampleSeries'],
 returnNoteInput:['backReturnNote'],
 nameInput:['frontName'],
 roleInput:['frontRole'],
 idInput:['frontId','backId'],
 personalPhone:['frontPhone','backPersonalPhone'],
 addressInput:['backAddress'],
 personalEmail:['backPersonalEmail'],
 companyPhone:['backCompanyPhone'],
 companyEmail:['backCompanyEmail'],
 statusInput:['frontStatus','backStatus'],
 birthDateInput:['frontBirthDate']
};
function value(id){return $(id).value.trim()}

const BUILTIN_BACKGROUNDS = {
  front: "./assets/backgrounds/front-default.png",
  back: "./assets/backgrounds/back-default.png"
};
function setCardBackground(cardId, data, sliderId) {
  const card = $(cardId);
  card.dataset.renaiBaseBackground = `url("${data}")`;
  card.style.setProperty('background-size','100% 100%, 100% 100%','important');
  card.style.setProperty('background-position','center, center','important');
  card.style.setProperty('background-repeat','no-repeat, no-repeat','important');
  card.classList.add('has-custom-bg');
  applyBackgroundBrightness(cardId, sliderId);
}
function applyBackgroundBrightness(cardId, sliderId) {
  const card=$(cardId), slider=$(sliderId);
  if(!card || !slider)return;
  const brightness=Math.max(15,Math.min(100,Number(slider.value)||72));
  const dim=((100-brightness)/100)*.72;
  const base=card.dataset.renaiBaseBackground || getComputedStyle(card).backgroundImage;
  card.style.setProperty('background-image',`linear-gradient(rgba(0,0,0,${dim.toFixed(3)}),rgba(0,0,0,${dim.toFixed(3)})), ${base}`,'important');
  const output=$(sliderId+'Value'); if(output)output.textContent=brightness+'%';
}
function setBuiltinBackground(cardId, data) {
  setCardBackground(cardId,data,cardId==='frontCard'?'frontBgBrightness':'backBgBrightness');
}
setBuiltinBackground('frontCard', BUILTIN_BACKGROUNDS.front);
setBuiltinBackground('backCard', BUILTIN_BACKGROUNDS.back);

function update(){
 Object.entries(fieldTargets).forEach(([source,targets])=>{
  const text=value(source)||'';
  targets.forEach(target=>$(target).textContent=text);
 });
 $('frontNickname').textContent=value('nicknameInput') ? '“'+value('nicknameInput')+'”' : '';
 $('backValidity').textContent=[value('startDate'),value('endDate')].filter(Boolean).join(' – ');
}
Object.keys(fieldTargets).concat(['startDate','endDate','nicknameInput']).forEach(id=>$(id).addEventListener('input',update));
function upload(inputId,imgId,emptyId){
 $(inputId).addEventListener('change',e=>{
  const file=e.target.files&&e.target.files[0]; if(!file)return;
  if(!file.type.startsWith('image/')){alert('Pilih file gambar.');e.target.value='';return;}
  if(inputId==='signatureUpload' && file.size>8*1024*1024){alert('Ukuran gambar tanda tangan maksimal 8 MB. Gunakan PNG transparan agar hasilnya rapi.');e.target.value='';return;}
  const reader=new FileReader();
  reader.onload=()=>{$(imgId).src=reader.result;$(imgId).classList.remove('hidden');if(emptyId)$(emptyId).classList.add('hidden');};
  reader.readAsDataURL(file);
 });
}
upload('photoUpload','portrait','photoEmpty');
// Signature upload is handled once by the IndexedDB asset manager below.
// This avoids duplicate FileReader work while keeping the preview and saved asset in sync.
function clearBackEmblem(){
 const img=$('backEmblemImage'),placeholder=$('backEmblemPlaceholder');
 img.removeAttribute('src');img.classList.add('hidden');placeholder.classList.remove('hidden');
 $('backEmblemUpload').value='';
}
$('backEmblemUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar emblem yang valid.');e.target.value='';return;}
 if(file.size>8*1024*1024){alert('Ukuran emblem maksimal 8 MB.');e.target.value='';return;}
 readImageFile(file,data=>{
  $('backEmblemImage').src=data;$('backEmblemImage').classList.remove('hidden');
  $('backEmblemPlaceholder').classList.add('hidden');
 });
});
$('clearBackEmblem').addEventListener('click',clearBackEmblem);

function readImageFile(file, done){
 if(!file || !file.type.startsWith('image/')){alert('Pilih file gambar yang valid.');return;}
 const reader=new FileReader();
 reader.onload=()=>done(reader.result);
 reader.readAsDataURL(file);
}
function bindCardBackground(inputId, cardId){
 $(inputId).addEventListener('change',e=>{
  const file=e.target.files&&e.target.files[0];if(!file)return;
  readImageFile(file,data=>{
   setCardBackground(cardId,data,cardId==='frontCard'?'frontBgBrightness':'backBgBrightness');
  });
 });
}
bindCardBackground('frontBgUpload','frontCard');
bindCardBackground('backBgUpload','backCard');
$('globeUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 readImageFile(file,data=>{
  const globeSlot = $('globeImage');
  if(globeSlot){ globeSlot.src=data; globeSlot.classList.remove('hidden'); }
 });
});
$('resetDesign').addEventListener('click',()=>{
 setBuiltinBackground('frontCard', BUILTIN_BACKGROUNDS.front);
 setBuiltinBackground('backCard', BUILTIN_BACKGROUNDS.back);
 ['globeUpload','frontBgUpload','backBgUpload'].forEach(id=>$(id).value='');
});
$('sealUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar.');return;}
 const reader=new FileReader();reader.onload=()=>{
  $('sealImage').src=reader.result;$('sealImage').classList.remove('hidden');$('sealFallback').classList.add('hidden');
 };reader.readAsDataURL(file);
});
$('nicknameInput').addEventListener('input',update);
$('logoUpload').addEventListener('change',e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Pilih file gambar.');return;}
 const reader=new FileReader();reader.onload=()=>{
  $('logoImage').src=reader.result;$('logoImage').classList.remove('hidden');$('logoFallback').classList.add('hidden');
 };reader.readAsDataURL(file);
});
function makeQR(){
 const target=value('urlInput');const box=$('qr');box.innerHTML='';
 if(!target){box.innerHTML='<span style="font-size:8px;color:#333;text-align:center">MASUKKAN URL<br>COMPANY PROFILE</span>';return;}
 try{if(!window.QRCode)throw new Error('library');new QRCode(box,{text:target,width:110,height:110,colorDark:'#111',colorLight:'#fff',correctLevel:QRCode.CorrectLevel.M});}
 catch(e){box.innerHTML='<span style="font-size:8px;color:#8b2525;text-align:center">URL TIDAK VALID<br>ATAU QR LIBRARY OFFLINE</span>';}
}
$('refreshQR').addEventListener('click',makeQR);
$('urlInput').addEventListener('change',makeQR);
function setSide(side){
 const front=side==='front';
 $('frontCard').classList.toggle('hidden',!front);$('backCard').classList.toggle('hidden',front);
 $('frontTab').classList.toggle('active',front);$('backTab').classList.toggle('active',!front);
 $('frontTab').classList.toggle('secondary',!front);$('backTab').classList.toggle('secondary',front);
}
$('frontTab').addEventListener('click',()=>setSide('front'));
$('backTab').addEventListener('click',()=>setSide('back'));
$('printBtn').addEventListener('click',async()=>{
 const button=$('printBtn');
 if(button){button.disabled=true;button.dataset.originalText=button.textContent;button.textContent='MENYIAPKAN CETAK…';}
 try{
  // Wait for the active project's full layout restore before preparing print output.
  if(window.renaiProjectReady) await window.renaiProjectReady;
  if(window.renaiAssetsReady) await window.renaiAssetsReady;
  if(typeof update==='function')update();
  const verticalMode=$('cardFormat')?.value==='employee-vertical';
  ['frontCard','backCard'].forEach(id=>$(id)?.classList.toggle('card-vertical',verticalMode));
  if(typeof makeQR==='function')makeQR();
  const format=$('cardFormat')?.value||'pvc-landscape';
  const sides=$('printSides')?.value||'both';
  const vertical=format==='employee-vertical';
  const paperMode=$('printPaperMode')?.value||'pvc';
  const width=vertical?'53.98mm':'85.60mm',height=vertical?'85.60mm':'53.98mm';
  document.getElementById('renaiDynamicPageSize')?.remove();
  const pageStyle=document.createElement('style');pageStyle.id='renaiDynamicPageSize';
  pageStyle.textContent=paperMode==='a4'?'@page{size:A4 portrait;margin:0}':`@page{size:${width} ${height};margin:0}`;document.head.appendChild(pageStyle);
  const front=$('frontCard').cloneNode(true),back=$('backCard').cloneNode(true);
  if(window.renaiCopyComputedStyles){window.renaiCopyComputedStyles($('frontCard'),front);window.renaiCopyComputedStyles($('backCard'),back);}
  front.classList.remove('hidden');back.classList.remove('hidden');
  front.classList.toggle('card-vertical',vertical);back.classList.toggle('card-vertical',vertical);
  $('printFront').classList.toggle('print-omit',sides==='back');
  $('printBack').classList.toggle('print-omit',sides==='front');
  $('printFront').classList.toggle('vertical-page',vertical);
  $('printBack').classList.toggle('vertical-page',vertical);
  ['printFront','printBack'].forEach(id=>{const page=$(id);page.classList.toggle('a4-print-page',paperMode==='a4');page.style.width=paperMode==='a4'?'210mm':width;page.style.height=paperMode==='a4'?'297mm':height;});
  $('printFront').querySelector('.print-stage').replaceChildren(front);
  $('printBack').querySelector('.print-stage').replaceChildren(back);
  // Canvas pixels are not reliably copied by cloneNode; recreate the QR in the print copy.
  const printQr=$('printBack').querySelector('#qr');
  const target=value('urlInput');
  if(printQr){
   printQr.innerHTML='';
   if(target && window.QRCode){
    try{new QRCode(printQr,{text:target,width:110,height:110,colorDark:'#111',colorLight:'#fff',correctLevel:QRCode.CorrectLevel.M});}
    catch(error){printQr.textContent='URL TIDAK VALID';}
   }else{printQr.innerHTML='<span style="font-size:8px;color:#333;text-align:center">MASUKKAN URL<br>COMPANY PROFILE</span>';}
  }
  // Wait for uploaded photos/logos/signatures and web fonts before print layout is captured.
  const images=[...$('printRoot').querySelectorAll('img')];
  await Promise.all(images.map(img=>{
   if(!img.src || (img.complete && img.naturalWidth>0))return Promise.resolve();
   if(typeof img.decode==='function')return img.decode().catch(()=>{});
   return new Promise(resolve=>{img.onload=img.onerror=resolve;});
  }));
  if(document.fonts?.ready)await document.fonts.ready;
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  window.print();
 }catch(error){
  console.error('Print preparation failed:',error);
  alert('Kartu belum siap dicetak. Muat ulang halaman lalu coba lagi. Data perangkat tidak dihapus.');
 }finally{
  if(button){button.disabled=false;button.textContent=button.dataset.originalText||'CETAK KARTU';}
 }
});
update();

