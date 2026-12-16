document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('tnse-theme');

  if (savedTheme === 'light') {
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
  }

  const handleThemeToggle = () => {
    root.classList.toggle('dark');
    localStorage.setItem('tnse-theme', root.classList.contains('dark') ? 'dark' : 'light');
  };

  document.querySelectorAll('[data-theme]').forEach((button) => {
    button.addEventListener('click', handleThemeToggle);
  });

  const desktopThemeButton = document.getElementById('themeToggle');
  const mobileThemeButton = document.getElementById('mobileThemeToggle');
  if (desktopThemeButton) desktopThemeButton.addEventListener('click', handleThemeToggle);
  if (mobileThemeButton) mobileThemeButton.addEventListener('click', handleThemeToggle);

  document.querySelectorAll('[data-mobile-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.mobileToggle);
      if (target) target.classList.toggle('open');
    });
  });
});
