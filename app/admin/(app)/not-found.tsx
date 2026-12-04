import Link from 'next/link'
import { ArrowLeft, Car, Inbox, SearchX } from 'lucide-react'

export default function AdminNotFound() {
  return (
    <main className="adm-main">
      <div className="card" style={{ justifyItems: 'start', gap: 10, padding: 26 }}>
        <span className="kpi-ic" style={{ background: 'var(--a-warn-bg)', color: 'var(--a-warn)' }}><SearchX /></span>
        <h1 style={{ margin: '6px 0 0' }}>Cette page n’existe pas (ou plus)</h1>
        <p className="hint" style={{ margin: 0, maxWidth: 520 }}>
          Le véhicule, la demande ou le document a peut-être été supprimé, ou l’adresse est incomplète. Rien n’a été perdu : repartez d’une des rubriques ci-dessous.
        </p>
        <div className="actions" style={{ marginTop: 8 }}>
          <Link href="/admin" className="b pri"><ArrowLeft /> Retour à l’accueil</Link>
          <Link href="/admin/vehicules" className="b"><Car /> Véhicules</Link>
          <Link href="/admin/demandes" className="b"><Inbox /> Demandes</Link>
        </div>
      </div>
    </main>
  )
}
