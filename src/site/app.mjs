import { locales, resolveLocale } from './locales.mjs';
import { detectPlatform, downloadOptions, installers, normalizeReleases, publishedAt } from './releases.mjs';

const params = new URLSearchParams(location.search);
let locale = locales[params.get('lang')] ? params.get('lang') : resolveLocale(navigator.languages);
let channel = params.get('channel') === 'stable' ? 'stable' : 'beta';
let selectedTag = params.get('version');
let releases = [];
let state = 'loading';
const $ = (selector) => document.querySelector(selector);
const t = (key) => locales[locale].messages[key];
const currentPlatform = detectPlatform(navigator);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(text, href, className) {
  const node = element('a', className, text);
  node.href = href;
  return node;
}

function date(value) {
  const time = element('time', '', publishedAt(value, locale));
  time.dateTime = value;
  time.title = new Date(value).toISOString();
  return time;
}

function platformCard(release, platform) {
  const card = element('div', 'platform');
  const title = element('div', 'platform-title');
  const icon = element('span', 'platform-icon', platform === 'windows' ? '⊞' : '◉');
  icon.setAttribute('aria-hidden', 'true');
  title.append(icon, element('span', '', platform === 'windows' ? 'Windows' : 'macOS'));
  card.append(title);
  const files = installers(release, platform);
  for (const file of files) {
    const download = link('', file.url, 'download-link');
    const label = element('div');
    const architecture = /(?:-|_)(x64|arm64|x86|universal)(?:[-_.]|$)/i.exec(file.name)?.[1];
    label.append(element('span', '', `${t('downloads')}${architecture ? ` · ${architecture}` : ''}`));
    label.append(element('div', 'download-meta', `${(file.size / 1024 / 1024).toLocaleString(locale, { maximumFractionDigits: 1 })} MB · ${file.name.split('.').at(-1).toUpperCase()}`));
    const arrow = element('span', '', '↓');
    arrow.setAttribute('aria-hidden', 'true');
    download.setAttribute('aria-label', `${t('downloads')} ${file.name}`);
    download.append(label, arrow);
    card.append(download);
  }
  return card;
}

function downloadSection(release) {
  const section = element('div', 'download-options');
  const options = downloadOptions(release, currentPlatform);
  if (options.primary) {
    const card = platformCard(release, options.primary);
    card.classList.add('primary-download');
    card.querySelector('.platform-title').append(element('span', 'badge', t('currentSystem')));
    section.append(card);
  } else {
    section.append(element('p', 'platform-hint',
      t(currentPlatform || !options.others.length ? 'noSystemDownload' : 'chooseSystem')));
  }
  if (options.others.length) {
    const platforms = element('div', 'platform-grid');
    platforms.append(...options.others.map((platform) => platformCard(release, platform)));
    if (currentPlatform) {
      const otherSystems = element('details', 'other-downloads');
      otherSystems.append(element('summary', '', t('otherSystems')), platforms);
      section.append(otherSystems);
    } else section.append(platforms);
  }
  return section;
}

