/**
 * AnyaF0rg3r — Liquid Glass Interactive Engine
 * 100% Autonomous Cinematic Transition Director, Laser Scanlines,
 * 3D Glass Tilt, Ambient Sparkle Canvas, and Copy Celebration.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Web Audio Synthesizer (Zero Dependency)
    // ==========================================================================
    let audioCtx = null;

    function getAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playChime(type = 'chime') {
        try {
            const ctx = getAudioContext();
            if (!ctx) return;

            const now = ctx.currentTime;
            const chords = {
                chime: [523.25, 659.25, 783.99, 1046.50],        // Soft chime
                star: [523.25, 659.25, 783.99, 1046.50, 1318.51]  // Starlight celebration
            };

            const notes = chords[type] || [523.25];

            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.055);

                gain.gain.setValueAtTime(0.06, now + idx * 0.055);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.28);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now + idx * 0.055);
                osc.stop(now + idx * 0.055 + 0.3);
            });
        } catch (e) {
            // Audio policy fallback
        }
    }

    // ==========================================================================
    // 2. 100% Autonomous Multi-Visual Cinematic Director
    // ==========================================================================
    const slides = document.querySelectorAll('.visual-slide');
    const glitch = document.getElementById('glitch-overlay');
    const portalFrame = document.getElementById('portal-frame');

    let currentSlide = 0;

    function autoCycleVisuals() {
        const nextSlide = (currentSlide + 1) % slides.length;

        // Trigger glitch energy burst
        if (glitch) {
            glitch.classList.remove('active');
            void glitch.offsetWidth;
            glitch.classList.add('active');
        }

        // Update active slide
        slides.forEach((slide, idx) => {
            slide.classList.toggle('active', idx === nextSlide);
        });

        currentSlide = nextSlide;
    }

    // Automatically transitions every 6 seconds with zero user interaction needed
    setInterval(autoCycleVisuals, 6000);

    // ==========================================================================
    // 3. 3D Parallax Mouse Tracking
    // ==========================================================================
    if (portalFrame && window.innerWidth > 960) {
        portalFrame.addEventListener('mousemove', (e) => {
            const rect = portalFrame.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const activeImg = portalFrame.querySelector('.visual-slide.active .portal-img');
            if (activeImg) {
                activeImg.style.transform = `scale(1.04) translate(${x * -16}px, ${y * -16}px)`;
            }
        });

        portalFrame.addEventListener('mouseleave', () => {
            const activeImg = portalFrame.querySelector('.visual-slide.active .portal-img');
            if (activeImg) {
                activeImg.style.transform = '';
            }
        });
    }

    // Bento 3D Tilt with Glare (Desktop with fine pointer only)
    if (window.matchMedia('(pointer: fine)').matches) {
        const tiltCards = document.querySelectorAll('[data-tilt]');

        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -4;
                const rotateY = ((x - centerX) / centerX) * 4;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.setProperty('--mouse-x', `50%`);
                card.style.setProperty('--mouse-y', `50%`);
            });
        });
    }

    // ==========================================================================
    // 4. Minimalist Theme Toggle
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    const savedTheme = localStorage.getItem('anyaf0rg3r_theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        if (themeIcon) themeIcon.className = 'ph ph-sun';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            const isLight = body.classList.contains('light-theme');
            localStorage.setItem('anyaf0rg3r_theme', isLight ? 'light' : 'dark');
            if (themeIcon) {
                themeIcon.className = isLight ? 'ph ph-sun' : 'ph ph-moon';
            }
            playChime(isLight ? 'star' : 'chime');
        });
    }

    // ==========================================================================
    // 5. Ambient Sparkle Canvas
    // ==========================================================================
    const canvas = document.getElementById('ambient-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const PARTICLE_COUNT = 26;

        class AmbientItem {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = height + Math.random() * 50;
                this.size = 12 + Math.random() * 14;
                this.speedY = 0.4 + Math.random() * 0.8;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotSpeed = (Math.random() - 0.5) * 0.025;
                this.opacity = 0.2 + Math.random() * 0.5;
                this.type = Math.floor(Math.random() * 3);
            }

            update() {
                this.y -= this.speedY;
                this.x += this.speedX;
                this.rotation += this.rotSpeed;

                if (this.y < -35 || this.x < -35 || this.x > width + 35) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = this.opacity;

                if (this.type === 0) {
                    ctx.fillStyle = '#F6C343';
                    ctx.beginPath();
                    for (let i = 0; i < 5; i++) {
                        ctx.lineTo(Math.cos((18 + i * 72) * 0.01745) * this.size * 0.6,
                                  -Math.sin((18 + i * 72) * 0.01745) * this.size * 0.6);
                        ctx.lineTo(Math.cos((54 + i * 72) * 0.01745) * this.size * 0.25,
                                  -Math.sin((54 + i * 72) * 0.01745) * this.size * 0.25);
                    }
                    ctx.closePath();
                    ctx.fill();
                } else if (this.type === 1) {
                    ctx.font = `${this.size}px sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🥜', 0, 0);
                } else {
                    ctx.strokeStyle = '#FF6B8B';
                    ctx.lineWidth = 1.6;
                    ctx.beginPath();
                    ctx.moveTo(-this.size * 0.5, 0);
                    ctx.lineTo(this.size * 0.5, 0);
                    ctx.moveTo(0, -this.size * 0.5);
                    ctx.lineTo(0, this.size * 0.5);
                    ctx.stroke();
                }

                ctx.restore();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const p = new AmbientItem();
            p.y = Math.random() * height;
            particles.push(p);
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            requestAnimationFrame(animate);
        }
        animate();
    }

    // ==========================================================================
    // 6. Copy Bank Account with Celebration
    // ==========================================================================
    const copyBtn = document.getElementById('copy-bank-btn');
    const bankAccount = document.getElementById('bank-account');
    const copyToast = document.getElementById('copy-toast');
    const confettiContainer = document.getElementById('confetti-container');

    if (copyBtn && bankAccount) {
        copyBtn.addEventListener('click', async () => {
            const accountNumber = bankAccount.textContent.trim();

            try {
                await navigator.clipboard.writeText(accountNumber);
            } catch (err) {
                const textarea = document.createElement('textarea');
                textarea.value = accountNumber;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }

            // Button feedback
            const copyIcon = document.getElementById('copy-icon');
            const copyText = copyBtn.querySelector('.copy-text');

            copyBtn.classList.add('copied');
            if (copyIcon) copyIcon.className = 'ph ph-check';
            if (copyText) copyText.textContent = 'Đã chép!';

            if (copyToast) {
                copyToast.classList.add('show');
            }
            playChime('star');
            triggerConfettiShower();

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (copyIcon) copyIcon.className = 'ph ph-copy';
                if (copyText) copyText.textContent = 'Sao Chép STK';
                if (copyToast) {
                    copyToast.classList.remove('show');
                }
            }, 2500);
        });
    }

    function triggerConfettiShower() {
        if (!confettiContainer) return;
        const colors = ['#F6C343', '#FF6B8B', '#FFD269', '#3DD598', '#FFFFFF', '#9D7BFF'];
        const emojis = ['⭐', '🥜', '✨'];

        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            const isEmoji = Math.random() > 0.5;

            confetti.style.position = 'absolute';
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = '-20px';
            confetti.style.fontSize = `${16 + Math.random() * 16}px`;
            confetti.style.opacity = '1';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.transition = `all ${1.5 + Math.random() * 1.5}s cubic-bezier(0.25, 1, 0.5, 1)`;
            confetti.style.pointerEvents = 'none';

            if (isEmoji) {
                confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            } else {
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
            }

            confettiContainer.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = `${80 + Math.random() * 20}vh`;
                confetti.style.transform = `rotate(${Math.random() * 720}deg) translateX(${(Math.random() - 0.5) * 140}px)`;
                confetti.style.opacity = '0';
            }, 30);

            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }
});
