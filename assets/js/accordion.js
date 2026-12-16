window.toggleAccordion = function (id, button) {
  const content = document.getElementById(id);
  if (!content) return;

  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    mobileNav.querySelectorAll('[id$="Accordion"]').forEach((element) => {
      if (element.id !== id) element.classList.add('hidden');
    });

    mobileNav.querySelectorAll('button[onclick^="toggleAccordion"]').forEach((element) => {
      if (element !== button) {
        const icon = element.querySelector('.material-symbols-outlined:last-child');
        if (icon) icon.style.transform = 'rotate(0deg)';
      }
    });
  }

  const icon = button.querySelector('.material-symbols-outlined:last-child');
  const isHidden = content.classList.contains('hidden');
  content.classList.toggle('hidden', !isHidden);
  if (icon) icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-faq]').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      if (!answer) return;

      answer.classList.toggle('hidden');
      const icon = button.querySelector('[data-icon]');
      if (icon) icon.classList.toggle('rotate-45');
    });
  });

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.open) otherItem.open = false;
      });
    });
  });
});
