document.addEventListener('DOMContentLoaded', () => {
  const topButton = document.getElementById('backToTop') || document.querySelector('#backTop');
  if (!topButton) return;

  window.addEventListener('scroll', () => {
    topButton.classList.toggle('hidden', window.scrollY < 300);
  });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
