(() => {
'use strict';

const tabs=[...document.querySelectorAll('[role=tab]')];
function elegir(tab,foco){
  tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});
  if(foco)tab.focus();
}
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>elegir(t));
  t.addEventListener('keydown',e=>{
    const paso={ArrowRight:1,ArrowLeft:-1}[e.key];
    if(paso){e.preventDefault();elegir(tabs[(i+paso+tabs.length)%tabs.length],true)}
  });
});
})();
