import type { Handler, HandlerResponse } from '@netlify/functions';
import { CATALOGUE_QUERY } from '../../src/services/catalogueQueries';

// This endpoint never accepts custom queries, forwards cookies or uses a Sanity token.
export const handler: Handler = async (event): Promise<HandlerResponse> => {
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, headers: { Allow: 'GET' }, body: '' };
  }

  const project = process.env.SANITY_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || process.env.VITE_SANITY_DATASET || 'production';
  if (!project) return { statusCode: 503, body: 'Catalogue unavailable' };

  const url = new URL(`https://${project}.apicdn.sanity.io/v2025-01-01/data/query/${encodeURIComponent(dataset)}`);
  url.searchParams.set('perspective', 'published');
  url.searchParams.set('query', CATALOGUE_QUERY);

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Catalogue request failed');
    const { result } = await response.json() as { result?: unknown };
    if (!result) throw new Error('Empty catalogue response');
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
      body: JSON.stringify(result),
    };
  } catch {
    return { statusCode: 502, body: 'Catalogue unavailable' };
  }
};
