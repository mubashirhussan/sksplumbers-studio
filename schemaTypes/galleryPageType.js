import {defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'

export const galleryPageType = defineType({
  name: 'galleryPage',
  title: 'Gallery Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'Google / SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Banner Subtitle',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'filters',
      title: 'Filters',
      type: 'array',
      group: 'content',
      of: [{type: 'galleryFilter'}],
      description: 'First item is usually All with ID "all"',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      group: 'content',
      of: [{type: 'galleryImage'}],
    }),
    ...seoFields.map((field) => ({...field, group: 'seo'})),
  ],
  preview: {
    prepare() {
      return {title: 'Gallery Page'}
    },
  },
})
