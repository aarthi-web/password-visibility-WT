# Password Visibility Toggle Feature

A comprehensive, accessible, and secure password visibility toggle implementation for modern web applications. This project demonstrates best practices for password field UX with multiple toggle styles, accessibility features, and security considerations.

## Features

### Core Functionality
- **Multiple Toggle Styles**: Icon, text, and slider toggle options
- **Accessibility First**: ARIA labels, keyboard navigation, screen reader support
- **Security Focused**: Auto-hide functionality and secure handling
- **Mobile Responsive**: Touch-friendly interface for all devices
- **Customizable**: Easy to style and integrate

### Advanced Features
- **Password Strength Indicator**: Real-time strength assessment
- **Password Requirements Validation**: Visual feedback for password rules
- **Password Match Validation**: Confirm password field comparison
- **High Contrast Mode**: Accessibility support for visually impaired users
- **Large Text Mode**: Enhanced readability for accessibility

## Quick Start

### Installation
1. Download the project files
2. Include the CSS and JavaScript in your HTML
3. Add the required HTML structure

### Basic Usage
```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div class="password-field">
        <label for="password">Password</label>
        <div class="input-group">
            <input type="password" id="password" class="password-input" placeholder="Enter your password">
            <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
                <i class="fas fa-eye"></i>
            </button>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

## Implementation Options

### 1. Icon Toggle (Default)
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
</div>
```

### 2. Text Toggle
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn text-btn" data-target="password" aria-label="Toggle password visibility">
            <span class="btn-text">Show</span>
        </button>
    </div>
</div>
```

### 3. Slider Toggle
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <label class="slider-toggle" for="toggle">
            <input type="checkbox" id="toggle" class="toggle-checkbox" data-target="password">
            <span class="slider"></span>
        </label>
    </div>
</div>
```

## Advanced Features

### Password Strength Indicator
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
    <div class="password-strength" data-target="password">
        <div class="strength-bar">
            <div class="strength-fill"></div>
        </div>
        <span class="strength-text">Enter password</span>
    </div>
</div>
```

### Password Requirements Validation
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
    <div class="password-requirements" data-target="password">
        <ul>
            <li class="req-length">At least 8 characters</li>
            <li class="req-uppercase">One uppercase letter</li>
            <li class="req-lowercase">One lowercase letter</li>
            <li class="req-number">One number</li>
            <li class="req-special">One special character</li>
        </ul>
    </div>
</div>
```

### Password Match Validation
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
</div>
<div class="password-field">
    <label for="confirm">Confirm Password</label>
    <div class="input-group">
        <input type="password" id="confirm" class="password-input" placeholder="Confirm your password">
        <button type="button" class="toggle-btn" data-target="confirm" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
    <div class="password-match" data-targets="password,confirm">
        <span class="match-text">Passwords don't match</span>
    </div>
</div>
```

## Accessibility Features

### High Contrast Mode
```html
<div class="password-field high-contrast">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
</div>
```

### Large Text Mode
```html
<div class="password-field large-text">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" placeholder="Enter your password">
        <button type="button" class="toggle-btn" data-target="password" aria-label="Toggle password visibility">
            <i class="fas fa-eye"></i>
        </button>
    </div>
</div>
```

### Screen Reader Optimized
```html
<div class="password-field">
    <label for="password">Password</label>
    <div class="input-group">
        <input type="password" id="password" class="password-input" 
               placeholder="Enter your password"
               aria-describedby="password-help">
        <button type="button" class="toggle-btn" data-target="password" 
                aria-label="Toggle password visibility. Currently hidden">
            <i class="fas fa-eye"></i>
        </button>
    </div>
    <div id="password-help" class="sr-only">
        Use the toggle button to show or hide your password for verification
    </div>
</div>
```

## JavaScript API

### Public Methods
```javascript
// Show password
window.passwordToggle.showPassword('password-input-id');

// Hide password
window.passwordToggle.hidePassword('password-input-id');

// Get password strength
const strength = window.passwordToggle.getPasswordStrength('password-input-id');

// Check if password meets requirements
const isValid = window.passwordToggle.isPasswordValid('password-input-id');
```

### Events
```javascript
// Listen to password input events
document.getElementById('password').addEventListener('input', function(e) {
    console.log('Password changed:', e.target.value);
});

// Listen to toggle button clicks
document.querySelector('.toggle-btn').addEventListener('click', function(e) {
    console.log('Toggle clicked');
});
```

## CSS Customization

### Variables
Customize the appearance using CSS variables:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --error-color: #ef4444;
    --text-light: #64748b;
    --text-dark: #1e293b;
    --bg-light: #f8fafc;
    --bg-white: #ffffff;
    --border-color: #e2e8f0;
}
```

### Custom Toggle Styles
```css
.custom-toggle {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    border-radius: 50%;
    width: 40px;
    height: 40px;
}

.custom-toggle:hover {
    transform: scale(1.1);
}
```

## Security Considerations

### Auto-Hide Feature
Passwords automatically hide after 5 seconds of inactivity to prevent accidental exposure.

