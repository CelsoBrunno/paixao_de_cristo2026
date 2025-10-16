/**
 * JavaScript principal para o site Paixão de Cristo de Maracanaú
 * Funcionalidades: Validação de formulários, interatividade e acessibilidade
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ===== INICIALIZAÇÃO =====
    init();

    function init() {
        setupFormValidation();
        setupSmoothScrolling();
        setupNavbarScroll();
        setupAccessibility();
        setupAnimations();
        setupGallery();
    }

    // ===== VALIDAÇÃO DE FORMULÁRIOS =====
    function setupFormValidation() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleFormSubmit);
            
            // Validação em tempo real
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', validateField);
                input.addEventListener('input', clearFieldError);
            });
        }
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        let isValid = true;
        
        // Limpar erros anteriores
        clearAllErrors(form);
        
        // Validar campos obrigatórios
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            if (!validateField({ target: field })) {
                isValid = false;
            }
        });
        
        // Validar email
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && !validateEmail(emailField.value)) {
            showFieldError(emailField, 'Por favor, insira um e-mail válido');
            isValid = false;
        }
        
        if (isValid) {
            // Aqui você pode implementar o envio do formulário
            showSuccessMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            form.reset();
        } else {
            showErrorMessage('Por favor, corrija os erros no formulário');
            // Focar no primeiro campo com erro
            const firstError = form.querySelector('.is-invalid');
            if (firstError) {
                firstError.focus();
            }
        }
    }

    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        
        // Limpar erro anterior
        clearFieldError(e);
        
        // Verificar se é obrigatório
        if (field.hasAttribute('required') && !value) {
            showFieldError(field, 'Este campo é obrigatório');
            isValid = false;
        }
        
        // Validações específicas por tipo
        if (field.type === 'email' && value && !validateEmail(value)) {
            showFieldError(field, 'Por favor, insira um e-mail válido');
            isValid = false;
        }
        
        if (field.type === 'tel' && value && !validatePhone(value)) {
            showFieldError(field, 'Por favor, insira um telefone válido');
            isValid = false;
        }
        
        return isValid;
    }

    function validateEmail(email) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    }

    function validatePhone(phone) {
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return phoneRegex.test(phone);
    }

    function showFieldError(field, message) {
        field.classList.add('is-invalid');
        
        let errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            field.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
        errorDiv.setAttribute('role', 'alert');
    }

    function clearFieldError(e) {
        const field = e.target;
        field.classList.remove('is-invalid');
        
        const errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    function clearAllErrors(form) {
        const errorFields = form.querySelectorAll('.is-invalid');
        errorFields.forEach(field => {
            field.classList.remove('is-invalid');
            const errorDiv = field.parentNode.querySelector('.invalid-feedback');
            if (errorDiv) {
                errorDiv.remove();
            }
        });
    }

    function showSuccessMessage(message) {
        showFlashMessage(message, 'success');
    }

    function showErrorMessage(message) {
        showFlashMessage(message, 'error');
    }

    function showFlashMessage(message, type) {
        const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert ${alertClass} alert-dismissible fade show`;
        alertDiv.setAttribute('role', 'alert');
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
        `;
        
        // Adicionar ao container de mensagens
        let messageContainer = document.querySelector('.flash-messages');
        if (!messageContainer) {
            messageContainer = document.createElement('div');
            messageContainer.className = 'flash-messages';
            document.body.appendChild(messageContainer);
        }
        
        messageContainer.appendChild(alertDiv);
        
        // Auto-remover após 5 segundos
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }

    // ===== SCROLL SUAVE =====
    function setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80; // Compensar navbar fixa
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Atualizar foco para acessibilidade
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                }
            });
        });
    }

    // ===== NAVBAR SCROLL =====
    function setupNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
            
            lastScrollY = currentScrollY;
        });
    }

    // ===== ACESSIBILIDADE =====
    function setupAccessibility() {
        // Skip link functionality
        const skipLink = document.querySelector('.visually-hidden-focusable');
        if (skipLink) {
            skipLink.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                    target.scrollIntoView();
                }
            });
        }

        // Keyboard navigation for dropdowns
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });

        // Escape key to close modals/dropdowns
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const openDropdowns = document.querySelectorAll('.dropdown-menu.show');
                openDropdowns.forEach(dropdown => {
                    const toggle = dropdown.previousElementSibling;
                    if (toggle) {
                        toggle.click();
                    }
                });
            }
        });

        // ARIA live regions for dynamic content
        if (!document.querySelector('[aria-live]')) {
            const liveRegion = document.createElement('div');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'visually-hidden';
            document.body.appendChild(liveRegion);
        }
    }

    // ===== ANIMAÇÕES =====
    function setupAnimations() {
        // Intersection Observer para animações de entrada
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos para animação
        const animateElements = document.querySelectorAll('.card, .gallery-item, .section-title');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }

    // ===== GALERIA =====
    function setupGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img) {
                    openImageModal(img.src, img.alt);
                }
            });
            
            // Adicionar suporte a teclado
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', 'Abrir imagem em tela cheia');
            
            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
    }

    function openImageModal(src, alt) {
        // Criar modal se não existir
        let modal = document.getElementById('imageModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'imageModal';
            modal.className = 'modal fade';
            modal.setAttribute('tabindex', '-1');
            modal.innerHTML = `
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Imagem</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
                        </div>
                        <div class="modal-body text-center">
                            <img src="" alt="" class="img-fluid" id="modalImage">
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        // Configurar imagem
        const modalImage = modal.querySelector('#modalImage');
        modalImage.src = src;
        modalImage.alt = alt;
        modal.querySelector('.modal-title').textContent = alt;

        // Mostrar modal
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    }

    // ===== UTILITÁRIOS =====
    
    // Debounce function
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

    // Throttle function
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
        };
    }

    // ===== MASCARAS DE INPUT =====
    function setupInputMasks() {
        const phoneInputs = document.querySelectorAll('input[type="tel"]');
        phoneInputs.forEach(input => {
            input.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 11) {
                    value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                } else if (value.length >= 7) {
                    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else if (value.length >= 3) {
                    value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
                }
                e.target.value = value;
            });
        });
    }

    // Inicializar máscaras
    setupInputMasks();

    // ===== PERFORMANCE =====
    
    // Lazy loading para imagens
    function setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    setupLazyLoading();

    // ===== ERROR HANDLING =====
    window.addEventListener('error', function(e) {
        console.error('Erro JavaScript:', e.error);
        // Aqui você pode enviar o erro para um serviço de monitoramento
    });

    // ===== SERVICE WORKER (OPCIONAL) =====
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js')
                .then(function(registration) {
                    console.log('ServiceWorker registrado com sucesso:', registration.scope);
                })
                .catch(function(error) {
                    console.log('Falha ao registrar ServiceWorker:', error);
                });
        });
    }
});


