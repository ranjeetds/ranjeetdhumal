import type { APIRoute } from 'astro';
import { site } from '@/config/site';
import { getFeedItems } from '@/lib/feed';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Published lessons only. Planned videos and queued research are not feed items. */
export const GET: APIRoute = async () => {
  const entries = await getFeedItems();
  const items = entries
    .map((entry) => {
      const link = new URL(entry.href, site.url).href;
      return `<item>
        <title>${escapeXml(entry.title)}</title>
        <link>${link}</link>
        <guid>${link}</guid>
        <pubDate>${entry.publishedAt.toUTCString()}</pubDate>
        <description>${escapeXml(entry.description)}</description>
      </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${site.url}</link>
    <description>${escapeXml(site.description)}</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
