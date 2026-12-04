'use client'
import { useActionState, useCallback, useEffect, useRef, useState } from 'react'
import { Check, Loader2, Trash2, TriangleAlert, X } from 'lucide-react'
import type { R } from '@/app/admin/actions'
import { toast } from './Toast'

/** Champ obligatoire avant de pouvoir enregistrer : `name` du champ, libellé lisible, et `min` (taille mini d’un tableau JSON, ex. photos). */
export type Gate = { name: string; label: string; min?: number; /** bloque tant que le champ est NON vide (ex. envoi en cours) */ busy?: boolean }

function missing(form: HTMLFormElement, gates: Gate[]) {
  const out: string[] = []
  for (const g of gates) {
    const el = form.elements.namedItem(g.name) as HTMLInputElement | RadioNodeList | null
    const raw = el && 'value' in el ? String(el.value ?? '') : ''
    if (g.busy) { if (raw.trim()) out.push(g.label); continue }
    if (g.min != null) {
      let n = 0
      try { n = (JSON.parse(raw || '[]') as unknown[]).length } catch { n = 0 }
      if (n < g.min) out.push(g.label)
    } else if (!raw.trim()) out.push(g.label)
  }
  return out
}

/** Formulaire admin : bouton « Enregistrer » collé en bas de l’écran, toast de confirmation, et liste de ce qui manque avant de publier. */
export function ActionForm({
  action, children, label = 'Enregistrer', className, sticky = true, onDone, gates = [],
}: {
  action: (prev: R, fd: FormData) => Promise<R>
  children: React.ReactNode
  label?: string
  className?: string
  sticky?: boolean
  onDone?: (r: R) => void
  gates?: Gate[]
}) {
  const [state, run, pending] = useActionState(action, { ok: false })
  const [dirty, setDirty] = useState(false)
  const [lack, setLack] = useState<string[]>([])
  const first = useRef(true)
  const ref = useRef<HTMLFormElement>(null)

  const check = useCallback(() => { if (ref.current && gates.length) setLack(missing(ref.current, gates)) }, [gates])
  useEffect(() => {
    check()
    const f = ref.current
    if (!f) return
    // les composants (photos, plaque, brouillon) signalent leurs changements par un événement « change » ou « ca:changed »
    const on = () => check()
    f.addEventListener('ca:changed', on)
    return () => f.removeEventListener('ca:changed', on)
  }, [check])

  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (state.ok) {
      setDirty(false)
      toast(state.msg || 'Enregistré.')
      ref.current?.dispatchEvent(new CustomEvent('ca:saved', { bubbles: true }))
    } else if (state.msg) {
      toast(state.msg, 'err')
      ref.current?.dispatchEvent(new CustomEvent('ca:error', { bubbles: true }))
    }
    onDone?.(state)
  }, [state, onDone])

  const blocked = lack.length > 0
  return (
    <form
      ref={ref}
      action={run}
      className={className}
      onChange={() => { setDirty(true); check() }}
      onInput={check}
      onSubmit={() => ref.current?.dispatchEvent(new CustomEvent('ca:submit', { bubbles: true }))}
      style={{ display: 'grid', gap: 16 }}
    >
      {children}
      <div className={sticky ? 'savebar' : ''} style={sticky ? undefined : { display: 'flex', gap: 10, alignItems: 'center' }}>
        <span className={`msg ${blocked ? 'lack' : state.msg && !dirty ? (state.ok ? 'ok' : 'err') : ''}`} role="status" style={!sticky ? { flex: 1, fontSize: 14.5, fontWeight: 650 } : undefined}>
          {pending ? 'Enregistrement…'
            : blocked ? <>Il manque : <b>{lack.join(', ')}</b></>
            : state.msg && !dirty ? <>{state.ok && <Check size={16} style={{ verticalAlign: -3 }} />} {state.msg}</>
            : dirty ? 'Modifications non enregistrées' : ''}
        </span>
        <button className="b pri" disabled={pending || blocked} title={blocked ? `Il manque : ${lack.join(', ')}` : undefined}>
          {pending ? <Loader2 className="spin-ico" /> : <Check />} {label}
        </button>
      </div>
    </form>
  )
}

/**
 * Bouton pour les actions définitives : ouvre une fenêtre qui dit précisément ce qui va être supprimé et ce qu’on perd.
 * `title` : « Supprimer Renault Master CA-101 ? » · `detail` : conséquences, en une ou deux phrases.
 */
export function ConfirmButton({
  action, children, confirm = 'Oui, supprimer', title, detail, className = 'b red', tone = 'danger',
}: {
  action: () => Promise<void>
  children: React.ReactNode
  confirm?: string
  title?: string
  detail?: string
  className?: string
  tone?: 'danger' | 'neutral'
}) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  const go = async () => {
    setPending(true)
    try { await action() } finally { setPending(false); setOpen(false) }
  }
  return (
    <>
      <button type="button" className={className} disabled={pending} onClick={() => setOpen(true)}>
        {pending ? <Loader2 className="spin-ico" /> : null}
        {children}
      </button>
      <dialog ref={dlg} className={`confirm ${tone}`} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) setOpen(false) }}>
        <div className="confirm-in">
          <span className="confirm-ic">{tone === 'danger' ? <Trash2 /> : <TriangleAlert />}</span>
          <h3>{title ?? 'Confirmer ?'}</h3>
          {detail && <p>{detail}</p>}
          <div className="confirm-acts">
            <button type="button" className="b" onClick={() => setOpen(false)} disabled={pending}><X /> Annuler</button>
            <button type="button" className={`b ${tone === 'danger' ? 'red solid' : 'dark'}`} onClick={go} disabled={pending} autoFocus>
              {pending ? <Loader2 className="spin-ico" /> : <Check />} {confirm}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

/** Petit bouton qui appelle une action serveur directement, avec un toast une fois fait. */
export function ActButton({ action, children, className = 'b sm', done }: { action: () => Promise<void>; children: React.ReactNode; className?: string; done?: string }) {
  const [pending, setPending] = useState(false)
  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={async () => {
        setPending(true)
        try { await action(); if (done) toast(done) } catch { toast('Impossible pour le moment. Réessayez.', 'err') } finally { setPending(false) }
      }}
    >
      {pending ? <Loader2 className="spin-ico" /> : null} {children}
    </button>
  )
}
