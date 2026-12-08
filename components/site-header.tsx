'use client'

import { Phone, Sprout } from 'lucide-react'
import { shop } from '@/lib/shop-data'
import { useLanguage } from '@/components/language-provider'

export function SiteHeader() {
  const { locale, toggleLocale } = useLanguage()
  const english = locale === 'en'
  const links = [
    { href: '#vibhag', label: english ? 'Categories' : 'विभाग' },
    { href: '#utpadane', label: english ? 'Products' : 'उत्पादने' },
    { href: '#ka-amhi', label: english ? 'About us' : 'आमच्याबद्दल' },
    { href: '#samprk', label: english ? 'Contact' : 'संपर्क' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#" className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"><Sprout className="size-5" aria-hidden="true" /></span>
          <span className="font-serif text-lg font-bold leading-tight text-primary sm:text-xl">{english ? 'KVB Agriculture Service Center' : shop.name}</span>
        </a>
        <nav aria-label={english ? 'Main menu' : 'मुख्य मेनू'} className="hidden md:block">
          <ul className="flex items-center gap-6">{links.map((link) => <li key={link.href}><a href={link.href} className="font-medium text-foreground transition-colors hover:text-primary">{link.label}</a></li>)}</ul>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleLocale} aria-label={english ? 'Switch site language to Marathi' : 'Switch site language to English'} className="rounded-full border border-border px-3 py-2 text-sm font-semibold text-foreground hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {english ? 'मराठी' : 'English'}
          </button>
          <a href={shop.phoneHref} className="flex items-center gap-2 rounded-full bg-accent px-3 py-2 font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:px-4">
            <Phone className="size-4" aria-hidden="true" /><span className="hidden sm:inline">{english ? 'Call' : 'कॉल करा'}</span><span className="sr-only sm:hidden">{english ? 'Call' : 'कॉल करा'}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
