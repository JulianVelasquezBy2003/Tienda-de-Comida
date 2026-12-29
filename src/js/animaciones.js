(() => {
'use strict';

// Aparición al hacer scroll: cada bloque tiene su propio efecto y se repite al volver
const efectos={
  'main .kicker':'izq','section.bloque h2':'cortina','.nosotros .wrap>div>p:not(.kicker)':'izq',
  '.pilares li':'giro','.tabs':'der','.hoja-menu':'giro','.escena':'zoom',
  '.llegar dl':'izq','.llegar .btn':'izq','.mapa':'der'
};
if('IntersectionObserver' in window){
  const ver=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.intersectionRatio>=.1)e.target.classList.add('in');
    else if(!e.isIntersecting)e.target.classList.remove('in');
  }),{threshold:[0,.1]});
  Object.entries(efectos).forEach(([sel,anim])=>document.querySelectorAll(sel).forEach((el,i)=>{
    el.classList.add('rv');el.dataset.anim=anim;el.style.setProperty('--d',i%4*.13+'s');
    // los títulos con cortina se observan por su contenedor, porque recortados no se detectan
    if(anim!=='cortina'){ver.observe(el);return}
    new IntersectionObserver(es=>es.forEach(e=>el.classList.toggle('in',e.isIntersecting))).observe(el.parentElement);
  }));
}

// Pausa las animaciones de lo que no se ve
if('IntersectionObserver' in window){
  const pausa=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('fuera',!e.isIntersecting)));
  document.querySelectorAll('main>section,footer').forEach(el=>pausa.observe(el));
}
})();
