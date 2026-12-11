// Header: links sit in a row; any that don't fit move into the hamburger.
(function(){
const mb=document.getElementById('mb'),menu=document.getElementById('menu'),row=document.getElementById('navrow');
const inl=[...row.querySelectorAll('a')],drop=[...menu.querySelectorAll('li')];
const close=()=>{menu.classList.remove('open');mb.setAttribute('aria-expanded',false)};
mb.addEventListener('click',()=>{const o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.tagName==='A')close()});
const fit=()=>{
 inl.forEach(a=>a.hidden=false);mb.hidden=false;
 const wrap=row.parentElement,brand=wrap.querySelector('.brand');
 const room=wrap.clientWidth-parseFloat(getComputedStyle(wrap).paddingLeft)*2-brand.offsetWidth-48;
 const gap=parseFloat(getComputedStyle(row).columnGap)||0;
 const all=inl.reduce((s,a)=>s+a.offsetWidth+gap,0);
 let used=0,hid=0;const limit=all<=room?room:room-mb.offsetWidth-gap;
 inl.forEach((a,i)=>{used+=a.offsetWidth+gap;const h=innerWidth<=900||used>limit;a.hidden=h;drop[i].hidden=!h;if(h)hid++});
 mb.hidden=hid===0;if(!hid)close()};
addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);fit();
})();
