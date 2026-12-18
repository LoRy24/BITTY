import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  devIndicators: false,
  serverExternalPackages: ["pg"],
  experimental: {
    authInterrupts: true,
    serverActions: { bodySizeLimit: "6mb" },
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...["scuola", "maestre", "carica"].map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
      {
        source: "/classe:classe([1-5]).html",
        destination: "/classi/:classe",
        permanent: true,
      },
      {
        source: "/classe:classe([1-5])_:materia([a-z]+).html",
        destination: "/classi/:classe/:materia",
        permanent: true,
      },
    ];
  },
};

export default config;
