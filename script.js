// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
let isLight = true;

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        isLight = !isLight;
        if (isLight) {
            root.setAttribute('data-theme', 'light');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            root.removeAttribute('data-theme');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.slide-in-left, .slide-in-up, .fade-up, .slide-in-right').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('visible');
        }
    });
});



const nav = document.querySelector('nav');
const scrollProgress = document.querySelector('.scroll-progress');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";
});

const blob = document.getElementById("blob");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let blobX = mouseX;
let blobY = mouseY;

if (window.innerWidth > 900) {
    document.body.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function renderBlob() {
        blobX += (mouseX - blobX) * 0.05;
        blobY += (mouseY - blobY) * 0.05;
        blob.style.left = `${blobX}px`;
        blob.style.top = `${blobY}px`;
        requestAnimationFrame(renderBlob);
    }
    requestAnimationFrame(renderBlob);
}

const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .slide-in-up').forEach(element => {
    observer.observe(element);
});

// Tilt Cards Logic
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; 
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        
        const glare = card.querySelector('.glass-glare');
        if (glare) {
            glare.style.transform = `translateZ(50px) translate(${x - centerX}px, ${y - centerY}px)`;
        }
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        const glare = card.querySelector('.glass-glare');
        if (glare) {
            glare.style.transform = `translateZ(50px) translate(0px, 0px)`;
        }
    });
});

// Spotlight logic for glass cards
const glassCards = document.querySelectorAll('.glass');
glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
