/* Tanhya Bascombe — portfolio behaviour
   1. Light / dark switch (remembers the visitor's choice)
   2. Mobile menu
   3. Gentle reveal on scroll (switched off for reduced motion)
   4. Footer year */

(function () {
  var root = document.documentElement;

  /* ---------- 1. Theme switch ---------- */
  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncSwitches() {
    var dark = currentTheme() === 'dark';
    document.querySelectorAll('.theme-switch').forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  function setTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', theme); } catch (e) {}
    syncSwitches();
  }

  document.querySelectorAll('.theme-switch').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  });
  syncSwitches();

  // If the visitor hasn't chosen, follow their system setting when it changes
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) {}
      if (saved) return;
      if (e.matches) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      syncSwitches();
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }

  /* ---------- 2. Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-button');
  var menu = document.getElementById('site-menu');
  if (menuBtn && menu) {
    var closeMenu = function () {
      menu.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'Menu';
    };
    menuBtn.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = open ? 'Close' : 'Menu';
      if (open) {
        var first = menu.querySelector('a');
        if (first) first.focus();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ---------- 3. Reveal on scroll ----------
     Add class="reveal" to anything that should fade up as it enters the screen.
     Add data-stagger to a parent to stagger its .reveal children by 60 ms. */
  document.querySelectorAll('[data-stagger]').forEach(function (parent) {
    parent.querySelectorAll('.reveal, .reveal-bar').forEach(function (el, i) {
      el.style.setProperty('--delay', (i * 60) + 'ms');
    });
  });

  var targets = document.querySelectorAll('.reveal, .strip.draw, .funnel');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 4. Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
