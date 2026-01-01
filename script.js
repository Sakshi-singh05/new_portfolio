// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Note: ScrollToPlugin requires CDNJS link in HTML

// ========== UTILITY FUNCTIONS ==========
function initStarfield() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
        starsContainer.appendChild(star);
    }
}

// Add twinkle animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// ========== NAVIGATION FUNCTIONALITY ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove active from all links first
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active to clicked link
        link.classList.add('active');
        
        // Close mobile menu
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Improved active link tracking on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navHeight = document.querySelector('.navbar').offsetHeight;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - navHeight - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== GSAP ANIMATIONS ==========

// HERO SECTION ANIMATIONS
const heroTimeline = gsap.timeline();

heroTimeline
    .fromTo('.image-placeholder', 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, ease: 'back.out' }
    )
    .fromTo('.title-word', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
        0.3
    )
    .fromTo('.hero-subtitle', 
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
        0.6
    )
    .fromTo('.hero-tagline', 
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
        0.8
    )
    .fromTo('.hero-cta', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        1
    )
    .fromTo('.social-links a', 
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out' },
        1.2
    );

// Floating animation for hero image
gsap.to('.image-placeholder', {
    y: 20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ========== SCROLL-TRIGGERED ANIMATIONS ==========

// About section animation
gsap.fromTo('.about-text p', 
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
        }
    }
);

gsap.fromTo('.stat-item', 
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Skills section animation
gsap.fromTo('.skill-item', 
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
            trigger: '.skills',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Animate progress bars on scroll
gsap.to('.progress-fill', 
    {
        width: 'var(--progress)',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.skills',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Projects section animation
gsap.fromTo('.project-card', 
    { opacity: 0, y: 40 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.projects',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Certifications section animation
gsap.fromTo('.cert-card', 
    { opacity: 0, scale: 0.9 },
    {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: {
            trigger: '.certifications',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Education & Experience timeline animation
gsap.fromTo('.timeline-item', 
    { opacity: 0, x: -50 },
    {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: {
            trigger: '.education',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Contact section animation
gsap.fromTo('.contact-item', 
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

gsap.fromTo('.contact-form', 
    { opacity: 0, y: 40 },
    {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-form-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);

// Section headers animation
gsap.fromTo('.section-header h2', 
    { opacity: 0, y: 20 },
    {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.section-header',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    }
);

gsap.fromTo('.header-underline', 
    { width: '0%' },
    {
        width: '100px',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.header-underline',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    }
);

// ========== PARALLAX EFFECT ==========
gsap.to('.hero', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
            gsap.to('.hero-text', {
                opacity: 1 - self.progress * 0.5,
                y: self.progress * 50,
                duration: 0.1
            });
        }
    }
});

// ========== BUTTON INTERACTIONS ==========
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ========== FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = this.querySelector('button[type="submit"]');
    
    gsap.to(submitBtn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });

    // Simulate form submission
    gsap.to(contactForm, {
        opacity: 0.7,
        duration: 0.3,
        onComplete: () => {
            gsap.to(contactForm, {
                opacity: 1,
                duration: 0.3,
                delay: 0.5
            });
        }
    });

    // Reset form
    setTimeout(() => {
        this.reset();
        alert('Thank you for reaching out! I will get back to you soon.');
    }, 800);
});

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initStarfield();
    
    // Refresh ScrollTrigger after animations load
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 500);
});

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            // Calculate position accounting for fixed navbar
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// ========== EMAIL FUNCTIONALITY ==========
function sendEmail(event) {
    event.preventDefault();
    
    const name = document.getElementById('senderName').value;
    const email = document.getElementById('senderEmail').value;
    const message = document.getElementById('senderMessage').value;
    const formMessage = document.getElementById('formMessage');
    const contactForm = document.getElementById('contactForm');
    
    // Create mailto link with message body
    const mailtoLink = `mailto:kumarimuskan5798@gmail.com?subject=New Message from ${encodeURIComponent(name)}&body=From: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
    
    // Show success message
    formMessage.style.display = 'block';
    formMessage.style.color = '#14b8a6';
    formMessage.style.textAlign = 'center';
    formMessage.style.padding = '1rem';
    formMessage.style.borderRadius = '8px';
    formMessage.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
    formMessage.style.marginTop = '1rem';
    formMessage.textContent = '✓ Message ready to send! Opening email client...';
    
    // Reset form
    setTimeout(() => {
        contactForm.reset();
        formMessage.style.display = 'none';
    }, 3000);
    
    // Open email client
    window.location.href = mailtoLink;
}

// ========== SCROLL-TO-TOP ANIMATION ==========
window.addEventListener('scroll', () => {
    const scrollTopLink = document.querySelector('a[href="#home"]');
    if (window.pageYOffset > 300) {
        scrollTopLink.style.opacity = '1';
        scrollTopLink.style.pointerEvents = 'auto';
    } else {
        scrollTopLink.style.opacity = '0.5';
        scrollTopLink.style.pointerEvents = 'none';
    }
});

console.log('✨ Sakshi Singh Portfolio - Animation Engine Initialized ✨');
