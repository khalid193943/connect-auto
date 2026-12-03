'use client'
import Script from 'next/script'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const KEY = 'ca_consent'           // 'granted' | 'denied' + date
const MONTHS = 6

type Choice = 'granted' | 'denied' | null

function read(): Choice {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const { v, t } = JSON.parse(raw)
    if (Date.now() - t > MONTHS * 30 * 864e5) return null   // on redemande après 6 mois
    return v
  } catch { return null }
}
function write(v: 'granted' | 'denied') {
  try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })) } catch {}
  window.dispatchEvent(new Event('ca-consent'))
}

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }

/**
 * Mesure d’audience Google Analytics 4, conforme CNIL : rien n’est chargé avant un « Accepter » explicite,
 * « Refuser » est aussi simple qu’accepter, le choix est gardé 6 mois et modifiable depuis la page Confidentialité.
 */
export function Analytics({ id }: { id: string }) {
  const [choice, setChoice] = useState<Choice | 'pending'>('pending')
  const path = usePathname()

  useEffect(() => {
    const sync = () => setChoice(read())
    sync()
    window.addEventListener('ca-consent', sync)
    return () => window.removeEventListener('ca-consent', sync)
  }, [])

  // page vue à chaque navigation (l’app ne recharge pas la page)
  useEffect(() => {
    if (choice === 'granted' && window.gtag) window.gtag('event', 'page_view', { page_path: path })
  }, [path, choice])

  if (!id) return null
  const onAdmin = path?.startsWith('/admin')
  return (
    <>
      {choice === 'granted' && !onAdmin && (
        <>
          <Script id="ga-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);} window.gtag = gtag;
            gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
            gtag('js', new Date());
            gtag('config', '${id}', { anonymize_ip: true, send_page_view: false });
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
        </>
      )}
      {choice === null && !onAdmin && (
        <div className="consent" role="dialog" aria-live="polite" aria-label="Cookies de mesure d’audience">
          <p>
            <b>Un cookie, pas plus.</b> Nous aimerions mesurer la fréquentation du site (Google Analytics) pour l’améliorer. Aucune publicité.
            {' '}<a href="/confidentialite">En savoir plus</a>
          </p>
          <div className="consent-btns">
            <button type="button" className="btn btn-ghost" onClick={() => write('denied')}>Refuser</button>
            <button type="button" className="btn btn-accent" onClick={() => write('granted')}>Accepter</button>
          </div>
        </div>
      )}
    </>
  )
}

/** Lien « modifier mon choix » (page Confidentialité). */
export function ConsentReset() {
  return (
    <button type="button" className="consent-reset" onClick={() => { try { localStorage.removeItem(KEY) } catch {}; window.dispatchEvent(new Event('ca-consent')) }}>
      modifier mon choix
    </button>
  )
}
