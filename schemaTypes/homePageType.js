import {defineArrayMember, defineField, defineType} from 'sanity'
import {seoFields} from './seoFields'
import {iconField} from './objects/iconField'

export const homeServicesType = defineType({
  name: 'homeServices',
  title: 'Services',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
    }),
    defineField({
      name: 'viewAllLabel',
      title: 'View all button text',
      type: 'string',
    }),
    defineField({
      name: 'viewAllHref',
      title: 'View all button link',
      type: 'string',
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
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'buttonText', title: 'Button Text', type: 'string'}),
    defineField({name: 'buttonHref', title: 'Button link', type: 'string'}),
    defineField({name: 'showPhone', title: 'Show Phone Number Button', type: 'boolean', initialValue: true}),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Contact Banner', subtitle: 'Call-to-action at bottom'}
    },
  },
})

export const homeTrustType = defineType({
  name: 'homeTrust',
  title: 'Trust Bar',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Optional heading',
      type: 'string',
      description: 'Leave empty to use the trust items from Contact & Site Info',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Trust Bar', subtitle: 'Uses items from Contact & Site Info'}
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
      name: 'heroHeadingPrefix',
      title: 'Heading (before gold text)',
      type: 'string',
      group: 'hero',
      description: "Example: Dubai's Trusted",
    }),
    defineField({
      name: 'heroHeadingHighlight',
      title: 'Heading (gold text)',
      type: 'string',
      group: 'hero',
      description: 'Example: Handyman & Maintenance',
    }),
    defineField({
      name: 'heroHeadingSuffix',
      title: 'Heading (after gold text)',
      type: 'string',
      group: 'hero',
      description: 'Example: Experts',
    }),
    defineField({
      name: 'heroHeading',
      title: 'Full heading (optional)',
      type: 'string',
      group: 'hero',
      description: 'Used only if the 3 heading parts above are empty',
    }),
    defineField({
      name: 'heroText',
      title: 'Text Below Heading',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),
    defineField({
      name: 'heroTextHighlights',
      title: 'Words to show in gold',
      type: 'array',
      group: 'hero',
      of: [{type: 'string'}],
      description: 'Example: One Call, Office',
    }),
    defineField({
      name: 'heroImage',
      title: 'Background Photo',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
      fields: [{name: 'alt', title: 'Alt text', type: 'string'}],
    }),
    defineField({
      name: 'heroButtons',
      title: 'Buttons',
      type: 'array',
      group: 'hero',
      of: [{type: 'ctaButton'}],
      description: 'Add Call, WhatsApp, or page links. Primary = filled, Secondary = outline.',
    }),
    defineField({
      name: 'heroTrust',
      title: 'Trust points under buttons',
      type: 'array',
      group: 'hero',
      of: [{type: 'trustItem'}],
    }),
    defineField({
      name: 'emergencyCard',
      title: 'Emergency card (bottom right)',
      type: 'object',
      group: 'hero',
      fields: [
        {name: 'enabled', title: 'Show this card', type: 'boolean', initialValue: true},
        {name: 'title', title: 'Title', type: 'string'},
        {name: 'subtitle', title: 'Subtitle', type: 'string'},
        {name: 'badge', title: 'Badge text', type: 'string'},
        iconField(),
      ],
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'sections',
      description: 'Add sections below the top banner. Drag to reorder or remove.',
      of: [
        defineArrayMember({type: 'homeServices'}),
        defineArrayMember({type: 'homeTrust'}),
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
