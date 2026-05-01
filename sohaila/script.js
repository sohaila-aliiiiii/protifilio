/* ==================== PORTFOLIO ANIMATIONS & INTERACTIONS ==================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== Smooth Scroll for Nav Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // ===== Navbar Scroll Effect & Active Link =====
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    function handleScroll() {
        // Navbar shadow on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on section in view
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);

    // ===== Mobile Menu Toggle =====
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // ===== Section Reveal on Scroll (Fade In) =====
    const revealElements = document.querySelectorAll('.reveal-section');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== Hero Elements Entrance Animation =====
    const heroTitle = document.querySelector('.hero-title');
    const heroButtons = document.querySelector('.hero-buttons');
    const toolIcons = document.querySelector('.tool-icons');
    const floatingLabels = document.querySelectorAll('.floating-label');
    const badge = document.querySelector('.open-to-work-badge');
    const heroLeft = document.querySelector('.hero-image-left');
    const heroRight = document.querySelector('.hero-image-right');

    function animateHero() {
        const elements = [
            { el: heroLeft, delay: 100 },
            { el: heroTitle, delay: 300 },
            { el: heroRight, delay: 200 },
            { el: badge, delay: 600 },
            { el: heroButtons, delay: 700 },
            { el: toolIcons, delay: 900 }
        ];

        elements.forEach(({ el, delay }) => {
            if (el) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, delay);
            }
        });

        // Floating labels pop in with stagger
        floatingLabels.forEach((label, i) => {
            label.style.opacity = '0';
            label.style.transform = 'scale(0.5)';
            label.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            setTimeout(() => {
                label.style.opacity = '1';
                label.style.transform = label.dataset.originalTransform || 'scale(1)';
                // Restore original rotation
                const computed = getComputedStyle(label);
                label.style.transform = '';
            }, 1000 + i * 200);
        });
    }

    animateHero();

    // ===== Typewriter Effect for Hero Title =====
    const typewriterElement = document.getElementById('typewriter-text');
    const cursorElement = document.querySelector('.typewriter-cursor');
    if (typewriterElement) {
        const textToType = "DESIGNER";
        let charIndex = 0;
        
        function typeWriter() {
            if (charIndex < textToType.length) {
                typewriterElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 150); // Speed of typing
            } else if (cursorElement) {
                // Remove the cursor after typing is done
                setTimeout(() => {
                    cursorElement.style.display = 'none';
                }, 800);
            }
        }
        
        // Start typing after a short delay
        setTimeout(typeWriter, 800);
    }

    // ===== Typewriter Effect for Contact Title =====
    const contactType1 = document.getElementById('contact-typewriter-text1');
    const contactType2 = document.getElementById('contact-typewriter-text2');
    const contactCursor = document.querySelector('.contact-typewriter-cursor');
    const contactMouse = document.querySelector('.contact-cursor-wrapper');
    const contactSection = document.getElementById('contact');

    if (contactType1 && contactType2 && contactSection) {
        const text1 = "Let's build something";
        const text2 = "together";
        let char1 = 0;
        let char2 = 0;
        let contactTyped = false;

        const contactObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !contactTyped) {
                contactTyped = true;
                setTimeout(typeContact1, 500);
            }
        }, { threshold: 0.3 });

        contactObserver.observe(contactSection);

        function typeContact1() {
            if (char1 < text1.length) {
                contactType1.textContent += text1.charAt(char1);
                char1++;
                setTimeout(typeContact1, 80);
            } else {
                setTimeout(typeContact2, 100);
            }
        }

        function typeContact2() {
            if (char2 < text2.length) {
                contactType2.textContent += text2.charAt(char2);
                char2++;
                setTimeout(typeContact2, 80);
            } else {
                setTimeout(() => {
                    if (contactCursor) contactCursor.style.display = 'none';
                    if (contactMouse) {
                        contactMouse.style.opacity = '1';
                        contactMouse.style.transform = 'scale(1) rotate(-15deg)';
                    }
                }, 400);
            }
        }
    }

    // ===== Floating Motion for Decorative Elements =====
    const decoElements = document.querySelectorAll('.hero-deco');
    decoElements.forEach((el, i) => {
        let startTime = Date.now() + i * 1000;
        function floatDeco() {
            const elapsed = (Date.now() - startTime) / 1000;
            const x = Math.sin(elapsed * 0.7) * 8;
            const y = Math.cos(elapsed * 0.5) * 10;
            const rotate = Math.sin(elapsed * 0.3) * 15;
            el.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg)`;
            requestAnimationFrame(floatDeco);
        }
        floatDeco();
    });

    // ===== Work Cards Hover Effect =====
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
        });
    });

    // ===== Contact Icons Floating =====
    const contactIcons = document.querySelectorAll('.contact-icon-float');
    contactIcons.forEach((icon, i) => {
        let startTime = Date.now() + i * 800;
        function floatIcon() {
            const elapsed = (Date.now() - startTime) / 1000;
            const y = Math.sin(elapsed * 0.8) * 8;
            const x = Math.cos(elapsed * 0.6) * 4;
            icon.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(floatIcon);
        }
        floatIcon();
    });

    // ===== SVG Curve Path Drawing Animation =====
    const curvePaths = document.querySelectorAll('.curve-path');
    curvePaths.forEach(path => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        const curveObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    path.style.transition = 'stroke-dashoffset 2s ease-in-out';
                    path.style.strokeDashoffset = '0';
                    curveObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        curveObserver.observe(path.closest('.contact-curve-svg') || path);
    });

    // ===== Tool Icon Tilt on Hover =====
    const toolIconEls = document.querySelectorAll('.tool-icon');
    toolIconEls.forEach(icon => {
        icon.addEventListener('mousemove', (e) => {
            const rect = icon.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            icon.style.transform = `perspective(200px) rotateX(${-y * 0.5}deg) rotateY(${x * 0.5}deg) scale(1.1)`;
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = '';
        });
    });

    // ===== Parallax Effect on Hero Images =====
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (heroLeft && scrolled < window.innerHeight) {
            heroLeft.style.transform = `translateY(${scrolled * -0.08}px)`;
        }
        if (heroRight && scrolled < window.innerHeight) {
            heroRight.style.transform = `translateY(${scrolled * -0.05}px)`;
        }
    });

});
