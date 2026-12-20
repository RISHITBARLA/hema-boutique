import type { Handler, HandlerEvent } from '@netlify/functions';

interface SitemapDesignRow {
  slug?: string;
  _updatedAt?: string;
}

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/designs', changefreq: 'daily', priority: '0.9' },
  { path: '/gallery', changefreq: 'weekly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
];

function getHeader(
  headers: HandlerEvent['headers'],
  name: string,
): string | undefined {
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) {
      return value;
    }
  }
  return undefined;
}

function resolveSiteUrl(headers: HandlerEvent['headers']): string {
  const envUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (envUrl) {
    return envUrl;
  }

  const host = (getHeader(headers, 'x-forwarded-host') || getHeader(headers, 'host') || '').trim();
  if (host) {
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    const proto =
      getHeader(headers, 'x-forwarded-proto') || (isLocal ? 'http' : 'https');
    return `${proto}://${host}`.replace(/\/+$/, '');
  }

  return 'https://hemaasboutique.com';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchPublishedDesignSlugs(): Promise<SitemapDesignRow[]> {
  const projectId = (
    process.env.SANITY_PROJECT_ID ||
    process.env.VITE_SANITY_PROJECT_ID ||
    ''
  ).trim();
  if (!projectId) {
    return [];
  }

  const dataset =
    (
      process.env.SANITY_DATASET ||
      process.env.VITE_SANITY_DATASET ||
      'production'
    ).trim() || 'production';

  const query = `*[_type == "design" && defined(slug.current)] | order(displayOrder asc, _createdAt desc) { "slug": slug.current, _updatedAt }`;
  const endpoint = `https://${encodeURIComponent(
    projectId,
  )}.apicdn.sanity.io/v2025-01-01/data/query/${encodeURIComponent(
    dataset,
  )}?perspective=published&query=${encodeURIComponent(query)}`;

  const response = await fetch(endpoint, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(4000),
  });

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as { result?: SitemapDesignRow[] };
  return Array.isArray(data.result) ? data.result : [];
}

export const handler: Handler = async (event) => {
  const siteUrl = resolveSiteUrl(event.headers);
  let designRows: SitemapDesignRow[] = [];

  try {
    designRows = await fetchPublishedDesignSlugs();
  } catch {
    designRows = [];
  }

  const today = new Date().toISOString().split('T')[0];

  const staticEntries = STATIC_ROUTES.map(
    (route) => `  <url>
    <loc>${escapeXml(`${siteUrl}${route.path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  );

  const seenSlugs = new Set<string>();
  const designEntries: string[] = [];

  for (const row of designRows) {
    const slug = row.slug?.trim();
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const lastmod = row._updatedAt
      ? row._updatedAt.split('T')[0]
      : today;

    designEntries.push(`  <url>
    <loc>${escapeXml(`${siteUrl}/designs/${encodeURIComponent(slug)}`)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...designEntries].join('\n')}
</urlset>
`;

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
    body: xml,
  };
};
