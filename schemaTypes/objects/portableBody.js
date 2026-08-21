import {richImageFields} from './sharedObjects'

/** Shared Portable Text body: blocks, images, and tables */
export const portableBodyOf = [
  {type: 'block'},
  {type: 'image', options: {hotspot: true}, fields: richImageFields},
  {type: 'table'},
]
