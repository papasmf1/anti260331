// Typewriter Effect Variables
const words = ["iOS 개발자입니다.", "IT 교육 강사입니다.", "풀스택을 지향합니다."];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

// Typewriter Function
function type() {
    currentWord = words[i];
    const typewriterElement = document.getElementById("typewriter");
    
    if (!typewriterElement) return;

    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, j - 1);
        j--;
        if (j == 0) {
            isDeleting = false;
            i++;
            if (i == words.length) {
                i = 0;
            }
            setTimeout(type, 500);
            return;
        }
    } else {
        typewriterElement.textContent = currentWord.substring(0, j + 1);
        j++;
        if (j == currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000);
            return;
        }
    }
    setTimeout(type, isDeleting ? 50 : 100);
}

// Smooth scroll for nav links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.glass-card, .skill-card, .section-title, .hero-image');
    revealElements.forEach(el => {
        // Initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        observer.observe(el);
    });
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
    type();
    setupSmoothScrolling();
    setupScrollAnimations();
});
