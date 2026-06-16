import {defineArrayMember, defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'

export const homeTopBannerType = defineType({
  name: 'homeTopBanner',
  title: 'Top Banner',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Main Heading', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'text', title: 'Text Below Heading', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Background Photo (optional)', type: 'image'}),
    defineField({name: 'button1Text', title: 'First Button Text', type: 'string', initialValue: 'Get Free Quote'}),
    defineField({name: 'button1Link', title: 'First Button Link', type: 'string', initialValue: '/pages/contact'}),
    defineField({name: 'button2Text', title: 'Second Button Text', type: 'string', initialValue: 'View All Services'}),
    defineField({name: 'button2Link', title: 'Second Button Link', type: 'string', initialValue: '/services'}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Top Banner', subtitle: 'Large banner at top of page'}
    },
  },
})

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
      description: 'Services come from the Services list in the sidebar.',
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Services', subtitle: 'Shows your services'}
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
      description: 'Categories come from the Categories list in the sidebar.',
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Categories', subtitle: 'Shows your categories'}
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
      description: 'Posts come from Blog Posts in the sidebar.',
    }),
    defineField({name: 'show', title: 'Show this section', type: 'boolean', initialValue: true}),
  ],
  preview: {
    select: {title: 'heading', show: 'show'},
    prepare({title, show}) {
      return {title: title || 'Blog', subtitle: show === false ? 'Hidden' : 'Shows latest blog posts'}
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
  fields: [
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description: 'Add sections, drag to reorder, or remove what you do not need.',
      of: [
        defineArrayMember({type: 'homeTopBanner'}),
        defineArrayMember({type: 'homeServices'}),
        defineArrayMember({type: 'homeCategories'}),
        defineArrayMember({type: 'homeBlog'}),
        defineArrayMember({type: 'homeContactBanner'}),
      ],
    }),
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
