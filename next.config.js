/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['picsum.photos', 'storage.googleapis.com'],
  },
}

module.exports = nextConfig
