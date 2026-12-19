// Read the per-site choice before the first paint. Never use the OS theme as a default.
(() => {
  const root = document.documentElement;
  const initial = root.dataset.theme;
  const key = 'holypad.pages.theme';
  const meta = document.querySelector('meta[name="theme-color"]');
  const daylight = meta.content;
  let button;
  function label() {
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    const title = root.lang === 'en'
      ? (dark ? 'Switch to light theme' : 'Switch to dark theme')
      : (dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    button.title = title;
    button.setAttribute('aria-label', title);
  }
  function apply(value) {
    const theme = value === 'dark' || value === 'light' ? value : initial;
    root.dataset.theme = theme;
    meta.content = theme === 'dark' ? '#09131f' : daylight;
    label();
  }
  function read() {
    try { apply(localStorage.getItem(key)); }
    catch { apply(root.dataset.theme); }
  }
  read();
  addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme');
    if (!button) return;
    label();
    button.hidden = false;
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
    new MutationObserver(label).observe(root, {attributeFilter: ['lang']});
    addEventListener('storage', e => { if (!e.key || e.key === key) read(); });
    addEventListener('pageshow', e => { if (e.persisted) read(); });
  }, {once:true});
})();
