import { createClient, type SanityClient } from '@sanity/client';
import {
  createImageUrlBuilder,
  type ImageUrlBuilder,
  type SanityImageSource,
} from '@sanity/image-url';

const projectId = (import.meta.env.VITE_SANITY_PROJECT_ID || '').trim();
const dataset = (import.meta.env.VITE_SANITY_DATASET || 'production').trim() || 'production';
const apiVersion =
  (import.meta.env.VITE_SANITY_API_VERSION || '2025-01-01').trim() || '2025-01-01';

export const isSanityConfigured = projectId.length > 0;

/**
 * Public read-only Sanity CDN client.
 * Never configure or expose Sanity write tokens in frontend code.
 */
export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null;

const imageBuilder: ImageUrlBuilder | null = sanityClient
  ? createImageUrlBuilder(sanityClient)
  : null;

export function urlFor(source: SanityImageSource): ImageUrlBuilder {
  if (!imageBuilder) {
    throw new Error(
      'Sanity image URL builder called while VITE_SANITY_PROJECT_ID is not configured.',
    );
  }
  return imageBuilder.image(source).auto('format');
}

export interface ResponsiveImageOptions {
  width?: number;
  height?: number;
  quality?: number;
}

export function buildSanityImageUrl(
  source: SanityImageSource | null | undefined,
  options: ResponsiveImageOptions = {},
): string {
  if (!source || !imageBuilder) {
    return '';
  }

  const { width = 1200, height, quality = 82 } = options;
  let builder = urlFor(source).width(width).quality(quality);

  if (typeof height === 'number' && height > 0) {
    builder = builder.height(height).fit('crop');
  } else {
    builder = builder.fit('max');
  }

  return builder.url();
}
