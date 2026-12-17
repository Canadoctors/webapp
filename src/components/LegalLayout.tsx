import Head from "next/head"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"

export type LegalSection = { id: string; title: string; body: React.ReactNode }

/** Páginas legales (/terms y /privacidad): índice fijo a la izquierda y texto a ancho de lectura. */
export function LegalLayout({ path, title, intro, updated, description, sections, related }: {
  path: string
  title: string
  intro: string
  updated: string
  description: string
  sections: LegalSection[]
  related: { label: string; href: string }
}) {
  return (
    <>
      <Head>
        <title>{`${title} | CanaDoctors`}</title>
        <meta name="description" content={description} />
        <link key="canonical" rel="canonical" href={`https://www.canadoctors.com${path}`} />
      </Head>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 text-brand-neutral sm:px-6 md:py-16 lg:px-12">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-neutral/80">{intro}</p>
        <p className="mt-3 text-brand-neutral/70">Vigente desde el {updated}.</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="Contenido" className="lg:sticky lg:top-28 lg:self-start">
            <ol className="border-l border-gray-200">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-2 pl-4 text-brand-neutral/80 hover:text-brand-primary hover:underline">{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-2xl space-y-12">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-brand-neutral/85 [&_a]:text-brand-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{s.body}</div>
              </section>
            ))}
            <p className="border-t border-gray-200 pt-6 text-lg">
              <Link href={related.href} className="font-medium text-brand-primary underline underline-offset-4">{related.label}</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const LegalContact = () => (
  <p>
    ENCOM LLC (CanaDoctors)<br />
    B5 Calle Tabonuco Suite 2015, Galería San Patricio, Guaynabo, PR 00968<br />
    <a href="mailto:info@canadoctors.com">info@canadoctors.com</a> · 787-606-2892
  </p>
)
