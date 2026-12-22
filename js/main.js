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