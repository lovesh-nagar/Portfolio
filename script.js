document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Navigation Header Scroll Effect
    const header = document.querySelector('.header');
    if (header) {
        const updateHeader = () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        };
        updateHeader();
        window.addEventListener('scroll', updateHeader, { passive: true });
    }

    // 2. Mobile Nav Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Typing Effect in Hero Section
    const words = [
        "Linux System Administrator L2",
        "DevOps & Cloud Engineer",
        "OpenCode & Nemotron Builder",
        "Ollama & Self-Hosted AI Ops"
    ];
    const typingTextEl = document.getElementById('typing-text');

    if (typingTextEl && !prefersReducedMotion) {
        let wordIndex = 0;
        let charIndex = words[0].length;
        let isDeleting = true;
        const typingDelay = 85;
        const erasingDelay = 45;
        const newWordDelay = 2000;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                charIndex--;
                typingTextEl.textContent = currentWord.substring(0, charIndex);
            } else {
                charIndex++;
                typingTextEl.textContent = currentWord.substring(0, charIndex);
            }

            let typeSpeed = isDeleting ? erasingDelay : typingDelay;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = newWordDelay;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1800);
    }

    // 4. Skills Filtering Tabs (race-free)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    let activeFilterId = 0;

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterId = ++activeFilterId;

            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            const category = button.getAttribute('data-category');

            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                const matches = category === 'all' || cardCategory === category;

                if (prefersReducedMotion) {
                    card.style.display = matches ? 'block' : 'none';
                    card.style.opacity = matches ? '1' : '0';
                    card.style.transform = 'none';
                    return;
                }

                card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

                if (matches) {
                    card.style.display = 'block';
                    requestAnimationFrame(() => {
                        if (filterId !== activeFilterId) return;
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(8px)';
                    setTimeout(() => {
                        if (filterId !== activeFilterId) return;
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // 5. Contact Form Handler (WhatsApp redirect)
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                formFeedback.className = "form-feedback error";
                formFeedback.style.display = "block";
                formFeedback.textContent = "Please fill in all the required fields.";
                return;
            }

            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Opening WhatsApp...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;

                formFeedback.className = "form-feedback success";
                formFeedback.style.display = "block";
                formFeedback.textContent = "Redirecting to WhatsApp to send your message...";

                const whatsappText = `Hello Lovesh,\n\nMy name is: *${name}*\nEmail: *${email}*\nSubject: *${subject}*\n\n*Message:* ${message}`;
                const encodedText = encodeURIComponent(whatsappText);
                const whatsappUrl = `https://wa.me/916350458087?text=${encodedText}`;

                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                contactForm.reset();

                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 5000);
            }, 600);
        });
    }
});
