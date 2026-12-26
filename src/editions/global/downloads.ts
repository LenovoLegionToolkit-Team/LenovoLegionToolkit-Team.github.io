import { fetchReleases, formatRelease, releasesUrl } from './github.mjs';

type Release = Awaited<ReturnType<typeof fetchReleases>>[number];
const root = document.querySelector('main')!;
const labels = root.dataset;
const notice = root.querySelector<HTMLElement>('.notice')!;
const message = notice.querySelector('span')!;
const retry = document.querySelector<HTMLButtonElement>('#retry')!;
const cards = root.querySelectorAll<HTMLElement>('[data-channel]');
const names = new Map(Array.from(cards, card => [card.dataset.channel, card.dataset.name]));
const historyList = document.querySelector('#history-list')!;
const template = document.querySelector<HTMLTemplateElement>('#release-template')!;
const format = (row: Release) => formatRelease(row, document.documentElement.lang, labels.count);

function updateCard(card: HTMLElement, row?: Release) {
  card.querySelector('.number')!.textContent = row?.version || '—';
  card.querySelector('.meta')!.textContent = row
    ? row.href ? format(row).meta : labels.noInstaller!
    : labels.unavailable!;
  const button = card.querySelector<HTMLButtonElement>('.install')!;
  button.disabled = !row?.href;
  const notes = card.querySelector<HTMLAnchorElement>('.release-link')!;
  notes.href = row?.notes || releasesUrl;
  notes.querySelector('span')!.textContent = row ? labels.notes! : 'GitHub Releases';
  card.querySelector('details')!.hidden = !row?.hash;
  card.querySelector('code')!.textContent = row?.hash || '';
}

function updateHistory(rows: Release[]) {
  const history = [...rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
  historyList.replaceChildren(...history.map(row => {
    const entry = template.content.cloneNode(true) as DocumentFragment;
    const meta = format(row);
    entry.querySelector('strong')!.textContent = row.version;
    entry.querySelector('.track')!.textContent = names.get(row.channel)!;
    entry.querySelector('.date')!.textContent = meta.date;
    entry.querySelector('.size')!.textContent = meta.size;
    entry.querySelector<HTMLAnchorElement>('.release-link')!.href = row.notes;
    const link = entry.querySelector<HTMLAnchorElement>('.package-link')!;
    if (row.href) link.href = row.href;
    else link.hidden = true;
    const hash = entry.querySelector('code')!;
    if (row.hash) {
      hash.hidden = false;
      hash.textContent = 'SHA256 · ' + row.hash;
    }
    return entry;
  }));
}

// Only explicit history links are pinned. Re-resolve the selected channel on click.
async function refresh(selected?: HTMLElement) {
  if (root.hasAttribute('aria-busy')) return;
  root.setAttribute('aria-busy', 'true');
  const button = selected?.querySelector('button');
  button?.setAttribute('aria-busy', 'true');
  retry.hidden = true;
  message.textContent = message.dataset.loading!;
  notice.hidden = !!selected;
  try {
    const rows = await fetchReleases();
    for (const card of cards) {
      updateCard(card, rows.find(r => r.channel === card.dataset.channel));
    }
    updateHistory(rows);
    notice.hidden = true;
    if (selected) {
      const latest = rows.find(r => r.channel === selected.dataset.channel);
      if (latest?.href) location.assign(latest.href);
    }
  } catch {
    for (const card of cards) updateCard(card);
    historyList.replaceChildren();
    message.textContent = message.dataset.error!;
    retry.hidden = false;
    notice.hidden = false;
  } finally {
    button?.removeAttribute('aria-busy');
    root.removeAttribute('aria-busy');
  }
}
cards.forEach(card => card.querySelector('button')!.onclick = () => refresh(card));
retry.onclick = () => refresh();
refresh();
