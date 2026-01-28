



(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', initContactForm);
    
    function initContactForm() {
        const form = document.getElementById('contactForm');
        const formStatus = document.getElementById('formStatus');
        
        if (!form) {
            console.warn('Contact form not found');
            return;
        }
        
        form.addEventListener('submit', handleFormSubmit);
        
        
        const inputs = form.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
    
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formStatus = document.getElementById('formStatus');
        
        
        if (!validateForm(form)) {
            showFormStatus('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        
        const formData = getFormData(form);
        
        
        submitForm(formData, form, formStatus);
    }
    
    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('.form-input');
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const name = field.name;
        
        
        clearFieldError(field);
        
        
        if (field.hasAttribute('required') && !value) {
            setFieldError(field, 'This field is required');
            return false;
        }
        
        
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                setFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        
        if (name === 'name' && value && value.length < 2) {
            setFieldError(field, 'Name must be at least 2 characters');
            return false;
        }
        
        
        if (name === 'subject' && value && value.length < 3) {
            setFieldError(field, 'Subject must be at least 3 characters');
            return false;
        }
        
        
        if (name === 'message' && value && value.length < 10) {
            setFieldError(field, 'Message must be at least 10 characters');
            return false;
        }
        
        return true;
    }
    
    function setFieldError(field, message) {
        field.classList.add('error');
        field.style.borderColor = '#F44336';
        
        
        let errorElement = field.parentElement.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.style.color = '#F44336';
            errorElement.style.fontSize = '0.875rem';
            errorElement.style.marginTop = '0.25rem';
            errorElement.style.display = 'block';
            field.parentElement.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }
    
    function clearFieldError(field) {
        field.classList.remove('error');
        field.style.borderColor = '';
        
        const errorElement = field.parentElement.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    function getFormData(form) {
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        return data;
    }
    
    function submitForm(data, form, statusElement) {
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        
        
        setTimeout(() => {
            
            
            
            console.log('Form data:', data);
            
            
            showFormStatus(
                'Thank you for your message! I\'ll get back to you as soon as possible.',
                'success'
            );
            
            
            form.reset();
            
            
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            
            
            
            
            
            
            
        }, 1500);
    }
    
    function showFormStatus(message, type) {
        const statusElement = document.getElementById('formStatus');
        
        if (!statusElement) return;
        
        statusElement.textContent = message;
        statusElement.className = `form-status ${type}`;
        statusElement.style.display = 'block';
        
        
        const hideDelay = type === 'success' ? 5000 : 7000;
        
        setTimeout(() => {
            statusElement.style.opacity = '0';
            setTimeout(() => {
                statusElement.style.display = 'none';
                statusElement.style.opacity = '1';
            }, 300);
        }, hideDelay);
    }
    
    
    window.portfolioForm = {
        validate: validateForm,
        submit: (formElement) => {
            const event = new Event('submit', { bubbles: true, cancelable: true });
            formElement.dispatchEvent(event);
        }
    };
    
})();