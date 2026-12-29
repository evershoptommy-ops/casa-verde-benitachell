// Sitemap: de vier homepages (met hreflang) en, zodra die er is, de Nederlandse blog met zijn artikelen.
// De blog leest het adres uit src/data/blog.ts en de artikelen uit src/content/blog (tonen: false telt niet mee).
import type { APIRoute } from 'astro';

const talen = [['en', '/'], ['nl', '/nl/'], ['de', '/de/'], ['es', '/es/']] as const;
const blogData = import.meta.glob<{ blog: { pad: string } }>('../data/blog.ts', { eager: true });
const artikelen = import.meta.glob<{ frontmatter: { tonen?: boolean; datum?: string; bijgewerkt?: string } }>('../content/blog/*.md', { eager: true });

export const GET: APIRoute = ({ site }) => {
  const basis = site!.href.replace(/\/$/, '');
  const alternates = talen.map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${basis}${p}"/>`).join('\n')
    + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${basis}/"/>`;
  const urls = talen.map(([, p], i) => `  <url>\n    <loc>${basis}${p}</loc>\n    <priority>${i === 0 ? '1.0' : '0.9'}</priority>\n${alternates}\n  </url>`);
  const pad = Object.values(blogData)[0]?.blog.pad;
  if (pad) {
    urls.push(`  <url>\n    <loc>${basis}${pad}</loc>\n    <priority>0.7</priority>\n  </url>`);
    for (const [bestand, a] of Object.entries(artikelen)) {
      if (a.frontmatter.tonen === false) continue;
      const slug = bestand.split('/').pop()!.replace(/\.md$/, '');
      const datum = a.frontmatter.bijgewerkt ?? a.frontmatter.datum;
      const lastmod = datum ? `\n    <lastmod>${new Date(datum).toISOString().slice(0, 10)}</lastmod>` : '';
      urls.push(`  <url>\n    <loc>${basis}${pad}${slug}/</loc>${lastmod}\n    <priority>0.6</priority>\n  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
