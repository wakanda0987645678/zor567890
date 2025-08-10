const nextConfig = {
  /* config options here */
  experimental: {
    optimizePackageImports: ['@privy-io/react-auth'],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    return config
  },
}

export default nextConfig
