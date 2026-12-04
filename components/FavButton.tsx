'use client'
import { Heart } from 'lucide-react'
import { useFavs } from '@/lib/favs'

/** Cœur « mettre de côté » sur une carte ou une fiche véhicule. */
export function FavButton({ id, label, className = '' }: { id: string; label?: boolean; className?: string }) {
  const { has, toggle } = useFavs()
  const on = has(id)
  return (
    <button
      type="button"
      className={`fav ${on ? 'on' : ''} ${label ? 'with-label' : ''} ${className}`}
      aria-pressed={on}
      aria-label={on ? 'Retirer de mes favoris' : 'Mettre de côté'}
      title={on ? 'Retirer de mes favoris' : 'Mettre de côté'}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(id) }}
    >
      <Heart />
      {label && <span>{on ? 'Dans mes favoris' : 'Mettre de côté'}</span>}
    </button>
  )
}
