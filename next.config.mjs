/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/pokequest",
        destination: "https://pokequest-amber.vercel.app",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
