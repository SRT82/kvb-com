'use client'

import Image from 'next/image'
import { categories } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'

const englishCopy = [
  { title: 'Fertilizers', description: 'Chemical, organic and water-soluble fertilizers to support soil fertility and crop nutrition.', alt: 'Granular fertilizer held in a farmer’s hand' },
  { title: 'Insecticides', description: 'Crop protection products for common pests. Always follow the label and local guidance.', alt: 'Farmer applying a crop treatment' },
  { title: 'Fungicides & herbicides', description: 'Products for managing fungal diseases and weeds, selected for the crop and situation.', alt: 'Agricultural products arranged in a shop' },
]

export function Categories() {
  const { locale } = useLanguage()
  const english = locale === 'en'
  return (
    <section id="vibhag" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
      <div className="flex flex-col gap-2">
        <h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">{english ? 'Shop by category' : 'आमचे विभाग'}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{english ? 'Everything your crops need, from sowing through harvest.' : 'पेरणीपासून काढणीपर्यंत - तुमच्या पिकाला लागणारे सर्व काही.'}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {categories.map((category, index) => {
          const copy = english ? englishCopy[index] : category
          return <article key={category.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[4/3]"><Image src={category.image} alt={english ? englishCopy[index].alt : category.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" /></div>
            <div className="flex flex-1 flex-col gap-2 p-6"><h3 className="font-serif text-2xl font-bold text-card-foreground">{english ? copy.title : category.title}</h3><p className="leading-relaxed text-muted-foreground">{english ? copy.description : category.description}</p></div>
          </article>
        })}
      </div>
    </section>
  )
}
