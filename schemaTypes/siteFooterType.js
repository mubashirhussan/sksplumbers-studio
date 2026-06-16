import {defineField, defineType} from 'sanity'

export const siteFooterType = defineType({
  name: 'siteFooter',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'brandTitle',
      title: 'Company Name',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'columns',
      title: 'Footer Link Columns',
      type: 'array',
      of: [{type: 'footerColumn'}],
      description: 'Add columns of links shown in the footer',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      description: 'Use {year} where the current year should appear',
    }),
    defineField({
      name: 'bottomNote',
      title: 'Bottom Line Text',
      type: 'string',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Footer'}
    },
  },
})
