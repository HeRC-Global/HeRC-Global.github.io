/* =====================================================
   HeRC Global — Main Site Scripts
   ===================================================== */

(function () {
  'use strict';

  /* ---------- Landing intro animation ---------- */
  const landing = document.getElementById('landing');
  const enterBtn = document.getElementById('enterSite');
  const skipIntro = document.getElementById('skipIntro');
  const mainContent = document.getElementById('mainContent');
  const hasSeenIntro = sessionStorage.getItem('hercIntroSeen');

  function hideLanding() {
    if (!landing) return;
    landing.classList.add('hidden');
    sessionStorage.setItem('hercIntroSeen', 'true');
    if (mainContent) {
      mainContent.classList.add('visible');
    }
    document.body.style.overflow = '';
  }

  function showLanding() {
    document.body.style.overflow = 'hidden';
    if (mainContent) mainContent.classList.remove('visible');
  }

  // Auto-reveal landing after 3.5s on first visit
  if (landing && !hasSeenIntro) {
    showLanding();
    setTimeout(hideLanding, 3600);
  } else if (landing) {
    hideLanding();
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', function (e) {
      e.preventDefault();
      hideLanding();
    });
  }

  if (skipIntro) {
    skipIntro.addEventListener('click', hideLanding);
  }

  /* ---------- Navigation scroll effect ---------- */
  const nav = document.querySelector('.main-nav');
  function onScroll() {
    if (window.scrollY > 20) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Mobile menu toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      document.body.classList.toggle('menu-open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  /* ---------- Reveal elements on scroll ---------- */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- Floating particles ---------- */
  const particleContainer = document.querySelector('.particles');
  if (particleContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.width = p.style.height = Math.random() * 6 + 3 + 'px';
      p.style.animationDuration = Math.random() * 8 + 8 + 's';
      p.style.animationDelay = Math.random() * 5 + 's';
      particleContainer.appendChild(p);
    }
  }

  /* ---------- Current year ---------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
