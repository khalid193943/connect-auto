import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { getVehicles } from '@/lib/data'
import { Catalogue } from '@/components/Catalogue'
import { PageHero } from '@/components/PageHero'
import { StockAlert } from '@/components/StockAlert'
import { getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Véhicules d’occasion à Milhaud, près de Nîmes',
  description: 'Voitures, utilitaires, camions et motos d’occasion contrôlés par notre atelier. Reprise possible, TVA récupérable sur les utilitaires éligibles. Connect Auto, Milhaud (30).',
  alternates: { canonical: '/occasions' },
}

export default async function Occasions() {
  const [vehicles, s] = await Promise.all([getVehicles(), getSettings()])
  return (
    <>
      <PageHero
        bg="/images/hero-utilitaires.webp"
        bgPos="center 55%"
        crumbs={[{ name: 'Occasions', url: '/occasions' }]}
        eyebrow="Le stock"
        art="utilitaire"
        title="Nos véhicules"
        accent="d’occasion"
        lead="Voitures, utilitaires, camions et motos, préparés dans notre atelier avant la vente. Un véhicule vous intéresse ? Appelez-nous ou passez l’essayer à Milhaud."
      />
      <section className="section tight wrap">
        <Suspense fallback={<p className="muted">Chargement du stock…</p>}>
          <Catalogue vehicles={vehicles} />
        </Suspense>
      </section>
      <StockAlert whatsapp={s.whatsapp} />
    </>
  )
}
