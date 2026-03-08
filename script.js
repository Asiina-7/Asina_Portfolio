document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const root = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme');
    let isDark = savedTheme ? savedTheme === 'dark' : true;
    if (isDark) root.classList.add('dark');

    const updateThemeIcons = () => {
        document.querySelectorAll('.moon-icon').forEach(el => el.style.display = isDark ? 'none' : 'block');
        document.querySelectorAll('.sun-icon').forEach(el => el.style.display = isDark ? 'block' : 'none');
    };
    updateThemeIcons();

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            isDark = !isDark;
            if (isDark) root.classList.add('dark');
            else root.classList.remove('dark');
            localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
            updateThemeIcons();
        });
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    let isMenuOpen = false;

    mobileMenuBtn?.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('open');
            menuIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        } else {
            mobileMenu.classList.remove('open');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.remove('open');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        });
    });

    // Scroll Progress and Navbar Shrink
    const progressBar = document.getElementById('progress-bar');
    const navbar = document.getElementById('navbar');
    const navContainer = document.getElementById('nav-container');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Progress bar
        const fullHeight = document.body.scrollHeight - window.innerHeight;
        if (fullHeight > 0) {
            progressBar.style.transform = `scaleX(${Math.min(scrollY / fullHeight, 1)})`;
        }

        // Navbar shrink
        if (scrollY <= 10) {
            navbar.classList.replace('pt-4', 'pt-12');
            navContainer.classList.replace('scale-95', 'scale-100');
        } else if (scrollY > lastScrollY && scrollY > 80) {
            navbar.classList.replace('pt-12', 'pt-4');
            navContainer.classList.replace('scale-100', 'scale-95');
        }
        lastScrollY = scrollY;

        // Active link highlighting
        const sections = Array.from(document.querySelectorAll('section[id]'));
        let currentId = '';
        sections.forEach(section => {
            const sectionTop = parseFloat(section.offsetTop) - 150;
            if (scrollY >= sectionTop) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('bg-white/10', 'text-white', 'shadow-inner');
            link.classList.add('text-slate-400', 'hover:text-white');

            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
                link.classList.add('bg-white/10', 'text-white', 'shadow-inner');
                link.classList.remove('text-slate-400');
            }
        });
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const elem = document.querySelector(targetId);
            if (elem) {
                elem.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Hero Typing Effect
    const titles = ["Aspiring MERN Stack Developer", "Problem Solver", "Frontend Developer", "Full-Stack Enthusiast"];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');

    function typeEffect() {
        if (!typingElement) return;
        const currentWord = titles[titleIndex];
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }
    if (typingElement) setTimeout(typeEffect, 1000);

    // Custom Cursor (Desktop only for performance)
    if (window.matchMedia("(pointer: fine)").matches) {
        const cursor = document.getElementById('custom-cursor');
        if (cursor) {
            let mouseX = 0, mouseY = 0;
            let cursorX = 0, cursorY = 0;

            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            function animateCursor() {
                cursorX += (mouseX - cursorX) * 0.2;
                cursorY += (mouseY - cursorY) * 0.2;
                cursor.style.transform = `translate(${cursorX - 8}px, ${cursorY - 8}px)`;
                requestAnimationFrame(animateCursor);
            }
            animateCursor();

            document.querySelectorAll('a, button').forEach(el => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });
        }
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.hasAttribute('data-stagger')) {
                    const children = entry.target.querySelectorAll('.stagger-item');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('active');
                        }, index * 100);
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right').forEach((el) => {
        observer.observe(el);
    });

    // Certificate Carousel Logic
    const certContainer = document.getElementById('cert-carousel');
    const nxtBtn = document.getElementById('next-cert');
    const prvBtn = document.getElementById('prev-cert');
    const certDots = document.querySelectorAll('.cert-dot');
    let currentCert = 0;
    const numCerts = certDots.length;

    function updateCerts() {
        if (!certContainer) return;
        const cards = certContainer.querySelectorAll('.cert-card');
        cards.forEach((card, i) => {
            card.style.display = (i === currentCert || (window.innerWidth >= 768 && i === (currentCert + 1) % numCerts)) ? 'block' : 'none';
        });

        certDots.forEach((dot, i) => {
            if (i === currentCert) {
                dot.classList.replace('w-2', 'w-12');
                dot.classList.add('bg-primary');
                dot.classList.remove('bg-slate-300', 'dark:bg-slate-700');
            } else {
                dot.classList.replace('w-12', 'w-2');
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-slate-300', 'dark:bg-slate-700');
            }
        });
    }

    if (nxtBtn && prvBtn) {
        nxtBtn.addEventListener('click', () => {
            currentCert = (currentCert + 1) % numCerts;
            updateCerts();
        });
        prvBtn.addEventListener('click', () => {
            currentCert = (currentCert - 1 + numCerts) % numCerts;
            updateCerts();
        });

        certDots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentCert = i;
                updateCerts();
            });
        });

        window.addEventListener('resize', updateCerts);
        updateCerts();
    }

    // Contact Form Submission (Web3Forms)
    const contactForm = document.getElementById('contact-form');
    const submissionStatus = document.getElementById('submission-status');
    const successMessage = document.getElementById('success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Sending...';
            submitBtn.disabled = true;
            submissionStatus.classList.add('hidden');

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            data.access_key = 'd08ebe6c-8072-4d2e-8d2c-b7722ba644a8';

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    contactForm.classList.add('hidden');
                    successMessage.classList.remove('hidden');
                    contactForm.reset();
                } else {
                    submissionStatus.querySelector('span').textContent = result.message || 'Oops! Something went wrong.';
                    submissionStatus.classList.remove('hidden');
                }
            } catch (error) {
                submissionStatus.querySelector('span').textContent = 'Network error. Please try again.';
                submissionStatus.classList.remove('hidden');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });

        document.getElementById('reset-form')?.addEventListener('click', () => {
            successMessage.classList.add('hidden');
            contactForm.classList.remove('hidden');
        });
    }
});
