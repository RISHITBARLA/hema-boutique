export interface CompressedImagePayload {
  fileBase64: string;
  filename: string;
  contentType: string;
  previewUrl: string;
  compressedBytes: number;
}

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.82;

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Unable to read image file "${file.name}".`));
    };
    img.src = objectUrl;
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] || '' : result;
      if (!base64) {
        reject(new Error('Failed to encode compressed photo.'));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read compressed photo.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Resizes and compresses a phone camera image client-side using HTML Canvas
 * so large mobile uploads complete quickly and remain within Netlify payload limits.
 */
export async function compressImageFile(
  file: File,
): Promise<CompressedImagePayload> {
  const img = await loadImageElement(file);
  const srcWidth = img.naturalWidth || img.width;
  const srcHeight = img.naturalHeight || img.height;

  if (!srcWidth || !srcHeight) {
    throw new Error(`Invalid image dimensions for "${file.name}".`);
  }

  const scale = Math.min(1, MAX_DIMENSION / Math.max(srcWidth, srcHeight));
  const targetWidth = Math.max(1, Math.round(srcWidth * scale));
  const targetHeight = Math.max(1, Math.round(srcHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser canvas is unavailable for image resizing.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const outputType = 'image/jpeg';
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (!result) {
          reject(new Error('Failed to compress photo.'));
          return;
        }
        resolve(result);
      },
      outputType,
      JPEG_QUALITY,
    );
  });

  const fileBase64 = await blobToBase64(blob);
  const previewUrl = URL.createObjectURL(blob);
  const baseName = file.name.replace(/\.[^/.]+$/, '') || 'design-photo';

  return {
    fileBase64,
    filename: `${baseName}.jpg`,
    contentType: outputType,
    previewUrl,
    compressedBytes: blob.size,
  };
}
