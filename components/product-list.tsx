'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { categories, products, shop, type CategoryId } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

type CmsProduct = {
  slug: string
  data: {
    nameMr: string
    nameEn: string
    category: CategoryId
    useMr: string
    useEn: string
    nutrient: string
    pack: string
    image: string
    status: 'draft' | 'published'
  }
}

type Filter = 'all' | CategoryId

export function ProductList({ cmsProducts }: { cmsProducts: CmsProduct[] }) {
  const [active, setActive] = useState<Filter>('all')
  const { locale } = useLanguage()
  const english = locale === 'en'
  const fertilizerProducts = cmsProducts.filter((product) => product.data.status === 'published')
  const otherProducts = products.filter((product) => product.category !== 'khate').map((product) => ({
    nameMr: product.name,
    nameEn: product.name,
    category: product.category,
    useMr: product.use,
    useEn: product.use,
    nutrient: '',
    pack: product.pack,
    image: product.category === 'kitaknashak' ? '/images/insecticide.png' : '/images/pesticide.png',
  }))
  const catalog = [
    ...fertilizerProducts.map(({ data }) => ({
      nameMr: data.nameMr,
      nameEn: data.nameEn,
      category: data.category,
      useMr: data.useMr,
      useEn: data.useEn,
      nutrient: data.nutrient,
      pack: data.pack,
      image: data.image,
    })),
    ...otherProducts,
  ]
  const visible = active === 'all' ? catalog : catalog.filter((product) => product.category === active)
  const categoryNames: Record<CategoryId, string> = english
    ? { khate: 'Fertilizers', kitaknashak: 'Insecticides', burshinashak: 'Fungicides & herbicides' }
    : { khate: 'खते', kitaknashak: 'कीटकनाशके', burshinashak: 'बुरशीनाशके व तणनाशके' }
  const filterOptions: { id: Filter; label: string }[] = [
    { id: 'all', label: english ? 'All' : 'सर्व' },
    ...categories.map((category) => ({ id: category.id as Filter, label: categoryNames[category.id] })),
  ]

  return (
    <section id="utpadane" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-col gap-2">
          <h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">{english ? 'Products available' : 'उपलब्ध उत्पादने'}</h2>
          <p className="max-w-2xl leading-relaxed text-secondary-foreground">
            {english ? 'Call or WhatsApp us for current prices and availability.' : 'ताज्या दरांसाठी व उपलब्धतेसाठी आम्हाला कॉल किंवा व्हॉट्सॲप करा.'}
          </p>
        </div>

        <div role="group" aria-label={english ? 'Choose a product category' : 'उत्पादन विभाग निवडा'} className="mt-8 flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button key={filter.id} type="button" onClick={() => setActive(filter.id)} aria-pressed={active === filter.id}
              className={cn('rounded-full border px-5 py-2 font-semibold transition-colors', active === filter.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-card-foreground hover:border-primary')}>
              {filter.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, index) => {
            const displayName = english ? product.nameEn : product.nameMr
            const message = english ? `Hello, please share details and price for ${displayName}.` : `नमस्कार, मला "${displayName}" बद्दल माहिती व दर हवा आहे.`
            return (
              <li key={`${product.category}-${displayName}-${index}`} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[16/10] bg-muted">
                  <Image src={product.image} alt={displayName} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="w-fit rounded-full bg-muted px-3 py-0.5 text-sm font-medium text-muted-foreground">{categoryNames[product.category]}</span>
                  <h3 className="font-serif text-xl font-bold text-card-foreground">{displayName}</h3>
                  {product.nutrient && <p className="text-sm font-semibold text-primary">{product.nutrient}</p>}
                  <dl className="flex flex-col gap-1 text-sm leading-relaxed">
                    <div><dt className="inline font-semibold text-foreground">{english ? 'Use: ' : 'उपयोग: '}</dt><dd className="inline text-muted-foreground">{english ? product.useEn : product.useMr}</dd></div>
                    <div><dt className="inline font-semibold text-foreground">{english ? 'Pack: ' : 'पॅकिंग: '}</dt><dd className="inline text-muted-foreground">{product.pack}</dd></div>
                  </dl>
                  <a href={`${shop.whatsappHref}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                    <MessageCircle className="size-4" aria-hidden="true" />{english ? 'Ask for price' : 'दर विचारा'}
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {english ? 'Fertilizer needs vary by crop and soil. Follow soil-test recommendations and the product label; ask a local agricultural expert for crop-specific rates. See the ' : 'खतांची गरज पीक व जमिनीनुसार बदलते. माती परीक्षण व उत्पादनाच्या लेबलावरील सूचना पाळा; पिकानुसार प्रमाणासाठी स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या. '}
          <a className="underline underline-offset-4 hover:text-foreground" href="https://soilhealth.dac.gov.in/" target="_blank" rel="noopener noreferrer">{english ? 'Government Soil Health Card guidance' : 'शासकीय मृदा आरोग्य पत्रिका मार्गदर्शन'}</a>.
        </p>
      </div>
    </section>
  )
}
