import {defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'

export const pageType = defineType({
  name: 'page',
  title: 'Page',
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
      name: 'slug',
      title: 'Page URL',
      type: 'slug',
      group: 'content',
      options: {source: 'title'},
      description: 'Usually leave as-is (about or contact)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Shown below the page title on the website',
    }),
    defineField({
      name: 'image',
      title: 'Featured Image (optional)',
      type: 'image',
      group: 'content',
      options: {hotspot: true},
    }),
    defineField({
      name: 'body',
      title: 'Page Content',
      type: 'array',
      group: 'content',
      of: [{type: 'block'}],
    }),
    ...seoFields.map((field) => ({...field, group: 'seo'})),
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
