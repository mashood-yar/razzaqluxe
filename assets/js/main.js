/**
 * main.js — Razzaq Luxe
 * =====================================================
 * Vanilla JS — zero dependencies, mobile-first.
 *
 * Sections:
 *   1. Nav scroll behaviour
 *   2. Mobile hamburger toggle
 *   3. Scroll animations (IntersectionObserver)
 *   4. Hero scroll-indicator will-change cleanup
 *   5. Newsletter form submission
 *   6. Footer "Let's Talk" button
 * =====================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------
     1. NAV — transparent → solid on scroll past 60px
  -------------------------------------------------- */
  var nav = document.getElementById('main-nav');

  function updateNav() {
    nav.classList.toggle('nav-scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // run once on load


  /* --------------------------------------------------
     2. MOBILE HAMBURGER TOGGLE
     Uses CSS max-height transition — no display:none.
  -------------------------------------------------- */
  var hamburgerBtn = document.getElementById('nav-hamburger-btn');
  var mobileMenu   = document.getElementById('nav-mobile-menu');

  hamburgerBtn.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when any link is tapped
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('is-open');
      hamburgerBtn.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });


  /* --------------------------------------------------
     3. SCROLL ANIMATIONS
     IntersectionObserver — never window.scroll.
     Once visible: add .visible class, then stop watching.
  -------------------------------------------------- */
  var fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target); // no re-animation on scroll back
        }
      });
    }, {
      threshold:   0.12,
      rootMargin:  '0px 0px -40px 0px'
    });

    fadeEls.forEach(function (el) { io.observe(el); });

  } else {
    // Fallback: show everything immediately for old browsers
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }


  /* --------------------------------------------------
     4. HERO SCROLL INDICATOR — will-change cleanup
     Keeps GPU layer only while hero is on screen.
  -------------------------------------------------- */
  var scrollCircle = document.querySelector('.hero-scroll-circle');
  var heroSection  = document.getElementById('section-hero');

  if (scrollCircle && heroSection) {
    scrollCircle.style.willChange = 'transform';

    var heroWatcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          scrollCircle.style.willChange = 'auto'; // release GPU layer
          heroWatcher.disconnect();
        }
      });
    }, { threshold: 0 });

    heroWatcher.observe(heroSection);
  }


  /* --------------------------------------------------
     5. NEWSLETTER FORM
     Prevent default → validate → show confirmation.
     Replace the fetch() stub below with your API call.
  -------------------------------------------------- */
  var newsletterForm = document.getElementById('newsletter-form');
  var emailInput     = document.getElementById('email-input');

  newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var email = emailInput.value.trim();

    // Basic client-side validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.focus();
      emailInput.style.outline = '2px solid #E8860A';
      setTimeout(function () { emailInput.style.outline = ''; }, 1500);
      return;
    }

    /* ---- BACKEND HOOK --------------------------------
       Replace this stub with your actual API call, e.g.:

       fetch('/api/newsletter', {
         method:  'POST',
         headers: { 'Content-Type': 'application/json' },
         body:    JSON.stringify({ email: email })
       })
       .then(function (res) { ... })
       .catch(function (err) { ... });
    --------------------------------------------------- */

    // Success feedback (update after wiring backend)
    emailInput.value = '';
    emailInput.placeholder = 'Thank you for subscribing! ✓';
    setTimeout(function () {
      emailInput.placeholder = 'Enter your e-mail address';
    }, 3500);
  });


  /* --------------------------------------------------
     6. FOOTER "LET'S TALK" BUTTON
     Replace the mailto with a contact modal / route.
  -------------------------------------------------- */
  var talkBtn = document.querySelector('.footer-talk-circle');
  if (talkBtn) {
    talkBtn.addEventListener('click', function () {
      /* ---- BACKEND HOOK --------------------------------
         Replace with a contact modal trigger or
         router navigation, e.g.:
           window.location.href = '/contact';
      --------------------------------------------------- */
      window.location.href = 'mailto:hello@razzaqluxe.com';
    });
  }

})();
