/* Navigation PanAfricare — surbrillance, clavier, volet mobile, accordéons et piège de focus.
   Adaptée de la logique du menu de la Fondation Thierno Ahmad Barro (navigation-rc.js). */
(function () {
  'use strict';
  var head = document.querySelector('[data-header]');
  if (!head) return;
  var nav = head.querySelector('#pcm-main-nav');
  var burger = head.querySelector('[data-pcm-burger]');
  var closeBtn = head.querySelector('[data-pcm-close]');
  var body = document.body;
  var items = Array.prototype.slice.call(head.querySelectorAll('[data-pcm-item]'));
  var desktop = window.matchMedia('(min-width: 1301px)');
  var closeTimer = null;
  var suppressFocusOpen = false;
  var savedFocus = null;

  function isDesktop() { return desktop.matches; }
  function isMenuOpen() { return nav.classList.contains('is-open'); }
  function hasClass(el, c) { return el.classList.contains(c); }

  function setItem(item, open) {
    var expander = item.querySelector('.pcm-nav__expander');
    var panel = item.querySelector('.pcm-panel');
    if (!expander || !panel) return;
    item.classList.toggle('is-open', !!open);
    expander.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.inert = !open;
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function closeAll(except) {
    items.forEach(function (item) {
      if (item !== except) setItem(item, false);
    });
  }

  function openOnDesktop(item) {
    closeAll(item);
    setItem(item, true);
  }

  function setBackgroundInert(on) {
    Array.prototype.forEach.call(body.children, function (el) {
      if (el === head) return;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE' || tag === 'DIALOG') return;
      el.inert = on;
    });
    Array.prototype.forEach.call(head.querySelector('.pcm-bar__inner').children, function (el) {
      if (el !== nav) el.inert = on;
    });
  }

  function focusableInNav() {
    return Array.prototype.slice.call(nav.querySelectorAll('a[href],button:not([disabled])'))
      .filter(function (el) { return !el.inert && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); });
  }

  function openMenu() {
    if (isDesktop() || isMenuOpen()) return;
    savedFocus = document.activeElement;
    body.classList.add('pcm-menu-open');
    nav.classList.add('is-open');
    setBackgroundInert(true);
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Fermer le menu');
    window.requestAnimationFrame(function () { if (closeBtn) closeBtn.focus(); });
  }

  function closeMenu(returnFocus) {
    if (!isMenuOpen()) return;
    closeAll(null);
    nav.classList.remove('is-open');
    body.classList.remove('pcm-menu-open');
    setBackgroundInert(false);
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
    if (returnFocus && savedFocus && typeof savedFocus.focus === 'function') savedFocus.focus();
    savedFocus = null;
  }

  items.forEach(function (item) {
    var expander = item.querySelector('.pcm-nav__expander');
    var topLink = item.querySelector('.pcm-nav__link');
    if (!expander) return;

    item.addEventListener('mouseenter', function () {
      if (!isDesktop()) return;
      window.clearTimeout(closeTimer);
      openOnDesktop(item);
    });
    item.addEventListener('mouseleave', function () {
      if (!isDesktop()) return;
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () {
        if (!item.matches(':hover') && !item.contains(document.activeElement)) setItem(item, false);
      }, 170);
    });
    item.addEventListener('focusin', function () {
      if (!isDesktop() || suppressFocusOpen) return;
      window.clearTimeout(closeTimer);
      openOnDesktop(item);
    });
    item.addEventListener('focusout', function () {
      if (!isDesktop()) return;
      window.setTimeout(function () {
        if (!item.contains(document.activeElement)) setItem(item, false);
      }, 20);
    });

    item.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && isDesktop()) {
        e.preventDefault();
        window.clearTimeout(closeTimer);
        openOnDesktop(item);
        var first = item.querySelector('.pcm-panel a[href], .pcm-panel button');
        if (first) first.focus();
      }
    });

    expander.addEventListener('click', function (e) {
      if (isDesktop()) return;
      e.preventDefault();
      var wasOpen = hasClass(item, 'is-open');
      closeAll(item);
      setItem(item, !wasOpen);
    });
  });

  if (burger) burger.addEventListener('click', function () {
    if (isMenuOpen()) closeMenu(true); else openMenu();
  });
  if (closeBtn) closeBtn.addEventListener('click', function () { closeMenu(true); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (isDesktop()) {
      var open = items.filter(function (item) { return hasClass(item, 'is-open'); }).pop();
      if (open) {
        e.preventDefault();
        var link = open.querySelector('.pcm-nav__link');
        suppressFocusOpen = true;
        setItem(open, false);
        if (link) link.focus();
        suppressFocusOpen = false;
      }
    } else if (isMenuOpen()) {
      e.preventDefault();
      closeMenu(true);
    }
  });

  nav.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || isDesktop() || !isMenuOpen()) return;
    var f = focusableInNav();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  nav.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href]') : null;
    if (link && !isDesktop() && isMenuOpen()) closeMenu(false);
  });

  document.addEventListener('click', function (e) {
    if (isDesktop() && !head.contains(e.target)) closeAll(null);
  });

  function onBreakpoint() {
    closeAll(null);
    if (isDesktop() && isMenuOpen()) closeMenu(false);
  }
  if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
  else if (desktop.addListener) desktop.addListener(onBreakpoint);
})();
