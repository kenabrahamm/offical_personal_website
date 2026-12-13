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
  async rewrites() {
    // Engagement party trivia (separate Vercel project "goose-party", basePath /party)
    return [
      { source: "/party", destination: "https://goose-party-sand.vercel.app/party" },
      { source: "/party/:path*", destination: "https://goose-party-sand.vercel.app/party/:path*" },
    ];
  },
};

export default nextConfig;
