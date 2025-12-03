document.addEventListener('DOMContentLoaded', () => {
    // 1. Enhanced Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, Math.random() * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Header Scroll Effect (Throttled)
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
        if (lastScrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    // 3. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');

            const icon = mobileMenuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                body.style.overflow = 'hidden';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                body.style.overflow = '';
            }
        });

        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                body.style.overflow = '';
            });
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                body.style.overflow = '';
            }
        });
    }

    // 4. Parallax Effect (Desktop Only)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        const blobs = document.querySelectorAll('.blob');
        let mouseX = 0;
        let mouseY = 0;
        let parallaxTicking = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX / window.innerWidth;
            mouseY = e.clientY / window.innerHeight;

            if (!parallaxTicking) {
                window.requestAnimationFrame(() => {
                    blobs.forEach((blob, index) => {
                        const speed = (index + 1) * 20;
                        const xOffset = (mouseX - 0.5) * speed;
                        const yOffset = (mouseY - 0.5) * speed;
                        blob.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
                    });
                    parallaxTicking = false;
                });
                parallaxTicking = true;
            }
        }, { passive: true });
    }

    // 5. Testimonial Carousel (Infinite Loop Logic)
    const track = document.querySelector('.testimonials-track');
    if (track) {
        const items = Array.from(track.children);
        // Clone items for seamless loop
        items.forEach(item => track.appendChild(item.cloneNode(true)));
        items.forEach(item => track.appendChild(item.cloneNode(true))); // Double clone for wide screens

        track.addEventListener('touchstart', () => {
            track.style.animationPlayState = 'paused';
        }, { passive: true });

        track.addEventListener('touchend', () => {
            track.style.animationPlayState = 'running';
        }, { passive: true });
    }

    // 6. iOS Large Title Scroll Effect (Mobile Only)
    const mainHeadline = document.querySelector('.main-headline');
    if (mainHeadline && window.innerWidth < 768) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            if (scrollPos > 0) {
                const opacity = 1 - (scrollPos / 300);
                const scale = 1 - (scrollPos / 1000);
                if (opacity >= 0) {
                    mainHeadline.style.opacity = opacity;
                    mainHeadline.style.transform = `scale(${scale}) translateY(${scrollPos * 0.5}px)`;
                }
            }
        }, { passive: true });
    }

    // 7. Button Magnetic Effect (Desktop Only)
    if (!isTouchDevice) {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const deltaX = (x - centerX) / 8;
                const deltaY = (y - centerY) / 8;

                btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }
});
