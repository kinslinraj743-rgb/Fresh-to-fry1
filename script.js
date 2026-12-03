
const toggle=document.querySelector('.toggle'), menu=document.querySelector('.menu');
if(toggle) toggle.addEventListener('click',()=>menu.classList.toggle('open'));
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>menu&&menu.classList.remove('open')));
const y=document.querySelector('#year'); if(y)y.textContent=new Date().getFullYear();
