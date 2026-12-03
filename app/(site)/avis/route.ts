import { redirect } from 'next/navigation'
import { getSettings } from '@/lib/data'

export const dynamic = 'force-dynamic'

/** /avis : adresse courte imprimée sur les cartes « Votre avis compte » → page « Écrire un avis » Google (réglable dans l’admin, Textes). */
export async function GET() {
  const s = await getSettings()
  redirect(s.googleReviewUrl || s.googleUrl)
}
