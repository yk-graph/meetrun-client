/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'meetrun.s3.ap-northeast-1.amazonaws.com',
      },
    ],
  },
  reactStrictMode: false,
}

module.exports = nextConfig
