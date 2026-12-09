import type {
  Category,
  Design,
  DesignImage,
  PromotionalReel,
  SiteSettings,
  Testimonial,
} from '@/types';

/**
 * Helper to generate 3-4 clearly labeled placeholder gallery images per design
 * so multi-image galleries, thumbnails, and lightbox zoom can be tested across
 * the entire catalogue until real HEMA BOUTIQUE photographs are uploaded.
 */
function createPlaceholderGallery(
  designId: string,
  title: string,
  primaryUrl: string,
  secondaryUrl: string,
  detailUrl: string,
  extraUrl?: string,
): DesignImage[] {
  const images: DesignImage[] = [
    {
      url: primaryUrl,
      alt: `${designId} ${title} — Front & Full Embroidery View (Placeholder)`,
      caption: `${designId} Main View — Placeholder artwork pending real photograph`,
    },
    {
      url: secondaryUrl,
      alt: `${designId} ${title} — Sleeve & Border Work Detail (Placeholder)`,
      caption: `${designId} Sleeve & Border Detail — Placeholder artwork pending real photograph`,
    },
    {
      url: detailUrl,
      alt: `${designId} ${title} — Back Neckline & Zari Framing (Placeholder)`,
      caption: `${designId} Neckline Framing — Placeholder artwork pending real photograph`,
    },
  ];

  if (extraUrl) {
    images.push({
      url: extraUrl,
      alt: `${designId} ${title} — Thread & Beadwork Close-Up (Placeholder)`,
      caption: `${designId} Close-Up Texture — Placeholder artwork pending real photograph`,
    });
  }

  return images;
}

/**
 * PLACEHOLDER DATA ONLY — Replace with real HEMA BOUTIQUE assets and copy
 * via Sanity CMS in Phase 6 or direct client assets before launch.
 */
export const PLACEHOLDER_SITE_SETTINGS: SiteSettings = {
  brandName: 'HEMA BOUTIQUE',
  announcementText:
    'Custom Maggam & Bridal Embroidery — Heirloom Craftsmanship • Direct WhatsApp Orders',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919000000000',
  generalEnquiryMessage:
    'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.',
  designMessageTemplate:
    'Hello HEMA BOUTIQUE, I would like to order or enquire about Design {designId} ({designName}) listed at {price}.',
  customDesignMessage:
    'Hello HEMA BOUTIQUE, I have my own reference design photo and would love to discuss crafting it.',
  instagramUrl: 'https://instagram.com',
  instagramHandle: '@hemaboutique.official (Placeholder)',
  heroHeadline: 'Royal Indian Bridal Embroidery & Bespoke Maggam Work',
  heroSubheadline:
    'Handcrafted bridal blouses and luxury traditional craftsmanship tailored to perfection. Explore our signature designs and order directly on WhatsApp from ₹2,000.',
  heroImage: {
    url: '/images/placeholders/hero-royal-bridal.svg',
    alt: 'Placeholder royal bridal editorial visual for HEMA BOUTIQUE',
  },
  contactEmail: 'hello@hemaboutique.example.com (Placeholder)',
  address: 'Atelier address placeholder — real boutique location to be updated',
  isPlaceholder: true,
};

export const PLACEHOLDER_CATEGORIES: Category[] = [
  {
    id: 'cat-bridal-collection',
    name: 'Bridal Collection',
    slug: 'bridal-collection',
    description: 'Rich gold zari, antique kundan, and pearl handwork for wedding blouses.',
    coverImage: {
      url: '/images/placeholders/bridal-maggam.svg',
      alt: 'Bridal Collection category placeholder illustration',
    },
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-blouse-designs',
    name: 'Blouse Designs',
    slug: 'blouse-designs',
    description: 'Custom hand-embroidered blouse designs for silk sarees and festive wear.',
    coverImage: {
      url: '/images/placeholders/festive-sleeve.svg',
      alt: 'Blouse Designs category placeholder illustration',
    },
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-neck-designs',
    name: 'Neck Designs',
    slug: 'neck-designs',
    description: 'Contoured scallop, temple, and U-neck Maggam framing motifs.',
    coverImage: {
      url: '/images/placeholders/neck-design.svg',
      alt: 'Neck Designs category placeholder illustration',
    },
    displayOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-sleeve-designs',
    name: 'Sleeve Designs',
    slug: 'sleeve-designs',
    description: 'Elbow-length and royal cuff sleeves detailed with beads and kasab.',
    coverImage: {
      url: '/images/placeholders/sleeve-maggam.svg',
      alt: 'Sleeve Designs category placeholder illustration',
    },
    displayOrder: 4,
    isActive: true,
  },
  {
    id: 'cat-aari-work',
    name: 'Aari Work',
    slug: 'aari-work',
    description: 'Fine chain-stitch silk threadwork and delicate floral motif detailing.',
    coverImage: {
      url: '/images/placeholders/aari-lotus.svg',
      alt: 'Aari Work category placeholder illustration',
    },
    displayOrder: 5,
    isActive: true,
  },
];

