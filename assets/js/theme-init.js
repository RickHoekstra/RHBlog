// Runs in the <head>, before the page is drawn.
(function () {
  var mode = 'auto';
  try { mode = localStorage.getItem('theme') || 'auto'; } catch (e) {}
  var dark = mode === 'dark' || (mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.mode = mode;
})();
