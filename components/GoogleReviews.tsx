'use client'
import { useState } from 'react'
import { ArrowUpRight, BadgeCheck, ChevronDown, PenLine, Quote } from 'lucide-react'
import { Stars } from './icons'
import type { Review } from '@/lib/types'

const PALETTE = ['#2ec95c', '#1d5fd1', '#e0742b', '#8e44ad', '#0e9f9f', '#c2185b', '#5d6d7e', '#b8860b']
const hue = (s: string) => PALETTE[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length]
const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || '?'
const month = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const t = d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })
  return t.charAt(0).toUpperCase() + t.slice(1)
}

function Card({ r, googleUrl }: { r: Review; googleUrl: string }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 230
  return (
    <article className={`gr-card ${open ? 'open' : ''}`}>
      <Quote className="gr-quote" aria-hidden />
      <header>
        <span className="gr-av" style={{ background: hue(r.author) }} aria-hidden>{initials(r.author)}</span>
        <span className="gr-who"><b>{r.author}</b><small>{month(r.date)}</small></span>
        <Stars value={r.rating} />
      </header>
      <p className={long && !open ? 'clamp' : ''}>{r.text}</p>
      {long && (
        <button type="button" className="gr-more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Réduire' : 'Lire la suite'} <ChevronDown />
        </button>
      )}
      <footer>
        {r.source === 'google' ? (
          <a href={googleUrl} target="_blank" rel="noopener" className="gr-src"><BadgeCheck /> Avis publié sur Google</a>
        ) : (
          <span className="gr-src"><BadgeCheck /> Avis client</span>
        )}
      </footer>
    </article>
  )
}

/**
 * Bloc avis : résumé de la fiche Google (note, nombre, lien) + les avis 5 étoiles réels, en mur de cartes.
 * Les textes viennent de l’admin (Mon site → Avis) ; ceux relevés sur Google portent le badge et le lien.
 */
export function GoogleReviews({ reviews, rating, count, googleUrl }: { reviews: Review[]; rating: number; count: number; googleUrl: string }) {
  const [all, setAll] = useState(false)
  const shown = all ? reviews : reviews.slice(0, 6)
  const note = String(rating).replace('.', ',')
  return (
    <div className="gr">
      <aside className="gr-sum">
        <span className="gr-badge">Avis Google</span>
        <div className="gr-score">
          <b className="num">{note}</b>
          <div>
            <Stars value={rating} label={`${note} sur 5`} />
            <span>{count} avis vérifiés</span>
          </div>
        </div>
        <p>Les avis ci-contre sont ceux laissés par nos clients sur notre fiche Google, affichés tels quels. Tous les avis, bons ou moins bons, sont consultables sur Google.</p>
        <div className="gr-acts">
          <a href={googleUrl} target="_blank" rel="noopener" className="btn btn-accent">Voir tous les avis sur Google <ArrowUpRight /></a>
          <a href="/avis" target="_blank" rel="noopener" className="btn"><PenLine /> Laisser un avis</a>
        </div>
      </aside>
      <div className="gr-wall">
        {shown.map((r) => <Card key={r.id} r={r} googleUrl={googleUrl} />)}
        {!all && reviews.length > 6 && (
          <button type="button" className="gr-card gr-moreall" onClick={() => setAll(true)}>
            <b>+{reviews.length - 6}</b>
            <span>Afficher les autres avis</span>
            <ChevronDown />
          </button>
        )}
      </div>
    </div>
  )
}
