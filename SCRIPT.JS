const navbar = document.querySelector('.navbar');
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');
const toggleSwitch = document.querySelector('.theme-switch input');
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Theme Toggle logic with LocalStorage persistence
toggleSwitch.addEventListener('change', (e) => {
    const theme = e.target.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    toggleSwitch.checked = savedTheme === 'dark';
}

window.addEventListener('scroll', () => {
    // Navbar visual feedback on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        scrollTopBtn.style.display = "block";
    } else {
        navbar.classList.remove('scrolled');
        scrollTopBtn.style.display = "none";
    }

    // Intersection logic for scroll reveal animations
    document.querySelectorAll('.reveal').forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
});

// Mobile menu toggle
mobileMenu.addEventListener('click', () => navLinks.classList.toggle('active'));

// Smooth scroll to top
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));