### Form Submission Security
All visible passwords are automatically hidden when forms are submitted.

### Keyboard Shortcuts
- `Escape`: Hide all visible passwords
- `Ctrl+Shift+P`: Toggle all passwords (for testing)

## Browser Support

- **Modern Browsers**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **Mobile Browsers**: iOS Safari 12+, Chrome Mobile 60+
- **Screen Readers**: JAWS, NVDA, VoiceOver, TalkBack

## Performance

- **Lightweight**: Minimal JavaScript footprint (~15KB minified)
- **No Dependencies**: Pure JavaScript implementation
- **Efficient**: Event delegation and optimized DOM queries
- **Responsive**: Mobile-optimized touch interactions

## Testing

### Manual Testing Checklist
- [ ] Toggle shows/hides password correctly
- [ ] Icon changes between eye/eye-slash
- [ ] Text toggle updates between Show/Hide
- [ ] Slider toggles password visibility
- [ ] Password strength indicator updates
- [ ] Requirements validation works
- [ ] Password match validation works
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Screen reader announcements work
- [ ] Auto-hide functionality works
- [ ] Form submission hides passwords

### Automated Testing
```javascript
// Example test cases
describe('Password Visibility Toggle', () => {
    test('should toggle password visibility', () => {
        const input = document.getElementById('password');
        const button = document.querySelector('.toggle-btn');
        
        expect(input.type).toBe('password');
        button.click();
        expect(input.type).toBe('text');
        button.click();
        expect(input.type).toBe('password');
    });
    
    test('should calculate password strength', () => {
        const input = document.getElementById('password');
        input.value = 'StrongPassword123!';
        const strength = window.passwordToggle.getPasswordStrength('password');
        expect(strength.level).toBe('strong');
    });
});
```

## Integration Examples

### React Integration
```jsx
import React, { useEffect } from 'react';

const PasswordField = ({ id, label, placeholder }) => {
    useEffect(() => {
        // Initialize password toggle
        if (window.passwordToggle) {
            window.passwordToggle.init();
        }
    }, []);
    
    return (
        <div className="password-field">
            <label htmlFor={id}>{label}</label>
            <div className="input-group">
                <input 
                    type="password" 
                    id={id} 
                    className="password-input" 
                    placeholder={placeholder}
                />
                <button 
                    type="button" 
                    className="toggle-btn" 
                    data-target={id} 
                    aria-label="Toggle password visibility"
                >
                    <i className="fas fa-eye"></i>
                </button>
            </div>
        </div>
    );
};
```

### Vue.js Integration
```vue
<template>
    <div class="password-field">
        <label :for="id">{{ label }}</label>
        <div class="input-group">
            <input 
                type="password" 
                :id="id" 
                class="password-input" 
                :placeholder="placeholder"
                ref="passwordInput"
            />
            <button 
                type="button" 
                class="toggle-btn" 
                :data-target="id" 
                aria-label="Toggle password visibility"
            >
                <i className="fas fa-eye"></i>
            </button>
        </div>
    </div>
</template>

<script>
export default {
    mounted() {
        if (window.passwordToggle) {
            window.passwordToggle.init();
        }
    }
};
</script>
```

## Best Practices

### UX Guidelines
1. **Clear Visual Feedback**: Use intuitive icons and text
2. **Consistent Behavior**: All toggles should work the same way
3. **Security First**: Auto-hide passwords after reasonable time
4. **Accessibility**: Ensure keyboard and screen reader support

### Security Guidelines
1. **Default Hidden**: Passwords should be hidden by default
2. **Auto-Hide**: Implement auto-hide functionality
3. **Form Security**: Hide passwords on form submission
4. **No Persistence**: Don't store visibility state in cookies/localStorage

### Accessibility Guidelines
1. **ARIA Labels**: Provide descriptive labels for screen readers
2. **Keyboard Navigation**: Support Tab, Enter, and Space keys
3. **Focus Management**: Clear focus indicators
4. **Screen Reader Announcements**: Announce visibility changes

## Troubleshooting

### Common Issues

**Toggle button not working**
- Check that `data-target` attribute matches input ID
- Ensure JavaScript is loaded after HTML
- Verify CSS classes are correct

**Password strength not updating**
- Ensure `data-target` attribute on strength indicator
- Check that input event listener is working
- Verify CSS classes for strength levels

**Accessibility issues**
- Check ARIA labels are descriptive
- Verify keyboard navigation works
- Test with screen reader software

**Mobile issues**
- Ensure touch targets are at least 44px
- Check responsive CSS breakpoints
- Test on actual mobile devices

### Debug Mode
Enable debug logging:
```javascript
window.passwordToggle.debug = true;
```

## Contributing

### Development Setup
1. Clone the repository
2. Open `index.html` in your browser
3. Make changes to CSS/JS files
4. Test in multiple browsers

### Code Style
- Use semantic HTML5 elements
- Follow BEM CSS naming convention
- Write ES6+ compatible JavaScript
- Add appropriate comments

## License

MIT License - feel free to use in personal and commercial projects.

---

**Built with accessibility, security, and user experience in mind.**
