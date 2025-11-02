// Advanced Scroll Effects

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all scroll effects
    initParallax();
    initStickyHeader();
    initScrollProgress();
    initCounters();
    initSkillBars();
});

// 1. Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const scrollPosition = window.scrollY;
                const yOffset = scrollPosition * 0.5;
                element.style.transform = `translateY(${yOffset}px)`;
            });
        });
    }
}

// 2. Sticky Header Effect
function initStickyHeader() {
    const navbar = document.querySelector('.custom-navbar');
    const scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = '';
        }
    });
}

// 3. Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress-bar');
    
    if (!progressBar) {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress-bar';
        bar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            width: 0%;
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(bar);
    }

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        const bar = document.querySelector('.scroll-progress-bar');
        if (bar) {
            bar.style.width = scrolled + '%';
        }
    });
}

// 4. Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    const speed = 200;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let current = 0;
                const increment = target / speed;

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// 5. Skill Bars Animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar-fill');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                entry.target.style.transition = 'width 1.5s ease-in-out';
                
                setTimeout(() => {
                    entry.target.style.width = width;
                    entry.target.classList.add('animated');
                }, 100);

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
}

// 6. Text Reveal Animation
function textRevealAnimation() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                entry.target.innerHTML = '';
                let index = 0;

                const reveal = () => {
                    if (index < text.length) {
                        entry.target.innerHTML += text[index];
                        index++;
                        setTimeout(reveal, 50);
                    }
                };

                reveal();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    revealElements.forEach(element => observer.observe(element));
}

// 7. Staggered Animation
function staggeredAnimation() {
    const staggerItems = document.querySelectorAll('.stagger-item');

    staggerItems.forEach((item, index) => {
        item.style.animation = `slideInBottom 0.5s ease forwards`;
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

// 8. Fade on Scroll
function fadeOnScroll() {
    const fadeElements = document.querySelectorAll('[data-fade]');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.5s ease';
        observer.observe(element);
    });
}

// 9. Mouse Move Effect
function mouseMovEffect() {
    const floatingCards = document.querySelectorAll('.floating-card');

    if (floatingCards.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        floatingCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) * 0.02;
            const rotateY = (centerX - x) * 0.02;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
}

// 10. Smooth Scroll Offset
function smoothScrollOffset() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 11. Intersection Observer for Multiple Effects
function universalIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add specific animations based on data attribute
                if (entry.target.hasAttribute('data-animation')) {
                    const animation = entry.target.getAttribute('data-animation');
                    entry.target.classList.add(animation);
                }
            }
        });
    }, options);

    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });
}

// 12. Scroll Velocity Detection
let lastScrollTop = 0;
let scrollVelocity = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    scrollVelocity = scrollTop - lastScrollTop;
    lastScrollTop = scrollTop;

    // You can use scrollVelocity for various effects
    if (Math.abs(scrollVelocity) > 100) {
        // Fast scroll detected
        document.querySelector('body').classList.add('fast-scroll');
    } else {
        document.querySelector('body').classList.remove('fast-scroll');
    }
});

// Initialize all scroll effects
staggeredAnimation();
fadeOnScroll();
mouseMovEffect();
smoothScrollOffset();
universalIntersectionObserver();
textRevealAnimation();