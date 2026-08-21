import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {table} from '@sanity/table'
import {schemaTypes} from './schemaTypes'
import structure from './structure'

export default defineConfig({
  name: 'default',
  title: 'Handyman Maintenance',

  projectId: 'yk2toi4y',
  dataset: 'production',

  plugins: [structureTool({structure}), table()],

  schema: {
    types: schemaTypes,
  },
})
