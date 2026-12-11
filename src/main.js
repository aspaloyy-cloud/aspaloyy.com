const copy = {
  ru: {
    skip: 'К проектам', navProjects: 'Проекты', navStudio: 'Студия', contact: 'Связаться',
    heroEyebrow: 'НЕЗАВИСИМАЯ СТУДИЯ · БИШКЕК',
    heroTitle: 'Игры и идеи,<br><span>в которые хочется</span><br>возвращаться.',
    heroDescription: 'Aspaloyy создаёт игры и приложения с собственным характером — от кыргызского эпоса до маленьких ежедневных открытий.',
    explore: 'Смотреть проекты', madeIn: 'Сделано с интересом в Бишкеке', factGames: 'Игры', factTools: 'Приложения', factRoots: 'Кыргызстан',
    featureTag: 'Викторина в браузере', stageNote: 'ЭПОС · ПАМЯТЬ · ИГРА', catalogEyebrow: 'ВЫБЕРИ СВОЁ', catalogTitle: 'Проекты Aspaloyy',
    catalogAside: 'Каждый проект начинается с любопытства.<br>Выбери и попробуй.', filterAll: 'Все проекты', filterGames: 'Игры', filterApps: 'Приложения', filterWeb: 'В браузере',
    searchPlaceholder: 'Найти проект', quizKicker: 'ВИКТОРИНА', quizSummary: 'Изучай эпос «Манас» короткими занятиями, проверяй знания и возвращайся к сложным вопросам.', openQuiz: 'Открыть викторину',
    spanKicker: 'АРКАДА', spanSummary: 'Короткие игровые раунды, в которых решают реакция, точность и правильный момент.', googlePlay: 'Google Play',
    calcKicker: 'ИНСТРУМЕНТ', calculatorSummary: 'Научные вычисления и нужные функции в простом ежедневном инструменте.', inDev: 'В разработке',
    rpgKicker: 'ПРИКЛЮЧЕНИЕ · RPG', comingSoon: 'СКОРО', rpgSummary: 'История-приквел в мире эпоса «Манас». Сейчас проект находится в разработке.', followProject: 'Следить за проектом',
    emptySearch: 'Ничего не найдено. Попробуйте другой запрос.', studioEyebrow: 'НЕБОЛЬШАЯ НЕЗАВИСИМАЯ СТУДИЯ',
    studioTitle: 'Свои миры.<br><span>Свой способ рассказать.</span>',
    studioDescription: 'Aspaloyy — проекты Аслана Рахманова из Бишкека. Игры, полезные приложения и истории, в которых важны внимание к деталям и уважение к теме.',
    talkToUs: 'Написать нам', countOne: 'проект', countFew: 'проекта', countMany: 'проектов',
  },
  en: {
    skip: 'Skip to projects', navProjects: 'Projects', navStudio: 'Studio', contact: 'Contact',
    heroEyebrow: 'INDEPENDENT STUDIO · BISHKEK',
    heroTitle: 'Games and ideas<br><span>you will want</span><br>to return to.',
    heroDescription: 'Aspaloyy makes games and apps with their own character, from the Kyrgyz epic to small discoveries for every day.',
    explore: 'Explore projects', madeIn: 'Made with curiosity in Bishkek', factGames: 'Games', factTools: 'Apps', factRoots: 'Kyrgyzstan',
    featureTag: 'Browser quiz', stageNote: 'EPIC · MEMORY · PLAY', catalogEyebrow: 'FIND YOUR NEXT PLAY', catalogTitle: 'Projects by Aspaloyy',
    catalogAside: 'Every project starts with curiosity.<br>Pick one and give it a try.', filterAll: 'All projects', filterGames: 'Games', filterApps: 'Apps', filterWeb: 'In browser',
    searchPlaceholder: 'Find a project', quizKicker: 'QUIZ', quizSummary: 'Explore the Manas epic in short sessions, test your knowledge and revisit the questions that challenge you.', openQuiz: 'Open the quiz',
    spanKicker: 'ARCADE', spanSummary: 'Quick rounds where reaction, accuracy and timing make the difference.', googlePlay: 'Google Play',
    calcKicker: 'UTILITY', calculatorSummary: 'Scientific calculations and practical functions in a simple everyday tool.', inDev: 'In development',
    rpgKicker: 'ADVENTURE · RPG', comingSoon: 'COMING SOON', rpgSummary: 'A prequel story set in the world of the Manas epic. The project is in development.', followProject: 'Follow the project',
    emptySearch: 'No projects found. Try another search.', studioEyebrow: 'SMALL INDEPENDENT STUDIO',
    studioTitle: 'Worlds of our own.<br><span>Stories told our way.</span>',
    studioDescription: 'Aspaloyy is a collection of projects by Aslan Rahmanov, based in Bishkek. Games, useful apps and stories made with care for their details and subject.',
    talkToUs: 'Get in touch', countOne: 'project', countFew: 'projects', countMany: 'projects',
  },
};

