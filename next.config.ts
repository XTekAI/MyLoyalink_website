import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {ignoreBuildErrors: false},
  transpilePackages: ['motion'],
  // Inline CSS in <head>: removes the render-blocking stylesheet request (LCP is the hero H1).
  experimental: {inlineCss: true, globalNotFound: true},
  async redirects() {
    // Old production URLs that changed slug.
    return [{source: '/es/about', destination: '/es/nosotros', permanent: true}];
  },
};

export default nextConfig;
