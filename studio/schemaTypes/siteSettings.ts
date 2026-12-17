import { defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'businessName',
      title: 'Business Name',
      type: 'string',
      initialValue: 'HEMA BOUTIQUE',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'announcementText',
      title: 'Top Announcement Bar Text',
      type: 'string',
      initialValue:
        'Custom Maggam & Bridal Embroidery — Heirloom Craftsmanship • Direct WhatsApp Orders',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number (Digits with Country Code)',
      type: 'string',
      description: 'Example: 919876543210 (no + sign or spaces).',
      validation: (Rule) =>
        Rule.required().regex(/^\d{10,15}$/, {
          name: 'digits',
          invert: false,
        }),
    }),
    defineField({
      name: 'generalEnquiryMessage',
      title: 'General WhatsApp Enquiry Message',
      type: 'text',
      rows: 2,
      initialValue:
        'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.',
    }),
    defineField({
      name: 'designMessageTemplate',
      title: 'Design Order WhatsApp Message Template',
      type: 'text',
      rows: 3,
      description:
        'Supports {{designName}}, {{designId}}, and {{price}} placeholders.',
      initialValue:
        'Hello HEMA BOUTIQUE, I would like to order or enquire about Design {{designId}} ({{designName}}) listed at {{price}}.',
    }),
    defineField({
      name: 'customDesignMessage',
      title: 'Custom Design Enquiry Message',
      type: 'text',
      rows: 2,
      initialValue:
        'Hello HEMA BOUTIQUE, I have my own reference design photo and would love to discuss crafting it.',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram Profile URL',
      type: 'url',
    }),
    defineField({
      name: 'instagramHandle',
      title: 'Instagram Handle',
      type: 'string',
      description: 'E.g., @hemaboutique.official',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Display Phone Number',
      type: 'string',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
    }),
    defineField({
      name: 'businessHours',
      title: 'Business Hours',
      type: 'string',
      description: 'E.g., Monday – Saturday, 10:30 AM – 7:30 PM',
    }),
    defineField({
      name: 'address',
      title: 'Boutique Address',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'googleMapsEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
      description: 'Optional Google Maps iframe src URL for the About & Contact page.',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Homepage Hero Headline',
      type: 'string',
      initialValue: 'Royal Indian Bridal Embroidery & Bespoke Maggam Work',
    }),
    defineField({
      name: 'heroSubheadline',
      title: 'Homepage Hero Subheadline',
      type: 'text',
      rows: 3,
      initialValue:
        'Handcrafted bridal blouses and luxury traditional craftsmanship tailored to perfection. Explore our signature designs and order directly on WhatsApp from ₹2,000.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Homepage Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'promotionalReels',
      title: 'Promotional Reels & Videos (Max 5)',
      type: 'array',
      description: 'Add 2–5 promotional Instagram Reels or YouTube showcase videos.',
      validation: (Rule) => Rule.max(5),
      of: [
        {
          type: 'object',
          name: 'promotionalReel',
          title: 'Promotional Reel',
          fields: [
            defineField({
              name: 'title',
              title: 'Reel Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'categoryLabel',
              title: 'Category Label',
              type: 'string',
              initialValue: 'Maggam Craft',
            }),
            defineField({
              name: 'duration',
              title: 'Duration',
              type: 'string',
              initialValue: '0:30',
            }),
            defineField({
              name: 'description',
              title: 'Short Description',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'reelUrl',
              title: 'Instagram Reel / Video URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'embedUrl',
              title: 'Optional Embed URL (YouTube/Instagram Embed)',
              type: 'url',
            }),
            defineField({
              name: 'videoUrl',
              title: 'Optional Direct MP4 / WebM Video URL',
              type: 'url',
            }),
            defineField({
              name: 'videoFile',
              title: 'Optional Uploaded MP4 / WebM Video File',
              type: 'file',
              options: {
                accept: 'video/mp4,video/webm',
              },
            }),
            defineField({
              name: 'thumbnail',
              title: 'Thumbnail Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'categoryLabel',
              media: 'thumbnail',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'HEMA BOUTIQUE Site Settings',
        subtitle: 'WhatsApp, Hero, Contact & Promotional Reels',
      };
    },
  },
});
