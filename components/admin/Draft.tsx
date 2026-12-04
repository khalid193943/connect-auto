'use client'
import { useEffect, useRef, useState } from 'react'
import { History, X } from 'lucide-react'

type Snap = Record<string, string | boolean>

/**
 * Brouillon automatique d’un formulaire admin, gardé sur l’appareil (localStorage).
 * Si on est interrompu (appel, client), on retrouve tout en revenant. Effacé dès que c’est enregistré.
 * À poser à l’intérieur de l’<ActionForm>. `storageKey` doit être propre à la fiche (ex. vehicule:nouveau, vehicule:ca-101).
 */
export function Draft({ storageKey, label = 'Brouillon restauré' }: { storageKey: string; label?: string }) {
  const key = `ca_draft:${storageKey}`
  const anchor = useRef<HTMLInputElement>(null)
  const [restored, setRestored] = useState<string>('') // heure du brouillon restauré, sinon ''
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const skip = useRef(false) // après un submit, ne plus réécrire le brouillon qu’on vient d’effacer

  useEffect(() => {
    const form = anchor.current?.form
    if (!form) return

    const fields = () => Array.from(form.elements).filter((el): el is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) && !!el.name && el.type !== 'file' && el.type !== 'password' && el.name !== 'id')

    const snapshot = (): Snap => {
      const out: Snap = {}
      for (const el of fields()) {
        if (el instanceof HTMLInputElement && (el.type === 'checkbox')) out[el.name] = el.checked
        else if (el instanceof HTMLInputElement && el.type === 'radio') { if (el.checked) out[el.name] = el.value }
        else out[el.name] = el.value
      }
      return out
    }
    let initial = JSON.stringify(snapshot())

    const save = () => {
      if (skip.current) return
      const s = snapshot()
      const js = JSON.stringify(s)
      try {
        if (js === initial) localStorage.removeItem(key)
        else localStorage.setItem(key, JSON.stringify({ at: Date.now(), s }))
      } catch { /* stockage plein ou interdit : tant pis */ }
    }
    const debounced = () => { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(save, 400) }

    const apply = (s: Snap) => {
      for (const el of fields()) {
        if (!(el.name in s)) continue
        const v = s[el.name]
        if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = !!v
        else if (el instanceof HTMLInputElement && el.type === 'radio') el.checked = el.value === v
        else el.value = String(v)
        if (el.name === 'photos') el.dispatchEvent(new CustomEvent('ca:photos', { bubbles: true, detail: String(v) }))
      }
      form.dispatchEvent(new CustomEvent('ca:changed', { bubbles: true }))
    }

    // restauration au chargement (un instant plus tard : les autres composants du formulaire doivent être prêts à écouter)
    const restore = setTimeout(() => {
      try {
        const raw = localStorage.getItem(key)
        if (raw) {
          const { at, s } = JSON.parse(raw) as { at: number; s: Snap }
          if (JSON.stringify(s) !== initial) {
            apply(s)
            setRestored(new Date(at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))
          } else localStorage.removeItem(key)
        }
      } catch { /* brouillon illisible : on l’ignore */ }
    }, 0)

    const onSubmit = () => { skip.current = true; try { localStorage.removeItem(key) } catch { /* ignore */ } }
    const onError = () => { skip.current = false; save() }
    const onSaved = () => { skip.current = false; initial = JSON.stringify(snapshot()); try { localStorage.removeItem(key) } catch { /* ignore */ }; setRestored('') }
    form.addEventListener('input', debounced)
    form.addEventListener('change', debounced)
    form.addEventListener('ca:changed', debounced)
    form.addEventListener('ca:submit', onSubmit)
    form.addEventListener('ca:error', onError)
    form.addEventListener('ca:saved', onSaved)
    return () => {
      form.removeEventListener('input', debounced)
      form.removeEventListener('change', debounced)
      form.removeEventListener('ca:changed', debounced)
      form.removeEventListener('ca:submit', onSubmit)
      form.removeEventListener('ca:error', onError)
      form.removeEventListener('ca:saved', onSaved)
      if (timer.current) clearTimeout(timer.current)
      clearTimeout(restore)
    }
  }, [key])

  const discard = () => {
    try { localStorage.removeItem(key) } catch { /* ignore */ }
    location.reload()
  }

  return (
    <>
      <input ref={anchor} type="hidden" />
      {restored && (
        <p className="banner info draft-bar" style={{ margin: 0 }}>
          <History size={18} style={{ verticalAlign: -4, marginRight: 8 }} />
          <span style={{ flex: 1 }}><b>{label}</b> : vous aviez commencé cette fiche ({restored}). Rien n’est encore enregistré sur le site.</span>
          <button type="button" className="b" onClick={discard}><X /> Ignorer le brouillon</button>
        </p>
      )}
    </>
  )
}
