import {defineField, defineType} from 'sanity'

export const siteHeaderType = defineType({
  name: 'siteHeader',
  title: 'Header & Menu',
  type: 'document',
  fields: [
    defineField({
      name: 'announcementText',
      title: 'Top Bar Message',
      type: 'string',
      description: 'Short message shown at the very top of the website',
    }),
    defineField({
      name: 'showPhoneInBar',
      title: 'Show Phone Number in Top Bar',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'logoPrimary',
      title: 'Logo Text (main)',
      type: 'string',
      description: 'Example: SKS',
    }),
    defineField({
      name: 'logoSecondary',
      title: 'Logo Text (secondary)',
      type: 'string',
      description: 'Example: Plumbers Dubai',
    }),
    defineField({
      name: 'logoImage',
      title: 'Logo Image (optional)',
      type: 'image',
      description: 'If you upload a logo image, it replaces the text logo',
    }),
    defineField({
      name: 'menuItems',
      title: 'Website Menu',
      type: 'array',
      of: [{type: 'navMenuItem'}],
      description: 'Add your main menu links here',
    }),
    defineField({
      name: 'ctaButton',
      title: 'Quote Button (top right)',
      type: 'object',
      fields: [
        defineField({name: 'enabled', title: 'Show this button', type: 'boolean', initialValue: true}),
        defineField({name: 'label', title: 'Button text', type: 'string'}),
        defineField({name: 'href', title: 'Button link', type: 'string'}),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Header & Menu'}
    },
  },
})
