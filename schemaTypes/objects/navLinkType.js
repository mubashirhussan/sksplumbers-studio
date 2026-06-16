import {defineField, defineType} from 'sanity'

export const navLinkType = defineType({
  name: 'navLink',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Link Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'Example: /services or /pages/contact',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'openInNewTab', type: 'boolean', hidden: true, initialValue: false}),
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
      title: 'Menu Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'Example: /services — leave empty if this menu only has dropdown links',
    }),
    defineField({name: 'openInNewTab', type: 'boolean', hidden: true, initialValue: false}),
    defineField({
      name: 'children',
      title: 'Dropdown Links',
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
        subtitle: count > 0 ? `${count} dropdown links` : subtitle,
      }
    },
  },
  validation: (rule) =>
    rule.custom((item) => {
      if (!item?.href && (!item?.children || item.children.length === 0)) {
        return 'Add a link or at least one dropdown link'
      }
      return true
    }),
})

export const footerColumnType = defineType({
  name: 'footerColumn',
  title: 'Link Column',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Column Heading',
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
