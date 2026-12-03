import type { NextConfig } from 'next'

/** Une fois le domaine officiel actif sur Vercel (variable SITE_URL renseignée), l'ancienne adresse *.vercel.app y renvoie. */
const primary = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
const legacyHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'connect-auto.vercel.app'

const nextConfig: NextConfig = {
  async redirects() {
    if (!primary || primary.host === legacyHost) return []
    return [
      { source: '/:path*', has: [{ type: 'host', value: legacyHost }], destination: `${primary.origin}/:path*`, permanent: true },
      { source: '/:path*', has: [{ type: 'host', value: `www.${primary.host}` }], destination: `${primary.origin}/:path*`, permanent: true },
    ]
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    serverActions: { bodySizeLimit: '2mb' },
  },
}

export default nextConfig
