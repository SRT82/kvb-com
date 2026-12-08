'use client'

import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { shop } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'

export function Hero() {
  const { locale } = useLanguage()
  const english = locale === 'en'
  return (
    <section className="relative overflow-hidden">
      <Image src="/images/hero-farm.png" alt={english ? 'A farmer inspecting crops in a green field' : 'हिरव्यागार शेतात पिकांची पाहणी करणारा शेतकरी'} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-foreground/60" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-24 md:py-36">
        <p className="w-fit rounded-full bg-accent px-4 py-1 text-sm font-semibold text-accent-foreground">{english ? 'A trusted partner for farmers' : shop.tagline}</p>
        <h1 className="max-w-2xl text-balance font-serif text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">{english ? 'Healthy crops. Better harvests.' : 'निरोगी पीक, भरघोस उत्पादन'}</h1>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/90">{english ? 'Quality fertilizers, insecticides, fungicides and herbicides in one place. Get product guidance and practical crop advice.' : 'दर्जेदार खते, कीटकनाशके, बुरशीनाशके आणि तणनाशके एकाच ठिकाणी. योग्य औषध, योग्य प्रमाण आणि मोफत पीक सल्ला.'}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#utpadane" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90">{english ? 'Browse products' : 'उत्पादने पहा'}</a>
          <a href={shop.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"><MessageCircle className="size-5" aria-hidden="true" />{english ? 'Ask on WhatsApp' : 'व्हॉट्सॲपवर विचारा'}</a>
        </div>
      </div>
    </section>
  )
}
