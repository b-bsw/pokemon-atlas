import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    reactCompiler: true,
    images: {
        minimumCacheTTL: 7 * 24 * 60 * 60,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'raw.githubusercontent.com',
                port: '',
                pathname: '/PokeAPI/sprites/master/sprites/**',
                search: '',
            },
        ],
    },
}

export default nextConfig
