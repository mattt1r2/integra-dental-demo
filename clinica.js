'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function showMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>{
  const opening=!nav.classList.contains('open');
  showMenu(opening);
  if(opening)nav.querySelector('a').focus({preventScroll:true});
});
nav.addEventListener('keydown',e=>{
  if(!nav.classList.contains('open'))return;
  if(e.key==='Tab'&&((e.shiftKey&&e.target===nav.firstElementChild)||(!e.shiftKey&&e.target===nav.lastElementChild))){
    e.preventDefault();
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}
});
document.querySelector('header').addEventListener('focusout',e=>{
  if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))showMenu(false);
});
window.matchMedia('(max-width:1000px)').addEventListener('change',()=>showMenu(false));

const services=[...document.querySelectorAll('details.service')];
const diagram=document.querySelector('.shown .plate');
services.forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return;
  for(const other of services) if(other!==d)other.open=false;
  if(diagram)diagram.className='plate p'+d.dataset.plate;
}));
function reveal(target){
  if(!target)return;
  target.open=true;
  requestAnimationFrame(()=>{
    target.querySelector('summary').focus({preventScroll:true});
    target.scrollIntoView({block:'center'});
  });
}
for(const link of document.querySelectorAll('[data-service],[data-faq],[data-target]')){
  link.addEventListener('click',e=>{
    e.preventDefault();
    const {service,faq,target}=link.dataset;
    reveal(document.getElementById(faq!=null?'q'+faq:'s'+(service??target)));
  })
}
const book=document.querySelector('.book');
if(book){
  const pages=Array.from(book.querySelectorAll('.guide-page'));
  const buttons=book.querySelectorAll('[data-page]');
  const picker=book.querySelector('select');
  const position=document.querySelector('#counter');
  const current=()=>pages.findIndex(page=>!page.hidden);
  function turnTo(i){
    const page=pages[(i+pages.length)%pages.length];
    for(const p of pages)p.hidden=p!==page;
    picker.value=page.id.slice(1);
    for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.page===picker.value));
    position.textContent=(current()+1)+' de '+pages.length;
  }
  const turnById=id=>turnTo(Math.max(0,pages.findIndex(p=>p.id===id)));
  for(const b of buttons)b.addEventListener('click',()=>turnById('s'+b.dataset.page));
  picker.addEventListener('change',()=>turnById('s'+picker.value));
  for(const b of document.querySelectorAll('[data-step]'))b.addEventListener('click',()=>turnTo(current()+Number(b.dataset.step)));
  document.querySelector('[data-guide-link]').addEventListener('click',e=>{
    e.preventDefault();
    turnById('s0');
    const destination=picker.offsetWidth?picker:buttons[0];
    destination.focus({preventScroll:true});
    document.getElementById('tratamientos').scrollIntoView({block:'start'});
  });
  turnById(location.hash.slice(1));
  book.querySelector('.book-index').hidden=false;
  document.querySelector('.turn').hidden=false;
}
const filters=document.querySelector('.by-need');
if(filters){
  const choices=[...filters.querySelectorAll('[data-need]')];
  const results=document.querySelectorAll('.result');
  function filterBy(id){
    const active=choices.find(b=>b.dataset.need===id)||choices[0];
    const ids=active.dataset.ids.split(',');
    for(const b of choices)b.setAttribute('aria-pressed',String(b===active));
    for(const item of results)item.hidden=!ids.includes(item.id.slice(1));
    document.querySelector('.read-filter').textContent=ids.length===1?'1 tratamiento disponible':ids.length+' tratamientos disponibles';
    return active;
  }
  for(const b of choices)b.addEventListener('click',()=>filterBy(b.dataset.need));
  for(const a of document.querySelectorAll('[data-filter-link]'))a.addEventListener('click',e=>{
    e.preventDefault();
    filterBy(a.dataset.filterLink).focus({preventScroll:true});
    document.getElementById('tratamientos').scrollIntoView({block:'start'});
  });
  for(const a of document.querySelectorAll('a[href="#tratamientos"]'))a.addEventListener('click',()=>filterBy('todos'));
  filters.hidden=false;
}
const form=document.querySelector('form');
const preview=form.querySelector('.preview');
form.addEventListener('input',e=>{
  e.target.setCustomValidity('');
  preview.hidden=true;
  preview.querySelector('a').removeAttribute('href');
});
form.addEventListener('submit',e=>{
  e.preventDefault();
  for (const field of [form.elements.nombre,form.elements.mensaje]) {
    if(field.value.trim().length<2){
      field.setCustomValidity('Escribe al menos dos caracteres.');
      field.reportValidity();
      return;
    }
  }
  const contents='Hola, Integra Dental. Soy '+form.elements.nombre.value.trim()+'.\n'+form.elements.mensaje.value.trim()+'\nMi correo es '+form.elements.correo.value.trim();
  preview.querySelector('p').textContent=contents;
  preview.querySelector('a').href='https://wa.me/56985207664?text='+encodeURIComponent(contents);
  preview.hidden=false;
  preview.focus();
});

