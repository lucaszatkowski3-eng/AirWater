(() => {
  const progress = document.querySelector('.scroll-progress');
  const header = document.querySelector('.site-header');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) revealItems.forEach(item => item.classList.add('is-visible'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('.part-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.part-button').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
    });
  });

  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) other.open = false;
      });
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  const form = document.getElementById('signup-form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const feedback = form.querySelector('.form-feedback');
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.consent = form.elements.consent.checked;
    const submit = form.querySelector('button[type="submit"]');
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.innerHTML = '<span>Wird gesendet …</span>';
    try {
      const response = await fetch('/api/testkunden', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Die Anmeldung konnte nicht verarbeitet werden.');
      feedback.textContent = 'Vielen Dank! Deine Interessenbekundung wurde erfolgreich übermittelt.';
      form.reset();
    } catch (error) {
      feedback.textContent = error.message === 'Failed to fetch' ? 'Der Anmeldeservice ist noch nicht verbunden. Bitte versuche es später erneut.' : error.message;
    } finally { submit.disabled = false; submit.innerHTML = original; }
  });
})();