
(()=>{
 const navs=[...document.querySelectorAll('.editor-nav,.renai-bottom-nav')];
 function activate(key){
  document.querySelectorAll('.editor-nav-btn,.renai-bottom-nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===key));
  document.querySelectorAll('.editor-page').forEach(x=>x.classList.toggle('active',x.dataset.page===key));
  const pages=document.querySelector('.editor-pages');if(pages)pages.scrollTop=0;
 }
 navs.forEach(nav=>nav.addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(btn)activate(btn.dataset.page)}));
 const $=id=>document.getElementById(id), key='renai-v133-typography';
 const defaults={frontFontScale:100,backFontScale:100,ownerNameFontScale:100,frontFontBrightness:100,backFontBrightness:100};
 let state={...defaults};
 try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(_){}
 const scopes={
  frontFontScale:{root:'#frontCard',exclude:'#frontCard .person'},
  backFontScale:{root:'#backCard'},
  ownerNameFontScale:{root:'#frontCard .person'},
  frontFontBrightness:{root:'#frontCard'},
  backFontBrightness:{root:'#backCard'}
 };
 function apply(id){
  const cfg=scopes[id], root=document.querySelector(cfg.root);if(!root)return;
  const scale=id.toLowerCase().includes('brightness')?null:Number(state[id]||100)/100;
  const bright=id.toLowerCase().includes('brightness')?Number(state[id]||100)/100:null;
  const selector='*';
  const els=[root,...root.querySelectorAll(selector)];
  els.forEach(el=>{
   if(cfg.exclude&&el.matches(cfg.exclude))return;
   if(scale!==null){
    if(!el.dataset.renaiV133BaseFont)el.dataset.renaiV133BaseFont=getComputedStyle(el).fontSize;
    const base=parseFloat(el.dataset.renaiV133BaseFont);
    if(Number.isFinite(base))el.style.setProperty('font-size',(base*scale)+'px','important');
   }else if(bright!==null){
    el.style.setProperty('filter',`brightness(${bright})`);
   }
  });
 }
 function render(){
  Object.keys(scopes).forEach(apply);
  Object.keys(defaults).forEach(id=>{
   const el=$(id),out=$(id+'Value');if(el)el.value=state[id];
   if(out)out.textContent=state[id]+'%';
  });
 }
 Object.keys(defaults).forEach(id=>{
  $(id)?.addEventListener('input',e=>{
   state[id]=Number(e.target.value);
   const out=$(id+'Value');if(out)out.textContent=state[id]+'%';
   apply(id);try{localStorage.setItem(key,JSON.stringify(state))}catch(_){}
  });
 });
 render();
})();

