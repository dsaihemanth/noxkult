/* =====================================================
   NOXKULT LANDING PAGE JAVASCRIPT
   GSAP + ScrollTrigger animations
   ===================================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // ================== HERO ANIMATIONS ==================
    
    if (!prefersReducedMotion) {
        // Animate hero title lines with stagger
        gsap.to('.hero-title .line', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.3
        });
        
        // Animate hero subtitle
        gsap.to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.9
        });
        
        // Animate scroll indicator
        gsap.to('.scroll-indicator', {
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            delay: 1.4
        });
    } else {
        // If reduced motion is preferred, just show elements immediately
        gsap.set(['.hero-title .line', '.hero-subtitle', '.scroll-indicator'], {
            opacity: 1
        });
    }
    
    // ================== NAVBAR SCROLL EFFECT ==================
    
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: '.navbar'
        }
    });
    
    // ================== PINNED STORY SECTION ==================
    
    // Get all story beats
    const storyBeats = document.querySelectorAll('.story-beat');
    const storySection = document.querySelector('.story-section');
    
    if (storyBeats.length > 0 && !prefersReducedMotion) {
        
        // Create a timeline for the story section
        const storyTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '.story-section',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1, // Smooth scrubbing effect
                pin: '.story-container',
                anticipatePin: 1
            }
        });
        
        // Calculate duration for each beat based on total number
        const beatDuration = 1 / storyBeats.length;
        
        // Animate each beat in sequence
        storyBeats.forEach((beat, index) => {
            const nextBeat = storyBeats[index + 1];
            
            // Fade in current beat
            storyTimeline.to(beat, {
                opacity: 1,
                duration: beatDuration * 0.3,
                ease: 'power2.inOut'
            }, index * beatDuration);
            
            // Add class for styling purposes
            storyTimeline.add(() => {
                beat.classList.add('active');
            }, index * beatDuration);
            
            // If there's a next beat, fade out current beat before next one appears
            if (nextBeat) {
                storyTimeline.to(beat, {
                    opacity: 0,
                    duration: beatDuration * 0.3,
                    ease: 'power2.inOut'
                }, (index + 0.7) * beatDuration);
                
                storyTimeline.add(() => {
                    beat.classList.remove('active');
                }, (index + 0.7) * beatDuration);
            }
        });
    } else if (storyBeats.length > 0 && prefersReducedMotion) {
        // For reduced motion, just show the first beat
        storyBeats[0].classList.add('active');
        gsap.set(storyBeats[0], { opacity: 1 });
    }
    
    // ================== DROPS GRID ANIMATION ==================
    
    const dropCards = document.querySelectorAll('.drop-card');
    
    if (!prefersReducedMotion) {
        dropCards.forEach((card, index) => {
            gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom-=100',
                    toggleActions: 'play none none none'
                },
                delay: index * 0.1 // Stagger effect
            });
        });
    } else {
        // If reduced motion, just show cards
        gsap.set(dropCards, { opacity: 1, y: 0 });
    }
    
    // ================== SMOOTH ANCHOR LINKS ==================
    
    // Handle smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignore empty hash
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                // Get navbar height for offset
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }
        });
    });
    
    // ================== FORM SUBMISSION ==================
    
    const ctaForm = document.querySelector('.cta-form');
    
    if (ctaForm) {
        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = ctaForm.querySelector('.email-input');
            const submitBtn = ctaForm.querySelector('.submit-btn');
            
            // Simple validation
            if (emailInput.value && emailInput.validity.valid) {
                // Store original button text
                const originalText = submitBtn.textContent;
                
                // Show success message
                submitBtn.textContent = 'Subscribed!';
                submitBtn.style.background = 'var(--color-accent)';
                
                // Reset form
                emailInput.value = '';
                
                // Reset button after 2 seconds
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                }, 2000);
                
                // In a real application, you would send this to your backend
                console.log('Form submitted successfully');
            }
        });
    }
    
    // ================== PARALLAX EFFECT ON HERO SHAPES ==================
    
    if (!prefersReducedMotion) {
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            gsap.to(shape, {
                y: -100 * (index + 1),
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                }
            });
        });
    }
    
    // ================== PERFORMANCE OPTIMIZATION ==================
    
    // Debounce resize events
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 250);
    });
    
    // Refresh ScrollTrigger on load to ensure proper positioning
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
    
    // ================== ACCESSIBILITY ENHANCEMENTS ==================
    
    // Add focus-visible polyfill behavior for better keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('user-is-tabbing');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('user-is-tabbing');
    });
    
    // ================== DEBUG INFO (Remove in production) ==================
    
    console.log('Noxkult Landing Page initialized');
    console.log('GSAP version:', gsap.version);
    console.log('Reduced motion:', prefersReducedMotion);
    console.log('Story beats found:', storyBeats.length);
    console.log('Drop cards found:', dropCards.length);
    
});

// ================== UTILITY FUNCTIONS ==================

/**
 * Check if element is in viewport
 * @param {Element} element - DOM element to check
 * @returns {boolean}
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function}
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
