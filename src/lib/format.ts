import type { Design, FabricOption } from '@/types';

/**
 * Format design pricing consistently across cards and detail views.
 */
export function formatDesignPrice(design: Pick<Design, 'priceType' | 'priceAmount' | 'priceText'>): string {
  if (design.priceText.trim().length > 0) {
    return design.priceText;
  }

  if (design.priceType === 'enquiry') {
    return 'Price on Enquiry';
  }

  if (typeof design.priceAmount === 'number') {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(design.priceAmount);

    return design.priceType === 'starting' ? `Starting ${formatted}+` : formatted;
  }

  return design.priceType === 'starting' ? 'Starting from ₹2,000+' : 'Price on Enquiry';
}

export const FABRIC_OPTION_LABELS: Record<
  FabricOption,
  { title: string; shortLabel: string; description: string }
> = {
  customer_fabric: {
    title: 'Your Own Fabric',
    shortLabel: 'Your Fabric',
    description:
      'Send or bring your saree blouse piece or raw material; we craft the custom Maggam or Aari work onto it.',
  },
  boutique_fabric: {
    title: 'Boutique-Sourced Fabric',
    shortLabel: 'Boutique Fabric',
    description:
      'HEMA BOUTIQUE curates matching silk, raw silk, or organza fabric and delivers the complete embroidered piece.',
  },
};
