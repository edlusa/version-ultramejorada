// entregablemejorado.js - JavaScript mejorado y profesional

class EdlusaApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.setupServiceTabs();
        this.setupModals();
        this.setupNotifications();
        this.setupContactForm();
        this.setupScrollEffects();
        this.setupAnimations();
    }

    // ===== CONFIGURACIÓN DE EVENT LISTENERS =====
    setupEventListeners() {
        // Prevenir envío de formularios vacíos
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.classList.contains('prevent-empty')) {
                this.preventEmptySubmission(form, e);
            }
        });

        // Smooth scroll para enlaces internos
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                this.smoothScroll(link.getAttribute('href'));
            }
        });

        // Efectos hover en tarjetas
        document.addEventListener('mouseenter', (e) => {
            const card = e.target.closest('.feature-card, .stat-card, .service-card');
            if (card) {
                this.animateCardHover(card, true);
            }
        }, true);

        document.addEventListener('mouseleave', (e) => {
            const card = e.target.closest('.feature-card, .stat-card, .service-card');
            if (card) {
                this.animateCardHover(card, false);
            }
        }, true);
    }

    // ===== OBSERVER PARA ANIMACIONES AL SCROLL =====
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos para animar
        document.querySelectorAll('.feature-card, .stat-card, .service-card, .section-header').forEach(el => {
            observer.observe(el);
        });
    }

    // ===== SISTEMA DE PESTAÑAS DE SERVICIOS =====
    setupServiceTabs() {
        const tabNavs = document.querySelectorAll('.tab-nav');
        const tabPanes = document.querySelectorAll('.tab-pane');

        tabNavs.forEach(nav => {
            nav.addEventListener('click', () => {
                const targetTab = nav.getAttribute('data-tab');
                
                // Remover activo de todas las pestañas
                tabNavs.forEach(n => n.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));
                
                // Activar pestaña clickeada
                nav.classList.add('active');
                const targetPane = document.getElementById(targetTab);
                if (targetPane) {
                    targetPane.classList.add('active');
                    this.animateServiceContent(targetPane);
                }
            });
        });
    }

    // ===== SISTEMA DE MODALES =====
    setupModals() {
        const modals = document.querySelectorAll('.modal');
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');

        // Abrir modal de login
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.openModal('loginModal'));
        }

        // Abrir modal de registro
        if (registerBtn) {
            registerBtn.addEventListener('click', () => this.openModal('registerModal'));
        }

        // Cambiar entre login y registro
        if (showRegister) {
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('loginModal');
                this.openModal('registerModal');
            });
        }

        if (showLogin) {
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('registerModal');
                this.openModal('loginModal');
            });
        }

        // Cerrar modales
        modals.forEach(modal => {
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeModal(modal.id));
            }

            // Cerrar al hacer click fuera
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Cerrar con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modals.forEach(modal => {
                    if (modal.style.display === 'block') {
                        this.closeModal(modal.id);
                    }
                });
            }
        });
    }

    // ===== SISTEMA DE NOTIFICACIONES =====
    setupNotifications() {
        // Mostrar notificación de éxito si existe
        const successNotification = document.getElementById('successNotification');
        if (successNotification) {
            this.showNotification(successNotification);
        }

        // Mostrar errores de login/registro
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            if (error.textContent.trim()) {
                this.showTemporaryMessage(error.textContent, 'error');
            }
        });
    }

    // ===== FORMULARIO DE CONTACTO =====
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm(contactForm);
            });
        }
    }

    // ===== EFECTOS DE SCROLL =====
    setupScrollEffects() {
        let lastScrollTop = 0;
        const header = document.querySelector('.header');

        if (header) {
            window.addEventListener('scroll', () => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollTop > lastScrollTop && scrollTop > 100) {
                    // Scroll hacia abajo
                    header.style.transform = 'translateY(-100%)';
                } else {
                    // Scroll hacia arriba
                    header.style.transform = 'translateY(0)';
                }
                
                // Efecto de blur en header
                if (scrollTop > 50) {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.backdropFilter = 'blur(20px)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                    header.style.backdropFilter = 'blur(20px)';
                }
                
                lastScrollTop = scrollTop;
            });
        }
    }

    // ===== ANIMACIONES GENERALES =====
    setupAnimations() {
        // Animación de contadores en stats
        this.animateCounters();
        
        // Efecto de partículas en hero (opcional)
        this.createParticles();
        
        // Lazy loading para imágenes
        this.setupLazyLoading();
    }

    // ===== MÉTODOS DE MODALES =====
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Animar contenido del modal
            const modalContent = modal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.animation = 'modalSlideIn 0.3s ease-out';
            }
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }

    // ===== MÉTODOS DE NOTIFICACIONES =====
    showNotification(notification) {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }

    showTemporaryMessage(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type} show`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // ===== MANEJO DE FORMULARIO DE CONTACTO =====
    async handleContactForm(form) {
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        try {
            // Mostrar loading
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;

            // Simular envío (reemplazar con tu endpoint real)
            await this.simulateApiCall(formData);

            this.showTemporaryMessage('Mensaje enviado correctamente. Te contactaremos pronto.', 'success');
            form.reset();
            
        } catch (error) {
            this.showTemporaryMessage('Error al enviar el mensaje. Intenta nuevamente.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    simulateApiCall(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true });
            }, 2000);
        });
    }

    // ===== ANIMACIONES ESPECÍFICAS =====
    animateCardHover(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)';
        } else {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
        }
    }

    animateServiceContent(pane) {
        const features = pane.querySelectorAll('.feature-card');
        features.forEach((feature, index) => {
            feature.style.animationDelay = `${index * 0.1}s`;
            feature.classList.add('animate-in');
        });
    }

    animateCounters() {
        const stats = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });

        stats.forEach(stat => observer.observe(stat));
    }

    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
            }
        }, 16);
    }

    animateElement(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    }

    // ===== UTILIDADES =====
    smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    preventEmptySubmission(form, event) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                this.highlightInvalidField(input);
            } else {
                this.removeHighlight(input);
            }
        });

        if (!isValid) {
            event.preventDefault();
            this.showTemporaryMessage('Por favor, completa todos los campos requeridos.', 'error');
        }
    }

    highlightInvalidField(field) {
        field.style.borderColor = '#ef4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    }

    removeHighlight(field) {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    createParticles() {
        // Efecto de partículas simple para el hero
        const hero = document.querySelector('.hero');
        if (!hero) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float 6s ease-in-out infinite;
                animation-delay: ${Math.random() * 6}s;
            `;
            hero.appendChild(particle);
        }

        // Añadir keyframes para la animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translate(0, 0) rotate(0deg); }
                33% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(120deg); }
                66% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(240deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    new EdlusaApp();
});

// ===== POLYFILLS PARA NAVEGADORES ANTIGUOS =====
if (!String.prototype.includes) {
    String.prototype.includes = function(search, start) {
        if (typeof start !== 'number') {
            start = 0;
        }
        if (start + search.length > this.length) {
            return false;
        }
        return this.indexOf(search, start) !== -1;
    };
}