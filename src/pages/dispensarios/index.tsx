import Head from "next/head"
import { useRouter } from "next/router"
import { useEffect, useRef, useState } from "react"
import { Check, X } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/Footer"
import { IPhoneForm } from "@/components/IPhoneForm"

/**
 * Landing para dispensarios. Muestra el sistema con maquetas y datos de ejemplo (nunca pacientes reales).
 * Personalizable por link: /dispensarios?d=Nombre%20del%20dispensario
 */
const URL = "https://www.canadoctors.com/dispensarios"
const TITLE = "Licencias de cannabis medicinal para tu dispensario en Puerto Rico | CanaDoctors"
const DESC =
  "Avisos de vencimiento, renovación en una página con la marca de tu dispensario y un panel para seguir cada trámite. Conoce cómo trabaja CanaDoctors con dispensarios de Puerto Rico."

const API = process.env.NEXT_PUBLIC_API_URL || "https://canadoctors.herokuapp.com"
const APP = process.env.NEXT_PUBLIC_APP_URL || "https://app.canadoctors.com"
const wa = (text: string) => `https://wa.me/17876062892?text=${encodeURIComponent(text)}`
const cleanName = (v: string) => v.replace(/https?:\/\/\S*|www\.\S*|[<>]/gi, "").slice(0, 28)

const COLORS = [
  { name: "Verde", value: "#1A645F" },
  { name: "Azul", value: "#0C407F" },
  { name: "Violeta", value: "#5B3C8A" },
  { name: "Terracota", value: "#A8431F" },
  { name: "Negro", value: "#1A1C1B" },
]

const STAGES = [
  { key: "60", when: "60 días antes", title: "Primer aviso", text: "El paciente recibe un email con la fecha en que vence su licencia y el enlace para renovar." },
  { key: "30", when: "30 días antes", title: "Segundo aviso", text: "Si todavía no renovó, le volvemos a escribir. Quien ya renovó deja de recibir avisos." },
  { key: "7", when: "7 días antes", title: "Último aviso", text: "Le recordamos que con la licencia vencida no puede comprar en el dispensario." },
  { key: "ok", when: "Renovación", title: "Abre el enlace y renueva", text: "El enlace reconoce al paciente y lo lleva directo a elegir su licencia, en la página con tu marca." },
]

type Row = { p: string; t: string; s: string; l: string; tone: "wait" | "go" | "ok" }
const ROWS: Row[] = [
  { p: "Paciente 01", t: "Renovación", s: "Aprobada", l: "Local 1", tone: "ok" },
  { p: "Paciente 02", t: "Licencia nueva", s: "En Departamento de Salud", l: "Local 2", tone: "go" },
  { p: "Paciente 03", t: "Renovación", s: "Recomendación lista", l: "Local 1", tone: "go" },
  { p: "Paciente 04", t: "Acompañante", s: "Pendiente de cita médica", l: "Local 1", tone: "wait" },
  { p: "Paciente 05", t: "Licencia nueva", s: "Aprobada", l: "Local 2", tone: "ok" },
  { p: "Paciente 06", t: "Renovación", s: "Falta un documento", l: "Local 2", tone: "wait" },
]
const TONE = { wait: "bg-gray-100 text-gray-700", go: "bg-brand-secondary/10 text-brand-primary", ok: "bg-brand-primary text-white" }

const FAQS = [
  { q: "¿Cuánto paga el paciente?", a: "El precio base de la licencia nueva o la renovación es $49, y puede bajar hasta $40 según el volumen de tu dispensario. La de acompañante cuesta $60. Incluye la consulta médica, la tarifa del Departamento de Salud y la gestión del trámite." },
  { q: "¿El dispensario puede cubrir el costo?", a: "Sí. Creamos códigos de descuento para tu cadena, parciales o del 100%, con fecha de vencimiento y límite de usos. Desde el panel ves cuántos se usaron." },
  { q: "¿Qué ve mi equipo y qué no?", a: "Cada cadena ve solo a sus pacientes, nunca los de otra. Los permisos dependen del puesto: el perfil ejecutivo, por ejemplo, no muestra datos médicos." },
  { q: "¿Todas las solicitudes se aprueban?", a: "No podemos garantizarlo. La recomendación depende de la evaluación del médico y la licencia la aprueba el Departamento de Salud de Puerto Rico." },
  { q: "Ya trabajo con otra gestoría, ¿puedo probar?", a: "Sí. Tu página de CanaDoctors es un enlace aparte, así que puedes empezar con un solo local y comparar." },
]

