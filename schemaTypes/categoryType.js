import {defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'
import {richImageFields} from './objects/sharedObjects'

export const categoryType = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      fields: richImageFields,
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      of: [
        {type: 'block'},
        {type: 'image', options: {hotspot: true}, fields: richImageFields},
      ],
    }),
    ...seoFields,
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current', media: 'image'},
  },
})
