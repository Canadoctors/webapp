import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
import { ArrowRight, Check } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"

// JSON-LD Structured Data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "CanaDoctors",
  "description": "Licencias de cannabis medicinal en Puerto Rico en línea. Conectamos pacientes con médicos autorizados por el Departamento de Salud de Puerto Rico y gestionamos el trámite de la licencia nueva o la renovación.",
  "url": "https://www.canadoctors.com",
  "logo": "https://www.canadoctors.com/images/logosCD/logopositivo.svg",
  "image": "https://www.canadoctors.com/thumb.jpg",
  "telephone": "+1-787-606-2892",
  "email": "info@canadoctors.com",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "PR",
    "addressRegion": "Puerto Rico"
  },
  "areaServed": [
    { "@type": "State", "name": "Puerto Rico" },
    { "@type": "State", "name": "Florida" },
    { "@type": "State", "name": "Illinois" },
    { "@type": "State", "name": "Arkansas" }
  ],
  "sameAs": [
    "https://www.instagram.com/canadoctors/",
    "https://www.youtube.com/@canadoctors"
  ],
  "medicalSpecialty": "Cannabis Medicinal",
  "priceRange": "$$"
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "CanaDoctors",
  "url": "https://www.canadoctors.com",
  "description": "Licencias de cannabis medicinal en Puerto Rico en línea",
  "inLanguage": "es",
  "publisher": {
    "@type": "Organization",
    "name": "CanaDoctors",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.canadoctors.com/images/logosCD/logopositivo.svg"
    }
  }
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Quién califica para el cannabis medicinal en Puerto Rico?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pacientes con alguna de las condiciones que reconoce el Departamento de Salud de Puerto Rico, como Alzheimer, anorexia, artritis, cáncer, desórdenes de ansiedad, esclerosis múltiple, epilepsia, fibromialgia, hepatitis C, VIH, migraña o Parkinson, entre otras. El médico autorizado evalúa tu caso y decide si la recomendación es apropiada."
      }
    },
    {
      "@type": "Question",
      "name": "¿La consulta con el médico es en línea?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. La evaluación se hace por videollamada, con audio y video, con un médico autorizado por el Departamento de Salud de Puerto Rico. No hacemos evaluaciones solo por teléfono."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta la licencia de cannabis medicinal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La licencia nueva o la renovación cuesta $49 y la licencia de acompañante $60. Incluye la consulta médica, la tarifa del Departamento de Salud y la gestión del trámite. Algunos dispensarios aliados ofrecen códigos de descuento."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto tiempo toma el proceso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Después de tu consulta, gestionamos el trámite ante el Departamento de Salud, que es quien aprueba la licencia. El tiempo de aprobación depende del Departamento. Puedes consultar el estado de tu trámite en línea en cualquier momento y te avisamos por email cuando hay novedades."
      }
    },
    {
      "@type": "Question",
      "name": "¿Puedo renovar mi licencia con CanaDoctors?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. Puedes renovar en línea aunque tu licencia anterior la hayas hecho con otro médico. Te recomendamos iniciar la renovación antes de la fecha de vencimiento para no quedarte sin licencia vigente."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto tiempo es válida la licencia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La licencia de paciente se emite por el término que establece el Departamento de Salud, generalmente un año. Te enviamos recordatorios antes del vencimiento."
      }
    },
    {
      "@type": "Question",
      "name": "Soy turista, ¿puedo obtener una licencia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. Los visitantes con licencia de cannabis medicinal vigente de su estado pueden solicitar una licencia temporera de Puerto Rico de 30, 60 o 90 días."
      }
    }
  ]
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://www.canadoctors.com"
    }
  ]
}

const FORM = "https://form.canadoctors.com/"
const STATUS = "https://app.canadoctors.com/estado"
const WA = "https://wa.me/17876062892"

const OPTIONS = [
  { title: "Licencia nueva", text: "Es tu primera vez en el programa de cannabis medicinal.", price: "$49", cta: "Empezar", href: FORM },
  { title: "Renovación", text: "Ya tienes licencia, aunque la hayas hecho con otro médico.", price: "$49", cta: "Renovar", href: "/renovar-licencia-cannabis-puerto-rico" },
  { title: "Acompañante", text: "Para quien compra o recoge por un paciente autorizado.", price: "$60", cta: "Empezar", href: FORM },
  { title: "Turista", text: "Con licencia vigente de tu estado, por 30, 60 o 90 días.", price: "", cta: "Ver en inglés", href: "/en" },
]

const STEPS = [
  { title: "Completa el formulario", text: "Tus datos, una foto y tu identificación. Lo haces desde el celular." },
  { title: "Habla con el médico", text: "Por videollamada, con un médico autorizado por el Departamento de Salud." },
  { title: "Nosotros hacemos el trámite", text: "Si el médico te recomienda, sometemos tu solicitud al Departamento de Salud." },
  { title: "Recibe tu licencia", text: "Cuando el Departamento la aprueba, te llega por email o la recoges en tu dispensario." },
]

