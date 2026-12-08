import type { MetadataRoute } from "next";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Same XML shape Next.js writes for app/sitemap.ts (urlset + image:image). */
export function sitemapResponse(entries: MetadataRoute.Sitemap): Response {
  const body = entries
    .map((e) => {
      const lm = e.lastModified ? new Date(e.lastModified).toISOString() : null;
      const imgs = (e.images ?? []).map((src) => `<image:image><image:loc>${esc(src)}</image:loc></image:image>`).join("");
      return (
        `<url><loc>${esc(e.url)}</loc>` +
        (lm ? `<lastmod>${lm}</lastmod>` : "") +
        (e.changeFrequency ? `<changefreq>${e.changeFrequency}</changefreq>` : "") +
        (e.priority !== undefined ? `<priority>${e.priority}</priority>` : "") +
        imgs +
        `</url>`
      );
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
