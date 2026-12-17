import Link from "next/link"
import { LegalContact, LegalLayout, type LegalSection } from "@/components/LegalLayout"

// Mismo texto que form.canadoctors.com/terms (components/legal-sections.tsx del form). Si cambia, actualizar los dos y lib/terms.ts del form.
const SECTIONS: LegalSection[] = [
  { id: "quienes-somos", title: "Quiénes somos", body: (<>
    <p>CanaDoctors es una plataforma de ENCOM LLC. Te conectamos con médicos autorizados por el Departamento de Salud de Puerto Rico y gestionamos el trámite de tu licencia de cannabis medicinal.</p>
    <p>No somos un proveedor de servicios médicos ni una agencia de gobierno, y no vendemos cannabis. Al usar la plataforma aceptas estos términos. Si no estás de acuerdo, no la uses.</p>
  </>) },
  { id: "quien-puede-usarla", title: "Quién puede usarla", body: (<>
    <p>Puedes registrarte si tienes 21 años o más y una identificación válida. Un paciente menor de 21 años necesita que su madre, padre o tutor legal haga el trámite y lo represente.</p>
    <p>Los visitantes deben tener una licencia de cannabis medicinal vigente de su estado.</p>
  </>) },
  { id: "consulta", title: "La consulta médica", body: (<>
    <p>La evaluación se hace por videollamada. El médico es un profesional independiente: decide con su propio criterio si la recomendación es apropiada para ti y responde por esa decisión.</p>
    <p>El pago no garantiza una recomendación.</p>
    <p><strong>No uses la plataforma para una emergencia. Llama al 911.</strong></p>
  </>) },
  { id: "licencia", title: "Tu licencia", body: (<>
    <p>El Departamento de Salud de Puerto Rico es quien aprueba o deniega la licencia, según la Ley 42-2017 y el Reglamento 9038. No podemos garantizar el resultado ni el tiempo que toma.</p>
    <p>El cannabis sigue siendo ilegal bajo la ley federal de Estados Unidos. No puedes sacarlo de Puerto Rico, tampoco en avión.</p>
  </>) },
  { id: "pagos", title: "Pagos y reembolsos", body: (<>
    <p>Pagas antes de la consulta. El precio que ves al pagar incluye la consulta médica, la tarifa del Departamento de Salud y la gestión del trámite.</p>
    <ul>
      <li>Puedes pedir un reembolso dentro de las 24 horas de haber pagado, si todavía no tuviste la consulta.</li>
      <li>Después de la consulta no hay reembolsos, aunque el médico no emita la recomendación.</li>
      <li>Si tu caso es distinto, escríbenos y lo revisamos.</li>
    </ul>
  </>) },
  { id: "responsabilidades", title: "Lo que te pedimos", body: (
    <ul>
      <li>Da información verdadera y completa, también sobre tu salud, y avísanos si cambia.</li>
      <li>Usa tu propia identificación y no compartas tu contraseña.</li>
      <li>Usa la plataforma solo para tu trámite o el de la persona que representas.</li>
    </ul>
  ) },
  { id: "dispensarios", title: "Dispensarios y profesionales", body: (<>
    <p>Si haces el trámite por el enlace de un dispensario, ese dispensario puede ver tus datos de contacto y el estado de tu trámite. Lo explicamos en la <Link href="/privacidad">política de privacidad</Link>.</p>
    <p>Los médicos y dispensarios que usan la plataforma deben mantener vigentes sus autorizaciones y proteger la información de los pacientes. Cada dispensario responde por sus productos y su atención.</p>
  </>) },
  { id: "responsabilidad", title: "Límites de responsabilidad", body: (<>
    <p>Hacemos lo posible para que la plataforma funcione siempre, pero puede haber interrupciones. Hasta donde lo permita la ley, nuestra responsabilidad se limita a lo que pagaste por el servicio.</p>
    <p>Nada en estos términos limita los derechos que la ley te da como paciente o consumidor.</p>
  </>) },
  { id: "cambios", title: "Cambios y ley aplicable", body: (<>
    <p>Si cambiamos estos términos, actualizamos la fecha de esta página y, si el cambio es importante, te avisamos por email. Rigen las leyes de Puerto Rico.</p>
  </>) },
  { id: "contacto", title: "Contacto", body: <LegalContact /> },
]

export default function Terms() {
  return (
    <LegalLayout
      path="/terms"
      title="Términos y condiciones"
      intro="Las reglas para usar CanaDoctors, en palabras claras."
      updated="16 de diciembre de 2026"
      description="Términos y condiciones de CanaDoctors: consulta médica, trámite de la licencia de cannabis medicinal, pagos, reembolsos y responsabilidades."
      sections={SECTIONS}
      related={{ label: "Leer la política de privacidad", href: "/privacidad" }}
    />
  )
}
