import type { SanityImageSource } from '@sanity/image-url';
import {
  PLACEHOLDER_CATEGORIES,
  PLACEHOLDER_DESIGNS,
  PLACEHOLDER_REELS,
  PLACEHOLDER_SITE_SETTINGS,
  PLACEHOLDER_TESTIMONIALS,
} from '@/data/mockData';
import { buildSanityImageUrl, sanityClient } from '@/lib/sanity';
import type {
  Category,
  Design,
  DesignImage,
  FabricOption,
  PriceType,
  PromotionalReel,
  SiteSettings,
  Testimonial,
} from '@/types';

interface SanityImageField {
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
  };
  hotspot?: {
    x?: number;
    y?: number;
  };
  crop?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
  alt?: string;
  caption?: string;
}

interface SanityCategoryDoc {
  _id: string;
  name?: string;
  slug?: string;
  description?: string;
  coverImage?: SanityImageField;
  displayOrder?: number;
  isActive?: boolean;
}

interface SanityDesignDoc {
  _id: string;
  designId?: string;
  title?: string;
  slug?: string;
  category?: {
    _id?: string;
    name?: string;
    slug?: string;
  };
  images?: SanityImageField[];
  priceType?: PriceType;
  priceAmount?: number;
  craftingTime?: string;
  description?: string;
  customizationNote?: string;
  customerFabricAvailable?: boolean;
  boutiqueFabricAvailable?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  showInGallery?: boolean;
  displayOrder?: number;
}

interface SanityTestimonialDoc {
  _id: string;
  customerName?: string;
  location?: string;
  quote?: string;
  photo?: SanityImageField;
  displayOrder?: number;
}

interface SanityPromotionalReelItem {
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
  thumbnail?: SanityImageField;
}

interface SanitySiteSettingsDoc {
  _id?: string;
  businessName?: string;
  announcementText?: string;
  whatsappNumber?: string;
  generalEnquiryMessage?: string;
  designMessageTemplate?: string;
  customDesignMessage?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  contactPhone?: string;
  contactEmail?: string;
  businessHours?: string;
  address?: string;
  googleMapsEmbedUrl?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroImage?: SanityImageField;
  promotionalReels?: SanityPromotionalReelItem[];
}

const IMAGE_PROJECTION = `{
  asset->{_id, url},
  hotspot,
  crop,
  alt,
  caption
}`;

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings" && !(_id in path("drafts.**"))] | order(_updatedAt desc) {
    _id,
    businessName,
    announcementText,
    whatsappNumber,
    generalEnquiryMessage,
    designMessageTemplate,
    customDesignMessage,
    instagramUrl,
    instagramHandle,
    contactPhone,
    contactEmail,
    businessHours,
    address,
    googleMapsEmbedUrl,
    heroHeadline,
    heroSubheadline,
    heroImage ${IMAGE_PROJECTION},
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
      thumbnail ${IMAGE_PROJECTION}
    }
  }
`;

export const CATEGORIES_QUERY = `
  *[_type == "category" && coalesce(isActive, true) == true && defined(slug.current)]
  | order(displayOrder asc, name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    coverImage ${IMAGE_PROJECTION},
    displayOrder,
    isActive
  }
`;

const DESIGN_PROJECTION = `{
  _id,
  designId,
  title,
  "slug": slug.current,
  category->{
    _id,
    name,
    "slug": slug.current
  },
  images[] ${IMAGE_PROJECTION},
  priceType,
  priceAmount,
  craftingTime,
  description,
  customizationNote,
  customerFabricAvailable,
  boutiqueFabricAvailable,
  isFeatured,
  isNewArrival,
  showInGallery,
  displayOrder
}`;

export const DESIGNS_QUERY = `
  *[_type == "design" && defined(slug.current)]
  | order(displayOrder asc, _createdAt desc) ${DESIGN_PROJECTION}
