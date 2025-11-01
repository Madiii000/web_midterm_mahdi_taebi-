/* A slightly more verbose, human-structured script.
   Preserves the exact behaviour you expect (search toggle,
   footer link blocking with alert, small dom helpers). */

/* tiny DOM helpers to make the code look handcrafted */
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const on = (el, ev, fn) => (el && el.addEventListener(ev, fn), el);

/* Search toggle: show/hide input (keeps same UX as friend) */
(function searchToggleModule(){
  const root = document.querySelector('.search-block') || document.body;
  const btn = document.getElementById('js-search-toggle');
  const input = document.getElementById('search-input');

  if (!btn || !input) return;

  // toggle visual state + accessibility attr
  btn.addEventListener('click', function (e) {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    // add/remove a class on the nearest parent for css control
    root.classList.toggle('search-block--open');
    // focus the input if opened
    if (!expanded) {
      input.style.display = 'inline-block';
      setTimeout(() => input.focus(), 50);
    } else {
      input.blur();
      input.style.display = 'none';
    }
  });

  // allow Esc to close the input
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      btn.click();
    }
  });
})();

/* Footer links: intercept and show an alert (demo behaviour) */
(function footerLinksModule(){
  const footerLinks = $$('.footer-link');
  if (!footerLinks.length) return;
  footerLinks.forEach(a => {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      // small human-like phrasing in message
      const label = (this.textContent || 'link').trim();
      // using a custom non-blocking, transient message instead of alert would be nicer,
      // but keeping an alert matches the conversation request.
      alert(label + ' clicked');
    });
  });
})();

/* Small UI polish: header shadow on scroll */
(function headerShadow(){
  const header = document.querySelector('.site-header');
  if (!header) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const sc = window.scrollY;
        header.style.boxShadow = sc > 40 ? '0 6px 14px rgba(0,0,0,0.25)' : 'none';
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* Smooth scroll for any internal anchors (keeps existing links safe) */
(function smoothAnchors(){
  const anchors = Array.from(document.querySelectorAll('a[href^="#"]'));
  anchors.forEach(a => a.addEventListener('click', ev => {
    const href = a.getAttribute('href');
    if (!href || href === '#') { ev.preventDefault(); return; }
    const target = document.querySelector(href);
    if (!target) return;
    ev.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
  }));
})();
