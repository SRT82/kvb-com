'use client'

import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { shop } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'

export function Contact() {
  const { locale } = useLanguage()
  const english = locale === 'en'
  return (
    <section id="samprk" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-4"><h2 className="text-balance font-serif text-3xl font-bold md:text-4xl">{english ? 'Visit our store today' : 'आजच दुकानाला भेट द्या'}</h2><p className="max-w-md leading-relaxed text-primary-foreground/85">{english ? 'Noticed pests or disease? Send a crop photo on WhatsApp and ask us for general guidance.' : 'पिकावर कीड किंवा रोग दिसला? पानाचा फोटो व्हॉट्सॲपवर पाठवा, आम्ही योग्य उपाय सांगू.'}</p>
          <div className="mt-2 flex flex-wrap gap-3"><a href={shop.phoneHref} className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"><Phone className="size-5" aria-hidden="true" />{shop.phone}</a><a href={shop.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10"><MessageCircle className="size-5" aria-hidden="true" />{english ? 'WhatsApp' : 'व्हॉट्सॲप'}</a></div>
        </div>
        <ul className="flex flex-col gap-6"><li className="flex gap-4"><MapPin className="size-6 shrink-0 text-accent" aria-hidden="true" /><div><h3 className="font-serif text-lg font-bold">{english ? 'Address' : 'पत्ता'}</h3><p className="leading-relaxed text-primary-foreground/85">{shop.address}</p></div></li><li className="flex gap-4"><Clock className="size-6 shrink-0 text-accent" aria-hidden="true" /><div><h3 className="font-serif text-lg font-bold">{english ? 'Hours' : 'वेळ'}</h3><p className="leading-relaxed text-primary-foreground/85">{shop.hours}</p></div></li></ul>
      </div>
      <footer className="border-t border-primary-foreground/20"><div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-primary-foreground/75 md:flex-row md:justify-between"><p>{english ? `© ${new Date().getFullYear()} ${shop.name}. All rights reserved.` : `© ${new Date().getFullYear()} ${shop.name}. सर्व हक्क राखीव.`}</p><p>{english ? 'Read the product label carefully before use.' : 'कृषी औषधे वापरण्यापूर्वी लेबलवरील सूचना काळजीपूर्वक वाचा.'}</p></div></footer>
    </section>
  )
}
