/* ============================================
   HAMDHI KUZHIMANTHI — PREMIUM INTERACTIVE LOGIC
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ===== SMOKE / PARTICLE CANVAS =====
    initSmokeCanvas();

    // ===== CUSTOM CURSOR =====
    initCursor();

    // ===== SCROLL PROGRESS =====
    initScrollProgress();

    // ===== STICKY HEADER =====
    initStickyHeader();

    // ===== PARALLAX HERO =====
    initHeroParallax();

    // ===== REVEAL ON SCROLL =====
    initReveal();

    // ===== MOBILE MENU =====
    initMobileMenu();

    // ===== MENU TABS =====
    initMenuTabs();

    // ===== MARQUEE PAUSE ON HOVER =====
    initMarquee();

    // ===== GALLERY TILT =====
    initGalleryTilt();

    // ===== SMOOTH MOBILE SCROLL =====
    initSmoothLinks();

});

/* ──────────────────────────────────────────
   SMOKE CANVAS
   ────────────────────────────────────────── */
function initSmokeCanvas() {
    const canvas = document.getElementById('smoke-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    let W, H;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createParticle() {
        return {
            x: Math.random() * W,
            y: H + 20,
            size: 60 + Math.random() * 120,
            speedY: 0.2 + Math.random() * 0.5,
            speedX: (Math.random() - 0.5) * 0.3,
            alpha: 0,
            targetAlpha: 0.04 + Math.random() * 0.04,
            fadeState: 'in',
            life: 0,
            maxLife: 400 + Math.random() * 300
        };
    }

    for (let i = 0; i < 10; i++) {
        const p = createParticle();
        p.y = Math.random() * H;
        p.life = Math.random() * p.maxLife;
        particles.push(p);
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p, i) => {
            p.life++;
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.fadeState === 'in') {
                p.alpha = Math.min(p.alpha + 0.0008, p.targetAlpha);
                if (p.alpha >= p.targetAlpha) p.fadeState = 'hold';
            }
            if (p.life > p.maxLife * 0.7) {
                p.alpha -= 0.0005;
            }

            if (p.alpha <= 0 || p.y < -p.size) {
                particles[i] = createParticle();
                return;
            }

            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            grad.addColorStop(0, `rgba(201,168,76,${p.alpha})`);
            grad.addColorStop(0.5, `rgba(10,36,32,${p.alpha * 0.5})`);
            grad.addColorStop(1, 'rgba(4,16,14,0)');

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
        });

        while (particles.length < 10) {
            particles.push(createParticle());
        }
        requestAnimationFrame(draw);
    }
    draw();
}

/* ──────────────────────────────────────────
   CUSTOM CURSOR
   ────────────────────────────────────────── */
function initCursor() {
    const ring = document.querySelector('.cursor-ring');
    const dot = document.querySelector('.cursor-dot');
    if (!ring || !dot) return;

    let rX = 0, rY = 0, dX = 0, dY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', e => {
        targetX = e.clientX;
        targetY = e.clientY;
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
    });

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animateCursor() {
        rX = lerp(rX, targetX, 0.12);
        rY = lerp(rY, targetY, 0.12);
        ring.style.left = rX + 'px';
        ring.style.top = rY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .menu-card, .gal-item, .tab-pill, .feat-card, .review-card').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // Hide cursor on touch
    document.addEventListener('touchstart', () => {
        ring.style.display = 'none';
        dot.style.display = 'none';
    });
}

/* ──────────────────────────────────────────
   SCROLL PROGRESS
   ────────────────────────────────────────── */
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        bar.style.width = pct + '%';
    }, { passive: true });
}

/* ──────────────────────────────────────────
   STICKY HEADER
   ────────────────────────────────────────── */
function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });
}

/* ──────────────────────────────────────────
   HERO PARALLAX
   ────────────────────────────────────────── */
