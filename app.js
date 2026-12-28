(() => {
  const toggle = document.querySelector('.mobile-toggle');
  const left = document.querySelector('.side-left');
  const right = document.querySelector('.side-right');

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    left?.classList.toggle('mobile-visible', !open);
    right?.classList.toggle('mobile-visible', !open);
    toggle.textContent = open ? '☰' : '✕';
    toggle.setAttribute('aria-label', open ? 'Buka navigasi' : 'Tutup navigasi');
  });

  document.querySelectorAll('[data-submenu]').forEach(button => {
    const menu = document.getElementById('submenu-' + button.dataset.submenu);
    button.setAttribute('aria-expanded', String(menu?.classList.contains('open') || false));
    button.addEventListener('click', () => {
      const open = menu?.classList.toggle('open');
      button.setAttribute('aria-expanded', String(Boolean(open)));
      const indicator = button.querySelector('b');
      if (indicator) indicator.textContent = open ? '−' : '＋';
    });
  });

  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[href]').forEach(link => {
    const href = link.getAttribute('href') || '';
    const targetFile = href.split('#')[0];
    const samePage = targetFile && targetFile === currentFile;
    const sameSection = href.startsWith('#') && href === (location.hash || '#beranda') && currentFile === 'index.html';
    link.classList.toggle('active', Boolean(samePage || sameSection));
    if (samePage || sameSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.querySelectorAll('.submenu a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('submenu-layanan')?.classList.remove('open');
    });
  });

  window.addEventListener('hashchange', () => {
    if (currentFile !== 'index.html') return;
    document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === (location.hash || '#beranda'));
    });
  });
})();