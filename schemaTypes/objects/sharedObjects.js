import {defineField, defineType} from 'sanity'
import {iconField} from './iconField'

export const richImageFields = [
  defineField({
    name: 'alt',
    title: 'Alt text',
    type: 'string',
    description: 'Describe the image for Google and accessibility',
  }),
]

export const faqItemType = defineType({
  name: 'faqItem',
  title: 'FAQ',
  type: 'object',
  fields: [
    defineField({name: 'question', title: 'Question', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'answer', title: 'Answer', type: 'text', rows: 3, validation: (r) => r.required()}),
  ],
  preview: {select: {title: 'question'}},
})

export const trustItemType = defineType({
  name: 'trustItem',
  title: 'Trust item',
  type: 'object',
  fields: [
    iconField(),
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'text', title: 'Short text', type: 'string'}),
  ],
  preview: {select: {title: 'title', subtitle: 'text'}},
})

export const howItWorksStepType = defineType({
  name: 'howItWorksStep',
  title: 'How it works step',
  type: 'object',
  fields: [
    defineField({name: 'step', title: 'Step number', type: 'string', description: 'Example: 01'}),
    iconField(),
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'title', subtitle: 'step'}},
})

export const statItemType = defineType({
  name: 'statItem',
  title: 'Stat',
  type: 'object',
  fields: [
    defineField({name: 'value', title: 'Number / value', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'label', title: 'Label', type: 'string', validation: (r) => r.required()}),
  ],
  preview: {select: {title: 'value', subtitle: 'label'}},
})

export const galleryImageType = defineType({
  name: 'galleryImage',
  title: 'Gallery image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: richImageFields,
      validation: (r) => r.required(),
    }),
    defineField({name: 'alt', title: 'Alt text', type: 'string'}),
    defineField({
      name: 'category',
      title: 'Filter ID',
      type: 'string',
      description: 'Must match a gallery filter ID, e.g. plumbing',
    }),
  ],
  preview: {
    select: {title: 'alt', subtitle: 'category', media: 'image'},
    prepare({title, subtitle, media}) {
      return {title: title || 'Gallery image', subtitle, media}
    },
  },
})

export const galleryFilterType = defineType({
  name: 'galleryFilter',
  title: 'Gallery filter',
  type: 'object',
  fields: [
    defineField({name: 'id', title: 'ID', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'label', title: 'Label', type: 'string', validation: (r) => r.required()}),
  ],
  preview: {select: {title: 'label', subtitle: 'id'}},
})
