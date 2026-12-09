import type { Category, Design, SiteSettings, Testimonial } from '@/types';

/**
 * PLACEHOLDER DATA ONLY — Replace with real HEMA BOUTIQUE assets and copy
 * via Sanity CMS in Phase 6 or direct client assets before launch.
 */
export const PLACEHOLDER_SITE_SETTINGS: SiteSettings = {
  brandName: 'HEMA BOUTIQUE',
  announcementText:
    'Handcrafted Maggam & Aari Couture • Custom Bridal & Festive Orders via WhatsApp',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919000000000',
  generalEnquiryMessage:
    'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.',
  designMessageTemplate:
    'Hello HEMA BOUTIQUE, I would like to order or enquire about Design {designId} ({designName}) listed at {price}.',
  customDesignMessage:
    'Hello HEMA BOUTIQUE, I have a custom design reference photo I would love to discuss for crafting.',
  instagramUrl: 'https://instagram.com',
  instagramHandle: '@hemaboutique.official (Placeholder)',
  heroHeadline: 'Heirloom Maggam & Aari Artistry',
  heroSubheadline:
    'Bespoke bridal blouses and traditional hand embroidery crafted stitch by stitch for your most cherished occasions.',
  heroImage: {
    url: '/images/placeholders/bridal-maggam.svg',
    alt: 'Placeholder artwork representing HEMA BOUTIQUE royal bridal Maggam embroidery',
  },
  contactEmail: 'hello@hemaboutique.example.com (Placeholder)',
  address: 'Atelier address placeholder — real boutique location to be updated',
  isPlaceholder: true,
};

export const PLACEHOLDER_CATEGORIES: Category[] = [
  {
    id: 'cat-bridal-maggam',
    name: 'Bridal Maggam',
    slug: 'bridal-maggam',
    description: 'Rich gold zari, antique kundan, and pearl handwork for wedding blouses.',
    coverImage: {
      url: '/images/placeholders/bridal-maggam.svg',
      alt: 'Bridal Maggam category placeholder illustration',
    },
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-aari-embroidery',
    name: 'Aari Embroidery',
    slug: 'aari-embroidery',
    description: 'Fine threadwork, silk-thread florals, and delicate motif detailing.',
    coverImage: {
      url: '/images/placeholders/aari-lotus.svg',
      alt: 'Aari Embroidery category placeholder illustration',
    },
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-kasab-zardozi',
    name: 'Kasab & Zardozi',
    slug: 'kasab-zardozi',
    description: 'Regal temple borders, dabka wire work, and heritage stone settings.',
    coverImage: {
      url: '/images/placeholders/kasab-kundan.svg',
      alt: 'Kasab and Zardozi category placeholder illustration',
    },
    displayOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-festive-blouses',
    name: 'Festive Blouses',
    slug: 'festive-blouses',
    description: 'Graceful daily-luxe and festive sleeve patterns starting from ₹2,000+.',
    coverImage: {
      url: '/images/placeholders/festive-sleeve.svg',
      alt: 'Festive Blouses category placeholder illustration',
    },
    displayOrder: 4,
    isActive: true,
  },
];

export const PLACEHOLDER_DESIGNS: Design[] = [
  {
    id: 'design-hb-001',
    designId: 'HB-001',
    title: 'Royal Peacock Bridal Maggam Blouse',
    slug: 'royal-peacock-bridal-maggam-hb-001',
    category: {
      id: 'cat-bridal-maggam',
      name: 'Bridal Maggam',
      slug: 'bridal-maggam',
    },
    images: [
      {
        url: '/images/placeholders/bridal-maggam.svg',
        alt: 'HB-001 Royal Peacock Bridal Maggam Blouse — Placeholder Preview',
        caption: 'Placeholder preview — real boutique photograph pending',
      },
    ],
    priceType: 'starting',
    priceAmount: 8500,
    priceText: 'Starting ₹8,500+',
    craftingTime: '14–18 days',
    description:
      'Placeholder description: Intricate bridal Maggam embroidery featuring antique gold zardozi motifs, fine pearls, and contoured neckline detailing tailored to your saree palette.',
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
    title: 'Lotus & Silk Thread Aari Neckline',
    slug: 'lotus-silk-thread-aari-hb-002',
    category: {
      id: 'cat-aari-embroidery',
      name: 'Aari Embroidery',
      slug: 'aari-embroidery',
    },
    images: [
      {
        url: '/images/placeholders/aari-lotus.svg',
        alt: 'HB-002 Lotus & Silk Thread Aari Neckline — Placeholder Preview',
        caption: 'Placeholder preview — real boutique photograph pending',
      },
    ],
    priceType: 'fixed',
    priceAmount: 4200,
    priceText: '₹4,200',
    craftingTime: '8–10 days',
    description:
      'Placeholder description: Delicate Aari chain-stitch lotus motifs accented with metallic kasab and tiny cutdana beads for graceful wedding and reception wear.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: true,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 2,
    isPlaceholder: true,
  },
  {
    id: 'design-hb-003',
    designId: 'HB-003',
    title: 'Heritage Temple Kasab & Kundan Bridal',
    slug: 'heritage-temple-kasab-kundan-hb-003',
    category: {
      id: 'cat-kasab-zardozi',
      name: 'Kasab & Zardozi',
      slug: 'kasab-zardozi',
    },
    images: [
      {
        url: '/images/placeholders/kasab-kundan.svg',
        alt: 'HB-003 Heritage Temple Kasab & Kundan Bridal — Placeholder Preview',
        caption: 'Placeholder preview — real boutique photograph pending',
      },
    ],
    priceType: 'enquiry',
    priceText: 'Price on Enquiry',
    craftingTime: '18–21 days',
    description:
      'Placeholder description: Heavy bridal zardozi work with hand-set kundan stones, antique gold beads, and custom sleeve storytelling crafted for grand muhurtham ensembles.',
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
    title: 'Minimal Gold Butti Festive Sleeve',
    slug: 'minimal-gold-butti-festive-hb-004',
    category: {
      id: 'cat-festive-blouses',
      name: 'Festive Blouses',
      slug: 'festive-blouses',
    },
    images: [
      {
        url: '/images/placeholders/festive-sleeve.svg',
        alt: 'HB-004 Minimal Gold Butti Festive Sleeve — Placeholder Preview',
        caption: 'Placeholder preview — real boutique photograph pending',
      },
    ],
    priceType: 'starting',
    priceAmount: 2000,
    priceText: 'Starting ₹2,000+',
    craftingTime: '5–7 days',
    description:
      'Placeholder description: Subtle zari border with hand-stitched sugar beads and scattered sleeve buttis, ideal for pujas, engagements, and festive silk sarees.',
    fabricOptions: ['customer_fabric', 'boutique_fabric'],
    isFeatured: false,
    isNewArrival: true,
    showInGallery: true,
    displayOrder: 4,
    isPlaceholder: true,
  },
];

export const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-placeholder-1',
    customerName: 'Customer Testimonial Placeholder 1',
    quote:
      'Placeholder testimonial slot — verified HEMA BOUTIQUE client reviews will be published here via Sanity CMS.',
    occasionOrCity: 'Placeholder Location',
    displayOrder: 1,
    isPlaceholder: true,
  },
  {
    id: 'test-placeholder-2',
    customerName: 'Customer Testimonial Placeholder 2',
    quote:
      'Placeholder testimonial slot — authentic bridal feedback and completed work notes will replace this placeholder.',
    occasionOrCity: 'Placeholder Location',
    displayOrder: 2,
    isPlaceholder: true,
  },
];
