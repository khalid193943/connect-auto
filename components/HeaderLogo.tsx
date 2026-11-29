/** Logo de l’en-tête : les deux fichiers officiels (fond clair / fond sombre), permutés avec le thème du site. */
export function HeaderLogo() {
  return (
    <span className="hlogo" role="img" aria-label="Connect Auto, spécialiste des utilitaires">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hl-clair" src="/brand/logo-entete-fond-clair.png" alt="" width={900} height={377} decoding="async" fetchPriority="high" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hl-sombre" src="/brand/logo-entete-fond-sombre.png" alt="" width={900} height={374} decoding="async" fetchPriority="high" draggable={false} />
    </span>
  )
}
