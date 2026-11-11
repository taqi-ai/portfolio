// Apply the saved or system theme before first paint (avoids a light/dark flash).
try {
  var t = localStorage.getItem('theme');
  if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  var p = localStorage.getItem('palette');
  document.documentElement.dataset.palette = p && /^(ember|ocean|jade|violet|gold)$/.test(p) ? p : 'violet';
} catch (e) {}