const languageButton = document.querySelector('#language-toggle');
const searchInput = document.querySelector('#catalog-search');
const projectCards = [...document.querySelectorAll('.project-card')];
let language = 'ru';
let activeFilter = 'all';

try {
  const savedLanguage = localStorage.getItem('aspaloyy-language');
  if (savedLanguage === 'ru' || savedLanguage === 'en') language = savedLanguage;
} catch { /* Keep Russian for this visit when storage is unavailable. */ }

function productCountText(count) {
  if (language === 'en') return `${count} ${count === 1 ? copy.en.countOne : copy.en.countMany}`;
  const lastTwo = count % 100;
  const last = count % 10;
  const word = lastTwo >= 11 && lastTwo <= 14 ? copy.ru.countMany
    : last === 1 ? copy.ru.countOne
      : last >= 2 && last <= 4 ? copy.ru.countFew : copy.ru.countMany;
  return `${count} ${word}`;
}

function updateCatalog() {
  const query = (searchInput?.value || '').trim().toLocaleLowerCase();
  let shown = 0;
  for (const card of projectCards) {
    const categories = card.dataset.kind.split(/\s+/);
    const filterMatch = activeFilter === 'all' || categories.includes(activeFilter);
    const searchMatch = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query);
    card.hidden = !(filterMatch && searchMatch);
    if (!card.hidden) shown += 1;
  }
  const count = document.querySelector('#catalog-count');
  if (count) count.textContent = productCountText(shown);
  const empty = document.querySelector('#empty-state');
  if (empty) empty.hidden = shown !== 0;
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  const strings = copy[language];
  for (const element of document.querySelectorAll('[data-copy]')) {
    const value = strings[element.dataset.copy];
    if (value !== undefined) element.innerHTML = value;
  }
  for (const element of document.querySelectorAll('[data-placeholder]')) {
    element.placeholder = strings[element.dataset.placeholder];
  }
  if (languageButton) {
    languageButton.textContent = language === 'ru' ? 'EN' : 'RU';
    languageButton.setAttribute('aria-label', language === 'ru' ? 'Switch to English' : 'Переключить на русский');
  }
  document.title = language === 'ru' ? 'Aspaloyy — игры и приложения' : 'Aspaloyy — games and apps';
  try { localStorage.setItem('aspaloyy-language', language); } catch { /* Language still works without persistence. */ }
  updateCatalog();
}

languageButton?.addEventListener('click', () => setLanguage(language === 'ru' ? 'en' : 'ru'));
document.querySelectorAll('.filter-chip').forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updateCatalog();
  });
});
searchInput?.addEventListener('input', updateCatalog);
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
setLanguage(language);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
  revealTargets.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
    revealObserver.observe(element);
  });
} else revealTargets.forEach(element => element.classList.add('is-visible'));

