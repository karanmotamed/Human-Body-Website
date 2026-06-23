// Navigation & page routing
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');

function showPage(name) {
  pages.forEach(p => p.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));

  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(l => {
    if (l.dataset.page === name) l.classList.add('active');
  });

  // Close mobile menu
  document.getElementById('nav-links').classList.remove('open');
}

// All nav links
document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    showPage(el.dataset.page);
  });
});

// Scroll-to buttons
document.querySelectorAll('[data-scroll]').forEach(el => {
  el.addEventListener('click', () => {
    const target = document.getElementById(el.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('#navbar')) {
    navLinksEl.classList.remove('open');
  }
});

// Collapsible organ cards — expand on click to show more (if truncated)
document.querySelectorAll('.organ-card').forEach(card => {
  card.style.cursor = 'default';
});

// Highlight active nav link on initial load
showPage('home');
