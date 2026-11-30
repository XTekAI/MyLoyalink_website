import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {ignoreBuildErrors: false},
  transpilePackages: ['motion'],
  async redirects() {
    // Old production URLs that changed slug.
    return [{source: '/es/about', destination: '/es/nosotros', permanent: true}];
  },
};

export default nextConfig;
