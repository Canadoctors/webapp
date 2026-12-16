"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import Head from "next/head"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"


const blogArticles = [
  {
    id: 9,
    title: "El Cannabis Medicinal en Puerto Rico: Un Programa en Encrucijada (2026)",
    description:
      "Análisis del estado del programa basado en el estudio de V2A Consulting para la JRCM. Datos de pacientes, médicos, precios y proyecciones.",
    slug: "cannabis-medicinal-puerto-rico-programa-encrucijada-2026",
    cover: {
      url: "/images/blog/cannabis-medicinal-pr-encrucijada-2026.png",
      alternativeText: "Estado del programa de cannabis medicinal PR 2026",
    },
    publishedAt: "2026-04-08",
    category: "Industria",
  },
  {
    id: 11,
    title: "Cannabis medicinal y la tercera edad: Beneficios, seguridad y consideraciones",
    description:
      "Guía sobre el uso de cannabis medicinal en adultos mayores. Evidencia científica, condiciones comunes y consideraciones especiales.",
    slug: "cannabis-medicinal-tercera-edad-adultos-mayores",
    cover: {
      url: "/images/blog/cannabis-medicinal-tercera-edad.png",
      alternativeText: "Cannabis medicinal para adultos mayores",
    },
    publishedAt: "2026-04-08",
    category: "Educación",
  },
  {
    id: 10,
    title: "Guía de los mejores dispensarios de cannabis medicinal en Puerto Rico",
    description:
      "Conoce los dispensarios más destacados en Puerto Rico. Calidad, variedad de productos y atención al paciente.",
    slug: "mejores-dispensarios-cannabis-medicinal-puerto-rico",
    cover: {
      url: "/images/blog/mejores-dispensarios-cannabis-pr.png",
      alternativeText: "Mejores dispensarios cannabis medicinal Puerto Rico",
    },
    publishedAt: "2026-04-08",
    category: "Guías",
  },
  {
    id: 4,
    title: "Condiciones que califican para cannabis medicinal en Puerto Rico: Lista completa",
    description:
      "Conoce todas las condiciones médicas que califican para obtener tu tarjeta de cannabis medicinal en Puerto Rico según la Ley 42-2017.",
    slug: "condiciones-que-califican-cannabis-medicinal-puerto-rico",
    cover: {
      url: "/images/blog/condiciones-cannabis-medicinal-pr.png",
      alternativeText: "Condiciones que califican para cannabis medicinal en Puerto Rico",
    },
    publishedAt: "2026-04-08",
    category: "Guías",
  },
  {
    id: 5,
    title: "Beneficios del cannabis medicinal para el dolor crónico: Lo que dice la ciencia",
    description:
      "Descubre la evidencia científica detrás del uso del cannabis medicinal para tratar el dolor crónico de forma segura y efectiva.",
    slug: "beneficios-cannabis-medicinal-dolor-cronico",
    cover: {
      url: "/images/blog/beneficios-cannabis-dolor-cronico.png",
      alternativeText: "Beneficios del cannabis medicinal para el dolor crónico",
    },
    publishedAt: "2026-04-08",
    category: "Educación",
  },
  {
    id: 6,
    title: "Cannabis medicinal para ansiedad y depresión en Puerto Rico: Guía completa",
    description:
      "Guía sobre cómo el cannabis medicinal puede ayudar a tratar la ansiedad y depresión bajo supervisión médica en Puerto Rico.",
    slug: "cannabis-medicinal-ansiedad-depresion-puerto-rico",
    cover: {
      url: "/images/blog/cannabis-ansiedad-depresion-pr.png",
      alternativeText: "Cannabis medicinal para ansiedad y depresión",
    },
    publishedAt: "2026-04-08",
    category: "Educación",
  },
  {
    id: 7,
    title: "Cómo renovar tu tarjeta de cannabis medicinal en Puerto Rico (2026)",
    description:
      "Paso a paso para renovar tu tarjeta de cannabis medicinal en Puerto Rico. Requisitos, costos y proceso actualizado.",
    slug: "renovar-tarjeta-cannabis-medicinal-puerto-rico",
    cover: {
      url: "/images/blog/renovar-tarjeta-cannabis-pr.png",
      alternativeText: "Renovar tarjeta cannabis medicinal Puerto Rico",
    },
    publishedAt: "2026-04-08",
    category: "Guías",
  },
  {
    id: 8,
    title: "Cannabis medicinal vs. recreativo: Diferencias clave que debes conocer",
    description:
      "Entiende las diferencias fundamentales entre el cannabis medicinal y recreativo, y el marco legal en Puerto Rico.",
    slug: "cannabis-medicinal-vs-recreativo-diferencias",
    cover: {
      url: "/images/blog/cannabis-medicinal-vs-recreativo.png",
      alternativeText: "Cannabis medicinal vs recreativo diferencias",
    },
    publishedAt: "2026-04-08",
    category: "Educación",
  },
  {
    id: 1,
    title: "Cómo obtener tu licencia de cannabis medicinal en Puerto Rico: Guía paso a paso (2025)",
    description:
      "Guía completa actualizada para obtener tu licencia de cannabis medicinal en Puerto Rico de forma rápida y segura con CanaDoctors.",
    slug: "como-obtener-licencia-cannabis-medicinal-puerto-rico-2025",
    cover: {
      url: "/images/blog/como-obtener-tu-licencia-canabis-medicinal-puerto-rico.png",
      alternativeText: "Guía para obtener licencia de cannabis medicinal en Puerto Rico",
    },
    publishedAt: "2025-01-07",
    category: "Guías",
  },
  {
    id: 2,
    title: "Diferencias entre genéticas Sativa, Índica e Híbrida: ¿Cuál es mejor para tu tratamiento?",
    description:
      "Descubre las diferencias entre las genéticas de cannabis medicinal y cuál es la más adecuada para tu condición de salud.",
    slug: "diferencias-geneticas-sativa-indica-hibrida-cannabis-medicinal",
    cover: {
      url: "/images/blog/diferencias-geneticas-sativa-indica-hibrida-cannabis-medicinal.png",
      alternativeText: "Diferencias entre genéticas de cannabis medicinal",
    },
    publishedAt: "2025-01-07",
    category: "Educación",
  },
  {
    id: 3,
    title: "Cómo los dispensarios en Puerto Rico pueden mejorar la atención al paciente con tecnología",
    description:
      "Descubre cómo la tecnología y el seguimiento en tiempo real están revolucionando la atención en dispensarios de cannabis medicinal.",
    slug: "como-dispensarios-puerto-rico-mejorar-atencion-paciente-tecnologia",
    cover: {
      url: "/images/blog/como-dispensarios-puerto-rico-mejorar-atencion-paciente-tecnologia.png",
      alternativeText: "Tecnología en dispensarios de cannabis medicinal",
    },
    publishedAt: "2025-01-07",
    category: "Tecnología",
  },
]

