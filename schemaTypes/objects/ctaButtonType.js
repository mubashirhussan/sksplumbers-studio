import {defineField, defineType} from 'sanity'

export const ctaButtonType = defineType({
  name: 'ctaButton',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'linkType',
      title: 'Link Type',
      type: 'string',
      options: {
        list: [
          {title: 'Internal Page', value: 'internal'},
          {title: 'External Website', value: 'external'},
          {title: 'Phone Call', value: 'phone'},
          {title: 'WhatsApp', value: 'whatsapp'},
        ],
        layout: 'radio',
      },
      initialValue: 'internal',
    }),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'Internal: /services or /contact — External: https://example.com. Not needed for Phone or WhatsApp.',
      hidden: ({parent}) => parent?.linkType === 'phone' || parent?.linkType === 'whatsapp',
      validation: (rule) =>
        rule.custom((href, context) => {
          const type = context.parent?.linkType
          if (type === 'phone' || type === 'whatsapp') return true
          if (!href) return 'Add a link'
          return true
        }),
    }),
    defineField({
      name: 'style',
      title: 'Button Style',
      type: 'string',
      options: {
        list: [
          {title: 'Primary', value: 'primary'},
          {title: 'Secondary', value: 'secondary'},
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in New Tab',
      type: 'boolean',
      initialValue: false,
      hidden: ({parent}) => parent?.linkType === 'internal' || parent?.linkType === 'phone',
    }),
  ],
  preview: {
    select: {title: 'label', style: 'style', linkType: 'linkType', href: 'href'},
    prepare({title, style, linkType, href}) {
      return {
        title: title || 'Button',
        subtitle: `${style || 'primary'} · ${linkType || 'internal'} · ${href || linkType || ''}`,
      }
    },
  },
})
