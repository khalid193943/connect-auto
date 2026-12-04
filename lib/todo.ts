import type { Doc, Lead, Vehicle } from './types'

export type Todo = {
  key: string
  /** hot = à faire maintenant · warm = cette semaine · cool = bon à savoir */
  level: 'hot' | 'warm' | 'cool'
  icon: 'inbox' | 'calendar' | 'camera' | 'clock' | 'file' | 'euro'
  title: string
  sub: string
  href: string
  /** rubrique nécessaire pour voir la ligne */
  perm: 'demandes' | 'vehicules' | 'documents'
}

const DAY = 86_400_000
/** Date du jour à Paris, au format AAAA-MM-JJ (même format que le champ « date » des demandes de RDV). */
export function todayParis(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}
const pl = (n: number, one: string, many: string) => (n > 1 ? many : one)

/** Construit la liste « À faire aujourd’hui » de l’accueil, du plus urgent au moins urgent. */
export function buildTodos(vehicles: Vehicle[], leads: Lead[], docs: Doc[], now = new Date()): Todo[] {
  const t = now.getTime()
  const today = todayParis(now)
  const out: Todo[] = []

  // RDV du jour
  const rdv = leads.filter((l) => l.type === 'rdv' && l.status !== 'traitee' && l.fields?.date === today)
  for (const l of rdv) {
    out.push({
      key: `rdv-${l.id}`, level: 'hot', icon: 'calendar', perm: 'demandes',
      title: `Rendez-vous aujourd’hui : ${l.name}`,
      sub: [l.fields?.vehicule, l.fields?.prestations, l.fields?.moment].filter(Boolean).join(' · ') || 'Voir la demande',
      href: `/admin/demandes/${l.id}`,
    })
  }

  // Demandes sans réponse
  const fresh = leads.filter((l) => l.status === 'nouvelle')
  const late = fresh.filter((l) => t - Date.parse(l.createdAt) > DAY)
  if (late.length) out.push({
    key: 'late', level: 'hot', icon: 'inbox', perm: 'demandes',
    title: `${late.length} ${pl(late.length, 'demande attend', 'demandes attendent')} depuis plus d’un jour`,
    sub: late.slice(0, 3).map((l) => l.name).join(', ') + (late.length > 3 ? '…' : '') + ' · Un appel rapide suffit souvent',
    href: '/admin/demandes',
  })
  const recent = fresh.length - late.length
  if (recent) out.push({
    key: 'fresh', level: 'warm', icon: 'inbox', perm: 'demandes',
    title: `${recent} ${pl(recent, 'nouvelle demande', 'nouvelles demandes')} à traiter`,
    sub: 'Arrivées depuis hier',
    href: '/admin/demandes',
  })

  // Factures en retard (échéance passée, ou émises depuis plus de 30 jours)
  const overdue = docs.filter((d) => d.type === 'facture' && d.status === 'emise' && ((d.dueDate && d.dueDate < today) || (!d.dueDate && t - Date.parse(d.date) > 30 * DAY)))
  if (overdue.length) out.push({
    key: 'overdue', level: 'hot', icon: 'euro', perm: 'documents',
    title: `${overdue.length} ${pl(overdue.length, 'facture en retard', 'factures en retard')} de paiement`,
    sub: overdue.slice(0, 3).map((d) => `${d.number} · ${d.client.name}`).join(', '),
    href: '/admin/documents?f=apayer',
  })

  // Devis envoyés sans réponse depuis 7 jours
  const quotes = docs.filter((d) => d.type === 'devis' && d.status === 'envoye' && t - Date.parse(d.date) > 7 * DAY)
  if (quotes.length) out.push({
    key: 'quotes', level: 'warm', icon: 'file', perm: 'documents',
    title: `${quotes.length} ${pl(quotes.length, 'devis sans réponse', 'devis sans réponse')} à relancer`,
    sub: quotes.slice(0, 3).map((d) => `${d.number} · ${d.client.name}`).join(', '),
    href: '/admin/documents?f=devis',
  })

  // Véhicules en vente sans photo
  const noPhoto = vehicles.filter((v) => v.status === 'disponible' && v.visible && v.photos.length === 0)
  if (noPhoto.length) out.push({
    key: 'nophoto', level: 'warm', icon: 'camera', perm: 'vehicules',
    title: `${noPhoto.length} ${pl(noPhoto.length, 'véhicule en vente sans photo', 'véhicules en vente sans photo')}`,
    sub: 'Une annonce sans photo n’attire personne · ' + noPhoto.slice(0, 3).map((v) => `${v.brand} ${v.model}`).join(', ') + (noPhoto.length > 3 ? '…' : ''),
    href: '/admin/vehicules?f=sansphoto',
  })

  // Véhicules en ligne depuis plus de 60 jours
  const old = vehicles.filter((v) => v.status === 'disponible' && t - Date.parse(v.createdAt) > 60 * DAY)
  if (old.length) out.push({
    key: 'old', level: 'cool', icon: 'clock', perm: 'vehicules',
    title: `${old.length} ${pl(old.length, 'véhicule en ligne', 'véhicules en ligne')} depuis plus de 60 jours`,
    sub: 'Baisser le prix, refaire les photos ou vérifier qu’il est toujours en stock',
    href: '/admin/vehicules?f=anciens',
  })

  // Clients en attente d’un véhicule (alertes stock) : à rappeler quand quelque chose rentre
  const alerts = leads.filter((l) => l.type === 'alerte' && l.status !== 'traitee')
  if (alerts.length) out.push({
    key: 'alerts', level: 'cool', icon: 'inbox', perm: 'demandes',
    title: `${alerts.length} ${pl(alerts.length, 'client attend', 'clients attendent')} un véhicule`,
    sub: alerts.slice(0, 3).map((l) => l.fields?.['Véhicule recherché'] || l.name).join(', ') + ' · À rappeler dès qu’un véhicule correspond',
    href: '/admin/demandes?f=alerte',
  })

  const rank = { hot: 0, warm: 1, cool: 2 }
  return out.sort((a, b) => rank[a.level] - rank[b.level])
}
