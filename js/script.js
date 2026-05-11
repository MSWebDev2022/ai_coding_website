/* ========================================
   Main Script - Navigation & Forms
   ======================================== */

class PortfolioApp {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.menuToggle = document.getElementById('menuToggle');
        this.navbarMenu = document.getElementById('navbarMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.contactForm = document.getElementById('contactForm');
        this.formInputs = {
            name: document.getElementById('contactName'),
            email: document.getElementById('contactEmail'),
            message: document.getElementById('contactMessage')
        };
        this.formErrors = {
            name: document.getElementById('nameError'),
            email: document.getElementById('emailError'),
            message: document.getElementById('messageError')
        };
        this.formMessage = document.getElementById('formMessage');

        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupNavigation();
        this.setupFormHandling();
        this.setupScrollEvents();
        this.setupSmoothScroll();
    }

    /**
     * Setup navigation functionality
     */
    setupNavigation() {
        // Mobile menu toggle
        this.menuToggle.addEventListener('click', () => this.toggleMobileMenu());

        // Close menu when nav link clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                this.handleNavClick(e);
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                this.closeMobileMenu();
            }
        });
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        this.navbarMenu.classList.toggle('active');
    }

    /**
     * Close mobile menu
     */
    closeMobileMenu() {
        this.navbarMenu.classList.remove('active');
    }

    /**
     * Handle navigation link click
     * @param {Event} e - Click event
     */
    handleNavClick(e) {
        const href = e.target.getAttribute('href');

        // Close mobile menu
        this.closeMobileMenu();

        // Smooth scroll is handled by CSS scroll-behavior
        // But we can add custom scroll offset for fixed navbar
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = this.navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }

    /**
     * Setup scroll events for sticky navbar
     */
    setupScrollEvents() {
        let lastScrollPosition = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Add scrolled class for shadow effect
            if (currentScroll > 10) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }

            // Hide/show navbar on scroll
            if (currentScroll > lastScrollPosition && currentScroll > 100) {
                // Scrolling down - hide navbar
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up - show navbar
                this.navbar.style.transform = 'translateY(0)';
            }

            lastScrollPosition = currentScroll <= 0 ? 0 : currentScroll;

            // Update active nav link based on scroll position
            this.updateActiveNavLink();
        }, { passive: true });
    }

    /**
     * Update active navigation link based on scroll position
     */
    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navHeight = this.navbar.offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 50;
            const sectionHeight = section.offsetHeight;

            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                // Remove active class from all links
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                });

                // Add active class to current section link
                const activeLink = document.querySelector(`a[href="#${section.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }

    /**
     * Setup smooth scrolling (with fallback for older browsers)
     */
    setupSmoothScroll() {
        // Check if smooth scroll is supported
        const testDiv = document.createElement('div');
        const hasNativeSmoothScroll = 'scrollBehavior' in testDiv.style;

        if (!hasNativeSmoothScroll) {
            // Polyfill for older browsers
            this.setupSmoothScrollPolyfill();
        }
    }

    /**
     * Polyfill for smooth scrolling on older browsers
     */
    setupSmoothScrollPolyfill() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();
                    this.smoothScrollTo(target.offsetTop - 100, 1000);
                }
            });
        });
    }

    /**
     * Smooth scroll animation (polyfill)
     * @param {number} target - Target scroll position
     * @param {number} duration - Animation duration in ms
     */
    smoothScrollTo(target, duration) {
        const start = window.pageYOffset;
        const distance = target - start;
        const startTime = performance.now();

        const easeInOutQuad = (t) => {
            return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        };

        const scroll = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = easeInOutQuad(progress);

            window.scrollTo(0, start + distance * ease);

            if (progress < 1) {
                requestAnimationFrame(scroll);
            }
        };

        requestAnimationFrame(scroll);
    }

    /**
     * Setup form handling
     */
    setupFormHandling() {
        // Form input listeners
        Object.keys(this.formInputs).forEach(key => {
            const input = this.formInputs[key];
            input.addEventListener('blur', () => this.validateField(key));
            input.addEventListener('input', () => this.clearFieldError(key));
        });

        // Form submission
        this.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }

    /**
     * Handle form submission
     * @param {Event} e - Submit event
     */
    handleFormSubmit(e) {
        e.preventDefault();

        // Validate all fields
        const isValid = this.validateForm();

        if (!isValid) {
            return;
        }

        // Collect form data
        const formData = {
            name: this.formInputs.name.value.trim(),
            email: this.formInputs.email.value.trim(),
            message: this.formInputs.message.value.trim()
        };

        // Simulate form submission
        this.submitForm(formData);
    }

    /**
     * Validate entire form
     * @returns {boolean} Is form valid
     */
    validateForm() {
        let isValid = true;

        Object.keys(this.formInputs).forEach(key => {
            if (!this.validateField(key)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Validate single field
     * @param {string} field - Field name
     * @returns {boolean} Is field valid
     */
    validateField(field) {
        const input = this.formInputs[field];
        const errorElement = this.formErrors[field];
        const value = input.value.trim();
        let error = '';

        // Validate based on field type
        switch (field) {
            case 'name':
                if (!value) {
                    error = 'Name is required';
                } else if (value.length < 2) {
                    error = 'Name must be at least 2 characters';
                } else if (value.length > 50) {
                    error = 'Name must not exceed 50 characters';
                } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
                    error = 'Name contains invalid characters';
                }
                break;

            case 'email':
                if (!value) {
                    error = 'Email is required';
                } else if (!this.validateEmail(value)) {
                    error = 'Please enter a valid email address';
                }
                break;

            case 'message':
                if (!value) {
                    error = 'Message is required';
                } else if (value.length < 10) {
                    error = 'Message must be at least 10 characters';
                } else if (value.length > 1000) {
                    error = 'Message must not exceed 1000 characters';
                }
                break;
        }

        // Set error state
        if (error) {
            input.classList.add('error');
            errorElement.textContent = error;
            return false;
        } else {
            input.classList.remove('error');
            errorElement.textContent = '';
            return true;
        }
    }

    /**
     * Clear field error
     * @param {string} field - Field name
     */
    clearFieldError(field) {
        const input = this.formInputs[field];
        const errorElement = this.formErrors[field];

        input.classList.remove('error');
        errorElement.textContent = '';
    }

    /**
     * Validate email format
     * @param {string} email - Email address
     * @returns {boolean} Is valid email
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Submit form (simulated)
     * @param {Object} formData - Form data object
     */
    submitForm(formData) {
        const button = this.contactForm.querySelector('.submit-button');
        const originalText = button.textContent;

        // Disable button and show loading state
        button.disabled = true;
        button.textContent = 'Sending...';

        // Simulate form submission
        setTimeout(() => {
            // In a real application, you would send this data to a server
            console.log('Form submitted:', formData);

            // Show success message
            this.formMessage.classList.remove('error');
            this.formMessage.classList.add('success');
            this.formMessage.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';

            // Reset form
            this.contactForm.reset();

            // Restore button
            button.disabled = false;
            button.textContent = originalText;

            // Hide success message after 5 seconds
            setTimeout(() => {
                this.formMessage.classList.remove('success');
                this.formMessage.textContent = '';
            }, 5000);
        }, 1500); // Simulate network delay
    }
}

/**
 * Intersection Observer for lazy loading images
 */
class LazyImageLoader {
    constructor() {
        this.init();
    }

    /**
     * Initialize lazy image loading
     */
    init() {
        const imageElements = document.querySelectorAll('img[loading="lazy"]');

        if ('IntersectionObserver' in window) {
            this.setupIntersectionObserver(imageElements);
        } else {
            // Fallback for older browsers
            this.loadAllImages(imageElements);
        }
    }

    /**
     * Setup Intersection Observer for lazy loading
     * @param {NodeList} images - Image elements
     */
    setupIntersectionObserver(images) {
        const options = {
            root: null,
            rootMargin: '50px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    this.loadImage(img);
                    observer.unobserve(img);
                }
            });
        }, options);

        images.forEach(img => {
            observer.observe(img);
        });
    }

    /**
     * Load single image
     * @param {HTMLImageElement} img - Image element
     */
    loadImage(img) {
        // Create new image to test loading
        const newImg = new Image();

        newImg.onload = () => {
            img.src = img.src;
            img.classList.add('loaded');
        };

        newImg.onerror = () => {
            img.classList.add('error');
            console.warn(`Failed to load image: ${img.src}`);
        };

        newImg.src = img.src;
    }

    /**
     * Fallback: load all images immediately
     * @param {NodeList} images - Image elements
     */
    loadAllImages(images) {
        images.forEach(img => {
            this.loadImage(img);
        });
    }
}

/**
 * Performance optimization - minimize reflows/repaints
 */
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    /**
     * Initialize performance optimizations
     */
    init() {
        // Defer non-critical animations
        this.deferCriticalRendering();

        // Optimize scroll performance
        this.optimizeScrollPerformance();
    }

    /**
     * Defer non-critical rendering
     */
    deferCriticalRendering() {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                // Load non-critical features
                this.preloadResources();
            });
        } else {
            setTimeout(() => {
                this.preloadResources();
            }, 2000);
        }
    }

    /**
     * Preload resources
     */
    preloadResources() {
        // Add font preloading hints
        this.addPreloadHints();
    }

    /**
     * Add preload hints for resources
     */
    addPreloadHints() {
        // Preload critical images
        const criticalImages = document.querySelectorAll('img[src*="hero"], img[src*="profile"]');
        criticalImages.forEach(img => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = img.src;
            document.head.appendChild(link);
        });
    }

    /**
     * Optimize scroll performance using passive event listeners
     */
    optimizeScrollPerformance() {
        // Already using { passive: true } in addEventListener calls
        // This is a placeholder for additional optimizations
    }
}

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortfolioApp();
        new LazyImageLoader();
        new PerformanceOptimizer();
    });
} else {
    new PortfolioApp();
    new LazyImageLoader();
    new PerformanceOptimizer();
}

/**
 * Add smooth scroll CSS for fallback
 */
(function() {
    if ('scrollBehavior' in document.documentElement.style) {
        return; // Browser supports smooth scroll
    }

    // Add style for smooth scroll behavior via scroll-snap
    const style = document.createElement('style');
    style.textContent = `
        html {
            scroll-behavior: auto;
        }
    `;
    document.head.appendChild(style);
})();
