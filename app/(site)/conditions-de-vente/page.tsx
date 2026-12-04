import type { Metadata } from 'next'
import Link from 'next/link'
import { getSettings } from '@/lib/data'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Conditions générales de vente',
  description: 'Conditions de vente des véhicules d’occasion et des prestations d’atelier de Connect Auto, Milhaud : prix, commande, garantie légale, reprise, paiement, médiation.',
  alternates: { canonical: '/conditions-de-vente' },
}

export default async function CGV() {
  const s = await getSettings()
  const L = s.legal
  return (
    <>
      <PageHero crumbs={[{ name: 'Conditions de vente', url: '/conditions-de-vente' }]} eyebrow="Informations légales" title="Conditions" accent="générales de vente" lead="Ce que vous achetez, ce que nous garantissons, et comment ça se passe si quelque chose ne va pas. En clair." />
      <section className="section tight wrap">
        <div className="prose cgv">
          <p className="muted small">Version en vigueur au {new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })}. {L.company}, {s.street}, {s.zip} {s.city} · SIRET {L.siret} · {L.rcs}.</p>

          <h2>1. Champ d’application</h2>
          <p>Les présentes conditions s’appliquent à toute vente de véhicule d’occasion et à toute prestation d’entretien ou de réparation réalisée par {L.company} (« le garage ») au profit d’un client particulier ou professionnel. Toute commande vaut acceptation de ces conditions. Les annonces du site sont une invitation à prendre contact : elles n’ont pas valeur d’offre ferme et la disponibilité est confirmée par le garage.</p>

          <h2>2. Prix</h2>
          <p>Les prix des véhicules sont indiqués en euros, toutes taxes comprises (TTC). Lorsqu’un véhicule est vendu avec TVA récupérable, le prix hors taxes est également affiché ; la TVA est alors mentionnée distinctement sur la facture. Les prix s’entendent véhicule disponible au garage, hors frais d’immatriculation (carte grise), de livraison éventuelle et d’options demandées par le client. Les mensualités affichées sur le site sont des simulations indicatives, hors assurance, qui ne constituent pas une offre de crédit.</p>
          <p>Pour l’atelier, un devis écrit est remis avant toute intervention supérieure à 150 € TTC ou à la demande du client. Le devis est gratuit, sauf démontage nécessaire au diagnostic, auquel cas le coût est annoncé à l’avance. Aucun travail supplémentaire n’est facturé sans l’accord préalable du client.</p>

          <h2>3. Commande d’un véhicule et acompte</h2>
          <p>La réservation d’un véhicule est formalisée par un bon de commande signé, précisant le véhicule (marque, modèle, immatriculation, kilométrage au compteur), le prix, l’éventuelle reprise et la date de livraison prévue. Un acompte peut être demandé ; il est déduit du prix. En cas d’annulation par le client sans motif légitime, l’acompte reste acquis au garage ; en cas d’annulation par le garage, l’acompte est restitué au double, conformément à l’article L.214-1 du Code de la consommation.</p>

          <h2>4. Livraison et transfert de propriété</h2>
          <p>Le véhicule est remis au garage, après paiement intégral du prix, avec son certificat d’immatriculation barré et daté (ou le code de cession), le procès-verbal de contrôle technique de moins de six mois pour les véhicules qui y sont soumis, le certificat de situation administrative (non-gage) et les clés. Le transfert de propriété et des risques intervient à la remise des clés. Le garage peut, à la demande du client, effectuer les démarches d’immatriculation (prestation facturée selon le tarif en vigueur, taxes régionales en sus).</p>

          <h2>5. État du véhicule et contrôle</h2>
          <p>Chaque véhicule d’occasion est contrôlé et préparé dans notre atelier avant la vente. Le kilométrage indiqué est celui relevé au compteur ; lorsqu’il est non garanti, la mention figure sur le bon de commande. Le client est invité à examiner et essayer le véhicule avant la commande. Les équipements listés sur l’annonce sont ceux constatés au moment de la mise en ligne.</p>

          <h2>6. Garanties</h2>
          <h3>6.1 Garantie légale de conformité (clients consommateurs)</h3>
          <p>Le consommateur dispose d’un délai de <strong>deux ans</strong> à compter de la délivrance du véhicule pour agir au titre de la garantie légale de conformité (articles L.217-3 et suivants du Code de la consommation). Pendant les <strong>douze premiers mois</strong>, les défauts qui apparaissent sont présumés exister au jour de la délivrance, sauf preuve contraire. Le consommateur peut choisir entre la réparation et le remplacement, dans les conditions prévues par la loi ; à défaut, il peut obtenir une réduction du prix ou la résolution de la vente. Cette garantie s’applique indépendamment de toute garantie commerciale et est gratuite.</p>
          <h3>6.2 Garantie des vices cachés</h3>
          <p>Tout acheteur bénéficie de la garantie des vices cachés (articles 1641 à 1649 du Code civil) : il peut agir dans un délai de deux ans à compter de la découverte du vice et choisir entre la résolution de la vente ou une réduction du prix.</p>
          <h3>6.3 Garantie commerciale</h3>
          <p>Lorsqu’une garantie commerciale (mécanique) est proposée, ses conditions, sa durée, son étendue et les exclusions figurent dans un document distinct remis avec le bon de commande. Elle s’ajoute aux garanties légales et ne les remplace pas.</p>
          <h3>6.4 Exclusions usuelles</h3>
          <p>Ne relèvent pas des garanties l’usure normale des pièces consommables (pneus, plaquettes, disques, embrayage, batterie, balais, ampoules), les défauts d’entretien postérieurs à la vente, les dommages dus à un accident, un usage anormal ou une intervention extérieure au garage, sauf si le défaut existait au jour de la délivrance.</p>

          <h2>7. Reprise d’un véhicule</h2>
          <p>Le prix de reprise proposé à distance (téléphone, formulaire, WhatsApp) est une première estimation. Il est confirmé après examen du véhicule au garage, sur la base de son état réel, de son kilométrage, de son historique d’entretien et de la présence des documents (carte grise au nom du vendeur, pièce d’identité, contrôle technique en cours de validité le cas échéant, doubles des clés). Le garage prend en charge le certificat de cession et la déclaration en ligne.</p>

          <h2>8. Prestations d’atelier</h2>
          <p>Les travaux sont réalisés conformément au devis accepté, dans les règles de l’art, avec des pièces neuves d’origine ou de qualité équivalente, ou d’occasion avec l’accord du client. Les pièces remplacées sont tenues à disposition du client pendant huit jours. Le délai indiqué est donné à titre indicatif et peut varier selon la disponibilité des pièces ; le client en est informé. Les interventions sont garanties <strong>un an</strong> pièces et main-d’œuvre, hors consommables, sans préjudice des garanties légales. Tout véhicule non repris dans les quinze jours suivant l’avis de fin de travaux peut donner lieu à des frais de gardiennage annoncés au client.</p>

          <h2>9. Paiement</h2>
          <p>Le paiement est exigible à la livraison du véhicule ou à la restitution du véhicule réparé, par carte bancaire, virement ou espèces dans la limite légale (1 000 € pour les particuliers résidant en France). Le garage conserve le véhicule jusqu’au paiement complet. Pour les professionnels, tout retard de paiement entraîne de plein droit des pénalités au taux de trois fois l’intérêt légal et une indemnité forfaitaire de recouvrement de 40 € (article L.441-10 du Code de commerce).</p>

          <h2>10. Rendez-vous et annulation</h2>
          <p>Les demandes de rendez-vous effectuées sur le site sont confirmées par le garage par téléphone ou message. Un rendez-vous peut être annulé ou déplacé sans frais jusqu’à la veille.</p>

          <h2>11. Données personnelles</h2>
          <p>Les informations recueillies par les formulaires servent uniquement à traiter votre demande et, le cas échéant, à établir les documents de vente. Elles ne sont ni vendues ni cédées. Voir notre <Link href="/confidentialite">politique de confidentialité</Link> pour vos droits d’accès, de rectification et de suppression.</p>

          <h2>12. Réclamations et médiation</h2>
          <p>Toute réclamation est à adresser au garage, de préférence par écrit ({s.email || s.street + ', ' + s.zip + ' ' + s.city}), qui s’engage à y répondre dans les meilleurs délais. Si aucune solution n’est trouvée, le client consommateur peut saisir gratuitement le médiateur de la consommation{L.mediatorName ? <> : <strong>{L.mediatorName}</strong>{L.mediatorUrl ? <> (<a href={L.mediatorUrl} target="_blank" rel="noopener noreferrer">{L.mediatorUrl.replace(/^https?:\/\//, '')}</a>)</> : null}{L.mediatorAddress ? `, ${L.mediatorAddress}` : ''}</> : ' dont les coordonnées figurent dans nos mentions légales'}, dans un délai d’un an à compter de la réclamation écrite.</p>

          <h2>13. Droit applicable</h2>
          <p>Les présentes conditions sont soumises au droit français. À défaut d’accord amiable, les tribunaux compétents sont ceux du ressort du siège du garage, sous réserve des règles protectrices applicables aux consommateurs.</p>
        </div>
      </section>
    </>
  )
}