const wrap = "mx-auto max-w-6xl px-5 sm:px-6 lg:px-12"
const h2 = "text-3xl md:text-4xl font-bold tracking-tight text-brand-neutral text-balance"
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"

export default function Dispensarios() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [color, setColor] = useState(COLORS[0].value)
  const [stage, setStage] = useState(0)
  const [local, setLocal] = useState("Todos")
  const [form, setForm] = useState({ name: "", dispensary: "", email: "", phone: "", locations: "1", website: "" })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = router.query.d
    if (typeof d === "string" && d) {
      setName(cleanName(d))
    }
  }, [router.query.d])

  const brand = name.trim() || "Tu Dispensario"
  const rows = ROWS.filter((r) => local === "Todos" || r.l === local)
  const st = STAGES[stage]

  const openDemo = () => {
    setForm((f) => ({ ...f, dispensary: f.dispensary || name.trim() }))
    setError("")
    dialog.current?.showModal()
  }

  /** Crea el usuario demo (rol sin acceso a datos reales) y entra directo a la demo. */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const res = await fetch(`${API}/public/demo`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      if (!res.ok) {
        setError((await res.json().catch(() => null))?.message || "No pudimos crear la demo. Intenta de nuevo o escríbenos por WhatsApp.")
        setBusy(false)
        return
      }
      window.location.href = `${APP}/demo?nuevo=1&d=${encodeURIComponent(cleanName(form.dispensary))}`
    } catch {
      setError("No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.")
      setBusy(false)
    }
  }

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={URL} key="canonical" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={URL} />
        <meta property="og:locale" content="es_PR" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </Head>
      <SiteHeader cta={{ label: "Probar demo", onClick: openDemo }} />
      <main className="bg-background text-brand-neutral">
        {/* Propuesta + demo de la página con su marca */}
        <section className={`${wrap} grid gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start`}>
          <div className="lg:sticky lg:top-32 lg:pt-10">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Con la licencia vencida, tu paciente no puede comprarte.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-neutral/75">
              Le avisamos antes de que venza y renueva en una página con tu marca.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={openDemo} className={`inline-flex h-12 items-center justify-center rounded-full bg-brand-primary px-8 font-medium text-white hover:bg-brand-primary/90 ${focus}`}>
                Probar demo
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-8">
            <label htmlFor="demo" className="block font-medium">Escribe el nombre de tu dispensario</label>
            <input
              id="demo"
              value={name}
              maxLength={28}
              onChange={(e) => setName(cleanName(e.target.value))}
              placeholder="Tu Dispensario"
              className="mt-2 h-12 w-full rounded-xl border border-brand-neutral/20 bg-white px-4 text-base focus:border-brand-primary focus:ring-brand-primary"
            />
            <div className="mt-4 flex items-center gap-1" role="group" aria-label="Color de tu marca">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={color === c.value}
                  onClick={() => setColor(c.value)}
                  className={`grid h-11 w-11 place-items-center rounded-full ${focus}`}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: c.value }}>
                    {color === c.value && <Check className="h-4 w-4 text-white" />}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6"><IPhoneForm brand={brand} color={color} /></div>
            <p className="mt-4 text-center text-sm text-brand-neutral/70">Ejemplo. La página final lleva tu logo y tus colores.</p>
          </div>
        </section>

        {/* Avisos de vencimiento */}
        <section id="avisos" className="scroll-mt-20 bg-brand-primary py-20 text-white">
          <div className={wrap}>
            <h2 className="max-w-2xl text-3xl md:text-4xl font-bold tracking-tight text-balance">Nadie en tu tienda tiene que perseguir vencimientos</h2>
            <p className="mt-4 max-w-2xl text-lg text-white/80">El sistema revisa las fechas todos los días y le escribe a cada paciente de CanaDoctors a tiempo.</p>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div role="group" aria-label="Etapas del aviso" className="divide-y divide-white/15 border-y border-white/15">
                {STAGES.map((s, i) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={stage === i}
                    onClick={() => setStage(i)}
                    className={`flex w-full items-baseline justify-between gap-4 px-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${stage === i ? "bg-white/10" : "hover:bg-white/5"}`}
                  >
                    <span className="text-lg font-semibold">{s.when}</span>
                    <span className="text-right text-white/80">{s.title}</span>
                  </button>
                ))}
              </div>
              <div aria-live="polite" className="rounded-2xl bg-white p-6 text-brand-neutral sm:p-8">
                <p className="text-sm text-brand-neutral/70">{stage < 3 ? "Email al paciente" : "Página de renovación"}</p>
                <p className="mt-2 text-2xl font-bold">
                  {stage < 3 ? `Tu licencia vence en ${st.key} días` : `Renueva con ${brand}`}
                </p>
                <p className="mt-3 leading-relaxed text-brand-neutral/75">{st.text}</p>
                <div className="mt-6 inline-flex h-11 items-center rounded-full px-6 font-medium text-white" style={{ background: color }}>Renovar mi licencia</div>
              </div>
            </div>
          </div>
        </section>

        {/* Panel */}
        <section className={`${wrap} py-20`}>
          <h2 className={`${h2} max-w-2xl`}>Cuando el paciente pregunta, tu equipo sabe qué contestar</h2>
          <p className="mt-4 max-w-2xl text-lg text-brand-neutral/75">Cada local entra con su usuario y ve el estado de los trámites de sus pacientes.</p>
          <div className="mt-10 overflow-hidden rounded-2xl border border-brand-neutral/10 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-neutral/10 px-5 py-4">
              <p className="font-semibold">Trámites de {brand}</p>
              <div className="flex gap-1" role="group" aria-label="Filtrar por local">
                {["Todos", "Local 1", "Local 2"].map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={local === l}
                    onClick={() => setLocal(l)}
                    className={`h-11 rounded-full px-4 text-sm font-medium ${focus} ${local === l ? "bg-brand-primary text-white" : "hover:bg-brand-primary/5"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <ul className="divide-y divide-brand-neutral/10 sm:min-h-[342px]">
              {rows.map((r) => (
                <li key={r.p} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[1.2fr_1.2fr_0.8fr_auto]">
                  <span className="font-medium">{r.p}</span>
                  <span className="order-3 text-sm text-brand-neutral/70 sm:order-none sm:text-base">{r.t}</span>
                  <span className="order-4 text-right text-sm text-brand-neutral/70 sm:order-none sm:text-left sm:text-base">{r.l}</span>
                  <span className={`rounded-full px-3 py-1 text-sm font-medium sm:min-w-[210px] sm:text-center ${TONE[r.tone]}`}>{r.s}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-sm text-brand-neutral/70">Pantalla simplificada con datos de ejemplo.</p>
          <p className="mt-6 max-w-2xl text-lg text-brand-neutral/75">El paciente también puede consultar su estado en línea, y recibe un email cuando su trámite avanza.</p>
        </section>

        {/* Quién hace qué */}
        <section className="bg-white py-20">
          <div className={wrap}>
            <h2 className={h2}>Tú atiendes. Nosotros hacemos el trámite.</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h3 className="text-xl font-semibold">Tu equipo</h3>
                <ul className="mt-4 space-y-3 text-lg text-brand-neutral/80">
                  <li>Comparte tu enlace con los pacientes.</li>
                  <li>Mira el estado en el panel.</li>
                  <li>Recibe al paciente con su licencia vigente.</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-brand-primary/5 p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-brand-primary">CanaDoctors</h3>
                <ul className="mt-4 grid gap-x-8 gap-y-3 text-lg text-brand-neutral/80 sm:grid-cols-2">
                  {["Consulta por videollamada con un médico autorizado", "Revisión de documentos", "Trámite ante el Departamento de Salud", "Cobro en línea al paciente", "Atención al paciente por WhatsApp", "Avisos de vencimiento"].map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="mt-14 grid gap-x-12 gap-y-8 border-t border-brand-neutral/10 pt-10 md:grid-cols-3">
              {[
                ["Turistas", "Certificación para visitantes por 30, 60 o 90 días, con pago por enlace."],
                ["Cupones de tu cadena", "Descuentos parciales o del 100%, con límite de usos y reporte."],
                ["Vista para dueños", "Trámites por mes y por local, pacientes nuevos y uso de cupones."],
              ].map(([t, d]) => (
                <div key={t}>
                  <dt className="text-xl font-semibold">{t}</dt>
                  <dd className="mt-2 text-brand-neutral/75">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Preguntas */}
        <section className={`${wrap} py-20`}>
          <h2 className={h2}>Lo que suelen preguntar los dispensarios</h2>
          <div className="mt-8 divide-y divide-brand-neutral/10 border-y border-brand-neutral/10">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className={`flex cursor-pointer list-none justify-between gap-4 text-lg font-medium ${focus}`}>
                  {f.q}
                  <span aria-hidden className="text-brand-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-brand-neutral/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className={`${wrap} scroll-mt-20 pb-20`}>
          <div className="flex flex-col gap-8 rounded-3xl border border-brand-secondary/25 bg-brand-secondary/10 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className={h2}>Pruébalo con el nombre de tu dispensario</h2>
              <p className="mt-4 text-lg text-brand-neutral/80">Entras al momento a un panel con datos inventados. Sin tarjeta ni instalación.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button type="button" onClick={openDemo} className={`inline-flex h-12 items-center justify-center rounded-full bg-brand-primary px-8 font-medium text-white hover:bg-brand-primary/90 ${focus}`}>
                Probar demo
              </button>
              <a href={wa("Hola, tengo un dispensario y quiero información sobre CanaDoctors.")} target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center justify-center rounded-full border border-brand-primary/40 px-8 font-medium text-brand-primary hover:bg-white/50 ${focus}`}>
                Hablar por WhatsApp
              </a>
            </div>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-brand-neutral/70">
            CanaDoctors conecta pacientes con médicos autorizados y gestiona el trámite de la licencia. La recomendación médica depende de la evaluación del médico y la aprobación de la
            licencia corresponde al Departamento de Salud de Puerto Rico, conforme a la Ley 42-2017 y el Reglamento 9038.
          </p>
        </section>
      </main>
      <Footer />

      <dialog
        ref={dialog}
        aria-labelledby="demo-title"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 text-brand-neutral backdrop:bg-black/50"
      >
        <form onSubmit={submit} className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="demo-title" className="text-2xl font-bold tracking-tight">Probar demo</h2>
            <button type="button" aria-label="Cerrar" onClick={() => dialog.current?.close()} className={`-mr-2 -mt-2 grid h-11 w-11 place-items-center rounded-full hover:bg-brand-neutral/5 ${focus}`}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {([
              ["name", "Tu nombre", "text", "name", 60],
              ["dispensary", "Dispensario", "text", "organization", 80],
              ["email", "Email", "email", "email", 120],
              ["phone", "WhatsApp", "tel", "tel", 30],
              ["locations", "Cantidad de locales", "number", "off", 3],
            ] as const).map(([k, l, t, ac, m]) => (
              <div key={k}>
                <label htmlFor={`f-${k}`} className="block font-medium">{l}</label>
                <input
                  id={`f-${k}`}
                  type={t}
                  autoComplete={ac}
                  min={t === "number" ? 1 : undefined}
                  max={t === "number" ? 999 : undefined}
                  maxLength={m}
                  required
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="mt-1 h-12 w-full rounded-xl border border-brand-neutral/25 bg-white px-4 text-base focus:border-brand-primary focus:ring-brand-primary"
                />
              </div>
            ))}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="absolute -left-[9999px]" />
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-800">{error}</p>}
          <button type="submit" disabled={busy} className={`mt-6 h-12 w-full rounded-full bg-brand-primary font-medium text-white hover:bg-brand-primary/90 disabled:opacity-60 ${focus}`}>
            {busy ? "Creando tu demo…" : "Entrar a la demo"}
          </button>
          <p className="mt-4 text-sm leading-relaxed text-brand-neutral/70">
            Creamos tu usuario de prueba y te enviamos un email para elegir la contraseña. También podemos escribirte para saber qué te pareció. Aplican los{" "}
            <a href="/terms" target="_blank" className="underline">términos</a> y la <a href="/privacidad" target="_blank" className="underline">política de privacidad</a>.
          </p>
        </form>
      </dialog>
    </>
  )
}
