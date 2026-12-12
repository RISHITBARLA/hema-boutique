import type { Handler } from '@netlify/functions';
import {
  jsonResponse,
  parseJsonBody,
  requireAuthResponse,
} from './_lib/auth';
import { getSanityAdminClient } from './_lib/sanityAdmin';

interface AdminSettingsDto {
  whatsappNumber: string;
  contactPhone: string;
  instagramUrl: string;
  instagramHandle: string;
  businessHours: string;
  address: string;
  announcementText: string;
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
    announcementText
  }
`;

function mapSettingsDto(doc: RawSettingsDoc | null): AdminSettingsDto {
  return {
    whatsappNumber: doc?.whatsappNumber || '',
    contactPhone: doc?.contactPhone || '',
    instagramUrl: doc?.instagramUrl || '',
    instagramHandle: doc?.instagramHandle || '',
    businessHours: doc?.businessHours || '',
    address: doc?.address || '',
    announcementText: doc?.announcementText || '',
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
      const body = parseJsonBody<Partial<AdminSettingsDto>>(event);
      if (!body) {
        return jsonResponse(400, { error: 'Invalid settings payload.' });
      }

      const patchSet: Record<string, string> = {};

      if (typeof body.whatsappNumber === 'string') {
        const digits = body.whatsappNumber.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 15) {
          return jsonResponse(400, {
            error:
              'Please enter a valid WhatsApp number with country code (10–15 digits, e.g. 919876543210).',
          });
        }
        patchSet.whatsappNumber = digits;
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

      // Ensure the locked singleton document exists before patching
      await client.createIfNotExists({
        _id: 'siteSettings',
        _type: 'siteSettings',
        businessName: 'HEMA BOUTIQUE',
      });

      const updated = await client
        .patch('siteSettings')
        .set(patchSet)
        .commit<RawSettingsDoc>();

      return jsonResponse(200, { settings: mapSettingsDto(updated) });
    }

    return jsonResponse(405, { error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to update shop settings.';
    return jsonResponse(500, { error: message });
  }
};
