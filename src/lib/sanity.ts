import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
type SanityImageSource =
  | string
  | { asset: { _ref: string } | { _id: string } }
  | { url: string }

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

export type ProductColor = 'white' | 'red' | 'black' | 'blue' | 'yellow' | 'green' | 'other'

export interface Product {
  _id: string
  name: string
  description: string
  price: number
  color: ProductColor
  sizes: string[]
  image?: SanityImageSource
  orixa?: string
  active: boolean
}

export const productsQuery = `*[_type == "product" && active == true] | order(_createdAt desc) {
  _id,
  name,
  description,
  price,
  color,
  sizes,
  image,
  orixa,
  active
}`

export interface ContactInfo {
  whatsapp: string
  instagram: string
  email: string
}

export const contactQuery = `*[_type == "contact"][0] {
  whatsapp,
  instagram,
  email
}`