'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Camera, Check, ImagePlus, Loader2, RotateCw, Star, Trash2, TriangleAlert, X } from 'lucide-react'
import { uploadPhotoProgress } from '@/lib/client-image'
import { toast } from './Toast'

type Item = {
  key: string
  url?: string           // adresse définitive une fois envoyée
  preview: string        // aperçu immédiat (object URL ou url)
  file?: File            // gardé pour pouvoir réessayer
  status: 'ok' | 'sending' | 'error'
  pct: number
  error?: string
}

let seq = 0
const PARALLEL = 2

/**
 * Photos d’un véhicule, façon pro : aperçu immédiat, barre de progression, nouvel essai si ça coupe,
 * confirmation avant de retirer, choix de la photo principale, 6 au maximum. La 1re photo est celle de l’annonce.
 */
export function PhotoManager({ initial, enabled, name = 'photos', max = 6 }: { initial: string[]; enabled: boolean; name?: string; max?: number }) {
  const [items, setItems] = useState<Item[]>(initial.slice(0, max).map((u) => ({ key: 'i' + seq++, url: u, preview: u, status: 'ok', pct: 100 })))
  const [ask, setAsk] = useState<string | null>(null) // clé de la photo dont on demande la suppression
  const [notice, setNotice] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const camera = useRef<HTMLInputElement>(null)
  const hidden = useRef<HTMLInputElement>(null)
  const aborts = useRef(new Map<string, () => void>())
  const queue = useRef<Item[]>([])
  const running = useRef(0)
  const mounted = useRef(false)
  const latest = useRef<Item[]>(items)
  latest.current = items

  const done = items.filter((i) => i.status === 'ok' && i.url)
  const sending = items.filter((i) => i.status === 'sending').length
  const failed = items.filter((i) => i.status === 'error').length

  // Prévient le formulaire après chaque rendu (bouton Publier, brouillon, « non enregistré »)
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const f = input.current?.form
    f?.dispatchEvent(new Event('change', { bubbles: true }))
    f?.dispatchEvent(new CustomEvent('ca:changed', { bubbles: true }))
  }, [items])

  // Brouillon restauré : le champ caché reçoit la liste des adresses, on la reprend
  useEffect(() => {
    const h = hidden.current
    if (!h) return
    const on = (e: Event) => {
      try {
        const l = JSON.parse((e as CustomEvent<string>).detail || '[]') as unknown[]
        if (Array.isArray(l)) setItems(l.filter((x): x is string => typeof x === 'string').slice(0, max).map((u) => ({ key: 'd' + seq++, url: u, preview: u, status: 'ok', pct: 100 })))
      } catch { /* ignore */ }
    }
    h.addEventListener('ca:photos', on)
    return () => h.removeEventListener('ca:photos', on)
  }, [max])

  // On ne quitte pas la page pendant un envoi sans prévenir
  useEffect(() => {
    if (!sending) return
    const on = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', on)
    return () => window.removeEventListener('beforeunload', on)
  }, [sending])

  const patch = (key: string, p: Partial<Item>) => setItems((l) => l.map((i) => (i.key === key ? { ...i, ...p } : i)))

  const pump = () => {
    while (running.current < PARALLEL && queue.current.length) {
      const it = queue.current.shift()!
      running.current++
      const { promise, abort } = uploadPhotoProgress(it.file!, 'vehicules', 'admin', (pct) => patch(it.key, { pct }))
      aborts.current.set(it.key, abort)
      promise
        .then((url) => patch(it.key, { url, status: 'ok', pct: 100, error: undefined }))
        .catch((e: Error) => patch(it.key, { status: 'error', error: e.message }))
        .finally(() => { aborts.current.delete(it.key); running.current--; pump(); if (running.current === 0 && !queue.current.length) finished() })
    }
  }
  const finished = () => {
    // un instant après le dernier patch, l’état est à jour
    setTimeout(() => {
      const l = latest.current
      const ok = l.filter((i) => i.status === 'ok' && i.file).length
      const ko = l.filter((i) => i.status === 'error').length
      if (ok && !ko) toast(`${ok} photo${ok > 1 ? 's' : ''} ajoutée${ok > 1 ? 's' : ''}. Pensez à enregistrer.`)
      else if (ko) toast(`${ko} photo${ko > 1 ? 's' : ''} non envoyée${ko > 1 ? 's' : ''} : touchez « Réessayer ».`, 'err')
      setItems((cur) => cur.map((i) => (i.status === 'ok' && i.file ? { ...i, file: undefined } : i)))
    }, 50)
  }

  const add = (files: FileList | null) => {
    if (!files?.length) return
    setNotice('')
    const all = Array.from(files).filter((f) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name))
    const room = Math.max(0, max - items.length)
    const take = all.slice(0, room)
    const skipped = all.length - take.length
    if (!all.length) { setNotice('Ce fichier n’est pas une photo (JPEG, PNG ou WebP).'); return }
    const fresh: Item[] = take.map((f) => ({ key: 'n' + seq++, file: f, preview: URL.createObjectURL(f), status: 'sending', pct: 0 }))
    setItems((l) => [...l, ...fresh])
    queue.current.push(...fresh)
    pump()
    if (skipped > 0) setNotice(`${max} photos maximum par véhicule : ${skipped} photo${skipped > 1 ? 's' : ''} non ajoutée${skipped > 1 ? 's' : ''}. Retirez-en une pour en mettre une autre.`)
  }
  const retry = (it: Item) => {
    if (!it.file) return
    patch(it.key, { status: 'sending', pct: 0, error: undefined })
    queue.current.push({ ...it, status: 'sending', pct: 0 })
    pump()
  }
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const p = [...items]
    ;[p[i], p[j]] = [p[j], p[i]]
    setItems(p)
  }
  const makeFirst = (i: number) => { if (i === 0) return; const p = [...items]; const [x] = p.splice(i, 1); setItems([x, ...p]); toast('Photo principale changée.') }
  const remove = (key: string) => {
    aborts.current.get(key)?.()
    queue.current = queue.current.filter((q) => q.key !== key)
    const it = items.find((i) => i.key === key)
    if (it?.file) URL.revokeObjectURL(it.preview)
    setItems((l) => l.filter((i) => i.key !== key))
    setAsk(null)
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <input ref={hidden} type="hidden" name={name} value={JSON.stringify(done.map((i) => i.url))} />
      {/* bloque « Enregistrer » tant qu’un envoi est en cours (lu par le formulaire) */}
      <input type="hidden" name="photos_busy" value={sending ? String(sending) : ''} />
      {!enabled && <p className="banner warn" style={{ margin: 0 }}>L’envoi de photos sera actif dès que le stockage sera branché sur Vercel.</p>}

      <div className="ph-grid">
        {items.map((it, i) => (
          <div className={`ph-item ${it.status}`} key={it.key}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.preview} alt={`Photo ${i + 1}`} />
            {i === 0 && it.status === 'ok' && <span className="first"><Star size={11} /> Principale</span>}

            {it.status === 'sending' && (
              <div className="ph-over">
                <Loader2 className="spin-ico" />
                <b>{it.pct < 100 ? `${it.pct} %` : 'Finalisation…'}</b>
                <i style={{ width: `${it.pct}%` }} />
              </div>
            )}
            {it.status === 'error' && (
              <div className="ph-over err" title={it.error}>
                <b><TriangleAlert size={13} style={{ verticalAlign: -2, marginRight: 3 }} />Non envoyée</b>
                <div className="ph-acts">
                  <button type="button" onClick={() => retry(it)}><RotateCw /> Réessayer</button>
                  <button type="button" onClick={() => remove(it.key)}><X /> Retirer</button>
                </div>
              </div>
            )}
            {ask === it.key && (
              <div className="ph-over ask">
                <b>Retirer cette photo ?</b>
                <div className="ph-acts">
                  <button type="button" className="yes" onClick={() => remove(it.key)}><Check /> Oui, retirer</button>
                  <button type="button" onClick={() => setAsk(null)}>Non</button>
                </div>
              </div>
            )}

            {it.status === 'ok' && ask !== it.key && (
              <div className="tools">
                <button type="button" aria-label="Avancer" title="Avancer" onClick={() => move(i, -1)} disabled={i === 0}><ArrowLeft /></button>
                {i !== 0 && <button type="button" aria-label="Mettre en photo principale" title="Photo principale" onClick={() => makeFirst(i)}><Star /></button>}
                <button type="button" aria-label="Retirer" title="Retirer" onClick={() => setAsk(it.key)}><Trash2 color="#c62f2f" /></button>
                <button type="button" aria-label="Reculer" title="Reculer" onClick={() => move(i, 1)} disabled={i === items.length - 1}><ArrowRight /></button>
              </div>
            )}
          </div>
        ))}
        {items.length < max && (
          <button type="button" className="ph-add" disabled={!enabled} onClick={() => input.current?.click()}>
            <ImagePlus />
            Ajouter des photos
            <small>{items.length}/{max}</small>
          </button>
        )}
      </div>

      {items.length < max && enabled && (
        <div className="ph-bar">
          <button type="button" className="b sm" onClick={() => camera.current?.click()}><Camera /> Prendre une photo</button>
          <span className="hint" style={{ margin: 0 }}>
            {sending ? <><b>Envoi en cours ({sending})…</b> restez sur la page.</> : failed ? <b style={{ color: 'var(--a-red)' }}>{failed} photo{failed > 1 ? 's' : ''} à réessayer.</b> : <><b>{done.length}/{max} photos.</b> La première est celle de l’annonce ; ★ pour en choisir une autre, les flèches pour l’ordre.</>}
          </span>
        </div>
      )}
      {items.length >= max && <p className="hint" style={{ margin: 0 }}><b>{max}/{max} photos</b> : c’est le maximum. Retirez-en une pour en ajouter une autre.</p>}
      {failed > 0 && (
        <p className="banner warn" style={{ margin: 0 }}>
          {items.filter((i) => i.status === 'error').map((i, k) => <span key={i.key} style={{ display: 'block' }}><b>{i.file?.name ?? `Photo ${k + 1}`}</b> : {i.error}</span>)}
        </p>
      )}
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      {notice && <p className="banner warn" style={{ margin: 0 }}>{notice}</p>}
    </div>
  )
}