export const PLACEHOLDER_DESIGNS: Design[] = [
  {
    id: 'design-hb-001',
    designId: 'HB-001',
    title: 'Royal Zardozi Bridal Blouse',
    slug: 'royal-zardozi-bridal-blouse-hb-001',
    category: {
      id: 'cat-bridal-collection',
      name: 'Bridal Collection',
      slug: 'bridal-collection',
    },
    images: createPlaceholderGallery(
      'HB-001',
      'Royal Zardozi Bridal Blouse',
      '/images/placeholders/bridal-maggam.svg',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/kasab-kundan.svg',
    ),
    priceType: 'starting',
    priceAmount: 12500,
    priceText: 'Starts at ₹12,500',
    craftingTime: '14–18 days',
    description:
      'Placeholder description: Intricate bridal Maggam & zardozi handwork featuring antique gold dabka, pearl edging, and custom neckline detailing matched to your wedding saree.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 1,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-002',
    designId: 'HB-002',
    title: 'Antique Gold Maggam Sleeve',
    slug: 'antique-gold-maggam-sleeve-hb-002',
    category: {
      id: 'cat-sleeve-designs',
      name: 'Sleeve Designs',
      slug: 'sleeve-designs',
    },
    images: createPlaceholderGallery(
      'HB-002',
      'Antique Gold Maggam Sleeve',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/kasab-kundan.svg',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/festive-sleeve.svg',
    ),
    priceType: 'starting',
    priceAmount: 6500,
    priceText: 'Starts at ₹6,500',
    craftingTime: '10–12 days',
    description:
      'Placeholder description: Detailed antique gold kasab sleeve composition layered with sugar beads and scalloped cuff work for timeless reception and festive wear.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 2,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-003',
    designId: 'HB-003',
    title: 'Velvet Peacock Bridal Design',
    slug: 'velvet-peacock-bridal-design-hb-003',
    category: {
      id: 'cat-bridal-collection',
      name: 'Bridal Collection',
      slug: 'bridal-collection',
    },
    images: createPlaceholderGallery(
      'HB-003',
      'Velvet Peacock Bridal Design',
      '/images/placeholders/kasab-kundan.svg',
      '/images/placeholders/bridal-maggam.svg',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/sleeve-maggam.svg',
    ),
    priceType: 'enquiry',
    priceText: 'Price on Enquiry',
    craftingTime: '18–21 days',
    description:
      'Placeholder description: Grand muhurtham bridal ensemble crafted with kundan stones, peacock back motifs, and fine zari highlighting.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 3,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-004',
    designId: 'HB-004',
    title: 'Lotus Silk Thread Aari Blouse',
    slug: 'lotus-silk-thread-aari-hb-004',
    category: {
      id: 'cat-aari-work',
      name: 'Aari Work',
      slug: 'aari-work',
    },
    images: createPlaceholderGallery(
      'HB-004',
      'Lotus Silk Thread Aari Blouse',
      '/images/placeholders/aari-lotus.svg',
      '/images/placeholders/festive-sleeve.svg',
      '/images/placeholders/neck-design.svg',
    ),
    priceType: 'fixed',
    priceAmount: 4200,
    priceText: '₹4,200',
    craftingTime: '7–10 days',
    description:
      'Placeholder description: Delicate Aari chain-stitch lotus motifs accented with metallic kasab and fine cutdana beads.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 4,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-005',
    designId: 'HB-005',
    title: 'Scallop Kasab Neckline Work',
    slug: 'scallop-kasab-neckline-hb-005',
    category: {
      id: 'cat-neck-designs',
      name: 'Neck Designs',
      slug: 'neck-designs',
    },
    images: createPlaceholderGallery(
      'HB-005',
      'Scallop Kasab Neckline Work',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/kasab-kundan.svg',
      '/images/placeholders/festive-sleeve.svg',
    ),
    priceType: 'starting',
    priceAmount: 3500,
    priceText: 'Starts at ₹3,500',
    craftingTime: '6–8 days',
    description:
      'Placeholder description: Graceful scalloped bridal neckline framed with fine gold zari, beads, and custom back-tie tassel detailing.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 5,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-006',
    designId: 'HB-006',
    title: 'Minimal Gold Butti Festive Blouse',
    slug: 'minimal-gold-butti-festive-hb-006',
    category: {
      id: 'cat-blouse-designs',
      name: 'Blouse Designs',
      slug: 'blouse-designs',
    },
    images: createPlaceholderGallery(
      'HB-006',
      'Minimal Gold Butti Festive Blouse',
      '/images/placeholders/festive-sleeve.svg',
      '/images/placeholders/aari-lotus.svg',
      '/images/placeholders/neck-design.svg',
    ),
    priceType: 'starting',
    priceAmount: 2000,
    priceText: 'Starting ₹2,000+',
    craftingTime: '5–7 days',
    description:
      'Placeholder description: Subtle hand-stitched sugar-bead border and scattered sleeve buttis tailored for pujas, engagements, and festive silk sarees.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 6,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-007',
    designId: 'HB-007',
    title: 'Kundan & Pearl Muhurtham Bridal',
    slug: 'kundan-pearl-muhurtham-bridal-hb-007',
    category: {
      id: 'cat-bridal-collection',
      name: 'Bridal Collection',
      slug: 'bridal-collection',
    },
    images: createPlaceholderGallery(
      'HB-007',
      'Kundan & Pearl Muhurtham Bridal',
      '/images/placeholders/bridal-maggam.svg',
      '/images/placeholders/kasab-kundan.svg',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/neck-design.svg',
    ),
    priceType: 'starting',
    priceAmount: 14500,
    priceText: 'Starts at ₹14,500',
    craftingTime: '16–20 days',
    description:
      'Placeholder description: Heavy bridal Maggam composition woven with freshwater pearl clusters, kundan drops, and temple arch borders.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 7,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-008',
    designId: 'HB-008',
    title: 'Jhumka Motif Aari Festive Blouse',
    slug: 'jhumka-motif-aari-festive-hb-008',
    category: {
      id: 'cat-aari-work',
      name: 'Aari Work',
      slug: 'aari-work',
    },
    images: createPlaceholderGallery(
      'HB-008',
      'Jhumka Motif Aari Festive Blouse',
      '/images/placeholders/aari-lotus.svg',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/festive-sleeve.svg',
    ),
    priceType: 'fixed',
    priceAmount: 5400,
    priceText: '₹5,400',
    craftingTime: '8–12 days',
    description:
      'Placeholder description: Traditional hanging jhumka sleeve motifs hand-stitched with Resham silk thread and subtle zari highlights.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 8,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-009',
    designId: 'HB-009',
    title: 'Temple Arch Bridal Back Neckline',
    slug: 'temple-arch-bridal-neckline-hb-009',
    category: {
      id: 'cat-neck-designs',
      name: 'Neck Designs',
      slug: 'neck-designs',
    },
    images: createPlaceholderGallery(
      'HB-009',
      'Temple Arch Bridal Back Neckline',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/bridal-maggam.svg',
      '/images/placeholders/kasab-kundan.svg',
    ),
    priceType: 'starting',
    priceAmount: 5800,
    priceText: 'Starts at ₹5,800',
    craftingTime: '10–14 days',
    description:
      'Placeholder description: Deep sweetheart and temple-inspired back neck framing detailed with gold dabka and micro-bead tassels.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 9,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-010',
    designId: 'HB-010',
    title: 'Elbow Cuff Kasab & Mirror Sleeve',
    slug: 'elbow-cuff-kasab-sleeve-hb-010',
    category: {
      id: 'cat-sleeve-designs',
      name: 'Sleeve Designs',
      slug: 'sleeve-designs',
    },
    images: createPlaceholderGallery(
      'HB-010',
      'Elbow Cuff Kasab & Mirror Sleeve',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/festive-sleeve.svg',
      '/images/placeholders/aari-lotus.svg',
    ),
    priceType: 'starting',
    priceAmount: 4800,
    priceText: 'Starts at ₹4,800',
    craftingTime: '8–10 days',
    description:
      'Placeholder description: Structured elbow-length sleeve cuffs finished with antique kasab framing and delicate mirror-work accents.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 10,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-011',
    designId: 'HB-011',
    title: 'Bridal Dolis & Kalash Custom Blouse',
    slug: 'bridal-dolis-kalash-custom-hb-011',
    category: {
      id: 'cat-blouse-designs',
      name: 'Blouse Designs',
      slug: 'blouse-designs',
    },
    images: createPlaceholderGallery(
      'HB-011',
      'Bridal Dolis & Kalash Custom Blouse',
      '/images/placeholders/kasab-kundan.svg',
      '/images/placeholders/bridal-maggam.svg',
      '/images/placeholders/sleeve-maggam.svg',
      '/images/placeholders/neck-design.svg',
    ),
    priceType: 'enquiry',
    priceText: 'Price on Enquiry',
    craftingTime: '18–24 days',
    description:
      'Placeholder description: Storytelling bridal Maggam design featuring hand-embroidered doli and kalash motifs customizable with initials.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 11,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-012',
    designId: 'HB-012',
    title: 'Zari Vine Reception Silk Blouse',
    slug: 'zari-vine-reception-silk-hb-012',
    category: {
      id: 'cat-blouse-designs',
      name: 'Blouse Designs',
      slug: 'blouse-designs',
    },
    images: createPlaceholderGallery(
      'HB-012',
      'Zari Vine Reception Silk Blouse',
      '/images/placeholders/festive-sleeve.svg',
      '/images/placeholders/neck-design.svg',
      '/images/placeholders/aari-lotus.svg',
    ),
    priceType: 'starting',
    priceAmount: 3200,
    priceText: 'Starts at ₹3,200',
    craftingTime: '7–9 days',
    description:
      'Placeholder description: Flowing floral zari creepers accented with cutdana shimmer designed for evening receptions and silk sarees.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: false,
    showInGallery: true,
    displayOrder: 12,
    isPlaceholder: true,
  },
];

