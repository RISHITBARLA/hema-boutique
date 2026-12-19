import { useEffect } from 'react';
import { getSiteUrl, toAbsoluteUrl } from '@/lib/seo';
import { sanitizeWhatsAppNumber } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';

interface StructuredDataProps {
  id: string;
  data: Record<string, unknown> | null;
}

export function StructuredData({ id, data }: StructuredDataProps) {
  const serialized = data ? JSON.stringify(data) : null;

  useEffect(() => {
    if (!serialized || typeof document === 'undefined') {
      return;
    }

    const selector = `script[type="application/ld+json"][data-jsonld-id="${id}"]`;
    let script = document.head.querySelector<HTMLScriptElement>(selector);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.jsonldId = id;
      document.head.appendChild(script);
    }
    script.textContent = serialized;

    return () => {
      const existing = document.head.querySelector<HTMLScriptElement>(selector);
      existing?.remove();
    };
  }, [id, serialized]);

  return null;
}

export function buildLocalBusinessSchema(
  settings: SiteSettings,
): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  const sanitizedPhone = sanitizeWhatsAppNumber(settings.whatsappNumber);
  const isPlaceholderPhone = sanitizedPhone === '919000000000';

  const heroUrl = settings.heroImage?.url;
  const imageUrl =
    heroUrl && !heroUrl.toLowerCase().endsWith('.svg')
      ? toAbsoluteUrl(heroUrl)
      : toAbsoluteUrl('/og-default.png');

  const sameAsList: string[] = [];
  if (
    settings.instagramUrl &&
    settings.instagramUrl !== 'https://instagram.com' &&
    /^https?:\/\//i.test(settings.instagramUrl)
  ) {
    sameAsList.push(settings.instagramUrl);
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['ClothingStore', 'LocalBusiness'],
    name: settings.brandName || 'HEMA BOUTIQUE',
    url: siteUrl,
    logo: toAbsoluteUrl('/icon-512.png'),
    image: imageUrl,
    description:
      'HEMA BOUTIQUE specializes in handcrafted traditional Maggam work, Aari embroidery, bridal blouse designs, and bespoke custom hand embroidery.',
    priceRange: '₹₹–₹₹₹',
  };

  if (!isPlaceholderPhone) {
    schema.telephone = `+${sanitizedPhone}`;
  }

  if (settings.contactEmail && !settings.contactEmail.includes('(Placeholder)')) {
    schema.email = settings.contactEmail;
  }

  if (settings.address && !settings.isPlaceholder) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    };
  }

  if (settings.businessHours) {
    schema.openingHours = settings.businessHours;
  }

  if (sameAsList.length > 0) {
    schema.sameAs = sameAsList;
  }

  return schema;
}

export function buildDesignProductGraphSchema(
  design: Design,
  settings: SiteSettings,
): Record<string, unknown> {
  const designUrl = toAbsoluteUrl(`/designs/${design.slug}`);
  const socialImages = design.images
    .map((img) => img.url)
    .filter((url) => Boolean(url) && !url.toLowerCase().endsWith('.svg'))
    .map((url) => toAbsoluteUrl(url));

  const productImages =
    socialImages.length > 0 ? socialImages : [toAbsoluteUrl('/og-default.png')];

  const productNode: Record<string, unknown> = {
    '@type': 'Product',
    name: design.title,
    sku: design.designId,
    category: design.category.name,
    description:
      design.description ||
      `Handcrafted ${design.category.name} design (${design.designId}) by HEMA BOUTIQUE.`,
    image: productImages,
    url: designUrl,
    brand: {
      '@type': 'Brand',
      name: settings.brandName || 'HEMA BOUTIQUE',
    },
  };

  if (
    design.priceType !== 'enquiry' &&
    typeof design.priceAmount === 'number' &&
    design.priceAmount > 0
  ) {
    productNode.offers = {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: design.priceAmount,
      availability: 'https://schema.org/MadeToOrder',
      url: designUrl,
    };
  }

  const breadcrumbNode: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: toAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Signature Collection',
        item: toAbsoluteUrl('/designs'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: design.category.name,
        item: toAbsoluteUrl(`/designs?category=${design.category.slug}`),
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: design.title,
        item: designUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [productNode, breadcrumbNode],
  };
}
