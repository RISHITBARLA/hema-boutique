export type PriceType = 'fixed' | 'starting' | 'enquiry';

export type FabricOption = 'customer_fabric' | 'boutique_fabric';

export type WhatsAppClickType =
  | 'design_order'
  | 'design_question'
  | 'custom_enquiry'
  | 'floating_button'
  | 'header_cta'
  | 'hero_cta'
  | 'about_cta'
  | 'footer_cta';

export interface ImageHotspot {
  x: number;
  y: number;
}

export interface DesignImage {
  url: string;
  thumbnailUrl?: string;
  alt: string;
  caption?: string;
  hotspot?: ImageHotspot;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: DesignImage;
  displayOrder: number;
  isActive: boolean;
}

export interface DesignCategoryRef {
  id: string;
  name: string;
  slug: string;
}

export interface Design {
  id: string;
  designId: string;
  title: string;
  slug: string;
  category: DesignCategoryRef;
  images: DesignImage[];
  priceType: PriceType;
  priceAmount?: number;
  priceText: string;
  craftingTime: string;
  description: string;
  customizationNote?: string;
  fabricOptions: FabricOption[];
  isFeatured: boolean;
  isNewArrival: boolean;
  showInGallery: boolean;
  displayOrder: number;
  isPlaceholder?: boolean;
}

export interface Testimonial {
  id: string;
  customerName: string;
  quote: string;
  photo?: DesignImage;
  occasionOrCity?: string;
  displayOrder: number;
  isPlaceholder?: boolean;
}

export interface PromotionalReel {
  id: string;
  title: string;
  duration: string;
  categoryLabel: string;
  description?: string;
  thumbnail: DesignImage;
  instagramUrl: string;
  videoUrl?: string;
  embedUrl?: string;
  isPlaceholder?: boolean;
}

export interface SiteSettings {
  brandName: string;
  announcementText: string;
  whatsappNumber: string;
  generalEnquiryMessage: string;
  designMessageTemplate: string;
  customDesignMessage: string;
  instagramUrl: string;
  instagramHandle: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage?: DesignImage;
  contactPhone?: string;
  contactEmail: string;
  businessHours?: string;
  address: string;
  googleMapsEmbedUrl?: string;
  promotionalReels?: PromotionalReel[];
  isPlaceholder?: boolean;
}
