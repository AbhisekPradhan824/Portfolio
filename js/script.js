// Main Script File - Global Functions and Utilities

$(document).ready(function() {
    // Initialize AOS (Animate On Scroll)
    initializeScrollAnimations();
    
    // Add Active Class to Current Page
    setActiveNav();
    
    // Smooth Scroll for Anchors
    smoothScroll();
    
    // Navbar Background on Scroll
    navbarEffect();
    
    // Add Loading Animation
    pageLoadAnimation();
});

// 1. Initialize Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in-bottom');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with scroll animation
    document.querySelectorAll('.stat-card, .project-card, .service-card, .skill-bar, .contact-info-item').forEach(el => {
        observer.observe(el);
    });
}

// 2. Set Active Navigation Link
function setActiveNav() {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.navbar-nav .nav-link');

    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation) {
            item.classList.add('active');
        }
    });
}

// 3. Smooth Scroll Effect
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// 4. Navbar Background Effect on Scroll
function navbarEffect() {
    const navbar = document.querySelector('.custom-navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
            navbar.style.backgroundColor = 'rgba(102, 126, 234, 0.98)';
        } else {
            navbar.style.boxShadow = '';
            navbar.style.backgroundColor = '';
        }
    });
}

// 5. Page Load Animation
function pageLoadAnimation() {
    const body = document.body;
    body.style.opacity = '0';
    
    setTimeout(() => {
        body.style.transition = 'opacity 0.5s ease-in';
        body.style.opacity = '1';
    }, 100);
}

// 6. Typing Effect
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.innerHTML = '';

    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// 7. Count Up Animation for Numbers
function countUp(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// 8. Copy to Clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(err => {
        showNotification('Failed to copy', 'error');
    });
}

// 9. Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// 10. Debounce Function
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

// 11. Get URL Parameters
function getUrlParameter(name) {
    const url = window.location.href;
    name = name.replace(/[$$$$]/g, '\\$&');
    const regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)');
    const results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

// 12. Check if Element is in Viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// 13. Lazy Load Images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 14. Format Date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// 15. Generate Random Color
function getRandomColor() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#fa709a', '#feca57'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// 16. Validate Email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// 17. Validate Phone Number
function validatePhoneNumber(phone) {
    const regex = /^(\+91)?[0-9]{10}$/;
    return regex.test(phone);
}

// 18. Print Page
function printPage() {
    window.print();
}

// 19. Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 20. Add Scroll to Top Button
function initializeScrollToTopButton() {
    const scrollButton = document.getElementById('scrollToTop');
    
    if (!scrollButton) {
        const button = document.createElement('button');
        button.id = 'scrollToTop';
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            z-index: 999;
            display: none;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        `;
        
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.4)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        });
        
        button.addEventListener('click', scrollToTop);
        document.body.appendChild(button);
    }

    window.addEventListener('scroll', () => {
        const scrollButton = document.getElementById('scrollToTop');
        if (window.scrollY > 300) {
            scrollButton.style.display = 'flex';
            scrollButton.style.justifyContent = 'center';
            scrollButton.style.alignItems = 'center';
        } else {
            scrollButton.style.display = 'none';
        }
    });
}

// Initialize scroll to top on page load
initializeScrollToTopButton();

// 21. Hover Effects
$(document).on('mouseenter', '.hover-lift', function() {
    $(this).css({
        'transform': 'translateY(-5px)',
        'box-shadow': '0 10px 25px rgba(0, 0, 0, 0.2)'
    });
}).on('mouseleave', '.hover-lift', function() {
    $(this).css({
        'transform': 'translateY(0)',
        'box-shadow': ''
    });
});

// 22. Add Animation Class on Scroll
$(window).on('scroll', debounce(function() {
    $('.stat-card, .project-card, .service-card').each(function() {
        if (isInViewport(this)) {
            $(this).addClass('bounce-in');
        }
    });
}, 100));