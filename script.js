/* ===================================
   HARSHIT SAHARAN — PORTFOLIO SCRIPT
   =================================== */

'use strict';

/* ── Ambient Canvas Particles ── */
(function initCanvas() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    const TEAL = 'rgba(0,212,200,';
    const ORANGE = 'rgba(255,124,42,';

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    function makeParticle() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.8 + .4,
            vx: (Math.random() - .5) * .25,
            vy: (Math.random() - .5) * .25,
            color: Math.random() > .5 ? TEAL : ORANGE,
            a: Math.random() * .4 + .05,
        };
    }

    function initParticles(n = 90) {
        particles = Array.from({ length: n }, makeParticle);
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        // Draw connection lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = particles[i].color + ((.12 * (1 - dist / 140)).toFixed(3)) + ')';
                    ctx.lineWidth = .5;
                    ctx.stroke();
                }
            }
        }

        // Draw particles
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.a + ')';
            ctx.fill();
        });
    }

    function update() {
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < -10 || p.x > W + 10) p.vx *= -1;
            if (p.y < -10 || p.y > H + 10) p.vy *= -1;
        });
    }

    function loop() {
        update();
        draw();
        requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => { resize(); initParticles(); });
    resize();
    initParticles();
    loop();
})();

/* ── Typewriter Effect ── */
(function initTypewriter() {
    const el = document.getElementById('typedRole');
    if (!el) return;

    const roles = [
        'BCA Student',
        'Aspiring Developer',
        'Web Enthusiast',
        'Creative Thinker',
        'Music Lover',
    ];

    let roleIdx = 0, charIdx = 0, deleting = false;

    // Add cursor span
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    el.parentNode.insertBefore(cursor, el.nextSibling);

    function type() {
        const current = roles[roleIdx];
        el.textContent = deleting
            ? current.slice(0, charIdx--)
            : current.slice(0, charIdx++);

        let delay = deleting ? 55 : 95;

        if (!deleting && charIdx > current.length) {
            delay = 1800;
            deleting = true;
        } else if (deleting && charIdx < 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            charIdx = 0;
            delay = 400;
        }
        setTimeout(type, delay);
    }

    setTimeout(type, 1200);
})();

/* ── Navbar Scroll Effect ── */
(function initNavbar() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    });
})();

/* ── Mobile Hamburger ── */
(function initHamburger() {
    const ham = document.getElementById('hamburger');
    const nav = document.getElementById('navbar');
    if (!ham || !nav) return;

    ham.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Close on nav link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });
})();

/* ── Smooth Active Nav Link Highlight ── */
(function initActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
})();

/* ── Scroll Reveal ── */
(function initReveal() {
    const items = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const delay = e.target.dataset.delay || 0;
                setTimeout(() => e.target.classList.add('visible'), parseInt(delay));
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    items.forEach(i => obs.observe(i));
})();

/* ── Skill Bars Animate ── */
(function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const target = e.target.dataset.width || '0';
                e.target.style.width = target + '%';
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.4 });
    bars.forEach(b => obs.observe(b));
})();

/* ── Mouse Parallax on Hero Photo ── */
(function initParallax() {
    const photo = document.getElementById('heroPhoto');
    if (!photo) return;

    document.addEventListener('mousemove', e => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        photo.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
    });
})();

/* ── Cursor Glow Follower ── */
(function initCursorGlow() {
    const glow = document.createElement('div');
    glow.style.cssText = `
    position:fixed; width:300px; height:300px; border-radius:50%;
    background:radial-gradient(circle, rgba(0,212,200,.06) 0%, transparent 70%);
    pointer-events:none; z-index:0; transition:transform .15s ease;
    transform:translate(-50%,-50%);
  `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
})();

/* ── Contact Form Handler ── */
(function initContactForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    const btn = document.getElementById('sendBtn');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        btn.textContent = 'Sending…';
        btn.disabled = true;

        setTimeout(() => {
            success.style.display = 'block';
            form.reset();
            btn.textContent = 'Send Message';
            btn.disabled = false;
            setTimeout(() => (success.style.display = 'none'), 4000);
        }, 1200);
    });
})();

/* ── Counter Animation for Stats ── */
(function initCounters() {
    const stats = document.querySelectorAll('.stat-num');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const el = e.target;
                const end = parseFloat(el.textContent);
                if (isNaN(end)) return;
                const suffix = el.textContent.replace(/[0-9.]/g, '');
                let start = 0;
                const step = end / 40;
                const interval = setInterval(() => {
                    start = Math.min(start + step, end);
                    el.textContent = (Number.isInteger(end) ? Math.round(start) : start.toFixed(1)) + suffix;
                    if (start >= end) clearInterval(interval);
                }, 25);
                obs.unobserve(el);
            }
        });
    }, { threshold: .5 });
    stats.forEach(s => obs.observe(s));
})();

/* ── Floating Geometric Tilt on Hover (Cards) ── */
document.querySelectorAll('.skill-card, .timeline-card, .info-item').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(600px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

console.log('%c🚀 Harshit Saharan Portfolio — Loaded', 'color:#00d4c8;font-size:14px;font-weight:700;');
