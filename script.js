'use strict';

const menuToggle = document.getElementById('menu-toggle');
const primaryMenu = document.getElementById('primary-menu');

function closeMenu() {
  if (!menuToggle || !primaryMenu) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  primaryMenu.classList.remove('is-open');
}

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    primaryMenu.classList.toggle('is-open', !isOpen);
  });

  primaryMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!primaryMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get('name')).trim();
    const senderEmail = String(formData.get('email')).trim();
    const service = String(formData.get('service')).trim();
    const message = String(formData.get('message')).trim();
    const subject = `Website enquiry: ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      `Service: ${service}`,
      '',
      message
    ].join('\n');

    formStatus.textContent = 'Opening your email app with your message. If it does not open, email edisonkipkemoi319@gmail.com directly.';
    window.location.href = `mailto:edisonkipkemoi319@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
