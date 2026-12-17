document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('tnse-theme');
  const themeButtons = new Set(document.querySelectorAll('[data-theme], #themeToggle, #mobileThemeToggle'));

  if (savedTheme === 'light') {
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
  }

  const updateThemeIcons = () => {
    const darkMode = root.classList.contains('dark');
    themeButtons.forEach((button) => {
      const themeIcons = Array.from(button.querySelectorAll('.material-symbols-outlined'))
        .filter((icon) => ['dark_mode', 'light_mode'].includes(icon.textContent.trim()));
      if (!themeIcons.length) return;

      const icon = button.querySelector('[data-theme-icon]') || themeIcons[0];
      icon.textContent = darkMode ? 'light_mode' : 'dark_mode';
      icon.style.display = 'inline';
      themeIcons.forEach((themeIcon) => {
        if (themeIcon !== icon) themeIcon.remove();
      });
      button.setAttribute('aria-label', `Switch to ${darkMode ? 'light' : 'dark'} mode`);
    });
  };

  updateThemeIcons();

  const handleThemeToggle = () => {
    root.classList.toggle('dark');
    localStorage.setItem('tnse-theme', root.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcons();
  };

  themeButtons.forEach((button) => button.addEventListener('click', handleThemeToggle));

  document.querySelectorAll('[data-mobile-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.mobileToggle);
      if (target) target.classList.toggle('open');
    });
  });
});
