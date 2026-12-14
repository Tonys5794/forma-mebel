const demoLeads = (() => {
  const formUrl = 'https://forms.yandex.ru/u/6b1d2ddc28697bdf569e5b33/';
  const journal = 'https://forms.yandex.ru/admin/6b1d2ddc28697bdf569e5b33/answers';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);

  function render({brand, subject, page, estimate, heading}) {
    const url = new URL(formUrl);
    url.searchParams.set('context', [brand, subject, page].filter(Boolean).join(' · ').slice(0, 250));
    if (estimate) url.searchParams.set('estimate', estimate.slice(0, 1300));
    const direct = escape(url.href);
    url.searchParams.set('iframe', '1');
    url.searchParams.set('theme', 'light');
    return '<div class="shared-demo-form"><h3>' + escape(heading || subject) + '</h3>' +
      '<p>Тестовая заявка. Используйте вымышленную метку, без телефона и других личных данных.</p>' +
      (estimate ? '<p><strong>Ваш расчёт:</strong> ' + escape(estimate) + '</p>' : '') +
      '<iframe title="Тестовая Яндекс Форма — ' + escape(brand) +
      '" src="' + escape(url.href) + '" loading="lazy" referrerpolicy="no-referrer"></iframe>' +
      '<a href="' + direct + '" target="_blank" rel="noopener noreferrer">Открыть форму отдельно ↗</a></div>';
  }

  return {render, journal};
})();

