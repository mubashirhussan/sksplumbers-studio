import {defineField, defineType} from 'sanity'

export const siteHeaderType = defineType({
  name: 'siteHeader',
  title: 'Header',
  type: 'document',
  fields: [
    defineField({
      name: 'announcementText',
      title: 'Top Bar Text',
      type: 'string',
      description: 'Text shown in the colored bar above the navbar',
    }),
    defineField({
      name: 'showPhoneInBar',
      title: 'Show phone in top bar',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'logoPrimary',
      title: 'Logo Primary Text',
      type: 'string',
      description: 'e.g. SKS',
    }),
    defineField({
      name: 'logoSecondary',
      title: 'Logo Secondary Text',
      type: 'string',
      description: 'e.g. Plumbers Dubai',
    }),
    defineField({
      name: 'logoImage',
      title: 'Logo Image',
      type: 'image',
      description: 'Optional — overrides text logo if set',
    }),
    defineField({
      name: 'menuItems',
      title: 'Menu Items',
      type: 'array',
      of: [{type: 'navMenuItem'}],
      description: 'Main navigation. Add submenu items under any menu item.',
    }),
    defineField({
      name: 'ctaButton',
      title: 'CTA Button',
      type: 'object',
      fields: [
        defineField({name: 'enabled', title: 'Show button', type: 'boolean', initialValue: true}),
        defineField({name: 'label', title: 'Button Label', type: 'string'}),
        defineField({name: 'href', title: 'Button URL', type: 'string'}),
        defineField({name: 'openInNewTab', title: 'Open in new tab', type: 'boolean', initialValue: false}),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Header'}
    },
  },
})
