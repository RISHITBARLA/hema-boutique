import type { CompressedImagePayload } from '@/lib/imageCompression';

export interface AdminImageItem {
  key: string;
  assetId: string;
  url: string;
  alt?: string;
  caption?: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
  isActive: boolean;
}

export interface AdminDesign {
  id: string;
  designId: string;
  title: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  images: AdminImageItem[];
  priceType: 'fixed' | 'starting' | 'enquiry';
  priceAmount?: number;
  craftingTime: string;
  description: string;
  customerFabricAvailable: boolean;
  boutiqueFabricAvailable: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  showInGallery: boolean;
  displayOrder: number;
}

export interface AdminReelSetting {
  key: string;
  title: string;
  categoryLabel: string;
  duration: string;
  description?: string;
  reelUrl: string;
  embedUrl?: string;
  videoUrl?: string;
  videoAssetId?: string;
  thumbnailAssetId?: string;
  thumbnailUrl?: string;
}

export interface AdminSettings {
  whatsappNumber: string;
  contactPhone: string;
  instagramUrl: string;
  instagramHandle: string;
  businessHours: string;
  address: string;
  announcementText: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroImageAssetId?: string;
  heroImageUrl?: string;
  clearHeroImage?: boolean;
  promotionalReels?: AdminReelSetting[];
}

export interface CreateAdminDesignPayload {
  title: string;
  categoryId: string;
  priceType: 'fixed' | 'starting' | 'enquiry';
  priceAmount?: number;
  craftingTime: string;
  description: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  showInGallery: boolean;
  images: Array<{ assetId: string; alt?: string }>;
}

export interface UpdateAdminDesignPayload {
  id: string;
  title: string;
  categoryId: string;
  priceType: 'fixed' | 'starting' | 'enquiry';
  priceAmount?: number;
  craftingTime: string;
  description: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  showInGallery: boolean;
  images: Array<{ key?: string; assetId: string; alt?: string; caption?: string }>;
}

const BASE = '/.netlify/functions';

async function requestJson<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${BASE}/${path}`, {
    ...options,
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & T;

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  return data;
}

export async function checkAdminSession(): Promise<{
  authenticated: boolean;
  configured: boolean;
}> {
  return requestJson('admin-auth', { method: 'GET' });
}

export async function loginAdmin(password: string): Promise<void> {
  await requestJson('admin-auth', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export async function logoutAdmin(): Promise<void> {
  await requestJson('admin-auth', { method: 'DELETE' });
}

export async function uploadAdminPhoto(
  image: CompressedImagePayload,
): Promise<{ assetId: string; url: string }> {
  return requestJson('admin-upload', {
    method: 'POST',
    body: JSON.stringify({
      fileBase64: image.fileBase64,
      filename: image.filename,
      contentType: image.contentType,
    }),
  });
}

export async function uploadAdminVideoFile(file: File): Promise<{
  assetId: string;
  url: string;
}> {
  const fileBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const base64 = res.includes(',') ? res.split(',')[1] || '' : res;
      if (!base64) {
        reject(new Error('Failed to encode video file.'));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Unable to read selected video file.'));
    reader.readAsDataURL(file);
  });

  return requestJson('admin-upload', {
    method: 'POST',
    body: JSON.stringify({
      fileBase64,
      filename: file.name,
      contentType: file.type || 'video/mp4',
    }),
  });
}

export async function fetchAdminCatalogue(): Promise<{
  designs: AdminDesign[];
  categories: AdminCategory[];
}> {
  return requestJson('admin-designs', { method: 'GET' });
}

export async function createAdminCategory(
  name: string,
): Promise<{ category: AdminCategory }> {
  return requestJson('admin-designs', {
    method: 'POST',
    body: JSON.stringify({ action: 'createCategory', name }),
  });
}

export async function createAdminDesign(
  payload: CreateAdminDesignPayload,
): Promise<{ design: AdminDesign | null }> {
  return requestJson('admin-designs', {
    method: 'POST',
    body: JSON.stringify({ action: 'createDesign', ...payload }),
  });
}

export async function updateAdminDesign(
  payload: UpdateAdminDesignPayload,
): Promise<{ design: AdminDesign | null }> {
  return requestJson('admin-designs', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminDesign(id: string): Promise<void> {
  await requestJson(`admin-designs?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export async function fetchAdminSettings(): Promise<{
  settings: AdminSettings;
}> {
  return requestJson('admin-settings', { method: 'GET' });
}

export async function updateAdminSettings(
  payload: AdminSettings,
): Promise<{ settings: AdminSettings }> {
  return requestJson('admin-settings', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}
