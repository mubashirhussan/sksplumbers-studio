import {defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'
import {iconField} from './objects/iconField'
import {richImageFields} from './objects/sharedObjects'

const bodyOf = [
  {type: 'block'},
  {type: 'image', options: {hotspot: true}, fields: richImageFields},
]

export const serviceType = defineType({
  name: 'service',
  title: 'Service',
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
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
    }),
    iconField(),
    defineField({
      name: 'excerpt',
      title: 'Short description',
      type: 'text',
      rows: 3,
      description: 'Shown on home page service cards and service listings',
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      fields: richImageFields,
    }),
    defineField({
      name: 'highlights',
      title: 'Home card bullet points',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Short list shown on the home page service card',
    }),
    defineField({
      name: 'checklist',
      title: 'What we cover',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [{type: 'faqItem'}],
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      of: bodyOf,
    }),
    ...seoFields,
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category.title',
      media: 'image',
    },
  },
})
