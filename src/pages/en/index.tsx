import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"

/** Portada en inglés para visitantes de EE. UU. (ver src/middleware.ts). Lleva al formulario de turistas. */
const URL = "https://www.canadoctors.com/en"
const TITLE = "Puerto Rico Medical Cannabis License for Visitors, Online | CanaDoctors"
const DESC =
  "Visiting Puerto Rico with a medical cannabis card from your state? Apply online for a 30, 60 or 90-day license. Video consultation with an authorized physician, from $49."
const FORM = "https://form.canadoctors.com/tourist?utm_source=web&utm_medium=home_en"

const PLANS = [
  { days: "30 days", price: "$49" },
  { days: "60 days", price: "$89" },
  { days: "90 days", price: "$129" },
]

const STEPS = [
  { title: "Fill out the form", text: "Your information, a photo ID and your current state medical cannabis card." },
  { title: "Talk to a physician", text: "By video call, with a physician authorized by the Puerto Rico Department of Health." },
  { title: "Get your documents", text: "If approved, they arrive by email. Take them with your ID to a licensed dispensary." },
]

const FAQS = [
  { q: "Do I need a medical card from my state?", a: "Yes. You need a valid, unexpired medical cannabis card or recommendation from your home state." },
  { q: "Is the consultation in person?", a: "No. It is a video call, with audio and video, with a physician authorized by the Puerto Rico Department of Health." },
  { q: "When should I apply?", a: "Before your trip if you can. The recommendation is issued after your video consultation, and timing can vary." },
  { q: "Can I take cannabis back home?", a: "No. Cannabis is illegal under U.S. federal law, so you cannot take it off the island, including on flights." },
  { q: "I live in Puerto Rico. Is this for me?", a: "No. Residents apply for the patient license, which costs $49 and has its own form. Use the Español link at the top." },
]

const wrap = "mx-auto max-w-6xl px-5 sm:px-6 lg:px-12"
const h2 = "text-3xl md:text-4xl font-bold tracking-tight text-balance"
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
const primary = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-primary px-8 font-medium text-white hover:bg-brand-primary/90 ${focus}`

export default function EnglishHome() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={URL} key="canonical" />
        <link rel="alternate" hrefLang="es-PR" href="https://www.canadoctors.com/" />
        <link rel="alternate" hrefLang="en-US" href={URL} />
        <link rel="alternate" hrefLang="x-default" href="https://www.canadoctors.com/" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={URL} />
        <meta property="og:locale" content="en_US" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              inLanguage: "en",
              mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </Head>
      <div lang="en">
        <p className="bg-brand-primary px-5 py-2.5 text-center text-white">
          <span lang="es">¿Vives en Puerto Rico?</span>{" "}
          {/* Navegación completa a propósito: el middleware guarda el idioma elegido */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/?lang=es" lang="es" className="font-semibold underline underline-offset-4">Ver en español</a>
        </p>
        <SiteHeader lang="en" />
        <main className="bg-background text-brand-neutral">
          <section className="border-b border-gray-200 bg-white">
            <div className={`${wrap} grid gap-8 pt-10 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end`}>
              <div className="lg:self-center lg:pb-16">
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl">
                  Visiting Puerto Rico? Get your medical cannabis license <span className="text-brand-primary">online</span>
                </h1>
                <p className="mt-6 max-w-md text-xl leading-relaxed text-brand-neutral/75">For visitors with a medical card from their state. From $49.</p>
                <a href={FORM} className={`${primary} mt-8 w-full sm:w-auto`}>Apply as a tourist</a>
              </div>
              <div className="overflow-hidden">
                <Image src="/images/md/hero-doctors.png" alt="Physicians in white coats with stethoscopes" width={900} height={600} sizes="(min-width: 1024px) 640px, 130vw" className="relative left-1/2 w-[128%] max-w-none -translate-x-1/2" priority />
              </div>
            </div>
          </section>

          <section id="prices" className={`${wrap} scroll-mt-20 py-20`}>
            <h2 className={h2}>How long are you staying?</h2>
            <ul className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              {PLANS.map((p) => (
                <li key={p.days}>
                  <a href={FORM} className={`grid grid-cols-[1fr_auto_auto] items-center gap-6 p-5 hover:bg-brand-secondary/5 sm:p-6 ${focus}`}>
                    <span className="text-lg font-semibold">{p.days}</span>
                    <span className="text-xl font-bold tabular-nums text-brand-primary">{p.price}</span>
                    <span className="inline-flex items-center gap-2 font-medium text-brand-primary">Apply <ArrowRight className="h-4 w-4" /></span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-brand-neutral/75">The price includes the online process and the video consultation.</p>
          </section>

          <section id="how" className="scroll-mt-20 bg-brand-primary py-20 text-white">
            <div className={wrap}>
              <h2 className={h2}>How it works</h2>
              <ol className="mt-10 grid gap-8 md:grid-cols-3">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="border-t-2 border-white/40 pt-5">
                    <span className="font-semibold tabular-nums text-white/80">{i + 1}</span>
                    <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/85">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="faq" className={`${wrap} scroll-mt-20 py-20`}>
            <h2 className={h2}>Before you apply</h2>
            <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden ${focus}`}>
                    {f.q}
                    <span aria-hidden="true" className="text-2xl leading-none text-brand-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-6 leading-relaxed text-brand-neutral/80">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8">
              <Link href="/en/puerto-rico-medical-cannabis-card-tourists" className={`font-medium text-brand-primary underline underline-offset-4 ${focus}`}>Read the full guide for tourists</Link>
            </p>
            <p className="mt-8 text-sm leading-relaxed text-brand-neutral/70">
              CanaDoctors connects patients with authorized physicians and handles the application. Medical recommendations depend on the physician&apos;s evaluation, under Puerto Rico Law 42-2017 and Regulation 9038. Medical cannabis is for licensed patients only.
            </p>
          </section>
        </main>
        <Footer lang="en" />
      </div>
    </>
  )
}
