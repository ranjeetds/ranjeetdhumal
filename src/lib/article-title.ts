/**
 * Titles of published notes and guides, keyed by their public path.
 * Link labels should follow the article's frontmatter rather than a second copy.
 */
import {
  getPublishedGuides,
  getPublishedNotes,
  guideHref,
  noteHref,
  type Guide,
  type Note,
} from '@/lib/content';

export function articleTitleMap(notes: readonly Note[], guides: readonly Guide[]): Map<string, string> {
  const titles = new Map<string, string>();
  for (const note of notes) titles.set(noteHref(note), note.data.title);
  for (const guide of guides) titles.set(guideHref(guide), guide.data.title);
  return titles;
}

export async function loadArticleTitles(): Promise<Map<string, string>> {
  const [notes, guides] = await Promise.all([getPublishedNotes(), getPublishedGuides()]);
  return articleTitleMap(notes, guides);
}

/** The live article title for an internal path, or the stored fallback when the path is not an article. */
export function titleFor(titles: Map<string, string>, href: string | undefined, fallback: string): string {
  if (!href) return fallback;
  const path = href.split('#')[0] ?? href;
  return titles.get(path) ?? fallback;
}
