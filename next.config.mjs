/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // Avoids a duplicate-React-context build error from Sanity Studio's
  // dependency graph during Next's server build step.
  experimental: {
    esmExternals: "loose",
  },
};

export default nextConfig;