const CONDITIONS = ["Ansiedad", "Artritis", "Cáncer", "Epilepsia", "Esclerosis múltiple", "Fibromialgia", "Hepatitis C", "Migraña", "Parkinson", "Alzheimer", "Anorexia", "VIH"]

const staticArticles = [
  {
    id: 9,
    title: "El Cannabis Medicinal en Puerto Rico: Un Programa en Encrucijada",
    description:
      "Análisis del estudio V2A Consulting 2026: solo 84 médicos activos, 108K pacientes y el futuro del programa.",
    slug: "cannabis-medicinal-puerto-rico-programa-encrucijada-2026",
    cover: {
      url: "/images/blog/cannabis-medicinal-pr-encrucijada-2026.png",
      alternativeText: "Estado del programa de cannabis medicinal en Puerto Rico 2026",
    },
    publishedAt: "2026-04-08",
  },
  {
    id: 4,
    title: "Condiciones que califican para cannabis medicinal en Puerto Rico",
    description:
      "Lista completa de las 25 condiciones debilitantes según la Ley 42-2017 y el Reglamento 9038.",
    slug: "condiciones-que-califican-cannabis-medicinal-puerto-rico",
    cover: {
      url: "/images/blog/condiciones-cannabis-medicinal-pr.png",
      alternativeText: "Condiciones que califican para cannabis medicinal en Puerto Rico",
    },
    publishedAt: "2026-04-08",
  },
  {
    id: 11,
    title: "Cannabis medicinal y la tercera edad: Beneficios y seguridad",
    description:
      "Evidencia científica sobre el uso de cannabis medicinal en adultos mayores. Consideraciones especiales.",
    slug: "cannabis-medicinal-tercera-edad-adultos-mayores",
    cover: {
      url: "/images/blog/cannabis-medicinal-tercera-edad.png",
      alternativeText: "Cannabis medicinal para adultos mayores",
    },
    publishedAt: "2026-04-08",
  },
]

