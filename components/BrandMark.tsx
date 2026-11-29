import { BrandLogo } from './BrandLogo'
import type { BrandItem } from '@/lib/brands'

/**
 * Logo d’une marque sur sa pastille blanche (carrousel, cartes de services, admin).
 * Image enregistrée dans le site (/public/brands) ; un logo envoyé depuis l’admin la remplace ;
 * sans image (Iveco), le logo dessiné prend le relais.
 */
export function BrandMark({ b, src, className = '' }: { b: BrandItem; src?: string; className?: string }) {
  const url = src || (b.file ? `/brands/${b.file}.png` : '')
  return (
    <span className={`bm-tile ${className}`} title={b.name}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" width={96} height={96} loading="lazy" decoding="async" draggable={false} />
      ) : (
        <BrandLogo id={b.id} className="bm-svg" />
      )}
    </span>
  )
}
