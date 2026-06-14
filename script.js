/* --- Nav scroll --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* --- Dark mode --- */
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');
const html = document.documentElement;
let dark = false;
themeToggle.addEventListener('click', () => {
  dark = !dark;
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  sunIcon.style.display = dark ? 'none' : '';
  moonIcon.style.display = dark ? '' : 'none';
});

/* --- Mobile nav --- */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
hamburger.addEventListener('click', () => {
  mobileNav.classList.add('open');
  hamburger.classList.add('open');
});
mobileNavClose.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
});
function closeMobileNav() { mobileNav.classList.remove('open'); hamburger.classList.remove('open'); }

/* --- Scroll reveal --- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* --- Counter animation --- */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const format = n => n >= 1000 ? (n >= 100000 ? Math.round(n/1000)+'K' : (n/1000).toFixed(n >= 10000 ? 0 : 1)+'K') : Math.round(n);
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(Math.round(ease * target));
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = format(target);
  }
  requestAnimationFrame(step);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      animateCounter(el, +el.dataset.target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
