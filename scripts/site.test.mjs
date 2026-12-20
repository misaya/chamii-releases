import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { availablePlatforms, detectPlatform, downloadOptions, installers, normalizeReleases, publishedAt } from '../src/site/releases.mjs';
import { keys, locales, resolveLocale } from '../src/site/locales.mjs';
import { validateUserNotes } from '../src/site/notes.mjs';

const userNotes = JSON.parse(readFileSync(new URL('../docs/releases/v1.1.0-rc.4.json', import.meta.url), 'utf8'));

function release(overrides = {}) {
  return {
    tag_name: 'v1.1.0-rc.4',
    draft: false,
    prerelease: true,
    published_at: '2026-12-12T18:19:48Z',
    html_url: 'https://github.com/misaya/chamii-releases/releases/tag/v1.1.0-rc.4',
    assets: ['chamii-windows-x64-setup.exe', 'chamii-windows-x64-setup.exe.sig', 'SHA256SUMS'].map((name) => ({
      name, size: 1024, browser_download_url: `https://github.com/misaya/chamii-releases/releases/download/v1.1.0-rc.4/${name}`,
    })),
    ...overrides,
  };
}

test('excludes drafts, sorts publication dates and never invents missing platform downloads', () => {
  const releases = normalizeReleases([
    release({ published_at: '2026-12-10T00:00:00Z' }),
    release({ draft: true }),
    release(),
  ]);
  assert.equal(releases.length, 2);
  assert.equal(releases[0].date, '2026-12-12T18:19:48Z');
  assert.equal(installers(releases[0], 'windows').length, 1);
  assert.deepEqual(installers(releases[0], 'macos'), []);
  assert.deepEqual(availablePlatforms(releases[0]), ['windows']);
});

test('classifies rc tags as beta even if the GitHub prerelease flag is incorrect', () => {
  assert.equal(normalizeReleases([release({ prerelease: false })])[0].beta, true);
});

test('accepts macOS installers but not updater archives or signatures', () => {
  const assets = ['chamii-macos-arm64.zip', 'chamii-macos-arm64.app.tar.gz', 'chamii-macos-arm64.zip.sig'];
  assert.deepEqual(installers({ assets: assets.map((name) => ({ name })) }, 'macos').map((asset) => asset.name), [assets[0]]);
});

test('rejects malformed or off-repository release data rather than generating unsafe links', () => {
  assert.throws(() => normalizeReleases([release({ published_at: 'invalid' })]), /Invalid published release/);
  assert.throws(() => normalizeReleases([release({ html_url: 'javascript:alert(1)' })]), /Invalid published release/);
  assert.throws(() => normalizeReleases([release({ html_url: 'https://github.com.evil.example/misaya/chamii-releases/releases/tag/v1' })]), /Invalid published release/);
  assert.throws(() => normalizeReleases([release({ assets: [{ name: 'test.exe', size: 10, browser_download_url: 'https://example.com/test.exe' }] })]), /Invalid asset/);
  assert.throws(() => normalizeReleases([release({ assets: [{ name: 'test.exe', size: -1, browser_download_url: release().assets[0].browser_download_url }] })]), /Invalid asset/);
});

test('every desktop language has a complete, genuinely translated download-page resource', () => {
  const supported = ['zh-CN', 'en', 'de', 'fr', 'es', 'pt-PT', 'pt-BR', 'it', 'nl', 'pl', 'cs', 'sv', 'da', 'nb', 'fi', 'el', 'ro', 'hu', 'uk', 'ru', 'tr'];
  assert.deepEqual(Object.keys(locales), supported);
  for (const [code, { messages }] of Object.entries(locales)) {
    assert.deepEqual(Object.keys(messages), keys);
    for (const value of Object.values(messages)) assert.ok(typeof value === 'string' && value.trim());
    if (code !== 'en') {
      for (const key of ['title', 'subtitle', 'unavailable', 'error', 'language']) {
        assert.notEqual(messages[key], locales.en.messages[key], `${code}.${key}`);
      }
    }
  }
});

test('resolves regional preferences and preserves Portuguese variants', () => {
  assert.equal(resolveLocale(['zh-TW']), 'zh-CN');
  assert.equal(resolveLocale(['pt_BR']), 'pt-BR');
  assert.equal(resolveLocale(['pt-AO']), 'pt-PT');
  assert.equal(resolveLocale(['no-NO']), 'nb');
  assert.equal(resolveLocale(['fr-CA']), 'fr');
  assert.equal(resolveLocale(['ja-JP', 'de-DE']), 'de');
});

test('uses reader-friendly notes instead of exposing the technical release report', () => {
  const result = normalizeReleases([release({ user_notes: userNotes, body_html: '<h1>Internal build report</h1>' })])[0];
  assert.equal(result.userNotes, userNotes);
  assert.equal('notesHtml' in result, false);
  assert.equal(normalizeReleases([release()])[0].userNotes, null);
});

