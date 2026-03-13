/* ============================================================
   Hardik Agrawal — Portfolio JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. CUSTOM CURSOR ────────────────────────────────────
  const cursor = document.getElementById('cursor');

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .skill-card, .proj-card, .photo-frame, .pill, .about-photo-frame').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });

  document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
  document.addEventListener('mouseenter', () => cursor.style.opacity = '1');


  // ── 2. NAVBAR ───────────────────────────────────────────
  const nav      = document.querySelector('nav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();


  // ── 3. HAMBURGER ────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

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


  // ── 4. SMOOTH SCROLL ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a =>
    a.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
    })
  );


  // ── 5. SCROLL REVEAL ────────────────────────────────────
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('on'), i * 90);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));


  // ── 6. TYPED ANIMATION ──────────────────────────────────
  const typeEl = document.getElementById('typeTarget');
  const roles  = [
    'CS Student & ML Enthusiast',
    'Building Cool Things',
    'Learning Every Day',
    'Open to Internships',
  ];
  let ri = 0, ci = 0, deleting = false;

  function type() {
    const current = roles[ri];
    typeEl.innerHTML = current.slice(0, ci) + '<span class="typed-cursor">|</span>';

    if (!deleting) {
      ci++;
      if (ci > current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      ci--;
      if (ci < 0) {
        deleting = false;
        ci = 0;
        ri = (ri + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 45 : 85);
  }
  type();


  // ── 7. COUNT-UP ANIMATION ───────────────────────────────
  function countUp(el, target, duration = 1500) {
    const suffix = el.dataset.suffix || '';
    let start    = 0;
    const step   = target / (duration / 16);

    const tick = () => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        return;
      }
      el.textContent = Math.floor(start) + suffix;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Trigger count-up when the stats section enters view
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.astat-num').forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          countUp(el, target);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsBlock = document.querySelector('.about-stats');
  if (statsBlock) statsObserver.observe(statsBlock);


  // ── 8. FORM ─────────────────────────────────────────────
  const toast = document.getElementById('toast');

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  window.handleSubmit = function(e) {
    e.preventDefault();
    const btn   = document.getElementById('submitBtn');
    const name  = e.target.querySelector('input[type="text"]').value.trim();
    const email = e.target.querySelector('input[type="email"]').value.trim();

    if (!name || !email) {
      showToast('⚠ Please fill in your name and email.');
      return;
    }

    btn.textContent = 'Sending...';
    btn.disabled    = true;

    setTimeout(() => {
      btn.textContent      = 'Sent! ✓';
      btn.style.background = '#2a7a4a';
      showToast('✓ Message sent! I\'ll get back to you soon.');

      setTimeout(() => {
        btn.textContent      = 'Send Message →';
        btn.style.background = '';
        btn.disabled         = false;
        e.target.reset();
      }, 2500);
    }, 1200);
  };


  // ── 9. BACK TO TOP ──────────────────────────────────────
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  // ── 10. YEAR ────────────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ── 11. SKILL CARDS — stagger on scroll ─────────────────
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.style.opacity = '1', i * 80);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.skill-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transition = 'opacity 0.5s ease, transform 0.2s, border-color 0.2s, box-shadow 0.2s';
    skillObserver.observe(card);
  });

});
