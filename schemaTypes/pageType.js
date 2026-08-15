import {defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'
import {richImageFields} from './objects/sharedObjects'

export const pageType = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'about', title: 'About extras'},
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
      description: 'Examples: about, contact, why-choose-us, service-areas, services, categories, blog',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bannerSubtitle',
      title: 'Banner subtitle',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Small heading above title',
      type: 'string',
      group: 'content',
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
      title: 'Featured Image',
      type: 'image',
      group: 'content',
      options: {hotspot: true},
      fields: richImageFields,
    }),
    defineField({
      name: 'body',
      title: 'Page Content',
      type: 'array',
      group: 'content',
      of: [
        {type: 'block'},
        {type: 'image', options: {hotspot: true}, fields: richImageFields},
      ],
    }),
    defineField({
      name: 'missionTitle',
      title: 'Mission title',
      type: 'string',
      group: 'about',
    }),
    defineField({
      name: 'missionText',
      title: 'Mission text',
      type: 'text',
      rows: 4,
      group: 'about',
    }),
    defineField({
      name: 'visionTitle',
      title: 'Vision title',
      type: 'string',
      group: 'about',
    }),
    defineField({
      name: 'visionText',
      title: 'Vision text',
      type: 'text',
      rows: 4,
      group: 'about',
    }),
    defineField({
      name: 'quoteFormTitle',
      title: 'Form title (contact page)',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'quoteFormSubmitLabel',
      title: 'Form submit button (contact page)',
      type: 'string',
      group: 'content',
    }),
    ...seoFields.map((field) => ({...field, group: 'seo'})),
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
