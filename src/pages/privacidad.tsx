import { LegalContact, LegalLayout, type LegalSection } from "@/components/LegalLayout"

// Solo describe prácticas que el sistema hace hoy:
// no agregar promesas (auditorías, 2FA, certificaciones) sin comprobarlas.
// Mismo texto que form.canadoctors.com/privacy (components/legal-sections.tsx del form). Si cambia, actualizar los dos y lib/terms.ts del form.
const SECTIONS: LegalSection[] = [
  { id: "que-datos", title: "Qué datos pedimos", body: (
    <ul>
      <li><strong>Para identificarte:</strong> nombre, fecha de nacimiento, dirección, teléfono, email, Seguro Social, foto e identificación.</li>
      <li><strong>Sobre tu salud:</strong> tu condición, medicamentos, alergias, peso y estatura.</li>
      <li><strong>Sobre tu trámite:</strong> pagos, citas, recomendación médica y licencia. El procesador de pagos maneja los datos de tu tarjeta.</li>
      <li><strong>Sobre tu visita:</strong> datos técnicos y cookies de www.canadoctors.com.</li>
    </ul>
  ) },
  { id: "para-que", title: "Para qué los usamos", body: (
    <ul>
      <li>Para que el médico evalúe tu caso.</li>
      <li>Para someter tu solicitud al Departamento de Salud.</li>
      <li>Para cobrarte, atenderte y avisarte cuando tu trámite avanza.</li>
      <li>Para recordarte que tu licencia está por vencer.</li>
    </ul>
  ) },
  { id: "con-quien", title: "Con quién los compartimos", body: (<>
    <p>No vendemos tus datos. Los compartimos solo con:</p>
    <ul>
      <li>El médico que te evalúa.</li>
      <li>El Departamento de Salud de Puerto Rico.</li>
      <li>El dispensario por el que hiciste tu trámite o que elegiste para recoger tu licencia.</li>
      <li>Empresas que nos prestan servicios, como el procesador de pagos, el envío de emails y el almacenamiento de datos.</li>
      <li>Autoridades, cuando la ley nos obliga.</li>
    </ul>
  </>) },
  { id: "tus-derechos", title: "Tus derechos", body: (<>
    <p>Puedes pedirnos una copia de tus datos, corregirlos, limitar cómo los usamos o saber con quién los compartimos. Escríbenos desde el email de tu cuenta.</p>
    <p>Si crees que no protegimos tu información de salud, también puedes presentar una queja ante la <a href="https://www.hhs.gov/ocr/complaints/index.html">Oficina de Derechos Civiles de HHS</a>. No habrá represalias por hacerlo.</p>
  </>) },
  { id: "mensajes", title: "Emails y mensajes", body: (<>
    <p>Los recordatorios de renovación y los saludos tienen un enlace para darte de baja. Los SMS y WhatsApp automáticos son opcionales: responde STOP para cancelarlos.</p>
    <p>Aunque te des de baja, te seguirán llegando los emails necesarios para completar un trámite en curso.</p>
  </>) },
  { id: "seguridad", title: "Cómo los protegemos", body: (<>
    <p>La información viaja cifrada y el acceso depende del puesto de cada persona. Ningún sistema es infalible: si un incidente afecta tus datos, te avisaremos como exige la ley.</p>
  </>) },
  { id: "cuanto-tiempo", title: "Cuánto tiempo los guardamos", body: (
    <p>Los guardamos mientras tengas una cuenta y el tiempo que exijan las leyes de récords médicos y contables. Puedes pedirnos que eliminemos lo que no estemos obligados a conservar.</p>
  ) },
  { id: "cookies", title: "Cookies", body: (
    <p>El sitio www.canadoctors.com usa cookies para funcionar, recordar tu idioma y medir visitas con herramientas de Google. Puedes bloquearlas en tu navegador.</p>
  ) },
  { id: "menores", title: "Menores de 21 años", body: (
    <p>Su madre, padre o tutor legal debe hacer el trámite y autorizar el uso de sus datos.</p>
  ) },
  { id: "contacto", title: "Contacto", body: (<>
    <p>Si cambiamos esta política, actualizamos la fecha y te avisamos de los cambios importantes.</p>
    <LegalContact />
  </>) },
]

export default function Privacidad() {
  return (
    <LegalLayout
      path="/privacidad"
      title="Política de privacidad"
      intro="Para tramitar tu licencia necesitamos información personal y de salud. Aquí te explicamos qué hacemos con ella."
      updated="16 de diciembre de 2026"
      description="Qué datos personales y de salud recopila CanaDoctors, para qué los usa, con quién los comparte y cómo ejercer tus derechos."
      sections={SECTIONS}
      related={{ label: "Leer los términos y condiciones", href: "/terms" }}
    />
  )
}
