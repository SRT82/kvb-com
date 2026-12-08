'use client'

import { BadgeCheck, FlaskConical, IndianRupee, Leaf } from 'lucide-react'
import { reasons } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'

const icons = [BadgeCheck, Leaf, IndianRupee, FlaskConical]
const englishReasons = [
  { title: 'Genuine products', text: 'Products from recognized brands, supplied with a bill.' },
  { title: 'Free crop guidance', text: 'Practical support to understand products and use them responsibly.' },
  { title: 'Fair prices', text: 'Reasonable pricing and seasonal offers.' },
  { title: 'Soil-test guidance', text: 'Help planning fertilizer use based on soil-test results.' },
]

export function WhyUs() {
  const { locale } = useLanguage()
  const english = locale === 'en'
  return (
    <section id="ka-amhi" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-start">
        <div className="flex flex-col gap-3"><h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">{english ? 'Why farmers trust us' : 'शेतकरी आमच्यावर विश्वास का ठेवतात?'}</h2><p className="leading-relaxed text-muted-foreground">{english ? 'We listen to your crop concerns and help you explore suitable options.' : 'आम्ही फक्त औषध विकत नाही - तुमच्या पिकाची समस्या समजून घेऊन योग्य उपाय सुचवतो.'}</p></div>
        <ul className="grid gap-6 sm:grid-cols-2">{reasons.map((reason, index) => { const Icon = icons[index]; const copy = english ? englishReasons[index] : reason; return <li key={reason.title} className="flex gap-4"><span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Icon className="size-6" aria-hidden="true" /></span><div className="flex flex-col gap-1"><h3 className="font-serif text-xl font-bold text-foreground">{copy.title}</h3><p className="leading-relaxed text-muted-foreground">{copy.text}</p></div></li> })}</ul>
      </div>
    </section>
  )
}
