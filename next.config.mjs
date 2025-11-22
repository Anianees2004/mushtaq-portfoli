/** @type {import('next').NextConfig} */
const nextConfig = {
  // Increase body size limit for Server Actions (50MB)
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  // For API routes in App Router, we handle this in the route itself
};

export default nextConfig;

