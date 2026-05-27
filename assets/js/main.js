
(function(){
  const body = document.body;
  const preloader = document.querySelector('[data-preloader]');
  const hidePreloader = () => {
    if (!preloader) return;
    preloader.classList.add('is-hidden');
    body.classList.remove('is-loading');
    window.setTimeout(() => preloader.remove(), 520);
  };
  window.addEventListener('load', hidePreloader, { once: true });
  window.setTimeout(hidePreloader, 1400);

  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const panel = document.querySelector('[data-cookie-panel]');
  const consentKey = 'ovagar_cookie_choice_v1';
  if (panel && !localStorage.getItem(consentKey)) {
    window.setTimeout(() => panel.classList.add('is-visible'), 900);
  }
  document.querySelectorAll('[data-cookie-action]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.getAttribute('data-cookie-action');
      localStorage.setItem(consentKey, value || 'closed');
      if (panel) panel.classList.remove('is-visible');
    });
  });

  document.querySelectorAll('[data-mailto-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const trap = form.querySelector('[name="empresa"]');
      if (trap && trap.value.trim() !== '') return;
      const data = new FormData(form);
      const name = String(data.get('nombre') || '').trim();
      const phone = String(data.get('telefono') || '').trim();
      const service = String(data.get('servicio') || '').trim();
      const message = String(data.get('mensaje') || '').trim();
      if (!name || !phone || !service || !message) {
        form.querySelector('[data-form-status]').textContent = 'Revisa los campos obligatorios antes de enviar.';
        return;
      }
      const subject = encodeURIComponent('Solicitud desde ovagar.es - ' + service);
      const body = encodeURIComponent('Nombre: ' + name + '\nTeléfono: ' + phone + '\nServicio: ' + service + '\n\nMensaje:\n' + message);
      window.location.href = 'mailto:info@ovagar.es?subject=' + subject + '&body=' + body;
      form.querySelector('[data-form-status]').textContent = 'Se abrirá tu correo para enviar la solicitud.';
    });
  });
})();
