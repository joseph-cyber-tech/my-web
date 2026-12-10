// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Dark mode (remembers the choice in this browser)
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Contact form validation
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;

  form.querySelectorAll('input, textarea').forEach(field => {
    const empty = field.value.trim() === '';
    const badEmail = field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value);
    const invalid = empty || badEmail;
    field.classList.toggle('invalid', invalid);
    if (invalid) valid = false;
  });

  if (!valid) {
    status.textContent = 'Fill in every field and use a valid email address.';
    status.className = 'form-status error';
    return;
  }

  // Replace this with a real request (fetch) to your server or form service.
  status.textContent = 'Message sent. Thank you!';
  status.className = 'form-status ok';
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
