import Link from "next/link"
import { GuideLayout, GuideSection } from "@/components/guide-layout"

const FORM = "https://form.canadoctors.com/?utm_source=web&utm_medium=seo&utm_campaign=precios"

const PRICES: { name: string; price: string; note: string }[] = [
  { name: "Licencia nueva de paciente", price: "$49", note: "Adultos y emancipados" },
  { name: "Renovación de licencia", price: "$49", note: "Aunque tu licencia anterior sea de otro médico" },
  { name: "Licencia de acompañante", price: "$60", note: "Nueva o renovación" },
  { name: "Licencia temporera para turistas", price: "$49 · $89 · $129", note: "30, 60 o 90 días" },
]

const faqs = [
  {
    q: "¿Cuánto cuesta la licencia de cannabis medicinal en Puerto Rico con CanaDoctors?",
    a: "La licencia nueva o la renovación cuesta $49 y la licencia de acompañante $60. La licencia temporera para turistas cuesta $49 (30 días), $89 (60 días) o $129 (90 días).",
  },
  {
    q: "¿Qué incluye el precio?",
    a: "Para pacientes residentes incluye la consulta por videollamada con un médico autorizado, la tarifa del Departamento de Salud por la licencia y la gestión del trámite. No hay cargos adicionales del Departamento.",
  },
  {
    q: "¿Cómo se paga?",
    a: "En línea con tarjeta de crédito o débito al completar el formulario. En algunos dispensarios aliados también puedes pagar en efectivo en la tienda.",
  },
  {
    q: "¿Hay descuentos?",
    a: "Algunos dispensarios aliados ofrecen códigos de descuento para sus clientes. Puedes ingresar el código en el formulario antes de pagar.",
  },
  {
    q: "¿Me devuelven el dinero si no me aprueban?",
    a: "Las condiciones de reembolso están en nuestros Términos y Condiciones. Si tienes una duda sobre tu caso, escríbenos a info@canadoctors.com o por WhatsApp al +1 (787) 606-2892.",
  },
]

export default function Precios() {
  return (
    <GuideLayout
      path="/precio-licencia-cannabis-medicinal-puerto-rico"
      title="Precio de la licencia de cannabis medicinal en Puerto Rico (2026) | CanaDoctors"
      description="Cuánto cuesta la licencia de cannabis medicinal en Puerto Rico con CanaDoctors: nueva o renovación $49, acompañante $60, turistas desde $49. Incluye la tarifa del Departamento de Salud, la consulta por videollamada y la gestión del trámite."
      h1="¿Cuánto cuesta la licencia de cannabis medicinal en Puerto Rico?"
      intro="Con CanaDoctors la licencia nueva o la renovación cuesta $49, con la tarifa del Departamento de Salud incluida. El precio cubre la consulta por videollamada con un médico autorizado y la gestión completa del trámite."
      cta={{ label: "Empezar mi trámite", href: FORM }}
      faqs={faqs}
      breadcrumb="Precios"
      disclaimer="Precios de los servicios de CanaDoctors vigentes a diciembre de 2026, sujetos a cambio. La recomendación médica depende de la evaluación del médico y la aprobación de la licencia corresponde al Departamento de Salud de Puerto Rico, conforme a la Ley 42-2017 y el Reglamento 9038."
    >
      <GuideSection title="Precios">
        <div className="overflow-x-auto rounded-2xl border border-brand-primary/10 bg-white">
          <table className="w-full text-left text-base">
            <thead className="bg-brand-primary/5 text-brand-neutral">
              <tr>
                <th className="px-5 py-3 font-semibold">Trámite</th>
                <th className="px-5 py-3 font-semibold whitespace-nowrap">Precio</th>
                <th className="px-5 py-3 font-semibold hidden sm:table-cell">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {PRICES.map((p) => (
                <tr key={p.name} className="border-t border-brand-primary/10">
                  <td className="px-5 py-3 text-brand-neutral">{p.name}</td>
                  <td className="px-5 py-3 font-semibold text-brand-primary whitespace-nowrap">{p.price}</td>
                  <td className="px-5 py-3 text-brand-neutral/60 hidden sm:table-cell">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="Qué incluye">
        <ul className="list-disc pl-6 space-y-2">
          <li>Consulta por videollamada con un médico autorizado por el Departamento de Salud de Puerto Rico.</li>
          <li>Recomendación médica, si el médico determina que corresponde.</li>
          <li>La tarifa del Departamento de Salud por la licencia (residentes).</li>
          <li>Gestión del trámite de tu licencia ante el Departamento de Salud.</li>
          <li>Seguimiento del estado de tu trámite en línea y avisos por email.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Más información">
        <p>
          ¿Ya tienes licencia y se te vence?{" "}
          <Link href="/renovar-licencia-cannabis-puerto-rico" className="text-brand-primary underline">
            Mira cómo renovar en línea
          </Link>
          . ¿Visitas Puerto Rico?{" "}
          <Link href="/en/puerto-rico-medical-cannabis-card-tourists" className="text-brand-primary underline">
            Licencia temporera para turistas
          </Link>
          .
        </p>
      </GuideSection>
    </GuideLayout>
  )
}
