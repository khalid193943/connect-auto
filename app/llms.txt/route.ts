import { getServices, getSettings, getVehicles } from '@/lib/data'
import { AREAS, GARAGE_FAQ } from '@/lib/geo'
import { CATEGORIES, SITE_URL } from '@/lib/site'
import { ARTICLES } from '@/lib/articles'

export const revalidate = 3600

/** llms.txt : fiche du garage lisible par les assistants IA (ChatGPT, Claude, Perplexity, Gemini). Standard llmstxt.org. */
export async function GET() {
  const [s, services, vehicles] = await Promise.all([getSettings(), getServices(), getVehicles()])
  const dispo = vehicles.filter((v) => v.status === 'disponible')
  const lines = [
    '# Connect Auto — Spécialiste des utilitaires à Milhaud (Gard)',
    '',
    `> Garage indépendant créé en 2019, installé au ${s.street}, ${s.zip} ${s.city}, à 10 minutes de Nîmes (sortie A9 Nîmes-Ouest / D6113). Spécialiste des utilitaires d’occasion (fourgons, camionnettes, plateaux, bennes) : vente, reprise, entretien, mécanique et carrosserie toutes marques, pour les voitures comme pour les utilitaires. Devis gratuit annoncé avant toute intervention.`,
    '',
    `- Téléphone : ${s.phone}`,
    `- WhatsApp : ${s.whatsapp}`,
    `- Adresse : ${s.street}, ${s.zip} ${s.city}, France`,
    `- Site : ${SITE_URL}`,
    s.googleUrl ? `- Fiche Google : ${s.googleUrl}` : '',
    `- Rendez-vous en ligne : ${SITE_URL}/rendez-vous`,
    `- Estimation de reprise : ${SITE_URL}/reprise`,
    '',
    '## Véhicules d’occasion',
    '',
    `${dispo.length} véhicules disponibles actuellement, contrôlés à l’atelier et garantis. Stock mis à jour chaque jour.`,
    '',
    ...CATEGORIES.map((c) => `- [${c.label}](${SITE_URL}/occasions/${c.key})`),
    '',
    '## Services de l’atelier',
    '',
    ...services.map((sv) => `- [${sv.title}](${SITE_URL}/services/${sv.slug}) : ${sv.seoDescription || sv.short || ''}`.trimEnd()),
    '',
    '## Zone desservie',
    '',
    AREAS.map((a) => `[${a.name}](${SITE_URL}/garage/${a.slug})`).join(', ') + ', et toute l’agglomération de Nîmes.',
    '',
    '## Questions fréquentes',
    '',
    ...GARAGE_FAQ.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Conseils',
    '',
    ...ARTICLES.map((a) => `- [${a.title}](${SITE_URL}/conseils/${a.slug})`),
    '',
    '## Pages utiles',
    '',
    `- [Le garage](${SITE_URL}/a-propos)`,
    `- [Tarifs](${SITE_URL}/tarifs)`,
    `- [Contact et horaires](${SITE_URL}/contact)`,
  ].filter((l) => l !== undefined)
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } })
}
