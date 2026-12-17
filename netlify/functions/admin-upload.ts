import type { Handler } from '@netlify/functions';
import {
  jsonResponse,
  parseJsonBody,
  requireAuthResponse,
} from './_lib/auth';
import { getSanityAdminClient } from './_lib/sanityAdmin';

interface UploadBody {
  fileBase64?: string;
  filename?: string;
  contentType?: string;
}

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const ALLOWED_VIDEO_TYPES = new Set(['video/mp4', 'video/webm']);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB limit for images
const MAX_VIDEO_BYTES = Math.floor(4.2 * 1024 * 1024); // ~4.2 MB binary keeps base64 JSON under Netlify 6 MB Lambda limit

export const handler: Handler = async (event) => {
  const authError = requireAuthResponse(event.headers);
  if (authError) {
    return authError;
  }

  if (event.httpMethod.toUpperCase() !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' });
  }

  const body = parseJsonBody<UploadBody>(event);
  if (!body || typeof body.fileBase64 !== 'string' || !body.fileBase64.trim()) {
    return jsonResponse(400, { error: 'Media payload is required.' });
  }

  const rawContentType = (body.contentType || 'image/jpeg').toLowerCase().trim();
  const contentType = rawContentType === 'image/jpg' ? 'image/jpeg' : rawContentType;
  const isImage = ALLOWED_IMAGE_TYPES.has(contentType);
  const isVideo = ALLOWED_VIDEO_TYPES.has(contentType);

  if (!isImage && !isVideo) {
    return jsonResponse(400, {
      error: 'Unsupported format. Please use JPEG, PNG, WebP for photos, or MP4/WebM for short videos.',
    });
  }

  const base64Data = body.fileBase64.includes(',')
    ? body.fileBase64.split(',').pop() || ''
    : body.fileBase64;

  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0) {
    return jsonResponse(400, { error: 'Uploaded file is empty or corrupted.' });
  }

  if (isImage && buffer.length > MAX_IMAGE_BYTES) {
    return jsonResponse(413, {
      error: 'Image exceeds 5 MB limit. Please select a smaller image.',
    });
  }

  if (isVideo && buffer.length > MAX_VIDEO_BYTES) {
    return jsonResponse(413, {
      error:
        'Direct video upload exceeds 4.2 MB serverless limit. Please trim/compress the clip or paste an Instagram Reel / external MP4 link.',
    });
  }

  const fallbackName = isVideo ? 'boutique-reel.mp4' : 'design-photo.jpg';
  const safeFilename = (body.filename || fallbackName)
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .slice(0, 80);

  try {
    const client = getSanityAdminClient();
    const asset = await client.assets.upload(isVideo ? 'file' : 'image', buffer, {
      filename: safeFilename,
      contentType,
    });

    return jsonResponse(200, {
      assetId: asset._id,
      url: asset.url,
      kind: isVideo ? 'video' : 'image',
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Failed to upload media to Sanity.';
    return jsonResponse(500, { error: message });
  }
};
