import { defineField, defineType } from 'sanity';

export const categoryType = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Category Name',
      type: 'string',
      description: 'E.g., Bridal Collection, Blouse Designs, Neck Designs, Aari Work',
      validation: (Rule) => Rule.required().min(2).max(60),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'Short category introduction shown on the filtered catalogue header.',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Accessible image description for SEO and screen readers.',
        }),
      ],
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: 'isActive',
      title: 'Active Category',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off to hide this category from public filter pills.',
    }),
  ],
  orderings: [
    {
      title: 'Display Order (Low to High)',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      order: 'displayOrder',
      isActive: 'isActive',
      media: 'coverImage',
    },
    prepare({ title, order, isActive, media }) {
      return {
        title: title || 'Untitled Category',
        subtitle: `Order: ${order ?? 10} • ${isActive === false ? 'Hidden' : 'Active'}`,
        media,
      };
    },
  },
});