export const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-placeholder-1',
    customerName: 'Placeholder Client Review 01',
    quote:
      'Placeholder testimonial slot — authentic HEMA BOUTIQUE bride and customer feedback will appear here once published via Sanity CMS.',
    occasionOrCity: 'Sample Bridal Order (Placeholder)',
    displayOrder: 1,
    isPlaceholder: true,
  },
  {
    id: 'test-placeholder-2',
    customerName: 'Placeholder Client Review 02',
    quote:
      'Placeholder testimonial slot — verified customer notes on custom Maggam fitting, fabric matching, and delivery timelines go here.',
    occasionOrCity: 'Sample Festive Order (Placeholder)',
    displayOrder: 2,
    isPlaceholder: true,
  },
  {
    id: 'test-placeholder-3',
    customerName: 'Placeholder Client Review 03',
    quote:
      'Placeholder testimonial slot — awaiting real client reviews and completed customer photography from HEMA BOUTIQUE.',
    occasionOrCity: 'Sample Custom Design (Placeholder)',
    displayOrder: 3,
    isPlaceholder: true,
  },
];

export const PLACEHOLDER_REELS: PromotionalReel[] = [
  {
    id: 'reel-1',
    title: 'Bridal Maggam Gold Zardozi Close-Up (Placeholder)',
    duration: '0:28',
    categoryLabel: 'Maggam Craft',
    description:
      'Placeholder video preview — close-up artisan footage of gold dabka and pearl beadwork on bridal silk.',
    thumbnail: {
      url: '/images/placeholders/reel-showcase.svg',
      alt: 'Placeholder video thumbnail for Bridal Maggam Zardozi Reel',
    },
    instagramUrl: 'https://instagram.com',
    isPlaceholder: true,
  },
  {
    id: 'reel-2',
    title: 'Aari Silk Thread Floral Detailing (Placeholder)',
    duration: '0:22',
    categoryLabel: 'Aari Work',
    description:
      'Placeholder video preview — delicate chain-stitch floral detailing framed for festive sarees.',
    thumbnail: {
      url: '/images/placeholders/reel-showcase.svg',
      alt: 'Placeholder video thumbnail for Aari Floral Reel',
    },
    instagramUrl: 'https://instagram.com',
    isPlaceholder: true,
  },
  {
    id: 'reel-3',
    title: 'Custom Saree-Matched Sleeve Reveal (Placeholder)',
    duration: '0:34',
    categoryLabel: 'Sleeve Design',
    description:
      'Placeholder video preview — finished elbow-length kasab sleeve paired beside the bride’s saree border.',
    thumbnail: {
      url: '/images/placeholders/reel-showcase.svg',
      alt: 'Placeholder video thumbnail for Sleeve Reveal Reel',
    },
    instagramUrl: 'https://instagram.com',
    isPlaceholder: true,
  },
  {
    id: 'reel-4',
    title: 'Inside Our Hand Embroidery Frame (Placeholder)',
    duration: '0:19',
    categoryLabel: 'Atelier Reel',
    description:
      'Placeholder video preview — behind-the-scenes look at traditional wooden Maggam frame setup.',
    thumbnail: {
      url: '/images/placeholders/reel-showcase.svg',
      alt: 'Placeholder video thumbnail for Atelier Frame Reel',
    },
    instagramUrl: 'https://instagram.com',
    isPlaceholder: true,
  },
];
