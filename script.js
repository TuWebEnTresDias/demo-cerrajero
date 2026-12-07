'use strict';
const embedded = typeof window.__DEMO_PARAMS__ === 'string';
const params = new URLSearchParams(embedded ? window.__DEMO_PARAMS__ : location.search);
const plain = (value, max) => (value || '').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0,max);
const brand = plain(params.get('e'),64) || plain(params.get('n'),64);
if (brand) {
  document.querySelectorAll('[data-brand]').forEach(el => { el.textContent = brand; });
  document.title = brand + ' · Demo de cerrajería';
}
const rawPhone = plain(params.get('t'),32);
let phone = /^[+\d .()\-]+$/.test(rawPhone) ? rawPhone.replace(/\D/g,'') : '';
if (/^54[1-9]\d{9}$/.test(phone)) phone = '549' + phone.slice(2);
if (!/^549[1-9]\d{9}$/.test(phone)) phone = '';
if (!embedded && location.search) history.replaceState(null, '', location.pathname + location.hash);
const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
const narrow = matchMedia('(max-width:700px)');
const toggleMenu = (open, focus) => {
  nav.classList.toggle('is-open',open); menu.setAttribute('aria-expanded',String(open));
  if (focus) (open ? nav.querySelector('a') : menu).focus();
};
const syncMenu = () => { menu.hidden = !narrow.matches; nav.classList.toggle('is-enhanced',narrow.matches); toggleMenu(false,false); };
syncMenu(); narrow.addEventListener('change',syncMenu);
menu.addEventListener('click',() => toggleMenu(!nav.classList.contains('is-open'), false));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false,false)));
document.addEventListener('keydown', e => { if(e.key==='Escape' && nav.classList.contains('is-open')) toggleMenu(false,true); });
const service = document.getElementById('service'), zone = document.getElementById('zone'), whatsapp = document.getElementById('whatsapp'), message = document.getElementById('message'), copy = document.getElementById('copy'), status = document.getElementById('status');
const phrases = Object.freeze({'Apertura de puerta':'una apertura de puerta','Cambio de cerradura':'un cambio de cerradura','Copia de llaves':'una copia de llaves','Otra consulta':'un servicio de cerrajería'});
function render() {
  const place = plain(zone.value,65);
  const text = 'Hola, quiero consultar por ' + (Object.hasOwn(phrases,service.value)?phrases[service.value]:phrases['Otra consulta']) + '.' + (place ? ' Estoy en ' + place + '.' : '') + ' ¿Me pueden orientar?';
  message.textContent = text;
  if (phone) whatsapp.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
  status.textContent = phone ? 'Se abre WhatsApp con el texto. No se envía automáticamente.' : 'Demo sin número configurado. Podés copiar el mensaje de ejemplo.';
}
whatsapp.hidden = !phone; copy.hidden = false;
[service,zone].forEach(el=>el.addEventListener('input',render));
document.querySelectorAll('[data-pick]').forEach(el => el.addEventListener('click',() => {service.value=el.dataset.pick;render();}));
copy.addEventListener('click',async()=>{
  try { await navigator.clipboard.writeText(message.textContent); status.textContent='Mensaje copiado.'; }
  catch { status.textContent='No se pudo copiar automáticamente. Podés seleccionar el texto de arriba.'; }
});
render();