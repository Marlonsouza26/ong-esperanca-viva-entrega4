/**
 * Módulo de Acessibilidade - ONG Esperança Viva
 * Implementa funcionalidades de acessibilidade WCAG 2.1 Nível AA
 * @version 1.0.0
 * @author Marlon Souza
 */

(function() {
    'use strict';

    // ==========================================
    // CONFIGURAÇÕES
    // ==========================================
    const CONFIG = {
        storageKeys: {
            theme: 'ong-theme',
            highContrast: 'ong-high-contrast',
            fontSize: 'ong-font-size',
            reducedMotion: 'ong-reduced-motion'
        },
        themes: {
            light: 'light',
            dark: 'dark'
        },
        fontSizes: {
            normal: 100,
            large: 125,
            extraLarge: 150
        }
    };

    // ==========================================
    // GERENCIADOR DE TEMA (MODO ESCURO)
    // ==========================================
    const ThemeManager = {
        init() {
            this.toggle = document.getElementById('theme-toggle');
            this.bindEvents();
            this.loadSavedTheme();
        },

        bindEvents() {
            if (this.toggle) {
                this.toggle.addEventListener('click', () => this.toggleTheme());
                this.toggle.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggleTheme();
                    }
                });
            }

            // Detecta mudança de preferência do sistema
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(CONFIG.storageKeys.theme)) {
                    this.setTheme(e.matches ? CONFIG.themes.dark : CONFIG.themes.light);
                }
            });
        },

        loadSavedTheme() {
            const savedTheme = localStorage.getItem(CONFIG.storageKeys.theme);
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const theme = savedTheme || (prefersDark ? CONFIG.themes.dark : CONFIG.themes.light);
            this.setTheme(theme);
        },

        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(CONFIG.storageKeys.theme, theme);
            
            if (this.toggle) {
                const isDark = theme === CONFIG.themes.dark;
                this.toggle.setAttribute('aria-pressed', isDark);
                this.toggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
                this.toggle.innerHTML = isDark ? '☀️' : '🌙';
            }

            // Anuncia mudança para leitores de tela
            this.announceChange(`Tema ${theme === CONFIG.themes.dark ? 'escuro' : 'claro'} ativado`);
        },

        toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === CONFIG.themes.dark ? CONFIG.themes.light : CONFIG.themes.dark;
            this.setTheme(newTheme);
        },

        announceChange(message) {
            const announcement = document.createElement('div');
            announcement.setAttribute('role', 'status');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            announcement.className = 'sr-only';
            announcement.textContent = message;
            document.body.appendChild(announcement);
            setTimeout(() => announcement.remove(), 1000);
        }
    };

    // ==========================================
    // GERENCIADOR DE ALTO CONTRASTE
    // ==========================================
    const HighContrastManager = {
        init() {
            this.toggle = document.getElementById('high-contrast-toggle');
            this.bindEvents();
            this.loadSavedState();
        },

        bindEvents() {
            if (this.toggle) {
                this.toggle.addEventListener('click', () => this.toggleHighContrast());
                this.toggle.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.toggleHighContrast();
                    }
                });
            }
        },

        loadSavedState() {
            const isHighContrast = localStorage.getItem(CONFIG.storageKeys.highContrast) === 'true';
            this.setHighContrast(isHighContrast);
        },

        setHighContrast(enabled) {
            document.documentElement.classList.toggle('high-contrast', enabled);
            localStorage.setItem(CONFIG.storageKeys.highContrast, enabled);
            
            if (this.toggle) {
                this.toggle.setAttribute('aria-pressed', enabled);
                this.toggle.setAttribute('aria-label', enabled ? 'Desativar alto contraste' : 'Ativar alto contraste');
            }

            // Anuncia mudança
            ThemeManager.announceChange(`Alto contraste ${enabled ? 'ativado' : 'desativado'}`);
        },

        toggleHighContrast() {
            const isHighContrast = document.documentElement.classList.contains('high-contrast');
            this.setHighContrast(!isHighContrast);
        }
    };

    // ==========================================
    // GERENCIADOR DE TAMANHO DE FONTE
    // ==========================================
    const FontSizeManager = {
        currentSize: CONFIG.fontSizes.normal,

        init() {
            this.increaseBtn = document.getElementById('font-increase');
            this.decreaseBtn = document.getElementById('font-decrease');
            this.resetBtn = document.getElementById('font-reset');
            this.bindEvents();
            this.loadSavedSize();
        },

        bindEvents() {
            if (this.increaseBtn) {
                this.increaseBtn.addEventListener('click', () => this.increaseFontSize());
            }
            if (this.decreaseBtn) {
                this.decreaseBtn.addEventListener('click', () => this.decreaseFontSize());
            }
            if (this.resetBtn) {
                this.resetBtn.addEventListener('click', () => this.resetFontSize());
            }
        },

        loadSavedSize() {
            const savedSize = localStorage.getItem(CONFIG.storageKeys.fontSize);
            if (savedSize) {
                this.setFontSize(parseInt(savedSize));
            }
        },

        setFontSize(size) {
            this.currentSize = Math.max(CONFIG.fontSizes.normal, Math.min(size, CONFIG.fontSizes.extraLarge));
            document.documentElement.style.fontSize = `${this.currentSize}%`;
            localStorage.setItem(CONFIG.storageKeys.fontSize, this.currentSize);
            this.updateButtons();
            ThemeManager.announceChange(`Tamanho da fonte: ${this.currentSize}%`);
        },

        increaseFontSize() {
            this.setFontSize(this.currentSize + 10);
        },

        decreaseFontSize() {
            this.setFontSize(this.currentSize - 10);
        },

        resetFontSize() {
            this.setFontSize(CONFIG.fontSizes.normal);
        },

        updateButtons() {
            if (this.increaseBtn) {
                this.increaseBtn.disabled = this.currentSize >= CONFIG.fontSizes.extraLarge;
            }
            if (this.decreaseBtn) {
                this.decreaseBtn.disabled = this.currentSize <= CONFIG.fontSizes.normal;
            }
        }
    };

    // ==========================================
    // GERENCIADOR DE NAVEGAÇÃO POR TECLADO
    // ==========================================
    const KeyboardNavigationManager = {
        init() {
            this.setupSkipLinks();
            this.setupFocusManagement();
            this.setupKeyboardShortcuts();
            this.setupFocusIndicators();
        },

        setupSkipLinks() {
            const skipLink = document.querySelector('.skip-link');
            if (skipLink) {
                skipLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = skipLink.getAttribute('href').slice(1);
                    const target = document.getElementById(targetId);
                    if (target) {
                        target.setAttribute('tabindex', '-1');
                        target.focus();
                        target.removeAttribute('tabindex');
                    }
                });
            }
        },

        setupFocusManagement() {
            // Garante que elementos interativos sejam focáveis
            const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, [role="button"]');
            interactiveElements.forEach(el => {
                if (!el.hasAttribute('tabindex')) {
                    el.setAttribute('tabindex', '0');
                }
            });

            // Gerencia foco em modais
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    const openModal = document.querySelector('.modal.active, [role="dialog"][aria-hidden="false"]');
                    if (openModal) {
                        this.closeModal(openModal);
                    }
                }
            });
        },

        setupKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                // Alt + 1: Ir para conteúdo principal
                if (e.altKey && e.key === '1') {
                    e.preventDefault();
                    const main = document.querySelector('main, #conteudo-principal, [role="main"]');
                    if (main) {
                        main.setAttribute('tabindex', '-1');
                        main.focus();
                    }
                }

                // Alt + 2: Ir para navegação
                if (e.altKey && e.key === '2') {
                    e.preventDefault();
                    const nav = document.querySelector('nav, [role="navigation"]');
                    if (nav) {
                        const firstLink = nav.querySelector('a');
                        if (firstLink) firstLink.focus();
                    }
                }

                // Alt + 3: Ir para rodapé
                if (e.altKey && e.key === '3') {
                    e.preventDefault();
                    const footer = document.querySelector('footer, [role="contentinfo"]');
                    if (footer) {
                        footer.setAttribute('tabindex', '-1');
                        footer.focus();
                    }
                }

                // Alt + 0: Abrir painel de acessibilidade
                if (e.altKey && e.key === '0') {
                    e.preventDefault();
                    const accessibilityPanel = document.getElementById('accessibility-panel');
                    if (accessibilityPanel) {
                        accessibilityPanel.classList.toggle('active');
                        const firstButton = accessibilityPanel.querySelector('button');
                        if (firstButton) firstButton.focus();
                    }
                }
            });
        },

        setupFocusIndicators() {
            // Adiciona classe para indicar uso de teclado
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    document.body.classList.add('keyboard-navigation');
                }
            });

            document.addEventListener('mousedown', () => {
                document.body.classList.remove('keyboard-navigation');
            });
        },

        closeModal(modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            const trigger = document.querySelector(`[aria-controls="${modal.id}"]`);
            if (trigger) trigger.focus();
        },

        trapFocus(element) {
            const focusableElements = element.querySelectorAll(
                'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            const firstFocusable = focusableElements[0];
            const lastFocusable = focusableElements[focusableElements.length - 1];

            element.addEventListener('keydown', (e) => {
                if (e.key !== 'Tab') return;

                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        lastFocusable.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        firstFocusable.focus();
                        e.preventDefault();
                    }
                }
            });
        }
    };

    // ==========================================
    // GERENCIADOR DE MOVIMENTO REDUZIDO
    // ==========================================
    const ReducedMotionManager = {
        init() {
            this.checkSystemPreference();
            this.setupToggle();
        },

        checkSystemPreference() {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const savedPreference = localStorage.getItem(CONFIG.storageKeys.reducedMotion);
            
            if (savedPreference !== null) {
                this.setReducedMotion(savedPreference === 'true');
            } else if (prefersReducedMotion) {
                this.setReducedMotion(true);
            }
        },

        setupToggle() {
            const toggle = document.getElementById('reduced-motion-toggle');
            if (toggle) {
                toggle.addEventListener('click', () => {
                    const isReduced = document.documentElement.classList.contains('reduced-motion');
                    this.setReducedMotion(!isReduced);
                });
            }
        },

        setReducedMotion(enabled) {
            document.documentElement.classList.toggle('reduced-motion', enabled);
            localStorage.setItem(CONFIG.storageKeys.reducedMotion, enabled);
            ThemeManager.announceChange(`Animações ${enabled ? 'reduzidas' : 'ativadas'}`);
        }
    };

    // ==========================================
    // GERENCIADOR DE FORMULÁRIOS ACESSÍVEIS
    // ==========================================
    const AccessibleFormsManager = {
        init() {
            this.setupErrorAnnouncements();
            this.setupLiveValidation();
            this.setupFieldDescriptions();
        },

        setupErrorAnnouncements() {
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('submit', (e) => {
                    const invalidFields = form.querySelectorAll(':invalid');
                    if (invalidFields.length > 0) {
                        e.preventDefault();
                        this.announceErrors(invalidFields);
                        invalidFields[0].focus();
                    }
                });
            });
        },

        announceErrors(invalidFields) {
            const errorMessages = Array.from(invalidFields).map(field => {
                const label = document.querySelector(`label[for="${field.id}"]`);
                const fieldName = label ? label.textContent : field.name;
                return `${fieldName}: ${field.validationMessage}`;
            });

            const announcement = document.createElement('div');
            announcement.setAttribute('role', 'alert');
            announcement.setAttribute('aria-live', 'assertive');
            announcement.className = 'sr-only';
            announcement.textContent = `Formulário contém ${invalidFields.length} erro(s): ${errorMessages.join('. ')}`;
            document.body.appendChild(announcement);
            setTimeout(() => announcement.remove(), 5000);
        },

        setupLiveValidation() {
            const inputs = document.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        this.validateField(input);
                    }
                });
            });
        },

        validateField(field) {
            const errorContainer = document.getElementById(`${field.id}-error`);
            
            if (field.validity.valid) {
                field.classList.remove('error');
                field.setAttribute('aria-invalid', 'false');
                if (errorContainer) {
                    errorContainer.textContent = '';
                    errorContainer.hidden = true;
                }
            } else {
                field.classList.add('error');
                field.setAttribute('aria-invalid', 'true');
                if (errorContainer) {
                    errorContainer.textContent = field.validationMessage;
                    errorContainer.hidden = false;
                }
            }
        },

        setupFieldDescriptions() {
            const fieldsWithDescription = document.querySelectorAll('[data-description]');
            fieldsWithDescription.forEach(field => {
                const descriptionId = `${field.id}-description`;
                const existingDescription = document.getElementById(descriptionId);
                
                if (!existingDescription) {
                    const description = document.createElement('span');
                    description.id = descriptionId;
                    description.className = 'field-description';
                    description.textContent = field.dataset.description;
                    field.parentNode.insertBefore(description, field.nextSibling);
                }
                
                field.setAttribute('aria-describedby', descriptionId);
            });
        }
    };

    // ==========================================
    // PAINEL DE ACESSIBILIDADE
    // ==========================================
    const AccessibilityPanel = {
        init() {
            this.createPanel();
            this.createToggleButton();
        },

        createPanel() {
            const panel = document.createElement('div');
            panel.id = 'accessibility-panel';
            panel.className = 'accessibility-panel';
            panel.setAttribute('role', 'dialog');
            panel.setAttribute('aria-label', 'Opções de Acessibilidade');
            panel.setAttribute('aria-hidden', 'true');
            
            panel.innerHTML = `
                <div class="accessibility-panel__header">
                    <h2 id="accessibility-panel-title">♿ Acessibilidade</h2>
                    <button class="accessibility-panel__close" aria-label="Fechar painel de acessibilidade">✕</button>
                </div>
                <div class="accessibility-panel__content">
                    <div class="accessibility-option">
                        <span>Modo Escuro</span>
                        <button id="theme-toggle" role="switch" aria-pressed="false" aria-label="Ativar modo escuro">🌙</button>
                    </div>
                    <div class="accessibility-option">
                        <span>Alto Contraste</span>
                        <button id="high-contrast-toggle" role="switch" aria-pressed="false" aria-label="Ativar alto contraste">🔲</button>
                    </div>
                    <div class="accessibility-option">
                        <span>Tamanho da Fonte</span>
                        <div class="font-controls">
                            <button id="font-decrease" aria-label="Diminuir fonte">A-</button>
                            <button id="font-reset" aria-label="Resetar fonte">A</button>
                            <button id="font-increase" aria-label="Aumentar fonte">A+</button>
                        </div>
                    </div>
                    <div class="accessibility-option">
                        <span>Reduzir Animações</span>
                        <button id="reduced-motion-toggle" role="switch" aria-pressed="false" aria-label="Reduzir animações">⏸️</button>
                    </div>
                </div>
                <div class="accessibility-panel__shortcuts">
                    <h3>Atalhos de Teclado</h3>
                    <ul>
                        <li><kbd>Alt</kbd> + <kbd>1</kbd> - Conteúdo principal</li>
                        <li><kbd>Alt</kbd> + <kbd>2</kbd> - Navegação</li>
                        <li><kbd>Alt</kbd> + <kbd>3</kbd> - Rodapé</li>
                        <li><kbd>Alt</kbd> + <kbd>0</kbd> - Este painel</li>
                        <li><kbd>Tab</kbd> - Próximo elemento</li>
                        <li><kbd>Esc</kbd> - Fechar painel</li>
                    </ul>
                </div>
            `;

            document.body.appendChild(panel);

            // Event listeners do painel
            const closeBtn = panel.querySelector('.accessibility-panel__close');
            closeBtn.addEventListener('click', () => this.togglePanel());

            panel.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.togglePanel();
                }
            });
        },

        createToggleButton() {
            const button = document.createElement('button');
            button.id = 'accessibility-toggle';
            button.className = 'accessibility-toggle';
            button.setAttribute('aria-label', 'Abrir opções de acessibilidade');
            button.setAttribute('aria-expanded', 'false');
            button.setAttribute('aria-controls', 'accessibility-panel');
            button.innerHTML = '♿';
            
            button.addEventListener('click', () => this.togglePanel());
            
            document.body.appendChild(button);
        },

        togglePanel() {
            const panel = document.getElementById('accessibility-panel');
            const button = document.getElementById('accessibility-toggle');
            const isOpen = panel.classList.contains('active');

            panel.classList.toggle('active');
            panel.setAttribute('aria-hidden', isOpen);
            button.setAttribute('aria-expanded', !isOpen);

            if (!isOpen) {
                const firstButton = panel.querySelector('button');
                if (firstButton) firstButton.focus();
                KeyboardNavigationManager.trapFocus(panel);
            } else {
                button.focus();
            }
        }
    };

    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================
    function init() {
        // Verifica se o DOM está pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initModules);
        } else {
            initModules();
        }
    }

    function initModules() {
        // Cria o painel de acessibilidade primeiro
        AccessibilityPanel.init();
        
        // Inicializa todos os módulos
        ThemeManager.init();
        HighContrastManager.init();
        FontSizeManager.init();
        KeyboardNavigationManager.init();
        ReducedMotionManager.init();
        AccessibleFormsManager.init();

        console.log('♿ Módulo de Acessibilidade carregado com sucesso!');
    }

    // Expõe API pública
    window.AccessibilityModule = {
        ThemeManager,
        HighContrastManager,
        FontSizeManager,
        KeyboardNavigationManager,
        ReducedMotionManager,
        AccessibleFormsManager
    };

    // Inicializa
    init();

})();
