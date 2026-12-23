/* 타이어365 시안 (로컬 초안) — script.js */
(function () {
  'use strict';

  /* ---------- header scroll ---------- */
  var mast = document.getElementById('mast');
  function onScroll() {
    if (!mast) return;
    mast.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- hero slider ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var idxEl = document.getElementById('heroIdx');
  var prevBtn = document.getElementById('heroPrev');
  var nextBtn = document.getElementById('heroNext');
  var cur = 0;
  var timer = null;
  var INTERVAL = 6500;

  function go(n) {
    if (!slides.length) return;
    cur = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle('is-active', i === cur);
      s.setAttribute('aria-hidden', i === cur ? 'false' : 'true');
    });
    dots.forEach(function (d, i) {
      var on = i === cur;
      d.classList.toggle('is-active', on);
      d.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (idxEl) idxEl.textContent = ('0' + (cur + 1)).slice(-2);
  }
  function restart() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { go(cur + 1); }, INTERVAL);
  }
  if (prevBtn) prevBtn.addEventListener('click', function () { go(cur - 1); restart(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(cur + 1); restart(); });
  dots.forEach(function (d, i) {
    d.addEventListener('click', function () { go(i); restart(); });
  });
  if (slides.length > 1) restart();

  /* ---------- mobile drawer ---------- */
  var drawer = document.getElementById('drawer');
  var shade = document.getElementById('drawerShade');
  var menuBtn = document.getElementById('menuBtn');
  var closeBtn = document.getElementById('drawerClose');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    if (shade) shade.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (shade) shade.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setDrawer(false);
  });

  /* ---------- spec tabs + data-spec links ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.spec-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.spec-panel'));

  function showSpec(name) {
    if (!panels.length) return;
    var found = false;
    panels.forEach(function (p) {
      var on = p.id === 'spec-' + name;
      p.classList.toggle('is-active', on);
      if (on) found = true;
    });
    if (!found) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-spec') === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { showSpec(t.getAttribute('data-spec')); });
  });
  document.querySelectorAll('a[data-spec]').forEach(function (a) {
    a.addEventListener('click', function () {
      showSpec(a.getAttribute('data-spec'));
    });
  });
  if (location.hash && /^#spec-/.test(location.hash)) {
    showSpec(location.hash.replace('#spec-', ''));
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-show');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-show'); });
  }
})();

/* ---------- case list: 더 보기 (12건씩) ---------- */
(function () {
  'use strict';
  var cards = Array.prototype.slice.call(document.querySelectorAll('.case-card'));
  var moreBtn = document.getElementById('caseMore');
  var state = document.getElementById('caseState');
  if (!cards.length || !moreBtn) return;
  var STEP = 12;
  var shown = STEP;
  function apply() {
    cards.forEach(function (c, i) { c.classList.toggle('is-off', i >= shown); });
    if (state) state.textContent = Math.min(shown, cards.length) + ' / ' + cards.length + '건 표시';
    if (shown >= cards.length) moreBtn.style.display = 'none';
  }
  moreBtn.addEventListener('click', function () { shown += STEP; apply(); });
  apply();
})();
