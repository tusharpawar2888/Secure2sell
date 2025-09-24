// Authentication JavaScript

// Password toggle functionality
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.getElementById(inputId + '-toggle-icon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) {
        strength += 1;
    } else {
        feedback.push('At least 8 characters');
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('One lowercase letter');
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('One uppercase letter');
    }

    // Number check
    if (/\d/.test(password)) {
        strength += 1;
    } else {
        feedback.push('One number');
    }

    // Special character check
    if (/[^A-Za-z0-9]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('One special character');
    }

    return { strength, feedback };
}

// Update password strength indicator
function updatePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!passwordInput || !strengthFill || !strengthText) return;
    
    const password = passwordInput.value;
    const { strength, feedback } = checkPasswordStrength(password);
    
    // Remove previous strength classes
    strengthFill.className = 'strength-fill';
    
    if (password === '') {
        strengthText.textContent = 'Password strength';
        return;
    }
    
    // Update strength indicator
    switch (strength) {
        case 0:
        case 1:
            strengthFill.classList.add('weak');
            strengthText.textContent = 'Weak';
            break;
        case 2:
            strengthFill.classList.add('fair');
            strengthText.textContent = 'Fair';
            break;
        case 3:
        case 4:
            strengthFill.classList.add('good');
            strengthText.textContent = 'Good';
            break;
        case 5:
            strengthFill.classList.add('strong');
            strengthText.textContent = 'Strong';
            break;
    }
}

// Form validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function validateName(name) {
    return name.trim().length >= 2;
}

function validatePasswordMatch(password, confirmPassword) {
    return password === confirmPassword;
}

// Show error message
function showError(message) {
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    const form = document.querySelector('.auth-form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

// Show success message
function showSuccess(message) {
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    const form = document.querySelector('.auth-form');
    form.insertBefore(successDiv, form.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 5000);
}

// Add field error
function addFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    
    // Remove existing error message
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorSpan = document.createElement('span');
    errorSpan.className = 'field-error';
    errorSpan.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    formGroup.appendChild(errorSpan);
}

// Clear field error
function clearFieldError(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (!field) return;
    
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error');
    
    const errorSpan = formGroup.querySelector('.field-error');
    if (errorSpan) {
        errorSpan.remove();
    }
}

// Clear all errors
function clearAllErrors() {
    document.querySelectorAll('.form-group.error').forEach(group => {
        group.classList.remove('error');
    });
    document.querySelectorAll('.field-error').forEach(error => {
        error.remove();
    });
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });
}

// Login form handler
function handleLogin(event) {
    event.preventDefault();
    clearAllErrors();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    let isValid = true;
    
    // Validate email
    if (!data.email) {
        addFieldError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(data.email)) {
        addFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate password
    if (!data.password) {
        addFieldError('password', 'Password is required');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Simulate login
    const submitBtn = event.target.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Simulate successful login
        showSuccess('Login successful! Redirecting to dashboard...');
        
        setTimeout(() => {
            // In a real app, redirect to dashboard
            alert('Login successful! In a real application, you would be redirected to your dashboard.');
            window.location.href = 'index.html#dashboard';
        }, 2000);
    }, 2000);
}

// Signup form handler
function handleSignup(event) {
    event.preventDefault();
    clearAllErrors();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    let isValid = true;
    
    // Validate first name
    if (!data.firstName) {
        addFieldError('firstName', 'First name is required');
        isValid = false;
    } else if (!validateName(data.firstName)) {
        addFieldError('firstName', 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate last name
    if (!data.lastName) {
        addFieldError('lastName', 'Last name is required');
        isValid = false;
    } else if (!validateName(data.lastName)) {
        addFieldError('lastName', 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!data.email) {
        addFieldError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(data.email)) {
        addFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate password
    if (!data.password) {
        addFieldError('password', 'Password is required');
        isValid = false;
    } else if (!validatePassword(data.password)) {
        addFieldError('password', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    // Validate confirm password
    if (!data.confirmPassword) {
        addFieldError('confirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (!validatePasswordMatch(data.password, data.confirmPassword)) {
        addFieldError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }
    
    // Validate account type
    if (!data.accountType) {
        addFieldError('accountType', 'Please select an account type');
        isValid = false;
    }
    
    // Validate terms agreement
    if (!data.agreeTerms) {
        showError('You must agree to the Terms of Service and Privacy Policy to continue.');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check password strength
    const { strength } = checkPasswordStrength(data.password);
    if (strength < 3) {
        showError('Please choose a stronger password for better security.');
        return;
    }
    
    // Simulate signup
    const submitBtn = event.target.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Simulate successful signup
        showSuccess('Account created successfully! Please check your email for verification.');
        
        setTimeout(() => {
            // In a real app, redirect to login or dashboard
            alert('Account created successfully! In a real application, you would receive a verification email.');
            window.location.href = 'login.html';
        }, 3000);
    }, 2500);
}

// Social authentication handlers
function socialLogin(provider) {
    alert(`In a real application, this would authenticate with ${provider.charAt(0).toUpperCase() + provider.slice(1)}.`);
    // In a real app, integrate with OAuth providers
}

function socialSignup(provider) {
    alert(`In a real application, this would sign up with ${provider.charAt(0).toUpperCase() + provider.slice(1)}.`);
    // In a real app, integrate with OAuth providers
}

// Initialize authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    // Password strength indicator
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', updatePasswordStrength);
    }
    
    // Clear errors on input
    document.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', function() {
            clearFieldError(this.name);
        });
        
        input.addEventListener('focus', function() {
            clearFieldError(this.name);
        });
    });
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Real-time password confirmation validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput && passwordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            if (this.value && passwordInput.value && this.value !== passwordInput.value) {
                addFieldError('confirmPassword', 'Passwords do not match');
            } else {
                clearFieldError('confirmPassword');
            }
        });
    }
    
    // Email format validation on blur
    document.querySelectorAll('input[type="email"]').forEach(emailInput => {
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                addFieldError(this.name, 'Please enter a valid email address');
            }
        });
    });
});

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    // Enter key on social buttons
    if (e.key === 'Enter' && e.target.classList.contains('social-btn')) {
        e.target.click();
    }
    
    // Escape key to clear errors
    if (e.key === 'Escape') {
        clearAllErrors();
    }
});

// Form auto-save to localStorage (optional feature)
function saveFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Don't save sensitive data
    delete data.password;
    delete data.confirmPassword;
    
    localStorage.setItem(`${formId}_data`, JSON.stringify(data));
}

function loadFormData(formId) {
    const savedData = localStorage.getItem(`${formId}_data`);
    if (!savedData) return;
    
    try {
        const data = JSON.parse(savedData);
        const form = document.getElementById(formId);
        if (!form) return;
        
        Object.keys(data).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field && field.type !== 'password') {
                field.value = data[key];
            }
        });
    } catch (error) {
        console.error('Error loading form data:', error);
    }
}

// Load saved form data on page load
window.addEventListener('load', function() {
    if (document.getElementById('loginForm')) {
        loadFormData('loginForm');
    }
    if (document.getElementById('signupForm')) {
        loadFormData('signupForm');
    }
});

// Save form data periodically (except passwords)
setInterval(function() {
    if (document.getElementById('loginForm')) {
        saveFormData('loginForm');
    }
    if (document.getElementById('signupForm')) {
        saveFormData('signupForm');
    }
}, 10000); // Save every 10 seconds
