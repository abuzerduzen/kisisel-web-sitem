// Navbar Kaydırma Efekti
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#0a0a0a';
        navbar.style.padding = '15px 8%';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.padding = '20px 8%';
    }
});

// Mobil Menü (Burger)
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Form Gönderim
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mesajınız başarıyla gönderildi!');
    form.reset();
});