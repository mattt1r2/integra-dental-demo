const gallery=document.querySelector('#gallery');
const viewer=document.querySelector('#viewer');
const selector=viewer.querySelector('select');
const frame=viewer.querySelector('iframe');
let last='';
function route(){
  const id=location.hash.slice(1);
  const isDemo=Array.from(selector.options).some(o=>o.value===id);
  gallery.hidden=isDemo;
  viewer.hidden=!isDemo;
  if(isDemo){
    last=id;
    selector.value=id;
    frame.title='Integra Dental · '+selector.selectedOptions[0].text;
    frame.src=id+'.html';
    viewer.querySelector('.direct').href=frame.src;
    selector.focus({preventScroll:true});
  }else{
    frame.removeAttribute('src');
    if(last)gallery.querySelector('[href="#'+last+'"]').focus();
  }
}
function format(value){
  document.body.dataset.format=value;
  for(const b of document.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',value===b.dataset.size);
}
for(const b of document.querySelectorAll('[data-size]'))b.addEventListener('click',()=>format(b.dataset.size));
selector.addEventListener('change',()=>location.hash=selector.value);
window.addEventListener('hashchange',route);
format('desk');
route();

