(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // ---- Mobile nav ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      }
    });
  }

  // ---- Header shrinks once you scroll ----
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Scroll reveals (once) ----
  var reveals = document.querySelectorAll('[data-reveal]');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ---- Approvals seals: stamp down the list once it's on screen ----
  var seals = document.querySelector('.approvals__list');
  if (seals && !reduceMotion && 'IntersectionObserver' in window) {
    seals.classList.add('is-animated');
    var sealObserver = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      sealObserver.disconnect();
      seals.classList.add('is-on');
    }, { threshold: 0.35 });
    sealObserver.observe(seals);
  }

  // ---- Contact compass: the needle points at the cursor ----
  // Without a mouse it follows the middle of the screen, so it turns as you scroll.
  var compass = document.querySelector('.compass-art');
  if (compass && !reduceMotion && 'IntersectionObserver' in window) {
    var needle = compass.querySelector('.compass-art__needle');
    var dial = compass.querySelector('.compass-art__dial');
    var angle = -120, target = -120, speed = 0; // -120 matches the resting angle in the SCSS
    var pointer = null, visible = false, running = false, last = 0;

    // Springs toward the target and swings past it a little, like a real needle
    var tick = function (now) {
      var dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      speed += ((target - angle) * 60 - speed * 7) * dt;
      angle += speed * dt;
      needle.style.transform = 'rotate(' + angle + 'deg)';
      dial.style.transform = 'rotate(' + angle * 0.12 + 'deg)'; // the dial drifts the same way
      running = visible && (Math.abs(speed) > 0.02 || Math.abs(target - angle) > 0.02);
      if (running) requestAnimationFrame(tick);
    };

    var aim = function () {
      if (!visible) return;
      var box = compass.getBoundingClientRect();
      var p = pointer || { x: window.innerWidth * 0.3, y: window.innerHeight * 0.5 };
      var dx = p.x - (box.left + box.width / 2);
      var dy = p.y - (box.top + box.height / 2);
      if (Math.hypot(dx, dy) < box.width * 0.04) return; // too close to the center to have a direction
      var deg = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      target += ((deg - target) % 360 + 540) % 360 - 180; // the short way round
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
    };

    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      aim();
    }).observe(compass);
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      pointer = { x: e.clientX, y: e.clientY };
      aim();
    }, { passive: true });
    window.addEventListener('scroll', aim, { passive: true });

    // Keyboard: point at the panel that has focus
    compass.closest('section').addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      var b = e.target.getBoundingClientRect();
      pointer = { x: b.left + b.width / 2, y: b.top + b.height / 2 };
      aim();
    });
  }
})();
