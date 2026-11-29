import { getSettings } from '@/lib/data'
import { HAS_BLOB } from '@/lib/store'
import { Back } from '@/components/admin/ui'
import { SlotUploader } from '@/components/admin/SlotUploader'
import { BrandMark } from '@/components/BrandMark'
import { BRAND_LIST } from '@/lib/brands'


export default async function Marques() {
  const s = await getSettings()
  const brands = BRAND_LIST
  const logos = s.brandLogos ?? {}
  return (
    <main className="adm-main">
      <Back href="/admin/site" label="Mon site" />
      <h1>Logos des marques</h1>
      <p className="sub">{brands.length} marques : carrousel « Toutes marques » et pastilles des services. Les logos officiels sont intégrés au site ; un fichier envoyé ici remplace celui d’une marque.</p>
      <p className="banner info" style={{ margin: 0 }}>
        Pour remplacer un logo, utilisez le fichier officiel de la marque (PNG ou SVG, carré de préférence). Il s’affiche sur la même pastille blanche que les autres.
      </p>
      {!HAS_BLOB && <p className="banner warn" style={{ margin: 0 }}>L’envoi de fichiers sera actif dès que le stockage sera branché sur Vercel.</p>}
      <div className="card flat">
        {brands.map((brand) => { const b = brand.name; return (
          <div key={b} className="slot-row">
            <div className="pv" style={{ background: '#fff', display: 'grid', placeItems: 'center', border: '1px solid var(--a-line, #e3e6ea)' }}>
              <BrandMark b={brand} src={logos[b]} className="adm-bm" />
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              <b style={{ fontSize: 15.5 }}>{b}</b>
              <SlotUploader slot={b} url={logos[b]} enabled={HAS_BLOB} brand />
            </div>
          </div>
        ) })}
      </div>
    </main>
  )
}
