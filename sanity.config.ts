import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { productSchema } from './sanity/schema/product'
import { contactSchema } from './sanity/schema/contact'

export default defineConfig({
  name: 'grisend',
  title: 'GriSend — Product Panel',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'rrfifd2w',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool()],
  schema: {
    types: [productSchema, contactSchema],
  },
})