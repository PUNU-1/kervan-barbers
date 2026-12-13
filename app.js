{
/* ---------- content ---------- */
const T = {
  en: {
    'nav.services':'Services','nav.barbers':'Barbers','nav.gallery':'Gallery','nav.reviews':'Reviews','nav.visit':'Visit','nav.book':'Book',
    'hero.lede':'Classic cuts, skin fades and hot-towel shaves in the old town. Pick your barber and a free time, and your chair is waiting.',
    'hero.book':'Book a chair','hero.prices':'See prices','hero.f1':'Prices from','hero.f2':'Barbers','hero.f3':'Booking takes','hero.f3v':'1 min',
    'svc.h':'Services and prices','svc.sub':'Every price is fixed and includes a wash, styling and a hot towel. No surprises at the till.',
    'book.h':'Book a chair','book.sub':'Choose a service, a barber and a free time. You get a confirmation straight away.',
    'book.s1':'Service','book.s2':'Barber','book.s3':'Day and time','book.s4':'Your details',
    'book.name':'Name','book.phone':'Phone','book.note':'Note for the barber (optional)',
    'book.demo':'Demo booking: times are sample data and nothing is sent anywhere.',
    'bar.h':'The barbers','bar.sub':'Four chairs, four specialists. Book the one you like, or take the first free chair.',
    'gal.h':'Recent work','gal.sub':'A few of the cuts our regulars ask for most.',
    'rev.h':'What clients say','rev.demo':'Sample reviews written for this demo site.',
    'vis.h':'Visit us','vis.sub':'Two minutes from the main square, next to the old caravanserai gate. Walk-ins welcome when a chair is free.',
    'foot.demo':'A concept site for a fictional barbershop, made for a portfolio.',
    'open.now':'Open now, until {t}','open.later':'Opens today at {t}','open.closed':'Closed now, opens {d} at {t}',
    min:'min',any:'Any barber',anysub:'First free chair',bookWith:'Book with {n}',
    'sum.h':'Your visit','sum.svc':'Service','sum.barber':'Barber','sum.when':'When','sum.dur':'Duration','sum.total':'Total, pay at the shop',
    'sum.pick':'Pick a time to continue.','sum.fill':'Add your name and phone to confirm.','sum.confirm':'Confirm booking',
    'done.h':"You're booked",'done.code':'Booking code','done.note':'Demo only: no message was sent.','done.cancel':'Cancel booking','done.again':'Book another visit',
    'toast.cancel':'Booking cancelled','toast.call':'Demo site: calls are switched off','toast.booked':'Booked. See you soon!',
    'err.name':'Please add your name','err.phone':'Please check the phone number',
    'slots.none':'No free times left on this day. Try the next one.',today:'Today',closed:'Closed'
  },
  ru: {
    'nav.services':'Услуги','nav.barbers':'Барберы','nav.gallery':'Работы','nav.reviews':'Отзывы','nav.visit':'Контакты','nav.book':'Записаться',
    'hero.lede':'Классические стрижки, фейды и бритьё горячим полотенцем в старом городе. Выберите барбера и свободное время, кресло будет ждать вас.',
    'hero.book':'Записаться','hero.prices':'Цены','hero.f1':'Цены от','hero.f2':'Барберов','hero.f3':'Запись за','hero.f3v':'1 мин',
    'svc.h':'Услуги и цены','svc.sub':'Все цены фиксированные: мытьё, укладка и горячее полотенце уже включены. Никаких сюрпризов на кассе.',
    'book.h':'Запись онлайн','book.sub':'Выберите услугу, барбера и свободное время. Подтверждение придёт сразу.',
    'book.s1':'Услуга','book.s2':'Барбер','book.s3':'День и время','book.s4':'Ваши данные',
    'book.name':'Имя','book.phone':'Телефон','book.note':'Комментарий для барбера (необязательно)',
    'book.demo':'Демо-запись: время условное, данные никуда не отправляются.',
    'bar.h':'Барберы','bar.sub':'Четыре кресла, четыре мастера. Выберите своего или первое свободное кресло.',
    'gal.h':'Наши работы','gal.sub':'Несколько стрижек, которые постоянные клиенты просят чаще всего.',
    'rev.h':'Отзывы клиентов','rev.demo':'Примеры отзывов, написанные для этого демо-сайта.',
    'vis.h':'Как нас найти','vis.sub':'Две минуты от главной площади, рядом с воротами старого караван-сарая. Без записи тоже примем, если есть свободное кресло.',
    'foot.demo':'Концепт-сайт вымышленного барбершопа, сделан для портфолио.',
    'open.now':'Открыто до {t}','open.later':'Сегодня откроемся в {t}','open.closed':'Сейчас закрыто, откроемся: {d}, {t}',
    min:'мин',any:'Любой барбер',anysub:'Первое свободное кресло',bookWith:'Записаться',
    'sum.h':'Ваш визит','sum.svc':'Услуга','sum.barber':'Барбер','sum.when':'Когда','sum.dur':'Длительность','sum.total':'Итого, оплата на месте',
    'sum.pick':'Выберите время, чтобы продолжить.','sum.fill':'Укажите имя и телефон, чтобы подтвердить.','sum.confirm':'Подтвердить запись',
    'done.h':'Вы записаны','done.code':'Код записи','done.note':'Это демо: сообщение никуда не отправлено.','done.cancel':'Отменить запись','done.again':'Записаться ещё раз',
    'toast.cancel':'Запись отменена','toast.call':'Демо-сайт: звонки отключены','toast.booked':'Готово, ждём вас!',
    'err.name':'Укажите имя','err.phone':'Проверьте номер телефона',
    'slots.none':'На этот день свободного времени нет. Попробуйте следующий.',today:'Сегодня',closed:'Выходной'
  },
  az: {
    'nav.services':'Xidmətlər','nav.barbers':'Bərbərlər','nav.gallery':'İşlər','nav.reviews':'Rəylər','nav.visit':'Ünvan','nav.book':'Yazıl',
    'hero.lede':'Köhnə şəhərdə klassik saç düzümü, fade və isti dəsmal ilə qırxma. Bərbərinizi və boş vaxtı seçin, kreslo sizi gözləyir.',
    'hero.book':'Növbəyə yazıl','hero.prices':'Qiymətlər','hero.f1':'Minimum qiymət','hero.f2':'Bərbər','hero.f3':'Yazılış','hero.f3v':'1 dəq',
    'svc.h':'Xidmətlər və qiymətlər','svc.sub':'Bütün qiymətlər sabitdir: yuyulma, düzüm və isti dəsmal daxildir. Kassada sürpriz olmur.',
    'book.h':'Onlayn yazılış','book.sub':'Xidməti, bərbəri və boş vaxtı seçin. Təsdiq dərhal gəlir.',
    'book.s1':'Xidmət','book.s2':'Bərbər','book.s3':'Gün və saat','book.s4':'Məlumatlarınız',
    'book.name':'Ad','book.phone':'Telefon','book.note':'Bərbər üçün qeyd (istəyə görə)',
    'book.demo':'Demo yazılış: saatlar nümunədir, heç nə göndərilmir.',
    'bar.h':'Bərbərlər','bar.sub':'Dörd kreslo, dörd usta. İstədiyinizi seçin və ya ilk boş kreslonu götürün.',
    'gal.h':'Son işlərimiz','gal.sub':'Müştərilərimizin ən çox istədiyi düzümlərdən bir neçəsi.',
    'rev.h':'Müştərilər nə deyir','rev.demo':'Bu demo sayt üçün yazılmış nümunə rəylər.',
    'vis.h':'Bizə gəlin','vis.sub':'Mərkəzi meydandan iki dəqiqəlik məsafədə, köhnə karvansaray darvazasının yanında. Kreslo boşdursa, növbəsiz də gələ bilərsiniz.',
    'foot.demo':'Portfolio üçün hazırlanmış uydurma bərbərxana saytı.',
    'open.now':'İndi açıqdır, bağlanış: {t}','open.later':'Bu gün açılış: {t}','open.closed':'İndi bağlıdır, açılış: {d}, {t}',
    min:'dəq',any:'İstənilən bərbər',anysub:'İlk boş kreslo',bookWith:'Yazılın',
    'sum.h':'Vizitiniz','sum.svc':'Xidmət','sum.barber':'Bərbər','sum.when':'Vaxt','sum.dur':'Müddət','sum.total':'Cəmi, ödəniş yerində',
    'sum.pick':'Davam etmək üçün saat seçin.','sum.fill':'Təsdiq üçün ad və telefonu yazın.','sum.confirm':'Yazılışı təsdiqlə',
    'done.h':'Yazıldınız','done.code':'Yazılış kodu','done.note':'Yalnız demo: heç bir mesaj göndərilmədi.','done.cancel':'Yazılışı ləğv et','done.again':'Yenə yazıl',
    'toast.cancel':'Yazılış ləğv edildi','toast.call':'Demo sayt: zənglər söndürülüb','toast.booked':'Hazırdır, sizi gözləyirik!',
    'err.name':'Adınızı yazın','err.phone':'Telefon nömrəsini yoxlayın',
    'slots.none':'Bu gün boş saat qalmayıb. Növbəti günü yoxlayın.',today:'Bu gün',closed:'Bağlıdır'
  }
};
const LOC = {en:'en-GB',ru:'ru-RU',az:'az-Latn-AZ'};
const CUR = '$';

const SERVICES = [
  {id:'classic',dur:45,price:25,name:{en:'Classic cut',ru:'Классическая стрижка',az:'Klassik saç düzümü'},
    desc:{en:'Scissors and clippers, finished with a wash and style.',ru:'Ножницы и машинка, мытьё и укладка.',az:'Qayçı və maşın, sonda yuyulma və düzüm.'}},
  {id:'fade',dur:45,price:28,name:{en:'Skin fade',ru:'Фейд под ноль',az:'Skin fade'},
    desc:{en:'A clean fade to the skin, shaped on top to suit you.',ru:'Плавный переход до кожи и форма сверху под вас.',az:'Dəriyə qədər hamar keçid, üstdə sizə uyğun forma.'}},
  {id:'beard',dur:30,price:15,name:{en:'Beard trim and shape',ru:'Оформление бороды',az:'Saqqal düzümü'},
    desc:{en:'Line-up, trim and a little beard oil.',ru:'Контур, стрижка и масло для бороды.',az:'Kontur, qısaltma və saqqal yağı.'}},
  {id:'combo',dur:75,price:38,name:{en:'Cut and beard',ru:'Стрижка и борода',az:'Saç və saqqal'},
    desc:{en:'Our classic cut plus a full beard shape.',ru:'Классическая стрижка и полное оформление бороды.',az:'Klassik düzüm və tam saqqal forması.'}},
  {id:'shave',dur:45,price:22,name:{en:'Hot-towel shave',ru:'Бритьё горячим полотенцем',az:'İsti dəsmal ilə qırxma'},
    desc:{en:'Straight razor, hot towels and a cooling balm.',ru:'Опасная бритва, горячие полотенца и охлаждающий бальзам.',az:'Ülgüc, isti dəsmallar və sərinləşdirici balzam.'}},
  {id:'kids',dur:30,price:18,name:{en:'Kids cut',ru:'Детская стрижка',az:'Uşaq saç düzümü'},
    desc:{en:'For under-12s, with extra patience on the side.',ru:'До 12 лет, с запасом терпения.',az:'12 yaşadək, bir az da əlavə səbrlə.'}}
];

const BARBERS = [
  {id:'elvin',name:{en:'Elvin',ru:'Эльвин',az:'Elvin'},yrs:11,look:{skin:'#c98d64',hc:'#1d1512',hair:'fade',beard:'short',bg:'#16297a'},
    role:{en:'Head barber. Skin fades, tapers and sharp lines.',ru:'Старший барбер. Фейды, тейперы и чёткие линии.',az:'Baş bərbər. Fade, taper və dəqiq xətlər.'}},
  {id:'murad',name:{en:'Murad',ru:'Мурад',az:'Murad'},yrs:8,look:{skin:'#e3ad86',hc:'#2b1d16',hair:'part',beard:'full',bg:'#d22630'},
    role:{en:'Beard sculpting and hot-towel shaves.',ru:'Оформление бороды и бритьё горячим полотенцем.',az:'Saqqal formalaşdırma və isti dəsmal ilə qırxma.'}},
  {id:'sabina',name:{en:'Sabina',ru:'Сабина',az:'Sabina'},yrs:6,look:{skin:'#f0c6a2',hc:'#5a2e1c',hair:'long',beard:'',bg:'#e9b949'},
    role:{en:'Scissor work and longer, textured styles.',ru:'Работа ножницами и длинные текстурные стрижки.',az:'Qayçı işi və uzun, teksturalı düzümlər.'}},
  {id:'rauf',name:{en:'Rauf',ru:'Рауф',az:'Rauf'},yrs:4,look:{skin:'#a9714c',hc:'#141014',hair:'quiff',beard:'stubble',bg:'#2546c4'},
    role:{en:'Classic cuts, and endless patience with young clients.',ru:'Классика и бесконечное терпение с юными клиентами.',az:'Klassik düzümlər və kiçik müştərilərlə tükənməz səbr.'}}
];

const CUTS = [
  {hair:'fade',beard:'',skin:'#c98d64',hc:'#1d1512',bg:'#16297a',by:'elvin',name:{en:'Skin fade',ru:'Фейд под ноль',az:'Skin fade'}},
  {hair:'crop',beard:'stubble',skin:'#f0c6a2',hc:'#6b4426',bg:'#d22630',by:'sabina',name:{en:'Textured crop',ru:'Текстурный кроп',az:'Teksturalı krop'}},
  {hair:'part',beard:'',skin:'#e3ad86',hc:'#3a2a1e',bg:'#e9b949',by:'rauf',name:{en:'Side part',ru:'Классический пробор',az:'Yan ayrıq'}},
  {hair:'quiff',beard:'short',skin:'#a9714c',hc:'#141014',bg:'#2546c4',by:'elvin',name:{en:'Quiff',ru:'Квифф',az:'Kvif'}},
  {hair:'buzz',beard:'full',skin:'#c98d64',hc:'#2b1d16',bg:'#0f1733',by:'murad',name:{en:'Full beard',ru:'Полная борода',az:'Tam saqqal'}},
  {hair:'long',beard:'',skin:'#f0c6a2',hc:'#8a5a2b',bg:'#d22630',by:'sabina',name:{en:'Long and loose',ru:'Длинные свободные',az:'Uzun və sərbəst'}}
];

const REVIEWS = [
  {who:'Tural A.',svc:'fade',text:{en:'Booked at nine for eleven, and I was out again forty minutes later. Best fade I have had.',ru:'Записался в девять на одиннадцать, а через сорок минут уже вышел. Лучший фейд в моей жизни.',az:'Saat doqquzda on birə yazıldım, qırx dəqiqə sonra artıq çıxırdım. İndiyədək ən yaxşı fade.'}},
  {who:'Kamran M.',svc:'shave',text:{en:'Murad\'s hot-towel shave is worth the trip across town. Ten minutes of pure calm.',ru:'Ради бритья у Мурада стоит ехать через весь город. Десять минут полного спокойствия.',az:'Muradın isti dəsmal ilə qırxması şəhərin o başından gəlməyə dəyər. On dəqiqəlik tam rahatlıq.'}},
  {who:'Leyla H.',svc:'kids',text:{en:'My son now asks to go back. Rauf has endless patience and a good joke for every age.',ru:'Сын теперь сам просится обратно. У Рауфа бесконечное терпение и шутка для любого возраста.',az:'Oğlum indi özü yenə getmək istəyir. Raufun səbri tükənməzdir, hər yaşa uyğun zarafatı var.'}}
];

// opening hours, index 0 = Sunday, [open, close] in hours
const HOURS = [[11,17],[10,20],[10,20],[10,20],[10,20],[10,20],[10,20]];
const STEP = 30, LEAD = 60, DAYS = 14;

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch(e){ return d } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch(e){} }
};
let lang = store.get('kervan-lang', null) || ({ru:'ru',az:'az'}[(navigator.language||'en').slice(0,2)]) || 'en';
if (!T[lang]) lang = 'en';
const t = (k, v={}) => (T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w)\}/g, (_, x) => v[x] ?? '');
const L = o => o[lang] ?? o.en;
const hm = m => `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const dkey = d => `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const fmt = (d, o) => new Intl.DateTimeFormat(LOC[lang], o).format(d);
const cap = s => s.charAt(0).toLocaleUpperCase(LOC[lang]) + s.slice(1);
const years = n => lang === 'ru'
  ? `Стаж ${n} ${n%10===1&&n%100!==11?'год':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'года':'лет'}`
  : lang === 'az' ? `${n} il təcrübə` : `${n} years in the chair`;
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return (h >>> 0) / 4294967295 };
let toastTimer;
const toast = msg => { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600) };

