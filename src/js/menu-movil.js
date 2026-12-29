(() => {
'use strict';

// Menú móvil
const burger=document.querySelector('.burger'),nav=document.getElementById('nav');
const enlaces=[...nav.querySelectorAll('a')];
const fondo=document.querySelectorAll('main,footer,.barra,.skip');
enlaces.forEach((a,i)=>{a.style.setProperty('--i',i);a.insertAdjacentHTML('beforeend','<span class="chispa" aria-hidden="true"></span>')});
function menu(abrir){
  burger.setAttribute('aria-expanded',abrir);
  burger.setAttribute('aria-label',abrir?'Cerrar menú':'Abrir menú');
  nav.classList.toggle('abierto',abrir);
  document.body.classList.toggle('menu-abierto',abrir);
  fondo.forEach(el=>el.inert=abrir);
}
const abierto=()=>nav.classList.contains('abierto');
burger.addEventListener('click',()=>menu(!abierto()));
document.querySelectorAll('header a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&abierto()){menu(false);burger.focus()}});
matchMedia('(min-width:900px)').addEventListener('change',()=>menu(false));
})();
