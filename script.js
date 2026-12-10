(() => {
  const header = document.querySelector('[data-header]');
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // One panel at a time keeps the FAQ short.
  const details = [...document.querySelectorAll('.faq__list details')];
  details.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      details.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  const toast = document.querySelector('[data-toast]');
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4200);
  };

  document.querySelectorAll('[data-checkout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('This is a design sample — checkout isn’t connected.');
    });
  });

  const form = document.querySelector('[data-signup]');
  const msg = document.querySelector('[data-signup-msg]');
  if (form && msg) {
    const input = form.querySelector('input[type="email"]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!input.checkValidity()) {
        msg.textContent = 'Please enter a valid email address.';
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      msg.textContent = 'You’re on the list — check your inbox for the welcome code.';
      form.reset();
    });
    input.addEventListener('input', () => input.removeAttribute('aria-invalid'));
  }
})();
