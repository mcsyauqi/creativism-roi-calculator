/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "creativism.id",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
