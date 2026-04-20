// Password Visibility Toggle Feature
// Comprehensive implementation with accessibility, security, and user experience

class PasswordVisibilityToggle {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupPasswordStrength();
        this.setupPasswordValidation();
        this.setupPasswordMatch();
        this.setupAccessibility();
    }

    init() {
        console.log('Password Visibility Toggle initialized');
        this.toggles = document.querySelectorAll('.toggle-btn');
        this.sliders = document.querySelectorAll('.toggle-checkbox');
        this.passwordInputs = document.querySelectorAll('.password-input');
    }

    setupEventListeners() {
        // Icon and text toggle buttons
        this.toggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => this.handleToggleClick(e));
            toggle.addEventListener('keydown', (e) => this.handleToggleKeydown(e));
        });

        // Slider toggles
        this.sliders.forEach(slider => {
            slider.addEventListener('change', (e) => this.handleSliderChange(e));
        });

        // Password input events
        this.passwordInputs.forEach(input => {
            input.addEventListener('input', (e) => this.handlePasswordInput(e));
            input.addEventListener('focus', (e) => this.handlePasswordFocus(e));
            input.addEventListener('blur', (e) => this.handlePasswordBlur(e));
        });

        // Form submissions
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        });

        // Navigation smooth scroll
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }

    // Handle toggle button click
    handleToggleClick(e) {
        const button = e.currentTarget;
        const targetId = button.dataset.target;
        const input = document.getElementById(targetId);
        
        if (!input) return;

        this.togglePasswordVisibility(input, button);
        this.updateButtonState(button, input.type === 'text');
        
        // Announce to screen readers
        this.announceToScreenReader(button, input.type === 'text');
    }

    // Handle toggle button keyboard events
    handleToggleKeydown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        }
    }

    // Handle slider toggle change
    handleSliderChange(e) {
        const slider = e.currentTarget;
        const targetId = slider.dataset.target;
        const input = document.getElementById(targetId);
        
        if (!input) return;

        const isVisible = slider.checked;
        input.type = isVisible ? 'text' : 'password';
        
        // Find associated button for screen reader announcement
        const button = document.querySelector(`[data-target="${targetId}"]`);
        if (button) {
            this.announceToScreenReader(button, isVisible);
        }
    }

    // Toggle password visibility
    togglePasswordVisibility(input, button) {
        const isCurrentlyVisible = input.type === 'text';
        const newType = isCurrentlyVisible ? 'password' : 'text';
        
        input.type = newType;
        
        // Update button icon for icon-based toggles
        if (button && button.querySelector('i')) {
            const icon = button.querySelector('i');
            icon.className = isCurrentlyVisible ? 'fas fa-eye' : 'fas fa-eye-slash';
        }
        
        // Update button text for text-based toggles
        if (button && button.querySelector('.btn-text')) {
            const textElement = button.querySelector('.btn-text');
            textElement.textContent = isCurrentlyVisible ? 'Show' : 'Hide';
        }
    }

    // Update button state and aria-label
    updateButtonState(button, isVisible) {
        const ariaLabel = isVisible ? 
            'Hide password. Currently visible' : 
            'Show password. Currently hidden';
        
        button.setAttribute('aria-label', ariaLabel);
        button.setAttribute('aria-pressed', isVisible);
    }

    // Announce to screen readers
    announceToScreenReader(element, isVisible) {
        const announcement = isVisible ? 
            'Password is now visible' : 
            'Password is now hidden';
        
        // Create or update live region
        let liveRegion = document.getElementById('password-live-region');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'password-live-region';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }
        
        liveRegion.textContent = announcement;
    }

    // Setup password strength indicator
    setupPasswordStrength() {
        const strengthIndicators = document.querySelectorAll('.password-strength');
        
        strengthIndicators.forEach(indicator => {
            const targetId = indicator.dataset.target;
            const input = document.getElementById(targetId);
            
            if (!input) return;
            
            input.addEventListener('input', () => {
                this.updatePasswordStrength(input, indicator);
            });
        });
    }

    // Update password strength indicator
    updatePasswordStrength(input, indicator) {
        const password = input.value;
        const strengthFill = indicator.querySelector('.strength-fill');
        const strengthText = indicator.querySelector('.strength-text');
        
        if (!password) {
            strengthFill.className = 'strength-fill';
            strengthText.textContent = 'Enter password';
            return;
        }
        
        const strength = this.calculatePasswordStrength(password);
        
        // Update fill bar
        strengthFill.className = `strength-fill ${strength.level}`;
        
        // Update text
        strengthText.textContent = strength.text;
        strengthText.style.color = strength.color;
    }

    // Calculate password strength
    calculatePasswordStrength(password) {
        let score = 0;
        const checks = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /\d/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };
        
        // Score calculation
        if (checks.length) score += 1;
        if (checks.uppercase) score += 1;
        if (checks.lowercase) score += 1;
        if (checks.number) score += 1;
        if (checks.special) score += 1;
        
        // Bonus points for length
        if (password.length >= 12) score += 1;
        if (password.length >= 16) score += 1;
        
        // Determine strength level
        const strengthLevels = {
            0: { level: 'weak', text: 'Very weak', color: '#ef4444' },
            1: { level: 'weak', text: 'Weak', color: '#ef4444' },
            2: { level: 'fair', text: 'Fair', color: '#f59e0b' },
            3: { level: 'good', text: 'Good', color: '#3b82f6' },
            4: { level: 'good', text: 'Good', color: '#3b82f6' },
            5: { level: 'strong', text: 'Strong', color: '#10b981' },
            6: { level: 'strong', text: 'Very strong', color: '#10b981' },
            7: { level: 'strong', text: 'Excellent', color: '#10b981' }
        };
        
        return strengthLevels[score] || strengthLevels[0];
    }

    // Setup password requirements validation
    setupPasswordValidation() {
        const requirementsContainers = document.querySelectorAll('.password-requirements');
        
        requirementsContainers.forEach(container => {
            const targetId = container.dataset.target;
            const input = document.getElementById(targetId);
            
            if (!input) return;
            
            input.addEventListener('input', () => {
                this.updatePasswordRequirements(input, container);
            });
        });
    }

    // Update password requirements
    updatePasswordRequirements(input, container) {
        const password = input.value;
        const requirements = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /\d/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };
        
        // Update each requirement item
        Object.keys(requirements).forEach(req => {
            const item = container.querySelector(`.req-${req}`);
            if (item) {
                if (requirements[req]) {
                    item.classList.add('valid');
                } else {
                    item.classList.remove('valid');
                }
            }
        });
    }

    // Setup password match validation
    setupPasswordMatch() {
        const matchContainers = document.querySelectorAll('.password-match');
        
        matchContainers.forEach(container => {
            const targetIds = container.dataset.targets.split(',');
            const inputs = targetIds.map(id => document.getElementById(id.trim())).filter(Boolean);
            
            if (inputs.length !== 2) return;
            
            inputs.forEach(input => {
                input.addEventListener('input', () => {
                    this.updatePasswordMatch(inputs[0], inputs[1], container);
                });
            });
        });
    }

    // Update password match indicator
    updatePasswordMatch(input1, input2, container) {
        const matchText = container.querySelector('.match-text');
        const passwordsMatch = input1.value === input2.value && input1.value !== '';
        
        if (input1.value === '' || input2.value === '') {
            matchText.textContent = 'Enter passwords to compare';
            matchText.className = 'match-text';
        } else if (passwordsMatch) {
            matchText.textContent = 'Passwords match';
            matchText.className = 'match-text valid';
        } else {
            matchText.textContent = 'Passwords don\'t match';
            matchText.className = 'match-text';
        }
    }

    // Setup accessibility features
    setupAccessibility() {
        // Add ARIA attributes
        this.toggles.forEach(toggle => {
            toggle.setAttribute('role', 'button');
            toggle.setAttribute('tabindex', '0');
        });
        
        // Setup keyboard navigation
        this.setupKeyboardNavigation();
        
        // Setup focus indicators
        this.setupFocusIndicators();
    }

    // Setup keyboard navigation
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key to hide passwords
            if (e.key === 'Escape') {
                this.hideAllPasswords();
            }
            
            // Ctrl+Shift+P to toggle all passwords (for testing)
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                e.preventDefault();
                this.toggleAllPasswords();
            }
        });
    }

    // Setup focus indicators
    setupFocusIndicators() {
        const style = document.createElement('style');
        style.textContent = `
            .toggle-btn:focus,
            .toggle-checkbox:focus + .slider {
                outline: 2px solid var(--primary-color);
                outline-offset: 2px;
            }
            
            .toggle-btn:focus:not(:focus-visible) {
                outline: none;
            }
        `;
        document.head.appendChild(style);
    }

    // Handle password input events
    handlePasswordInput(e) {
        const input = e.currentTarget;
        
        // Auto-hide password after typing delay
        clearTimeout(input.hideTimeout);
        input.hideTimeout = setTimeout(() => {
            if (input.type === 'text') {
                const button = document.querySelector(`[data-target="${input.id}"]`);
                if (button) {
                    this.togglePasswordVisibility(input, button);
                    this.updateButtonState(button, false);
                }
            }
        }, 5000); // Hide after 5 seconds of inactivity
    }

    // Handle password focus
    handlePasswordFocus(e) {
        const input = e.currentTarget;
        
        // Add visual indicator
        input.parentElement.classList.add('focused');
        
        // Announce to screen readers if password is visible
        if (input.type === 'text') {
            const button = document.querySelector(`[data-target="${input.id}"]`);
            if (button) {
                this.announceToScreenReader(button, true);
            }
        }
    }

    // Handle password blur
    handlePasswordBlur(e) {
        const input = e.currentTarget;
        
        // Remove visual indicator
        input.parentElement.classList.remove('focused');
    }

    // Handle form submission
    handleFormSubmit(e) {
        const form = e.currentTarget;
        const passwordInputs = form.querySelectorAll('.password-input');
        
        // Hide all passwords before submission for security
        passwordInputs.forEach(input => {
            if (input.type === 'text') {
                input.type = 'password';
                const button = document.querySelector(`[data-target="${input.id}"]`);
                if (button) {
                    this.updateButtonState(button, false);
                }
            }
        });
        
        // Clear hide timeouts
        passwordInputs.forEach(input => {
            clearTimeout(input.hideTimeout);
        });
    }

    // Handle navigation clicks
    handleNavClick(e) {
        const href = e.currentTarget.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    }

    // Utility methods
    hideAllPasswords() {
        this.passwordInputs.forEach(input => {
            if (input.type === 'text') {
                const button = document.querySelector(`[data-target="${input.id}"]`);
                if (button) {
                    this.togglePasswordVisibility(input, button);
                    this.updateButtonState(button, false);
                }
            }
        });
    }

    toggleAllPasswords() {
        const anyVisible = Array.from(this.passwordInputs).some(input => input.type === 'text');
        
        this.passwordInputs.forEach(input => {
            const button = document.querySelector(`[data-target="${input.id}"]`);
            if (button) {
                const shouldBeVisible = !anyVisible;
                if (shouldBeVisible && input.type === 'password') {
                    this.togglePasswordVisibility(input, button);
                    this.updateButtonState(button, true);
                } else if (!shouldBeVisible && input.type === 'text') {
                    this.togglePasswordVisibility(input, button);
                    this.updateButtonState(button, false);
                }
            }
        });
    }

    // Public API methods
    showPassword(inputId) {
        const input = document.getElementById(inputId);
        const button = document.querySelector(`[data-target="${inputId}"]`);
        
        if (input && button && input.type === 'password') {
            this.togglePasswordVisibility(input, button);
            this.updateButtonState(button, true);
        }
    }

    hidePassword(inputId) {
        const input = document.getElementById(inputId);
        const button = document.querySelector(`[data-target="${inputId}"]`);
        
        if (input && button && input.type === 'text') {
            this.togglePasswordVisibility(input, button);
            this.updateButtonState(button, false);
        }
    }

    getPasswordStrength(inputId) {
        const input = document.getElementById(inputId);
        return input ? this.calculatePasswordStrength(input.value) : null;
    }

    isPasswordValid(inputId) {
        const input = document.getElementById(inputId);
        const container = document.querySelector(`[data-target="${inputId}"]`).closest('.password-field');
        const requirements = container.querySelector('.password-requirements');
        
        if (!requirements) return true; // No requirements to validate
        
        const validRequirements = requirements.querySelectorAll('li.valid');
        const totalRequirements = requirements.querySelectorAll('li');
        
        return validRequirements.length === totalRequirements.length;
    }
}

// Initialize the password visibility toggle
document.addEventListener('DOMContentLoaded', () => {
    window.passwordToggle = new PasswordVisibilityToggle();
    
    // Add global keyboard shortcuts info
    console.log('Password Visibility Toggle loaded');
    console.log('Keyboard shortcuts:');
    console.log('  Escape - Hide all visible passwords');
    console.log('  Ctrl+Shift+P - Toggle all passwords');
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PasswordVisibilityToggle;
}
