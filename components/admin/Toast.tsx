'use client'
import { useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Check, CircleAlert, X } from 'lucide-react'

type Kind = 'ok' | 'err' | 'info'
type Item = { id: number; msg: string; kind: Kind }

/** Affiche un petit message en bas de l’écran (« Enregistré ✓ »). Utilisable depuis n’importe quel composant client. */
export function toast(msg: string, kind: Kind = 'ok') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('ca:toast', { detail: { msg, kind } }))
}

/** Messages portés par l’URL après une redirection serveur : ?ok=1 (enregistré), ?ok=cree, ?ok=supprime, ?ok=statut */
const FROM_QUERY: Record<string, [string, Kind]> = {
  '1': ['Enregistré. Le site est à jour.', 'ok'],
  cree: ['Créé et enregistré.', 'ok'],
  supprime: ['Supprimé.', 'ok'],
  statut: ['Statut mis à jour.', 'ok'],
  demo: ['Fiches d’exemple supprimées.', 'ok'],
}

export function Toaster() {
  const [items, setItems] = useState<Item[]>([])
  const sp = useSearchParams()
  const path = usePathname()
  const router = useRouter()

  useEffect(() => {
    const on = (e: Event) => {
      const { msg, kind } = (e as CustomEvent<{ msg: string; kind: Kind }>).detail
      const id = Date.now() + Math.random()
      setItems((l) => [...l.slice(-2), { id, msg, kind }])
      setTimeout(() => setItems((l) => l.filter((x) => x.id !== id)), kind === 'err' ? 6000 : 3200)
    }
    window.addEventListener('ca:toast', on)
    return () => window.removeEventListener('ca:toast', on)
  }, [])

  // ?ok=… posé par une action serveur qui redirige → message, puis on nettoie l’URL
  const ok = sp.get('ok')
  useEffect(() => {
    if (!ok) return
    const m = FROM_QUERY[ok]
    if (m) toast(m[0], m[1])
    const next = new URLSearchParams(sp.toString())
    next.delete('ok')
    const qs = next.toString()
    router.replace(qs ? `${path}?${qs}` : path, { scroll: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok])

  if (!items.length) return null
  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`} role="status">
          {t.kind === 'ok' ? <Check /> : <CircleAlert />}
          <span>{t.msg}</span>
          <button type="button" aria-label="Fermer" onClick={() => setItems((l) => l.filter((x) => x.id !== t.id))}><X /></button>
        </div>
      ))}
    </div>
  )
}
