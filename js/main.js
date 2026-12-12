/* ==========================================================================
   Rao Jahanzaib — portfolio behaviour
   Plain JavaScript. No jQuery, no AOS, no CDN. ~120 lines.
   Everything here is progressive enhancement: if this file never loads,
   the page is still complete and readable.
   ========================================================================== */
(function () {
  'use strict';

  var root  = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $     = function (s, c) { return (c || document).querySelector(s); };
  var $$    = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- current year ---------- */
  var yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- colour theme ---------- */
  var themeBtn = $('#themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode — fine */ }
    });
  }

  /* ---------- mobile navigation ---------- */
  var navBtn = $('#navBtn'), navLinks = $('#navLinks');
  function closeNav() {
    if (!navLinks) return;
    navLinks.classList.remove('open');
    if (navBtn) navBtn.setAttribute('aria-expanded', 'false');
  }
  if (navBtn && navLinks) {
    navBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = navLinks.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', navLinks).forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target)) closeNav();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  /* ---------- scroll: progress bar, sticky header, back-to-top ---------- */
  var bar = $('#progress'), header = $('#header'), toTop = $('#toTop'), ticking = false;
  function onScroll() {
    var y   = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar)    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('stuck', y > 8);
    if (toTop)  toTop.classList.toggle('show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
  }

  /* ---------- reveal on scroll ----------
     The .js class was added in <head>, so [data-reveal] is only hidden when
     JavaScript is running. If anything below fails, nothing stays invisible. */
  var revealables = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || still) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden, whatever happens.
    setTimeout(function () { revealables.forEach(function (el) { el.classList.add('in'); }); }, 4000);
  }

  /* ---------- count-up stats ---------- */
  var counters = $$('.count');
  if (counters.length && 'IntersectionObserver' in window && !still) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target,
            to = parseInt(el.getAttribute('data-to'), 10) || 0,
            sx = el.getAttribute('data-suffix') || '',
            t0 = performance.now(), dur = 1100;
        (function step(now) {
          var p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + sx;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* ---------- headline rotator ---------- */
  var rot = $('#rotator');
  if (rot && !still) {
    var words = ['rank well.', 'convert visitors.', 'stay secure.', 'are easy to manage.'];
    var w = 0, n = words[0].length, dir = -1;
    (function tick() {
      n += dir;
      rot.textContent = words[w].slice(0, n) || ' ';
      var wait = dir < 0 ? 45 : 85;
      if (n <= 0)                   { dir = 1; w = (w + 1) % words.length; }
      else if (n >= words[w].length) { dir = -1; wait = 2200; }
      setTimeout(tick, wait);
    })();
  }
})();
