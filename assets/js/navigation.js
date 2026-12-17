document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('footer p').forEach((paragraph) => {
    const phoneLink = Array.from(paragraph.children).find((element) =>
      element.matches('a[href^="tel:"]')
    );
    const contactLabel = Array.from(paragraph.childNodes).find((node) =>
      node.nodeType === Node.TEXT_NODE && /\b(?:Johannes|Frans):/.test(node.textContent || '')
    );

    if (!phoneLink || !contactLabel || paragraph.querySelector('br[data-phone-break]')) return;

    const contactDetails = document.createElement('span');
    contactDetails.className = 'footer-contact-phone';
    const lineBreak = document.createElement('br');
    lineBreak.className = 'footer-contact-phone-break';
    lineBreak.dataset.phoneBreak = '';

    paragraph.insertBefore(contactDetails, contactLabel);
    contactDetails.appendChild(contactLabel);
    contactDetails.appendChild(lineBreak);
    contactDetails.appendChild(phoneLink);
  });

  const revealElements = document.querySelectorAll('.reveal');
  const fadeElements = document.querySelectorAll('.fade-init');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('visible'));
    fadeElements.forEach((element) => element.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });
    revealElements.forEach((element) => revealObserver.observe(element));

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, {
      threshold: 0.01,
      rootMargin: '0px 0px -24px 0px'
    });
    fadeElements.forEach((element) => fadeObserver.observe(element));
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
});
