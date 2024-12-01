/** @type {import('next').NextConfig} */
const nextConfig = {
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
  output: 'standalone', // default is 'server'
}

export default nextConfig
