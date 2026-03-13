/* ============================================================
   Hardik Agrawal — Portfolio  |  script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. PAGE PROGRESS ─────────────────────────────────
  const progress = document.getElementById('pageProgress');
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    progress.style.width = pct + '%';
  }, { passive: true });


  // ── 2. CUSTOM CURSOR ─────────────────────────────────
  const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .skill-card, .proj-card, .exp-card, .pill, .contact-info-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
  document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
  document.addEventListener('mouseenter', () => cursor.style.opacity = '1');


  // ── 3. PARTICLE CANVAS ───────────────────────────────
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.init(); }
    init() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = (Math.random() - 0.5) * 0.28;
      this.r  = Math.random() * 1.4 + 0.3;
      this.a  = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.init();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,110,247,${this.a})`;
      ctx.fill();
    }
  }

  const particles = Array.from({ length: 75 }, () => new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 95) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,110,247,${0.07*(1-d/95)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();


  // ── 4. NAV: scroll + active link ─────────────────────
  const nav      = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    let cur = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 130) cur = s.id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();


  // ── 5. HAMBURGER ─────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-nav a').forEach(a =>
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    })
  );


  // ── 6. SMOOTH SCROLL ─────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a =>
    a.addEventListener('click', e => {
      const h = a.getAttribute('href');
      if (h === '#') return;
      e.preventDefault();
      document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' });
    })
  );


  // ── 7. SCROLL REVEAL ─────────────────────────────────
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) setTimeout(() => e.target.classList.add('on'), i * 90);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));


  // ── 8. TYPED ANIMATION ───────────────────────────────
  const typeEl = document.getElementById('typeTarget');
  const roles  = ['CS Student & ML Enthusiast', 'Building Cool Projects', 'Learning Every Day', 'Open to Internships'];
  let ri = 0, ci = 0, del = false;

  function type() {
    const cur = roles[ri];
    typeEl.innerHTML = cur.slice(0, ci) + '<span class="typed-cursor">|</span>';
    if (!del) {
      ci++;
      if (ci > cur.length) { del = true; setTimeout(type, 2200); return; }
    } else {
      ci--;
      if (ci < 0) { del = false; ci = 0; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, del ? 42 : 82);
  }
  type();


  // ── 9. COUNT-UP ──────────────────────────────────────
  function countUp(el, target, dur = 1400) {
    let v = 0;
    const step = target / (dur / 16);
    const tick = () => {
      v = Math.min(v + step, target);
      el.textContent = Math.floor(v);
      if (v < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.astat-num').forEach(el => countUp(el, +el.dataset.target));
      }
    });
  }, { threshold: 0.5 }).observe(document.querySelector('.about-stats') || document.body);


  // ── 10. SKILL CARDS STAGGER ──────────────────────────
  const skillIO = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.opacity   = '1';
          e.target.style.transform = 'translateY(0)';
        }, i * 75);
        skillIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-card').forEach(c => {
    c.style.opacity   = '0';
    c.style.transform = 'translateY(18px)';
    c.style.transition = 'opacity .5s ease, transform .5s ease, border-color .2s, box-shadow .2s';
    skillIO.observe(c);
  });


  // ── 11. EXP CARDS STAGGER ────────────────────────────
  const expIO = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.opacity   = '1';
          e.target.style.transform = 'translateY(0)';
        }, i * 100);
        expIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.exp-card').forEach(c => {
    c.style.opacity   = '0';
    c.style.transform = 'translateY(20px)';
    c.style.transition = 'opacity .55s ease, transform .55s ease, border-color .2s, box-shadow .2s';
    expIO.observe(c);
  });


  // ── 12. FORM ─────────────────────────────────────────
  const toast = document.getElementById('toast');
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  window.handleSubmit = function(e) {
    e.preventDefault();
    const btn   = document.getElementById('submitBtn');
    const name  = e.target.querySelector('input[type="text"]').value.trim();
    const email = e.target.querySelector('input[type="email"]').value.trim();
    if (!name || !email) { showToast('⚠ Please fill in your name and email.'); return; }
    btn.textContent = 'Sending...'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Sent! ✓'; btn.style.background = '#2a7a4a';
      showToast("✓ Message sent! I'll get back to you soon.");
      setTimeout(() => {
        btn.textContent = 'Send Message →'; btn.style.background = ''; btn.disabled = false;
        e.target.reset();
      }, 2500);
    }, 1200);
  };


  // ── 13. BACK TO TOP ──────────────────────────────────
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  // ── 14. FOOTER YEAR ──────────────────────────────────
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

});
