// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Smooth scroll for CTA button
document.querySelector('.cta-button').addEventListener('click', () => {
    document.querySelector('.features').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

// Add click handlers to pricing buttons
document.querySelectorAll('.pricing-button').forEach(button => {
    button.addEventListener('click', (e) => {
        const plan = e.target.closest('.pricing-card').querySelector('h3').textContent;
        alert(`Thank you for choosing the ${plan} plan! This would redirect to signup.`);
    });
});

// Optional: Add smooth scroll behavior to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Optional: Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
});