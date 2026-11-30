const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (toggle && navigation) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    setOpen(false);
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false); toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) setOpen(false);
  });
  window.matchMedia('(min-width: 681px)').addEventListener('change', () => setOpen(false));
  const links = [...navigation.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  let scheduled = false;
  const updateActive = () => {
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 160) active = section;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = document.querySelector('#contact');
    // Short pages cannot always scroll a requested section up to the header.
    // Respect its anchor at the clamped scroll position, including side-by-side sections.
    const requested = sections.find(section => `#${section.id}` === window.location.hash);
    if (requested) {
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(requested).scrollMarginTop) || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const destination = Math.max(0, Math.min(maxScroll, requested.getBoundingClientRect().top + window.scrollY - padding - margin));
      if (Math.abs(window.scrollY - destination) < 5) active = requested;
    }
    for (const link of links) {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateActive); }
  }, { passive: true });
  window.addEventListener('hashchange', updateActive);
  window.addEventListener('resize', updateActive);
  updateActive();
}

// Native disclosures keep email addresses and extra profiles usable without JavaScript.
const contactMenus = [...document.querySelectorAll('.contact-menu')];
for (const picker of contactMenus) {
  picker.addEventListener('toggle', () => {
    if (picker.open) {
      for (const other of contactMenus) if (other !== picker) other.open = false;
    }
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault();
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  picker.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      if (!picker.contains(document.activeElement)) picker.open = false;
    });
  });
  picker.addEventListener('click', event => {
    if (event.target.closest('a')) picker.open = false;
  });
}
document.addEventListener('click', event => {
  for (const picker of contactMenus) {
    if (!picker.contains(event.target)) picker.open = false;
  }
});

// Copy only after an explicit click; mailto links also work without JavaScript.
if (window.isSecureContext && navigator.clipboard?.writeText) {
  for (const picker of document.querySelectorAll('.contact-email')) {
    const buttons = [...picker.querySelectorAll('.email-copy')];
    const status = picker.querySelector('.email-copy-status');
    let busy = false;
    let feedbackTimer;
    const clearFeedback = () => {
      clearTimeout(feedbackTimer);
      status.textContent = '';
      for (const button of buttons) {
        delete button.dataset.copied;
        button.title = 'Copy email address';
      }
    };
    status.hidden = false;
    picker.addEventListener('toggle', () => { if (!picker.open) clearFeedback(); });
    for (const button of buttons) {
      button.hidden = false;
      button.addEventListener('click', async () => {
        if (busy) return;
        busy = true;
        clearFeedback();
        button.setAttribute('aria-busy', 'true');
        try {
          await navigator.clipboard.writeText(button.dataset.email);
          if (picker.open) {
            button.dataset.copied = '';
            button.title = 'Copied!';
            status.textContent = 'Copied to clipboard';
            feedbackTimer = setTimeout(clearFeedback, 2500);
          }
        } catch {
          if (picker.open) {
            status.textContent = 'Couldn’t copy. Select the address to copy it manually.';
          }
        } finally {
          busy = false;
          button.removeAttribute('aria-busy');
        }
      });
    }
  }
}

// Keep the direct image link as a fallback when modal dialogs are unavailable.
const photoTrigger = document.querySelector('.photo-trigger');
const photoViewer = document.querySelector('#photo-viewer');
if (photoTrigger && photoViewer && typeof photoViewer.showModal === 'function') {
  photoTrigger.setAttribute('aria-haspopup', 'dialog');
  photoTrigger.setAttribute('aria-controls', photoViewer.id);
  photoTrigger.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photoViewer.showModal();
    document.documentElement.classList.add('photo-viewer-open');
  });
  photoViewer.addEventListener('close', () => {
    document.documentElement.classList.remove('photo-viewer-open');
    photoTrigger.focus({ preventScroll: true });
  });
  photoViewer.addEventListener('click', event => {
    if (event.target !== photoViewer) return;
    const bounds = photoViewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) photoViewer.close();
  });
}
