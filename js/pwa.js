(()=>{
'use strict';
if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
window.addEventListener('load',async()=>{try{const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});reg.update().catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{document.documentElement.dataset.pwaControlled='true';});}catch(err){console.warn('[RENAI PWA] registration failed',err);}});
})();
