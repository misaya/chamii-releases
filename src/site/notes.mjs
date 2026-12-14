import { locales } from './locales.mjs';

export function validateUserNotes(notes) {
  if (!notes || typeof notes !== 'object' || Array.isArray(notes)
    || Object.keys(notes).length !== Object.keys(locales).length) {
    throw new Error('Reader-friendly release notes must cover every supported language.');
  }
  const text = (value) => typeof value === 'string' && value.trim().length > 0;
  for (const code of Object.keys(locales)) {
    const entry = notes[code];
    if (!entry || !text(entry.summary) || !Array.isArray(entry.sections) || !entry.sections.length) {
      throw new Error(`Incomplete reader-friendly release notes: ${code}`);
    }
    for (const section of entry.sections) {
      if (!section || !text(section.title) || !Array.isArray(section.items)
        || !section.items.length || !section.items.every(text)) {
        throw new Error(`Invalid reader-friendly release-note section: ${code}`);
      }
    }
  }
  for (const [code, entry] of Object.entries(notes)) {
    if (code !== 'en' && entry.summary === notes.en.summary) {
      throw new Error(`Untranslated reader-friendly release notes: ${code}`);
    }
    if (entry.sections.length !== notes.en.sections.length
      || entry.sections.some((section, index) => section.items.length !== notes.en.sections[index].items.length)) {
      throw new Error(`Mismatched reader-friendly release-note structure: ${code}`);
    }
  }
  return notes;
}
