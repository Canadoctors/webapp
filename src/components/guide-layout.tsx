import Head from "next/head"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"

export const SITE = "https://www.canadoctors.com"

export type GuideFaq = { q: string; a: string }

/** Páginas guía (renovar, precios, turistas): SEO + estructura común. Textos en cumplimiento con Ley 42-2017 / Reglamento 9038. */
export function GuideLayout({
  path,
  lang = "es",
  title,
  description,
  h1,
  intro,
  cta,
  faqs,
  breadcrumb,
  disclaimer,
  children,
}: {
  path: string
  lang?: "es" | "en"
  title: string
  description: string
  h1: string
  intro: string
  cta: { label: string; href: string; note?: string }
  faqs: GuideFaq[]
  breadcrumb: string
  disclaimer: string
  children: React.ReactNode
}) {
  const url = `${SITE}${path}`
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Inicio", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: breadcrumb, item: url },
    ],
  }
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "CanaDoctors",
    url: `${SITE}/`,
    telephone: "+1-787-606-2892",
    email: "info@canadoctors.com",
    areaServed: { "@type": "State", name: "Puerto Rico" },
    medicalSpecialty: "Cannabis Medicinal",
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} key="canonical" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={lang === "en" ? "en_US" : "es_PR"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      </Head>
      <SiteHeader lang={lang} />
      <main lang={lang} className="bg-background">
        <section className="container mx-auto px-5 sm:px-6 lg:px-12 max-w-4xl pt-10 pb-8 md:pt-16">
          <nav aria-label="breadcrumb" className="text-sm text-brand-neutral/50 mb-6">
            <Link href="/" className="hover:text-brand-primary">
              {lang === "en" ? "Home" : "Inicio"}
            </Link>{" "}
            / <span className="text-brand-neutral/70">{breadcrumb}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-neutral leading-tight">{h1}</h1>
          <p className="mt-5 text-lg text-brand-neutral/70 leading-relaxed">{intro}</p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <Link
              href={cta.href}
              className="inline-flex items-center justify-center rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white px-8 h-12 font-medium"
            >
              {cta.label}
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Link>
            {cta.note && <span className="text-sm text-brand-neutral/50">{cta.note}</span>}
          </div>
        </section>

        <section className="container mx-auto px-5 sm:px-6 lg:px-12 max-w-4xl pb-10 guide-content space-y-10 text-brand-neutral/80 leading-relaxed text-lg">
          {children}
        </section>

        <section className="container mx-auto px-5 sm:px-6 lg:px-12 max-w-4xl pb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral mb-6">
            {lang === "en" ? "Frequently asked questions" : "Preguntas frecuentes"}
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white rounded-2xl border border-brand-primary/10 px-6 py-5">
                <summary className="cursor-pointer font-medium text-brand-neutral list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-brand-primary group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-brand-neutral/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-5 sm:px-6 lg:px-12 max-w-4xl pb-16">
          <div className="rounded-2xl bg-brand-primary text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-xl md:text-2xl font-semibold">
              {lang === "en" ? "Ready to start?" : "¿Listo para empezar?"}
            </p>
            <Link
              href={cta.href}
              className="inline-flex items-center justify-center rounded-full bg-white text-brand-primary hover:bg-white/90 px-8 h-12 font-medium"
            >
              {cta.label}
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <p className="mt-6 text-sm text-brand-neutral/50 leading-relaxed">{disclaimer}</p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  )
}

export function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-brand-neutral mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  )
}
