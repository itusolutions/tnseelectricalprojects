document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mobileNav = document.getElementById('mobileNav');
  const menuIcon = document.getElementById('menuIcon');

  if (!mobileMenuButton || !mobileNav || !menuIcon) return;

  mobileMenuButton.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
    menuIcon.textContent = mobileNav.classList.contains('hidden') ? 'menu' : 'close';
  });
});
