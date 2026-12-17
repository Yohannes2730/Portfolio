
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['10.194.117.100'],

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },
}

export default nextConfig

