const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-origin]').forEach(link => link.addEventListener('click', () => {
  const origin = document.querySelector('[name="origin"]');
  if (origin) origin.value = link.dataset.origin;
}));
const form = document.querySelector('#lead-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const message = [
    'Заявка с сайта АвтоСАИ',
    `Имя: ${data.name}`,
    `Телефон: ${data.phone}`,
    `Направление: ${data.origin}`,
    `Бюджет: ${data.budget}`,
    `Пожелания: ${data.details || 'не указаны'}`
  ].join('\n');
  const status = document.querySelector('.form-status');
  status.textContent = 'Заявка подготовлена. Выберите способ отправки и проверьте текст сообщения перед отправкой.';
  const smsLink = `sms:+79940160746?body=${encodeURIComponent(message)}`;
  const whatsappLink = `https://wa.me/79940160746?text=${encodeURIComponent(message)}`;
  const actions = document.createElement('div');
  actions.className = 'form-actions';
  actions.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-top:10px';
  const wa = document.createElement('a'); wa.className = 'btn btn-primary'; wa.href = whatsappLink; wa.target = '_blank'; wa.rel = 'noopener'; wa.textContent = 'Отправить в WhatsApp';
  const sms = document.createElement('a'); sms.className = 'btn btn-ghost'; sms.href = smsLink; sms.textContent = 'Отправить SMS';
  status.after(actions); actions.replaceChildren(wa, sms);
});


// Premium motion: reveal sections on scroll, reading progress and sticky-header state.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.section, .directions, .process, .about, .request-section, .review-panel, .location-panel, .service-card, .direction-card, .inventory-card, .step');
revealTargets.forEach((el, index) => {
  if (el.classList.contains('hero')) return;
  el.classList.add(el.classList.contains('inventory-card') ? 'reveal-card' : 'reveal');
  if (el.classList.contains('service-card') || el.classList.contains('step') || el.classList.contains('direction-card') || el.classList.contains('inventory-card')) {
    el.style.transitionDelay = `${(index % 4) * 75}ms`;
  }
});
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}
const progressBar = document.querySelector('.scroll-progress span');
const header = document.querySelector('.header');
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    scrollTicking = false;
  });
}, { passive: true });
