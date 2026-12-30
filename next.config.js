/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: { qualities: [75, 90] }, // 90: the photo on /about, whose plain wall shows the blocks at 75
  async redirects() {
    return [
      {
        source: '/services',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
