import { latest } from '@edition/release';

const $ = (id: string) => document.getElementById(id)!;
const download = $('download') as HTMLAnchorElement;
const version = $('version') as HTMLAnchorElement;

async function resolveRelease() {
  try {
    const release = await latest();
    if (release?.recheck && release.href) {
      // A tab can stay open across releases. Never start a stale installer.
      download.onclick = async (event) => {
        event.preventDefault();
        if (download.hasAttribute('aria-busy')) return;
        download.setAttribute('aria-busy', 'true');
        try {
          const fresh = await latest();
          if (fresh?.version) version.textContent = fresh.version;
          location.assign(fresh?.href || version.href);
        } catch {
          location.assign(version.href);
        } finally {
          download.removeAttribute('aria-busy');
        }
      };
    } else if (release?.href) download.href = release.href;
    if (release?.version) version.textContent = release.version;
  } catch {
    // Keep the edition-specific releases page as a fallback.
  }
}
resolveRelease();

const shots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-src]'));
const preview = $('shot') as HTMLImageElement;
const dialog = document.querySelector('dialog')!;
const large = dialog.querySelector('img')!;
let index = 0;
function show(n: number) {
  index = (n + shots.length) % shots.length;
  const active = shots[index];
  shots.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
  preview.src = index === 0 && document.documentElement.dataset.theme === 'light'
    ? '/assets/Main_LightMode.png' : active.dataset.src!;
  preview.alt = $('caption').textContent = active.title;
  if (dialog.open) enlarge();
}
function enlarge() {
  large.src = preview.src;
  large.alt = preview.alt;
  if (!dialog.open) dialog.showModal();
}
show(0);
document.addEventListener('themechange', () => { if (index === 0) show(0); });
shots.forEach((button, i) => button.onclick = () => show(i));
$('prev').onclick = () => show(index - 1);
$('next').onclick = () => show(index + 1);
$('zoom').onclick = enlarge;
dialog.onclick = () => dialog.close();
document.addEventListener('keydown', e => {
  if (dialog.open || document.activeElement?.closest('.gallery')) {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  }
});

const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
filters.forEach(button => button.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll<HTMLElement>('[data-group]').forEach(card => {
    card.hidden = button.dataset.filter !== '0' && card.dataset.group !== button.dataset.filter;
  });
});
