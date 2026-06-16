import {defineField} from 'sanity'

export const seoFields = [
  defineField({
    name: 'seo',
    title: 'SEO',
    type: 'object',
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({
        name: 'metaTitle',
        title: 'Meta Title',
        type: 'string',
        description: 'Recommended: 50–60 characters',
      }),
      defineField({
        name: 'metaDescription',
        title: 'Meta Description',
        type: 'text',
        rows: 3,
        description: 'Recommended: 150–160 characters',
      }),
      defineField({
        name: 'ogImage',
        title: 'Open Graph Image',
        type: 'image',
      }),
      defineField({
        name: 'noIndex',
        title: 'No Index',
        type: 'boolean',
        initialValue: false,
      }),
    ],
  }),
]