test('returns only platforms with installers, including macOS-only and no-installer versions', () => {
  const mac = release({
    assets: [{
      name: 'chamii-macos-arm64.zip', size: 1024,
      browser_download_url: 'https://github.com/misaya/chamii-releases/releases/download/v1.1.0-rc.4/chamii-macos-arm64.zip',
    }],
  });
  assert.deepEqual(availablePlatforms(normalizeReleases([mac])[0]), ['macos']);
  assert.deepEqual(availablePlatforms({ assets: [] }), []);
  assert.deepEqual(availablePlatforms({ assets: [...release().assets, ...mac.assets] }), ['windows', 'macos']);
});

test('publication time includes seconds and an explicit time-zone offset', () => {
  const formatted = publishedAt('2026-12-12T18:19:48Z', 'zh-CN', 'Asia/Shanghai');
  assert.match(formatted, /2026/);
  assert.match(formatted, /02:19:48/);
  assert.match(formatted, /GMT\+8/);
  assert.match(publishedAt('2026-12-12T18:19:48Z', 'en', 'UTC'), /18:19:48/);
});

test('detects desktop systems from client hints or legacy browser information', () => {
  assert.equal(detectPlatform({ userAgentData: { platform: 'Windows' } }), 'windows');
  assert.equal(detectPlatform({ userAgentData: { platform: 'macOS' } }), 'macos');
  assert.equal(detectPlatform({ platform: 'Win32' }), 'windows');
  assert.equal(detectPlatform({ platform: 'MacIntel', maxTouchPoints: 0 }), 'macos');
  assert.equal(detectPlatform({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }), 'windows');
  assert.equal(detectPlatform({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' }), 'macos');
});

test('does not mistake mobile, Linux, unknown systems or iPad desktop mode for a supported computer', () => {
  assert.equal(detectPlatform({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' }), null);
  assert.equal(detectPlatform({ platform: 'MacIntel', maxTouchPoints: 5 }), null);
  assert.equal(detectPlatform({ userAgentData: { platform: 'Android' }, userAgent: 'Android' }), null);
  assert.equal(detectPlatform({ userAgentData: { platform: 'Linux' } }), null);
  assert.equal(detectPlatform({ platform: 'Linux x86_64' }), null);
  assert.equal(detectPlatform({}), null);
});

test('recommends only an available installer for the current system and keeps other systems separate', () => {
  const windowsOnly = normalizeReleases([release()])[0];
  assert.deepEqual(downloadOptions(windowsOnly, 'windows'), { primary: 'windows', others: [] });
  assert.deepEqual(downloadOptions(windowsOnly, 'macos'), { primary: null, others: ['windows'] });
  assert.deepEqual(downloadOptions(windowsOnly, null), { primary: null, others: ['windows'] });
  const dual = { assets: [...windowsOnly.assets, { name: 'chamii-macos-arm64.zip' }] };
  assert.deepEqual(downloadOptions(dual, 'windows'), { primary: 'windows', others: ['macos'] });
  assert.deepEqual(downloadOptions(dual, 'macos'), { primary: 'macos', others: ['windows'] });
  assert.deepEqual(downloadOptions({ assets: [] }, 'windows'), { primary: null, others: [] });
});
test('reader-friendly notes cover all languages and preserve installation warnings', () => {
  assert.equal(validateUserNotes(userNotes), userNotes);
  for (const value of Object.values(userNotes)) {
    const text = JSON.stringify(value);
    assert.match(text, /v1\.1\.0-rc\.3/);
    assert.match(text, /Windows/);
    assert.match(text, /macOS/);
    assert.doesNotMatch(text, /GitHub|Node|rustc|Tauri|Ed25519|Authenticode|#[0-9]+|328acb43/);
  }
  const missing = structuredClone(userNotes);
  delete missing.fr;
  assert.throws(() => validateUserNotes(missing), /every supported language/);
  const incomplete = structuredClone(userNotes);
  incomplete.de.sections[0].items = [];
  assert.throws(() => validateUserNotes(incomplete), /Invalid reader-friendly/);
  const copied = structuredClone(userNotes);
  copied.fr.summary = copied.en.summary;
  assert.throws(() => validateUserNotes(copied), /Untranslated/);
});

test('RC6 notes cover every language and retain release-specific guidance', () => {
  const rc5 = JSON.parse(readFileSync(new URL('../docs/releases/v1.1.0-rc.5.json', import.meta.url), 'utf8'));
  const rc6 = JSON.parse(readFileSync(new URL('../docs/releases/v1.1.0-rc.6.json', import.meta.url), 'utf8'));
  validateUserNotes(rc6);
  for (const [code, entry] of Object.entries(rc6)) {
    assert.notEqual(entry.summary, rc5[code].summary, `${code}: RC6 needs its own summary`);
  }
  const english = JSON.stringify(rc6.en).toLowerCase();
  for (const term of ['windows', 'macos', 'v1.1.0-rc.3', 'fn', 'typeless', 'fakerinput', 'webview2', 'developer id', '10 minutes', 'real user data', 'physical dial']) {
    assert.ok(english.includes(term), `English RC6 notes missing ${term}`);
  }
});

test('the page has no repository navigation or GitHub-directed error messages', () => {
  const html = readFileSync(new URL('../src/site/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /href=["']https:\/\/github\.com/);
  assert.match(html, /language-globe/);
  for (const { messages } of Object.values(locales)) assert.doesNotMatch(messages.error, /github/i);
});
