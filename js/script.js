/* =========================================================
   ПІСЛЯ — Static landing page logic
   - i18n (UA / EN)
   - Mobile menu
   - Scroll reveal
   - Header background on scroll
   ========================================================= */

const DICT = {
  ua: {
    "brand.title": "ПІСЛЯ",
    "brand.sub": "Cyprus 2026",
    "nav.about": "Про проєкт",
    "nav.why": "Чому Кіпр",
    "nav.programme": "Програма",
    "nav.budget": "Бюджет",
    "nav.contacts": "Контакти",
    "nav.support": "Підтримати",

    "hero.eyebrow": "Cyprus · 11–23 червня 2026",
    "hero.title": "ПІСЛЯ.",
    "hero.subtitle": "Два тижні на Кіпрі для тих, хто повернувся",
    "hero.tagline": "Тиша. Повітря. Простір, щоб видихнути.",

    "about.eyebrow": "Про проєкт",
    "about.title": 'Вони вже <span class="text-forest">зробили своє</span><span class="text-muted">…</span><br/>тепер їм треба лише вийти з контексту війни <span class="text-ember">хоча б на два тижні</span>.',
    "about.intro": "<p>11–23 червня Товариство Українсько-Кіпрської Дружби привезе на Кіпр 7 (або 12, залежно від залучених ресурсів) ветеранів — тих, хто звільнився зі Збройних Сил України та повертається до цивільного життя.</p><p>Два тижні у невеликому готелі в горах під Нікосією — без сторонніх, без програми розваг, без зобов'язань. Лише невелика група, природа, їжа і простір для того, щоб видихнути.</p><p>Місце обране не випадково: ізольований готель, де в ці дні не буде нікого, крім учасників. Для людей із загостреною реакцією на оточення це принципово важливо.</p>",
    "about.cards.0.label": "ветеранів",
    "about.cards.0.body": "Камерна група. Без галосу. Без натовпу.",
    "about.cards.1.label": "днів",
    "about.cards.1.body": "Достатньо часу, щоб дихання стало іншим.",
    "about.cards.2.label": "готель у горах",
    "about.cards.2.body": "Поряд із морем. Сосни, тиша, повільні ранки.",
    "about.cards.3.label": "без сторонніх",
    "about.cards.3.body": "Лише свої. Лише тиша. Лише спокій.",

    "why.eyebrow": "Чому це працює",
    "quote.main": "Психіка не може відновлюватися в тому самому середовищі, де отримала травму.",

    "cyprus.eyebrow": "Чому Кіпр",
    "cyprus.title": 'Там, де все <span class="text-forest">інакше</span>.',
    "cyprus.extra": "Фахівці, які працюють із ветеранами, і самі ветерани говорять про одне: вихід за межі країни в стані війни — умова для перезавантаження. Психіка не може відновлюватися в тому самому середовищі, де отримала травму. Їй потрібен розрив — сенсорний, географічний, емоційний.",
    "cyprus.items.0.title": "Інше небо",
    "cyprus.items.0.body": "М'яке світло, що не квапить. Повітря, яке не тисне.",
    "cyprus.items.1.title": "Інший запах",
    "cyprus.items.1.body": "Сосна, сіль, розігріте каміння. Пам'ять тіла змінюється.",
    "cyprus.items.2.title": "Інший ритм",
    "cyprus.items.2.body": "Доба тут тече повільніше. Тиша стає природною.",
    "cyprus.quote": "«Не замість терапії. Разом із нею.»",

    "happen.eyebrow": "Програма",
    "happen.title": 'Простір, у якому <span class="text-forest">нічого не вимагається</span>.',
    "happen.intro": "Все побудовано на принципі мінімального примусу і максимальної свободи вибору. Немає розкладу «а тепер у нас зарядка». Є опції — і кожен бере те, що йому потрібно.",
    "happen.activitiesTitle": "Активності",
    "happen.conditionsTitle": "Що включено",
    "happen.activities.0": "Хайкінг у горах",
    "happen.activities.1": "Море: яхта або пляж",
    "happen.activities.2": "Кінний клуб",
    "happen.activities.3": "Різьба по дереву, малювання",
    "happen.activities.4": "Фотографія",
    "happen.activities.5": "Зустріч зі священиком",
    "happen.activities.6": "2–3 екскурсії островом",
    "happen.activities.7": "Пікнік, вогонь, спільна їжа",
    "happen.activities.8": "Басейн, прогулянки, тиша",
    "happen.conditions.0": "Ізольований готель у горах під Нікосією",
    "happen.conditions.1": "Окремий простір для кожного",
    "happen.conditions.2": "Триразове харчування",
    "happen.conditions.3": "Переліт і трансфер",
    "happen.conditions.4": "Біорезонансна терапія — 4 сеанси",
    "happen.conditions.5": "Жодних стимулюючих речовин",

    "who.eyebrow": "До кого ми звертаємося",
    "who.lead": 'До українців на Кіпрі, <span class="text-forest">які хочуть зробити щось реальне для реальних людей</span>.',
    "who.body": "<p>Ми не можемо забрати те, через що вони пройшли.</p><p>Тепер наша черга — подарувати їм два тижні, <span class=\"text-forest\">де не треба бути напоготові</span>.</p><p>Лише море, гори і тиша.</p>",

    "budget.eyebrow": "Бюджет проєкту",
    "budget.title": 'Два варіанти <span class="text-forest">реалізації</span>.',
    "budget.intro": "Ми підготували два варіанти реалізації програми залежно від кількості учасників:",
    "budget.options.0.label": "Загальний бюджет",
    "budget.options.0.total": "17 340 €",
    "budget.options.0.participants": "7 учасників",
    "budget.options.1.label": "Загальний бюджет",
    "budget.options.1.total": "24 520 €",
    "budget.options.1.participants": "12 учасників",
    "budget.note": "Обидва варіанти включають проживання, харчування, логістику, супровід, терапевтичні та відновлювальні активності. Частина витрат вже покривається завдяки партнерам і спонсорам.",

    "roadmap.eyebrow": "Це лише початок",
    "roadmap.title": "Це лише початок",
    "roadmap.paragraphs.0": 'Ця поїздка — <span class="text-forest">пілотна</span>.',
    "roadmap.paragraphs.1": "Якщо вийде, ми зробимо її регулярною — одна з небагатьох речей, які українці за кордоном можуть робити системно.",
    "roadmap.paragraphs.2": "Не абстрактна допомога країні. Допомога конкретній людині, яка сіла в літак і прилетіла сюди.",
    "roadmap.paragraphs.3": 'Ваша підтримка сьогодні — фундамент, щоб це стало <span class="italic">нормою</span>.',

    "sponsors.eyebrow": "Партнери",
    "sponsors.title": "До нас уже долучились",
    "sponsors.items.0.role": "авіаперевезення",
    "sponsors.items.1.role": "біорезонансна терапія",

    "contacts.eyebrow": "Контакти",
    "contacts.heading": "Напишіть нам.",
    "contacts.nameLabel": "Координаторка",
    "contacts.name": "Надія Михайліна",
    "contacts.role": "Голова ради Товариства Українсько-Кіпрської Дружби",
    "contacts.phoneLabel": "WhatsApp",
    "contacts.emailLabel": "Email",

    "cta.eyebrow": "Підтримка",
    "cta.title": 'Ви можете стати спонсором <span class="text-forest">одного учасника</span> або зробити внесок у загальний фонд.',
    "cta.body": 'Будь-яка сума наближає їх до того, <span class="italic">щоб сісти в літак</span>.',
    "cta.button": "Підтримати проєкт",

    "requisites.eyebrow": "Наші реквізити",
    "requisites.items.0.label": "Account holder name",
    "requisites.items.1.label": "Account number",

    "footer.rights": "Зроблено з турботою · Кіпр",
  },

  en: {
    "brand.title": "AFTER",
    "brand.sub": "Cyprus 2026",
    "nav.about": "About",
    "nav.why": "Why Cyprus",
    "nav.programme": "Programme",
    "nav.budget": "Budget",
    "nav.contacts": "Contacts",
    "nav.support": "Support",

    "hero.eyebrow": "Cyprus · 11–23 June 2026",
    "hero.title": "AFTER.",
    "hero.subtitle": "Fortnight in Cyprus for those who returned",
    "hero.tagline": "Silence. Air. Space to exhale.",

    "about.eyebrow": "About the project",
    "about.title": 'They have already <span class="text-forest">done their part</span><span class="text-muted">…</span><br/>to step out of the context of war <span class="text-ember">for at least two weeks</span>.',
    "about.intro": "<p>From 11 to 23 June, the Ukrainian–Cypriot Friendship Society brings seven veterans to Cyprus — those who have left the Armed Forces and are returning to civilian life.</p><p>13 days in a small hotel in the mountains near Nicosia — no outsiders, no entertainment programme, no obligations. Just a small group, nature, food, and space to exhale.</p><p>The location is no accident: a secluded hotel where, during these days, there will be no one but the participants. For people with a heightened response to their surroundings, this is essential.</p>",
    "about.cards.0.label": "veterans",
    "about.cards.0.body": "An intimate group. No crowd, no stage.",
    "about.cards.1.label": "days",
    "about.cards.1.body": "Long enough for the breath to change.",
    "about.cards.2.label": "mountain hotel",
    "about.cards.2.body": "Close to the sea. Pine, silence, slow mornings.",
    "about.cards.3.label": "no outsiders",
    "about.cards.3.body": "Only their own. No cameras, no reports, no performance.",

    "why.eyebrow": "Why it works",
    "quote.main": "The mind cannot recover in the same environment where the trauma occurred.",

    "cyprus.eyebrow": "Why Cyprus",
    "cyprus.title": 'Where everything is <span class="text-forest">different</span>.',
    "cyprus.extra": "Specialists who work with veterans — and the veterans themselves — say the same thing: leaving the country at war is a condition for a reset. The mind cannot recover in the same environment where the trauma occurred. It needs a break — sensory, geographic, emotional.",
    "cyprus.items.0.title": "A different sky",
    "cyprus.items.0.body": "Soft light that doesn't rush. Air that doesn't press.",
    "cyprus.items.1.title": "A different scent",
    "cyprus.items.1.body": "Pine, salt, warm stone. The body begins to remember otherwise.",
    "cyprus.items.2.title": "A different rhythm",
    "cyprus.items.2.body": "Days move slower here. Silence becomes natural.",
    "cyprus.quote": "“Not instead of therapy. Alongside it.”",

    "happen.eyebrow": "Programme",
    "happen.title": 'A space where <span class="text-forest">nothing is demanded</span>.',
    "happen.intro": "Everything is built on the principle of minimal pressure and maximum freedom of choice. There's no schedule of \"and now it's time for exercises.\" There are options — and each takes what they need.",
    "happen.activitiesTitle": "Activities",
    "happen.conditionsTitle": "What's included",
    "happen.activities.0": "Mountain hiking",
    "happen.activities.1": "Sea: yacht or beach",
    "happen.activities.2": "Equestrian club",
    "happen.activities.3": "Wood carving, drawing",
    "happen.activities.4": "Photography",
    "happen.activities.5": "Meeting with a priest",
    "happen.activities.6": "Island excursions",
    "happen.activities.7": "Picnics, open fire, meals",
    "happen.activities.8": "Pool, walks, silence",
    "happen.conditions.0": "Secluded hotel in the mountains near Nicosia",
    "happen.conditions.1": "Private space for each",
    "happen.conditions.2": "Three meals a day",
    "happen.conditions.3": "Flights and transfers",
    "happen.conditions.4": "Bioresonance therapy — 4 sessions",
    "happen.conditions.5": "No stimulants of any kind",

    "who.eyebrow": "Who we address",
    "who.lead": 'To Ukrainians in Cyprus <span class="text-forest">who want to do something real for real people</span>.',
    "who.body": "<p>We cannot take away what they went through.</p><p>Now it is our turn — to give them fortnight <span class=\"text-forest\">where they don't have to stay alert</span>.</p><p>Only sea, mountains, and silence.</p>",

    "budget.eyebrow": "Project budget",
    "budget.title": 'Two <span class="text-forest">implementation</span> options.',
    "budget.intro": "We have prepared two options for the programme depending on the number of participants:",
    "budget.options.0.label": "Total budget",
    "budget.options.0.total": "€17,340",
    "budget.options.0.participants": "7 participants",
    "budget.options.1.label": "Total budget",
    "budget.options.1.total": "€24,520",
    "budget.options.1.participants": "12 participants",
    "budget.note": "Both options include accommodation, meals, logistics, support, therapeutic and recovery activities. Part of the costs is already covered by partners and sponsors.",

    "roadmap.eyebrow": "Just the beginning",
    "roadmap.title": "This is just the beginning",
    "roadmap.paragraphs.0": 'This trip is a <span class="text-forest">pilot</span>.',
    "roadmap.paragraphs.1": "If it works, we will make it regular — one of the few things Ukrainians abroad can do systematically.",
    "roadmap.paragraphs.2": "Not abstract help to a country. Help to one person who got on a plane and came here.",
    "roadmap.paragraphs.3": 'Your support today is the foundation for making this a <span class="italic">norm</span>.',

    "sponsors.eyebrow": "Partners",
    "sponsors.title": "Already joined us",
    "sponsors.items.0.role": "flights",
    "sponsors.items.1.role": "bioresonance therapy",

    "contacts.eyebrow": "Contacts",
    "contacts.heading": "Get in touch.",
    "contacts.nameLabel": "Coordinator",
    "contacts.name": "Nadiia Mykhailina",
    "contacts.role": "Chair of the Board, Ukrainian–Cypriot Friendship Society",
    "contacts.phoneLabel": "WhatsApp",
    "contacts.emailLabel": "Email",

    "cta.eyebrow": "Support",
    "cta.title": 'You can sponsor <span class="text-forest">one participant</span> or contribute to the general fund.',
    "cta.body": 'Any amount brings them closer to <span class="italic">getting on that plane</span>.',
    "cta.button": "Support the project",

    "requisites.eyebrow": "Our bank details",
    "requisites.items.0.label": "Account holder name",
    "requisites.items.1.label": "Account number",

    "footer.rights": "made with care · Cyprus",
  },
};

/* ===== i18n ===== */
function applyLang(lang) {
  const dict = DICT[lang] || DICT.ua;
  document.documentElement.lang = lang === "en" ? "en" : "uk";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => applyLang(b.dataset.lang));
});

let savedLang = "ua";
try { savedLang = localStorage.getItem("lang") || "ua"; } catch (e) {}
applyLang(savedLang);

/* ===== Mobile menu ===== */
const burger = document.getElementById("burger");
const navMobile = document.getElementById("nav-mobile");
if (burger) {
  burger.addEventListener("click", () => navMobile.classList.toggle("open"));
  navMobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navMobile.classList.remove("open")));
}

/* ===== Scroll reveal ===== */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ===== Header style on scroll ===== */
const header = document.getElementById("site-header");
const onScroll = () => {
  if (!header) return;
  if (window.scrollY > 40) header.style.background = "rgba(250, 248, 243, 0.95)";
  else header.style.background = "rgba(250, 248, 243, 0.78)";
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== Year ===== */
const yEl = document.getElementById("year");
if (yEl) yEl.textContent = new Date().getFullYear();