export default function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos")
  const categories = ["Todos", ...new Set(blogArticles.map((a) => a.category))]
  const filteredArticles = selectedCategory === "Todos" ? blogArticles : blogArticles.filter((a) => a.category === selectedCategory)

  return (
    <>
      <Head>
        <title>Blog de cannabis medicinal en Puerto Rico | CanaDoctors</title>
        <meta name="description" content="Guías sobre la licencia de cannabis medicinal, la ley y el programa en Puerto Rico." />
        <link key="canonical" rel="canonical" href="https://www.canadoctors.com/blog/es" />
      </Head>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 text-brand-neutral sm:px-6 md:py-16 lg:px-12">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">Blog de cannabis medicinal</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-neutral/80">Guías sobre la licencia, la ley y el programa en Puerto Rico.</p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Categorías">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={selectedCategory === c}
              onClick={() => setSelectedCategory(c)}
              className={`h-11 rounded-full border px-5 font-medium ${selectedCategory === c ? "border-brand-primary bg-brand-primary text-white" : "border-gray-200 bg-white hover:border-brand-primary hover:text-brand-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((a) => (
            <Link key={a.id} href={`/blog/es/${a.slug}`} className="group block">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
                <Image src={a.cover.url || "/placeholder.svg"} alt={a.cover.alternativeText} fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </span>
              <h2 className="mt-4 text-lg font-semibold leading-snug group-hover:text-brand-primary">{a.title}</h2>
              <p className="mt-2 leading-relaxed text-brand-neutral/75">{a.description}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
