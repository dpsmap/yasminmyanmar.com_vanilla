/**
 * Yasmin Enterprise Co., LTD. — Vanilla ES6+ Interactivity
 * 1. Adaptive navigation bar (inline wide vs native popover mobile menu)
 * 2. Accessible :user-invalid ARIA error sync + mailto: contact form adapter
 */
(() => {
  'use strict';

  /* ========================================================================
     1. Adaptive Site Navigation (modern-web-guidance: navbar)
     ======================================================================== */
  const initNavbar = () => {
    const header = document.querySelector('.site-header');
    const menu = document.getElementById('site-menu');
    const menuButton = document.querySelector('.menu-button');
    if (!header || !menu || !menuButton) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    let lastHeaderWidth = header.clientWidth;

    const updateAriaExpanded = () => {
      if (supportsPopover) {
        menuButton.setAttribute('aria-expanded', String(menu.matches(':popover-open')));
      } else {
        menuButton.setAttribute('aria-expanded', String(menu.classList.contains('is-open')));
      }
    };

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.clientWidth;
      const isCurrentlyWide = header.classList.contains('is-wide');
      if (!forceMeasure && !isCurrentlyWide && currentWidth <= lastHeaderWidth) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = supportsPopover
        ? (!isCurrentlyWide && menu.matches(':popover-open'))
        : (!isCurrentlyWide && menu.classList.contains('is-open'));

      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');

      const fitsInline = menu.scrollWidth <= menu.clientWidth + 1 && currentWidth >= 600;

      if (fitsInline) {
        menu.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen) {
          if (supportsPopover) {
            try { menu.showPopover(); } catch (_) { /* ignore if already open */ }
          } else {
            menu.classList.add('is-open');
          }
        }
        updateAriaExpanded();
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    if (supportsPopover) {
      menu.addEventListener('toggle', updateAriaExpanded);
    } else {
      menuButton.addEventListener('click', () => {
        menu.classList.toggle('is-open');
        updateAriaExpanded();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          updateAriaExpanded();
          menuButton.focus();
        }
      });
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => syncLayout(false));
      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener('resize', () => syncLayout(true));
    }

    syncLayout(true);
  };

  /* ========================================================================
     2. Contact Form Validation, ARIA Sync & mailto: Adapter
     ======================================================================== */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusEl = document.getElementById('form-status');
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const error = el.dataset.error ? document.getElementById(el.dataset.error) : null;
      if (!error) return;
      const label = el.labels?.[0] ? `${el.labels[0].textContent.replace('*', '').trim()}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + error.textContent.trim();
      }, 450);
    };

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : Boolean(dirtyState.get(el)?.hasInteracted && dirtyState.get(el)?.hasBlurred && !el.validity.valid);

      if (!supportsUserInvalid && dirtyState.get(el)?.hasBlurred && dirtyState.get(el)?.hasInteracted) {
        el.classList.toggle('user-invalid-fallback', !el.validity.valid);
        el.classList.toggle('user-valid-fallback', el.validity.valid);
      }

      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

    form.addEventListener('blur', (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const s = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        s.hasBlurred = true;
        dirtyState.set(el, s);
      }
      syncAria(el, true);
    }, true);

    form.addEventListener('input', (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const s = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        s.hasInteracted = true;
        dirtyState.set(el, s);
      }
      if (el.hasAttribute('aria-invalid')) syncAria(el);
    });

    form.addEventListener('invalid', (e) => {
      const el = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(el);
      syncAria(el);
    }, true);

    form.addEventListener('reset', () => {
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el);
        });
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.textContent = '';
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const company = (data.get('company_name') || '').toString().trim();
      const person = (data.get('contact_person') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const tel = (data.get('telephone') || '').toString().trim();
      const zip = (data.get('zip_code') || '').toString().trim();
      const address = (data.get('address') || '').toString().trim();
      const country = (data.get('country') || '').toString().trim();

      const subject = `Trade Inquiry from ${company || person} (${country})`;
      const bodyLines = [
        `Organization / Company Name: ${company}`,
        `Contact Person: ${person}`,
        `Email: ${email}`,
        `Telephone: ${tel || 'N/A'}`,
        `Zip / Postal Code: ${zip || 'N/A'}`,
        `Country: ${country}`,
        '',
        'Street Address / Inquiry Details:',
        address
      ];

      const mailtoHref = `mailto:asiagoldmyanmar@gmail.com,globalasia.biz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = 'Your inquiry draft is ready. Opening your email client—if it does not open automatically, ';
        const draftLink = document.createElement('a');
        draftLink.href = mailtoHref;
        draftLink.textContent = 'click here to open the email draft';
        const directLink = document.createElement('a');
        directLink.href = 'mailto:asiagoldmyanmar@gmail.com';
        directLink.textContent = 'asiagoldmyanmar@gmail.com';
        statusEl.append(draftLink, ' or write directly to ', directLink, '.');
      }

      window.location.href = mailtoHref;
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initContactForm();
  });
})();
