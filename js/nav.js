(function () {
  // ─── Sticky header ───
  var header = document.querySelector('.site-header');
  if (header) {
    function onScroll() {
      if (window.scrollY > 80) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ─── Active section nav indicator ───
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');
  if (sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            if (link.getAttribute('href') === '#' + id) {
              link.setAttribute('data-active', '');
            } else {
              link.removeAttribute('data-active');
            }
          });
        }
      });
    }, { threshold: 0.2, rootMargin: '-80px 0px -40% 0px' });
    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  // ─── Reveal on scroll ───
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reducedMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else if (reveals.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.getAttribute('data-reveal-delay') || '0', 10);
          setTimeout(function () { entry.target.classList.add('is-visible'); }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  // ─── Gold underline draw-in ───
  if (!reducedMotion) {
    setTimeout(function () {
      var underline = document.querySelector('.gold-underline');
      if (underline) underline.classList.add('is-drawn');
    }, 400);
  } else {
    var underline = document.querySelector('.gold-underline');
    if (underline) underline.classList.add('is-drawn');
  }

  // ─── Hamburger mobile menu ───
  var hamburger = document.querySelector('.hamburger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('is-open');
      mobileNav.classList.toggle('is-open');
      var expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
    });
    // Close mobile menu on nav click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('is-open');
        mobileNav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
