/* =====================================================
   VRIETH PAUL — FUTURISTIC DIGITAL JUNGLE PORTFOLIO
   MODULAR ARCHITECTURE:
   1. Theme System (Dark, Light, Christmas)
   2. Realistic Christmas String Lights Engine
   3. Ambient Canvas (Spores, Jungle Leaves, Snow, Fireworks)
   4. Interactive Jungle Monkey Companion
   5. 3D Card Tilt & Interactive Cursor
   6. Project Modals & In-Card Carousels
   7. Education Modal & School Gallery
   8. Navigation & Contact Form
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       1. SYSTEM BOOT INTRO & LOADER
    ================================================= */
    const pageLoader = document.getElementById("pageLoader");
    const bootLines = document.querySelectorAll(".boot-line");
    const bootProgressBar = document.getElementById("bootProgressBar");
    const bootSkipBtn = document.getElementById("bootSkipBtn");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasSeenBoot = sessionStorage.getItem("vp_boot_seen");

    function finishBoot() {
        if (!pageLoader) return;
        sessionStorage.setItem("vp_boot_seen", "true");
        pageLoader.classList.add("loaded");
    }

    if (prefersReducedMotion || hasSeenBoot) {
        // Instant bypass if user prefers reduced motion or already booted in this session
        if (pageLoader) pageLoader.classList.add("loaded");
    } else {
        // Run futuristic boot sequence
        let step = 0;
        const totalSteps = bootLines.length;

        function runBootStep() {
            if (step < totalSteps) {
                bootLines[step].classList.add("revealed");
                step++;
                if (bootProgressBar) {
                    bootProgressBar.style.width = `${Math.round((step / totalSteps) * 100)}%`;
                }
                setTimeout(runBootStep, 220);
            } else {
                setTimeout(finishBoot, 450);
            }
        }

        setTimeout(runBootStep, 250);

        if (bootSkipBtn) {
            bootSkipBtn.addEventListener("click", finishBoot);
        }
        if (pageLoader) {
            pageLoader.addEventListener("click", (e) => {
                if (e.target === pageLoader || e.target.closest("#bootConsole")) {
                    finishBoot();
                }
            });
        }
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && pageLoader && !pageLoader.classList.contains("loaded")) {
                finishBoot();
            }
        });
    }

    /* =================================================
       2. THEME SYSTEM (3-WAY: DARK -> LIGHT -> CHRISTMAS)
    ================================================= */
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;
    const themeLabel = document.getElementById("themeLabel");

    const THEMES = ["dark", "light", "christmas"];
    let currentThemeIndex = 0;

    const savedTheme = localStorage.getItem("vp-theme") || "dark";
    if (THEMES.includes(savedTheme)) {
        currentThemeIndex = THEMES.indexOf(savedTheme);
    }

    function applyTheme(themeName) {
        document.body.classList.remove("theme-dark", "theme-light", "theme-christmas");
        document.body.classList.add(`theme-${themeName}`);
        localStorage.setItem("vp-theme", themeName);

        if (themeIcon && themeLabel) {
            if (themeName === "dark") {
                themeIcon.textContent = "☼";
                themeLabel.textContent = "DARK";
                themeToggle.setAttribute("aria-label", "Current theme: Dark. Click to switch to Light");
            } else if (themeName === "light") {
                themeIcon.textContent = "☾";
                themeLabel.textContent = "LIGHT";
                themeToggle.setAttribute("aria-label", "Current theme: Light. Click to switch to Christmas");
            } else if (themeName === "christmas") {
                themeIcon.textContent = "🎄";
                themeLabel.textContent = "XMAS";
                themeToggle.setAttribute("aria-label", "Current theme: Christmas. Click to switch to Dark");
            }
        }

        // Notify ambient canvas engine of theme mode
        if (window.ambientCanvasEngine) {
            window.ambientCanvasEngine.setTheme(themeName);
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
            applyTheme(THEMES[currentThemeIndex]);
        });
    }

    /* =================================================
       3. REALISTIC PHYSICAL CHRISTMAS STRING LIGHTS BUILDER
    ================================================= */
    function buildRealisticStringLights() {
        const stringContainers = document.querySelectorAll(".xmas-string");
        const bulbColors = ["red", "green", "blue", "yellow", "white", "orange"];

        stringContainers.forEach(container => {
            // Check if already populated
            if (container.querySelector(".xmas-bulbs-container")) return;

            const isMini = container.classList.contains("xmas-string-mini");
            const isTop = container.classList.contains("xmas-string-top");
            const bulbCount = isMini ? 4 : (isTop ? 10 : 7);

            // 1. Create SVG dark twisted wire line with natural festooned catenary dips
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute("class", "xmas-wire-svg");
            svg.setAttribute("viewBox", "0 0 1000 40");
            svg.setAttribute("preserveAspectRatio", "none");

            let pathD = "M 0 6 ";
            const step = 1000 / bulbCount;

            for (let i = 0; i < bulbCount; i++) {
                const startX = i * step;
                const endX = (i + 1) * step;
                const midX = (startX + endX) / 2;
                // create realistic gentle sag between bulb anchor points
                pathD += `Q ${midX} 22, ${endX} 8 `;
            }

            const path = document.createElementNS(svgNS, "path");
            path.setAttribute("class", "xmas-wire-path");
            path.setAttribute("d", pathD);

            const coil = document.createElementNS(svgNS, "path");
            coil.setAttribute("class", "xmas-wire-coil");
            coil.setAttribute("d", pathD);

            svg.appendChild(path);
            svg.appendChild(coil);
            container.appendChild(svg);

            // 2. Create physical bulbs with sockets and individual color chasing
            const bulbsContainer = document.createElement("div");
            bulbsContainer.className = "xmas-bulbs-container";

            for (let i = 0; i < bulbCount; i++) {
                const bulbUnit = document.createElement("div");
                const color = bulbColors[i % bulbColors.length];
                bulbUnit.className = `xmas-bulb-unit bulb-color-${color}`;

                // Randomize natural slight rotation and delay
                const delay = (i * 0.35).toFixed(2);
                bulbUnit.style.animationDelay = `${delay}s`;

                // Socket collar
                const socket = document.createElement("div");
                socket.className = "xmas-socket";

                // Teardrop bulb
                const bulb = document.createElement("div");
                bulb.className = "xmas-bulb";
                bulb.style.animationDelay = `${delay}s`;

                // Light spill
                const spill = document.createElement("div");
                spill.className = "xmas-light-spill";

                bulbUnit.appendChild(socket);
                bulbUnit.appendChild(bulb);
                bulbUnit.appendChild(spill);
                bulbsContainer.appendChild(bulbUnit);
            }

            container.appendChild(bulbsContainer);
        });
    }

    buildRealisticStringLights();
    applyTheme(THEMES[currentThemeIndex]);

    /* =================================================
       4. AMBIENT CANVAS (JUNGLE SPORES, LEAVES, SNOW, FIREWORKS)
    ================================================= */
    const canvas = document.getElementById("ambientCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = 0;
        let height = 0;
        let theme = THEMES[currentThemeIndex];

        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas, { passive: true });

        // Particles System
        const spores = [];
        const leaves = [];
        const snowflakes = [];
        const fireworks = [];

        // Pre-populate Spores (Bioluminescent Fireflies)
        const sporeCount = 35;
        for (let i = 0; i < sporeCount; i++) {
            spores.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2 + 1,
                vx: (Math.random() - 0.5) * 0.4,
                vy: -(Math.random() * 0.5 + 0.2),
                alpha: Math.random() * 0.6 + 0.2,
                color: Math.random() > 0.4 ? "0, 229, 255" : "0, 240, 118",
                pulse: Math.random() * Math.PI * 2
            });
        }

        // Pre-populate Floating Jungle Leaves
        const leafCount = 14;
        for (let i = 0; i < leafCount; i++) {
            leaves.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 12 + 8,
                vx: Math.random() * 0.6 + 0.3,
                vy: Math.random() * 0.7 + 0.4,
                angle: Math.random() * Math.PI * 2,
                vAngle: (Math.random() - 0.5) * 0.02,
                alpha: Math.random() * 0.35 + 0.15
            });
        }

        // Pre-populate Snowflakes (for Christmas theme)
        const snowCount = 65;
        for (let i = 0; i < snowCount; i++) {
            snowflakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2.8 + 1,
                vy: Math.random() * 1.4 + 0.7,
                vx: Math.random() * 0.6 - 0.3,
                alpha: Math.random() * 0.6 + 0.3,
                swing: Math.random() * Math.PI * 2
            });
        }

        // Firework Spawner
        let lastFireworkTime = 0;
        function createFirework(x, y) {
            const now = Date.now();
            if (now - lastFireworkTime < 120) return; // Cooldown limit
            lastFireworkTime = now;

            const particleCount = 32;
            const colors = [
                "#ff204e", "#00d659", "#ffd700", "#00e5ff", "#ffffff", "#ff8800"
            ];
            const color = colors[Math.floor(Math.random() * colors.length)];

            for (let i = 0; i < particleCount; i++) {
                if (fireworks.length >= 140) fireworks.shift(); // Hard pool limit for 60fps
                const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.2;
                const speed = Math.random() * 4.5 + 2;
                fireworks.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    color,
                    alpha: 1,
                    decay: Math.random() * 0.022 + 0.015,
                    size: Math.random() * 2.6 + 1.2
                });
            }
        }

        // Click-to-Fireworks (Christmas mode only)
        window.addEventListener("click", (e) => {
            if (theme === "christmas") {
                // Don't trigger if clicking navigation links or modal controls
                if (e.target.closest("button, a, input, textarea, .modal-box")) return;
                createFirework(e.clientX, e.clientY);
            }
        });

        // Animation Loop
        let animationId;
        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            if (theme === "christmas") {
                // Draw Falling Snow
                ctx.fillStyle = "#ffffff";
                for (let i = 0; i < snowflakes.length; i++) {
                    const s = snowflakes[i];
                    s.y += s.vy;
                    s.swing += 0.02;
                    s.x += Math.sin(s.swing) * 0.6 + s.vx;

                    if (s.y > height) {
                        s.y = -10;
                        s.x = Math.random() * width;
                    }
                    if (s.x > width) s.x = 0;
                    if (s.x < 0) s.x = width;

                    ctx.save();
                    ctx.globalAlpha = s.alpha;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }

                // Draw Fireworks Particles
                for (let i = fireworks.length - 1; i >= 0; i--) {
                    const p = fireworks[i];
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.08; // Gravity
                    p.vx *= 0.98; // Air drag
                    p.alpha -= p.decay;

                    if (p.alpha <= 0) {
                        fireworks.splice(i, 1);
                        continue;
                    }

                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.shadowColor = p.color;
                    ctx.shadowBlur = 6;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            } else {
                // Draw Bioluminescent Spores
                for (let i = 0; i < spores.length; i++) {
                    const sp = spores[i];
                    sp.y += sp.vy;
                    sp.x += sp.vx;
                    sp.pulse += 0.03;

                    if (sp.y < -10) {
                        sp.y = height + 10;
                        sp.x = Math.random() * width;
                    }
                    if (sp.x > width) sp.x = 0;
                    if (sp.x < 0) sp.x = width;

                    const pulseAlpha = sp.alpha * (0.6 + 0.4 * Math.sin(sp.pulse));
                    ctx.save();
                    ctx.globalAlpha = pulseAlpha;
                    ctx.fillStyle = `rgb(${sp.color})`;
                    ctx.shadowColor = `rgb(${sp.color})`;
                    ctx.shadowBlur = 10;
                    ctx.beginPath();
                    ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }

                // Draw Floating Jungle Leaves
                for (let i = 0; i < leaves.length; i++) {
                    const lf = leaves[i];
                    lf.x += lf.vx;
                    lf.y += lf.vy;
                    lf.angle += lf.vAngle;

                    if (lf.y > height + 20) {
                        lf.y = -20;
                        lf.x = Math.random() * width;
                    }
                    if (lf.x > width + 20) lf.x = -20;

                    ctx.save();
                    ctx.translate(lf.x, lf.y);
                    ctx.rotate(lf.angle);
                    ctx.globalAlpha = lf.alpha;
                    ctx.fillStyle = theme === "light" ? "#108544" : "#00f076";

                    // Stylized leaf shape
                    ctx.beginPath();
                    ctx.moveTo(0, -lf.size);
                    ctx.quadraticCurveTo(lf.size * 0.7, 0, 0, lf.size);
                    ctx.quadraticCurveTo(-lf.size * 0.7, 0, 0, -lf.size);
                    ctx.fill();
                    ctx.restore();
                }
            }

            animationId = requestAnimationFrame(animateCanvas);
        }

        // Start Loop
        animateCanvas();

        // Pause loop if tab inactive to save student laptop battery
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                animateCanvas();
            }
        });

        // Expose theme switcher to engine
        window.ambientCanvasEngine = {
            setTheme: (newTheme) => {
                theme = newTheme;
            }
        };
    }

    /* =================================================
       5. SIGNATURE INTERACTIVE JUNGLE MONKEY GUIDE
    ================================================= */
    const monkeyEntity = document.getElementById("jungleMonkey");
    const monkeySpeech = document.getElementById("monkeySpeech");
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    let monkeySpeechTimeout = null;
    let monkeyTravelTimeout = null;
    let isMonkeyMoving = false;

    function showMonkeySpeech(text, duration = 3000) {
        if (!monkeySpeech) return;
        monkeySpeech.querySelector("span").textContent = text;
        monkeySpeech.classList.add("visible");
        clearTimeout(monkeySpeechTimeout);
        monkeySpeechTimeout = setTimeout(() => {
            monkeySpeech.classList.remove("visible");
        }, duration);
    }

    // Move monkey along its vine to match targeted section
    function moveMonkeyToSection(sectionId) {
        if (!monkeyEntity) return;
        const targetSection = document.getElementById(sectionId);
        if (!targetSection) return;

        const sectionRect = targetSection.getBoundingClientRect();
        // Position monkey smoothly in view alongside section header
        const targetY = Math.max(90, Math.min(window.innerHeight - 170, sectionRect.top + 25));

        // Start travel animation
        isMonkeyMoving = true;
        monkeyEntity.classList.add("is-traveling");
        monkeyEntity.classList.remove("is-settled", "looking-left", "looking-right");
        monkeyEntity.style.setProperty("--monkey-y", `${Math.round(targetY)}px`);

        clearTimeout(monkeyTravelTimeout);
        monkeyTravelTimeout = setTimeout(() => {
            monkeyEntity.classList.remove("is-traveling");
            monkeyEntity.classList.add("is-settled");
            isMonkeyMoving = false;

            setTimeout(() => {
                monkeyEntity.classList.remove("is-settled");
            }, 600);
        }, 850);

        // Contextual speech response
        const messages = {
            home: "Welcome to my digital portfolio! 🌿",
            about: "Meet Vrieth Paul! 🌴",
            skills: "High-tech tools & stack! ⚡",
            projects: "Check out the creations! 🚀",
            experience: "Work & OJT journey! 💼",
            education: "Academic milestones! 🎓",
            contact: "Let's connect together! 💬"
        };

        if (messages[sectionId]) {
            showMonkeySpeech(messages[sectionId], 2800);
        }
    }

    // Periodic organic idle behaviors (looking around, tail wag, micro-hop)
    if (monkeyEntity && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(() => {
            if (isMonkeyMoving) return;
            const rand = Math.random();

            if (rand < 0.3) {
                // Look left
                monkeyEntity.classList.add("looking-left");
                setTimeout(() => monkeyEntity.classList.remove("looking-left"), 1800);
            } else if (rand < 0.6) {
                // Look right
                monkeyEntity.classList.add("looking-right");
                setTimeout(() => monkeyEntity.classList.remove("looking-right"), 1800);
            } else if (rand < 0.8) {
                // Subtle branch shift
                const currentY = parseInt(getComputedStyle(monkeyEntity).getPropertyValue("--monkey-y")) || 140;
                const shiftY = currentY + (Math.random() > 0.5 ? 8 : -8);
                monkeyEntity.style.setProperty("--monkey-y", `${shiftY}px`);
            }
        }, 6500);
    }

    // Monkey click interaction (playful hop & cheerful phrase)
    if (monkeyEntity) {
        monkeyEntity.addEventListener("click", () => {
            const cheers = [
                "Enjoying the jungle? 🍌",
                "Built with passion! 🌿",
                "Happy coding! 💻",
                "Exploring with you! 🐒",
                "Ready to innovate! ⚡"
            ];
            const cheer = cheers[Math.floor(Math.random() * cheers.length)];
            showMonkeySpeech(cheer, 2500);

            // Celebratory hop
            monkeyEntity.style.transform = `translateY(calc(var(--monkey-y, 0px) - 18px)) scale(1.08)`;
            setTimeout(() => {
                monkeyEntity.style.transform = `translateY(var(--monkey-y, 0px)) scale(1)`;
            }, 300);
        });
    }

    /* =================================================
       6. 3D CARD SPOTLIGHT & PERSPECTIVE TILT
    ================================================= */
    const cursorGlow = document.querySelector(".cursor-glow");
    const cursorDot = document.querySelector(".cursor-dot");

    window.addEventListener("mousemove", (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }
        if (cursorDot) {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        }
    }, { passive: true });

    const cards3D = document.querySelectorAll(".card-3d");
    cards3D.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Perspective tilt
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
            card.style.setProperty("--card-mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
            card.style.setProperty("--card-mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
            card.style.setProperty("--card-mouse-x", "50%");
            card.style.setProperty("--card-mouse-y", "30%");
        });
    });

    /* =================================================
       7. SCROLL REVEAL & JUNGLE TRAIL HUD
    ================================================= */
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Interactive Jungle Trail HUD Elements
    const trailNodes = document.querySelectorAll(".trail-node");
    const trailTrackFill = document.getElementById("trailTrackFill");

    function updateTrailHUD(activeId) {
        let activeIdx = -1;
        trailNodes.forEach((node, idx) => {
            const isMatch = node.dataset.target === activeId;
            node.classList.toggle("active", isMatch);
            if (isMatch) activeIdx = idx;
        });

        if (trailTrackFill && activeIdx >= 0) {
            const percent = (activeIdx / Math.max(1, trailNodes.length - 1)) * 100;
            trailTrackFill.style.height = `${percent}%`;
        }
    }

    // Trail HUD click to smooth scroll and coordinate monkey guide
    trailNodes.forEach(node => {
        node.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = node.dataset.target;
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: "smooth" });
                updateTrailHUD(targetId);
                moveMonkeyToSection(targetId);
            }
        });
    });

    // Active Navigation & Monkey Wayfinding
    const navLinks = document.querySelectorAll(".nav-links a");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
                updateTrailHUD(id);
                moveMonkeyToSection(id);
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(sec => sectionObserver.observe(sec));

    // Nav Click Listener
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");
            if (href && href.startsWith("#")) {
                const targetId = href.substring(1);
                updateTrailHUD(targetId);
                moveMonkeyToSection(targetId);
            }
            // Close mobile menu if open
            const navLinksContainer = document.getElementById("navLinks");
            const menuToggle = document.getElementById("menuToggle");
            if (navLinksContainer) navLinksContainer.classList.remove("mobile-open");
            if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinksContainer = document.getElementById("navLinks");
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinksContainer.classList.toggle("mobile-open");
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }

    /* =================================================
       8. MODAL HELPERS
    ================================================= */
    function openModal(modal) {
        if (!modal) return;
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    const projectModal = document.getElementById("projectModal");
    const educationModal = document.getElementById("educationModal");

    /* =================================================
       9. PROJECT CARDS PREVIEW CAROUSEL
    ================================================= */
    const projectCards = document.querySelectorAll(".project-card:not(.coming-soon)");

    projectCards.forEach(card => {
        const slides = card.querySelectorAll(".project-slide");
        const dotsContainer = card.querySelector(".project-card-dots");

        if (!slides.length) return;

        let currentSlide = 0;
        let timer = null;

        if (dotsContainer) {
            slides.forEach((_, index) => {
                const dot = document.createElement("span");
                dot.className = "project-card-dot" + (index === 0 ? " active" : "");
                dot.addEventListener("click", (e) => {
                    e.stopPropagation();
                    showCardSlide(index);
                });
                dotsContainer.appendChild(dot);
            });
        }

        function showCardSlide(index) {
            currentSlide = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === currentSlide);
            });
            const dots = card.querySelectorAll(".project-card-dot");
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentSlide);
            });
        }

        function startCarousel() {
            if (slides.length <= 1) return;
            stopCarousel();
            timer = setInterval(() => {
                showCardSlide(currentSlide + 1);
            }, 3500);
        }

        function stopCarousel() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        startCarousel();

        card.addEventListener("mouseenter", stopCarousel);
        card.addEventListener("mouseleave", startCarousel);

        // Open Modal on card click (unless clicking direct link)
        card.addEventListener("click", (e) => {
            if (e.target.closest(".direct-link") || e.target.closest(".project-card-dots")) return;
            openProjectModal(card);
        });

        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                if (e.target.closest(".direct-link")) return;
                e.preventDefault();
                openProjectModal(card);
            }
        });
    });

    /* =================================================
       10. PROJECT MODAL (CAROUSEL & DATA POPULATION)
    ================================================= */
    const projectModalImage = document.getElementById("projectModalImage");
    const projectImageLink = document.getElementById("projectImageLink");
    const projectModalType = document.getElementById("projectModalType");
    const projectModalTitle = document.getElementById("projectModalTitle");
    const projectModalDescription = document.getElementById("projectModalDescription");
    const projectModalTech = document.getElementById("projectModalTech");
    const projectVisit = document.getElementById("projectVisit");
    const projectPrev = document.getElementById("projectPrev");
    const projectNext = document.getElementById("projectNext");
    const galleryCounter = document.getElementById("galleryCounter");
    const projectGalleryDots = document.getElementById("projectGalleryDots");

    let projectImages = [];
    let projectIndex = 0;
    let projectTimer = null;
    let currentProjectLink = "#";

    function openProjectModal(card) {
        if (!projectModal) return;

        const title = card.dataset.title || "Project";
        const type = card.dataset.type || "PROJECT";
        const description = card.dataset.description || "";
        const tech = card.dataset.tech || "";
        const link = card.dataset.link || "#";

        projectImages = (card.dataset.images || "")
            .split(",")
            .map(img => img.trim())
            .filter(Boolean);

        projectIndex = 0;
        currentProjectLink = link;

        if (projectModalTitle) projectModalTitle.textContent = title;
        if (projectModalType) projectModalType.textContent = type;
        if (projectModalDescription) projectModalDescription.textContent = description;

        if (projectModalTech) {
            projectModalTech.innerHTML = "";
            tech.split(",").map(item => item.trim()).filter(Boolean).forEach(item => {
                const badge = document.createElement("span");
                badge.textContent = item;
                projectModalTech.appendChild(badge);
            });
        }

        if (projectVisit) {
            projectVisit.href = link;
            if (!link || link === "#") {
                projectVisit.style.opacity = "0.6";
                projectVisit.title = "Link coming soon";
            } else {
                projectVisit.style.opacity = "1";
                projectVisit.title = "Open project";
            }
        }

        if (projectImageLink) {
            projectImageLink.href = link;
        }

        createProjectModalDots();
        showProjectImage(0);
        startProjectCarousel();
        openModal(projectModal);
    }

    function createProjectModalDots() {
        if (!projectGalleryDots) return;
        projectGalleryDots.innerHTML = "";

        projectImages.forEach((_, index) => {
            const dot = document.createElement("span");
            dot.className = "gallery-dot" + (index === 0 ? " active" : "");
            dot.addEventListener("click", () => {
                showProjectImage(index);
                restartProjectCarousel();
            });
            projectGalleryDots.appendChild(dot);
        });
    }

    function showProjectImage(index) {
        if (!projectImages.length) return;
        projectIndex = (index + projectImages.length) % projectImages.length;

        if (projectModalImage) {
            projectModalImage.src = projectImages[projectIndex];
        }

        if (galleryCounter) {
            galleryCounter.textContent = `${projectIndex + 1} / ${projectImages.length}`;
        }

        if (projectGalleryDots) {
            const dots = projectGalleryDots.querySelectorAll(".gallery-dot");
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === projectIndex);
            });
        }
    }

    function nextProjectImage() {
        showProjectImage(projectIndex + 1);
    }

    function previousProjectImage() {
        showProjectImage(projectIndex - 1);
    }

    function startProjectCarousel() {
        stopProjectCarousel();
        if (projectImages.length <= 1) return;
        projectTimer = setInterval(nextProjectImage, 4000);
    }

    function stopProjectCarousel() {
        if (projectTimer) {
            clearInterval(projectTimer);
            projectTimer = null;
        }
    }

    function restartProjectCarousel() {
        startProjectCarousel();
    }

    if (projectNext) {
        projectNext.addEventListener("click", (e) => {
            e.stopPropagation();
            nextProjectImage();
            restartProjectCarousel();
        });
    }

    if (projectPrev) {
        projectPrev.addEventListener("click", (e) => {
            e.stopPropagation();
            previousProjectImage();
            restartProjectCarousel();
        });
    }

    if (projectImageLink) {
        projectImageLink.addEventListener("click", (e) => {
            if (!currentProjectLink || currentProjectLink === "#") {
                e.preventDefault();
                alert("Project link is not set yet. Update the data-link in index.html.");
            }
        });
    }

    if (projectVisit) {
        projectVisit.addEventListener("click", (e) => {
            if (!currentProjectLink || currentProjectLink === "#") {
                e.preventDefault();
                alert("Project link is not set yet. Update the data-link in index.html.");
            }
        });
    }

    // Pause auto-slide when hovering over the image
    const modalGallery = document.querySelector(".modal-gallery");
    if (modalGallery) {
        modalGallery.addEventListener("mouseenter", stopProjectCarousel);
        modalGallery.addEventListener("mouseleave", startProjectCarousel);
    }

    /* =================================================
       11. EDUCATION TIMELINE & SCHOOL MODAL
    ================================================= */
    const timelineItems = document.querySelectorAll(".timeline-item");
    const schoolImage = document.getElementById("schoolImage");
    const schoolName = document.getElementById("schoolName");
    const schoolLevel = document.getElementById("schoolLevel");
    const schoolCourse = document.getElementById("schoolCourse");
    const schoolAddress = document.getElementById("schoolAddress");
    const mapsLink = document.getElementById("mapsLink");
    const schoolPrev = document.getElementById("schoolPrev");
    const schoolNext = document.getElementById("schoolNext");
    const schoolGalleryCounter = document.getElementById("schoolGalleryCounter");
    const schoolGalleryDots = document.getElementById("schoolGalleryDots");

    let schoolImages = [];
    let schoolIndex = 0;
    let schoolTimer = null;

    timelineItems.forEach(item => {
        item.addEventListener("click", () => {
            openEducationModal(item);
        });
    });

    function openEducationModal(item) {
        schoolImages = (item.dataset.images || "")
            .split(",")
            .map(img => img.trim())
            .filter(Boolean);

        schoolIndex = 0;

        if (schoolName) schoolName.textContent = item.dataset.school || "";
        if (schoolLevel) schoolLevel.textContent = item.dataset.level || "";
        if (schoolCourse) schoolCourse.textContent = item.dataset.course || "";
        if (schoolAddress) schoolAddress.textContent = item.dataset.address || "";

        // Google Maps External Search Link (Preserved without embedded map)
        if (mapsLink) {
            const searchLocation = item.dataset.map || item.dataset.school || "";
            mapsLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(searchLocation);
        }

        createSchoolDots();
        showSchoolImage(0);
        startSchoolCarousel();
        openModal(educationModal);
    }

    function createSchoolDots() {
        if (!schoolGalleryDots) return;
        schoolGalleryDots.innerHTML = "";

        schoolImages.forEach((_, index) => {
            const dot = document.createElement("span");
            dot.className = "gallery-dot" + (index === 0 ? " active" : "");
            dot.addEventListener("click", () => {
                showSchoolImage(index);
                restartSchoolCarousel();
            });
            schoolGalleryDots.appendChild(dot);
        });
    }

    function showSchoolImage(index) {
        if (!schoolImages.length) return;
        schoolIndex = (index + schoolImages.length) % schoolImages.length;

        if (schoolImage) {
            schoolImage.classList.add("school-image-changing");
            setTimeout(() => {
                schoolImage.src = schoolImages[schoolIndex];
                schoolImage.onload = () => {
                    schoolImage.classList.remove("school-image-changing");
                };
            }, 150);
        }

        if (schoolGalleryCounter) {
            schoolGalleryCounter.textContent = `${schoolIndex + 1} / ${schoolImages.length}`;
        }

        if (schoolGalleryDots) {
            const dots = schoolGalleryDots.querySelectorAll(".gallery-dot");
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === schoolIndex);
            });
        }
    }

    function nextSchoolImage() {
        showSchoolImage(schoolIndex + 1);
    }

    function previousSchoolImage() {
        showSchoolImage(schoolIndex - 1);
    }

    function startSchoolCarousel() {
        stopSchoolCarousel();
        if (schoolImages.length <= 1) return;
        schoolTimer = setInterval(nextSchoolImage, 4500);
    }

    function stopSchoolCarousel() {
        if (schoolTimer) {
            clearInterval(schoolTimer);
            schoolTimer = null;
        }
    }

    function restartSchoolCarousel() {
        startSchoolCarousel();
    }

    if (schoolNext) {
        schoolNext.addEventListener("click", (e) => {
            e.stopPropagation();
            nextSchoolImage();
            restartSchoolCarousel();
        });
    }

    if (schoolPrev) {
        schoolPrev.addEventListener("click", (e) => {
            e.stopPropagation();
            previousSchoolImage();
            restartSchoolCarousel();
        });
    }

    // Pause education auto-slide when hovering over the image
    const schoolGallery = document.querySelector(".school-gallery");
    if (schoolGallery) {
        schoolGallery.addEventListener("mouseenter", stopSchoolCarousel);
        schoolGallery.addEventListener("mouseleave", startSchoolCarousel);
    }

    // Subtle 3D Perspective Movement & Glass Reflection Tracking
    document.querySelectorAll(".modal-box").forEach(box => {
        box.addEventListener("mousemove", (e) => {
            const rect = box.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -2.5; // max 2.5 deg subtle tilt
            const rotateY = ((x - centerX) / centerX) * 2.5;

            box.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1)`;
            box.style.setProperty("--modal-mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
            box.style.setProperty("--modal-mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);
        });

        box.addEventListener("mouseleave", () => {
            box.style.transform = "";
            box.style.setProperty("--modal-mouse-x", "50%");
            box.style.setProperty("--modal-mouse-y", "30%");
        });
    });

    /* =================================================
       12. MODAL CLOSE & KEYBOARD CONTROLS
    ================================================= */
    document.querySelectorAll("[data-close]").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.close;
            if (target === "project") {
                stopProjectCarousel();
                closeModal(projectModal);
            }
            if (target === "education") {
                stopSchoolCarousel();
                closeModal(educationModal);
            }
        });
    });

    if (projectModal) {
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) {
                stopProjectCarousel();
                closeModal(projectModal);
            }
        });
    }

    if (educationModal) {
        educationModal.addEventListener("click", (e) => {
            if (e.target === educationModal) {
                stopSchoolCarousel();
                closeModal(educationModal);
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            stopProjectCarousel();
            stopSchoolCarousel();
            closeModal(projectModal);
            closeModal(educationModal);
        }

        if (projectModal && projectModal.classList.contains("active")) {
            if (e.key === "ArrowRight") {
                nextProjectImage();
                restartProjectCarousel();
            }
            if (e.key === "ArrowLeft") {
                previousProjectImage();
                restartProjectCarousel();
            }
        }

        if (educationModal && educationModal.classList.contains("active")) {
            if (e.key === "ArrowRight") {
                nextSchoolImage();
                restartSchoolCarousel();
            }
            if (e.key === "ArrowLeft") {
                previousSchoolImage();
                restartSchoolCarousel();
            }
        }
    });

    /* =================================================
       13. CONTACT FORM (FORMSPREE AJAX INTEGRATION)
    ================================================= */
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const submitBtnText = document.getElementById("submitBtnText");
    const formStatus = document.getElementById("formStatus");

    function setFormStatus(type, message) {
        if (!formStatus) return;
        formStatus.className = `form-status visible ${type}`;
        formStatus.innerHTML = `<span>${type === "success" ? "✓" : "⚠"}</span> <span>${message}</span>`;
    }

    function clearFormStatus() {
        if (!formStatus) return;
        formStatus.className = "form-status";
        formStatus.textContent = "";
    }

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            // Prevent default page redirect so visitor stays on page
            e.preventDefault();
            clearFormStatus();

            // Prevent duplicate submissions & show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.classList.add("loading");
            }
            if (submitBtnText) {
                submitBtnText.textContent = "SENDING...";
            }

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (response.ok) {
                    // Success: show clear success message and reset form fields
                    setFormStatus("success", "Message sent successfully! Thank you for reaching out.");
                    contactForm.reset();
                } else {
                    // Failure: show error and keep entered information intact
                    const data = await response.json().catch(() => null);
                    let errorMsg = "Failed to send message. Please try again or email me directly.";
                    if (data && Array.isArray(data.errors) && data.errors.length) {
                        errorMsg = data.errors.map(err => err.message).join(", ");
                    }
                    setFormStatus("error", errorMsg);
                }
            } catch (error) {
                // Network failure: show error and keep entered information intact
                setFormStatus("error", "Network error. Please check your connection and try again.");
            } finally {
                // Re-enable submission
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove("loading");
                }
                if (submitBtnText) {
                    submitBtnText.textContent = "SEND MESSAGE";
                }
            }
        });
    }

    const linkedinLink = document.getElementById("linkedinLink");
    if (linkedinLink) {
        linkedinLink.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Add your LinkedIn profile URL to index.html.");
        });
    }

});
