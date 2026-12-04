import { BellRing } from 'lucide-react'
import { LeadForm } from './LeadForm'
import { CATEGORIES } from '@/lib/site'
import type { Category } from '@/lib/types'

/**
 * « Prévenez-moi quand il arrive » : le visiteur laisse ce qu’il cherche, le garage le voit dans Demandes → Alertes stock
 * et le rappelle dès qu’un véhicule correspond. Vend avant même la mise en ligne.
 */
export function StockAlert({ whatsapp, category }: { whatsapp: string; category?: Category }) {
  const cat = CATEGORIES.find((c) => c.key === category)
  return (
    <section id="alerte" className="section tight wrap alert-sec" style={{ borderTop: '1px solid var(--line)' }}>
      <div className="split">
        <div className="stack">
          <span className="eyebrow"><BellRing size={14} /> Alerte stock</span>
          <h2 className="display h3" style={{ fontSize: 'clamp(26px,2.6vw,44px)', margin: 0 }}>Pas le bon véhicule ? <span className="accent">On vous prévient dès qu’il arrive.</span></h2>
          <p className="muted" style={{ margin: 0 }}>
            Notre stock change chaque semaine et beaucoup de véhicules partent avant d’être mis en ligne. Dites-nous ce que vous cherchez : vous êtes appelé en premier, sans engagement.
          </p>
          <ul className="ticks">
            <li>Appel ou WhatsApp dès qu’un véhicule correspond</li>
            <li>Aucune inscription, aucun spam : juste un coup de fil</li>
            <li>Reprise de votre véhicule actuel possible</li>
          </ul>
        </div>
        <LeadForm
          type="alerte"
          compact
          whatsapp={whatsapp}
          title="Me prévenir"
          submitLabel="Me prévenir quand il arrive"
          messageLabel="Précisions (facultatif)"
          messagePlaceholder="Ex. L2H2, moins de 150 000 km, boîte auto, attelage…"
          fields={[
            { name: 'type', label: 'Type', type: 'select', required: true, options: CATEGORIES.map((c) => c.singular), defaultValue: cat?.singular },
            { name: 'recherche', label: 'Véhicule recherché', required: true, placeholder: 'Ex. Renault Trafic L2H1', full: true },
            { name: 'budget', label: 'Budget maximum', type: 'select', options: ['Moins de 8 000 €', '8 000 – 12 000 €', '12 000 – 18 000 €', '18 000 – 25 000 €', 'Plus de 25 000 €'] },
            { name: 'delai', label: 'Pour quand ?', type: 'select', options: ['Dès que possible', 'Dans le mois', 'Dans les 3 mois', 'Je regarde'] },
          ]}
        />
      </div>
    </section>
  )
}
