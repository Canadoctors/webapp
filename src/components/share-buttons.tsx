import { useState } from "react"
import { Check, Facebook, Link2, MessageCircle } from "lucide-react"

const btn = "inline-flex h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-sm font-medium text-brand-neutral hover:border-brand-primary hover:text-brand-primary"

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Error al copiar:", err)
    }
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Compartir">
      <a className={btn} href={`https://wa.me/?text=${encodeURIComponent(title)}%20${u}`} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">
        <Facebook className="h-4 w-4" /> Facebook
      </a>
      <button type="button" className={btn} onClick={copy}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />} {copied ? "Copiado" : "Copiar enlace"}
      </button>
    </div>
  )
}
