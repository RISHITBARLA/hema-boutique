import { randomUUID } from 'node:crypto';
import type { Handler } from '@netlify/functions';
import {
  jsonResponse,
  parseJsonBody,
  requireAuthResponse,
} from './_lib/auth';
import { getSanityAdminClient } from './_lib/sanityAdmin';

interface AdminReelDto {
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

interface AdminSettingsDto {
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
  promotionalReels?: AdminReelDto[];
}

interface RawReelItem {
  _key?: string;
  title?: string;
  categoryLabel?: string;
  duration?: string;
  description?: string;
  reelUrl?: string;
  embedUrl?: string;
  videoUrl?: string;
  videoFile?: {
    asset?: {
      _id?: string;
      url?: string;
    };
  };
  thumbnail?: {
    asset?: {
      _id?: string;
      url?: string;
    };
  };
}

interface RawSettingsDoc {
  _id?: string;
  whatsappNumber?: string;
  contactPhone?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  businessHours?: string;
  address?: string;
  announcementText?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroImage?: {
    asset?: {
      _id?: string;
      url?: string;
    };
  };
  promotionalReels?: RawReelItem[];
}

const SETTINGS_QUERY = `
  *[_type == "siteSettings" && !(_id in path("drafts.**"))] | order(_updatedAt desc) {
    _id,
    whatsappNumber,
    contactPhone,
    instagramUrl,
    instagramHandle,
    businessHours,
    address,
    announcementText,
    heroHeadline,
    heroSubheadline,
    heroImage {
      asset->{_id, url}
    },
    promotionalReels[] {
      _key,
      title,
      categoryLabel,
      duration,
      description,
      reelUrl,
      embedUrl,
      videoUrl,
      videoFile {
        asset->{_id, url}
      },
      thumbnail {
        asset->{_id, url}
      }
    }
  }
`;

function mapSettingsDto(doc: RawSettingsDoc | null): AdminSettingsDto {
  const reels: AdminReelDto[] = (doc?.promotionalReels ?? []).map((item, idx) => ({
    key: item._key || `reel-${idx + 1}`,
    title: item.title || '',
    categoryLabel: item.categoryLabel || 'Maggam Craft',
    duration: item.duration || '0:30',
    description: item.description || '',
    reelUrl: item.reelUrl || '',
    embedUrl: item.embedUrl || '',
    videoUrl: item.videoFile?.asset?.url || item.videoUrl || '',
    videoAssetId: item.videoFile?.asset?._id || undefined,
    thumbnailAssetId: item.thumbnail?.asset?._id || undefined,
    thumbnailUrl: item.thumbnail?.asset?.url || undefined,
  }));

  return {
    whatsappNumber: doc?.whatsappNumber || '',
    contactPhone: doc?.contactPhone || '',
    instagramUrl: doc?.instagramUrl || '',
    instagramHandle: doc?.instagramHandle || '',
    businessHours: doc?.businessHours || '',
    address: doc?.address || '',
    announcementText: doc?.announcementText || '',
    heroHeadline: doc?.heroHeadline || '',
    heroSubheadline: doc?.heroSubheadline || '',
    heroImageAssetId: doc?.heroImage?.asset?._id || undefined,
    heroImageUrl: doc?.heroImage?.asset?.url || undefined,
    promotionalReels: reels,
  };
}

export const handler: Handler = async (event) => {
  const authError = requireAuthResponse(event.headers);
  if (authError) {
    return authError;
  }

  const method = event.httpMethod.toUpperCase();

  try {
    const client = getSanityAdminClient();

    if (method === 'GET') {
      const docs = await client.fetch<RawSettingsDoc[]>(SETTINGS_QUERY);
      const doc =
        docs?.find((item) => item._id === 'siteSettings') ?? docs?.[0] ?? null;
      return jsonResponse(200, { settings: mapSettingsDto(doc) });
    }

    if (method === 'PATCH') {
      const body = parseJsonBody<
        Partial<AdminSettingsDto> & { clearHeroImage?: boolean }
      >(event);
      if (!body) {
        return jsonResponse(400, { error: 'Invalid settings payload.' });
      }

      const patchSet: Record<string, unknown> = {};
      const unsetFields: string[] = [];

      if (typeof body.whatsappNumber === 'string') {
        const digits = body.whatsappNumber.replace(/\D/g, '');
        if (digits.length > 0 && (digits.length < 10 || digits.length > 15)) {
          return jsonResponse(400, {
            error:
              'Please enter a valid WhatsApp number with country code (10–15 digits, e.g. 919876543210).',
          });
        }
        if (digits.length >= 10) {
          patchSet.whatsappNumber = digits;
        }
      }

      if (typeof body.contactPhone === 'string') {
        patchSet.contactPhone = body.contactPhone.trim();
      }
      if (typeof body.instagramUrl === 'string') {
        patchSet.instagramUrl = body.instagramUrl.trim();
      }
      if (typeof body.instagramHandle === 'string') {
        patchSet.instagramHandle = body.instagramHandle.trim();
      }
      if (typeof body.businessHours === 'string') {
        patchSet.businessHours = body.businessHours.trim();
      }
      if (typeof body.address === 'string') {
        patchSet.address = body.address.trim();
      }
      if (typeof body.announcementText === 'string') {
        patchSet.announcementText = body.announcementText.trim();
      }
      if (typeof body.heroHeadline === 'string') {
        patchSet.heroHeadline = body.heroHeadline.trim();
      }
      if (typeof body.heroSubheadline === 'string') {
        patchSet.heroSubheadline = body.heroSubheadline.trim();
      }

      if (body.clearHeroImage) {
        unsetFields.push('heroImage');
      } else if (
        typeof body.heroImageAssetId === 'string' &&
        body.heroImageAssetId.trim()
      ) {
        patchSet.heroImage = {
          _type: 'image',
          alt: 'HEMA BOUTIQUE Bridal Embroidery Showcase',
          asset: {
            _type: 'reference',
            _ref: body.heroImageAssetId.trim(),
          },
        };
      }

      if (Array.isArray(body.promotionalReels)) {
        const sanitizedReels = body.promotionalReels
          .slice(0, 5)
          .filter((r) => r && (r.title?.trim() || r.reelUrl?.trim() || r.videoUrl?.trim()))
          .map((reel) => {
            const entry: Record<string, unknown> = {
              _key: reel.key?.trim() || randomUUID().slice(0, 12),
              _type: 'promotionalReel',
              title: (reel.title || 'Boutique Reel').trim(),
              categoryLabel: (reel.categoryLabel || 'Maggam Craft').trim(),
              duration: (reel.duration || '0:30').trim(),
              description: (reel.description || '').trim(),
              reelUrl:
                (reel.reelUrl || '').trim() ||
                (typeof body.instagramUrl === 'string' && body.instagramUrl.trim()
                  ? body.instagramUrl.trim()
                  : 'https://www.instagram.com/hemaa_boutique/'),
            };

            if (reel.embedUrl?.trim()) {
              entry.embedUrl = reel.embedUrl.trim();
            }
            if (reel.videoUrl?.trim() && !reel.videoAssetId) {
              entry.videoUrl = reel.videoUrl.trim();
            }
            if (reel.videoAssetId?.trim()) {
              entry.videoFile = {
                _type: 'file',
                asset: {
                  _type: 'reference',
                  _ref: reel.videoAssetId.trim(),
                },
              };
            }
            if (reel.thumbnailAssetId?.trim()) {
              entry.thumbnail = {
                _type: 'image',
                alt: `${(reel.title || 'Boutique Reel').trim()} thumbnail`,
                asset: {
                  _type: 'reference',
                  _ref: reel.thumbnailAssetId.trim(),
                },
              };
            }

            return entry;
          });

        patchSet.promotionalReels = sanitizedReels;
      }

      await client.createIfNotExists({
        _id: 'siteSettings',
        _type: 'siteSettings',
        businessName: 'HEMA BOUTIQUE',
      });

      let patch = client.patch('siteSettings').set(patchSet);
      if (unsetFields.length > 0) {
        patch = patch.unset(unsetFields);
      }
      await patch.commit();

      const refreshedDocs = await client.fetch<RawSettingsDoc[]>(SETTINGS_QUERY);
      const refreshedDoc =
        refreshedDocs?.find((item) => item._id === 'siteSettings') ??
        refreshedDocs?.[0] ??
        null;

      return jsonResponse(200, { settings: mapSettingsDto(refreshedDoc) });
    }

    return jsonResponse(405, { error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to update shop settings.';
    return jsonResponse(500, { error: message });
  }
};
