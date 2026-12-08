import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Categories } from '@/components/categories'
import { ProductList } from '@/components/product-list'
import { WhyUs } from '@/components/why-us'
import { Contact } from '@/components/contact'
import { cms } from '@/lib/cms'

export default async function Home() {
  const products = await cms.getEntries('products')

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Categories />
        <ProductList cmsProducts={products} />
        <WhyUs />
        <Contact />
      </main>
    </>
  )
}
