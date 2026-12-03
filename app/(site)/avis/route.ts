import { redirect } from 'next/navigation'
import { getSettings } from '@/lib/data'
import { GOOGLE_REVIEW_URL } from '@/lib/geo'

export const dynamic = 'force-dynamic'

/** /avis : adresse courte imprimée sur les cartes « Votre avis compte » → page « Écrire un avis » Google (réglable dans l’admin, Textes). */
export async function GET() {
  const s = await getSettings()
  redirect(s.googleReviewUrl || GOOGLE_REVIEW_URL || s.googleUrl)
}
