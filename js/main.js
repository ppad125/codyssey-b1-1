const hamberger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav_menu');

hamberger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    hamberger.setAttribute('aria-expanded', isOpen);
});

const navLinks = document.querySelectorAll('.nav_menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamberger.setAttribute('aria-expanded', 'false');
    });
});

const header = document.querySelector('header');
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY >= 60);
    scrollTopBtn.classList.toggle('show', window.scrollY >= 300);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const themeToggle = document.querySelector('.theme-toggle');

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

applyTheme(localStorage.getItem('theme') || 'light');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

const contactForm = document.querySelector('.contact__form');
const formMessage = document.querySelector('.form-message');
const fields = contactForm.querySelectorAll('input, textarea');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (field) => {
  const { id, value } = field;
  let message = '';

  if (value.trim() === '') {
    message = '필수 입력 항목입니다.';
  } else if (id === 'email' && !emailPattern.test(value)) {
    message = '이메일 형식이 올바르지 않습니다.';
  }

  field.nextElementSibling.textContent = message;
  return message === '';
};

fields.forEach((field) => {
  field.addEventListener('input', () => validateField(field));
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = [...fields].map(validateField);

  if (results.includes(false)) {
    formMessage.textContent = '';
    return;
  }

  formMessage.textContent = '입력이 확인되었습니다. 감사합니다!';
  contactForm.reset();
});