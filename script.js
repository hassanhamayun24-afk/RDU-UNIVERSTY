// Rawalpindi Developing University — site scripts
(function () {
  // Mobile navigation
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Animated counters
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || '';
    var started = false;
    function run() {
      if (started) return; started = true;
      var t0 = null;
      function tick(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { run(); o.disconnect(); } }).observe(el);
    } else run();
  });

  // Programs filter
  var chips = document.querySelectorAll('.chip[data-level]');
  var progs = document.querySelectorAll('.prog[data-level]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      progs.forEach(function (p) {
        p.classList.toggle('hidden', c.dataset.level !== 'all' && p.dataset.level !== c.dataset.level);
      });
    });
  });

  // Faculty search + department filter
  var search = document.getElementById('facSearch');
  var dept = document.getElementById('facDept');
  var people = document.querySelectorAll('.person[data-name]');
  var empty = document.getElementById('facEmpty');
  function filterFaculty() {
    var q = search.value.trim().toLowerCase(), d = dept.value, shown = 0;
    people.forEach(function (p) {
      var ok = (!q || p.dataset.name.indexOf(q) > -1) && (d === 'all' || p.dataset.dept === d);
      p.classList.toggle('hidden', !ok);
      if (ok) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : 'block';
  }
  if (search && dept) { search.addEventListener('input', filterFaculty); dept.addEventListener('change', filterFaculty); }

  // Contact form validation (demo: shows success message; connect a backend/Formspree to send real email)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[data-req]').forEach(function (f) {
        var g = f.closest('.fg'), v = f.value.trim(), bad = !v;
        if (!bad && f.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        if (!bad && f.name === 'message') bad = v.length < 10;
        g.classList.toggle('bad', bad);
        if (bad) ok = false;
      });
      var msg = document.getElementById('formOk');
      if (ok) { msg.classList.add('show'); form.reset(); }
      else { msg.classList.remove('show'); }
    });
  }
})();
