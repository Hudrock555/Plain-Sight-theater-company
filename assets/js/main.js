// Plain Sight Theatre Co. — small site behaviours
(function () {
  // mobile menu
  var btn = document.querySelector('.menu-btn');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  // redacted words: tap to lift on touch screens
  document.querySelectorAll('.redact').forEach(function (r) {
    r.setAttribute('tabindex', '0');
    r.addEventListener('click', function () { r.classList.toggle('lifted'); });
  });

  // reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // countdown to the next performance
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var target = new Date(cd.getAttribute('data-countdown')).getTime();
    var f = function (n) { return String(n).padStart(2, '0'); };
    var tick = function () {
      var d = Math.max(0, target - Date.now());
      cd.querySelector('[data-d]').textContent = Math.floor(d / 864e5);
      cd.querySelector('[data-h]').textContent = f(Math.floor(d / 36e5) % 24);
      cd.querySelector('[data-m]').textContent = f(Math.floor(d / 6e4) % 60);
      cd.querySelector('[data-s]').textContent = f(Math.floor(d / 1e3) % 60);
    };
    tick(); setInterval(tick, 1000);
  }

  // mailing list form (no server on GitHub Pages, so we just confirm)
  document.querySelectorAll('form[data-signup]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.parentNode.querySelector('.form-msg');
      if (msg) msg.textContent = "You're on the list. We'll be in touch. Please act natural until then.";
      form.reset();
    });
  });


  // camcorder timecode (HH:MM:SS:FF) since the page started "recording"
  var tc = document.querySelector('[data-tc]');
  if (tc) {
    var t0 = Date.now(), p2 = function (n) { return String(n).padStart(2, '0'); };
    setInterval(function () {
      var ms = Date.now() - t0, s = Math.floor(ms / 1000);
      tc.textContent = p2(Math.floor(s / 3600)) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60) + ':' + p2(Math.floor((ms % 1000) / 33.4));
    }, 50);
  }
  // camcorder date stamp: "DEC. 08 2026  PM 7:52"
  var st = document.querySelector('[data-stamp]');
  if (st) {
    var M = ['JAN.', 'FEB.', 'MAR.', 'APR.', 'MAY', 'JUN.', 'JUL.', 'AUG.', 'SEP.', 'OCT.', 'NOV.', 'DEC.'];
    var stamp = function () {
      var d = new Date(), h = d.getHours();
      st.textContent = M[d.getMonth()] + ' ' + String(d.getDate()).padStart(2, '0') + ' ' + d.getFullYear() + '  ' + (h < 12 ? 'AM ' : 'PM ') + ((h % 12) || 12) + ':' + String(d.getMinutes()).padStart(2, '0');
    };
    stamp(); setInterval(stamp, 15000);
  }
  // was this website helpful?
  var replies = ['Thank you. We wrote that down.', 'Noted. We told the board. They nodded.', 'That means a lot. Genuinely.'];
  document.querySelectorAll('[data-helpful]').forEach(function (b, i) {
    b.addEventListener('click', function () {
      var m = document.querySelector('.helpful-msg'); if (m) m.textContent = replies[(i + Math.floor(Math.random() * 3)) % 3];
    });
  });

  // footer year
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
