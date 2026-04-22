(function () {
  'use strict';

  var testimonials = [
    {
      quote: 'A rare balance of elegance and intensity. Every note feels intentional.',
      author: 'Ayesha K.',
      title: 'Creative Director'
    },
    {
      quote: 'The bottle design, scent longevity, and premium experience exceeded expectations.',
      author: 'Hassan R.',
      title: 'Brand Consultant'
    },
    {
      quote: 'Razzaq Luxe is my first recommendation for luxury fragrance gifting.',
      author: 'Mariam S.',
      title: 'Lifestyle Curator'
    }
  ];

  function qs(selector) {
    return document.querySelector(selector);
  }

  function qsa(selector) {
    return document.querySelectorAll(selector);
  }

  function initTypingEffect() {
    var el = qs('#welcome-typed-text');
    if (!el) return;

    var phrases = ['Luxury without compromise.', 'Exclusive craftsmanship.', 'Experience true opulence.'];
    var p = 0;
    var c = 0;
    var deleting = false;

    window.setInterval(function () {
      var current = phrases[p];
      if (!deleting) {
        c += 1;
        el.textContent = current.slice(0, c);
        if (c >= current.length) deleting = true;
      } else {
        c -= 1;
        el.textContent = current.slice(0, c);
        if (c <= 0) {
          deleting = false;
          p = (p + 1) % phrases.length;
        }
      }
    }, 90);
  }

  function initNavbar() {
    var header = qs('#welcome-header');
    var toggle = qs('#welcome-nav-toggle');
    var links = qs('#welcome-nav-links');

    if (toggle && links) {
      toggle.addEventListener('click', function () {
        var active = links.classList.toggle('active');
        toggle.setAttribute('aria-expanded', String(active));
      });
    }

    function updateScrolled() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 50);
    }

    window.addEventListener('scroll', updateScrolled, { passive: true });
    updateScrolled();
  }

  function initTestimonials() {
    var quote = qs('#testimonial-quote');
    var meta = qs('#testimonial-meta');
    var prev = qs('#testimonial-prev');
    var next = qs('#testimonial-next');
    var box = qs('#testimonial-box');
    if (!quote || !meta || !prev || !next || !box) return;

    var i = 0;
    var timer = null;

    function render() {
      quote.textContent = '"' + testimonials[i].quote + '"';
      meta.textContent = testimonials[i].author + ' — ' + testimonials[i].title;
    }

    function startAuto() {
      stopAuto();
      timer = window.setInterval(function () {
        i = (i + 1) % testimonials.length;
        render();
      }, 4200);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    prev.addEventListener('click', function () {
      i = (i - 1 + testimonials.length) % testimonials.length;
      render();
      startAuto();
    });

    next.addEventListener('click', function () {
      i = (i + 1) % testimonials.length;
      render();
      startAuto();
    });

    box.addEventListener('mouseenter', stopAuto);
    box.addEventListener('mouseleave', startAuto);

    render();
    startAuto();
  }

  function initBackToTop() {
    var btn = qs('#back-top-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollAnimations() {
    var items = qsa('.fade-up');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(function (el) { observer.observe(el); });
  }

  function initTiltCards() {
    qsa('.feature-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -6;
        var rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = 'perspective(650px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(650px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  function initLazyLoading() {
    var lazyImages = qsa('img[data-src]');
    if (!lazyImages.length) return;

    if (!('IntersectionObserver' in window)) {
      lazyImages.forEach(function (img) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
      });
      return;
    }

    var lazyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var img = entry.target;
        var source = img.getAttribute('data-src');
        if (source) img.src = source;
        img.removeAttribute('data-src');
        lazyObserver.unobserve(img);
      });
    }, { rootMargin: '80px' });

    lazyImages.forEach(function (img) { lazyObserver.observe(img); });
  }

  function initParticles() {
    var layer = qs('#particle-layer');
    if (!layer) return;

    var total = 24;
    for (var i = 0; i < total; i++) {
      var p = document.createElement('span');
      p.className = 'particle';
      var size = 2 + Math.random() * 4;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = 72 + Math.random() * 30 + '%';
      p.style.animationDuration = 8 + Math.random() * 12 + 's';
      p.style.animationDelay = Math.random() * 6 + 's';
      layer.appendChild(p);
    }
  }

  function init() {
    initParticles();
    initNavbar();
    initTypingEffect();
    initTestimonials();
    initTiltCards();
    initScrollAnimations();
    initLazyLoading();
    initBackToTop();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
