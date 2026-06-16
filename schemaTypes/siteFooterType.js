import {defineField, defineType} from 'sanity'

export const siteFooterType = defineType({
  name: 'siteFooter',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'brandTitle',
      title: 'Brand Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Brand Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'columns',
      title: 'Footer Columns',
      type: 'array',
      of: [{type: 'footerColumn'}],
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      description: 'Use {year} for current year',
    }),
    defineField({
      name: 'bottomNote',
      title: 'Bottom Bar Note',
      type: 'string',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Footer'}
    },
  },
})
