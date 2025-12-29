document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Menu
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navList.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const hiddenElements = document.querySelectorAll('.hero-content, .section-title, .skill-card, .timeline-item, .edu-card, .project-card');
    hiddenElements.forEach((el, index) => {
        el.classList.add('hidden');
        // Add staggered delay based on index (visual feel only) or random
        let delayClass = index % 3 === 0 ? 'delay-100' : (index % 3 === 1 ? 'delay-200' : 'delay-300');
        // Hero content should not strictly stagger with other sections, but internal staggering is good.
        if (!el.classList.contains('hero-content')) {
            el.classList.add(delayClass);
        }
        observer.observe(el);
    });

    // Parallax Effect for Hero (Subtle)
    const hero = document.querySelector('.hero-section');
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        hero.style.transform = `translate(${mouseX * -10}px, ${mouseY * -10}px)`;
    });
});
