// Run before the stylesheets so the first paint uses the visitor's preference.
(() => {
  const key = 'lesbisonsdores.theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let choice = 'auto';
  let picker;

  function applyTheme() {
    const dark = choice === 'auto' ? system.matches : choice === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeColor.content = dark ? '#181e1c' : '#fffdf8';
    if (picker) picker.querySelector('input[value="' + choice + '"]').checked = true;
  }

  function readPreference() {
    try {
      const saved = localStorage.getItem(key);
      choice = saved === 'light' || saved === 'dark' ? saved : 'auto';
    } catch {
      // Storage may be blocked. Keep the current choice for this page.
    }
    applyTheme();
  }

  readPreference();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) readPreference();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) readPreference();
  });

  document.addEventListener('DOMContentLoaded', () => {
    picker = document.querySelector('.theme-picker');
    applyTheme();
    picker.addEventListener('change', event => {
      choice = event.target.value;
      applyTheme();
      try {
        if (choice === 'auto') localStorage.removeItem(key);
        else localStorage.setItem(key, choice);
      } catch {
        // The switch still works without persistent storage.
      }
    });
  });
})();
