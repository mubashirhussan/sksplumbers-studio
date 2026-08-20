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
      description: 'Not shown in the current website design. Leave empty.',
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
      description: 'Optional. Leave empty if your logo image already has the brand name.',
    }),
    defineField({
      name: 'logoSecondary',
      title: 'Logo Text (secondary)',
      type: 'string',
      description: 'Optional. Leave empty for image-only logo.',
    }),
    defineField({
      name: 'logoTagline',
      title: 'Logo small line',
      type: 'string',
      description: 'Optional. Example: - DUBAI -',
    }),
    defineField({
      name: 'logoImage',
      title: 'Logo Image',
      type: 'image',
      description: 'Upload your logo here. This is what shows in the header.',
      fields: [{name: 'alt', title: 'Alt text', type: 'string'}],
    }),
    defineField({
      name: 'hideLogoText',
      title: 'Hide logo text (image only)',
      type: 'boolean',
      initialValue: true,
      description: 'On = only show the logo image. Off = also show the text fields beside it.',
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
      title: 'Header button (top right)',
      type: 'object',
      fields: [
        defineField({name: 'enabled', title: 'Show this button', type: 'boolean', initialValue: true}),
        defineField({name: 'label', title: 'Button text', type: 'string'}),
        defineField({
          name: 'linkType',
          title: 'Link type',
          type: 'string',
          options: {
            list: [
              {title: 'Phone Call', value: 'phone'},
              {title: 'WhatsApp', value: 'whatsapp'},
              {title: 'Internal Page', value: 'internal'},
              {title: 'External Website', value: 'external'},
            ],
          },
          initialValue: 'phone',
        }),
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
