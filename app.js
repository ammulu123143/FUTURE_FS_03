// Royal Taste Restaurant - Core JS Controller

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loader Screen Fade-out
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('fade-out');
            }, 600); // Small delay to appreciate visual aesthetics
        });
        
        // Fallback if load event already fired or delayed
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 2500);
    }

    // 2. Lucide Icons Initialization
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 3. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('open')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                window.lucide.createIcons();
            }
        });
    }

    // Close mobile nav drawer when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('open');
                const icon = menuToggle?.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    window.lucide.createIcons();
                }
            }
        });
    });

    // 4. Scroll Actions (Sticky header, active links, Back to top)
    const mainNav = document.getElementById('main-nav');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Sticky nav
        if (window.scrollY > 80) {
            mainNav?.classList.add('scrolled');
        } else {
            mainNav?.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTop?.classList.add('visible');
        } else {
            backToTop?.classList.remove('visible');
        }

        // Active Section Link Tracker
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Back to top click handler
    backToTop?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 5. About Section Info Tabs
    const tabItems = document.querySelectorAll('.about-tab-item');
    tabItems.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabItems.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.about-tab-content').forEach(c => c.classList.add('hidden'));

            // Set current active
            tab.classList.add('active');
            const targetId = `tab-${tab.getAttribute('data-tab')}`;
            document.getElementById(targetId)?.classList.remove('hidden');
        });
    });

    // 6. Menu Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Active filter btn
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // 7. Testimonials Slider
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-review');
    const nextBtn = document.getElementById('next-review');
    let currentSlide = 0;

    const showSlide = (n) => {
        slides.forEach(slide => slide.classList.remove('active'));
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    };

    prevBtn?.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn?.addEventListener('click', () => showSlide(currentSlide + 1));

    // Auto-slide testimonials every 6 seconds
    let slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);

    // Pause auto-sliding on manual controls interaction
    [prevBtn, nextBtn].forEach(btn => {
        btn?.addEventListener('click', () => {
            clearInterval(slideInterval);
        });
    });

    // 8. FAQ Accordion Toggles
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = question.nextElementSibling;
            
            // Toggle current accordion
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                // Close others first
                document.querySelectorAll('.faq-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.faq-answer').style.maxHeight = null;
                });
                
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // 9. Table Reservation Form Validation
    const resForm = document.getElementById('reservation-form');
    const resSuccess = document.getElementById('reservation-success');
    const resErrorBox = document.getElementById('res-error-box');
    const resErrorText = document.getElementById('res-error-text');
    const resetResBtn = document.getElementById('reset-res-btn');

    // Helper functions for validation
    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validatePhone = (phone) => {
        return /^\d{10}$/.test(phone.replace(/[\s-()]/g, ''));
    };

    if (resForm && resSuccess) {
        // Set minimum reservation date to today
        const dateInput = document.getElementById('res-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
            dateInput.value = today;
        }

        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            resErrorBox.classList.add('hidden');
            
            // Collect Inputs
            const nameField = document.getElementById('res-name');
            const phoneField = document.getElementById('res-phone');
            const emailField = document.getElementById('res-email');
            const dateField = document.getElementById('res-date');
            const timeField = document.getElementById('res-time');
            const guestsField = document.getElementById('res-guests');

            // Reset errors styles
            [nameField, phoneField, emailField, dateField, timeField, guestsField].forEach(field => {
                field?.classList.remove('input-error');
            });

            let errors = [];

            // Validations
            if (nameField.value.trim().length < 3) {
                errors.push("Name must be at least 3 characters.");
                nameField.classList.add('input-error');
            }
            if (!validatePhone(phoneField.value)) {
                errors.push("Provide a valid 10-digit phone number.");
                phoneField.classList.add('input-error');
            }
            if (!validateEmail(emailField.value)) {
                errors.push("Provide a valid email address.");
                emailField.classList.add('input-error');
            }
            if (!dateField.value) {
                errors.push("Select a booking date.");
                dateField.classList.add('input-error');
            }
            if (!timeField.value) {
                errors.push("Select a booking slot time.");
                timeField.classList.add('input-error');
            }
            
            const guestsCount = parseInt(guestsField.value);
            if (isNaN(guestsCount) || guestsCount < 1 || guestsCount > 30) {
                errors.push("Guests count must be between 1 and 30.");
                guestsField.classList.add('input-error');
            }

            if (errors.length > 0) {
                resErrorText.textContent = errors[0]; // Show first error
                resErrorBox.classList.remove('hidden');
                resErrorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            // Simulate Booking Submission
            const submitBtn = document.getElementById('submit-res-btn');
            submitBtn.textContent = 'Processing Booking...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Populate Confirmation fields
                document.getElementById('sum-name').textContent = nameField.value;
                document.getElementById('sum-contact').textContent = `${phoneField.value} / ${emailField.value}`;
                document.getElementById('sum-datetime').textContent = `${dateField.value} at ${timeField.value}`;
                document.getElementById('sum-guests').textContent = guestsField.value;
                
                // Generate a mock code
                const randomCode = "RT-" + Math.floor(1000 + Math.random() * 9000);
                document.getElementById('sum-code').textContent = randomCode;

                // Toggle visibility
                resForm.classList.add('hidden');
                resSuccess.classList.remove('hidden');

                submitBtn.textContent = 'Confirm Reservation';
                submitBtn.disabled = false;
            }, 1200);
        });

        resetResBtn?.addEventListener('click', () => {
            resForm.reset();
            const today = new Date().toISOString().split('T')[0];
            if (dateInput) dateInput.value = today;
            resSuccess.classList.add('hidden');
            resForm.classList.remove('hidden');
        });
    }

    // 10. Mini Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const contactErrorBox = document.getElementById('contact-error-box');
    const contactErrorText = document.getElementById('contact-error-text');

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        contactErrorBox.classList.add('hidden');

        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const phone = document.getElementById('contact-phone');
        const message = document.getElementById('contact-message');

        [name, email, phone, message].forEach(f => f?.classList.remove('input-error'));

        let errors = [];

        if (name.value.trim().length < 2) {
            errors.push("Please provide your name.");
            name.classList.add('input-error');
        }
        if (!validateEmail(email.value)) {
            errors.push("Provide a valid email.");
            email.classList.add('input-error');
        }
        if (!validatePhone(phone.value)) {
            errors.push("Provide a valid phone number.");
            phone.classList.add('input-error');
        }
        if (message.value.trim().length < 5) {
            errors.push("Message must be at least 5 characters long.");
            message.classList.add('input-error');
        }

        if (errors.length > 0) {
            contactErrorText.textContent = errors[0];
            contactErrorBox.classList.remove('hidden');
            return;
        }

        // Mock Submission
        const sendBtn = document.getElementById('submit-contact-btn');
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;

        setTimeout(() => {
            sendBtn.textContent = 'Message Sent!';
            contactForm.reset();
            setTimeout(() => {
                sendBtn.textContent = 'Send Message';
                sendBtn.disabled = false;
            }, 2500);
        }, 1000);
    });

    // 11. Newsletter Form Subscription
    const newsForm = document.getElementById('newsletter-form');
    const newsStatus = document.getElementById('newsletter-status');

    newsForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        
        if (!validateEmail(emailInput.value)) {
            newsStatus.textContent = "Invalid email address.";
            newsStatus.style.color = "var(--color-error)";
            newsStatus.classList.remove('hidden');
            return;
        }

        newsStatus.textContent = "Subscribing...";
        newsStatus.style.color = "var(--color-gold)";
        newsStatus.classList.remove('hidden');

        setTimeout(() => {
            newsStatus.textContent = "Subscribed successfully! Thank you for joining Royal Taste.";
            newsStatus.style.color = "var(--color-success)";
            emailInput.value = '';
            
            setTimeout(() => {
                newsStatus.classList.add('hidden');
            }, 4000);
        }, 1200);
    });

    // 12. Scroll Reveal Animations (Intersection Observer)
    const reveals = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        reveals.forEach(el => el.classList.add('revealed'));
    }
});
