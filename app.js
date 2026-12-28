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
  });
  document.querySelectorAll('[data-submenu]').forEach(button => {
    button.addEventListener('click', () => {
      const menu = document.getElementById('submenu-' + button.dataset.submenu);
      const open = menu?.classList.toggle('open');
      button.querySelector('b').textContent = open ? '−' : '＋';
    });
  });
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  function markActive() {
    const hash = location.hash || '#beranda';
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === hash));
  }
  window.addEventListener('hashchange', markActive);
  markActive();
  document.querySelectorAll('.submenu a').forEach(link => link.addEventListener('click', () => {
    document.getElementById('submenu-layanan')?.classList.remove('open');
  }));
})();