// Dra. Samira Leite — interactions
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));
}

// year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// header shadow on scroll
const header = document.getElementById('header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  if (header) header.style.boxShadow = sy > 12 ? '0 8px 24px rgba(25,34,29,.08)' : 'none';
  lastY = sy;
}, { passive: true });

// reveal on scroll
const reveals = document.querySelectorAll('.section, .hero__card, .card, .testimonial, .gallery__item');
reveals.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));
