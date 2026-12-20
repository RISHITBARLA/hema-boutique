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

// Both the browser and the public Netlify endpoint fetch only storefront fields.
export const CATALOGUE_QUERY = `{
  "settings": ${SITE_SETTINGS_QUERY},
  "categories": ${CATEGORIES_QUERY},
  "designs": ${DESIGNS_QUERY},
  "testimonials": ${TESTIMONIALS_QUERY}
}`;
