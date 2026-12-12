import { trackGa4WhatsAppClick } from '@/lib/analytics';
import type { Design, SiteSettings, WhatsAppClickType } from '@/types';

const DEFAULT_FALLBACK_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '') ||
  '919000000000';

const DEFAULT_GENERAL_ENQUIRY_MESSAGE =
  'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.';

const DEFAULT_DESIGN_MESSAGE_TEMPLATE =
  'Hello HEMA BOUTIQUE, I would like to order or enquire about Design {{designId}} ({{designName}}) listed at {{price}}.';

const DEFAULT_CUSTOM_DESIGN_MESSAGE =
  'Hello HEMA BOUTIQUE, I have my own reference design photo and would love to discuss crafting it.';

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

export function formatDesignOrderMessage(
  settings: Pick<SiteSettings, 'designMessageTemplate'>,
  design: Pick<Design, 'designId' | 'title' | 'priceText'>,
): string {
  const template =
    settings.designMessageTemplate?.trim() || DEFAULT_DESIGN_MESSAGE_TEMPLATE;

  return template
    .replace(/\{\{?\s*designId\s*\}?\}/g, design.designId)
    .replace(/\{\{?\s*designName\s*\}?\}/g, design.title)
    .replace(/\{\{?\s*price\s*\}?\}/g, design.priceText);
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
  design: Pick<Design, 'designId' | 'title' | 'priceText'>,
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