function render() {
  document.documentElement.lang = locale;
  document.title = `Chamii · ${t('releases')}`;
  $('meta[name="description"]').content = t('subtitle');
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $('#product-image').alt = t('productImage');
  $('#language-label').textContent = locales[locale].name;
  $('#language-trigger').setAttribute('aria-label', `${t('language')}: ${locales[locale].name}`);
  $('#languages').setAttribute('aria-label', t('language'));
  $('#channels').setAttribute('aria-label', t('releases'));
  document.querySelectorAll('[data-channel]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.channel === channel));
  });
  $('#languages').replaceChildren(...Object.entries(locales).map(([code, value]) => {
    const button = element('button', '', value.name);
    button.type = 'button';
    button.lang = code;
    button.setAttribute('aria-pressed', String(code === locale));
    button.addEventListener('click', () => {
      locale = code;
      $('.language-menu').open = false;
      updateUrl();
      render();
      $('#language-trigger').focus();
    });
    return button;
  }));
  $('#release').replaceChildren();
  $('#history').replaceChildren();
  $('#status').replaceChildren();
  $('.history-section').hidden = state !== 'ready';
  if (state !== 'ready') {
    $('#status').append(document.createTextNode(t(state === 'loading' ? 'loading' : 'error')));
    if (state === 'error') {
      const retry = element('button', '', t('retry'));
      retry.type = 'button';
      retry.addEventListener('click', load);
      $('#status').append(retry);
    }
    return;
  }
  const matching = releases.filter((release) => channel === 'stable' ? !release.beta : true);
  const latest = matching.find((release) => release.tag === selectedTag) || matching[0];
  if (!latest) {
    $('#release').append(element('div', 'empty', t('empty')));
    $('.history-section').hidden = true;
    return;
  }
  const content = element('div', 'release-content');
  const heading = element('div', 'version-row');
  heading.append(element('span', 'version', latest.tag), element('span', 'badge', t(latest.beta ? 'beta' : 'stable')));
  const publication = element('div', 'release-date');
  publication.append(date(latest.date));
  content.append(heading, publication);
  content.append(downloadSection(latest));
  if (latest.beta) content.append(element('p', 'channel-hint', t('betaHint')));
  const notes = element('section', 'release-notes');
  notes.setAttribute('aria-labelledby', 'release-notes-heading');
  const notesHeading = element('h3', '', t('notes'));
  notesHeading.id = 'release-notes-heading';
  const notesBody = element('div', 'notes-body');
  if (latest.userNotes) {
    const entry = latest.userNotes[locale];
    notesBody.append(element('p', 'notes-summary', entry.summary));
    for (const section of entry.sections) {
      const group = element('div', 'notes-group');
      const list = element('ul');
      list.append(...section.items.map((item) => element('li', '', item)));
      group.append(element('h4', '', section.title), list);
      notesBody.append(group);
    }
  } else notesBody.textContent = t('noNotes');
  notes.append(notesHeading, notesBody);
  content.append(notes);
  const links = element('div', 'release-links');
  const sums = latest.assets.find((asset) => asset.name === 'SHA256SUMS');
  if (sums) links.append(link(`${t('checksums')} ↓`, sums.url));
  $('#release').append(content);
  if (links.childElementCount) $('#release').append(links);
  for (const release of matching.filter((release) => release.tag !== latest.tag)) {
    const row = element('div', 'history-row');
    const version = element('div', 'history-version');
    version.append(element('span', '', release.tag), element('span', 'badge', t(release.beta ? 'beta' : 'stable')));
    const publication = element('span', 'history-date');
    publication.append(date(release.date));
    const view = element('button', 'history-view', t('notes'));
    view.type = 'button';
    view.setAttribute('aria-label', `${release.tag} · ${t('notes')}`);
    view.addEventListener('click', () => {
      selectedTag = release.tag;
      updateUrl();
      render();
      $('.download-panel').scrollIntoView({ block: 'start' });
    });
    row.append(version, publication, view);
    $('#history').append(row);
  }
  $('.history-section').hidden = matching.length < 2;
}

function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  url.searchParams.set('channel', channel);
  if (selectedTag) url.searchParams.set('version', selectedTag);
  else url.searchParams.delete('version');
  history.replaceState(null, '', url);
}

async function load() {
  state = 'loading';
  render();
  try {
    const response = await fetch('./releases.json', { cache: 'no-cache', signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Release data HTTP ${response.status}`);
    const data = await response.json();
    // Validate the generated file again before placing remote URLs in the document.
    releases = normalizeReleases(data.releases.map((release) => ({
      tag_name: release.tag, draft: false, prerelease: release.beta,
      published_at: release.date, html_url: release.url,
      user_notes: release.userNotes,
      assets: release.assets.map((asset) => ({ name: asset.name, size: asset.size, browser_download_url: asset.url })),
    })));
    if (!params.has('channel')) channel = releases.some((release) => !release.beta) ? 'stable' : 'beta';
    state = 'ready';
  } catch (error) {
    console.error('Cannot load release data:', error);
    state = 'error';
  }
  render();
}

document.querySelectorAll('[data-channel]').forEach((button) => {
  button.addEventListener('click', () => {
    channel = button.dataset.channel;
    selectedTag = null;
    params.set('channel', channel);
    updateUrl();
    render();
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && $('.language-menu').open) {
    $('.language-menu').open = false;
    $('#language-trigger').focus();
  }
  if (event.key === 'ArrowDown' && event.target === $('#language-trigger')) {
    event.preventDefault();
    $('.language-menu').open = true;
    $('#languages button[aria-pressed="true"]').focus();
  } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) && $('#languages').contains(event.target)) {
    event.preventDefault();
    const buttons = Array.from($('#languages').querySelectorAll('button'));
    const current = buttons.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus();
  }
});
document.addEventListener('click', (event) => {
  if (!$('.language-menu').contains(event.target)) $('.language-menu').open = false;
});
$('#year').textContent = new Date().getFullYear();
await load();
