/* =============================================
   CABAÑAS DEL HORIZONTE — script.js
   Vanilla JS, sin dependencias
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ============================================
     MOBILE MENU
  ============================================= */
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.querySelector('.mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============================================
     ACTIVE NAV LINK
  ============================================= */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ============================================
     HERO CAROUSEL
  ============================================= */
  (function initHero() {
    var slides  = document.querySelectorAll('.hero-slide');
    var dots    = document.querySelectorAll('.hero-dot');
    var prev    = document.querySelector('.hero-arrow-prev');
    var next    = document.querySelector('.hero-arrow-next');
    if (!slides.length) return;

    var current = 0;
    var timer;

    function activate(i) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    }

    function autoStart() { timer = setInterval(function () { activate(current + 1); }, 5500); }
    function autoReset()  { clearInterval(timer); autoStart(); }

    if (prev) prev.addEventListener('click', function () { activate(current - 1); autoReset(); });
    if (next) next.addEventListener('click', function () { activate(current + 1); autoReset(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { activate(i); autoReset(); }); });

    /* touch swipe */
    var startX = 0;
    var hero = document.querySelector('.hero-slider');
    if (hero) {
      hero.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) { activate(current + (diff > 0 ? 1 : -1)); autoReset(); }
      });
    }

    activate(0);
    autoStart();
  }());

  /* ============================================
     TESTIMONIOS SLIDER
  ============================================= */
  (function initTestimonios() {
    var wrap  = document.querySelector('.test-slider-wrap');
    if (!wrap) return;
    var track = wrap.querySelector('.test-track');
    var cards = wrap.querySelectorAll('.test-card');
    var dots  = document.querySelectorAll('.test-dot');
    var btnPrev = document.querySelector('.test-prev');
    var btnNext = document.querySelector('.test-next');
    if (!cards.length) return;

    var current  = 0;
    var timer;

    function perView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768)  return 2;
      return 1;
    }

    function pages() { return Math.ceil(cards.length / perView()); }

    function go(i) {
      var p = pages();
      current = (i + p) % p;
      /* translate by one "view-width" per page */
      track.style.transform = 'translateX(-' + (current * 100 * perView() / cards.length) + '%)';
      dots.forEach(function (d, idx) { d.classList.toggle('active', idx === current); });
    }

    function autoStart() { timer = setInterval(function () { go(current + 1); }, 4800); }
    function autoReset()  { clearInterval(timer); autoStart(); }

    if (btnPrev) btnPrev.addEventListener('click', function () { go(current - 1); autoReset(); });
    if (btnNext) btnNext.addEventListener('click', function () { go(current + 1); autoReset(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); autoReset(); }); });

    window.addEventListener('resize', function () { go(current); });

    go(0);
    autoStart();
  }());

  /* ============================================
     FAQ ACCORDION
  ============================================= */
  (function initFaq() {
    var questions = document.querySelectorAll('.faq-question');
    var catBtns   = document.querySelectorAll('.faq-cat-btn');

    questions.forEach(function (q) {
      q.addEventListener('click', function () {
        var ans    = this.nextElementSibling;
        var isOpen = this.classList.contains('open');

        /* close all */
        questions.forEach(function (qq) {
          qq.classList.remove('open');
          var a = qq.nextElementSibling;
          if (a) a.classList.remove('open');
        });

        if (!isOpen) {
          this.classList.add('open');
          if (ans) ans.classList.add('open');
        }
      });
    });

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        var cat = this.dataset.cat;
        document.querySelectorAll('.faq-item').forEach(function (item) {
          item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
        });
        /* close open answers when switching category */
        questions.forEach(function (qq) {
          qq.classList.remove('open');
          var a = qq.nextElementSibling;
          if (a) a.classList.remove('open');
        });
      });
    });
  }());

  /* ============================================
     CATALOG FILTERS
  ============================================= */
  (function initFilters() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards      = document.querySelectorAll('.producto-card[data-categoria]');
    var info       = document.querySelector('.filter-info');
    if (!filterBtns.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        var cat = this.dataset.filter;
        var count = 0;

        cards.forEach(function (card) {
          var show = cat === 'all' || card.dataset.categoria === cat;
          card.classList.toggle('hidden', !show);
          if (show) count++;
        });

        if (info) info.textContent = count + (count === 1 ? ' propiedad encontrada' : ' propiedades encontradas');
      });
    });
  }());

  /* ============================================
     CONTACT FORM VALIDATION
  ============================================= */
  (function initForm() {
    var form = document.getElementById('contacto-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(form);

      var ok = true;
      var nombre   = form.querySelector('#nombre');
      var email    = form.querySelector('#email');
      var telefono = form.querySelector('#telefono');
      var interes  = form.querySelector('#interes');
      var mensaje  = form.querySelector('#mensaje');

      if (nombre   && nombre.value.trim().length < 2)       { error(nombre,   'Ingresá tu nombre completo.'); ok = false; }
      if (email    && !validEmail(email.value.trim()))       { error(email,    'Ingresá un email válido.');    ok = false; }
      if (telefono && telefono.value.trim().length < 7)      { error(telefono, 'Ingresá un teléfono válido.'); ok = false; }
      if (interes  && !interes.value)                        { error(interes,  'Seleccioná tu área de interés.'); ok = false; }
      if (mensaje  && mensaje.value.trim().length < 10)      { error(mensaje,  'El mensaje debe tener al menos 10 caracteres.'); ok = false; }

      if (ok) {
        form.style.display = 'none';
        var suc = document.querySelector('.form-success');
        if (suc) suc.classList.add('visible');
      }
    });

    function error(field, msg) {
      field.classList.add('error');
      var el = field.parentElement.querySelector('.field-error');
      if (el) { el.textContent = msg; el.classList.add('visible'); }
    }

    function clearErrors(f) {
      f.querySelectorAll('.field-error').forEach(function (e) { e.classList.remove('visible'); });
      f.querySelectorAll('input, select, textarea').forEach(function (e) { e.classList.remove('error'); });
    }

    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  }());

  /* ============================================
     SMOOTH SCROLL (anclas internas)
  ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var headerH = document.querySelector('.site-header').offsetHeight || 100;
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

});
