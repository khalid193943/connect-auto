import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { getServices, getSettings, getVehicles } from '@/lib/data'
import { AREAS, GARAGE_FAQ, faqSchema } from '@/lib/geo'
import { breadcrumbs } from '@/lib/schema'
import { SITE_URL } from '@/lib/site'
import { telHref } from '@/lib/format'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { VehicleCard } from '@/components/VehicleCard'
import { ServiceCard } from '@/components/ServiceCard'

export const dynamicParams = false
export function generateStaticParams() { return AREAS.map((a) => ({ ville: a.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }): Promise<Metadata> {
  const { ville } = await params
  const a = AREAS.find((x) => x.slug === ville)
  if (!a) return {}
  return {
    title: `Garage et utilitaires d’occasion près de ${a.name}`,
    description: `Connect Auto, garage spécialiste des utilitaires à ${a.km ? `${a.km} km de ${a.name}` : a.name} : vente et reprise de véhicules d’occasion, entretien et carrosserie toutes marques. Devis gratuit, rendez-vous en ligne.`,
    alternates: { canonical: `/garage/${a.slug}` },
  }
}

/** Page locale « Connect Auto près de … » : même garage, un texte par ville desservie (référencement local). */
export default async function GaragePres({ params }: { params: Promise<{ ville: string }> }) {
  const { ville } = await params
  const a = AREAS.find((x) => x.slug === ville)
  if (!a) notFound()
  const [s, services, vehicles] = await Promise.all([getSettings(), getServices(), getVehicles()])
  const utilitaires = vehicles.filter((v) => v.status === 'disponible' && v.category === 'utilitaires').slice(0, 3)
  const top = services.slice(0, 6)
  const others = AREAS.filter((x) => x.slug !== a.slug).slice(0, 6)
  return (
    <>
      <PageHero
        bg="/images/hero-utilitaires.webp"
        bgPos="center 55%"
        crumbs={[{ name: 'Le garage', url: '/a-propos' }, { name: `Près de ${a.name}`, url: `/garage/${a.slug}` }]}
        eyebrow={a.km ? `À ${a.km} km de ${a.name}` : 'À Milhaud'}
        title={`Votre garage utilitaires près de ${a.name}`}
        lead={`${a.blurb} Vente et reprise de véhicules d’occasion, entretien, mécanique et carrosserie toutes marques, avec un devis annoncé avant l’intervention.`}
      />

      <section className="wrap s6">
        <div className="split wide-left" style={{ alignItems: 'start' }}>
          <div className="stack prose">
            <h2 className="display h2">Pourquoi venir de {a.name} à Milhaud ?</h2>
            <p>
              Connect Auto est installé au {s.street}, {s.zip} {s.city}, {a.km ? `à ${a.km} km de ${a.name}` : 'au cœur de Milhaud'}. Le garage est spécialisé dans les
              utilitaires d’occasion (fourgons, camionnettes, plateaux, bennes) et entretient toutes les marques, voitures comme utilitaires.
            </p>
            <p>
              Artisans et entreprises de {a.name} : un véhicule immobilisé coûte cher. Le diagnostic est rapide, le prix est annoncé avant toute intervention,
              et vous pouvez déposer votre véhicule le matin sur rendez-vous.
            </p>
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              <Link href="/rendez-vous" className="btn btn-accent">Prendre rendez-vous <ArrowRight /></Link>
              <a href={telHref(s.phone)} className="btn"><Phone /> {s.phone}</a>
            </div>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <p className="eyebrow"><MapPin /> Itinéraire</p>
            <p><b>{s.street}</b><br />{s.zip} {s.city}</p>
            <p className="muted">{a.blurb}</p>
            {s.googleUrl && <a href={s.googleUrl} className="btn" target="_blank" rel="noopener">Ouvrir dans Google Maps</a>}
          </div>
        </div>
      </section>

      {utilitaires.length > 0 && (
        <section className="wrap s6">
          <div className="s6-head">
            <p className="eyebrow">Utilitaires d’occasion</p>
            <h2 className="display h2">Disponibles maintenant, à {a.km ? `${a.km} km` : 'Milhaud'}</h2>
          </div>
          <div className="rev6">{utilitaires.map((v) => <VehicleCard key={v.id} v={v} />)}</div>
          <p><Link href="/occasions/utilitaires" className="btn">Tous les utilitaires <ArrowRight /></Link></p>
        </section>
      )}

      <section className="wrap s6">
        <div className="s6-head">
          <p className="eyebrow">Atelier toutes marques</p>
          <h2 className="display h2">Nos services pour les habitants de {a.name}</h2>
        </div>
        <div className="svc-grid">{top.map((sv, i) => <ServiceCard key={sv.id} s={sv} images={s.images} i={i} />)}</div>
      </section>

      <section className="wrap s6">
        <div className="s6-head">
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="display h2">Avant de venir</h2>
        </div>
        <div className="faq" style={{ maxWidth: 860 }}>
          {GARAGE_FAQ.slice(0, 5).map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 24 }}>
          Nous accueillons aussi les clients de {others.map((o, i) => <span key={o.slug}>{i > 0 && ', '}<Link href={`/garage/${o.slug}`}>{o.name}</Link></span>)}.
        </p>
      </section>

      <JsonLd data={breadcrumbs([{ name: 'Le garage', url: '/a-propos' }, { name: `Près de ${a.name}`, url: `/garage/${a.slug}` }])} />
      <JsonLd data={faqSchema(GARAGE_FAQ.slice(0, 5))} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/garage/${a.slug}`, name: `Connect Auto près de ${a.name}`, about: { '@id': `${SITE_URL}/#garage` } }} />
    </>
  )
}
