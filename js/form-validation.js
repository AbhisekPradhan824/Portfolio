// Form Validation and Submission

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Real-time validation
    initializeFormValidation();
});

// Form Submission Handler
function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const messageDiv = document.getElementById('formMessage');

    // Validate form
    if (!validateForm(formData)) {
        return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Prepare form data
    const formObject = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };

    // Simulate form submission (replace with actual backend)
    setTimeout(() => {
        // Store form data in localStorage (for demo)
        let submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];
        submissions.push(formObject);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));

        // Show success message
        messageDiv.classList.remove('error');
        messageDiv.classList.add('success');
        messageDiv.textContent = '✓ Message sent successfully! I will get back to you soon.';
        messageDiv.style.display = 'block';

        // Reset form
        form.reset();

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Hide message after 5 seconds
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);

        // Optional: Send email using a service like EmailJS
        sendEmailNotification(formObject);
    }, 1500);
}

// Form Validation
function validateForm(formData) {
    const messageDiv = document.getElementById('formMessage');
    
    // Get form values
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    // Validate name
    if (name === '' || name.length < 2) {
        showFormError('Please enter a valid name (at least 2 characters)');
        return false;
    }

    // Validate email
    if (!validateEmail(email)) {
        showFormError('Please enter a valid email address');
        return false;
    }

    // Validate subject
    if (subject === '' || subject.length < 3) {
        showFormError('Please enter a subject (at least 3 characters)');
        return false;
    }

    // Validate message
    if (message === '' || message.length < 10) {
        showFormError('Please enter a message (at least 10 characters)');
        return false;
    }

    return true;
}

// Show Form Error
function showFormError(errorMessage) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.classList.remove('success');
    messageDiv.classList.add('error');
    messageDiv.textContent = '✗ ' + errorMessage;
    messageDiv.style.display = 'block';
}

// Validate Email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Initialize Real-time Validation
function initializeFormValidation() {
    const inputs = document.querySelectorAll('.form-control');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateInput(this);
            }
        });
    });
}

// Validate Individual Input
function validateInput(input) {
    const value = input.value.trim();
    const name = input.getAttribute('name');
    let isValid = true;

    // Validate based on input type
    if (input.type === 'email') {
        isValid = validateEmail(value);
    } else if (input.type === 'tel') {
        isValid = validatePhoneNumber(value) || value === '';
    } else if (input.type === 'text' || input.tagName === 'TEXTAREA') {
        isValid = value.length >= 2;
    }

    // Add or remove validation classes
    if (isValid && value !== '') {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
    } else if (!isValid && value !== '') {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
    } else {
        input.classList.remove('is-valid', 'is-invalid');
    }
}

// Validate Phone Number
function validatePhoneNumber(phone) {
    const regex = /^(\+91)?[0-9]{10}$/;
    return regex.test(phone.replace(/[\s-]/g, ''));
}

// Send Email Notification (using EmailJS)
function sendEmailNotification(formData) {
    // Uncomment and configure if using EmailJS
    /*
    emailjs.init('YOUR_PUBLIC_KEY');
    
    emailjs.send('service_id', 'template_id', {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        to_email: 'your-email@example.com'
    }).then(response => {
        console.log('Email sent successfully:', response);
    }, error => {
        console.error('Error sending email:', error);
    });
    */
}

// Add Validation Styles
const style = document.createElement('style');
style.textContent = `
    .form-control.is-valid {
        border-color: #28a745;
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3e%3cpath fill='%2328a745' d='M2.3 6.73L.6 4.53c-.4-1.04.46-1.4 1.1-.8l1.1 1.4 3.4-3.8c.6-.63 1.6-.27 1.2.7l-4 4.6c-.43.5-.8.4-1.1.1z'/%3e%3c/svg%3e");
        background-repeat: no-repeat;
        background-position: right calc(.375em + .1875rem) center;
        background-size: calc(.75em + .375rem) calc(.75em + .375rem);
        padding-right: calc(1.5em + .75rem);
    }

    .form-control.is-invalid {
        border-color: #dc3545;
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23dc3545' viewBox='0 0 12 12'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e");
        background-repeat: no-repeat;
        background-position: right calc(.375em + .1875rem) center;
        background-size: calc(.75em + .375rem) calc(.75em + .375rem);
        padding-right: calc(1.5em + .75rem);
    }
`;
document.head.appendChild(style);

// Form Auto-save to LocalStorage
function autoSaveForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const inputs = form.querySelectorAll('.form-control');

    // Load saved data
    inputs.forEach(input => {
        const saved = localStorage.getItem(`form_${input.name}`);
        if (saved) {
            input.value = saved;
        }
    });

    // Save on input
    inputs.forEach(input => {
        input.addEventListener('change', function() {
            localStorage.setItem(`form_${this.name}`, this.value);
        });
    });

    // Clear saved data on successful submission
    form.addEventListener('submit', function(e) {
        if (!e.defaultPrevented) {
            inputs.forEach(input => {
                localStorage.removeItem(`form_${input.name}`);
            });
        }
    });
}

// Initialize auto-save
autoSaveForm();