`;

export const SINGLE_DESIGN_QUERY = `
  *[_type == "design" && (slug.current == $identifier || lower(designId) == lower($identifier))][0] ${DESIGN_PROJECTION}
`;

export const GALLERY_DESIGNS_QUERY = `
  *[_type == "design" && showInGallery == true && defined(slug.current)]
  | order(displayOrder asc, _createdAt desc) ${DESIGN_PROJECTION}
`;

export const TESTIMONIALS_QUERY = `
  *[_type == "testimonial"] | order(displayOrder asc, _createdAt desc) {
    _id,
    customerName,
    location,
    quote,
    photo ${IMAGE_PROJECTION},
    displayOrder
  }
`;

function mapSanityImage(
  image: SanityImageField | undefined,
  fallbackAlt: string,
  width = 1200,
  thumbnailWidth = 640,
): DesignImage | undefined {
  if (!image?.asset) {
    return undefined;
  }

  const optimizedUrl = buildSanityImageUrl(image as SanityImageSource, {
    width,
    quality: 84,
  });
  const url = optimizedUrl || image.asset.url || '';

  if (!url) {
    return undefined;
  }

  const optimizedThumb =
    thumbnailWidth > 0 && thumbnailWidth < width
      ? buildSanityImageUrl(image as SanityImageSource, {
          width: thumbnailWidth,
          quality: 80,
        })
      : '';

  return {
    url,
    thumbnailUrl: optimizedThumb || undefined,
    alt: image.alt?.trim() || fallbackAlt,
    caption: image.caption?.trim() || undefined,
    hotspot:
      typeof image.hotspot?.x === 'number' && typeof image.hotspot?.y === 'number'
        ? { x: image.hotspot.x, y: image.hotspot.y }
        : undefined,
  };
}

function buildPriceText(priceType: PriceType, priceAmount?: number): string {
  if (priceType === 'enquiry' || typeof priceAmount !== 'number' || priceAmount <= 0) {
    return 'Price on Enquiry';
  }

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(priceAmount);

  return priceType === 'starting' ? `Starts at ${formatted}` : formatted;
}

function mapCategory(doc: SanityCategoryDoc): Category {
  return {
    id: doc._id,
    name: doc.name?.trim() || 'Collection',
    slug: doc.slug?.trim() || doc._id,
    description: doc.description?.trim() || undefined,
    coverImage: mapSanityImage(doc.coverImage, `${doc.name || 'Category'} cover`, 800),
    displayOrder: doc.displayOrder ?? 10,
    isActive: doc.isActive ?? true,
  };
}

function mapDesign(doc: SanityDesignDoc): Design {
  const title = doc.title?.trim() || 'Untitled Design';
  const designId = doc.designId?.trim() || 'HB-000';
  const priceType: PriceType =
    doc.priceType === 'fixed' || doc.priceType === 'starting' || doc.priceType === 'enquiry'
      ? doc.priceType
      : 'enquiry';

  const fabricOptions: FabricOption[] = [];
  if (doc.customerFabricAvailable !== false) {
    fabricOptions.push('customer_fabric');
  }
  if (doc.boutiqueFabricAvailable !== false) {
    fabricOptions.push('boutique_fabric');
  }

  const mappedImages = (doc.images ?? [])
    .map((img, idx) =>
      mapSanityImage(img, `${designId} ${title} — View ${idx + 1}`, 1200),
    )
    .filter((img): img is DesignImage => Boolean(img));

  const fallbackImages: DesignImage[] =
    mappedImages.length > 0
      ? mappedImages
      : [
          {
            url: '/images/previews/hero-bridal.jpg',
            alt: `${designId} ${title}`,
          },
        ];

  return {
    id: doc._id,
    designId,
    title,
    slug: doc.slug?.trim() || designId.toLowerCase(),
    category: {
      id: doc.category?._id || 'uncategorized',
      name: doc.category?.name?.trim() || 'Signature Collection',
      slug: doc.category?.slug?.trim() || 'signature-collection',
    },
    images: fallbackImages,
    priceType,
    priceAmount: doc.priceAmount,
    priceText: buildPriceText(priceType, doc.priceAmount),
    craftingTime: doc.craftingTime?.trim() || '10–14 days',
    description: doc.description?.trim() || '',
    customizationNote: doc.customizationNote?.trim() || undefined,
    fabricOptions,
    isFeatured: Boolean(doc.isFeatured),
    isNewArrival: Boolean(doc.isNewArrival),
    showInGallery: Boolean(doc.showInGallery),
    displayOrder: doc.displayOrder ?? 100,
    isPlaceholder: false,
  };
}

function mapTestimonial(doc: SanityTestimonialDoc): Testimonial {
  return {
    id: doc._id,
    customerName: doc.customerName?.trim() || 'HEMA BOUTIQUE Client',
    occasionOrCity: doc.location?.trim() || undefined,
    quote: doc.quote?.trim() || '',
    photo: mapSanityImage(
      doc.photo,
      `${doc.customerName || 'Client'} bridal showcase`,
      600,
    ),
    displayOrder: doc.displayOrder ?? 10,
    isPlaceholder: false,
  };
}

function mapSiteSettings(doc: SanitySiteSettingsDoc | null): SiteSettings {
  if (!doc) {
    return PLACEHOLDER_SITE_SETTINGS;
  }

  const fallbackReelThumbs = [
    '/images/previews/bridal-zardozi.jpg',
    '/images/previews/aari-floral.jpg',
    '/images/previews/maggam-sleeve.jpg',
    '/images/previews/hero-bridal.jpg',
  ];

  const mappedReels: PromotionalReel[] = (doc.promotionalReels ?? [])
    .slice(0, 5)
    .map((reel, idx) => {
      const thumbnail = mapSanityImage(
        reel.thumbnail,
        reel.title || `HEMA BOUTIQUE Reel ${idx + 1}`,
        720,
      ) ?? {
        url: fallbackReelThumbs[idx % fallbackReelThumbs.length],
        alt: reel.title || 'HEMA BOUTIQUE Reel preview',
      };

      const resolvedVideoUrl =
        reel.videoFile?.asset?.url?.trim() || reel.videoUrl?.trim() || undefined;

      return {
        id: reel._key || `cms-reel-${idx + 1}`,
        title: reel.title?.trim() || `Boutique Reel ${idx + 1}`,
        categoryLabel: reel.categoryLabel?.trim() || 'Atelier Reel',
        duration: reel.duration?.trim() || '0:30',
        description: reel.description?.trim() || undefined,
        instagramUrl:
          reel.reelUrl?.trim() ||
          doc.instagramUrl?.trim() ||
          PLACEHOLDER_SITE_SETTINGS.instagramUrl,
        embedUrl: reel.embedUrl?.trim() || undefined,
        videoUrl: resolvedVideoUrl,
        thumbnail,
        isPlaceholder: false,
      };
    });

  const finalReels = mappedReels.length > 0 ? mappedReels : PLACEHOLDER_REELS;

  return {
    brandName: doc.businessName?.trim() || 'HEMA BOUTIQUE',
    announcementText:
      doc.announcementText?.trim() || PLACEHOLDER_SITE_SETTINGS.announcementText,
    whatsappNumber:
      doc.whatsappNumber?.trim() || PLACEHOLDER_SITE_SETTINGS.whatsappNumber,
    generalEnquiryMessage:
      doc.generalEnquiryMessage?.trim() ||
      PLACEHOLDER_SITE_SETTINGS.generalEnquiryMessage,
    designMessageTemplate:
      doc.designMessageTemplate?.trim() ||
      PLACEHOLDER_SITE_SETTINGS.designMessageTemplate,
    customDesignMessage:
      doc.customDesignMessage?.trim() ||
      PLACEHOLDER_SITE_SETTINGS.customDesignMessage,
    instagramUrl: doc.instagramUrl?.trim() || PLACEHOLDER_SITE_SETTINGS.instagramUrl,
    instagramHandle:
      doc.instagramHandle?.trim() || PLACEHOLDER_SITE_SETTINGS.instagramHandle,
    heroHeadline: doc.heroHeadline?.trim() || PLACEHOLDER_SITE_SETTINGS.heroHeadline,
    heroSubheadline:
      doc.heroSubheadline?.trim() || PLACEHOLDER_SITE_SETTINGS.heroSubheadline,
    heroImage:
      mapSanityImage(
        doc.heroImage,
        `${doc.businessName || 'HEMA BOUTIQUE'} Bridal Showcase`,
        1200,
        0,
      ) || PLACEHOLDER_SITE_SETTINGS.heroImage,
    contactPhone: doc.contactPhone?.trim() || undefined,
    contactEmail:
      doc.contactEmail?.trim() || PLACEHOLDER_SITE_SETTINGS.contactEmail,
    businessHours: doc.businessHours?.trim() || undefined,
    address: doc.address?.trim() || PLACEHOLDER_SITE_SETTINGS.address,
    googleMapsEmbedUrl: doc.googleMapsEmbedUrl?.trim() || undefined,
    promotionalReels: finalReels,
    isPlaceholder: false,
  };
}

export interface CmsSiteBundle {
  settings: SiteSettings;
  categories: Category[];
  designs: Design[];
  testimonials: Testimonial[];
  reels: PromotionalReel[];
}

export async function fetchSiteData(): Promise<CmsSiteBundle> {
  if (!sanityClient) {
    throw new Error('Sanity CMS client is not configured.');
  }

  const [settingsDocs, categoryDocs, designDocs, testimonialDocs] = await Promise.all([
    sanityClient.fetch<SanitySiteSettingsDoc[]>(SITE_SETTINGS_QUERY),
    sanityClient.fetch<SanityCategoryDoc[]>(CATEGORIES_QUERY),
    sanityClient.fetch<SanityDesignDoc[]>(DESIGNS_QUERY),
    sanityClient.fetch<SanityTestimonialDoc[]>(TESTIMONIALS_QUERY),
  ]);

  const settingsDoc =
    settingsDocs?.find((doc) => doc._id === 'siteSettings') ??
    settingsDocs?.[0] ??
    null;
  const settings = mapSiteSettings(settingsDoc);

  const mappedCategories = (categoryDocs ?? [])
    .map(mapCategory)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const mappedDesigns = (designDocs ?? [])
    .map(mapDesign)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const mappedTestimonials = (testimonialDocs ?? [])
    .map(mapTestimonial)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    settings,
    categories:
      mappedCategories.length > 0 ? mappedCategories : PLACEHOLDER_CATEGORIES,
    designs: mappedDesigns.length > 0 ? mappedDesigns : PLACEHOLDER_DESIGNS,
    testimonials:
      mappedTestimonials.length > 0
        ? mappedTestimonials
        : PLACEHOLDER_TESTIMONIALS,
    reels:
      settings.promotionalReels && settings.promotionalReels.length > 0
        ? settings.promotionalReels
        : PLACEHOLDER_REELS,
  };
}

export async function fetchDesignByIdentifier(
  identifier: string,
): Promise<Design | null> {
  if (!sanityClient) {
    return null;
  }
  const doc = await sanityClient.fetch<SanityDesignDoc | null>(
    SINGLE_DESIGN_QUERY,
    { identifier },
  );
  return doc ? mapDesign(doc) : null;
}

export async function fetchGalleryDesigns(): Promise<Design[]> {
  if (!sanityClient) {
    return [];
  }
  const docs = await sanityClient.fetch<SanityDesignDoc[]>(GALLERY_DESIGNS_QUERY);
  return (docs ?? []).map(mapDesign);
}
