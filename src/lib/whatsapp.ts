import type { Design, SiteSettings, WhatsAppClickType } from '@/types';

/**
 * Normalize a phone number string to digits only for wa.me links.
 */
export function sanitizeWhatsAppNumber(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  return digits || '919000000000';
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const sanitized = sanitizeWhatsAppNumber(phoneNumber);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitized}?text=${encoded}`;
}

export function formatDesignOrderMessage(
  settings: Pick<SiteSettings, 'designMessageTemplate'>,
  design: Pick<Design, 'designId' | 'title' | 'priceText'>,
): string {
  return settings.designMessageTemplate
    .replace(/\{\{?\s*designId\s*\}?\}/g, design.designId)
    .replace(/\{\{?\s*designName\s*\}?\}/g, design.title)
    .replace(/\{\{?\s*price\s*\}?\}/g, design.priceText);
}

export interface WhatsAppTrackingContext {
  clickType: WhatsAppClickType;
  designId?: string;
  designName?: string;
}

/**
 * Placeholder tracking hook for Phase 1; wired to GA4 in Phase 7.
 */
export function trackWhatsAppClick(_context: WhatsAppTrackingContext): void {
  // GA4 `whatsapp_click` event dispatch will be implemented in Phase 7.
}

export function getHeaderWhatsAppHref(settings: SiteSettings): string {
  return buildWhatsAppUrl(settings.whatsappNumber, settings.generalEnquiryMessage);
}

export function getFloatingWhatsAppHref(settings: SiteSettings): string {
  return buildWhatsAppUrl(settings.whatsappNumber, settings.generalEnquiryMessage);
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
  const message = `Hello ${settings.brandName}, I have a customization question about Design ${design.designId} (${design.title}).`;
  return buildWhatsAppUrl(settings.whatsappNumber, message);
}

export function getCustomDesignWhatsAppHref(settings: SiteSettings): string {
  return buildWhatsAppUrl(settings.whatsappNumber, settings.customDesignMessage);
}
