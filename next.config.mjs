/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rnasuppliesuk.s3.eu-west-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
