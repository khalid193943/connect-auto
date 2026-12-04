'use client'
import { useRef, useState } from 'react'
import { Check, Loader2, Sparkles } from 'lucide-react'
import { CATEGORIES } from '@/lib/site'

type Info = { plate: string; brand: string; model: string; version: string; year?: number; fuel?: string; gearbox?: string; power?: number; category?: string }

const fmt = (s: string) => {
  const c = s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9)
  const m = c.match(/^([A-Z]{1,2})(\d{0,3})([A-Z]{0,2})$/)
  if (!m) return s.toUpperCase().slice(0, 12)
  return [m[1], m[2], m[3]].filter(Boolean).join('-')
}

/** Écrit dans un champ du formulaire parent comme si le visiteur l’avait tapé. */
function put(form: HTMLFormElement, name: string, value: unknown) {
  if (value === undefined || value === null || value === '') return false
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null
  if (!el) return false
  if (el instanceof HTMLSelectElement) {
    const opt = Array.from(el.options).find((o) => o.text.toLowerCase() === String(value).toLowerCase() || o.value.toLowerCase() === String(value).toLowerCase())
    if (!opt) return false
    el.value = opt.value || opt.text
  } else {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(el, String(value))
  }
  el.dispatchEvent(new Event('input', { bubbles: true }))
  el.dispatchEvent(new Event('change', { bubbles: true }))
  el.closest('.field')?.classList.add('autofilled')
  return true
}

const FUEL: Record<string, string> = { diesel: 'Diesel', gazole: 'Diesel', essence: 'Essence', hybride: 'Hybride', 'hybride rechargeable': 'Hybride', électrique: 'Électrique', electrique: 'Électrique', gpl: 'GPL' }

/**
 * Reprise : le visiteur tape sa plaque, le formulaire se remplit (marque/modèle, année, énergie, type).
 * Rien n’est enregistré tant qu’il n’envoie pas la demande.
 */
export function PlateFill() {
  const [val, setVal] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [found, setFound] = useState('')
  const ref = useRef<HTMLInputElement>(null)

  const go = async () => {
    const form = ref.current?.form
    if (!form || busy) return
    const plate = val.replace(/[^A-Z0-9]/gi, '')
    if (plate.length < 6) { setMsg({ ok: false, text: 'Tapez la plaque complète, ex. AB-123-CD.' }); return }
    setBusy(true); setMsg(null)
    try {
      const r = await fetch(`/api/plaque?immat=${encodeURIComponent(val)}`)
      const j = (await r.json()) as { ok: boolean; msg?: string; info?: Info }
      if (!j.ok || !j.info) { setMsg({ ok: false, text: j.msg || 'Plaque non reconnue : remplissez les champs à la main, ça marche aussi.' }); return }
      const i = j.info
      let n = 0
      if (put(form, 'marque', [i.brand, i.model, i.version].filter(Boolean).join(' '))) n++
      if (put(form, 'annee', i.year)) n++
      if (i.fuel && put(form, 'energie', FUEL[i.fuel.toLowerCase()] ?? i.fuel)) n++
      const cat = CATEGORIES.find((c) => c.key === i.category)
      if (cat && put(form, 'type', cat.singular)) n++
      setFound(i.plate)
      setMsg({ ok: true, text: `${i.brand} ${i.model} ${i.year ? i.year : ''} reconnu : ${n} champs remplis. Il reste le kilométrage, vos photos et votre téléphone.` })
      form.querySelector<HTMLInputElement>('input[name=km]')?.focus()
    } catch {
      setMsg({ ok: false, text: 'Connexion interrompue. Réessayez, ou remplissez à la main.' })
    } finally { setBusy(false) }
  }

  return (
    <div className="field full platefill">
      <span>Votre plaque d’immatriculation <small className="muted">(facultatif, remplit le formulaire pour vous)</small></span>
      <div className="platefill-row">
        <div className="plate pub">
          <span className="plate-eu"><i>★</i>F</span>
          <input ref={ref} value={val} onChange={(e) => setVal(fmt(e.target.value))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); go() } }} placeholder="AB-123-CD" inputMode="text" autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-label="Plaque d’immatriculation" />
          <span className="plate-eu right" />
        </div>
        <button type="button" className="btn btn-accent" onClick={go} disabled={busy || val.replace(/[^A-Z0-9]/gi, '').length < 6}>
          {busy ? <Loader2 className="spin-ico" /> : <Sparkles />} Remplir
        </button>
      </div>
      <input type="hidden" name="immat" value={found} readOnly />
      {msg && <p className={`platefill-msg ${msg.ok ? 'ok' : 'ko'}`} role="status">{msg.ok && <Check size={16} />} {msg.text}</p>}
    </div>
  )
}
