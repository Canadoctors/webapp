import { NextRequest, NextResponse } from "next/server"

/**
 * Portada según el país (cabecera de Vercel): desde EE. UU. va a /en (turistas); Puerto Rico y el resto, en español.
 * - Los buscadores no se redirigen: Google rastrea desde EE. UU. y dejaría de indexar la portada en español.
 * - Si la persona elige idioma (?lang=es en el enlace del header), se respeta un año.
 */
const BOT = /bot|crawl|spider|slurp|bing|facebookexternalhit|whatsapp|preview|lighthouse|headless/i

export function middleware(req: NextRequest) {
  if (req.nextUrl.searchParams.get("lang") === "es") {
    const url = req.nextUrl.clone()
    url.searchParams.delete("lang")
    const res = NextResponse.redirect(url)
    res.cookies.set("lang", "es", { maxAge: 60 * 60 * 24 * 365, path: "/", sameSite: "lax" })
    return res
  }
  const country = req.headers.get("x-vercel-ip-country")
  const region = req.headers.get("x-vercel-ip-country-region")
  const fromUS = country === "US" && region !== "PR"
  if (!fromUS || req.cookies.get("lang")?.value === "es" || BOT.test(req.headers.get("user-agent") ?? "")) return NextResponse.next()

  const url = req.nextUrl.clone() // conserva utm_* y demás parámetros
  url.pathname = "/en"
  const res = NextResponse.redirect(url, 307)
  res.headers.set("Cache-Control", "private, no-store")
  return res
}

export const config = { matcher: ["/"] }
