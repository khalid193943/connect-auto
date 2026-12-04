'use client'
import { useEffect, useState } from 'react'

const KEY = 'ca_favs'
const EVT = 'ca:favs'

function read(): string[] {
  try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l.filter((x) => typeof x === 'string') : [] } catch { return [] }
}
function write(l: string[]) {
  try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, 50))) } catch { /* stockage indisponible */ }
  window.dispatchEvent(new Event(EVT))
}

/** Véhicules mis de côté par le visiteur, gardés sur son appareil (pas de compte). */
export function useFavs() {
  const [favs, setFavs] = useState<string[]>([])
  useEffect(() => {
    const sync = () => setFavs(read())
    sync()
    window.addEventListener(EVT, sync)
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener(EVT, sync); window.removeEventListener('storage', sync) }
  }, [])
  const toggle = (id: string) => { const l = read(); write(l.includes(id) ? l.filter((x) => x !== id) : [id, ...l]) }
  return { favs, has: (id: string) => favs.includes(id), toggle }
}
