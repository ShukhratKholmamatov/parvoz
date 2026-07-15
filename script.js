// ===== Translations =====
const I18N = {
  uz: {
    'doc.title': 'Parvoz — Mashq qil. Kuzat. Daraja osh.',
    'nav.features': 'Imkoniyatlar', 'nav.how': 'Qanday ishlaydi', 'nav.roles': 'Rollar',
    'nav.scout': 'Skauting', 'nav.pricing': 'Narx', 'nav.cta': 'Boshlash',
    'hero.badge': "Yoshlar futboli — o'yin tarzida",
    'hero.title1': "Kundalik mashg'ulotni",
    'hero.title2': "ko'rinadigan natijaga aylantiring.",
    'hero.sub': "Parvoz yosh futbolchiga yoshi, o'yindagi o'rni va maqsadlariga moslashtirilgan kundalik reja, yugurishni kuzatish hamda ballar va darajalar tizimini beradi — ota-onalar esa oddiy paneldan haqiqiy natijani kuzatadi.",
    'hero.cta1': "Bepul sinab ko'rish", 'hero.cta2': 'Qanday ishlaydi →',
    'stat.roles': 'rol, bitta tsikl', 'stat.days': 'kunlik seriya', 'stat.football': '% futbolga xos',
    'm.train': 'Mashq qil', 'm.track': 'Kuzat', 'm.earn': "Ball to'pla", 'm.level': 'Daraja osh', 'm.share': 'Ulash',
    'problem.eyebrow': 'Muammo',
    'problem.title': "Ota-onalar mashg'ulot bo'layotganini ko'ra olmaydi.",
    'problem.today': 'Bugun',
    'problem.todayText': "Bolalar klub mashg'ulotlaridan tashqarida mashq qiladi, ammo bu ko'rinmaydi. Oddiy fitnes ilovalari bolalar uchun emas, futbolga xos emas va ota-onaga hech narsa bermaydi.",
    'problem.with': 'Parvoz bilan',
    'problem.withText': "Yosh, o'yindagi o'rin va maqsadga moslashgan kundalik reja. Yugurishni kuzatish, suv eslatmalari, ballar va darajalar — hamda mashg'ulot o'tkazib yuborilsa, real vaqtli ogohlantirish oladigan ota-ona paneli.",
    'loop.eyebrow': 'Asosiy tsikl',
    'loop.title': 'Besh qadam. Har kuni. Odatga aylanadi.',
    'loop.lead': "Parvozdagi har bir funksiya shu tsiklga xizmat qiladi — aks holda u v1 dan chiqarib tashlanadi.",
    'loop.s1t': 'Mashq qil', 'loop.s1d': "Yoshi, o'rni va maqsadiga qarab avtomatik yaratilgan reja.",
    'loop.s2t': 'Kuzat', 'loop.s2d': "Yugurishni kuzatish va seanslarni qayd etish nima qilinganini yozib boradi.",
    'loop.s3t': "Ball to'pla", 'loop.s3d': "Tugallangan seanslar harakatni ballar va seriyalarga aylantiradi.",
    'loop.s4t': 'Daraja osh', 'loop.s4d': "Ballar darajalarni ochadi — bu o'yin kabi his qilinadi, yuk emas.",
    'loop.s5t': 'Ulash', 'loop.s5d': "Natijalar va eng zo'r lahzalarni skautlar ko'z o'ngiga qo'y.",
    'features.eyebrow': 'Ichida nima bor',
    'features.title': 'Bola uchun odat vositasi. Ota-ona uchun xotirjamlik.',
    'feat.1t': "Avtomatik mashg'ulot rejalari",
    'feat.1d': "Har bir reja bolaning yoshi, o'rni va maqsadiga moslashtirilgan — futbolga xos mashqlar, umumiy fitnes emas. U har kuni yangilanadi, mashg'ulot hech qachon zeriktirmaydi.",
    'feat.2t': 'Yugurishni kuzatish', 'feat.2d': "GPS orqali kuzatilgan yugurish masofa va tezlikni qayd etilgan harakatga aylantiradi.",
    'feat.3t': 'Suv eslatmalari', 'feat.3d': "Yumshoq eslatmalar yosh sportchini suv ichib turishga undaydi.",
    'feat.4t': 'Ballar va darajalar', 'feat.4d': "Barqarorlikni rag'batlantiradigan va kunlik seriyalarni quradigan o'yin tizimi.",
    'feat.5t': "Real vaqtli ogohlantirishli ota-ona paneli", 'feat.5d': "Bola nima qilganini oddiy ko'rinishda — rejadagi mashg'ulot o'tkazib yuborilishi bilanoq darhol ogohlantirish bilan. Nazoratsiz shaffoflik.",
    'roles.eyebrow': 'Uchta rol, bitta tizim', 'roles.title': "Har kimga mos ko'rinish.",
    'role.player': "O'yinchi", 'role.p1': 'Kundalik avtomatik reja', 'role.p2': 'Yugurish va suv eslatmalari', 'role.p3': 'Ballar, darajalar, seriyalar', 'role.p4': "Eng zo'r lahzalarni ulashish",
    'role.parent': 'Ota-ona', 'role.pa1': 'Oddiy natija paneli', 'role.pa2': "O'tkazib yuborilgan seans haqida ogohlantirish", 'role.pa3': 'Har bola uchun oylik obuna', 'role.pa4': 'Nazoratsiz xotirjamlik', 'role.flag': "Obunani to'laydi",
    'role.admin': 'Administrator', 'role.a1': "Mashg'ulot kontentini boshqaradi", 'role.a2': "Narx kampaniyalarini o'tkazadi", 'role.a3': "Foydalanuvchi ma'lumotlarini nazorat qiladi", 'role.a4': 'Kutubxonani yangilab turadi',
    'scout.eyebrow': 'Kashf etiling', 'scout.title': "O'yiningizni yuklang. Skautlar ko'z o'ngida bo'ling.",
    'scout.text': "Parvoz shunchaki mashg'ulot emas — bu vitrina. Yosh futbolchilar o'yin videolarini yuklaydi, profil yaratadi va o'z karerasini o'zgartira oladigan skautlarga o'zini taqdim etadi.",
    'scout.c1': "O'yin va mashg'ulot videolarini yuklash", 'scout.c2': "Ulashsa bo'ladigan o'yinchi profili", 'scout.c3': 'Video yonida natija maʼlumotlari',
    'scout.cta': 'Profil yaratish', 'scout.vtitle': "O'yin lahzalari", 'scout.vmeta': 'Qanot · U14 · 12-daraja', 'scout.vpts': '+250 ball',
    'pricing.eyebrow': 'Narx', 'pricing.title': 'Bitta narx. Hamma narsa ichida.', 'pricing.lead': "Oddiy va shaffof. Ota-ona to'laydi.",
    'pricing.badge': "To'liq kirish", 'pricing.plan': 'Parvoz Pro', 'pricing.per': "so'm / oy",
    'pricing.f1': "Kundalik mashg'ulot rejasi", 'pricing.f2': 'Yugurishni kuzatish, ballar va darajalar', 'pricing.f3': 'Suv eslatmalari', 'pricing.f4': "Real vaqtli ogohlantirishli ota-ona paneli", 'pricing.f5': 'Video yuklash va skaut profili',
    'pricing.cta': "Obuna bo'lish", 'pricing.note': "Har bir bola uchun alohida. Admin chegirma kampaniyalarini o'tkazishi mumkin.",
    'cta.title': 'Parvozga tayyormisiz?', 'cta.text': "Yosh futbolchingizga arziydigan reja bering — va uni bajarganini bilib turish imkonini o'zingizga bering.", 'cta.btn': 'Bepul sinovni boshlash',
    'footer.tag': 'Yosh futbolchilar uchun parvoz.', 'footer.product': 'Mahsulot', 'footer.for': 'Kimlar uchun', 'footer.players': "O'yinchilar", 'footer.parents': 'Ota-onalar', 'footer.scouts': 'Skautlar',
    'footer.company': 'Kompaniya', 'footer.about': 'Biz haqimizda', 'footer.contact': 'Aloqa', 'footer.privacy': 'Maxfiylik',
    'footer.rights': '© 2026 Parvoz. Barcha huquqlar himoyalangan.', 'footer.motto': 'Mashq qil · Kuzat · Daraja osh',
  },
  ru: {
    'doc.title': 'Parvoz — Тренируйся. Отслеживай. Повышай уровень.',
    'nav.features': 'Возможности', 'nav.how': 'Как это работает', 'nav.roles': 'Роли',
    'nav.scout': 'Скаутинг', 'nav.pricing': 'Цена', 'nav.cta': 'Начать',
    'hero.badge': 'Юношеский футбол в игровой форме',
    'hero.title1': 'Ежедневные тренировки —',
    'hero.title2': 'в заметный прогресс.',
    'hero.sub': 'Parvoz даёт юному футболисту ежедневный план под его возраст, позицию и цели, отслеживание пробежек и систему очков и уровней — а родители видят реальный прогресс на простой панели.',
    'hero.cta1': 'Начать бесплатно', 'hero.cta2': 'Как это работает →',
    'stat.roles': 'роли, один цикл', 'stat.days': 'дней серий', 'stat.football': '% про футбол',
    'm.train': 'Тренируйся', 'm.track': 'Отслеживай', 'm.earn': 'Копи очки', 'm.level': 'Повышай уровень', 'm.share': 'Делись',
    'problem.eyebrow': 'Проблема',
    'problem.title': 'Родители не видят, идут ли тренировки на самом деле.',
    'problem.today': 'Сейчас',
    'problem.todayText': 'Дети тренируются вне клубных часов, но это никак не видно. Обычные фитнес-приложения не для детей, не про футбол и ничего не дают родителям.',
    'problem.with': 'С Parvoz',
    'problem.withText': 'Ежедневный план под возраст, позицию и цели. Отслеживание пробежек, напоминания о воде, очки и уровни — и родительская панель с уведомлениями, если тренировку пропустили.',
    'loop.eyebrow': 'Основной цикл',
    'loop.title': 'Пять шагов. Каждый день. Становится привычкой.',
    'loop.lead': 'Каждая функция Parvoz служит этому циклу — иначе она вырезается из v1.',
    'loop.s1t': 'Тренируйся', 'loop.s1d': 'План, автоматически созданный под возраст, позицию и цели.',
    'loop.s2t': 'Отслеживай', 'loop.s2d': 'Отслеживание пробежек и запись сессий фиксируют, что реально сделано.',
    'loop.s3t': 'Копи очки', 'loop.s3d': 'Завершённые сессии превращают усилия в очки и серии.',
    'loop.s4t': 'Повышай уровень', 'loop.s4d': 'Очки открывают уровни — прогресс ощущается как игра, а не рутина.',
    'loop.s5t': 'Делись', 'loop.s5d': 'Показывай прогресс и лучшие моменты — прямо перед скаутами.',
    'features.eyebrow': 'Что внутри',
    'features.title': 'Инструмент привычки для ребёнка. Спокойствие для родителя.',
    'feat.1t': 'Автоматические планы тренировок',
    'feat.1d': 'Каждый план подобран под возраст, позицию и цели ребёнка — футбольные упражнения, а не общий фитнес. Обновляется каждый день, тренировки не приедаются.',
    'feat.2t': 'Отслеживание пробежек', 'feat.2d': 'GPS-пробежки превращают дистанцию и темп в подтверждённое усилие.',
    'feat.3t': 'Напоминания о воде', 'feat.3d': 'Мягкие напоминания помогают юному спортсмену пить достаточно воды.',
    'feat.4t': 'Очки и уровни', 'feat.4d': 'Игровая система, поощряющая постоянство и выстраивающая ежедневные серии.',
    'feat.5t': 'Родительская панель с уведомлениями', 'feat.5d': 'Простой обзор того, что реально сделал ребёнок — с мгновенным уведомлением, как только тренировка пропущена. Прозрачность без слежки.',
    'roles.eyebrow': 'Три роли, одна система', 'roles.title': 'Каждому — свой вид.',
    'role.player': 'Игрок', 'role.p1': 'Ежедневный авто-план', 'role.p2': 'Пробежки и напоминания о воде', 'role.p3': 'Очки, уровни, серии', 'role.p4': 'Делиться лучшими моментами',
    'role.parent': 'Родитель', 'role.pa1': 'Простая панель прогресса', 'role.pa2': 'Уведомления о пропущенных тренировках', 'role.pa3': 'Ежемесячная подписка на ребёнка', 'role.pa4': 'Спокойствие без слежки', 'role.flag': 'Оплачивает подписку',
    'role.admin': 'Администратор', 'role.a1': 'Управляет контентом тренировок', 'role.a2': 'Проводит ценовые кампании', 'role.a3': 'Контролирует данные пользователей', 'role.a4': 'Поддерживает библиотеку свежей',
    'scout.eyebrow': 'Будь замечен', 'scout.title': 'Загружай свою игру. Попади в поле зрения скаутов.',
    'scout.text': 'Parvoz — это не только тренировки, это витрина. Юные футболисты загружают видео своей игры, собирают профиль и представляют себя скаутам, способным изменить их карьеру.',
    'scout.c1': 'Загрузка видео матчей и тренировок', 'scout.c2': 'Профиль игрока, которым можно делиться', 'scout.c3': 'Данные прогресса рядом с видео',
    'scout.cta': 'Создать профиль', 'scout.vtitle': 'Лучшие моменты', 'scout.vmeta': 'Вингер · U14 · Уровень 12', 'scout.vpts': '+250 очков',
    'pricing.eyebrow': 'Цена', 'pricing.title': 'Одна цена. Всё включено.', 'pricing.lead': 'Просто и прозрачно. Оплачивает родитель.',
    'pricing.badge': 'Полный доступ', 'pricing.plan': 'Parvoz Pro', 'pricing.per': 'сум / мес',
    'pricing.f1': 'Ежедневный план тренировок', 'pricing.f2': 'Отслеживание пробежек, очки и уровни', 'pricing.f3': 'Напоминания о воде', 'pricing.f4': 'Родительская панель с уведомлениями', 'pricing.f5': 'Загрузка видео и профиль для скаутов',
    'pricing.cta': 'Оформить подписку', 'pricing.note': 'Отдельно за каждого ребёнка. Админ может проводить кампании со скидками.',
    'cta.title': 'Готовы к взлёту?', 'cta.text': 'Дайте юному футболисту план, ради которого стоит выходить на поле — и себе возможность знать, что он это сделал.', 'cta.btn': 'Начать бесплатный период',
    'footer.tag': 'Parvoz — для юных футболистов.', 'footer.product': 'Продукт', 'footer.for': 'Для кого', 'footer.players': 'Игроки', 'footer.parents': 'Родители', 'footer.scouts': 'Скауты',
    'footer.company': 'Компания', 'footer.about': 'О нас', 'footer.contact': 'Контакты', 'footer.privacy': 'Конфиденциальность',
    'footer.rights': '© 2026 Parvoz. Все права защищены.', 'footer.motto': 'Тренируйся · Отслеживай · Повышай уровень',
  },
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.uz;
  document.documentElement.lang = lang;
  if (dict['doc.title']) document.title = dict['doc.title'];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('#langSwitch button').forEach((b) =>
    b.classList.toggle('active', b.dataset.lang === lang)
  );
  try { localStorage.setItem('parvoz-lang', lang); } catch (e) {}
}

