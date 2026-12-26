import { repo } from '../../site.mjs';

export const releasesUrl = repo + '/releases';
const api = releasesUrl.replace('github.com/', 'api.github.com/repos/');

// Match LenovoLegionToolkit.Lib/Utils/UpdateChecker.cs. A prerelease on
// dev is not a Beta, and a commit SHA is not a branch name.
export function channelOf(release) {
  if (release.draft) return;
  const target = release.target_commitish || '';
  const branch = target.trim() ? target.split(/[\\/]/).pop().toLowerCase() : 'master';
  if (branch === 'master') return release.prerelease ? 'beta' : 'stable';
  if (branch === 'dev' && !release.prerelease) return 'dev';
}

// System.Version accepts two to four non-negative Int32 components.
// A missing build/revision sorts below an explicit zero.
export function parseVersion(tag) {
  const prefix = tag?.replace(/^[vV]+/, '').match(/^[\d.]+/)?.[0].replace(/^\.+|\.+$/g, '');
  if (!prefix || !/^\d+(?:\.\d+){1,3}$/.test(prefix)) return;
  const parts = prefix.split('.').map(Number);
  if (parts.every(n => n <= 2147483647)) return parts;
}

function newest(a, b) {
  for (let i = 0; i < 4; i++) {
    const diff = (b.parts[i] ?? -1) - (a.parts[i] ?? -1);
    if (diff) return diff;
  }
  return b.date.localeCompare(a.date);
}

export function collectReleases(items) {
  const rows = [];
  for (const item of items) {
    const channel = channelOf(item);
    const parts = parseVersion(item.tag_name);
    if (!channel || !parts) continue;
    const asset = item.assets?.find(a => /^LenovoLegionToolkitSetup.*\.exe$/i.test(a.name));
    const digest = asset?.digest;
    const url = asset?.browser_download_url;
    rows.push({
      channel, parts, version: 'v' + parts.join('.'),
      date: item.published_at || item.created_at || '',
      notes: releasesUrl + '/tag/' + encodeURIComponent(item.tag_name),
      href: url?.startsWith(releasesUrl + '/download/') ? url : null,
      bytes: asset?.size, downloads: asset?.download_count,
      hash: /^sha256:[a-f0-9]{64}$/i.test(digest) ? digest.slice(7) : null,
    });
  }
  return rows.sort(newest);
}

export async function fetchReleases() {
  const items = [];
  const signal = AbortSignal.timeout(10000);
  for (let page = 1; ; page++) {
    const url = api + '?per_page=100' + (page === 1 ? '' : '&page=' + page);
    const response = await fetch(url, { signal, cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } });
    if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
    const chunk = await response.json();
    if (!Array.isArray(chunk)) throw new Error('Invalid release list');
    items.push(...chunk);
    if (!response.headers.get('link')?.includes('rel="next"')) break;
  }
  return collectReleases(items);
}

export function formatRelease(row, lang, unit) {
  const date = row.date ? new Date(row.date).toISOString().slice(0, 10) : '—';
  const size = row.bytes ? (row.bytes / 1048576).toFixed(1) + ' MB' : '—';
  const count = row.downloads != null ? row.downloads.toLocaleString(lang) + ' ' + unit : '';
  return { date, size, meta: [size, date, count].filter(Boolean).join(' · ') };
}
