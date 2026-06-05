/* ═══════════════════════════════════════════════════════════
   BEND — The Book of Shadows | JavaScript
   Animations, Canvas, Interactions
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════
   1. LOADER
   ═══════════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    // Start everything after loader
    initAll();
  }, 2400);
});

function initAll() {
  initCursor();
  initNav();
  initHeroCanvas();
  initRuneField();
  initScrollAnimations();
  initTrailer();
  initScrollReveal();
  initMobileMenu();
}

/* ═══════════════════════════════════════════
   2. CUSTOM CURSOR
   ═══════════════════════════════════════════ */
function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects on links/buttons
  const hoverEls = document.querySelectorAll('a, button, .char-card, .gallery-item');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

/* ═══════════════════════════════════════════
   3. NAV SCROLL BEHAVIOUR
   ═══════════════════════════════════════════ */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

/* ═══════════════════════════════════════════
   4. MOBILE MENU
   ═══════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}
window.closeMobileMenu = function() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.remove('open');
};

/* ═══════════════════════════════════════════
   5. HERO CANVAS — Shadow Entities
   ═══════════════════════════════════════════ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H;
  const particles = [];
  const PARTICLE_COUNT = 120;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* ── Particle class ── */
  class Particle {
    constructor(type) {
      this.type = type; // 'black' | 'red' | 'spark'
      this.reset();
    }
    reset() {
      if (this.type === 'black') {
        // Black shadow on the left half
        this.x = Math.random() * (W * 0.55);
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.7) * 0.5;
        this.size = Math.random() * 80 + 30;
        this.alpha = Math.random() * 0.12 + 0.03;
        this.life = 1; this.maxLife = Math.random() * 200 + 100;
      } else if (this.type === 'red') {
        // Red shadow on the right half
        this.x = W * 0.45 + Math.random() * (W * 0.55);
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.7) * 0.5;
        this.size = Math.random() * 70 + 25;
        this.alpha = Math.random() * 0.1 + 0.02;
        this.life = 1; this.maxLife = Math.random() * 180 + 80;
      } else {
        // Sparks drifting through center
        this.x = W * 0.3 + Math.random() * (W * 0.4);
        this.y = H * 0.3 + Math.random() * (H * 0.4);
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = -Math.random() * 1.5 - 0.3;
        this.size = Math.random() * 3 + 1;
        this.alpha = Math.random() * 0.8 + 0.2;
        this.life = 1; this.maxLife = Math.random() * 80 + 40;
      }
      this.age = 0;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.age++;
      const halfLife = this.maxLife / 2;
      if (this.age < halfLife) this.life = this.age / halfLife;
      else this.life = 1 - (this.age - halfLife) / halfLife;
      if (this.age >= this.maxLife) this.reset();
    }
    draw() {
      const a = this.alpha * this.life;
      if (a <= 0) return;
      ctx.save();
      if (this.type === 'black') {
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        grad.addColorStop(0, `rgba(10,5,25,${a})`);
        grad.addColorStop(0.5, `rgba(5,0,12,${a * 0.6})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === 'red') {
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        grad.addColorStop(0, `rgba(139,0,0,${a})`);
        grad.addColorStop(0.4, `rgba(80,0,0,${a * 0.5})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Spark
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '204,0,0' : '139,0,0'},${a})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Build particles
  for (let i = 0; i < PARTICLE_COUNT * 0.4; i++) particles.push(new Particle('black'));
  for (let i = 0; i < PARTICLE_COUNT * 0.4; i++) particles.push(new Particle('red'));
  for (let i = 0; i < PARTICLE_COUNT * 0.2; i++) particles.push(new Particle('spark'));

  /* ── Energy border between shadows ── */
  function drawEnergyBorder(time) {
    const cx = W / 2;
    ctx.save();
    ctx.globalAlpha = 0.12 + Math.sin(time * 0.002) * 0.06;
    const grad = ctx.createLinearGradient(cx - 40, 0, cx + 40, 0);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(0.3, 'rgba(139,0,0,0.4)');
    grad.addColorStop(0.5, 'rgba(204,0,0,0.6)');
    grad.addColorStop(0.7, 'rgba(139,0,0,0.4)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    // Jagged border line
    ctx.beginPath();
    ctx.moveTo(cx - 20, 0);
    for (let y = 0; y < H; y += 30) {
      const jitter = Math.sin(y * 0.04 + time * 0.003) * 15 + Math.sin(y * 0.09 + time * 0.005) * 8;
      ctx.lineTo(cx + jitter, y);
    }
    ctx.lineTo(cx + 20, H);
    ctx.lineTo(cx + 20, H);
    for (let y = H; y > 0; y -= 30) {
      const jitter = Math.sin(y * 0.04 + time * 0.003) * 15 + Math.sin(y * 0.09 + time * 0.005) * 8;
      ctx.lineTo(cx + jitter + 40, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let time = 0;
  function render() {
    ctx.clearRect(0, 0, W, H);

    // Dark base gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#020008');
    bg.addColorStop(0.5, '#050005');
    bg.addColorStop(1, '#080000');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawEnergyBorder(time);

    for (const p of particles) { p.update(); p.draw(); }

    time++;
    requestAnimationFrame(render);
  }
  render();
}

/* ═══════════════════════════════════════════
   6. FLOATING RUNES
   ═══════════════════════════════════════════ */
function initRuneField() {
  const field = document.getElementById('runeField');
  if (!field) return;

  const runes = ['ᚱ','ᚦ','ᛏ','ᚢ','ᚷ','ᛉ','ᛗ','ᚾ','ᛒ','ᛖ','ᚹ','ᛜ','ᛞ','ᛁ','ᚲ','ᛊ','B','E','N','D','∞','⟁','⊗','⊕'];

  for (let i = 0; i < 28; i++) {
    const el = document.createElement('span');
    el.className = 'rune';
    el.textContent = runes[Math.floor(Math.random() * runes.length)];
    el.style.left   = Math.random() * 100 + '%';
    el.style.top    = 10 + Math.random() * 80 + '%';
    el.style.setProperty('--dur',   (6 + Math.random() * 10) + 's');
    el.style.setProperty('--delay', (Math.random() * 8) + 's');
    el.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';
    field.appendChild(el);
  }
}

/* ═══════════════════════════════════════════
   7. SCROLL REVEAL
   ═══════════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-scroll]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 120);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => io.observe(el));
}

/* ═══════════════════════════════════════════
   8. SCROLL ANIMATIONS (parallax etc.)
   ═══════════════════════════════════════════ */
function initScrollAnimations() {
  // Hero parallax on title
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (heroContent && y < window.innerHeight) {
      heroContent.style.transform = `translateY(${y * 0.3}px)`;
      heroContent.style.opacity = 1 - (y / (window.innerHeight * 0.8));
    }
  }, { passive: true });
}

/* ═══════════════════════════════════════════
   9. TRAILER INTERACTION
   ═══════════════════════════════════════════ */
function initTrailer() {
  const overlay = document.getElementById('trailerOverlay');
  const iframe  = document.getElementById('trailerFrame');
  const playBtn = document.getElementById('playBtn');
  if (!overlay || !iframe) return;

  overlay.addEventListener('click', () => {
    overlay.classList.add('hidden');
    iframe.classList.add('active');
    // Autoplay by appending autoplay param
    const src = iframe.src;
    if (!src.includes('autoplay')) {
      iframe.src = src + '&autoplay=1';
    }
  });
}

/* ═══════════════════════════════════════════
   10. SOUND TOGGLE
   ═══════════════════════════════════════════ */
(function initSound() {
  const btn = document.getElementById('soundToggle');
  const w1  = document.getElementById('soundWave1');
  const w2  = document.getElementById('soundWave2');
  if (!btn) return;

  // Create ambient audio context for subtle effect
  let audioCtx = null;
  let gainNode = null;
  let oscillator = null;
  let soundOn = false;

  function startSound() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
    gainNode.connect(audioCtx.destination);

    oscillator = audioCtx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(40, audioCtx.currentTime);
    oscillator.connect(gainNode);
    oscillator.start();
  }

  function stopSound() {
    if (gainNode) {
      gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.1);
    }
    setTimeout(() => {
      if (oscillator) { try { oscillator.stop(); } catch(e) {} }
      if (audioCtx)   { try { audioCtx.close(); } catch(e) {} }
    }, 200);
  }

  btn.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) {
      startSound();
      btn.style.borderColor = 'var(--red-hot)';
      btn.style.color = 'var(--red-hot)';
      if (w1) w1.style.opacity = '1';
      if (w2) w2.style.opacity = '1';
    } else {
      stopSound();
      btn.style.borderColor = '';
      btn.style.color = '';
      if (w1) w1.style.opacity = '0.3';
      if (w2) w2.style.opacity = '0.3';
    }
  });
})();

