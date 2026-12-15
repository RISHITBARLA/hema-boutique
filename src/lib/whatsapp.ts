import { trackGa4WhatsAppClick } from '@/lib/analytics';
import type { Design, SiteSettings, WhatsAppClickType } from '@/types';

const DEFAULT_FALLBACK_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '') ||
  '919000000000';

const DEFAULT_GENERAL_ENQUIRY_MESSAGE =
  'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.';

const DEFAULT_DESIGN_MESSAGE_TEMPLATE = [
  'Hi HEMA BOUTIQUE!',
  '',
  'I am interested in the following design:',
  'Design Name: {{designName}}',
  'Design ID: {{designId}}',
  'Price: {{price}}',
].join('\n');

const DEFAULT_DESIGN_CLOSING =
  'Please share the customization options, final pricing, and ordering procedure.';

const DEFAULT_CUSTOM_DESIGN_MESSAGE =
  'Hello HEMA BOUTIQUE, I have my own reference design photo and would love to discuss crafting it.';

function toAbsoluteUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (typeof window !== 'undefined' && window.location?.origin) {
    const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    return `${window.location.origin}${path}`;
  }
  return trimmed;
}

/**
 * Strip spaces, +, hyphens, parentheses, and non-digit characters for wa.me URLs.
 */
export function sanitizeWhatsAppNumber(rawNumber?: string): string {
  const digits = (rawNumber || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits : DEFAULT_FALLBACK_NUMBER;
}

export function buildWhatsAppUrl(
  phoneNumber: string | undefined,
  message: string,
): string {
  const sanitized = sanitizeWhatsAppNumber(phoneNumber);
  const normalizedMessage = message.replace(/\r\n/g, '\n').trim();
  const encoded = encodeURIComponent(normalizedMessage);
  return `https://wa.me/${sanitized}?text=${encoded}`;
}

export interface DesignOrderPayload
  extends Pick<Design, 'designId' | 'title' | 'priceText'> {
  description?: string;
  imageUrl?: string;
  slug?: string;
  fabricShade?: string;
}

export function formatDesignOrderMessage(
  settings: Pick<SiteSettings, 'designMessageTemplate'>,
  design: DesignOrderPayload,
): string {
  const template =
    settings.designMessageTemplate?.trim() || DEFAULT_DESIGN_MESSAGE_TEMPLATE;

  const isLegacyDefault =
    template.includes('would like to order or enquire about Design');
  const baseTemplate = isLegacyDefault
    ? DEFAULT_DESIGN_MESSAGE_TEMPLATE
    : template;

  const absImage = toAbsoluteUrl(design.imageUrl);
  const absDesignUrl = design.slug
    ? toAbsoluteUrl(`/designs/${design.slug}`)
    : '';
  const cleanDescription = (design.description || '').trim();

  let message = baseTemplate
    .replace(/\{\{?\s*designId\s*\}?\}/g, design.designId)
    .replace(/\{\{?\s*designName\s*\}?\}/g, design.title)
    .replace(/\{\{?\s*price\s*\}?\}/g, design.priceText)
    .replace(/\{\{?\s*description\s*\}?\}/g, cleanDescription)
    .replace(/\{\{?\s*imageUrl\s*\}?\}/g, absImage);

  const extraLines: string[] = [];
  if (design.fabricShade?.trim()) {
    extraLines.push(`Preferred Silk Shade: ${design.fabricShade.trim()}`);
  }
  if (cleanDescription && !message.includes(cleanDescription)) {
    extraLines.push(`Description: ${cleanDescription}`);
  }
  if (absImage && !message.includes(absImage)) {
    extraLines.push(`Design Image: ${absImage}`);
  }
  if (absDesignUrl && !message.includes(absDesignUrl)) {
    extraLines.push(`Design Link: ${absDesignUrl}`);
  }

  if (extraLines.length > 0) {
    message = `${message}\n${extraLines.join('\n')}`;
  }

  if (!message.includes('customization options')) {
    message = `${message}\n\n${DEFAULT_DESIGN_CLOSING}`;
  }

  return message;
}

export interface WhatsAppTrackingContext {
  clickType: WhatsAppClickType;
  designId?: string;
  designName?: string;
  categoryName?: string;
  sourcePath?: string;
}

export function trackWhatsAppClick(context: WhatsAppTrackingContext): void {
  trackGa4WhatsAppClick(context);
}

export function getHeaderWhatsAppHref(settings: SiteSettings): string {
  const message =
    settings.generalEnquiryMessage?.trim() || DEFAULT_GENERAL_ENQUIRY_MESSAGE;
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getFloatingWhatsAppHref(settings: SiteSettings): string {
  const message =
    settings.generalEnquiryMessage?.trim() || DEFAULT_GENERAL_ENQUIRY_MESSAGE;
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getDesignWhatsAppHref(
  settings: SiteSettings,
  design: DesignOrderPayload,
): string {
  const message = formatDesignOrderMessage(settings, design);
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getDesignQuestionWhatsAppHref(
  settings: SiteSettings,
  design: Pick<Design, 'designId' | 'title'>,
): string {
  const brand = settings.brandName?.trim() || 'HEMA BOUTIQUE';
  const message = `Hello ${brand}, I have a customization question about Design ${design.designId} (${design.title}).`;
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getCustomDesignWhatsAppHref(settings: SiteSettings): string {
  const message =
    settings.customDesignMessage?.trim() || DEFAULT_CUSTOM_DESIGN_MESSAGE;
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getShortlistWhatsAppHref(
  settings: SiteSettings,
  items: Array<Pick<Design, 'designId' | 'title' | 'priceText' | 'slug'>>,
): string {
  const lines = items.map((item, idx) => {
    const link = toAbsoluteUrl(`/designs/${item.slug}`);
    return `${idx + 1}. ${item.title} (${item.designId}) — ${item.priceText}\n   ${link}`;
  });
  const message = [
    `Hi ${settings.brandName?.trim() || 'HEMA BOUTIQUE'}!`,
    '',
    'I have shortlisted the following designs for my bridal/festive order:',
    ...lines,
    '',
    'Please share package pricing, customization options, and crafting timelines.',
  ].join('\n');

  return buildWhatsAppUrl(settings.whatsappNumber, message);
}