(()=>{'use strict';
const cfgs={"okna":{"brand":"ПРОСВЕТ","title":"Остекление под ключ — от одного окна до целого дома","intro":"Подбираем профиль, стеклопакет и фурнитуру под климат, бюджет и условия вашего объекта.","area":"Новосибирск, Бердск, Обь, Краснообск и ближайшие районы","cta":"Замер окна","services":["Двухстворчатые окна","Трёхстворчатые окна","Балконные блоки","Тёплое остекление лоджий","Панорамное остекление","Остекление террас"],"prices":["8 500","9 400","10 500","12 500","18 500","14 500"],"facts":[["Тепло и шумоизоляция","Учитываем этаж, сторону света, шум улицы и зимние температуры. Подбираем стеклопакет, а не только профиль."],["Монтаж и отделка","Демонтаж, крепление, герметизация монтажного шва, откосы, подоконник, отливы — по согласованной комплектации."],["Обслуживание","Регулировка фурнитуры, замена уплотнителей и рекомендации по уходу за окнами."]],"examples":[["Окно в спальню","140 × 140 см, две створки","16 660 ₽"],["Балконный блок","Дверь и окно, 3,2 м²","33 600 ₽"],["Тёплая лоджия","Профиль, 5 м²","62 500 ₽"]],"questions":[["Почему окно запотевает?","Проверяем влажность, вентиляцию и температуру стеклопакета. Замена окна не всегда решает проблему."],["Что входит в замер?","Размеры проёма, четверти, состояние стен, варианты открывания, монтажные материалы."],["Что влияет на срок?","Сложность конструкции, наличие профиля, индивидуальное изготовление и подготовка проёма."]],"details":["Уточним сторону открывания, толщину стеклопакета, детский замок и москитную сетку.","Проверим допустимый размер створок, усиление профиля и нагрузку на фурнитуру.","Согласуем порог, тип дверной ручки и примыкание к существующему проёму.","Проверим парапет, нагрузки, утепление пола и стен. Остекление не заменяет утепление.","Уточним статические нагрузки, безопасное стекло, вентиляцию и солнечный нагрев.","Согласуем сезонность, направляющие, защиту от осадков и проветривание."],"fields":["Количество окон","Размеры проёмов"],"objects":["Квартира","Частный дом","Балкон / лоджия","Коммерческий объект"]},"potolki":{"brand":"ЛИНИЯ","title":"Потолок и освещение в едином проекте","intro":"Матовые и сатиновые полотна, теневые профили, световые линии и скрытые карнизы. Подбираем систему вместе с освещением.","area":"Новосибирск и ближайшие населённые пункты","cta":"Замер потолка","services":["Матовый потолок","Сатиновый потолок","Теневой профиль","Парящий потолок","Световые линии","Скрытые карнизы"],"prices":["650","790","1 350","1 750","2 400","1 800"],"facts":[["Полотно и профиль","Подбор фактуры, высоты опуска и примыкания к стенам."],["Свет в одной смете","Светильники, закладные, карнизы и электрика согласуются до монтажа."],["Монтаж и приёмка","Защита отделки, согласование времени работ, проверка геометрии и света."]],"examples":[["Спальня","Матовый потолок, 12 м²","7 800 ₽"],["Гостиная","Теневой профиль, 20 м²","27 000 ₽"],["Кухня-гостиная","Световые линии, 25 м²","60 000 ₽"]],"questions":[["Насколько опустится потолок?","Зависит от высоты профиля, перепадов перекрытия и выбранных светильников."],["Можно ли установить потолок после ремонта?","Да, при готовых стенах и подготовленной электрике; особенности отделки проверим на замере."],["Что влияет на цену кроме площади?","Периметр, углы, трубы, закладные, карнизы, светильники и сложность монтажа."]],"details":["Уточним цвет, ширину полотна, шов, количество углов и высоту профиля.","Проверим отражение светильников и образец фактуры при дневном свете.","Проверим ровность стен и геометрию углов для аккуратного теневого зазора.","Согласуем длину LED, мощность, драйвер и доступ для обслуживания.","Рассчитаем расположение линий, мощность и зоны включения по плану помещения.","Уточним ширину ниши, количество рядов, глубину и расстояние до радиатора."],"fields":["Площадь, м²","Светильники и карнизы"],"objects":["Квартира","Частный дом","Офис","Коммерческое помещение"]},"remont":{"brand":"КОНТУР","title":"Ремонт с понятной сметой и этапами","intro":"От косметического обновления до капитального ремонта квартиры. Планируем работы, закупки и приёмку заранее.","area":"Новосибирск и ближайшие районы области","cta":"Осмотр квартиры","services":["Косметический ремонт","Капитальный ремонт","Ремонт по дизайн-проекту","Ремонт в новостройке","Ванная под ключ","Кухня и гостиная"],"prices":["9 500","18 500","26 000","16 500","28 000","15 500"],"facts":[["Смета по видам работ","Отдельно демонтаж, инженерия, черновые и чистовые работы."],["Поэтапная приёмка","Согласуем контрольные точки, сроки и изменения до их выполнения."],["Материалы и логистика","Список закупок, согласование замен, график поставок и вывоз отходов."]],"examples":[["Студия 30 м²","Косметический ремонт","285 000 ₽"],["Квартира 48 м²","Капитальный ремонт","888 000 ₽"],["Новостройка 60 м²","Подготовка и отделка","990 000 ₽"]],"questions":[["Что не входит в базовую цену?","Чистовые материалы, мебель, техника и дополнительные работы вне согласованной сметы."],["Можно ли менять проект во время ремонта?","Да, после письменного согласования стоимости, срока и влияния на другие этапы."],["Как контролировать скрытые работы?","Фиксировать этапы до закрытия, проверять инженерные системы и согласовывать акты приёмки."]],"details":["Оценим состояние стен, полов и потолка, необходимость локального ремонта и защиты мебели.","Проверим демонтаж, электрику, трубы, основания и возможные дефекты после вскрытия.","Сверим чертежи, спецификации, узлы и доступность материалов до начала работ.","Уточним комплектацию застройщика, разводку инженерии и требования к шумоизоляции.","Уточним гидроизоляцию, уклоны, доступ к коммуникациям и раскладку плитки.","Согласуем электровыводы, вентиляцию, зоны освещения и подготовку под мебель."],"fields":["Площадь, м²","Состояние и объём работ"],"objects":["Новостройка","Вторичное жильё","Частный дом","Коммерческое помещение"]}},slug=location.pathname.split('/').filter(Boolean).find(x=>cfgs[x]);if(!slug)return;const cfg=cfgs[slug], q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const e=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const key='commercial-demo-v1:'+slug,statuses=['Новая','В работе','Замер / встреча','Смета отправлена','Закрыта'];
const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return[]}},save=a=>{try{localStorage.setItem(key,JSON.stringify(a));return true}catch{return false}};
const options=a=>a.map(x=>'<option>'+e(x)+'</option>').join('');
const btn=(label,subject)=>'<button class="biz-btn primary" data-biz-request="'+e(subject)+'">'+e(label)+' ↗</button>';
function form(subject,inline=false) {
  const estimate=subject==='Расчёт' ? [
    q('#summary')?.textContent,
    q('#amount')?.textContent,
    Array.from(q('#breakdown')?.children || [], row =>
      Array.from(row.children, cell => cell.textContent).join(': ')).join('; ')
  ].filter(Boolean).join(' · ') : '';
  return demoLeads.render({
    brand:cfg.brand, subject, page:location.pathname.split('/').pop()||'index.html',
    estimate, heading:inline ? 'Тестовая заявка' : subject
  });
}
function open(subject){let d=q('#modal'),b=q('#modalBody');if(!d||!b){location.href='contacts.html';return}b.innerHTML=form(subject);if(!d.open)d.showModal()}
document.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-request],[data-biz-request]');
  if(!button) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  open(button.dataset.bizRequest||button.dataset.request||'Консультация');
},true);
const portfolioLink='<a href="https://antonportfolio.ru/#contact">Хочу похожий сайт ↗</a>';
const hasCustomHeader=document.body.matches('.ceiling-home,.repair-home');
const top='<div class="biz-top"><div class="wrap"><span>Демо-сайт · Новосибирск</span><div class="biz-links"><a href="contacts.html">Как работает заявка</a>'+(hasCustomHeader ? '' : portfolioLink)+'</div></div></div>';
if(!q('.biz-top')) document.body.insertAdjacentHTML('afterbegin',top);
if(slug!=='remont'){
const topbar=q('.biz-top');if(topbar){topbar.querySelector('span').textContent='Новосибирск · Демо';topbar.querySelector('a')?.remove()}
}
const footer=q('footer .wrap');
if(footer&&!q('.biz-footer')){
  footer.insertAdjacentHTML('afterbegin','<div class="biz-footer"><a href="contacts.html">Тестовая заявка</a><a href="'+demoLeads.journal+'" target="_blank" rel="noopener noreferrer">Журнал заявок ↗</a>'+(hasCustomHeader ? portfolioLink : '')+'</div>');
}
if(slug==='remont'||!location.pathname.endsWith('/calc.html'))document.body.insertAdjacentHTML('beforeend','<div class="biz-floating"><button data-biz-request="Консультация">Попробовать тестовую заявку ↗</button></div>');
qa('[data-biz-inline]').forEach(x=>x.innerHTML=form('Консультация',true));
let page=location.pathname.split('/').pop()||'index.html',main=q('main'),idx=Number(page.match(/^service-(\d+)\.html$/)?.[1])-1;
if(main&&idx>=0&&idx<cfg.services.length){main.insertAdjacentHTML('beforeend','<section class="biz-block wrap"><div class="biz-kicker">Подробности услуги</div><h2>Что важно учесть перед заказом</h2><p>'+e(cfg.details[idx])+'</p><div class="biz-grid"><article><h3>Стоимость</h3><div class="biz-price">от '+e(cfg.prices[idx])+' ₽/м²</div><p>Базовый демонстрационный тариф. Точная стоимость после уточнения объёма.</p></article><article><h3>Что подготовить</h3><p>Фото объекта, размеры, район, пожелания по срокам и комплектации.</p></article><article><h3>Как заказать</h3><p>Оставьте заявку, согласуйте осмотр и получите предложение с составом работ.</p></article></div>'+btn('Обсудить услугу',cfg.services[idx])+'</section>')}
if(slug==='remont'&&main&&page==='calc.html')main.insertAdjacentHTML('beforeend','<section class="biz-block wrap"><div class="biz-kicker">Следующий шаг</div><h2>От расчёта к точной смете</h2><div class="biz-grid"><article><h3>01. Настройте параметры</h3><p>Выберите комплектацию и необходимые дополнительные работы.</p></article><article><h3>02. Откройте тестовую форму</h3><p>Расчёт автоматически прикрепится к заявке.</p></article><article><h3>03. Уточним детали</h3><p>Тестовый ответ появится в закрытом журнале Яндекс Форм.</p></article></div>'+btn('Получить расчёт','Расчёт')+'</section>');
if(main&&page==='about.html')main.insertAdjacentHTML('beforeend','<section class="biz-block wrap"><h2>Что согласовываем до начала работ</h2><div class="biz-grid">'+cfg.facts.map(([h,t])=>'<article><h3>'+e(h)+'</h3><p>'+e(t)+'</p></article>').join('')+'</div><p>Договор, сроки, порядок оплаты и гарантийные условия согласуются до начала работ. Документы и реквизиты компании добавляются при запуске.</p>'+btn('Обсудить объект','Консультация')+'</section>');
let manager=q('#biz-manager');if(manager){
function render(){let a=read(),counts=[a.length,a.filter(x=>x.status==='Новая').length,a.filter(x=>x.status==='Закрыта').length];manager.innerHTML='<p>На этой странице сохранены старые тесты текущего браузера. <a href="'+demoLeads.journal+'" target="_blank" rel="noopener noreferrer">Новые заявки в Яндекс Формах ↗</a></p><div class="biz-stats">'+counts.map((n,i)=>'<div><b>'+n+'</b>'+['Всего заявок','Новые','Закрытые'][i]+'</div>').join('')+'</div><div class="biz-actions"><button class="biz-btn" data-biz-sample>Добавить пример</button><button class="biz-btn" data-biz-export>Скачать CSV</button><button class="biz-btn" data-biz-clear>Очистить тестовые заявки</button></div><div class="biz-leads">'+(a.length?a.map(x=>'<article class="biz-lead"><div class="biz-lead-top"><strong>'+e(x.id)+' · '+e(x.service)+'</strong><select aria-label="Статус заявки" data-biz-status="'+e(x.id)+'">'+statuses.map(s=>'<option '+(s===x.status?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div>'+e(x.name)+' · '+e(x.contact)+' · '+e(x.channel)+'</div><div>'+e(x.object)+' · '+e(x.size)+' · '+e(x.details)+' · '+e(x.area)+'</div><div>'+e(x.estimate)+'</div><div>'+e(x.message)+'</div><small>'+e(new Date(x.created).toLocaleString('ru-RU'))+' · '+e(x.source)+' · '+e(x.time)+'</small></article>').join(''):'<p>Пока нет заявок. Отправьте тестовую заявку с сайта или добавьте пример.</p>')+'</div>'}
manager.addEventListener('change',ev=>{let id=ev.target.dataset.bizStatus;if(!id)return;let a=read(),x=a.find(y=>y.id===id);if(x){x.status=ev.target.value;save(a);render()}});
manager.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-biz-sample')){let a=read();a.unshift({id:'EX-'+Date.now().toString(36),name:'Тестовый клиент',contact:'@example_test',service:cfg.services[0],object:cfg.objects[0],size:'45',details:'Уточнить комплектацию',area:'Новосибирск',channel:'Telegram',time:'12:00–16:00',message:'Демонстрационная заявка',estimate:'',status:'Новая',created:new Date().toISOString(),source:'demo'});save(a);render()}if(b.hasAttribute('data-biz-clear')&&confirm('Удалить все тестовые заявки этого сайта?')){save([]);render()}if(b.hasAttribute('data-biz-export')){let keys=['id','created','status','service','name','contact','object','size','details','area','channel','time','estimate','message','source'];let quote=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};let csv='\ufeff'+[keys.join(';'),...read().map(x=>keys.map(k=>quote(x[k])).join(';'))].join('\r\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=slug+'-leads.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}});render()}
})();

;(()=>{if(!location.pathname.includes("/remont/")){let css=document.createElement("style");css.textContent=`.atelier{--tone:#24594c;--wash:#edf2ed;--radius:12px;width:100%;margin:16px auto 60px;scroll-margin-top:100px;font:inherit;color:#202b29;text-align:left;line-height:1.45}
.atelier.w,.atelier.p{width:min(1160px,92%);margin-top:30px}
.atelier.w{--tone:#006962;--wash:#edf6f6;--radius:4px}
.atelier.p{--tone:#40382f;--wash:#f6f2ec;--radius:3px}
.atelier *{box-sizing:border-box;min-width:0}
.atelier .ax-top,.atelier .ax-tabs,.atelier .ax-choices,.atelier .ax-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.atelier .ax-top,.atelier .ax-row{justify-content:space-between;margin-bottom:16px}
.atelier .ax-layout{display:grid;grid-template-columns:1.35fr 1fr;gap:clamp(22px,4vw,70px);align-items:start}
.atelier .ax-preview{background:var(--wash);border-radius:var(--radius);overflow:hidden;text-align:center;padding:12px}
.atelier .ax-preview svg{width:100%;height:265px;display:block}
.atelier .ax-photo{display:block;width:100%;height:clamp(200px,24vw,345px);object-fit:cover;border-radius:var(--radius);margin-bottom:10px}
.atelier .ax-group,.atelier .ax-sash{margin:22px 0}
.atelier .ax-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.atelier h3{font-size:21px;line-height:1.18;font-weight:600;letter-spacing:-.03em;color:inherit;margin:18px 0 12px}
.atelier label{display:flex;flex-direction:column;gap:6px;justify-content:flex-end;font:inherit;font-size:14px}
.atelier input,.atelier select,.atelier button{font:inherit;font-size:15px;line-height:1.3;text-transform:none;letter-spacing:normal;color:inherit;background:#fff;box-shadow:none;padding:11px 12px;border:1px solid #ccd3cf;border-radius:var(--radius);min-height:44px;cursor:pointer;margin:0}
.atelier input,.atelier select{width:100%;font-size:16px;appearance:auto;height:48px}
.atelier input:invalid{border:2px solid #bc412f}
.atelier .ax-tick{flex-direction:row;align-items:center;justify-content:start;padding:9px 0;cursor:pointer}
.atelier input[type=checkbox]{height:19px;width:19px;min-height:0;flex:none;accent-color:var(--tone)}
.atelier button:hover,.atelier button:focus-visible{border-color:var(--tone)}
.atelier button[aria-pressed=true],.atelier button.ax-main{background:var(--tone);color:white;border-color:var(--tone)}
.atelier button:disabled{opacity:.35;cursor:not-allowed}
.atelier .ax-choices{margin:9px 0}
.atelier .ax-choices button{flex:1}
.atelier .ax-choices svg{display:block;width:44px;margin:3px auto 9px}
.atelier .ax-bill{background:var(--wash);padding:clamp(18px,2.4vw,36px);border-radius:var(--radius);position:sticky;top:98px}
.atelier .ax-price{font-size:clamp(32px,3.8vw,52px);font-weight:600;letter-spacing:-.05em;display:block;line-height:1.2;color:var(--tone);margin:7px 0 22px}
.atelier .ax-row{font-size:15px;line-height:1.35;border:0;border-bottom:1px solid #172e2826;border-radius:0;padding:11px 0;margin:0;background:transparent;text-align:left;width:100%;flex-wrap:nowrap}
.atelier .ax-row b{white-space:nowrap;font-weight:600}
.atelier small,.atelier p{display:block;font:inherit;font-size:14px;color:#52605b;line-height:1.5;margin:12px 0}
.atelier small{font-size:13px;margin:0}
.atelier button.ax-main,.atelier .ax-save{display:block;width:100%;padding:15px;font-weight:600;margin:12px 0}
.atelier .ax-reset{border:0;text-decoration:underline;background:none;font-size:14px}
.atelier button[data-delete]{color:#923e30;border:0;background:none;text-decoration:underline}
@media(max-width:800px){.atelier .ax-layout{grid-template-columns:100%;gap:8px}.atelier .ax-bill{position:static}.atelier .ax-preview svg{height:auto}.atelier .ax-pair{gap:10px}.atelier .ax-choices button{flex:1 0 38%;padding:9px 5px;font-size:14px}.atelier .ax-choices button[data-pick=num],.atelier .ax-choices button[data-pick=focus]{flex:1;font-size:13px}.atelier select{padding:9px 4px;font-size:15px}.atelier .ax-top{gap:3px}.atelier .ax-group{margin:16px 0}.atelier .ax-row{font-size:14px}}
@media(max-width:360px){.atelier .ax-pair{grid-template-columns:100%}}

.ax-show{margin:40px auto 55px;text-align:left}
.ax-show h2{font-size:clamp(25px,3vw,42px);letter-spacing:-.04em;margin:0 0 20px}
.ax-show>div{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.ax-show>div>a{display:flex;flex-direction:column;gap:6px;border-top:1px solid currentColor;padding:16px 0;color:inherit;text-decoration:none}
.ax-show>div>a:hover{opacity:.72}
.ax-show strong{font-size:22px;letter-spacing:-.03em}
.ax-show small,.ax-show p{font-size:14px;opacity:.8;margin:0}
.ax-model-link{display:block;font-size:14px;margin:10px 0;text-decoration:underline}
.atelier .ax-jump{display:none}
.atelier .ax-plan{padding:10px 0;text-align:center;background:var(--wash);border-radius:var(--radius)}
.atelier .ax-plan svg{display:block;width:100%;height:145px}
.atelier .ax-bill{scroll-margin:100px;position:static}
@media(min-width:801px) and (min-height:820px){.atelier .ax-bill{position:sticky;top:78px;max-height:calc(100vh - 90px);overflow:auto}}
@media(max-width:800px){.ax-show>div{grid-template-columns:1fr;gap:0}.ax-show>div>a{display:grid;grid-template-columns:1fr auto;align-items:center;font-size:15px}.ax-show strong{grid-column:2;grid-row:1/3;font-size:16px}.atelier .ax-jump{display:flex;position:sticky;bottom:8px;z-index:4;justify-content:space-between;align-items:center;width:100%;background:var(--tone);color:white;padding:13px 15px;margin-top:12px;border:0;box-shadow:0 5px 16px #132f3820}.atelier .ax-jump b{font-size:18px}}

.ax-title{width:min(1160px,92%);margin:24px auto 0;font-size:clamp(28px,4vw,48px);font-weight:550;letter-spacing:-.04em;line-height:1.08}.atelier .ax-jump[hidden]{display:none}
`;document.head.append(css)}})();
;(()=>{
const mode=location.pathname.includes('/okna/')?'w':location.pathname.includes('/potolki/')?'p':document.querySelector('#megabtn')?'f':'';
if(!mode)return;
const $=s=>document.querySelector(s), money=x=>Math.round(x).toLocaleString('ru-RU')+' ₽',esc=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';'),round=x=>Math.round(x*100)/100;
function showroom(){
const f=mode==='f',w=mode==='w',node=$(f?'.forma-showroom':w?'.window-start':'.ceiling-catalog-start');
if(!node||$('.ax-show')||node.querySelector('.ax-model-link'))return;
const options=f?items.filter(i=>i.cat==='kitchen').slice(0,3).map(i=>[i.layout,i.title,'от '+money(i.price),'#calculator?model='+i.id]):
w?[['Одностворчатое','80 × 130 см','от 8 840 ₽','calc.html?width=80&height=130&num=1'],['Двухстворчатое','140 × 140 см','от 18 460 ₽','calc.html?width=140'],['Трёхстворчатое','210 × 140 см','от 28 590 ₽','calc.html?width=210&num=3']]:
[['Спальня · 12 м²','Матовый потолок','от 7 800 ₽','calc.html?area=12'],['Кухня · 12 м²','6 точечных светильников','от 11 100 ₽','calc.html?area=12&spots=6&room=0'],['Гостиная · 20 м²','4 м световых линий','от 30 000 ₽','calc.html?area=20&line=4&room=2']];
if(f){
 node.querySelectorAll('.forma-model-info').forEach((el,i)=>{
 const parent=el.closest('a');if(parent||!options[i])return;
 el.insertAdjacentHTML('afterend','<a class="ax-model-link" href="'+options[i][3]+'">Рассчитать по своим размерам ↗</a>');
 });
 return
}
node.insertAdjacentHTML('afterend','<section class="wrap ax-show"><h2>'+(w?'Выберите окно для расчёта':'Примеры смет')+'</h2><div>'+options.map(([a,b,c,d])=>'<a href="'+d+'"><small>'+a+'</small><span>'+b+'</span><strong>'+c+' ↗</strong></a>').join('')+'</div><p>'+(w?'Базовый профиль, одна открывающаяся створка. В расчёте можно добавить отделку и монтаж.':'В цену входят полотно и монтаж. Светильники оплачиваются отдельно.')+'</p></section>');
}


function start(){
showroom();
document.querySelectorAll('button,a,h2,small,p').forEach(el=>{
 if(el.children.length)return;
 let v=el.textContent.trim();
 let text={'Попробуйте тестовую заявку':'Обсудить проект','Открыть тестовую форму ↗':'Оставить заявку ↗','Тестовая заявка':'Оставить заявку','Попробовать тестовую заявку':'Обсудить проект','Выберите, что нужно остеклить. Для обычного окна можно сразу проверить цену по размерам.':'Укажите размеры окна и выберите, как будут открываться створки.','Демо-цена конструкции. Монтаж и доставка отдельно.':'Цена окна без монтажа и доставки.'}[v];
 if(typeof text==='string')el.textContent=text;
});

if(!mode)return;
const floating=$('.biz-floating button');if(floating)floating.textContent='Обсудить проект ↗';
if(mode==='f'){
 document.addEventListener('click',e=>{
 let a=e.target.closest('a,button');if(!a)return;
 let m=items.find(i=>i.title===a.dataset.request);
 if(m&&a.closest('.product')){e.preventDefault();e.stopImmediatePropagation();location.hash='calculator?model='+m.id}
 },true);
 function refresh(){showroom();
 document.querySelectorAll('.detail .notice').forEach(n=>{if(n.textContent.includes('Референс интерьера'))n.textContent='Фото для примера. Цвет и размеры можно выбрать отдельно.'});
 document.querySelectorAll('.product [data-request]').forEach(n=>{if(items.some(m=>m.title===n.dataset.request))n.textContent='Рассчитать'});

 let model=items.find(x=>'#product/'+x.id===location.hash.split('?')[0]);
 if(model)document.querySelectorAll('.detail a[href^="#calculator"]').forEach(a=>{a.href='#calculator?model='+model.id;a.textContent='Изменить размеры'});
 let f=$('#calcform');if(!f)return;
 let el=f.closest('.split');if(!el)return;
 let params=new URLSearchParams(location.hash.split('?')[1]||'');
 let m=items.find(x=>x.id===+params.get('model'))||items.find(x=>x.cat===params.get('cat'))||items[0];
 install(el,m);
 }
 window.addEventListener('hashchange',()=>setTimeout(refresh,0));refresh()
}else{
 let el=$('#calc');if(!el||!location.pathname.endsWith('/calc.html'))return;
 install(el);
}}
function install(el,model){
 const w=mode==='w',p=mode==='p',f=mode==='f',query=new URLSearchParams(location.search);
 const k=new URLSearchParams(location.search),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),startArea=clamp(+k.get('area')||12,5,100);
 function fresh(m){
 if(w)return {width:clamp(Math.round(+query.get('width')||140),60,300),height:clamp(Math.round(+query.get("height")||140),60,250),num:clamp(Math.round(+query.get("num")||2),1,3),s0:2,s1:0,s2:0,profile:0,glass:0,color:0,mesh:0,sill:0,trim:0,install:0,remove:0,qty:1};
 if(p)return {room:k.has("room")?clamp(Math.round(+k.get("room")||0),0,5):1,area:startArea,shape:0,x:4,y:3,texture:0,edge:0,line:clamp(round(+k.get('line')||0),0,100),spots:clamp(Math.round(+k.get("spots")||0),0,60),pipe:0,extra:0,curtain:0,lamp:0};
 return {id:m.id,layout:Math.max(0,['Прямая','Угловая','П-образная','С островом'].indexOf(m.layout)),material:Math.max(0,['ЛДСП','МДФ','Эмаль','Шпон'].indexOf(m.material)),a:300,b:210,c:160,island:160,depth:85,h:0,hardware:1,top:0,install:1,doors:0,drawers:3,high:240,wide:m.cat==='bath'?100:240,basin:0};
 }
 let s=fresh(model),list=[],idx=0,active=0,report='',result,ok=true;
 if(w)s.num=clamp(s.num,Math.ceil(s.width/150),Math.floor(s.width/40));
 const root=document.createElement('div');root.className='atelier '+mode;el.replaceWith(root);
 if(!f){root.insertAdjacentHTML('beforebegin','<h1 class="ax-title">'+(w?'Соберите своё окно':'Расчёт потолка и освещения')+'</h1>');document.querySelectorAll('.biz-floating,main .biz-block').forEach(n=>n.remove())}
 root.innerHTML='<div class="ax-top"><div class="ax-tabs"></div><button type="button" class="ax-reset">Сбросить</button></div><div class="ax-layout"><div class="ax-left"><div class="ax-preview"></div><div class="ax-controls"></div><button class="ax-jump" data-jump></button></div><aside class="ax-bill"></aside></div>';
 const find=a=>root.querySelector(a),sel=(id,title,labels)=>'<label>'+title+'<select data-key="'+id+'">'+labels.map((v,i)=>'<option value="'+i+'" '+(s[id]===i?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>',
 num=(id,label,min,max,step=1)=>'<label>'+label+'<input type="number" inputmode="'+(step===1?'numeric':'decimal')+'" required min="'+min+'" max="'+max+'" step="'+step+'" value="'+s[id]+'" data-key="'+id+'"></label>',
 tick=(id,label)=>'<label class="ax-tick"><input type="checkbox" data-key="'+id+'" '+(s[id]?'checked':'')+'>'+label+'</label>',
 group=(title,body)=>'<div class="ax-group"><h3>'+title+'</h3><div class="ax-pair">'+body+'</div></div>',
 choices=(id,labels,icons=[])=>'<div class="ax-choices">'+labels.map((a,i)=>'<button data-pick="'+id+'" data-v="'+i+'" aria-pressed="'+(s[id]===i)+'">'+(icons[i]||'')+a+'</button>').join('')+'</div>',
 rooms=['Кухня','Спальня','Гостиная','Детская','Коридор','Ванная'],layouts=['Прямая','Угловая','П-образная','С островом'],mats=['ЛДСП','МДФ','Эмаль','Шпон'],tops=['Ламинат 38 мм','Компакт-плита','Кварцевый агломерат'],hard=['Стандарт','С доводчиками','Премиум'],profiles=['Базовый','Теплосберегающий','Панорамный'],opens=['Глухая','Поворотная','Поворотно-откидная'],colors=['Белый','Антрацит','Дуб'],edges=['Стандартный','Теневой','Парящий'],texture=['Матовый','Сатиновый'],doors=['Распашные','Купе','Открытые секции'];
 const cat=()=>model.cat,kitchen=()=>f&&cat()==='kitchen',svg=(inner,v='0 0 360 202')=>'<svg aria-hidden="true" viewBox="'+v+'">'+inner+'</svg>',rect=(x,y,a,b,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+fill+'" stroke="'+stroke+'"/>',txt=(x,y,a)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="currentColor" font-size="12">'+a+'</text>';
 function controls(){
 let html='';
 if(f){
 html=group('Модель',sel('type','Мебель',Object.values(categories))+sel('model','Из каталога',items.filter(i=>i.cat===cat()).map(i=>i.title)));
 if(kitchen()){
 html+=choices('layout',layouts,['M5 5H43','M5 26V5H43','M5 26V5H43V26','M5 26V5H43M18 22H37'].map(d=>svg('<path d="'+d+'" stroke="currentColor" fill="none" stroke-width="6"/>','0 0 48 32')));
 html+='<div class="ax-plan"></div>';html+=group('Размеры, см',num('a','Основной ряд',100,700)+(s.layout?num('b','Боковой ряд',60,600):'')+(s.layout===2?num('c','Третий ряд',60,600):'')+(s.layout===3?num('island','Длина острова',80,350)+num('depth','Глубина острова',60,150):'')+sel('h','Верхние шкафы',['72 см','90 см','До потолка','Без верхнего ряда']));
 }else html+=group('Размеры и наполнение',num('wide','Ширина, см',40,600)+(cat()==='wardrobe'?num('high','Высота, см',150,320)+sel('doors','Двери',doors):cat()==='bath'?sel('basin','Раковина',['Без раковины','Накладная','Встраиваемая']):'')+num('drawers','Выдвижные ящики',0,20));
 html+=group('Комплектация',sel('material','Фасады',mats)+sel('hardware','Фурнитура',hard)+(kitchen()?sel('top','Столешница',tops):'')+tick('install','Доставка и сборка'));
 }else if(w){
 html=group('Размеры проёма',num('width','Ширина, см',60,300)+num('height','Высота, см',60,250))+'<h3>Количество створок</h3>'+choices('num',['','1','2','3'])+'<div class="ax-sash"></div>'+group('Комплектация',sel('profile','Профиль',profiles)+sel('glass','Стеклопакет',['Однокамерный','Двухкамерный','Энергосберегающий'])+sel('color','Цвет рамы',colors)+num('qty','Таких окон',1,30))+group('Дополнительно',tick('mesh','Сетки на открывающиеся створки')+tick('sill','Подоконник и отлив')+tick('trim','Отделка откосов')+tick('remove','Демонтаж')+tick('install','Монтаж'));
 }else{
 html=group('Помещение',sel('room','Комната',rooms)+sel('shape','Как измеряли',['Знаю площадь','По длине и ширине']))+(s.shape?group('Размеры комнаты',num('x','Длина, м',1,15,.01)+num('y','Ширина, м',1,15,.01)):group('Размеры комнаты',num('area','Площадь, м²',1,225,.01)))+group('Полотно и примыкание',sel('texture','Фактура',texture)+sel('edge','Профиль по периметру',edges))+group('Освещение',num('spots','Точечные, шт.',0,60)+num('line','Световая линия, м',0,100,.01)+num('lamp','Люстры, шт.',0,10))+group('Дополнительные работы',num('curtain','Скрытый карниз, м',0,50,.01)+num('pipe','Обходы труб, шт.',0,30)+num('extra','Углы сверх четырёх',0,40));
 }
 find('.ax-controls').innerHTML=html;
 if(f){find('[data-key=type]').value=Object.keys(categories).indexOf(cat());find('[data-key=model]').value=items.filter(i=>i.cat===cat()).indexOf(model)}
 if(w)find('[data-pick=num]').remove();
 update();
 }
 function quote(){
 let lines=[],name,desc,art='',note='',add=(label,val)=>{if(val>0)lines.push([label,Math.round(val)])};
 if(f){
 let init=fresh(model),base=model.price,ratio,fac=[.78,1,1.21,1.43],mult=fac[s.material]/fac[init.material];
 name=model.title;desc=mats[s.material]+', '+hard[s.hardware];
 if(kitchen()){
 let length=t=>t.a+(t.layout?t.b:0)+(t.layout===2?t.c:0)+(t.layout===3?t.island*t.depth/85:0);
 ratio=length(s)/length(init);
 let first=model.id===1;
 add('Корпуса и фасады',(first?116000:base*.59)*ratio*(.45+.55*mult)*[1,1.1,1.22,.72][s.h]);
 add('Столешница',(first?32000:base*.16)*ratio*[1,1.65,2.7][s.top]);
 add('Фурнитура',(first?24000:base*.12)*ratio*[.7,1,1.65][s.hardware]);
 if(s.install)add('Доставка и сборка',(first?26000:base*.13)*(.4+.6*ratio));
 desc=layouts[s.layout]+' · '+[s.a,s.layout?s.b:null,s.layout===2?s.c:null].filter(Boolean).join(' + ')+' см'+(s.layout===3?', остров '+s.island+' × '+s.depth+' см':'')+' · '+desc+' · '+tops[s.top]+' · '+['верх 72 см','верх 90 см','до потолка','без верхних шкафов'][s.h];
 note='Размеры рядов укажите без повторного учёта углов. Техника, мойка и подключение оплачиваются отдельно.';
 }else{
 ratio=s.wide/init.wide*(cat()==='wardrobe'?s.high/240:1);
 add('Корпус и фасады',base*.73*ratio*(.5+.5*mult)*(cat()==='wardrobe'?[1,1.18,.72][s.doors]:1));
 add('Наполнение и фурнитура',base*.14*(.6*ratio+.4*s.drawers/3)*[.75,1,1.55][s.hardware]);
 if(cat()==='bath')add('Раковина',[0,8000,12500][s.basin]);
 if(s.install)add('Доставка и сборка',base*.13*(.5+.5*ratio));
 desc=s.wide+' см'+(cat()==='wardrobe'?' × '+s.high+' см, '+doors[s.doors]:'')+' · '+desc+' · ящиков: '+s.drawers;
 note='Замер нужен для проверки зазоров, креплений и размеров секций.';
 }
 art='<img class="ax-photo" alt="'+esc(name)+'" src="'+(globalThis.FORMA_EMBEDDED_PHOTOS?.[model.photo]||'')+'"><small>Фото модели из каталога. Изменения отражаются в смете.</small>';
 }else if(w){
 let a=s.width*s.height/10000,parts=Array.from({length:s.num},(_,i)=>s['s'+i]),moving=parts.filter(Boolean).length;
 name='Окно '+s.width+' × '+s.height+' см';desc=profiles[s.profile]+' · '+['однокамерный','двухкамерный','энергосберегающий'][s.glass]+' · '+colors[s.color]+' · '+parts.map(i=>opens[i]).join(' / ');
 add('Рама и стеклопакет',a*([8500,11500,18500][s.profile]+[0,1400,2400][s.glass]));
 add('Дополнительные секции',1800*(s.num-1));
 let hardware=parts.reduce((sum,v)=>sum+[0,1350,2100][v],0),baseGlass=lines[0][1],allowance=Math.min(2100,Math.round(baseGlass*.4));
 lines[0][1]-=allowance;add('Механизмы открывания',Math.round(hardware*allowance/2100));
 add('Ламинация',a*[0,2100,2600][s.color]);if(s.mesh)add('Сетки × '+moving,moving*1800);
 if(s.sill)add('Подоконник и отлив',3500*s.width/140);
 if(s.trim)add('Откосы',(s.width+2*s.height)*8);
 if(s.install)add('Монтаж',Math.max(3000,2200*a));if(s.remove)add('Демонтаж',1200);
 if(s.qty>1){name+=' × '+s.qty+' шт.';lines.forEach(r=>r[1]*=s.qty)}
 note='Доставка отдельно. Для эскиза принята ширина секции от 40 до 150 см. Возможность изготовления проверит мастер.';
 let scale=Math.min(285/s.width,146/s.height),W=scale*s.width,H=scale*s.height,x=180-W/2,y=96-H/2,B=W/s.num;
 art=svg(rect(x-4,y-4,W+8,H+8,['#fcfcfa','#36454a','#a77a52'][s.color],'#687f82')+parts.map((n,i)=>{
 let l=x+B*i,r=l+B;
 return '<g data-pane="'+i+'" style="cursor:pointer">'+rect(l+2,y,B-4,H,i===active?'#b4e0df':'#deecec',i===active?'#07766e':'#8ca5a6')+'<path d="'+(n?'M'+(l+3)+' '+y+' L'+(r-3)+' 96 L'+(l+3)+' '+(y+H):'')+(n===2?' M'+l+' '+(y+H)+' L'+(l+B/2)+' '+y+' L'+r+' '+(y+H):'')+'" fill="none" stroke="#487674"/>'+txt(l+B/2,100,i+1)+'</g>'}).join('')+txt(180,193,s.width+' см')+'<g transform="translate(18 96) rotate(-90)">'+txt(0,0,s.height+' см')+'</g>')+'<small>Выберите створку на схеме, чтобы изменить открывание.</small>';
 }else{
 let a=s.shape?round(s.x*s.y):s.area,per=s.shape?round(2*(s.x+s.y)):round(4*Math.sqrt(a));
 name=rooms[s.room]+' · '+a+' м²';desc=texture[s.texture]+' · '+edges[s.edge]+' профиль · '+(s.shape?s.x+' × '+s.y+' м':'периметр примерно '+per+' м');
 add('Полотно с монтажом · '+a+' м²',a*[650,790][s.texture]);add(edges[s.edge]+' профиль · '+per+' м',per*[0,550,900][s.edge]);
 for(let [key,t,r,u] of [['line','Световая линия',4250,'м'],['spots','Монтаж светильников',550,'шт.'],['lamp','Крепление люстры',850,'шт.'],['curtain','Карниз',1750,'м'],['pipe','Обходы труб',450,'шт.'],['extra','Углы',250,'шт.']])add(t+' · '+s[key]+' '+u,s[key]*r);
 note=(s.shape?'Периметр '+per+' м. ':'Периметр оценён для квадратной комнаты. ' )+'Светильники и люстры приобретаются отдельно.';
 let ratio=s.shape?s.x/s.y:1,fw=Math.min(297,158*ratio),fh=fw/ratio,l=180-fw/2,t=94-fh/2;
 let dots=(n,size)=>Array.from({length:n},(_,i)=>{let cols=Math.min(n,Math.ceil(Math.sqrt(n*ratio))),rows=Math.ceil(n/cols),r=Math.floor(i/cols),count=Math.min(cols,n-r*cols);return '<circle cx="'+(l+fw*((i%cols)+.5)/count)+'" cy="'+(t+fh*(r+.5)/rows)+'" r="'+size+'" fill="#fff6c1" stroke="#af915b"/>'}).join('');
 art=svg(rect(l,t,fw,fh,['#d5cdc1','#4b4844','#f2ca78'][s.edge])+rect(l+4,t+4,Math.max(0,fw-8),Math.max(0,fh-8),s.texture?'#e7e5df':'#fffdf7')+(s.line?rect(l+fw*.12,t+fh*.22,fw*.76,4,'#ffe4a0','#d3ac62'):'')+dots(s.spots,3.8)+dots(s.lamp,8)+txt(180,196,a+' м² · '+per+' м по периметру'))+'<small>Схема условная. Точки показывают количество светильников.</small>';
 }
 const total=lines.reduce((n,r)=>n+r[1],0);
 return {lines,desc,art,note,name,total,summary:name+' · '+desc+' · '+lines.map(r=>r[0]+' '+money(r[1])).join(', ')+' = '+money(total)};
 }
 function update(){
 ok=[...root.querySelectorAll('input')].every(i=>i.validity.valid);
 if(w){
 active=Math.min(active,s.num-1);
 root.querySelectorAll('[data-pick=num]').forEach(b=>b.disabled=s.width/b.dataset.v<40||s.width/b.dataset.v>150);
 find('.ax-sash').innerHTML='<h3>Открывание</h3>'+choices('focus',Array.from({length:s.num},(_,i)=>'Створка '+(i+1)))+choices('s'+active,opens);
 find('[data-pick=focus][data-v="'+active+'"]').setAttribute('aria-pressed','true');
 let box=find('[data-key=mesh]');box.disabled=!Array.from({length:s.num},(_,i)=>s['s'+i]).some(Boolean);if(box.disabled){box.checked=false;s.mesh=0}
 }
 find('.ax-jump').hidden=!ok;
 if(!ok){find('.ax-jump').textContent='Проверить размеры';find('.ax-bill').innerHTML='<p role="alert">Проверьте выделенные размеры. '+esc(root.querySelector('input:invalid').validationMessage)+'</p>';return}
 if(kitchen()){
 let scale=Math.min(246/s.a,121/Math.max(150,s.layout?s.b:0,s.layout===2?s.c:0)),a=s.a*scale,b=s.b*scale,c=s.c*scale,x=180-a/2,color='#527666',h=20;
 find('.ax-plan').innerHTML=svg(txt(180,17,s.a+' см')+rect(x,26,a,h,color)+(s.layout?rect(x,46,h,b,color)+txt(x-24,55+b/2,s.b):'')+(s.layout===2?rect(x+a-h,46,h,c,color)+txt(x+a+24,55+c/2,s.c):'')+(s.layout===3?rect(183-s.island*scale/2,80,s.island*scale,s.depth*scale*.65,'#bf9865')+txt(183,71,s.island+' × '+s.depth):''),'0 0 360 180')+'<small>Расположение секций · вид сверху</small>';
 }
 result=quote();list[idx]={state:{...s},result};let total=list.reduce((n,x)=>n+x.result.total,0);
 find('.ax-jump').innerHTML='<b>'+money(total)+'</b>К смете ↓';find('.ax-preview').innerHTML=result.art;
 find('.ax-tabs').innerHTML=f?'<a href="#product/'+model.id+'">К карточке модели ↗</a>':list.map((x,i)=>'<button data-edit="'+i+'" aria-pressed="'+(idx===i)+'">'+(w?'Окно '+(i+1):rooms[x.state.room]+' '+(i+1))+'</button>').join('')+(list.length<6?'<button data-more>+ '+(w?'Ещё окно':'Ещё комната')+'</button>':'');
 report='Итого '+money(total)+'\n'+list.map((x,i)=>(i+1)+'. '+x.result.summary).join('\n');
 find('.ax-bill').innerHTML='<small>Предварительная стоимость</small><strong class="ax-price" aria-live="polite">'+money(total)+'</strong>'+(list.length>1?list.map((x,i)=>'<button class="ax-row" data-edit="'+i+'"><span>'+(i+1)+'. '+esc(x.result.name)+'</span><b>'+money(x.result.total)+'</b></button>').join('')+'<hr>':'')+'<h3>'+esc(result.name)+'</h3><p>'+esc(result.desc)+'</p>'+result.lines.map(([a,b])=>'<div class="ax-row"><span>'+esc(a)+'</span><b>'+money(b)+'</b></div>').join('')+'<p>'+esc(result.note)+'</p>'+(list.length>1?'<button data-delete>Удалить '+(w?'окно':'комнату')+'</button>':'')+'<button class="ax-main" data-send>Обсудить расчёт ↗</button><button class="ax-save" data-save>Скачать смету ↓</button><small>Демо-цены. Итоговую сумму уточняют после замера.</small>';
 }
 root.addEventListener('input',e=>{
 let a=e.target,id=a.dataset.key;if(!id)return;
 if(id==='type'||id==='model'){
 model=id==='type'?items.find(m=>m.cat===Object.keys(categories)[+a.value]):items.filter(i=>i.cat===cat())[+a.value];
 history.replaceState(null,'','#calculator?model='+model.id);s=fresh(model);controls();return}
 if(a.validity.valid)s[id]=a.type==='checkbox'?+a.checked:+a.value;
 if(id==='width'&&a.validity.valid){s.num=clamp(s.num,Math.ceil(s.width/150),Math.floor(s.width/40));root.querySelectorAll('[data-pick=num]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===s.num))}
 if(id==='shape'){if(s.shape){s.x=round(Math.sqrt(s.area));s.y=round(s.area/s.x)}else s.area=round(s.x*s.y);controls()}else update()
 });
 root.addEventListener('click',e=>{
 let a=e.target.closest('button,[data-pane]');if(!a)return;e.stopPropagation();
 let d=a.dataset;
 if(a.matches('.ax-reset')){s=fresh(model);active=0;controls();return}
 if(!ok){root.querySelector('input:invalid').reportValidity();return}
 if(d.jump!=null){find('.ax-bill').scrollIntoView({behavior:'smooth'});return}
 if(d.pane!=null||d.pick==='focus'){active=+(d.pane??d.v);update();return}
 if(d.pick){s[d.pick]=+d.v;controls();find('[data-pick="'+d.pick+'"][data-v="'+d.v+'"]')?.focus({preventScroll:true});return}
 if(d.more!=null){s=fresh();if(w)Object.assign(s,{width:140,height:140,num:2});if(p){s.room=(list.length+1)%rooms.length;s.line=0;s.spots=0}idx=list.length;active=0}
 else if(d.edit!=null){idx=+d.edit;s={...list[idx].state};active=0}
 else if(d.delete!=null){list.splice(idx,1);idx=0;s={...list[0].state};active=0}
 else if(d.save!=null){
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeffПредварительная смета · '+(f?'ФОРМА':w?'ПРОСВЕТ':'ЛИНИЯ')+'\n\n'+report+'\n\nДемонстрационные цены. Точная стоимость после замера.'],{type:'text/plain;charset=utf-8'}));link.download='smeta.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);return}
 else if(d.send!=null){
 let summary=report.length<=1290?report:'Итого '+money(list.reduce((n,x)=>n+x.result.total,0))+' · '+list.map(x=>x.result.name+' '+money(x.result.total)).join('; ');
 if(f)request('Расчёт мебели',summary);
 else {let m=$('#modal');$('#modalBody').innerHTML=demoLeads.render({brand:w?'ПРОСВЕТ':'ЛИНИЯ',page:'calc.html',subject:'Расчёт',heading:'Обсудить расчёт',estimate:summary});m.showModal()}
 return}
 else return;
 controls();root.scrollIntoView({block:'start'})
 });
 controls();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
;(function(){
const script=document.currentScript
const f=document.querySelector('#app'), w=document.querySelector('.window-start'), c=document.querySelector('.ceiling-catalog-start')
const projects=document.querySelector('.mp-projects')
if(!f&&!w&&!c&&!projects)return
const css=document.createElement('link')
css.rel='stylesheet'
css.href=new URL('studio.css',script.src)
document.head.append(css)
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
function carousel(box,slides){
 const stage=el('div','st-stage'),bar=el('div','st-bar')
 bar.innerHTML='<span aria-live="polite"></span><button aria-label="Предыдущее фото">←</button><button aria-label="Следующее фото">→</button><button aria-label="Во весь экран">⛶</button>'
 box.append(stage,bar)
 let n=0,rail
 if(box.classList.contains('st-gallery')){
  rail=el('div','st-rail')
  box.after(rail)
  slides.forEach(([src,title],i)=>{
   const btn=el('button',''),thumb=new Image()
   thumb.src=src
   thumb.alt=title
   btn.append(thumb)
   btn.onclick=()=>show(i)
   rail.append(btn)
  })
 }
 const imgs=slides.map(([src,title],i)=>{
  const img=new Image()
  img.alt=title
  img.fetchPriority=i?'low':'high'
  img.src=src
  stage.append(img)
  return img
 })
 function show(i){
  n=(i+slides.length)%slides.length
  imgs.forEach((img,j)=>img.classList.toggle('shown',n===j))
  const [src,title,url]=slides[n]
  if(rail)Array.from(rail.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)))
  const label=el(url?'a':'span','st-title')
  label.textContent=title+(url?' ↗':'')
  if(url)label.href=url
  bar.firstChild.replaceChildren('0'+(n+1)+' / 0'+slides.length,label)
 }
 const [prev,next,zoom]=bar.querySelectorAll('button')
 prev.onclick=()=>show(n-1)
 next.onclick=()=>show(n+1)
 function swipe(node){
  let x,y
  node.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
  node.addEventListener('touchend',e=>{const a=e.changedTouches[0],dx=a.clientX-x;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(a.clientY-y)*1.6)show(n-Math.sign(dx))},{passive:true})
 }
 swipe(box)
 zoom.onclick=stage.onclick=()=>{
  const dialog=el('dialog','st-zoom')
  const close=el('button','st-close')
  close.textContent='×'
  close.setAttribute('aria-label','Закрыть')
  document.body.append(dialog)
  dialog.append(stage,bar,close)
  swipe(dialog)
  close.onclick=stage.onclick=()=>dialog.close()
  dialog.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()}
  dialog.onclose=()=>{box.append(stage,bar);stage.onclick=zoom.onclick;dialog.remove();zoom.focus({preventScroll:true})}
  dialog.showModal()
  close.focus()
 }
 show(0)
}
function mount(){
 if(f){
  const pic=f.querySelector('.detail .pic')
  if(pic&&!pic.querySelector('.st-expand')){
   const open=el('button','st-expand')
   open.textContent='Увеличить фото ↗'
   open.onclick=()=>{
    const view=el('dialog','st-zoom')
    const img=pic.querySelector('img').cloneNode()
    const close=el('button','st-close')
    close.textContent='×'
    close.setAttribute('aria-label','Закрыть')
    close.onclick=img.onclick=()=>view.close()
    view.onclose=()=>view.remove()
    document.body.append(view)
    view.append(img,close)
    view.showModal()
   }
   pic.append(open)
  }
 }
 const host=f?f.querySelector('.forma-showroom'):w||c
 if(!host||host.querySelector('.st-hero'))return
 const slides=f?[...host.querySelectorAll('article img')].map(img=>[img.getAttribute('src'),img.alt,img.closest('a').getAttribute('href')]).filter(a=>a[0]):(w?[[4180974,'Панорамные окна'],[7061428,'Гостиная'],[6444253,'Широкий проём']]:[[34377945,'Подсветка по периметру'],[34734854,'Скрытый карниз'],[30386994,'Свет на кухне']]).map(([id,title])=>['assets/'+id+'.jpg',title])
 if(!slides.length||f&&slides.length<host.querySelectorAll('article img').length)return
 const hero=el('div','st-hero '+(f?'st-f':w?'st-w':'st-c'))
 const copy=el('div','st-copy')
 const old=host.querySelector('.forma-showroom-title,.window-intro,.ceiling-heading')
 const title=old.querySelector('h1')
 const link=old.querySelector('a')||el('a','')
 copy.innerHTML='<small>'+(f?'Форма   /   Мебель по вашим размерам':w?'Новосибирск   /   Просвет':'Линия   /   Новосибирск')+'</small>'
 if(!f)title.textContent=w?'Окна и остекление':'Натяжные потолки'
 if(w)link.href='calc.html'
 link.textContent=(f?'Рассчитать кухню':w?'Рассчитать окно':'Рассчитать потолок')+'   →'
 link.className='st-action'
 copy.append(title)
 const sub=el('p','')
 sub.textContent=f?'Выберите планировку и фасады, чтобы узнать стоимость кухни.':w?'Укажите размеры и выберите, как будут открываться створки. Сразу увидите цену окна.':'Оттенок полотна, световые линии и скрытые карнизы. Посчитайте стоимость для своей комнаты.'
 copy.append(sub,link)
 hero.append(copy)
 carousel(hero,slides)
 old.replaceWith(hero)
 if(f){
  const h=el('h2','st-section');h.textContent='Кухни и цены';hero.after(h)
 }
 if(c)host.querySelector('.ceiling-specimen-copy h2').textContent='Детали потолка'
}
if(f)new MutationObserver(mount).observe(f,{childList:true,subtree:true,attributes:true,attributeFilter:['src']})
if(f||w||c)mount()
if(projects&&/\/(okna|potolki)\//.test(location.pathname)){
 const slides=[...projects.querySelectorAll('img')].map(img=>[img.src,img.alt])
 const box=el('div','st-hero st-gallery')
 const old=document.querySelector('.reference,#gallery .gallery-layout')
 if(old&&slides.length){old.before(box);carousel(box,slides);old.hidden=true;old.style.display='none'}
}
})()