const scrollProgress = document.querySelector('#scroll-progress');
let scrollFrame = 0;
function updateScrollEffects() {
  scrollFrame = 0;
  const available = document.documentElement.scrollHeight - window.innerHeight;
  const progress = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;
  const stage = document.querySelector('#hero-stage');
  if (stage && !reducedMotion.matches) stage.style.setProperty('--scroll-shift', `${Math.min(window.scrollY * 0.045, 40)}px`);
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
}, { passive: true });
window.addEventListener('resize', updateScrollEffects, { passive: true });
updateScrollEffects();

function initParticles() {
  const canvas = document.querySelector('#particle-field');
  const stage = document.querySelector('#hero-stage');
  const context = canvas?.getContext('2d', { alpha: true });
  if (!canvas || !stage || !context) return;

  const pointer = { x: -1000, y: -1000, active: false };
  let points = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let inView = true;
  const motionIsLimited = () => reducedMotion.matches;

  function resizeCanvas() {
    const bounds = stage.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const density = Math.min(74, Math.max(30, Math.round(width * height / 10500)));
    points = Array.from({ length: density }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .26, vy: (Math.random() - .5) * .26,
      size: Math.random() * 1.45 + .55, phase: Math.random() * Math.PI * 2,
    }));
    draw(0);
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    const limit = motionIsLimited();
    for (let index = 0; index < points.length; index += 1) {
      const point = points[index];
      if (!limit) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < -3 || point.x > width + 3) point.vx *= -1;
        if (point.y < -3 || point.y > height + 3) point.vy *= -1;
        if (pointer.active) {
          const dx = point.x - pointer.x;
          const dy = point.y - pointer.y;
          const distanceSquared = dx * dx + dy * dy;
          const radius = 122;
          if (distanceSquared < radius * radius && distanceSquared > 1) {
            const distance = Math.sqrt(distanceSquared);
            const push = (1 - distance / radius) * .34;
            point.x += (dx / distance) * push;
            point.y += (dy / distance) * push;
          }
        }
      }
      const pulse = limit ? .72 : .5 + Math.sin(time * .0012 + point.phase) * .16;
      context.beginPath();
      context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(159, 188, 255, ${pulse})`;
      context.fill();
      for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
        const other = points[otherIndex];
        const dx = point.x - other.x;
        const dy = point.y - other.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 94) continue;
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(other.x, other.y);
        context.strokeStyle = `rgba(134, 168, 255, ${(1 - distance / 94) * .14})`;
        context.lineWidth = .7;
        context.stroke();
      }
    }
    if (!limit && inView && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function localPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
    stage.style.setProperty('--tilt-x', `${((pointer.x / width) - .5) * -3.5}deg`);
    stage.style.setProperty('--tilt-y', `${((pointer.y / height) - .5) * 2.5}deg`);
    if (!frame && inView && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function clearPointer() {
    pointer.active = false;
    pointer.x = -1000;
    pointer.y = -1000;
    stage.style.setProperty('--tilt-x', '0deg');
    stage.style.setProperty('--tilt-y', '0deg');
  }
  stage.addEventListener('pointermove', localPointer, { passive: true });
  stage.addEventListener('pointerleave', clearPointer, { passive: true });
  stage.addEventListener('pointerup', clearPointer, { passive: true });
  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!motionIsLimited() && inView && !frame) frame = requestAnimationFrame(draw);
  });
  if ('IntersectionObserver' in window) {
    const stageObserver = new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? true;
      if (!inView) cancelAnimationFrame(frame);
      else if (!motionIsLimited() && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }, { threshold: 0.02 });
    stageObserver.observe(stage);
  }
  reducedMotion.addEventListener?.('change', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (motionIsLimited()) draw(0);
    else if (inView && !document.hidden) frame = requestAnimationFrame(draw);
  });
  resizeCanvas();
  if (!motionIsLimited() && !frame) frame = requestAnimationFrame(draw);
}

initParticles();
