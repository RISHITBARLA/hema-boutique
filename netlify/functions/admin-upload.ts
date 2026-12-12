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

const ALLOWED_CONTENT_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB limit for Netlify JSON payload safety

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
    return jsonResponse(400, { error: 'Image payload is required.' });
  }

  const rawContentType = (body.contentType || 'image/jpeg').toLowerCase().trim();
  const contentType = rawContentType === 'image/jpg' ? 'image/jpeg' : rawContentType;
  if (!ALLOWED_CONTENT_TYPES.has(contentType)) {
    return jsonResponse(400, {
      error: 'Unsupported image format. Please use JPEG, PNG, or WebP.',
    });
  }

  const base64Data = body.fileBase64.includes(',')
    ? body.fileBase64.split(',').pop() || ''
    : body.fileBase64;

  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0) {
    return jsonResponse(400, { error: 'Uploaded image is empty or corrupted.' });
  }

  if (buffer.length > MAX_IMAGE_BYTES) {
    return jsonResponse(413, {
      error: 'Image exceeds 5 MB limit. Please select a smaller image.',
    });
  }

  const safeFilename = (body.filename || 'design-photo.jpg')
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .slice(0, 80);

  try {
    const client = getSanityAdminClient();
    const asset = await client.assets.upload('image', buffer, {
      filename: safeFilename,
      contentType,
    });

    return jsonResponse(200, {
      assetId: asset._id,
      url: asset.url,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Failed to upload image to Sanity.';
    return jsonResponse(500, { error: message });
  }
};
