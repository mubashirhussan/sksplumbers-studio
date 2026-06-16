import {defineArrayMember, defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'

export const homeServicesType = defineType({
  name: 'homeServices',
  title: 'Services',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      initialValue: 'Our Services',
    }),
    defineField({
      name: 'selectedServices',
      title: 'Services to Show',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'service'}]}],
      description: 'Pick which services appear on the home page. Drag to reorder. Leave empty to show the first 6 services automatically.',
    }),
  ],
  preview: {
    select: {title: 'heading', count: 'selectedServices'},
    prepare({title, count}) {
      const n = count?.length || 0
      return {
        title: title || 'Services',
        subtitle: n > 0 ? `${n} service(s) selected` : 'Auto — first 6 services',
      }
    },
  },
})

export const homeCategoriesType = defineType({
  name: 'homeCategories',
  title: 'Categories',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      initialValue: 'Service Categories',
    }),
    defineField({
      name: 'selectedCategories',
      title: 'Categories to Show',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'category'}]}],
      description: 'Pick which categories appear on the home page. Drag to reorder. Leave empty to show the first 6 categories automatically.',
    }),
  ],
  preview: {
    select: {title: 'heading', count: 'selectedCategories'},
    prepare({title, count}) {
      const n = count?.length || 0
      return {
        title: title || 'Categories',
        subtitle: n > 0 ? `${n} categor${n === 1 ? 'y' : 'ies'} selected` : 'Auto — first 6 categories',
      }
    },
  },
})

export const homeBlogType = defineType({
  name: 'homeBlog',
  title: 'Blog',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      initialValue: 'Latest from Blog',
    }),
    defineField({name: 'show', title: 'Show this section', type: 'boolean', initialValue: true}),
    defineField({
      name: 'selectedPosts',
      title: 'Blog Posts to Show',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'post'}]}],
      description: 'Pick which blog posts appear on the home page. Drag to reorder. Leave empty to show the 3 latest posts automatically.',
    }),
  ],
  preview: {
    select: {title: 'heading', show: 'show', count: 'selectedPosts'},
    prepare({title, show, count}) {
      const n = count?.length || 0
      const selection = n > 0 ? `${n} post(s) selected` : 'Auto — latest 3 posts'
      return {
        title: title || 'Blog',
        subtitle: show === false ? 'Hidden' : selection,
      }
    },
  },
})

export const homeContactBannerType = defineType({
  name: 'homeContactBanner',
  title: 'Contact Banner',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', initialValue: 'Need a Plumber in Dubai?'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'buttonText', title: 'Button Text', type: 'string', initialValue: 'Get Free Quote'}),
    defineField({name: 'showPhone', title: 'Show Phone Number Button', type: 'boolean', initialValue: true}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Contact Banner', subtitle: 'Call-to-action at bottom'}
    },
  },
})

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Top Banner', default: true},
    {name: 'sections', title: 'Page Sections'},
    {name: 'seo', title: 'Google / SEO'},
  ],
  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'hero',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'heroText',
      title: 'Text Below Heading',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),
    defineField({
      name: 'heroImage',
      title: 'Background Photo (optional)',
      type: 'image',
      group: 'hero',
    }),
    defineField({
      name: 'heroButton1Text',
      title: 'First Button Text',
      type: 'string',
      group: 'hero',
      initialValue: 'Get Free Quote',
    }),
    defineField({
      name: 'heroButton1Link',
      title: 'First Button Link',
      type: 'string',
      group: 'hero',
      initialValue: '/pages/contact',
    }),
    defineField({
      name: 'heroButton2Text',
      title: 'Second Button Text',
      type: 'string',
      group: 'hero',
      initialValue: 'View All Services',
    }),
    defineField({
      name: 'heroButton2Link',
      title: 'Second Button Link',
      type: 'string',
      group: 'hero',
      initialValue: '/services',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'sections',
      description: 'Add sections below the top banner. Drag to reorder or remove.',
      of: [
        defineArrayMember({type: 'homeServices'}),
        defineArrayMember({type: 'homeCategories'}),
        defineArrayMember({type: 'homeBlog'}),
        defineArrayMember({type: 'homeContactBanner'}),
      ],
    }),
    ...seoFields.map((field) => ({...field, group: 'seo'})),
  ],
  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
