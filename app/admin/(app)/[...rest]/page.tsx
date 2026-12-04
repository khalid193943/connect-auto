import { notFound } from 'next/navigation'

/** Toute adresse /admin/… inconnue tombe sur la page « introuvable » de l’espace garage (et non celle du site public). */
export default function AdminCatchAll() {
  notFound()
}
