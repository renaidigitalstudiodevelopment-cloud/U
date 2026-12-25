(()=>{
'use strict';
const map={company:'company',identity:'identity',appearance:'appearance',design:'design',export:'export',projects:'projects',privacy:'privacy',templates:'templates',stickers:'stickers',bankcards:'bankcards',settings:'settings',about:'about'};
function route(){const key=(location.hash||'').replace(/^#/, '').split(/[?&]/)[0];if(!key||!map[key])return;const target=document.querySelector(`.editor-nav [data-page="${map[key]}"]`)||document.querySelector(`.renai-bottom-nav [data-page="${map[key]}"]`);if(target)target.click();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(route,80),{once:true});else setTimeout(route,80);window.addEventListener('hashchange',route);
})();
