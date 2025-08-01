// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS
    initEmailJS();
    // Initialize all functions
    initNavbar();
    initTypingEffect();
    initScrollAnimations();
    initContactForm();
    initProgressBars();
    initSmoothScrolling();
    initLoadingScreen();
    initParticles();
});

// ===== EMAILJS INITIALIZATION =====
function initEmailJS() {
    // Vérifier si EmailJS est disponible
    if (typeof emailjs === 'undefined') {
        console.warn('⚠️ EmailJS non chargé. Le formulaire utilisera le mode simulation.');
        return;
    }
    
    // Configuration EmailJS avec les vraies clés
    // Remplacez ces clés par celles de votre compte EmailJS
    const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // À remplacer
    const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // À remplacer
    const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // À remplacer
    
    // Vérifier si les clés sont configurées
    const hasValidKeys = EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY' && 
                        EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' && 
                        EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID';
    
    if (!hasValidKeys) {
        console.warn('⚠️ EmailJS non configuré. Configurez vos clés pour activer l\'envoi d\'emails.');
        console.log('📧 Instructions de configuration:');
        console.log('1. Créez un compte sur https://www.emailjs.com/');
        console.log('2. Configurez Gmail comme service email');
        console.log('3. Créez un template email');
        console.log('4. Remplacez les clés dans script.js');
        console.log('5. Messages destinés à: bemyaalfrede@gmail.com');
        return;
    }
    
    // Initialiser EmailJS avec la clé publique
    try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log('✅ EmailJS initialisé avec succès');
        console.log('📧 Messages envoyés à: bemyaalfrede@gmail.com');
        
        // Stocker les clés globalement pour l'utilisation
        window.EMAILJS_CONFIG = {
            serviceId: EMAILJS_SERVICE_ID,
            templateId: EMAILJS_TEMPLATE_ID
        };
    } catch (error) {
        console.error('❌ Erreur lors de l\'initialisation EmailJS:', error);
        console.warn('⚠️ Le formulaire utilisera le mode simulation.');
    }
}

// ===== NAVIGATION =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
    
    // Close mobile menu when clicking on a link
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
    const typingElement = document.getElementById('typing');
    const texts = ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Git', 'Responsive Design'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            // Pause at end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }
        
        setTimeout(typeText, typingSpeed);
    }
    
    // Start typing effect after a delay
    setTimeout(typeText, 1000);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add animation classes to elements
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    document.querySelectorAll('.skill-category').forEach((category, index) => {
        category.classList.add('slide-in-left');
        category.style.animationDelay = `${index * 0.2}s`;
    });
    
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.classList.add('slide-in-right');
        item.style.animationDelay = `${index * 0.2}s`;
    });
}

// ===== PROGRESS BARS =====
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 500);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Veuillez entrer une adresse email valide.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Envoi en cours...';
            submitBtn.disabled = true;
            
            // Prepare email template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                to_name: 'Développeuse Portfolio'
            };
            
            // Vérifier si EmailJS est configuré avec de vraies clés
            if (typeof emailjs === 'undefined' || 
                emailjs.init === undefined || 
                !window.EMAILJS_CONFIG) {
                
                // Mode simulation - fonctionne immédiatement
                console.log('Mode simulation activé - EmailJS non configuré');
                console.log('Données du message:', templateParams);
                
                setTimeout(() => {
                    showNotification('✅ Message reçu ! (Mode simulation - EmailJS à configurer)', 'success');
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Afficher les données dans la console pour debug
                    console.log('📧 Message simulé envoyé à: bemyaalfrede@gmail.com');
                    console.log('📝 Contenu:', {
                        nom: name,
                        email: email,
                        sujet: subject,
                        message: message
                    });
                }, 2000);
                return;
            }

            // Send email using EmailJS (si configuré)
            emailjs.send(window.EMAILJS_CONFIG.serviceId, window.EMAILJS_CONFIG.templateId, templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    showNotification('✅ Message envoyé avec succès ! Je vous répondrai bientôt.', 'success');
                    contactForm.reset();
                }, function(error) {
                    console.log('FAILED...', error);
                    
                    // Gestion d'erreur détaillée
                    if (error.status === 400) {
                        showNotification('❌ Erreur de configuration EmailJS. Vérifiez vos clés.', 'error');
                    } else if (error.status === 401) {
                        showNotification('❌ Clé EmailJS invalide. Vérifiez votre configuration.', 'error');
                    } else if (error.status === 404) {
                        showNotification('❌ Service ou template introuvable. Vérifiez vos IDs.', 'error');
                    } else {
                        showNotification('❌ Erreur lors de l\'envoi. Mode simulation activé.', 'error');
                        
                        // Fallback vers mode simulation
                        setTimeout(() => {
                            showNotification('✅ Message reçu en mode simulation !', 'success');
                            contactForm.reset();
                        }, 1000);
                    }
                })
                .finally(function() {
                    // Reset button state
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                });
        });
    }
}

// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ===== LOADING SCREEN =====
function initLoadingScreen() {
    // Create loading screen
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading';
    loadingScreen.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loadingScreen);
    
    // Hide loading screen after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }, 1000);
    });
}

// ===== PARTICLES BACKGROUND =====
function initParticles() {
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        // Create particles container
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        particlesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 1;
        `;
        
        heroSection.appendChild(particlesContainer);
        
        // Create particles
        for (let i = 0; i < 20; i++) {
            createParticle(particlesContainer);
        }
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(99, 102, 241, 0.3);
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        animation: float-particle ${duration}s ease-in-out infinite;
        animation-delay: ${delay}s;
    `;
    
    container.appendChild(particle);
}

// Add particle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float-particle {
        0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
        }
        25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
        }
        50% {
            transform: translateY(-40px) translateX(-10px);
            opacity: 0.8;
        }
        75% {
            transform: translateY(-20px) translateX(5px);
            opacity: 0.6;
        }
    }
`;
document.head.appendChild(style);

// ===== SCROLL TO TOP BUTTON =====
function initScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    });
}

// Initialize scroll to top button
initScrollToTop();

// ===== COUNTER ANIMATION =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-item h4');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                const increment = target / 100;
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Initialize counters
initCounters();

// ===== MOBILE MENU ENHANCEMENTS =====
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        // Add animation to mobile menu items
        const navItems = navbarCollapse.querySelectorAll('.nav-item');
        
        navbarToggler.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                // Menu is opening
                navItems.forEach((item, index) => {
                    item.style.animation = `slideInRight 0.3s ease ${index * 0.1}s both`;
                });
            }
        });
        
        // Reset animations when menu closes
        navbarCollapse.addEventListener('hidden.bs.collapse', function() {
            navItems.forEach(item => {
                item.style.animation = '';
            });
        });
    }
}

// Initialize mobile menu
initMobileMenu();

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // ~60fps

// ===== ACCESSIBILITY ENHANCEMENTS =====
function initAccessibility() {
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--primary-color)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
    
    // Add keyboard navigation for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a[href]');
                if (link) {
                    link.click();
                }
            }
        });
    });
}

// Initialize accessibility features
initAccessibility();

// ===== UTILITY FUNCTIONS =====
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

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You could send this to an error tracking service
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log(`
%c🎉 Bienvenue sur mon Portfolio ! 🎉
%c
%cDéveloppeuse Web Passionnée - 2ème année universitaire
%c
%cTechnologies utilisées : HTML5, CSS3, JavaScript, Bootstrap 5
%c
%cN'hésitez pas à explorer le code source ! 👩‍💻
`, 
'color: #6366f1; font-size: 20px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #1e293b; font-size: 16px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #6366f1; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #f59e0b; font-size: 14px; font-weight: bold;'
);

// ===== EMAILJS CONFIGURATION HELP =====
console.log(`
%c📧 Configuration EmailJS
%c
%cPour activer l'envoi d'emails vers alfrede2005@gmail.com :
%c
%c1. Créez un compte sur https://www.emailjs.com/
%c2. Configurez Gmail comme service email
%c3. Créez un template email
%c4. Remplacez les clés dans script.js :
%c   - YOUR_PUBLIC_KEY
%c   - YOUR_SERVICE_ID  
%c   - YOUR_TEMPLATE_ID
%c
%cEn attendant, le formulaire fonctionne en mode simulation.
%c
%c🔧 Pour configurer maintenant :
%c1. Ouvrez script.js
%c2. Remplacez les clés par défaut
%c3. Rechargez la page
%c
%c📧 Email de récupération : bemyaalfrede@gmail.com
`, 
'color: #10b981; font-size: 16px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #1e293b; font-size: 14px;',
'color: #64748b; font-size: 14px;',
'color: #6366f1; font-size: 14px;',
'color: #6366f1; font-size: 14px;',
'color: #6366f1; font-size: 14px;',
'color: #6366f1; font-size: 14px;',
'color: #f59e0b; font-size: 14px; font-weight: bold;',
'color: #f59e0b; font-size: 14px; font-weight: bold;',
'color: #f59e0b; font-size: 14px; font-weight: bold;',
'color: #64748b; font-size: 14px;',
'color: #ef4444; font-size: 14px; font-weight: bold;',
'color: #ef4444; font-size: 14px;',
'color: #ef4444; font-size: 14px;',
'color: #ef4444; font-size: 14px;',
'color: #10b981; font-size: 14px; font-weight: bold;'
);
