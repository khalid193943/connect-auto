import { BrandMark } from './BrandMark'
import { BRAND_LIST } from '@/lib/brands'

/**
 * Bandeau des marques : logos officiels sur pastilles blanches, en défilement lent, fondus sur les bords.
 * Un logo envoyé depuis l’admin remplace celui de la marque.
 */
export function BrandCarousel({ logos, place = 'bottom' }: { logos: Record<string, string>; place?: 'top' | 'bottom' }) {
  const item = (b: (typeof BRAND_LIST)[number], k: string, hidden?: boolean) => (
    <li key={k} className="bmq-item" title={b.name} aria-hidden={hidden || undefined}>
      <BrandMark b={b} src={logos[b.name]} />
      <span className="sr-only">{b.name}</span>
    </li>
  )
  return (
    <section className={`bmq bmq-${place}`} aria-label="Marques suivies : vente, entretien et réparation">
      <p className="bmq-label"><b>Toutes marques</b><i aria-hidden /> Vente · entretien · réparation</p>
      <div className="bmq-view">
        <ul className="bmq-track" style={{ ['--bmq-n' as string]: BRAND_LIST.length }}>
          {BRAND_LIST.map((b) => item(b, b.id))}
          {BRAND_LIST.map((b) => item(b, 'x' + b.id, true))}
        </ul>
      </div>
    </section>
  )
}