let savedLang = 'uz';
try { savedLang = localStorage.getItem('parvoz-lang') || 'uz'; } catch (e) {}
applyLang(savedLang);

document.querySelectorAll('#langSwitch button').forEach((b) =>
  b.addEventListener('click', () => applyLang(b.dataset.lang))
);

// ===== Theme (dark / white) =====
const themeIco = document.getElementById('themeIco');
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeIco) themeIco.textContent = theme === 'light' ? '☀️' : '🌙';
  try { localStorage.setItem('parvoz-theme', theme); } catch (e) {}
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('parvoz-theme') || 'dark'; } catch (e) {}
applyTheme(savedTheme);
document.getElementById('themeToggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'light' ? 'dark' : 'light');
});

// ===== Scroll progress bar + nav shrink =====
const nav = document.getElementById('nav');
const progress = document.getElementById('scrollProgress');

function scrollProgressPct() {
  const st = window.scrollY || document.documentElement.scrollTop;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  return h > 0 ? st / h : 0;
}
function onScroll() {
  const p = scrollProgressPct();
  progress.style.width = p * 100 + '%';
  nav.classList.toggle('scrolled', (window.scrollY || 0) > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ===== Count-up stats =====
document.querySelectorAll('.stat-num').forEach((el) => {
  const cio = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const target = +el.dataset.count;
      const dur = 1400;
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  cio.observe(el);
});

// ===== Parallax glow =====
const glows = document.querySelectorAll('.glow');

// ===== Hand-drawn flow lines that draw on scroll =====
const flowCont = document.getElementById('flowLines');
const flowDefs = [
  { W: 210, svg: 'flowLeft', path: 'pathLeft', dot: 'dotLeft', amp: 62, harm: 0.32, phase: 0.0,  waveUnit: 600 },
  { W: 210, svg: 'flowRight', path: 'pathRight', dot: 'dotRight', amp: 50, harm: 0.14, phase: 1.7, waveUnit: 820 },
];
const flows = [];

function buildFlow() {
  const H = Math.max(document.documentElement.scrollHeight, window.innerHeight);
  flowCont.style.height = H + 'px';
  flows.length = 0;

  flowDefs.forEach((d) => {
    const svg = document.getElementById(d.svg);
    const path = document.getElementById(d.path);
    const dot = document.getElementById(d.dot);
    const W = d.W;
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const waves = H / d.waveUnit;
    const steps = Math.max(30, Math.floor(H / 18));
    const cx = W * 0.5;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * waves * 2 * Math.PI + d.phase;
      const x = cx + Math.sin(a) * d.amp + Math.sin(a * 2) * d.amp * d.harm;
      pts.push({ x, y: t * H });
    }
    // Smooth path through the points
    let dstr = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      dstr += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    dstr += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    path.setAttribute('d', dstr);

    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    flows.push({ path, dot, len });
  });
  frame();
}

let ticking = false;
function frame() {
  const y = window.scrollY || 0;
  const p = scrollProgressPct(); // 0..1 down the page

  glows.forEach((g, i) => {
    g.style.transform = `translateY(${y * (i + 1) * 0.06}px)`;
  });

  const drawn = Math.min(Math.max(p * 1.04, 0), 1); // draw slightly ahead of scroll
  flows.forEach((f) => {
    f.path.style.strokeDashoffset = f.len * (1 - drawn);
    if (drawn > 0.01 && drawn < 0.995) {
      const pt = f.path.getPointAtLength(f.len * drawn);
      f.dot.setAttribute('cx', pt.x);
      f.dot.setAttribute('cy', pt.y);
      f.dot.style.opacity = 1;
    } else {
      f.dot.style.opacity = 0;
    }
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(frame); }
}, { passive: true });

let rzTimer;
window.addEventListener('resize', () => {
  clearTimeout(rzTimer);
  rzTimer = setTimeout(buildFlow, 200);
}, { passive: true });
window.addEventListener('load', buildFlow);
buildFlow();

// ===== Feature card spotlight (cursor follow) =====
document.querySelectorAll('.feature-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  });
});

// ===== Mobile menu =====
const burger = document.getElementById('navBurger');
const links = document.querySelector('.nav-links');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => links.classList.remove('open'))
);
