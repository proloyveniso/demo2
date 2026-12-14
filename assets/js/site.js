/* VENISO website v2 — small, dependency-free script. */
(function () {
  'use strict';

  /* ---------- Navigation: mobile menu and dropdowns ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.menu-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var triggers = document.querySelectorAll('[data-menu]');
  function closeAll(except) {
    triggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      var m = document.getElementById(t.getAttribute('data-menu'));
      if (m) m.classList.remove('open');
    });
  }
  triggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var m = document.getElementById(t.getAttribute('data-menu'));
      var open = t.getAttribute('aria-expanded') !== 'true';
      closeAll(t);
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (m) m.classList.toggle('open', open);
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mega, .dropdown')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  /*
   * FORM SERVICE: GitHub Pages cannot receive form posts.
   * Paste the endpoint of a form service here (for example Formspree,
   * Basin, Getform or your own API) to post enquiries straight to your inbox.
   * While it is empty, the form opens the visitor's email app with the
   * enquiry filled in, addressed to the address below.
   */
  var FORM_ENDPOINT = '';           // e.g. 'https://formspree.io/f/xxxxxxx'
  var SALES_EMAIL = 'business@veniso.com';

  // Pre-tick a product when arriving from a product page: contact.html?product=mtruss
  var params = new URLSearchParams(window.location.search);
  var preset = params.get('product');
  if (preset) {
    var box = form.querySelector('input[name="products"][value="' + preset.replace(/[^a-z0-9-]/gi, '') + '"]');
    if (box) box.checked = true;
  }

  var status = document.getElementById('form-status');
  function show(msg, ok) {
    status.textContent = msg;
    status.className = 'form-status ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.website && form.website.value) return; // honeypot

    var data = new FormData(form);
    var products = data.getAll('products');
    var lines = [
      'Name: ' + data.get('name'),
      'Work email: ' + data.get('email'),
      'Company / operator: ' + data.get('company'),
      'Country: ' + (data.get('country') || '-'),
      'Role: ' + (data.get('role') || '-'),
      'Interested in: ' + (products.length ? products.join(', ') : 'Not sure yet'),
      'Timeline: ' + (data.get('timeline') || '-'),
      '',
      data.get('message') || ''
    ];

    if (FORM_ENDPOINT) {
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      }).then(function (r) {
        if (!r.ok) throw new Error('bad status');
        form.reset();
        show('Thanks. Your enquiry has been sent to the VENISO team.', true);
      }).catch(function () {
        show('Something went wrong sending the form. Please email ' + SALES_EMAIL + ' instead.', false);
      }).then(function () { btn.disabled = false; });
      return;
    }

    var subject = 'Website enquiry: ' + (products.length ? products.join(', ') : 'General') + ' (' + data.get('company') + ')';
    window.location.href = 'mailto:' + SALES_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    show('Your email app should open with the enquiry filled in. If it does not, please write to ' + SALES_EMAIL + '.', true);
  });
})();