const wrap = "mx-auto max-w-6xl px-5 sm:px-6 lg:px-12"
const h2 = "text-3xl md:text-4xl font-bold tracking-tight text-balance"
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
const primary = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-primary px-8 font-medium text-white hover:bg-brand-primary/90 ${focus}`
const outline = `inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-primary/30 px-8 font-medium text-brand-primary hover:bg-brand-primary/5 ${focus}`

export default function PuertoRicoLandingPage() {
  return (
    <>
      <Head>
        <title>Licencia de Cannabis Medicinal en Puerto Rico en Línea | CanaDoctors</title>
        <meta
          name="description"
          content="Saca o renueva tu licencia de cannabis medicinal en Puerto Rico en línea: consulta por videollamada con médicos autorizados por el Departamento de Salud y gestión del trámite. Desde $49."
        />
        <meta
          name="keywords"
          content="cannabis medicinal puerto rico, tarjeta cannabis medicinal, médicos certificados cannabis, licencia cannabis PR, CanaDoctors, marijuana medicinal puerto rico"
        />
        <link rel="canonical" href="https://www.canadoctors.com/" key="canonical" />
        <link rel="alternate" hrefLang="es-PR" href="https://www.canadoctors.com/" />
        <link rel="alternate" hrefLang="en-US" href="https://www.canadoctors.com/en" />
        <link rel="alternate" hrefLang="x-default" href="https://www.canadoctors.com/" />
        <meta property="og:title" content="Cannabis Medicinal en Puerto Rico | CanaDoctors" />
        <meta property="og:description" content="Saca o renueva tu licencia de cannabis medicinal en Puerto Rico en línea, con médicos autorizados por el Departamento de Salud. Desde $49." />
        <meta property="og:url" content="https://www.canadoctors.com/" />
        <meta property="og:locale" content="es_PR" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      </Head>
      <SiteHeader />
      <main className="bg-background text-brand-neutral">
        <section className="border-b border-gray-200 bg-white">
          <div className={`${wrap} grid gap-8 pt-10 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end`}>
            <div className="lg:self-center lg:pb-16">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
                Licencia de cannabis medicinal en Puerto Rico, <span className="text-brand-primary">en línea</span>
              </h1>
              <p className="mt-6 max-w-md text-xl leading-relaxed text-brand-neutral/75">
                Consulta médica por videollamada y trámite incluido por $49.
              </p>
              <a href={FORM} className={`${primary} mt-8 w-full sm:w-auto`}>Sacar o renovar mi licencia</a>
            </div>
            <div className="overflow-hidden">
            <Image
              src="/images/md/hero-doctors.png"
              alt="Médicos con bata blanca y estetoscopio"
              width={900}
              height={600}
              sizes="(min-width: 1024px) 640px, 130vw"
              className="relative left-1/2 w-[128%] max-w-none -translate-x-1/2"
              priority
            />
            </div>
          </div>
        </section>

        <section id="servicios" className={`${wrap} scroll-mt-20 py-20`}>
          <h2 className={h2}>¿Qué necesitas?</h2>
          <ul className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {OPTIONS.map((o) => (
              <li key={o.title}>
                <Link href={o.href} className={`grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 p-5 hover:bg-brand-secondary/5 sm:grid-cols-[180px_1fr_70px_190px] sm:p-6 ${focus}`}>
                  <span className="text-lg font-semibold">{o.title}</span>
                  <span className="order-3 col-span-2 text-brand-neutral/75 sm:order-none sm:col-span-1">{o.text}</span>
                  <span className="text-right text-xl font-bold tabular-nums text-brand-primary">{o.price}</span>
                  <span className="order-4 col-span-2 mt-2 inline-flex items-center gap-2 font-medium text-brand-primary sm:order-none sm:col-span-1 sm:mt-0 sm:justify-end">{o.cta} <ArrowRight className="h-4 w-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="proceso" className="scroll-mt-20 bg-brand-primary py-20 text-white">
          <div className={wrap}>
            <h2 className={h2}>De la consulta a la licencia</h2>
            <p className="mt-4 text-lg text-white/85">Más de 24,000 pacientes ya hicieron su trámite con nosotros.</p>
            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t-2 border-white/40 pt-5">
                  <span className="font-semibold text-white/80 tabular-nums">{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/85">{s.text}</p>
                </li>
              ))}
            </ol>
            <a href={FORM} className="mt-12 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 font-medium text-brand-primary hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Empezar ahora <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section id="condiciones" className={`${wrap} grid scroll-mt-20 gap-10 py-20 lg:grid-cols-2`}>
          <div>
            <h2 className={h2}>Condiciones que pueden calificar</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-brand-neutral/75">El médico evalúa tu caso y decide si la recomendación es apropiada para ti.</p>
            <Link href="/blog/es/condiciones-que-califican-cannabis-medicinal-puerto-rico" className={`mt-6 inline-flex items-center gap-2 font-medium text-brand-primary underline underline-offset-4 ${focus}`}>Ver la lista completa</Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 text-lg">
            {CONDITIONS.map((c) => (
              <li key={c} className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-secondary" aria-hidden="true" />{c}</li>
            ))}
          </ul>
        </section>

        <section className="border-y border-gray-200 bg-white py-20">
          <div className={`${wrap} grid gap-12 md:grid-cols-2`}>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">¿Ya empezaste tu trámite?</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-brand-neutral/75">Mira en qué paso está con tu número de transacción. También te avisamos por email cuando avanza.</p>
              <a href={STATUS} className={`${outline} mt-6`}>Consultar estado</a>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">¿Tienes un dispensario?</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-brand-neutral/75">Tus pacientes renuevan en una página con tu marca y tu equipo sigue cada trámite desde un panel.</p>
              <Link href="/dispensarios" className={`${outline} mt-6`}>Ver cómo funciona</Link>
            </div>
          </div>
        </section>

        <section id="faq" className={`${wrap} scroll-mt-20 py-20`}>
          <h2 className={h2}>Preguntas frecuentes</h2>
          <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {faqSchema.mainEntity.map((f) => (
              <details key={f.name} className="group">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden ${focus}`}>
                  {f.name}
                  <span aria-hidden="true" className="text-2xl leading-none text-brand-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pb-6 leading-relaxed text-brand-neutral/80">{f.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="blog" className={`${wrap} scroll-mt-20 pb-20`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Para leer antes de empezar</h2>
            <Link href="/blog/es" className={`font-medium text-brand-primary underline underline-offset-4 ${focus}`}>Ver el blog</Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {staticArticles.map((a) => (
              <Link key={a.id} href={`/blog/es/${a.slug}`} className={`group block ${focus}`}>
                <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
                  <Image src={a.cover.url} alt={a.cover.alternativeText} fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug group-hover:text-brand-primary">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-brand-neutral/75">{a.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="contacto" className={`${wrap} scroll-mt-20 pb-20`}>
          <div className="flex flex-col gap-8 rounded-3xl border border-brand-secondary/25 bg-brand-secondary/10 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className={h2}>¿Tienes dudas antes de empezar?</h2>
              <p className="mt-4 text-lg text-brand-neutral/80">
                Escríbenos al <span className="whitespace-nowrap">787-606-2892</span> o a <a href="mailto:info@canadoctors.com" className="underline underline-offset-4">info@canadoctors.com</a>.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={FORM} className={primary}>Sacar mi licencia</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className={outline}>Hablar por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
