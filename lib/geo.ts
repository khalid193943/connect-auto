/** Référencement local (SEO) et visibilité dans les assistants IA (GEO) : villes desservies, FAQ du garage, coordonnées. */

/** Coordonnées GPS de la fiche Google « Connect auto », 1520 route de Nîmes, 30540 Milhaud. */
export const GEO = { latitude: 43.8018316, longitude: 4.3188165 }

/** Identifiant Google du lieu (fiche « Connect auto », Milhaud) : sert au lien Maps et au lien « Écrire un avis ». */
export const GOOGLE_PLACE_ID = 'ChIJ-5Xz7h4stBIRoYqVCOGmMJI'
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`
export const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`

/** Villes et quartiers desservis autour de Milhaud (ordre : distance). Utilisés pour les pages « près de chez vous » et les données structurées. */
export const AREAS: { slug: string; name: string; km: number; blurb: string }[] = [
  { slug: 'milhaud', name: 'Milhaud', km: 0, blurb: 'Le garage est à Milhaud même, route de Nîmes, à côté de l’échangeur de l’A9.' },
  { slug: 'nimes', name: 'Nîmes', km: 10, blurb: '10 minutes depuis le centre de Nîmes par la route de Montpellier (D6113).' },
  { slug: 'bernis', name: 'Bernis', km: 3, blurb: 'À 3 km, sur la même route : le garage le plus proche pour les utilitaires.' },
  { slug: 'aubord', name: 'Aubord', km: 4, blurb: '5 minutes depuis Aubord par la D14.' },
  { slug: 'caveirac', name: 'Caveirac', km: 6, blurb: '8 minutes depuis Caveirac et la Vaunage.' },
  { slug: 'uchaud', name: 'Uchaud', km: 5, blurb: '6 minutes depuis Uchaud par la D6113.' },
  { slug: 'vergeze', name: 'Vergèze', km: 10, blurb: '12 minutes depuis Vergèze et Codognan.' },
  { slug: 'generac', name: 'Générac', km: 8, blurb: '10 minutes depuis Générac par la D13.' },
  { slug: 'vauvert', name: 'Vauvert', km: 14, blurb: '15 minutes depuis Vauvert et la Petite Camargue.' },
  { slug: 'lunel', name: 'Lunel', km: 22, blurb: '20 minutes depuis Lunel par l’A9 ou la D6113.' },
]

/** Questions que les clients posent le plus (affichées sur la page À propos, et lues par Google et les assistants IA). */
export const GARAGE_FAQ: { q: string; a: string }[] = [
  { q: 'Où se trouve Connect Auto ?', a: 'Au 1520 route de Nîmes, 30540 Milhaud, dans le Gard, à 10 minutes de Nîmes par la D6113 et à côté de l’échangeur de l’A9. Parking devant le garage.' },
  { q: 'Connect Auto est-il spécialisé dans les utilitaires ?', a: 'Oui. Connect Auto est spécialiste des utilitaires d’occasion (fourgons, camionnettes, plateaux, bennes) : vente, reprise, entretien et carrosserie. Le garage s’occupe aussi des voitures, camions et motos.' },
  { q: 'Reprenez-vous mon véhicule ?', a: 'Oui, Connect Auto reprend votre véhicule, voiture ou utilitaire, avec ou sans achat. L’estimation se fait en ligne sur la page Reprise ou sur place, et l’offre est ferme.' },
  { q: 'Entretenez-vous toutes les marques ?', a: 'Oui : Renault, Peugeot, Citroën, Fiat, Ford, Mercedes, Volkswagen, Iveco, Toyota et toutes les autres marques, voitures comme utilitaires. Le devis est gratuit et annoncé avant l’intervention.' },
  { q: 'Comment prendre rendez-vous ?', a: 'En une minute sur la page Rendez-vous du site, par téléphone au 04 66 27 03 64 ou sur WhatsApp au 06 08 50 39 91. Le garage rappelle pour confirmer le créneau.' },
  { q: 'Quels sont les horaires ?', a: 'Du lundi au vendredi de 8h30 à 18h et le samedi de 8h30 à 15h (fermé le dimanche). Les horaires à jour sont affichés en bas de chaque page du site et sur la fiche Google.' },
  { q: 'Les véhicules d’occasion sont-ils garantis ?', a: 'Chaque véhicule est contrôlé à l’atelier avant la mise en vente et vendu avec une garantie ; les détails (durée, couverture) sont précisés sur chaque annonce et sur le bon de commande.' },
  { q: 'Faites-vous les cartes grises ?', a: 'Oui, Connect Auto s’occupe des démarches de carte grise (immatriculation, changement de titulaire) pour les véhicules vendus et pour les clients de l’atelier.' },
]

export const faqSchema = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
