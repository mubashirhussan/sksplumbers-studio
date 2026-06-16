import {defineField, defineType} from 'sanity'

export const navLinkType = defineType({
  name: 'navLink',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      description: 'Internal path (e.g. /services/) or full URL (https://...)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in new tab',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})

export const navMenuItemType = defineType({
  name: 'navMenuItem',
  title: 'Menu Item',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      description: 'Parent link URL. Optional if this item only opens a submenu.',
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in new tab',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'children',
      title: 'Submenu Items',
      type: 'array',
      of: [{type: 'navLink'}],
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href', children: 'children'},
    prepare({title, subtitle, children}) {
      const count = children?.length || 0
      return {
        title,
        subtitle: count > 0 ? `${subtitle || 'No URL'} · ${count} submenu items` : subtitle,
      }
    },
  },
  validation: (rule) =>
    rule.custom((item) => {
      if (!item?.href && (!item?.children || item.children.length === 0)) {
        return 'Add a URL or at least one submenu item'
      }
      return true
    }),
})

export const footerColumnType = defineType({
  name: 'footerColumn',
  title: 'Footer Column',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Column Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [{type: 'navLink'}],
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
