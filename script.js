// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Typing Effect for Hero Section
const typingText = document.getElementById('typing-text');
const phrases = ['Web Applications.', 'Digital Experiences.', 'Modern Interfaces.', 'Scalable Systems.'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 50;
let newPhraseDelay = 2000;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? erasingDelay : typingDelay;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = newPhraseDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
});

// Parallax effect for background orbs
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const orb1 = document.getElementById('orb1');
    const orb2 = document.getElementById('orb2');
    
    if(orb1 && orb2) {
        orb1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
        orb2.style.transform = `translate(-${x * 40}px, -${y * 40}px)`;
    }
});

// Navbar scroll logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Active link highlighting
    let current = "";
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href') === `#${current}`) {
            li.classList.add('active');
        }
    });
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Scroll Reveal & Number Counter Animations
const reveals = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');
const skills = document.querySelectorAll('.skill-progress');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Check if it contains counters
            const targetCounters = entry.target.querySelectorAll('.counter');
            if (targetCounters.length > 0) {
                targetCounters.forEach(counter => {
                    animateCounter(counter);
                });
            }
            
            // Check if it contains skill bars
            const targetSkills = entry.target.querySelectorAll('.skill-progress');
            if(targetSkills.length > 0) {
                targetSkills.forEach(skill => {
                    skill.style.width = skill.getAttribute('data-width');
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});

// Counter animation logic
function animateCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // ms
    const step = target / (duration / 16); // 60fps
    
    let current = 0;
    const updateCounter = () => {
        current += step;
        if (current < target) {
            counter.innerText = Math.ceil(current) + (target > 1000 ? '+' : '');
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target + (target > 1000 ? '+' : '');
        }
    };
    updateCounter();
}

// Form Submission Simulation
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;
        
        // Simulate network request
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            
            formStatus.innerHTML = '<span style="color: #10b981;">Message sent successfully! I will get back to you soon.</span>';
            contactForm.reset();
            
            setTimeout(() => {
                formStatus.innerHTML = '';
            }, 5000);
        }, 1500);
    });
}
