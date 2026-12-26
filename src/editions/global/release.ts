import { fetchReleases } from './github.mjs';

export async function latest() {
  const releases = await fetchReleases();
  const stable = releases.find(row => row.channel === 'stable');
  return stable && { ...stable, recheck: true };
}