/* ═══════════════════════════════════════════
   11. FORM SUBMISSION
   ═══════════════════════════════════════════ */
window.handleFormSubmit = function(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  const form = e.target;
  if (!success) return;

  // Simulate sending
  const btn = form.querySelector('.form-submit .btn-text');
  if (btn) btn.textContent = 'Sending...';

  setTimeout(() => {
    form.reset();
    if (btn) btn.textContent = 'Send Message';
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 4000);
  }, 1200);
};

/* ═══════════════════════════════════════════
   12. SMOOTH ANCHOR SCROLLING
   ═══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ═══════════════════════════════════════════
   13. CHARACTER CARD GLOW EFFECT
   ═══════════════════════════════════════════ */
document.querySelectorAll('.char-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    card.style.transform = `translateY(-8px) perspective(600px) rotateY(${dx * 4}deg) rotateX(${-dy * 2}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ═══════════════════════════════════════════
   14. GALLERY GLOW
   ═══════════════════════════════════════════ */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.boxShadow = '0 0 30px rgba(139,0,0,0.3), 0 0 60px rgba(139,0,0,0.1)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.boxShadow = '';
  });
});

/* ═══════════════════════════════════════════
   15. BOOK HOVER INTERACTION
   ═══════════════════════════════════════════ */
const bookWrapper = document.querySelector('.book-wrapper');
if (bookWrapper) {
  bookWrapper.addEventListener('mouseenter', () => {
    bookWrapper.style.animationPlayState = 'paused';
    bookWrapper.style.transform = 'translateY(-10px) rotateY(20deg)';
    bookWrapper.style.transition = 'transform 0.5s ease';
  });
  bookWrapper.addEventListener('mouseleave', () => {
    bookWrapper.style.animationPlayState = 'running';
    bookWrapper.style.transform = '';
    setTimeout(() => { bookWrapper.style.transition = ''; }, 500);
  });
}

/* ═══════════════════════════════════════════
   16. PARTICLES FOLLOW MOUSE IN HERO
   ═══════════════════════════════════════════ */
(function() {
  let mouseX = 0, mouseY = 0;
  const hero = document.getElementById('hero');
  if (!hero) return;

  hero.addEventListener('mousemove', e => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    // Create micro particle
    if (Math.random() > 0.7) {
      const spark = document.createElement('div');
      spark.style.cssText = `
        position:fixed;
        left:${e.clientX}px;
        top:${e.clientY}px;
        width:3px; height:3px;
        background:rgba(139,0,0,0.6);
        border-radius:50%;
        pointer-events:none;
        z-index:1;
        animation:spark-out 0.6s ease forwards;
      `;
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  });

  // Inject spark keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spark-out {
      0%   { transform: scale(1) translate(0,0); opacity: 0.8; }
      100% { transform: scale(0) translate(${(Math.random()-0.5)*40}px, -30px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();
