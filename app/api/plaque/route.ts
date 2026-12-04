import { NextResponse } from 'next/server'
import { lookupPlate, plateLookupEnabled } from '@/lib/plate'

export const dynamic = 'force-dynamic'

/** Limite simple par adresse : 12 recherches par heure (le fournisseur facture à la requête). */
const hits = new Map<string, number[]>()
function allowed(ip: string) {
  const now = Date.now()
  const l = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000)
  if (l.length >= 12) return false
  l.push(now)
  hits.set(ip, l)
  if (hits.size > 5000) hits.clear()
  return true
}

/** Reprise : le visiteur tape sa plaque, on lui renvoie juste de quoi pré-remplir le formulaire (pas de VIN, pas de données sensibles). */
export async function GET(req: Request) {
  if (!plateLookupEnabled()) return NextResponse.json({ ok: false, msg: 'Indisponible pour le moment.' }, { status: 501 })
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local'
  if (!allowed(ip)) return NextResponse.json({ ok: false, msg: 'Trop de recherches : réessayez dans une heure, ou remplissez le formulaire à la main.' }, { status: 429 })
  const immat = new URL(req.url).searchParams.get('immat') ?? ''
  const r = await lookupPlate(immat.slice(0, 20))
  if (!r.ok) return NextResponse.json({ ok: false, msg: r.msg }, { status: r.code === 'format' ? 400 : r.code === 'notfound' ? 404 : 502 })
  const i = r.info
  return NextResponse.json({ ok: true, info: { plate: i.plate, brand: i.brand, model: i.model, version: i.version, year: i.year, fuel: i.fuel, gearbox: i.gearbox, power: i.power, category: i.category } })
}
