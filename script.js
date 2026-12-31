// OrionX Interactive Neural Mesh Hero, Scroll Storytelling (GSAP) & Analytics
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Unified Event Tracking (dataLayer + GA4 + Meta Pixel)
    function trackEvent(eventName, params) {
        const payload = Object.assign({ page_path: window.location.pathname }, params || {});
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(Object.assign({ event: eventName }, payload));

        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, payload);
        }

        if (typeof window.fbq === 'function' && eventName === 'whatsapp_clicked') {
            window.fbq('track', 'Contact', { content_name: payload.cta_location || 'whatsapp' });
        }
    }

    function initAnalyticsTracking() {
        document.addEventListener('click', function (e) {
            const target = e.target.closest('a, button');
            if (!target) return;

            const trackType = target.getAttribute('data-track');
            const location = target.getAttribute('data-location') || 'page';
            const label = target.getAttribute('data-label') || (target.textContent || '').trim().slice(0, 60);
            const href = target.getAttribute('href') || '';

            if (href.includes('wa.me/')) {
                trackEvent('whatsapp_clicked', { cta_text: label, cta_location: location });
                return;
            }

            if (trackType) {
                trackEvent(trackType, {
                    cta_text: label,
                    cta_location: location,
                    destination_url: href || undefined
                });
            }
        });
    }

    // 2. Header elevation + Scroll Progress Bar
    function initHeaderAndProgress() {
        const header = document.getElementById('site-header');
        const progressBar = document.getElementById('scroll-progress-bar');

        function onScroll() {
            const y = window.scrollY || window.pageYOffset;
            if (header) {
                if (y > 16) header.classList.add('is-scrolled');
                else header.classList.remove('is-scrolled');
            }
            if (progressBar) {
                const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
                const progress = Math.min(1, Math.max(0, y / maxScroll));
                progressBar.style.transform = `scaleX(${progress})`;
            }
        }

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 3. Full-Screen High-Density Interactive Neural Mesh (OrionX Constellation)
    function initNeuralHeroBackground() {
        const hero = document.getElementById('hero');
        const canvas = document.getElementById('hero-bg-canvas');
        if (!hero || !canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = null;
        let isHeroVisible = true;

        const pointer = { x: -9999, y: -9999, active: false };
        const shockwaves = [];
        let nodes = [];

        function resizeCanvas() {
            const rect = hero.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function buildNodes() {
            // Higher density for richer interconnections and visual volume
            const count = width < 768 ? 78 : 155;
            nodes = [];
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: (Math.random() - 0.5) * 0.6,
                    r: 1.5 + Math.random() * 2.4,
                    bright: i % 4 === 0,
                    pulseOffset: Math.random() * Math.PI * 2
                });
            }
        }

        function draw(timeMs) {
            const t = (timeMs || 0) * 0.002;

            // Deep dark base with subtle warm depth glow
            ctx.fillStyle = '#07080C';
            ctx.fillRect(0, 0, width, height);

            const ambientGlow = ctx.createRadialGradient(
                width * 0.62, height * 0.48, 20,
                width * 0.62, height * 0.48, Math.max(width, height) * 0.65
            );
            ambientGlow.addColorStop(0, 'rgba(255, 87, 0, 0.13)');
            ambientGlow.addColorStop(0.5, 'rgba(255, 87, 0, 0.03)');
            ambientGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = ambientGlow;
            ctx.fillRect(0, 0, width, height);

            // Cursor radial energy glow
            if (pointer.active) {
                const cursorGlow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 340);
                cursorGlow.addColorStop(0, 'rgba(255, 105, 25, 0.28)');
                cursorGlow.addColorStop(0.45, 'rgba(255, 87, 0, 0.08)');
                cursorGlow.addColorStop(1, 'transparent');
                ctx.fillStyle = cursorGlow;
                ctx.fillRect(0, 0, width, height);
            }

            // Click shockwaves
            for (let s = shockwaves.length - 1; s >= 0; s--) {
                const sw = shockwaves[s];
                sw.r += 10;
                sw.alpha *= 0.94;
                if (sw.alpha < 0.02) {
                    shockwaves.splice(s, 1);
                    continue;
                }
                ctx.strokeStyle = `rgba(255, 125, 45, ${sw.alpha.toFixed(3)})`;
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
                ctx.stroke();
            }

            const linkDist = width < 768 ? 135 : 195;
            const mouseDist = 270;

            // Update physics
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];

                for (let s = 0; s < shockwaves.length; s++) {
                    const sw = shockwaves[s];
                    const dx = n.x - sw.x;
                    const dy = n.y - sw.y;
                    const d = Math.hypot(dx, dy);
                    if (Math.abs(d - sw.r) < 40 && d > 1) {
                        n.vx += (dx / d) * 0.5;
                        n.vy += (dy / d) * 0.5;
                    }
                }

                if (pointer.active) {
                    const dx = pointer.x - n.x;
                    const dy = pointer.y - n.y;
                    const d = Math.hypot(dx, dy);
                    if (d < mouseDist && d > 20) {
                        n.vx += (dx / d) * 0.04;
                        n.vy += (dy / d) * 0.04;
                    }
                }

                n.vx *= 0.988;
                n.vy *= 0.988;
                const speed = Math.hypot(n.vx, n.vy);
                if (speed < 0.25) {
                    n.vx += (Math.random() - 0.5) * 0.08;
                    n.vy += (Math.random() - 0.5) * 0.08;
                }

                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;
                n.x = Math.max(0, Math.min(width, n.x));
                n.y = Math.max(0, Math.min(height, n.y));
            }

            // Render dense luminous interconnections
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < linkDist) {
                        const strength = 1 - d / linkDist;
                        const alpha = strength * 0.6;
                        ctx.strokeStyle = (a.bright || b.bright)
                            ? `rgba(255, 138, 56, ${alpha.toFixed(3)})`
                            : `rgba(255, 87, 0, ${(alpha * 0.85).toFixed(3)})`;
                        ctx.lineWidth = strength > 0.65 ? 1.35 : 0.95;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }

                // Bright magnetic links to cursor
                if (pointer.active) {
                    const dm = Math.hypot(a.x - pointer.x, a.y - pointer.y);
                    if (dm < mouseDist) {
                        const strength = 1 - dm / mouseDist;
                        const alpha = strength * 0.95;
                        ctx.strokeStyle = `rgba(255, 175, 92, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }

                // Node glow & core
                const pulse = 1 + Math.sin(t + a.pulseOffset) * 0.2;
                if (a.bright) {
                    ctx.fillStyle = 'rgba(255, 110, 30, 0.24)';
                    ctx.beginPath();
                    ctx.arc(a.x, a.y, a.r * 2.8 * pulse, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.fillStyle = a.bright ? '#FFA252' : '#FF5700';
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r * pulse, 0, Math.PI * 2);
                ctx.fill();
            }

            if (!prefersReducedMotion && isHeroVisible && !document.hidden) {
                rafId = window.requestAnimationFrame(draw);
            } else {
                rafId = null;
            }
        }

        resizeCanvas();
        buildNodes();

        let resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                resizeCanvas();
                buildNodes();
            }, 150);
        }, { passive: true });

        document.addEventListener('visibilitychange', function () {
            if (!document.hidden && isHeroVisible && !rafId && !prefersReducedMotion) {
                rafId = window.requestAnimationFrame(draw);
            }
        });

        hero.addEventListener('mousemove', function (e) {
            const rect = hero.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active = true;
        }, { passive: true });

        hero.addEventListener('mouseleave', function () {
            pointer.active = false;
        });

        hero.addEventListener('click', function (e) {
            if (e.target.closest('a, button')) return;
            const rect = hero.getBoundingClientRect();
            shockwaves.push({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                r: 10,
                alpha: 0.95
            });
        });

        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver(function (entries) {
                isHeroVisible = entries[0].isIntersecting;
                if (isHeroVisible && !rafId && !prefersReducedMotion) {
                    rafId = window.requestAnimationFrame(draw);
                }
            }, { threshold: 0.05 });
            obs.observe(hero);
        }

        if (prefersReducedMotion) {
            draw(0);
        } else {
            rafId = window.requestAnimationFrame(draw);
        }
    }

    // 4. GSAP + ScrollTrigger: Bulletproof Progressive Assembly (never leaves elements hidden)
    function initScrollStorytelling() {
        if (prefersReducedMotion || typeof window.gsap === 'undefined') {
            return;
        }

        const gsap = window.gsap;
        const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
        if (hasScrollTrigger) {
            gsap.registerPlugin(window.ScrollTrigger);
        }

        // Hero entrance choreography
        gsap.fromTo('.hero-stagger',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out', clearProps: 'all' }
        );

        // Reliable IntersectionObserver + GSAP stagger (guarantees 100% visibility on fast scroll & lazy images)
        const groups = document.querySelectorAll('[data-stagger-group]');
        if ('IntersectionObserver' in window && groups.length) {
            const revealGroup = function (group) {
                if (group.dataset.revealed === 'true') return;
                group.dataset.revealed = 'true';
                const items = group.querySelectorAll('[data-stagger-item]');
                if (!items.length) return;
                gsap.fromTo(items,
                    { y: 28, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out', clearProps: 'all' }
                );
            };

            const groupObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                        revealGroup(entry.target);
                        groupObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.01, rootMargin: '60px 0px 60px 0px' });

            groups.forEach(function (group) {
                const rect = group.getBoundingClientRect();
                if (rect.top < window.innerHeight + 60) {
                    revealGroup(group);
                } else {
                    groupObserver.observe(group);
                }
            });
        }

        // Process section: line draws itself on scroll & lights up each step
        const processSection = document.getElementById('process');
        const processLine = document.getElementById('process-progress-line');
        const processSteps = document.querySelectorAll('.process-step-card');

        if (hasScrollTrigger && processSection && processLine) {
            gsap.to(processLine, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: processSection,
                    start: 'top 78%',
                    end: 'center 52%',
                    scrub: 0.5,
                    onUpdate: function (self) {
                        const progress = self.progress;
                        processSteps.forEach(function (step, idx) {
                            const threshold = (idx + 0.2) / processSteps.length;
                            step.classList.toggle('is-step-active', progress >= threshold);
                        });
                    }
                }
            });
        }

        // Animated counters in Authority section
        const counters = document.querySelectorAll('[data-counter]');
        if ('IntersectionObserver' in window && counters.length) {
            const counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    counterObserver.unobserve(el);
                    const target = parseFloat(el.getAttribute('data-counter'));
                    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
                    const suffix = el.getAttribute('data-suffix') || '';
                    const obj = { val: 0 };
                    gsap.to(obj, {
                        val: target,
                        duration: 1.3,
                        ease: 'power2.out',
                        onUpdate: function () {
                            el.textContent = obj.val.toFixed(decimals) + suffix;
                        }
                    });
                });
            }, { threshold: 0.1 });

            counters.forEach(function (el) {
                counterObserver.observe(el);
            });
        }

        if (hasScrollTrigger) {
            window.ScrollTrigger.refresh();
        }
    }

    // 5. Subtle 3D Tilt on Portfolio & Pillar cards
    function initTiltCards() {
        if (prefersReducedMotion || window.innerWidth < 1024) return;
        document.querySelectorAll('.tilt-card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }

    // 6. Hero Right Card: Interactive SaaS Deck (LLC Talk, PeekFood, Agenda123)
    function initHeroCardVariations() {
        const deckPanel = document.getElementById('hero-saas-deck');
        const deckBtns = document.querySelectorAll('[data-deck-idx]');
        if (!deckPanel || !deckBtns.length) return;

        const deckItems = [
            {
                title: 'LLC Talk',
                domain: 'llctalk.app',
                tag: 'Atendimento e IA',
                desc: 'Central omnichannel no WhatsApp, Instagram e telefone com funil e agente de IA.',
                img: 'imagens/saas_llctalk.webp',
                url: 'https://llctalk.app/'
            },
            {
                title: 'PeekFood',
                domain: 'peekfood.app',
                tag: 'Delivery e Gestão',
                desc: 'Cardápio digital próprio, pedidos no WhatsApp com IA e entregas no mapa sem comissão.',
                img: 'imagens/saas_peekfood.webp',
                url: 'https://peekfood.app/'
            },
            {
                title: 'Agenda123',
                domain: 'agenda123.com.br',
                tag: 'Agenda e Serviços',
                desc: 'Agenda online com página própria, lembretes no WhatsApp e link de pagamento.',
                img: 'imagens/saas_agenda123.webp',
                url: 'https://agenda123.com.br/'
            }
        ];

        let deckIdx = 0;
        let deckPaused = false;

        function setDeck(idx) {
            deckIdx = idx;
            const item = deckItems[idx];
            if (!item) return;
            document.getElementById('deck-img').src = item.img;
            document.getElementById('deck-domain').textContent = item.domain;
            document.getElementById('deck-tag').textContent = item.tag;
            document.getElementById('deck-title').textContent = item.title;
            document.getElementById('deck-desc').textContent = item.desc;
            document.getElementById('deck-link').href = item.url;

            deckBtns.forEach(function (b) {
                const active = parseInt(b.getAttribute('data-deck-idx'), 10) === idx;
                b.classList.toggle('bg-primary', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('bg-white/5', !active);
                b.classList.toggle('text-slate-300', !active);
            });
        }

        deckBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                setDeck(parseInt(btn.getAttribute('data-deck-idx'), 10));
            });
        });

        deckPanel.addEventListener('mouseenter', function () { deckPaused = true; });
        deckPanel.addEventListener('mouseleave', function () { deckPaused = false; });

        if (!prefersReducedMotion) {
            setInterval(function () {
                if (!deckPaused) {
                    setDeck((deckIdx + 1) % deckItems.length);
                }
            }, 4200);
        }
    }

    // 7. Mobile menu accessibility (Escape key)
    function initMobileMenuA11y() {
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            const menu = document.getElementById('mobile-menu');
            const btn = document.getElementById('mobile-menu-btn');
            if (menu && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                if (btn) {
                    btn.setAttribute('aria-expanded', 'false');
                    btn.focus();
                }
            }
        });
    }

    window.addEventListener('DOMContentLoaded', function () {
        initAnalyticsTracking();
        initHeaderAndProgress();
        initNeuralHeroBackground();
        initHeroCardVariations();
        initMobileMenuA11y();
        initTiltCards();
    });

    window.addEventListener('load', function () {
        initScrollStorytelling();
    });
})();
