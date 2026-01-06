// Menu mobile toggle
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('active');
}

// Fermer le menu en cliquant sur un lien
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const nav = document.getElementById('mainNav');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer tous les éléments qui doivent s'animer
    const animatedElements = document.querySelectorAll('.pilier-card, .recipe-card, .program-card, .activity-card, .meditation-card, .tip-card, .testimonial');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animation de succès
            const submitButton = this.querySelector('.submit-button');
            const originalText = submitButton.innerHTML;
            
            submitButton.innerHTML = '<i class="fas fa-check-circle"></i> Message envoyé !';
            submitButton.style.background = '#4CAF50';
            
            // Réinitialiser le formulaire
            setTimeout(() => {
                contactForm.reset();
                submitButton.innerHTML = originalText;
                submitButton.style.background = '';
                
                // Afficher un message de confirmation
                showNotification('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
            }, 2000);
        });
    }

    // Gestion des formulaires newsletter
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Animation de succès
            const button = this.querySelector('button');
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.reset();
                button.innerHTML = '<i class="fas fa-paper-plane"></i>';
                button.style.background = '';
                showNotification('Merci de vous être abonné(e) à notre newsletter !');
            }, 1500);
        });
    });

    // Boutons de méditation
    const meditationButtons = document.querySelectorAll('.meditation-btn');
    meditationButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.meditation-card');
            const title = card.querySelector('h4').textContent;
            showNotification(`Lancement de la méditation : ${title}`);
            
            // Animation du bouton
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-pause"></i> En cours...';
            }, 1500);
        });
    });

    // Boutons de programme
    const programButtons = document.querySelectorAll('.program-button');
    programButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.program-card');
            const title = card.querySelector('h4').textContent;
            showNotification(`Programme "${title}" sélectionné ! Préparez-vous à commencer.`);
        });
    });

    // Compteur animé pour les statistiques
    const animateCounter = (element, target, duration = 2000) => {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = Math.round(target);
                clearInterval(timer);
            } else {
                element.textContent = Math.round(current);
            }
        }, 16);
    };

    // Parallax effect pour le hero
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        }
    });
});

// Toggle FAQ
function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    const allFaqItems = document.querySelectorAll('.faq-item');
    
    // Fermer tous les autres FAQs
    allFaqItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle le FAQ actuel
    faqItem.classList.toggle('active');
}

// Système de notifications
function showNotification(message, duration = 3000) {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease;
        max-width: 400px;
        display: flex;
        align-items: center;
        gap: 1rem;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 1.5rem;"></i>
        <span>${message}</span>
    `;
    
    // Ajouter l'animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Retirer après la durée spécifiée
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, duration);
}

// Easter egg - Confetti sur double-clic du logo
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('header h1');
    if (logo) {
        let clickCount = 0;
        let clickTimer;
        
        logo.addEventListener('click', function() {
            clickCount++;
            
            if (clickCount === 1) {
                clickTimer = setTimeout(() => {
                    clickCount = 0;
                }, 500);
            }
            
            if (clickCount === 2) {
                clearTimeout(clickTimer);
                clickCount = 0;
                createConfetti();
                showNotification('🎉 Vous avez trouvé l\'easter egg ! Continue à fleurir ! 🌸');
            }
        });
    }
});

// Fonction pour créer des confettis
function createConfetti() {
    const colors = ['#4CAF50', '#FF6B6B', '#FFD93D', '#6C5CE7', '#00D2D3'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}vw;
                opacity: 1;
                z-index: 9999;
                border-radius: 50%;
                animation: fall ${2 + Math.random() * 2}s linear;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
    
    // Ajouter l'animation de chute
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Gestion du mode sombre (bonus)
let darkMode = false;

function toggleDarkMode() {
    darkMode = !darkMode;
    document.body.style.transition = 'all 0.3s ease';
    
    if (darkMode) {
        document.body.style.filter = 'invert(1) hue-rotate(180deg)';
        document.querySelectorAll('img, .hero').forEach(el => {
            el.style.filter = 'invert(1) hue-rotate(180deg)';
        });
    } else {
        document.body.style.filter = '';
        document.querySelectorAll('img, .hero').forEach(el => {
            el.style.filter = '';
        });
    }
}

// Progress bar au scroll
window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    // Créer la barre de progression si elle n'existe pas
    let progressBar = document.getElementById('scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: linear-gradient(90deg, #4CAF50, #45a049);
            z-index: 10001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
    }
    
    progressBar.style.width = scrolled + '%';
});

// Console easter egg
console.log('%c🌸 Bienvenue sur Bloom! 🌸', 'color: #4CAF50; font-size: 24px; font-weight: bold;');
console.log('%cContinue à grandir et à t\'épanouir!', 'color: #FF6B6B; font-size: 16px;');
console.log('%c💡 Astuce: Double-clique sur le logo pour une surprise!', 'color: #FFD93D; font-size: 14px;');