/* ---------- drawn portraits ---------- */
const HAIR = {
  buzz:{front:'M65 92C63 58 80 46 100 46s37 12 35 46c-3-18-15-28-35-28s-32 10-35 28z'},
  fade:{front:'M68 80C66 50 82 40 100 40s34 10 32 40c-6-12-17-18-32-18s-26 6-32 18z',side:'M65 98c-1-12 0-20 4-24l3 24zM135 98c1-12 0-20-4-24l-3 24z'},
  crop:{front:'M64 90C60 54 78 38 100 38s40 14 36 52c-3-9-8-14-13-16l-7 7-10-8-10 8-10-8-9 8c-6-1-10 3-13 9z'},
  part:{front:'M64 94C58 50 86 36 104 36c26 0 40 18 32 58-2-20-10-32-26-36-16-3-34 4-46 36z',line:'M92 40c-6 6-10 13-12 22'},
  quiff:{front:'M65 90C60 52 82 28 112 24c20-2 32 10 26 22-2 6 0 22-3 44-4-18-14-26-35-26-20 0-31 10-35 26z'},
  long:{back:'M60 150C44 96 54 40 100 38s58 56 40 112c-10-2-12-56-16-76-8-6-16-8-24-8s-18 2-24 8c-4 20-6 74-16 76z',front:'M64 98C60 56 80 38 100 38s40 18 36 60c-6-18-18-30-40-32-12 6-24 16-32 32z'}
};
const BEARD = {
  full:{d:'M66 98c0 36 16 54 34 54s34-18 34-54c-4 14-10 20-16 22-6-6-12-8-18-8s-12 2-18 8c-6-2-12-8-16-22z',o:1},
  short:{d:'M66 100c0 30 16 44 34 44s34-14 34-44c-4 12-10 18-16 20-6-5-12-7-18-7s-12 2-18 7c-6-2-12-8-16-20z',o:.9},
  stubble:{d:'M66 100c0 30 16 44 34 44s34-14 34-44c-4 12-10 18-16 20-6-5-12-7-18-7s-12 2-18 7c-6-2-12-8-16-20z',o:.3}
};
function portrait(p, cape){
  const h = HAIR[p.hair] || HAIR.buzz, b = BEARD[p.beard];
  const shirt = cape ? '#f4f6fb' : '#0f1733';
  return `<rect width="200" height="200" fill="${p.bg}"/>
  <circle cx="100" cy="96" r="78" fill="#fff" opacity=".08"/>
  ${h.back ? `<path d="${h.back}" fill="${p.hc}"/>` : ''}
  <path d="M86 124h28v30H86z" fill="${p.skin}"/><path d="M86 124h28v14c-10 6-18 6-28 0z" fill="#000" opacity=".15"/>
  <path d="M26 200c4-34 30-50 74-50s70 16 74 50z" fill="${shirt}"/>
  ${cape ? '<path d="M60 162l40 38 40-38" fill="none" stroke="#dde2f2" stroke-width="4"/>' : '<path d="M78 152l22 22 22-22" fill="none" stroke="#d22630" stroke-width="6"/><path d="M100 174v26" stroke="#fff" stroke-width="3" opacity=".5"/>'}
  <ellipse cx="66" cy="98" rx="7" ry="11" fill="${p.skin}"/><ellipse cx="134" cy="98" rx="7" ry="11" fill="${p.skin}"/>
  <ellipse cx="100" cy="95" rx="34" ry="42" fill="${p.skin}"/>
  <path d="M100 53c20 0 34 18 34 42s-14 42-34 42c12-8 20-24 20-42s-8-34-20-42z" fill="#000" opacity=".1"/>
  ${h.side ? `<path d="${h.side}" fill="${p.hc}" opacity=".45"/>` : ''}
  <path d="${h.front}" fill="${p.hc}"/>
  ${h.line ? `<path d="${h.line}" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>` : ''}
  <path d="M80 84q7-4 14 0M106 84q7-4 14 0" stroke="${p.hc}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <ellipse cx="87" cy="94" rx="3" ry="3.6" fill="#18132a"/><ellipse cx="113" cy="94" rx="3" ry="3.6" fill="#18132a"/>
  <path d="M100 96v12q-3 3-6 1" stroke="#000" stroke-opacity=".25" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  ${b ? `<path d="${b.d}" fill="${p.hc}" opacity="${b.o}"/>` : ''}
  ${p.beard === 'full' || p.beard === 'short' ? `<path d="M86 113c6-4 10-4 14-1 4-3 8-3 14 1-4 4-9 5-14 3-5 2-10 1-14-3z" fill="${p.hc}"/>` : ''}
  <path d="M91 121q9 6 18 0" stroke="${p.beard === 'full' ? '#e7b9a0' : '#7a3a2e'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}

/* ---------- static sections ---------- */
function renderServices(){
  $('#menu').innerHTML = SERVICES.map(s => `<li>
    <h3>${esc(L(s.name))}</h3><span class="price">${CUR}${s.price}</span>
    <p>${esc(L(s.desc))} <span class="dur">${s.dur} ${esc(t('min'))}</span></p></li>`).join('');
}
function renderTeam(){
  $('#team').innerHTML = BARBERS.map(b => `<article class="member">
    <svg viewBox="0 0 200 200" role="img" aria-label="${esc(L(b.name))}">${portrait(b.look)}</svg>
    <div><h3>${esc(L(b.name))}</h3><p>${esc(L(b.role))}</p><p class="yrs">${esc(years(b.yrs))}</p>
    <button class="btn" type="button" data-book="${b.id}">${esc(t('bookWith',{n:L(b.name)}))}</button></div></article>`).join('');
}
function renderCuts(){
  $('#cuts').innerHTML = CUTS.map(c => `<figure class="cut">
    <svg viewBox="0 0 200 200" role="img" aria-label="${esc(L(c.name))}">${portrait(c, true)}</svg>
    <figcaption>${esc(L(c.name))}<span>${esc(L(BARBERS.find(b => b.id === c.by).name))}</span></figcaption></figure>`).join('');
}
function renderReviews(){
  $('#revs').innerHTML = REVIEWS.map(r => `<figure class="review">
    <div class="stars" aria-label="5/5">★★★★★</div>
    <blockquote>${esc(L(r.text))}</blockquote>
    <figcaption><i>${esc(r.who[0])}</i><div>${esc(r.who)}<span>${esc(L(SERVICES.find(s => s.id === r.svc).name))}</span></div></figcaption></figure>`).join('');
}
function renderHours(){
  const today = new Date().getDay();
  const order = [1,2,3,4,5,6,0];
  const base = new Date(2026, 0, 4); // a Sunday
  $('#hours').innerHTML = '<tbody>' + order.map(i => {
    const d = new Date(base); d.setDate(base.getDate() + i);
    const [o, c] = HOURS[i];
    return `<tr class="${i === today ? 'today' : ''}"><td>${esc(cap(fmt(d,{weekday:'long'})))}</td><td>${hm(o*60)}–${hm(c*60)}</td></tr>`;
  }).join('') + '</tbody>';
}
function renderOpen(){
  const now = new Date(), d = now.getDay(), mins = now.getHours()*60 + now.getMinutes();
  const [o, c] = HOURS[d];
  let txt, live = false;
  if (mins >= o*60 && mins < c*60) { txt = t('open.now',{t:hm(c*60)}); live = true }
  else if (mins < o*60) txt = t('open.later',{t:hm(o*60)});
  else { const n = new Date(now); n.setDate(n.getDate()+1); txt = t('open.closed',{d:fmt(n,{weekday:'long'}),t:hm(HOURS[n.getDay()][0]*60)}) }
  const el = $('#openNow'); el.textContent = txt; el.style.setProperty('--dot', live ? '#5fd39a' : '#e9b949');
}

/* ---------- booking ---------- */
const state = {svc:'classic', barber:'any', day:null, time:null, who:null, dayOffset:0};
let booked = store.get('kervan-bookings', []);
let done = null;

const dayList = () => { const out = [], s = new Date(); s.setHours(0,0,0,0); for (let i = 0; i < DAYS; i++){ const d = new Date(s); d.setDate(s.getDate()+i); out.push(d) } return out };
const svc = () => SERVICES.find(s => s.id === state.svc);

function busy(barber, day, cell){
  const k = dkey(day);
  if (booked.some(b => b.barber === barber && b.day === k && cell >= b.start/STEP && cell < (b.start + b.dur)/STEP)) return true;
  return hash(`${barber}|${k}|${cell}`) < 0.34;
}
function freeStarts(barber, day){
  const [o, c] = HOURS[day.getDay()], need = Math.ceil(svc().dur/STEP);
  const now = new Date(), isToday = dkey(now) === dkey(day), limit = now.getHours()*60 + now.getMinutes() + LEAD;
  const out = [];
  for (let m = o*60; m + svc().dur <= c*60; m += STEP){
    if (isToday && m < limit) continue;
    let ok = true;
    for (let i = 0; i < need; i++) if (busy(barber, day, m/STEP + i)) { ok = false; break }
    if (ok) out.push(m);
  }
  return out;
}
function slotsFor(day){
  const ids = state.barber === 'any' ? BARBERS.map(b => b.id) : [state.barber];
  const map = new Map();
  for (const id of ids) for (const m of freeStarts(id, day)) if (!map.has(m)) map.set(m, id);
  return [...map].sort((a, b) => a[0] - b[0]);
}

function renderPickers(){
  $('#pickSvc').innerHTML = SERVICES.map(s => `<button type="button" class="chip" data-svc="${s.id}" aria-pressed="${s.id === state.svc}">
    <b>${esc(L(s.name))}</b><small>${CUR}${s.price} · ${s.dur} ${esc(t('min'))}</small></button>`).join('');
  $('#pickBarber').innerHTML = `<button type="button" class="chip" data-barber="any" aria-pressed="${state.barber === 'any'}"><span class="any">✦</span><span><b>${esc(t('any'))}</b><br><small>${esc(t('anysub'))}</small></span></button>` +
    BARBERS.map(b => `<button type="button" class="chip" data-barber="${b.id}" aria-pressed="${b.id === state.barber}"><svg viewBox="0 0 200 200" aria-hidden="true">${portrait(b.look)}</svg><b>${esc(L(b.name))}</b></button>`).join('');
  renderDays();
}
function renderDays(){
  const days = dayList(), todayK = dkey(new Date());
  if (!state.day || !slotsFor(state.day).length && !state.time){
    state.day = days.find(d => slotsFor(d).length) || days[0];
  }
  $('#pickDay').innerHTML = days.map((d, i) => {
    const n = slotsFor(d).length;
    return `<button type="button" class="day" data-day="${i}" aria-pressed="${dkey(d) === dkey(state.day)}" ${n ? '' : 'disabled'}>
      <small>${esc(dkey(d) === todayK ? t('today') : cap(fmt(d,{weekday:'short'})))}</small><b>${d.getDate()}</b><i>${esc(fmt(d,{month:'short'}))}</i></button>`;
  }).join('');
  renderSlots();
}
function renderSlots(){
  const list = slotsFor(state.day);
  if (state.time !== null && !list.some(([m]) => m === state.time)) { state.time = null; state.who = null }
  $('#pickTime').innerHTML = list.length
    ? list.map(([m, who]) => `<button type="button" class="slot" data-time="${m}" data-who="${who}" aria-pressed="${m === state.time}">${hm(m)}</button>`).join('')
    : `<p class="none">${esc(t('slots.none'))}</p>`;
  renderSummary();
}
const nameOk = () => $('#fName').value.trim().length >= 2;
const phoneOk = () => $('#fPhone').value.replace(/\D/g,'').length >= 7;

function renderSummary(){
  const el = $('#summary');
  if (done){
    const s = SERVICES.find(x => x.id === done.svc), b = BARBERS.find(x => x.id === done.barber);
    const day = new Date(done.ts);
    el.className = 'summary done';
    el.innerHTML = `<div class="tick"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h3>${esc(t('done.h'))}</h3>
      <div><small>${esc(t('done.code'))}</small><div class="code">${esc(done.code)}</div></div>
      <dl><div><dt>${esc(t('sum.svc'))}</dt><dd>${esc(L(s.name))}</dd></div>
      <div><dt>${esc(t('sum.barber'))}</dt><dd>${esc(L(b.name))}</dd></div>
      <div><dt>${esc(t('sum.when'))}</dt><dd>${esc(fmt(day,{weekday:'short',day:'numeric',month:'short'}))}, ${hm(done.start)}</dd></div>
      <div><dt>${esc(t('sum.total'))}</dt><dd>${CUR}${s.price}</dd></div></dl>
      <p class="hint" style="color:var(--soft)">${esc(t('done.note'))}</p>
      <button type="button" class="btn red" id="again">${esc(t('done.again'))}</button>
      <button type="button" class="btn line" id="cancel">${esc(t('done.cancel'))}</button>`;
    return;
  }
  const s = svc(), who = state.who ? BARBERS.find(b => b.id === state.who) : null;
  const ready = state.time !== null && nameOk() && phoneOk();
  el.className = 'summary';
  el.innerHTML = `<h3>${esc(t('sum.h'))}</h3>
    <dl><div><dt>${esc(t('sum.svc'))}</dt><dd>${esc(L(s.name))}</dd></div>
    <div><dt>${esc(t('sum.barber'))}</dt><dd>${esc(who ? L(who.name) : state.barber === 'any' ? t('any') : L(BARBERS.find(b => b.id === state.barber).name))}</dd></div>
    <div><dt>${esc(t('sum.when'))}</dt><dd>${esc(fmt(state.day,{weekday:'short',day:'numeric',month:'short'}))}${state.time !== null ? ', ' + hm(state.time) : ''}</dd></div>
    <div><dt>${esc(t('sum.dur'))}</dt><dd>${s.dur} ${esc(t('min'))}</dd></div></dl>
    <div class="total"><span>${esc(t('sum.total'))}</span><b>${CUR}${s.price}</b></div>
    <button type="button" class="btn red" id="confirm" ${ready ? '' : 'disabled'}>${esc(t('sum.confirm'))}</button>
    ${ready ? '' : `<p class="hint">${esc(t(state.time === null ? 'sum.pick' : 'sum.fill'))}</p>`}`;
}

function confirmBooking(){
  let bad = false;
  for (const [id, ok] of [['#fName', nameOk()], ['#fPhone', phoneOk()]]) { $(id).setAttribute('aria-invalid', !ok); if (!ok) bad = true }
  if (bad || state.time === null) return;
  const code = 'KB-' + Math.floor(1000 + Math.random()*9000);
  done = {code, svc:state.svc, barber:state.who, day:dkey(state.day), ts:state.day.getTime(), start:state.time, dur:svc().dur};
  booked.push(done); store.set('kervan-bookings', booked);
  renderSummary(); toast(t('toast.booked'));
  $('#summary').scrollIntoView?.({behavior:'smooth', block:'nearest'});
}
function resetBooking(){ done = null; state.time = null; state.who = null; renderDays() }

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i) });
  document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  renderOpen(); renderServices(); renderTeam(); renderCuts(); renderReviews(); renderHours(); renderPickers();
}

/* ---------- events ---------- */
document.querySelector('.langs').addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  lang = b.dataset.lang; store.set('kervan-lang', lang); applyLang();
});
$('#bookForm').addEventListener('click', e => {
  const s = e.target.closest('[data-svc]'), br = e.target.closest('[data-barber]'), d = e.target.closest('[data-day]'), tm = e.target.closest('[data-time]');
  if (done && (s || br || d || tm)) done = null;
  if (s){ state.svc = s.dataset.svc; renderPickers() }
  else if (br){ state.barber = br.dataset.barber; state.who = null; renderPickers() }
  else if (d){ state.day = dayList()[+d.dataset.day]; state.time = null; state.who = null; renderDays() }
  else if (tm){ state.time = +tm.dataset.time; state.who = tm.dataset.who; renderSlots() }
});
$('#bookForm').addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); if (!done) renderSummary() });
$('#bookForm').addEventListener('submit', e => { e.preventDefault(); confirmBooking() });
$('#summary').addEventListener('click', e => {
  if (e.target.closest('#confirm')) confirmBooking();
  else if (e.target.closest('#again')) resetBooking();
  else if (e.target.closest('#cancel')){
    booked = booked.filter(b => b.code !== done.code); store.set('kervan-bookings', booked);
    toast(t('toast.cancel')); resetBooking();
  }
});
$('#team').addEventListener('click', e => {
  const b = e.target.closest('[data-book]'); if (!b) return;
  done = null; state.barber = b.dataset.book; state.who = null; state.time = null; renderPickers();
  $('#book').scrollIntoView({behavior:'smooth'});
});
const scrollDays = dir => { const el = $('#pickDay'); el.scrollBy({left: dir * el.clientWidth * .8, behavior:'smooth'}) };
$('#dayPrev').addEventListener('click', () => scrollDays(-1));
$('#dayNext').addEventListener('click', () => scrollDays(1));
const scrollCuts = dir => { const el = $('#cuts'), card = el.firstElementChild; el.scrollBy({left: dir * (card ? card.offsetWidth + 18 : 300), behavior:'smooth'}) };
$('#galPrev').addEventListener('click', () => scrollCuts(-1));
$('#galNext').addEventListener('click', () => scrollCuts(1));
$('#cuts').addEventListener('keydown', e => { if (e.key === 'ArrowRight') scrollCuts(1); if (e.key === 'ArrowLeft') scrollCuts(-1) });
$('#callBtn').addEventListener('click', () => toast(t('toast.call')));

const nav = $('#nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

applyLang();
}
