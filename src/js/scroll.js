(() => {
'use strict';

// Sección activa en el menú
const enlacesMenu=[...document.querySelectorAll('#nav a')];
const secciones=[...document.querySelectorAll('main>section')];
function marcar(){
  const actual=secciones.filter(s=>s.getBoundingClientRect().top<=innerHeight*.4).pop();
  enlacesMenu.forEach(a=>actual&&a.hash==='#'+actual.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
}
marcar();

// Barra de progreso de lectura
const progreso=document.querySelector('.progreso');
let pendiente=false;
function avanzar(){
  const total=document.documentElement.scrollHeight-innerHeight;
  progreso.style.transform=`scaleX(${total>0?scrollY/total:0})`;
  marcar();
  pendiente=false;
}
addEventListener('scroll',()=>{if(!pendiente){pendiente=true;requestAnimationFrame(avanzar)}},{passive:true});
avanzar();
})();
