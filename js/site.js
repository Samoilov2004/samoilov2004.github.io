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
