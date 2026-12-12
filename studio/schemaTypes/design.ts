import { defineField, defineType } from 'sanity';

export const designType = defineType({
  name: 'design',
  title: 'Signature Design',
  type: 'document',
  fieldsets: [
    {
      name: 'moreOptions',
      title: 'More Options (Optional)',
      options: {
        collapsible: true,
        collapsed: true,
      },
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Design Name',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).max(120),
    }),
    defineField({
      name: 'designId',
      title: 'Unique Design ID',
      type: 'string',
      description: 'Unique HEMA BOUTIQUE code such as HB-001, HB-002.',
      validation: (Rule) =>
        Rule.required().custom(async (value, context) => {
          if (!value || !value.trim()) {
            return 'Design ID is required (e.g., HB-001).';
          }

          const { document, getClient } = context;
          const client = getClient({ apiVersion: '2025-01-01' });
          const rawId = document?._id?.replace(/^drafts\./, '') ?? '';
          const draftId = `drafts.${rawId}`;

          const existingCount = await client.fetch<number>(
            `count(*[_type == "design" && !(_id in [$publishedId, $draftId]) && lower(designId) == lower($designId)])`,
            {
              publishedId: rawId,
              draftId,
              designId: value.trim(),
            },
          );

          return existingCount === 0
            ? true
            : `Design ID "${value.trim()}" is already used by another design.`;
        }),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Design Photos',
      type: 'array',
      description: 'Upload 1 or more crisp photos (front, sleeve, neckline, close-up).',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text (Optional)',
              type: 'string',
              description: 'Optional photo description (automatically defaults to Design Name).',
            }),
            defineField({
              name: 'caption',
              title: 'Caption (Optional)',
              type: 'string',
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'priceType',
      title: 'Pricing Mode',
      type: 'string',
      options: {
        list: [
          { title: 'Fixed Price', value: 'fixed' },
          { title: 'Starting Price (e.g. Starts at ₹...)', value: 'starting' },
          { title: 'Price on Enquiry', value: 'enquiry' },
        ],
        layout: 'radio',
      },
      initialValue: 'starting',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceAmount',
      title: 'Price Amount (INR)',
      type: 'number',
      description: 'Numeric rupee amount (hidden automatically when "Price on Enquiry" is chosen).',
      hidden: ({ document }) => document?.priceType === 'enquiry',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const priceType = context.document?.priceType;
          if (priceType === 'enquiry') return true;
          if (typeof value !== 'number' || value <= 0) {
            return 'Enter a valid price in INR for Fixed or Starting pricing.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'craftingTime',
      title: 'Estimated Crafting Time',
      type: 'string',
      description: 'E.g., "10–15 Days"',
      initialValue: '10–15 Days',
    }),
    defineField({
      name: 'description',
      title: 'Design Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'isFeatured',
      title: 'Show in Featured Signature Designs',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isNewArrival',
      title: 'Show in New Arrivals',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'showInGallery',
      title: 'Include in Gallery Showcase',
      type: 'boolean',
      initialValue: false,
    }),
    // Secondary / Optional Fields grouped into collapsed More Options fieldset
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      fieldset: 'moreOptions',
      options: {
        source: (doc) =>
          [doc.title, doc.designId].filter(Boolean).join('-') || 'design',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customerFabricAvailable',
      title: 'Customer-Provided Fabric Available',
      type: 'boolean',
      fieldset: 'moreOptions',
      initialValue: true,
      description: 'Allow customers to send/provide their own saree blouse piece.',
    }),
    defineField({
      name: 'boutiqueFabricAvailable',
      title: 'Boutique-Arranged Fabric Available',
      type: 'boolean',
      fieldset: 'moreOptions',
      initialValue: true,
      description: 'Allow HEMA BOUTIQUE to source matching silk/raw silk fabric.',
    }),
    defineField({
      name: 'customizationNote',
      title: 'Customization Note (Optional)',
      type: 'text',
      rows: 3,
      fieldset: 'moreOptions',
      description: 'Optional extra guidance on neck depth, sleeve length, or thread shading.',
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      fieldset: 'moreOptions',
      initialValue: 100,
      validation: (Rule) => Rule.integer().min(0),
    }),
  ],
  orderings: [
    {
      title: 'Display Order (Low to High)',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
    {
      title: 'Design ID (A–Z)',
      name: 'designIdAsc',
      by: [{ field: 'designId', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      designId: 'designId',
      categoryName: 'category.name',
      media: 'images.0',
    },
    prepare({ title, designId, categoryName, media }) {
      return {
        title: title || 'Untitled Design',
        subtitle: [designId, categoryName].filter(Boolean).join(' • '),
        media,
      };
    },
  },
});
