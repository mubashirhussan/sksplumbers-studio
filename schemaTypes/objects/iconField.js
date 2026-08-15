import {defineField} from 'sanity'

export const ICON_LIST = [
  {title: 'Plumbing', value: 'plumbing'},
  {title: 'Electrical', value: 'bolt'},
  {title: 'AC / Snowflake', value: 'snowflake'},
  {title: 'Paint', value: 'paint'},
  {title: 'Carpentry', value: 'saw'},
  {title: 'Tiles', value: 'tiles'},
  {title: 'Users', value: 'users'},
  {title: 'Thumbs Up', value: 'thumbs'},
  {title: 'Emergency', value: 'emergency'},
  {title: 'Home', value: 'home'},
  {title: 'Building', value: 'building'},
  {title: 'Pump', value: 'pump'},
  {title: 'Drain', value: 'drain'},
  {title: 'Heater', value: 'heater'},
  {title: 'Badge', value: 'badge'},
  {title: 'Quality', value: 'quality'},
  {title: 'Clock', value: 'clock'},
  {title: 'Price', value: 'price'},
  {title: 'Calendar', value: 'calendar'},
  {title: 'Quote', value: 'quote'},
  {title: 'Van', value: 'van'},
  {title: 'Check', value: 'check'},
  {title: 'Phone', value: 'phone'},
  {title: 'Pin', value: 'pin'},
  {title: 'Mail', value: 'mail'},
  {title: 'WhatsApp', value: 'whatsapp'},
]

export function iconField(name = 'icon', title = 'Icon') {
  return defineField({
    name,
    title,
    type: 'string',
    options: {list: ICON_LIST, layout: 'dropdown'},
  })
}
