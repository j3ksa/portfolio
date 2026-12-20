module.exports = {
  env: {
    OMDB_API_KEY: "d9835cc5",
  },
  async redirects() {
    return [
      {
        source: "/projects/multiplayer-defense",
        destination: "/projects/age-of-chess",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
    ],
  },
};
