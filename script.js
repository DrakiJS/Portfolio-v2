(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-button');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
    themeButton.setAttribute('aria-pressed', String(dark));
    themeMeta.content = dark ? '#161e1a' : '#f6f5f0';
  }
  let initialTheme = 'light';
  try { if (localStorage.getItem('gabriel-portfolio-theme') === 'dark') initialTheme = 'dark'; } catch {}
  applyTheme(initialTheme);
  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('gabriel-portfolio-theme', theme); } catch {}
  });

  const menuButton = document.querySelector('.menu-button');
  const navigation = document.querySelector('#navigation');
  function closeMenu(returnFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
    navigation.classList.remove('open');
    if (returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    navigation.classList.toggle('open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 781px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  const progress = document.querySelector('.reading-progress');
  const sections = [...navigation.querySelectorAll('a')].map(link => ({ link, section: document.querySelector(link.hash) }));
  let scheduled = false;
  function updateScroll() {
    const maximum = root.scrollHeight - window.innerHeight;
    progress.style.width = (maximum > 0 ? Math.min(100, Math.max(0, window.scrollY / maximum * 100)) : 0) + '%';
    let active = null;
    sections.forEach(item => { if (item.section.getBoundingClientRect().top <= 150) active = item; });
    sections.forEach(item => {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function scheduleScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll);
  document.querySelectorAll('details').forEach(detail => detail.addEventListener('toggle', scheduleScroll));
  updateScroll();

  const copyButton = document.querySelector('.copy-email');
  const copyStatus = document.querySelector('.copy-status');
  let statusTimer;
  copyButton.addEventListener('click', async () => {
    clearTimeout(statusTimer);
    const email = 'gdelysse@gmail.com';
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-9999px;top:0;';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      copyButton.focus();
    }
    copyStatus.textContent = copied ? 'Adresse copiée !' : 'Sélectionnez l’adresse pour la copier.';
    statusTimer = setTimeout(() => { copyStatus.textContent = ''; }, 4000);
  });
  document.querySelector('#year').textContent = String(new Date().getFullYear());

  const watchLink = document.querySelector('#pearltrees-link');
  const watchPending = document.querySelector('#pearltrees-pending');
  const watchEmbed = document.querySelector('#pearltrees-embed');
  const watchFrame = document.querySelector('#pearltrees-frame');
  const watchUrl = window.PORTFOLIO_CONFIG?.pearltreesUrl?.trim();
  if (watchUrl) {
    try {
      const url = new URL(watchUrl);
      const host = url.hostname.toLowerCase();
      if (url.protocol === 'https:' && (host === 'pearltrees.com' || host.endsWith('.pearltrees.com')) && !url.username && !url.password) {
        watchLink.href = url.href;
        watchLink.hidden = false;
        watchPending.hidden = true;
        const embedUrl = new URL(window.PORTFOLIO_CONFIG?.pearltreesEmbedUrl?.trim() || url.href);
        if (embedUrl.origin === url.origin && embedUrl.pathname === url.pathname && !embedUrl.username && !embedUrl.password) {
          embedUrl.searchParams.set('embed', '2');
          watchFrame.src = embedUrl.href;
          watchEmbed.hidden = false;
          // Le widget Pearltrees conserve une mise en page de bureau.
          // Réduire son cadre sur mobile évite de couper le titre et les collections.
          const embedView = watchEmbed.querySelector('.watch-embed-view');
          const resizeEmbed = () => {
            const availableWidth = embedView.clientWidth;
            if (!availableWidth) return;
            const frameWidth = Math.max(853, availableWidth);
            const scale = availableWidth / frameWidth;
            watchFrame.style.width = `${frameWidth}px`;
            watchFrame.style.transform = `scale(${scale})`;
            embedView.style.height = `${604 * scale}px`;
          };
          resizeEmbed();
          new ResizeObserver(resizeEmbed).observe(embedView);
        }
      }
    } catch { /* Une adresse incomplète conserve l’état « à venir ». */ }
  }

  const dialog = document.querySelector('#capture-dialog');
  const fullImage = document.querySelector('#capture-full');
  const caption = document.querySelector('#capture-caption');
  let captureTrigger;
  document.querySelectorAll('[data-capture]').forEach(button => {
    button.addEventListener('click', () => {
      captureTrigger = button;
      fullImage.src = button.dataset.capture;
      fullImage.alt = button.dataset.caption;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
    });
  });
  dialog.querySelector('.capture-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    captureTrigger?.focus();
  });
})();