function initHeroParallax() {
    const heroImg = document.getElementById('hero-img');
    if (!heroImg) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scroll = window.pageYOffset;
                const vh = window.innerHeight;
                if (scroll < vh) {
                    const progress = scroll / vh;
                    heroImg.style.transform = `scale(1.08) translateY(${progress * 60}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ──────────────────────────────────────────
   REVEAL ON SCROLL
   ────────────────────────────────────────── */
function initReveal() {
    const opts = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                // Stagger siblings inside same parent
                const siblings = [...(el.parentElement?.querySelectorAll('.reveal, .reveal-delay') || [])];
                const siblIdx = siblings.indexOf(el);
                setTimeout(() => {
                    el.classList.add('visible');
                }, siblIdx * 80);
                obs.unobserve(el);
            }
        });
    }, opts);

    document.querySelectorAll('.reveal, .reveal-delay').forEach(el => obs.observe(el));
}

/* ──────────────────────────────────────────
   MOBILE MENU
   ────────────────────────────────────────── */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const overlay = document.getElementById('mobile-overlay');
    const closeBtn = document.getElementById('mobile-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav a, .mobile-call-btn');

    if (!hamburger || !overlay) return;

    function openMenu() {
        overlay.classList.add('open');
        hamburger.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
        overlay.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        overlay.classList.contains('open') ? closeMenu() : openMenu();
    });
    closeBtn?.addEventListener('click', closeMenu);
    mobileLinks.forEach(l => l.addEventListener('click', closeMenu));

    // Close on background click
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeMenu();
    });
}

/* ──────────────────────────────────────────
   MENU TABS
   ────────────────────────────────────────── */
function initMenuTabs() {
    const pills = document.querySelectorAll('.tab-pill');
    const panes = document.querySelectorAll('.tab-pane');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const tabId = 'tab-' + pill.dataset.tab;
            
            pills.forEach(p => p.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));
            
            pill.classList.add('active');
            const target = document.getElementById(tabId);
            if (target) {
                target.classList.add('active');
                // Re-trigger reveals inside the new tab
                target.querySelectorAll('.reveal').forEach(el => {
                    el.classList.remove('visible');
                    setTimeout(() => el.classList.add('visible'), 50);
                });
            }
        });
    });
}

/* ──────────────────────────────────────────
   MARQUEE HOVER PAUSE
   ────────────────────────────────────────── */
function initMarquee() {
    const strip = document.querySelector('.marquee-strip');
    const track = document.querySelector('.marquee-track');
    if (!strip || !track) return;

    strip.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });
    strip.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });
}

/* ──────────────────────────────────────────
   GALLERY TILT EFFECT (subtle 3D on hover)
   ────────────────────────────────────────── */
function initGalleryTilt() {
    const items = document.querySelectorAll('.gal-item');
    if (window.matchMedia('(hover: none)').matches) return;

    items.forEach(item => {
        item.addEventListener('mousemove', e => {
            const rect = item.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            item.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) scale(1.02)`;
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

/* ──────────────────────────────────────────
   SMOOTH SCROLL ANCHOR LINKS
   ────────────────────────────────────────── */
function initSmoothLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 90;
                const top = target.getBoundingClientRect().top + window.pageYOffset - headerH;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

/* ──────────────────────────────────────────
   NUMBER COUNTER ANIMATION (stat badge)
   ────────────────────────────────────────── */
function animateCounter(el, target, duration = 1500) {
    const start = performance.now();
    const update = (time) => {
        const elapsed = time - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.round(ease * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target + '+';
    };
    requestAnimationFrame(update);
}

const statEl = document.querySelector('.stat-num');
if (statEl) {
    const counterObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(statEl, 600);
                counterObs.disconnect();
            }
        });
    }, { threshold: 0.5 });
    counterObs.observe(statEl);
}

/* ──────────────────────────────────────────
   STICKY MOBILE BAR — hide when at top
   ────────────────────────────────────────── */
const mobileBar = document.getElementById('sticky-mobile');
if (mobileBar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY < 200) {
            mobileBar.style.transform = 'translateY(100%)';
        } else {
            mobileBar.style.transform = 'translateY(0)';
        }
    }, { passive: true });
    mobileBar.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1)';
    mobileBar.style.transform = 'translateY(100%)';
}
