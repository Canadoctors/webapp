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

export default function RenovarTarjetaPage() {
  const [currentUrl, setCurrentUrl] = useState("")
  useEffect(() => { setCurrentUrl(window.location.href) }, [])
  const articleTitle = "Cómo renovar tu tarjeta de cannabis medicinal en Puerto Rico (2026)"
  const articleDescription = "Guía paso a paso para renovar tu tarjeta de cannabis medicinal en Puerto Rico. Requisitos, costos y proceso actualizado para 2026."

  return (
    <>
      <Head>
        <title>{articleTitle}</title>
        <meta name="description" content={articleDescription} />
        <meta name="keywords" content="renovar tarjeta cannabis medicinal, renovación licencia cannabis PR, tarjeta cannabis vencida, renovar cannabis medicinal 2026 puerto rico" />
        <meta name="author" content="CanaDoctors" />
        <meta name="robots" content="index, follow" />
        <link key="canonical" rel="canonical" href="https://www.canadoctors.com/blog/es/renovar-tarjeta-cannabis-medicinal-puerto-rico" />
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
                <Image src="/images/blog/renovar-tarjeta-cannabis-pr.png" alt="Renovar tarjeta de cannabis medicinal en Puerto Rico" fill className="object-cover" priority />
              </div>
              <div className="article mt-10">
                <div className="bg-gray-100 p-5 rounded-lg mb-8">
                  <p className="text-sm"><strong>Aviso importante:</strong> CanaDoctors es una plataforma tecnológica que conecta pacientes con médicos certificados. No proporcionamos diagnósticos ni consejos médicos. Toda decisión debe ser tomada por un médico autorizado conforme al Reglamento 9038 y la Ley 42-2017.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">¿Cuándo debo renovar mi tarjeta?</h2>
                  <p className="text-lg leading-relaxed mb-4">Tu tarjeta de cannabis medicinal en Puerto Rico tiene una <strong>vigencia de un año</strong> desde la fecha de emisión. Es fundamental renovarla antes de su vencimiento para mantener el acceso legal a tus tratamientos.</p>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm"><strong>Dato importante:</strong> Según el estudio de V2A Consulting (2026), el 60% de los pacientes no renueva su licencia al expirar. Si tu tarjeta vence, es como si estuviera cancelada — perderás el acceso legal al cannabis medicinal.</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Requisitos para la renovación</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Tarjeta de cannabis medicinal vigente o recientemente vencida</li>
                    <li>Evaluación médica actualizada con un médico autorizado</li>
                    <li>Identificación con foto vigente</li>
                    <li>Pago de los aranceles correspondientes</li>
                  </ul>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">Proceso paso a paso</h2>
                  <div className="space-y-4">
                    <div className="flex gap-4 p-4 bg-brand-secondary/10 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">1</div>
                      <div><h3 className="font-semibold mb-1">Programa tu cita de renovación</h3><p>Regístrate en CanaDoctors y solicita una evaluación de renovación con un médico certificado.</p></div>
                    </div>
                    <div className="flex gap-4 p-4 bg-brand-secondary/10 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">2</div>
                      <div><h3 className="font-semibold mb-1">Evaluación médica</h3><p>El médico revisará tu historial y confirmará que la condición sigue requiriendo cannabis medicinal.</p></div>
                    </div>
                    <div className="flex gap-4 p-4 bg-brand-secondary/10 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">3</div>
                      <div><h3 className="font-semibold mb-1">Nueva recomendación médica</h3><p>Si se aprueba, recibirás una nueva recomendación médica firmada electrónicamente.</p></div>
                    </div>
                    <div className="flex gap-4 p-4 bg-brand-secondary/10 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">4</div>
                      <div><h3 className="font-semibold mb-1">Recibe tu licencia renovada</h3><p>Recibe tu nueva licencia de cannabis medicinal por email o retírala directamente en tu dispensario.</p></div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">¿Qué pasa si mi tarjeta ya venció?</h2>
                  <p className="text-lg leading-relaxed mb-4">Si tu tarjeta ya está vencida, se considera como cancelada. Necesitarás iniciar el proceso nuevamente como si fuera una solicitud nueva. Por eso recomendamos renovar <strong>al menos 30 días antes</strong> del vencimiento.</p>
                  <p className="text-lg leading-relaxed">Para cancelaciones voluntarias, debes acudir presencialmente a la oficina central: <strong>Metro Office Park, Edificio 3, Oficina 301, Guaynabo PR 00968</strong> en horario laboral, sin cita previa, con tu voucher/licencia e identificación con foto.</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-brand-primary">¿Por qué renovar con CanaDoctors?</h2>
                  <div className="bg-brand-secondary/10 p-6 rounded-lg">
                    <ul className="space-y-2">
                      <li><strong>Proceso ágil:</strong> Te conectamos rápidamente con médicos certificados</li>
                      <li><strong>Médicos autorizados:</strong> Todos nuestros médicos cumplen con los requisitos del Reglamento 9038</li>
                      <li><strong>Acompañamiento:</strong> Te guiamos en todo el proceso de renovación</li>
                      <li><strong>Experiencia:</strong> Más de 26,000 pacientes con licencia tramitada con nosotros</li>
                    </ul>
                  </div>
                </div>

                <div className="text-center bg-brand-primary p-8 rounded-xl mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">¿Tu tarjeta está por vencer?</h3>
                  <p className="text-white/90 mb-4">No pierdas tu acceso. Renueva con CanaDoctors.</p>
                  <Button asChild className="bg-white text-brand-primary hover:bg-brand-secondary/10 rounded-full px-8">
                    <Link href="https://form.canadoctors.com/">Renovar Mi Tarjeta</Link>
                  </Button>
                </div>

                <div className="mt-6 bg-gray-100 p-5 rounded-lg">
                  <p className="text-sm"><strong>Descargo de responsabilidad:</strong> CanaDoctors conecta pacientes con médicos certificados. No ofrece diagnósticos ni consejos médicos.</p>
                </div>
                <div className="mt-8"><Button variant="outline" asChild><Link href="/blog/es">← Volver al blog</Link></Button></div>
              </div>
            </article>
          </div>
          <BlogSidebar currentSlug="renovar-tarjeta-cannabis-medicinal-puerto-rico" />
        </div>
      </div>
      <Footer />
    </>
  )
}
