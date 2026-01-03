import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',

  // Variables de entorno
  env: {
    BETTER_AUTH_SECRET: process.env.LAB_BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.LAB_BETTER_AUTH_URL,
    NEXT_PUBLIC_APP_URL: process.env.LAB_NEXT_PUBLIC_APP_URL,
    DATABASE_URL: process.env.LAB_DATABASE_URL,
  },
}

export default nextConfig
