import Link from "next/link"
import { GuideLayout, GuideSection } from "@/components/guide-layout"

const FORM = "https://form.canadoctors.com/?utm_source=web&utm_medium=seo&utm_campaign=renovar"

const faqs = [
  {
    q: "¿Cuánto cuesta renovar la licencia de cannabis medicinal en Puerto Rico?",
    a: "La renovación con CanaDoctors cuesta $49 (licencia de acompañante: $60). Incluye la consulta por videollamada con un médico autorizado, la tarifa del Departamento de Salud y la gestión del trámite. Algunos dispensarios aliados ofrecen códigos de descuento.",
  },
  {
    q: "¿Cuándo debo renovar mi licencia?",
    a: "Te recomendamos iniciar la renovación antes de la fecha de vencimiento. Si tu licencia vence, no podrás comprar en un dispensario hasta tener una licencia vigente. Si ya eres paciente de CanaDoctors, te enviamos recordatorios antes del vencimiento.",
  },
  {
    q: "Mi licencia la hice con otro médico, ¿puedo renovar con CanaDoctors?",
    a: "Sí. Puedes renovar con nosotros sin importar con qué médico obtuviste tu licencia anterior.",
  },
  {
    q: "Mi licencia ya venció, ¿todavía puedo renovarla?",
    a: "Sí, podemos ayudarte. Según tu caso, el trámite ante el Departamento de Salud será una renovación o una licencia nueva; el precio con CanaDoctors es el mismo ($49).",
  },
  {
    q: "¿Cuánto tarda la renovación?",
    a: "La aprobación de la licencia la otorga el Departamento de Salud y el tiempo depende del Departamento. Nosotros gestionamos el trámite y puedes consultar su estado en línea en cualquier momento.",
  },
  {
    q: "¿La consulta es presencial?",
    a: "No. La evaluación se hace por videollamada, con audio y video, con un médico autorizado por el Departamento de Salud de Puerto Rico.",
  },
]

export default function RenovarLicencia() {
  return (
    <GuideLayout
      path="/renovar-licencia-cannabis-puerto-rico"
      title="Renovar licencia de cannabis medicinal en Puerto Rico en línea | $49 | CanaDoctors"
      description="Renueva tu licencia de cannabis medicinal en Puerto Rico en línea por $49, tarifa del Departamento de Salud incluida: consulta por videollamada con médico autorizado y gestión del trámite."
      h1="Renueva tu licencia de cannabis medicinal en Puerto Rico, en línea"
      intro="Haz la renovación desde tu celular: completas el formulario, tienes tu consulta por videollamada con un médico autorizado por el Departamento de Salud y nosotros gestionamos el trámite. $49 con la tarifa del Departamento de Salud incluida, sin importar con qué médico hiciste tu licencia anterior."
      cta={{ label: "Renovar mi licencia", href: FORM, note: "Renovación $49 · Acompañante $60" }}
      faqs={faqs}
      breadcrumb="Renovar licencia"
      disclaimer="CanaDoctors conecta pacientes con médicos autorizados y gestiona el trámite de la licencia. La recomendación médica depende de la evaluación del médico y la aprobación de la licencia corresponde al Departamento de Salud de Puerto Rico, conforme a la Ley 42-2017 y el Reglamento 9038. El cannabis medicinal es solo para pacientes con licencia vigente y no está permitido sacarlo de Puerto Rico."
    >
      <GuideSection title="Cómo renovar en 3 pasos">
        <ol className="list-decimal pl-6 space-y-3">
          <li>
            <strong>Completa el formulario</strong> con tus datos y tu información médica. Toma unos minutos desde el celular.
          </li>
          <li>
            <strong>Consulta por videollamada</strong> con un médico autorizado por el Departamento de Salud, que evalúa tu caso y, si corresponde, emite la recomendación médica.
          </li>
          <li>
            <strong>Gestionamos el trámite</strong> ante el Departamento de Salud y te avisamos por email cuando tu licencia esté aprobada.
          </li>
        </ol>
      </GuideSection>

      <GuideSection title="Qué necesitas para renovar">
        <ul className="list-disc pl-6 space-y-2">
          <li>Identificación con foto vigente.</li>
          <li>Tu número de Seguro Social (lo pide el Departamento de Salud para el trámite).</li>
          <li>Información sobre tu condición médica y tratamientos.</li>
          <li>Un celular o computadora con cámara para la videollamada.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Por qué renovar antes de que venza">
        <p>
          Con la licencia vencida no puedes comprar en un dispensario. Iniciar la renovación con anticipación te ayuda a seguir con tu tratamiento sin
          interrupciones. Si ya eres paciente de CanaDoctors, te enviamos recordatorios antes del vencimiento.
        </p>
        <p>
          ¿Ya iniciaste tu trámite? Consulta su estado en{" "}
          <Link href="https://app.canadoctors.com/estado" className="text-brand-primary underline">
            app.canadoctors.com/estado
          </Link>
          . También puedes ver nuestros{" "}
          <Link href="/precio-licencia-cannabis-medicinal-puerto-rico" className="text-brand-primary underline">
            precios
          </Link>{" "}
          y la{" "}
          <Link href="/blog/es/renovar-tarjeta-cannabis-medicinal-puerto-rico" className="text-brand-primary underline">
            guía completa de renovación
          </Link>
          .
        </p>
      </GuideSection>
    </GuideLayout>
  )
}
