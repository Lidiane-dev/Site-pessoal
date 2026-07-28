/* ============================================================
   Lidiane Silva — Interactions
   Custom cursor, scroll reveal, mobile menu, counters, parallax
   ============================================================ */

(() => {
    'use strict';

    // ---------- Cursor glow ----------
    const glow = document.querySelector('.cursor-glow');
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const updateGlow = () => {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;
        if (glow) {
            glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
        }
        requestAnimationFrame(updateGlow);
    };

    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    }, { passive: true });

    if (glow) {
        requestAnimationFrame(updateGlow);
    }

    // Hide glow on touch / leave
    window.addEventListener('mouseleave', () => {
        if (glow) glow.style.opacity = '0';
    });
    window.addEventListener('mouseenter', () => {
        if (glow) glow.style.opacity = '1';
    });

    // ---------- Skill card pointer glow ----------
    document.querySelectorAll('.skill-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mx', `${x}%`);
            card.style.setProperty('--my', `${y}%`);
        });
    });

    // ---------- Header scroll state ----------
    const header = document.querySelector('.header');
    const onScroll = () => {
        if (window.scrollY > 24) {
            header?.classList.add('is-scrolled');
        } else {
            header?.classList.remove('is-scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Mobile menu ----------
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    const closeMobileMenu = () => {
        navToggle?.classList.remove('is-open');
        mobileMenu?.classList.remove('is-open');
        mobileMenu?.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    navToggle?.addEventListener('click', () => {
        const isOpen = mobileMenu?.classList.toggle('is-open');
        navToggle.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            mobileMenu.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        } else {
            closeMobileMenu();
        }
    });

    mobileMenu?.querySelectorAll('a').forEach((a) =>
        a.addEventListener('click', closeMobileMenu)
    );

    // Close mobile menu on ESC for accessibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
            closeMobileMenu();
        }
    });

    // ---------- Reveal on scroll ----------
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
        );
        revealEls.forEach((el) => io.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // ---------- Animated stat counters ----------
    const stats = document.querySelectorAll('.stat__number');
    let statsAnimated = false;

    const animateCount = (el) => {
        const target = parseInt(el.dataset.count || '0', 10);
        const duration = 1500;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.floor(target * eased));
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = String(target);
        };
        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !statsAnimated) {
                        statsAnimated = true;
                        stats.forEach(animateCount);
                        statsObserver.disconnect();
                    }
                });
            },
            { threshold: 0.4 }
        );
        const statsHolder = document.querySelector('.about__stats');
        if (statsHolder) statsObserver.observe(statsHolder);
    } else {
        stats.forEach((el) => {
            el.textContent = el.dataset.count || '0';
        });
    }

    // ---------- Year ----------
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ---------- Subtle parallax for hero floating cards ----------
    // Use CSS `translate` property so it composes with the float keyframes
    // (which animate `transform`) instead of overriding them.
    // Skip entirely when the user prefers reduced motion.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = document.querySelectorAll('.float-card');
    const supportsTranslateProp = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('translate', '0 0');

    if (supportsTranslateProp && !prefersReducedMotion) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            cards.forEach((c, i) => {
                const depth = (i + 1) * 6;
                c.style.translate = `${(x * depth).toFixed(2)}px ${(y * depth).toFixed(2)}px`;
            });
        }, { passive: true });
    }
})();
