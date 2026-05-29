document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger if it's available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Animations
        const heroTl = gsap.timeline();
        
        if (document.querySelector('.gsap-hero-text')) {
            heroTl.fromTo('.gsap-hero-text > *', 
                { y: 30, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
            );
        }
        
        if (document.querySelector('.gsap-hero-image')) {
            heroTl.fromTo('.gsap-hero-image', 
                { x: 50, opacity: 0 }, 
                { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
                "-=0.6"
            );
        }

        // Cards Scroll Animation
        const cards = document.querySelectorAll('.gsap-card');
        if (cards.length > 0) {
            gsap.fromTo(cards, 
                { y: 50, opacity: 0 },
                { 
                    y: 0, 
                    opacity: 1, 
                    duration: 0.8, 
                    stagger: 0.2, 
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cards[0].parentElement, // trigger on the container
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }
        
        // General fade-up for other elements
        const fadeElements = document.querySelectorAll('.gsap-fade-up');
        fadeElements.forEach(el => {
            gsap.fromTo(el,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                    }
                }
            );
        });
    }
});
