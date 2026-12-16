"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV = [
  { label: "Proceso", href: "/#proceso" },
  { label: "Renovar", href: "/renovar-licencia-cannabis-puerto-rico" },
  { label: "Precios", href: "/precio-licencia-cannabis-medicinal-puerto-rico" },
    { label: "Dispensarios", href: "/dispensarios" },
  { label: "Blog", href: "/blog/es" },
  { label: "FAQ", href: "/#faq" },
]

const NAV_EN = [
  { label: "How it works", href: "/en#how" },
  { label: "Prices", href: "/en#prices" },
  { label: "FAQ", href: "/en#faq" },
]

/** `cta`: reemplaza "Reservar Consulta" en páginas que no son para pacientes. */
export function SiteHeader({ cta, lang = "es" }: { cta?: { label: string; onClick: () => void }; lang?: "es" | "en" } = {}) {
  const en = lang === "en"
  const nav = en ? NAV_EN : NAV
  const other = en ? { label: "Español", href: "/?lang=es" } : { label: "English", href: "/en" }
  const action = en
    ? { label: "Apply as a tourist", href: "https://form.canadoctors.com/tourist?utm_source=web&utm_medium=home_en" }
    : { label: "Reservar Consulta", href: "https://form.canadoctors.com/" }
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-brand-primary/5">
      <div className="container mx-auto flex items-center justify-between px-6 lg:px-12 h-20">
        <Link href={en ? "/en" : "/"} className="flex items-center">
          <Image src="/images/logosCD/logopositivo.svg" alt="CanaDoctors" width={140} height={56} />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-neutral/70 hover:text-brand-primary transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <a href={other.href} hrefLang={en ? "es" : "en"} className="text-sm font-medium text-brand-primary underline underline-offset-4">{other.label}</a>
        </nav>

        {cta ? (
          <Button onClick={cta.onClick} className="ml-auto mr-2 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full px-5 lg:mx-0 lg:px-8 h-11 text-sm font-medium">
            {cta.label}
          </Button>
        ) : (
        <Button
          className="hidden lg:inline-flex bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full px-8 h-11 text-sm font-medium btn-magnetic"
          asChild
        >
          <Link href={action.href}>
            {action.label}
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
        )}

        <button
          className="lg:hidden p-2 rounded-full hover:bg-brand-primary/5 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={en ? "Open menu" : "Abrir menú"}
        >
          {isMenuOpen ? <X className="h-6 w-6 text-brand-neutral" /> : <Menu className="h-6 w-6 text-brand-neutral" />}
        </button>
      </div>

    </header>

      {/* Menú móvil: fuera del header porque su backdrop-blur encierra a los hijos "fixed" */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-brand-primary text-white lg:hidden">
          <div className="flex h-20 shrink-0 items-center justify-between px-6">
            <Image src="/images/logosCD/logocanadoctorwhite.svg" alt="CanaDoctors" width={140} height={56} />
            <button onClick={() => setIsMenuOpen(false)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label={en ? "Close menu" : "Cerrar menú"}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col divide-y divide-white/20 px-6 pt-4">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="py-4 text-xl font-medium">
                {item.label}
              </Link>
            ))}
            <a href={other.href} hrefLang={en ? "es" : "en"} className="py-4 text-xl font-medium">{other.label}</a>
          </nav>
          <div className="p-6">
            <Link href={action.href} className="flex h-12 items-center justify-center rounded-full bg-white font-medium text-brand-primary">
              {action.label}
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
