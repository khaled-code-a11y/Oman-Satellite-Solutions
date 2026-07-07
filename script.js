const langToggle = document.getElementById('langToggle');
const htmlTag = document.getElementById('html-tag');
let currentLang = 'ar';

// 1. Language Toggle Logic
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    
    htmlTag.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    htmlTag.lang = currentLang;
    langToggle.textContent = currentLang === 'ar' ? 'English' : 'العربية';
    
    document.querySelectorAll('[data-ar]').forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    document.querySelectorAll('[data-placeholder-ar]').forEach(el => {
        el.placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
    });
});

// 2. Scroll Animation Logic (The Observer)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // إذا كنت تريد الأنيميشن يحدث مرة واحدة فقط، اترك الكود كما هو.
            // إذا كنت تريده يحدث كل مرة، احذف السطر القادم:
            // revealObserver.unobserve(entry.target); 
        } else {
            // اختيارياً: إزالة الكلاس عند الخروج من السكشن ليعيد الحركة مرة أخرى
            entry.target.classList.remove('active');
        }
    });
}, { 
    threshold: 0.15, // تظهر الحركة لما يبان 15% من العنصر
    rootMargin: "0px 0px -50px 0px" // تفعيل الحركة قبل الوصول للعنصر بشوية
});

document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
});

// 3. Navbar Styling on Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 80) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 4. Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close menu on link click (Mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});