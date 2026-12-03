import type { NextConfig } from 'next'

/** Le domaine officiel est actif : en production, l'ancienne adresse *.vercel.app et le www y renvoient (301). */
const primary = process.env.SITE_URL ? new URL(process.env.SITE_URL) : process.env.VERCEL_ENV === 'production' ? new URL('https://connectauto-utilitaire.com') : null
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
