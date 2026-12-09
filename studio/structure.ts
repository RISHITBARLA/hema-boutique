import type { StructureResolver } from 'sanity/structure';

const SINGLETON_TYPES = new Set(['siteSettings']);

export const structure: StructureResolver = (S) =>
  S.list()
    .title('HEMA BOUTIQUE Studio')
    .items([
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site Settings'),
        ),
      S.divider(),
      S.documentTypeListItem('design').title('Signature Designs'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('testimonial').title('Customer Testimonials'),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETON_TYPES.has(listItem.getId() ?? '') &&
          !['design', 'category', 'testimonial'].includes(listItem.getId() ?? ''),
      ),
    ]);
