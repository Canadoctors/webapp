"use client"

import "../styles/globals.css"
import { useEffect } from "react"
import type { AppProps } from "next/app"
import Head from "next/head"
import { useRouter, Router } from "next/router"

declare global {
  interface Window {
    dataLayer: Record<string, any>[]
  }
}

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()

  function pageView(url: string, title: string) {
    if (window && window.dataLayer) {
      window.dataLayer.push({
        event: "VirtualPageview",
        virtualPageURL: url,
        virtualPageTitle: title,
      })
    }
  }

  useEffect(() => {
    pageView(router.pathname, document.title)

    const handleRouteChange = (url: string) => {
      pageView(url, document.title)
    }

    Router.events.on("routeChangeComplete", handleRouteChange)
    return () => {
      Router.events.off("routeChangeComplete", handleRouteChange)
    }
  }, [router.pathname])

  const canonicalUrl = `https://www.canadoctors.com${router.asPath === "/" ? "/" : router.asPath.split(/[?#]/)[0]}`

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>CanaDoctors | Licencia de Cannabis Medicinal en Puerto Rico</title>
        <meta
          name="description"
          content="Licencias de cannabis medicinal en Puerto Rico en línea. Conectamos pacientes con médicos autorizados por el Departamento de Salud y gestionamos el trámite."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} key="canonical" />

        {/* Open Graph */}
        <meta property="og:site_name" content="CanaDoctors" />
        <meta property="og:title" content="CanaDoctors | Licencia de Cannabis Medicinal en Puerto Rico" />
        <meta
          property="og:description"
          content="Conecta con médicos certificados en cannabis medicinal para obtener tu licencia y tratamientos en Puerto Rico."
        />
        <meta property="og:image" content="https://www.canadoctors.com/thumb.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:locale" content="es_PR" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CanaDoctors | Cannabis Medicinal en Puerto Rico" />
        <meta
          name="twitter:description"
          content="Saca o renueva tu licencia de cannabis medicinal en Puerto Rico en línea, con médicos autorizados por el Departamento de Salud."
        />
        <meta name="twitter:image" content="https://www.canadoctors.com/thumb.jpg" />

        {/* Additional SEO */}
        <meta name="author" content="CanaDoctors" />
        <meta name="theme-color" content="#1A645F" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
