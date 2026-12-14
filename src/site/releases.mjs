import { validateUserNotes } from './notes.mjs';

const releaseBase = 'https://github.com/misaya/chamii-releases/releases/';

function isReleaseUrl(value, download = false) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.origin === 'https://github.com'
      && !url.username && !url.password && !url.search && !url.hash
      && url.pathname.startsWith(`${new URL(releaseBase).pathname}${download ? 'download/' : 'tag/'}`);
  } catch {
    return false;
  }
}

export function normalizeReleases(items) {
  if (!Array.isArray(items)) throw new Error('Expected a release array.');
  return items.filter((item) => !item.draft).map((item) => {
    if (!/^v\d+\.\d+\.\d+(?:-rc\.\d+)?$/.test(item.tag_name)
      || !Number.isFinite(Date.parse(item.published_at)) || !isReleaseUrl(item.html_url)
      || !Array.isArray(item.assets) || typeof item.prerelease !== 'boolean') {
      throw new Error(`Invalid published release: ${item.tag_name}`);
    }
    const assets = item.assets.map((asset) => {
      if (typeof asset.name !== 'string' || !Number.isSafeInteger(asset.size) || asset.size < 0
        || !isReleaseUrl(asset.browser_download_url, true)) {
        throw new Error(`Invalid asset in ${item.tag_name}`);
      }
      return { name: asset.name, size: asset.size, url: asset.browser_download_url };
    });
    return {
      tag: item.tag_name,
      beta: item.prerelease || item.tag_name.includes('-rc.'),
      date: item.published_at,
      url: item.html_url,
      userNotes: item.user_notes == null ? null : validateUserNotes(item.user_notes),
      assets,
    };
  }).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export function installers(release, platform) {
  return release.assets.filter(({ name }) => platform === 'windows'
    ? /windows.*\.(exe|msi)$/i.test(name)
    : /macos.*\.(zip|dmg)$/i.test(name));
}

export function availablePlatforms(release) {
  return ['windows', 'macos'].filter((platform) => installers(release, platform).length > 0);
}

export function detectPlatform(browser) {
  const agent = browser.userAgent || '';
  const platform = browser.userAgentData?.platform || browser.platform || '';
  if (/Android|iPhone|iPad|iPod/i.test(agent)
    || (/Mac/i.test(platform) && browser.maxTouchPoints > 1)) return null;
  if (browser.userAgentData?.platform) {
    if (/^Windows$/i.test(platform)) return 'windows';
    if (/^macOS$/i.test(platform)) return 'macos';
    return null;
  }
  if (/^Win/i.test(platform) || /\bWindows NT\b/i.test(agent)) return 'windows';
  if (/^Mac/i.test(platform) || /\bMacintosh\b/i.test(agent)) return 'macos';
  return null;
}

export function downloadOptions(release, platform) {
  const available = availablePlatforms(release);
  const primary = available.includes(platform) ? platform : null;
  return { primary, others: available.filter((item) => item !== primary) };
}

export function publishedAt(value, locale, timeZone) {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZoneName: 'shortOffset', timeZone,
  }).format(new Date(value));
}
