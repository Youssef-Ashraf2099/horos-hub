import type { APIRoute } from 'astro';

const SITE_ROOT = (import.meta.env.SITE || 'https://horos-hub.vercel.app').replace(/\/+$/, '');

export const prerender = true;

export const GET: APIRoute = () => {
  const modules = import.meta.glob('./**/*.{astro,md,mdx}');
  const today = new Date().toISOString().split('T')[0];

  const routeEntries = Object.keys(modules)
    .map((filePath) => {
      // Convert file path like './index.astro' or './docs/architecture.mdx' to canonical route
      const route = filePath
        .replace(/^\./, '')
        .replace(/\.(astro|md|mdx)$/, '')
        .replace(/\/index$/, '/');
      const normalizedRoute = route === '' || route === '/' ? '/' : route.endsWith('/') ? route : `${route}/`;
      const priority =
        normalizedRoute === '/'
          ? '1.0'
          : normalizedRoute === '/docs/'
            ? '0.9'
            : normalizedRoute === '/docs/quickstart/'
              ? '0.8'
              : '0.9';
      return { loc: `${SITE_ROOT}${normalizedRoute}`, priority };
    })
    .sort((a, b) => Number(b.priority) - Number(a.priority) || a.loc.localeCompare(b.loc));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
