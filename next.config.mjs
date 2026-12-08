/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/learn", destination: "/study", permanent: true },
      { source: "/learn/:path*", destination: "/study", permanent: true },
    ];
  },
};
export default nextConfig;
