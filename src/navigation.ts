const $ = (id: string) => document.getElementById(id)!;
$('theme').onclick = () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  document.dispatchEvent(new Event('themechange'));
  try { localStorage.setItem('starlight-theme', theme); } catch {}
};
const language = document.querySelector<HTMLDetailsElement>('.language')!;
language.querySelectorAll('a').forEach(link => {
  link.onclick = () => { link.hash = location.hash; };
});
const setMenu = (open: boolean) => {
  $('nav').classList.toggle('open', open);
  $('menu').setAttribute('aria-expanded', String(open));
};
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
document.addEventListener('click', e => {
  if (!language.contains(e.target as Node)) language.open = false;
  if (!$('menu').contains(e.target as Node)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    language.open = false;
    setMenu(false);
  }
});
