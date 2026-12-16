import Link from "next/link"
import { useRelatedArticles } from "@/hooks/use-related-articles"

export function BlogSidebar({ currentSlug }: { currentSlug: string }) {
  const { articles } = useRelatedArticles(currentSlug)

  return (
    <div className="space-y-10 lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-2xl border border-brand-secondary/25 bg-brand-secondary/10 p-6">
        <p className="text-xl font-bold leading-snug">Tu licencia, en línea por $49</p>
        <p className="mt-2 text-brand-neutral/80">Consulta por videollamada y trámite incluido.</p>
        <a href="https://form.canadoctors.com/" className="mt-5 flex h-12 items-center justify-center rounded-full bg-brand-primary px-6 font-medium text-white hover:bg-brand-primary/90">
          Empezar
        </a>
        <a href="https://app.canadoctors.com/estado" className="mt-4 block text-center font-medium text-brand-primary underline underline-offset-4">Consultar mi trámite</a>
      </div>

      {articles.length > 0 && (
        <nav aria-label="Otros artículos">
          <p className="text-lg font-semibold">Sigue leyendo</p>
          <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
            {articles.map((a) => (
              <li key={a.id}>
                <Link href={`/blog/es/${a.slug}`} className="block py-4 leading-snug hover:text-brand-primary hover:underline">{a.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
