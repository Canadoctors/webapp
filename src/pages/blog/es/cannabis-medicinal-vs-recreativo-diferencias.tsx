"use client"
import { useState, useEffect } from "react"
import Head from "next/head"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"
import { BlogSidebar } from "@/components/blog-sidebar"
import { ShareButtons } from "@/components/share-buttons"

export default function MedicinalVsRecreativoPage() {
  const [currentUrl, setCurrentUrl] = useState("")
  useEffect(() => { setCurrentUrl(window.location.href) }, [])
  const articleTitle = "Cannabis medicinal vs. recreativo: Diferencias clave que debes conocer"
  const articleDescription = "Entiende las diferencias fundamentales entre el cannabis medicinal y recreativo, el marco legal en Puerto Rico bajo la Ley 42-2017 y por qué importa."

  return (
    <>
      <Head>
        <title>{articleTitle}</title>
        <meta name="description" content={articleDescription} />
        <meta name="keywords" content="cannabis medicinal vs recreativo, diferencia cannabis medicinal, uso medicinal cannabis, cannabis legal puerto rico, Ley 42-2017" />
        <meta name="author" content="CanaDoctors" />
        <meta name="robots" content="index, follow" />
        <link key="canonical" rel="canonical" href="https://www.canadoctors.com/blog/es/cannabis-medicinal-vs-recreativo-diferencias" />
        <meta property="og:title" content={articleTitle} />
        <meta property="og:description" content={articleDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="es_PR" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="article:published_time" content="2026-04-08T00:00:00Z" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: articleTitle, description: articleDescription, author: { "@type": "Organization", name: "CanaDoctors" }, publisher: { "@type": "Organization", name: "CanaDoctors", logo: { "@type": "ImageObject", url: "https://www.canadoctors.com/images/logosCD/logopositivo.svg" } }, datePublished: "2026-04-08", inLanguage: "es" }) }} />
      </Head>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 py-10 text-brand-neutral sm:px-6 md:py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="space-y-6">
            <article>
              <header className="space-y-5">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">{articleTitle}</h1>
                <p className="text-brand-neutral/70">Publicado el 08/04/2026</p>
                <ShareButtons url={currentUrl} title={articleTitle} />
              </header>
              <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100">
                <Image src="/images/blog/cannabis-medicinal-vs-recreativo.png" alt="Cannabis medicinal vs recreativo - diferencias clave" fill className="object-cover" priority />
              </div>
              <div className="article mt-10">
                <div className="bg-gray-100 p-5 rounded-lg mb-8">
                  <p className="text-sm"><strong>Aviso importante:</strong> CanaDoctors es una plataforma tecnológica que conecta pacientes con médicos certificados. No proporcionamos diagnósticos ni consejos médicos. Toda decisión de tratamiento debe ser tomada por un médico autorizado conforme al Reglamento 9038 y la Ley 42-2017.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Introducción</h2>
                  <p className="text-lg leading-relaxed mb-4">Existe una confusión común entre el cannabis medicinal y el recreativo. Aunque provienen de la misma planta, las diferencias en propósito, regulación, calidad y acceso son significativas. En Puerto Rico, <strong>solo el cannabis medicinal es legal</strong>, regulado bajo la Ley Núm. 42-2017 y el Reglamento 9038.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">¿Qué es el cannabis medicinal?</h2>
                  <p className="text-lg leading-relaxed mb-4">Según el Reglamento 9038 de la JRCM, el cannabis medicinal se define como: <em>&ldquo;todo compuesto, producto, derivado, mezcla o preparación de todas las partes de la planta Cannabis Sativa y Cannabis Indica y cualquier híbrido de éstas, de sus semillas, de su flor o de su resina incluyendo el cannabidiol.&rdquo;</em></p>
                  <p className="text-lg leading-relaxed">Se utiliza como <strong>alternativa terapéutica paliativa</strong> para condiciones debilitantes, bajo prescripción de un médico autorizado y con seguimiento clínico. Los productos son analizados en laboratorio, con concentraciones estandarizadas de cannabinoides (THC, CBD, etc.).</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">¿Qué es el cannabis recreativo?</h2>
                  <p className="text-lg leading-relaxed mb-4">El cannabis recreativo se refiere al uso de la planta con fines de entretenimiento o placer personal, sin prescripción médica ni supervisión clínica. <strong>En Puerto Rico, el uso recreativo del cannabis es ilegal.</strong> Solo el uso medicinal está autorizado bajo el marco de la Ley 42-2017.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Principales diferencias</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200 text-sm">
                      <thead>
                        <tr className="bg-brand-secondary/10">
                          <th className="border border-gray-200 p-3 text-left font-semibold">Aspecto</th>
                          <th className="border border-gray-200 p-3 text-left font-semibold text-brand-primary">Cannabis Medicinal</th>
                          <th className="border border-gray-200 p-3 text-left font-semibold text-gray-500">Cannabis Recreativo</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="border border-gray-200 p-3 font-medium">Propósito</td><td className="border border-gray-200 p-3">Tratamiento terapéutico de condiciones debilitantes</td><td className="border border-gray-200 p-3">Entretenimiento personal</td></tr>
                        <tr className="bg-gray-50"><td className="border border-gray-200 p-3 font-medium">Legalidad en PR</td><td className="border border-gray-200 p-3 text-brand-primary font-semibold">Legal (Ley 42-2017)</td><td className="border border-gray-200 p-3 text-red-600 font-semibold">Ilegal</td></tr>
                        <tr><td className="border border-gray-200 p-3 font-medium">Supervisión médica</td><td className="border border-gray-200 p-3">Requiere médico autorizado por JRCM</td><td className="border border-gray-200 p-3">Sin supervisión</td></tr>
                        <tr className="bg-gray-50"><td className="border border-gray-200 p-3 font-medium">Control de calidad</td><td className="border border-gray-200 p-3">Análisis de laboratorio, trazabilidad (BioTrack)</td><td className="border border-gray-200 p-3">Sin regulación</td></tr>
                        <tr><td className="border border-gray-200 p-3 font-medium">Dosificación</td><td className="border border-gray-200 p-3">Concentraciones estandarizadas y controladas</td><td className="border border-gray-200 p-3">Variable e incierta</td></tr>
                        <tr className="bg-gray-50"><td className="border border-gray-200 p-3 font-medium">Acceso</td><td className="border border-gray-200 p-3">Dispensarios autorizados con tarjeta de paciente</td><td className="border border-gray-200 p-3">Mercado ilícito</td></tr>
                        <tr><td className="border border-gray-200 p-3 font-medium">Protección legal</td><td className="border border-gray-200 p-3">Protegido por la ley</td><td className="border border-gray-200 p-3">Riesgo de consecuencias legales</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Marco legal en Puerto Rico</h2>
                  <p className="text-lg leading-relaxed mb-4">El programa de cannabis medicinal de Puerto Rico opera bajo:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Ley Núm. 42 de 9 de julio de 2017</strong>, según enmendada — establece el marco legal del programa</li>
                    <li><strong>Reglamento Núm. 9038</strong> — reglamento vigente que define requisitos para médicos, pacientes y operadores</li>
                    <li><strong>Junta Reglamentadora de Cannabis Medicinal (JRCM)</strong> — entidad adscrita al Departamento de Salud que administra y fiscaliza el programa</li>
                  </ul>
                  <p className="text-lg leading-relaxed mt-4">La JRCM tiene su oficina central en el <strong>Edificio 3, Oficina 301, Metro Office Park, Guaynabo PR 00968</strong>.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Calidad y seguridad del cannabis medicinal</h2>
                  <p className="text-lg leading-relaxed mb-4">Una de las ventajas más importantes del cannabis medicinal sobre el recreativo es el <strong>control de calidad riguroso</strong>:</p>
                  <div className="bg-brand-secondary/10 p-6 rounded-lg">
                    <ul className="space-y-2">
                      <li><strong>Trazabilidad completa:</strong> El sistema BioTrack registra cada producto desde el cultivo hasta el punto de venta</li>
                      <li><strong>Análisis de laboratorio:</strong> Pruebas de potencia, pesticidas, metales pesados, moho y microbiología</li>
                      <li><strong>Etiquetado preciso:</strong> Concentraciones exactas de THC, CBD y otros cannabinoides</li>
                      <li><strong>Dispensarios regulados:</strong> Personal capacitado para orientar sobre productos</li>
                    </ul>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Beneficios de tener tu tarjeta de cannabis medicinal</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Protección legal completa</strong> — Acceso y posesión dentro del marco de la ley</li>
                    <li><strong>Productos de calidad certificada</strong> — Analizados en laboratorio, seguros</li>
                    <li><strong>Guía médica profesional</strong> — Dosificación y productos recomendados por médicos</li>
                    <li><strong>Variedad de productos</strong> — Flores, aceites, cápsulas, tópicos, comestibles</li>
                    <li><strong>Acceso a dispensarios regulados</strong> — Red de dispensarios a nivel isla</li>
                  </ul>
                </div>

                <div className="text-center bg-brand-primary p-8 rounded-xl mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">Accede legalmente al cannabis medicinal</h3>
                  <p className="text-white/90 mb-4">Obtén tu tarjeta con médicos certificados en CanaDoctors.</p>
                  <Button asChild className="bg-white text-brand-primary hover:bg-brand-secondary/10 rounded-full px-8">
                    <Link href="https://form.canadoctors.com/">Solicitar Evaluación</Link>
                  </Button>
                </div>

                <div className="p-5 bg-gray-50 rounded-lg text-sm text-gray-600">
                  <h3 className="font-semibold mb-2">Referencias legales</h3>
                  <ul className="space-y-1">
                    <li>Ley Núm. 42-2017 del Estado Libre Asociado de Puerto Rico</li>
                    <li>Reglamento Núm. 9038, Departamento de Salud de Puerto Rico</li>
                    <li>V2A Consulting (2026). Estudio de Mercado Cannabis Medicinal PR — JRCM.</li>
                  </ul>
                </div>

                <div className="mt-6 bg-gray-100 p-5 rounded-lg">
                  <p className="text-sm"><strong>Descargo de responsabilidad:</strong> CanaDoctors conecta pacientes con médicos certificados. No ofrece diagnósticos ni consejos médicos.</p>
                </div>
                <div className="mt-8"><Button variant="outline" asChild><Link href="/blog/es">← Volver al blog</Link></Button></div>
              </div>
            </article>
          </div>
          <BlogSidebar currentSlug="cannabis-medicinal-vs-recreativo-diferencias" />
        </div>
      </div>
      <Footer />
    </>
  )
}
