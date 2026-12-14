const copy = {
  ru: {
    skip: 'К проектам', navProjects: 'Проекты', heroTitle: 'Манас<br><span>таануу</span>',
    heroDescription: 'Викторина по эпосу «Манас».', playQuiz: 'Начать викторину',
    catalogTitle: 'Игры и приложения', manasSummary: 'Викторина по эпосу «Манас».', openQuiz: 'Открыть викторину',
    spanSummary: 'Аркадная игра на реакцию и точный расчёт момента.',
    googlePlay: 'Google Play', calculatorSummary: 'Научный калькулятор с историей вычислений.',
    publisherLink: 'Игры и приложения от Aspaloyy',
  },
  en: {
    skip: 'Skip to projects', navProjects: 'Projects', heroTitle: 'Manas<br><span>Quiz</span>',
    heroDescription: 'A quiz about the Manas epic.', playQuiz: 'Start the quiz',
    catalogTitle: 'Games and apps', manasSummary: 'A quiz about the Manas epic.', openQuiz: 'Open the quiz',
    spanSummary: 'An arcade game about quick reactions and perfect timing.',
    googlePlay: 'Google Play', calculatorSummary: 'A scientific calculator with a calculation history.',
    publisherLink: 'Games and apps by Aspaloyy',
  },
};

const languageButton = document.querySelector('#language-toggle');
let language = 'ru';
try {
  const stored = localStorage.getItem('aspaloyy-language');
  if (stored === 'ru' || stored === 'en') language = stored;
} catch { /* Keep Russian for this visit if storage is unavailable. */ }

function setLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll('[data-copy]')) {
    const value = copy[language][element.dataset.copy] || '';
    if (element.dataset.copy === 'heroTitle') element.innerHTML = value;
    else element.textContent = value;
  }
  if (languageButton) {
    languageButton.textContent = language === 'ru' ? 'EN' : 'RU';
    languageButton.setAttribute('aria-label', language === 'ru' ? 'Switch to English' : 'Switch to Russian');
  }
  document.title = language === 'ru' ? 'Aspaloyy — Manas Quiz и приложения' : 'Aspaloyy — Manas Quiz and apps';
  try { localStorage.setItem('aspaloyy-language', language); } catch { /* Keep the selected language for this visit. */ }
}
languageButton?.addEventListener('click', () => setLanguage(language === 'ru' ? 'en' : 'ru'));
setLanguage(language);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
  revealItems.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${index * 90}ms`);
    observer.observe(element);
  });
} else revealItems.forEach(element => element.classList.add('is-visible'));

const progressBar = document.querySelector('#scroll-progress');
let scrollFrame = 0;
function updateScrollProgress() {
  scrollFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollProgress);
}, { passive: true });
window.addEventListener('resize', updateScrollProgress, { passive: true });
updateScrollProgress();

function initParticles() {
  const canvas = document.querySelector('#particle-field');
  const stage = document.querySelector('#hero-stage');
  const context = canvas?.getContext('2d', { alpha: true });
  if (!canvas || !stage || !context) return;

  const pointer = { x: -1000, y: -1000, active: false };
  let points = [];
  let width = 0;
  let height = 0;
  let inView = true;
  let frame = 0;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(64, Math.max(26, Math.round(width * height / 12500)));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .24,
      vy: (Math.random() - .5) * .24,
      radius: Math.random() * 1.3 + .55,
      phase: Math.random() * Math.PI * 2,
    }));
    draw(0);
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    const staticFrame = reducedMotion.matches;
    for (let i = 0; i < points.length; i += 1) {
      const point = points[i];
      if (!staticFrame) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;
        if (pointer.active) {
          const dx = point.x - pointer.x;
          const dy = point.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          const radius = 112;
          if (dist2 < radius * radius && dist2 > 1) {
            const distance = Math.sqrt(dist2);
            const force = (1 - distance / radius) * .32;
            point.x += dx / distance * force;
            point.y += dy / distance * force;
          }
        }
      }
      const alpha = staticFrame ? .62 : .48 + Math.sin(time * .0012 + point.phase) * .15;
      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(166, 190, 243, ${alpha})`;
      context.fill();
      for (let j = i + 1; j < points.length; j += 1) {
        const other = points[j];
        const dx = point.x - other.x;
        const dy = point.y - other.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 86) continue;
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(other.x, other.y);
        context.strokeStyle = `rgba(134, 168, 255, ${(1 - distance / 86) * .12})`;
        context.lineWidth = .7;
        context.stroke();
      }
    }
    if (!staticFrame && inView && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function movePointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
    const nx = pointer.x / width - .5;
    const ny = pointer.y / height - .5;
    stage.style.setProperty('--tilt-x', `${nx * -2.5}deg`);
    stage.style.setProperty('--tilt-y', `${ny * 2}deg`);
    if (!frame && inView && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(draw);
  }
  function leavePointer() {
    pointer.active = false;
    pointer.x = -1000;
    pointer.y = -1000;
    stage.style.setProperty('--tilt-x', '0deg');
    stage.style.setProperty('--tilt-y', '0deg');
  }
  stage.addEventListener('pointermove', movePointer, { passive: true });
  stage.addEventListener('pointerleave', leavePointer, { passive: true });
  stage.addEventListener('pointerup', leavePointer, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!reducedMotion.matches && inView && !frame) frame = requestAnimationFrame(draw);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) cancelAnimationFrame(frame);
      else if (!reducedMotion.matches && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    });
    observer.observe(stage);
  }
  reducedMotion.addEventListener?.('change', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (reducedMotion.matches) draw(0);
    else if (inView && !document.hidden) frame = requestAnimationFrame(draw);
  });
  resize();
  if (!reducedMotion.matches && !frame) frame = requestAnimationFrame(draw);
}

initParticles();
