
;(()=>{let l=document.createElement('link');l.rel='stylesheet';l.href='../commercial-demo.css';document.head.append(l);let s=document.createElement('script');s.src='../commercial-demo.js';document.body.append(s)})();
function navigate(url){location.href=url;}

const SYSTEMS=[
  {title:'Матовый потолок', type:'Спокойная база', price:650, photo:34734854, alt:'Матовый потолок в современном интерьере', text:'Ровная матовая плоскость без бликов — базовое решение для тех, кто любит тишину в интерьере.', bullets:['Матовая фактура','Подбор цвета под отделку','Аккуратный базовый профиль']},
  {title:'Сатиновый потолок', type:'Мягкое отражение', price:790, photo:34377945, alt:'Сатиновый потолок с мягким светом', text:'Сатин даёт деликатное отражение, сохраняя спокойный и неглянцевый характер интерьера.', bullets:['Мягкое отражение света','Спокойная фактура','Хорошо работает в спальнях и гостиных']},
  {title:'Теневой профиль', type:'Чистое примыкание', price:1350, photo:29422769, alt:'Потолок с теневым профилем', text:'Теневой шов между стеной и потолком делает примыкание графичным и более архитектурным.', bullets:['Теневой зазор по периметру','Аккуратные углы','Минимум визуального шума']},
  {title:'Парящий потолок', type:'Мягкая подсветка', price:1750, photo:36601412, alt:'Потолок с парящей подсветкой', text:'Световой ореол по периметру добавляет объём и мягко выделяет геометрию помещения.', bullets:['Профиль под LED','Мягкая вечерняя подсветка','Визуальный объём']},
  {title:'Световые линии', type:'Линейный свет', price:2400, photo:18415802, alt:'Потолок со световыми линиями', text:'Линии света работают как архитектурный инструмент: задают ритм и освещают пространство без лишних корпусов.', bullets:['Встраиваемый профиль','Рассеиватель','Световой сценарий под комнату']},
  {title:'Скрытые карнизы', type:'Шторы без лишних деталей', price:1800, photo:30386994, alt:'Потолок со скрытым карнизом', text:'Ниша для штор создаёт более чистую линию окна и позволяет визуально собрать весь интерьер.', bullets:['Ниша под шторы','Скрытый карниз','Чистая линия окна']}
];
const GALLERY=[
  {title:'Спокойная геометрия', text:'Гостиная с деликатным потолочным светом и акцентом на плоскости.', photo:34734854, alt:'Гостиная со спокойной геометрией потолка'},
  {title:'Мягкий вечерний сценарий', text:'Ненавязчивая подсветка по периметру и рассеянный свет для вечернего времени.', photo:36601412, alt:'Вечерний интерьер с мягкой подсветкой'},
  {title:'Чистая линия кухни', text:'Минималистичный потолок и свет, который не спорит с мебелью и отделкой.', photo:30386994, alt:'Современная кухня с чистой линией потолка'},
  {title:'Акцент на свете', text:'Линейное освещение как часть композиции интерьера.', photo:29422769, alt:'Интерьер с акцентом на световые линии'}
];
const OPTIONS=[['Матовый потолок',650],['Сатиновый потолок',790],['Теневой профиль',1350],['Парящий потолок',1750]];
const EXTRAS=[['Скрытый карниз',3500],['Световая линия',8500]];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'от '+Math.round(n).toLocaleString('ru-RU')+' ₽';
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function fig(id,alt){return `<figure><img data-photo="${id}" src="assets/${id}.jpg" alt="${esc(alt)}" loading="lazy"><span class="unavailable">Фотография временно недоступна</span></figure>`}
function bindPhotos(){for(const img of $$('img[data-photo]')){if(img.dataset.bound) continue; img.dataset.bound='1'; const fallback=()=>{if(!img.dataset.remote){img.dataset.remote='1';img.src=`https://images.pexels.com/photos/${img.dataset.photo}/pexels-photo-${img.dataset.photo}.jpeg?auto=compress&cs=tinysrgb&w=1600`;} else {img.closest('figure')?.classList.add('failed')}}; img.addEventListener('error',fallback); if(img.complete && !img.naturalWidth) fallback();}}
bindPhotos();
$('#menu').onclick=()=>{const nav=$('#nav');const open=nav.classList.toggle('open');$('#menu').setAttribute('aria-expanded',open?'true':'false')};
$('#nav').addEventListener('click',()=>{if(window.innerWidth<=760){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}});
const modal=$('#modal'), body=$('#modalBody');
function openModal(html){body.innerHTML=html; bindPhotos(); if(!modal.open) modal.showModal()}
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal) modal.close()});
function showSystem(i){const s=SYSTEMS[i]; $('#systemList').innerHTML=SYSTEMS.map((item,idx)=>`
<button class="system-item" data-system="${idx}" aria-pressed="${idx===i}">
  <span class="system-index">0${idx+1}</span>
  <span><strong>${esc(item.title)}</strong><span>${esc(item.type)}</span></span>
  <em>↗</em>
</button>`).join('');
$('#systemPreview').innerHTML=`${fig(s.photo,s.alt)}<div class="system-panel"><div><div class="label">${esc(s.type)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div><div><button class="btn dark" data-service="${i}">Подробнее</button></div></div><div class="system-note"><span><b>Ориентир:</b> ${money(s.price)}/м²</span>${s.bullets.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
 bindPhotos();
}
if($('#systemList'))showSystem(0);
document.addEventListener('click',e=>{const b=e.target.closest('[data-system],[data-service],[data-project],[data-request],[data-room]'); if(!b) return;
 if(b.dataset.system!==undefined) showSystem(+b.dataset.system);
 if(b.dataset.service!==undefined){navigate(`service-${+b.dataset.service+1}.html`);return;const s=SYSTEMS[+b.dataset.service]; openModal(`<h2>${esc(s.title)}</h2>${fig(s.photo,s.alt)}<p>${esc(s.text)}</p><ul>${s.bullets.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:12px"><b>${money(s.price)}/м²</b></p><button class="btn dark" data-request="${esc(s.title)}">Обсудить эту систему ↗</button>`)}
 if(b.dataset.project!==undefined) showGallery(+b.dataset.project);
 if(b.dataset.request!==undefined) requestForm(b.dataset.request);
 if(b.dataset.room!==undefined){$$('[data-room]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false')); $('#area').value=b.dataset.room; updateCalc();}
});
let galleryIndex=0;
function renderThumbs(){ $('#galleryThumbs').innerHTML=GALLERY.map((g,i)=>`<button class="gallery-thumb" data-project="${i}">${fig(g.photo,g.alt)}<b>${esc(g.title)}</b><span>${esc(g.text)}</span></button>`).join(''); bindPhotos(); }
function showGallery(i){galleryIndex=i; const g=GALLERY[i]; $('#galleryMain').innerHTML=`${fig(g.photo,g.alt)}<h3>${esc(g.title)}</h3><p>${esc(g.text)}</p>`; $('#galleryCount').textContent=`0${i+1} / 0${GALLERY.length}`; renderThumbs();}
if($('#galleryMain'))showGallery(0);
if($('#prev'))$('#prev').onclick=()=>showGallery((galleryIndex+GALLERY.length-1)%GALLERY.length);
if($('#next'))$('#next').onclick=()=>showGallery((galleryIndex+1)%GALLERY.length);
if($('#variant'))$('#variant').innerHTML=OPTIONS.map((o,i)=>`<option value="${i}">${esc(o[0])}</option>`).join('');
if($('#extras'))$('#extras').innerHTML=EXTRAS.map((e,i)=>`<label><input type="checkbox" data-extra="${i}"> ${esc(e[0])} (+${Math.round(e[1]).toLocaleString('ru-RU')} ₽)</label>`).join('');
let estimateText='';
function updateCalc(){const area=+$('#area').value; const option=OPTIONS[+$('#variant').value]; let total=area*option[1]; const items=[[option[0],total]]; for(const x of $$('[data-extra]:checked')){const ex=EXTRAS[+x.dataset.extra]; total+=ex[1]; items.push([ex[0],ex[1]])} $('#areaOut').textContent=area+' м²'; $('#summary').textContent=`${option[0]} · ${area} м²`; $('#amount').textContent=money(total); $('#breakdown').innerHTML=items.map(i=>`<div><span>${esc(i[0])}</span><span>${Math.round(i[1]).toLocaleString('ru-RU')} ₽</span></div>`).join(''); estimateText=`${option[0]}, ${area} м²; `+items.map(i=>`${i[0]}: ${Math.round(i[1]).toLocaleString('ru-RU')} ₽`).join('; ')+`. Итого ${Math.round(total).toLocaleString('ru-RU')} ₽`; }
for(const el of $$('#calcform input, #calcform select')) el.addEventListener('input',updateCalc);
if($('#area'))updateCalc();
function requestForm(subject){const info=subject==='Расчёт'?estimateText:subject; openModal(`<h2>${esc(subject)}</h2><p>Демо-версия: заявка не отправляется автоматически, а скачивается в виде текстового файла. Это удобно, чтобы показать механику клиенту.</p><form id="lead"><label class="formline">Имя<input name="name" required maxlength="80"></label><label class="formline">Телефон или другой контакт<input name="contact" required maxlength="100"></label><label class="formline">Комментарий<textarea name="message" maxlength="1500">${esc(info)}</textarea></label><button class="btn dark" type="submit">Скачать заявку</button></form><p class="note" id="leadStatus"></p>`); $('#lead').onsubmit=e=>{e.preventDefault(); const fd=new FormData(e.target); const blob=new Blob([`Заявка: ${subject}\nИмя: ${fd.get('name')}\nКонтакт: ${fd.get('contact')}\nКомментарий: ${fd.get('message')}`],{type:'text/plain;charset=utf-8'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='zayavka.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),2000); $('#leadStatus').textContent='Файл подготовлен. Отправка на сервер в демо-версии отключена.' }}
