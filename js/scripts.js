(function () {
  const printButton = document.getElementById('print-cv');
  const themeToggle = document.getElementById('theme-toggle');
  const storageKey = 'cv-theme';

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
    }
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  if (printButton) {
    printButton.addEventListener('click', function () {
      window.print();
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = document.body.classList.contains('dark') ? 'light' : 'dark';
      localStorage.setItem(storageKey, next);
      applyTheme(next);
    });
  }

  applyTheme(getPreferredTheme());
})();
