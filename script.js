// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Change icon between bars and times
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Sticky Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Highlight Active Section in Navigation
const sections = document.querySelectorAll('section, header');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Trial Form Validation (Basic)
const trialForm = document.querySelector('.trial-form');
if (trialForm) {
    const btn = trialForm.querySelector('button');
    btn.addEventListener('click', () => {
        const inputs = trialForm.querySelectorAll('input');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value) valid = false;
        });

        if (valid) {
            alert('Thank you! Your free trial request has been submitted. We will contact you shortly.');
            inputs.forEach(input => input.value = '');
        } else {
            alert('Please fill out all fields before submitting.');
        }
    });
}

// Scroll Animations using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            // Stop observing once animated
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to elements we want to animate
document.addEventListener('DOMContentLoaded', () => {
    // Select elements to animate
    const elementsToAnimate = [
        ...document.querySelectorAll('.feature-item'),
        ...document.querySelectorAll('.device-icon'),
        ...document.querySelectorAll('.price-card'),
        ...document.querySelectorAll('.blog-card'),
        document.querySelector('.section-header.center'),
        document.querySelector('.trial-text'),
        document.querySelector('.trial-form')
    ];

    elementsToAnimate.forEach((el, index) => {
        if (el) {
            el.classList.add('pre-animate');
            // Stagger animations for grid items based on their position
            if (el.classList.contains('feature-item') ||
                el.classList.contains('device-icon') ||
                el.classList.contains('price-card') ||
                el.classList.contains('blog-card')) {
                // Calculate simple delay based on sibling index (approximate)
                const delay = (index % 4) * 0.1;
                el.style.transitionDelay = `${delay}s`;
            }
            observer.observe(el);
        }
    });
});
