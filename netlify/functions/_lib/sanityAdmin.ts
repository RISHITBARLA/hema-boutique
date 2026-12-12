import { createClient, type SanityClient } from '@sanity/client';

let cachedClient: SanityClient | null = null;

export function getSanityAdminClient(): SanityClient {
  if (cachedClient) {
    return cachedClient;
  }

  const projectId = (
    process.env.SANITY_PROJECT_ID ||
    process.env.VITE_SANITY_PROJECT_ID ||
    ''
  ).trim();
  const dataset =
    (
      process.env.SANITY_DATASET ||
      process.env.VITE_SANITY_DATASET ||
      'production'
    ).trim() || 'production';
  const token = (process.env.SANITY_WRITE_TOKEN || '').trim();

  if (!projectId) {
    throw new Error('Missing SANITY_PROJECT_ID server environment variable.');
  }

  if (!token) {
    throw new Error('Missing SANITY_WRITE_TOKEN server environment variable.');
  }

  cachedClient = createClient({
    projectId,
    dataset,
    apiVersion: '2025-01-01',
    token,
    useCdn: false,
    perspective: 'raw',
  });

  return cachedClient;
}
