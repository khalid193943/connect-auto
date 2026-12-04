'use client'
import { useState } from 'react'
import { Check, Link2, Printer, Share2 } from 'lucide-react'
import { FavButton } from './FavButton'

/** Sous la fiche : mettre de côté, partager (WhatsApp / partage natif), copier le lien, imprimer. */
export function VehicleTools({ id, title, url }: { id: string; title: string; url: string }) {
  const [copied, setCopied] = useState(false)
  const text = `${title} · Connect Auto Milhaud`
  const share = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try { await navigator.share({ title: text, url }) } catch { /* fermé par l’utilisateur */ }
      return
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener')
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { prompt('Copiez le lien :', url) }
  }
  return (
    <div className="vd-tools no-print">
      <FavButton id={id} label />
      <button type="button" className="btn" onClick={share}><Share2 /> Partager</button>
      <button type="button" className="btn" onClick={copy}>{copied ? <Check /> : <Link2 />} {copied ? 'Lien copié' : 'Copier le lien'}</button>
      <button type="button" className="btn" onClick={() => window.print()}><Printer /> Imprimer la fiche</button>
    </div>
  )
}
