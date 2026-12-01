/**
 * The public feed: published notes and guides, newest first.
 * `/rss.xml` and `/feed` both read this list.
 */
import { site } from '@/config/site';
import { getPublishedGuides, getPublishedNotes, guideHref, noteHref } from '@/lib/content';

export interface FeedItem {
  title: string;
  href: string;
  publishedAt: Date;
  description: string;
  kind: 'Note' | 'Guide';
}

export async function getFeedItems(): Promise<FeedItem[]> {
  const [notes, guides] = await Promise.all([getPublishedNotes(), getPublishedGuides()]);
  return [
    ...notes.map((note) => ({
      title: note.data.title,
      href: noteHref(note),
      publishedAt: note.data.publishedAt,
      description: note.data.description,
      kind: 'Note' as const,
    })),
    ...guides.map((guide) => ({
      title: guide.data.title,
      href: guideHref(guide),
      publishedAt: guide.data.publishedAt,
      description: guide.data.description,
      kind: 'Guide' as const,
    })),
  ].sort((a, b) => b.publishedAt.valueOf() - a.publishedAt.valueOf());
}

export function feedUrl(): string {
  return `${site.url}/rss.xml`;
}
