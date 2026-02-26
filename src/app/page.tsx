import { client, productsQuery, contactQuery, Product, ContactInfo } from '@/lib/sanity'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Catalog from '@/components/Catalog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export const revalidate = 60

async function getProducts(): Promise<Product[]> {
  try {
    return await client.fetch(productsQuery)
  } catch {
    return []
  }
}

async function getContact(): Promise<ContactInfo | null> {
  try {
    return await client.fetch(contactQuery)
  } catch {
    return null
  }
}

export default async function Home() {
  const [products, contact] = await Promise.all([getProducts(), getContact()])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Catalog products={products} contact={contact} />
        <Contact contact={contact} />
      </main>
      <Footer />
    </>
  )
}