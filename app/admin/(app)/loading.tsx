/** Squelette affiché pendant le chargement d’une page de l’espace garage. */
export default function AdminLoading() {
  return (
    <main className="adm-main" aria-busy="true" aria-label="Chargement…">
      <div style={{ display: 'grid', gap: 8 }}>
        <div className="sk" style={{ width: 120, height: 14 }} />
        <div className="sk" style={{ width: 260, height: 30 }} />
      </div>
      <div className="card flat">
        <div className="sk-rows">
          {[0, 1, 2, 3, 4].map((i) => (
            <div className="sk-row" key={i}>
              <div className="sk" style={{ width: 64, height: 48, flex: 'none' }} />
              <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                <div className="sk" style={{ width: `${55 - i * 6}%`, height: 14 }} />
                <div className="sk" style={{ width: `${35 + i * 4}%`, height: 12 }} />
              </div>
              <div className="sk" style={{ width: 70, height: 22 }} />
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="sk" style={{ width: 160, height: 18 }} />
        <div className="sk" style={{ width: '100%', height: 48 }} />
        <div className="sk" style={{ width: '100%', height: 48 }} />
      </div>
    </main>
  )
}
