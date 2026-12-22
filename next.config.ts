import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    const removedRoutes = [
      "/work",
      "/work/:slug",
      "/about",
      "/legal",
      "/terms",
      "/cookies",
    ];

    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "ursoparvo.com" }],
        destination: "https://ursoparvo.studio/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.ursoparvo.com" }],
        destination: "https://ursoparvo.studio/:path*",
        permanent: true,
      },
      ...removedRoutes.map((source) => ({
        source,
        destination: "/pt",
        permanent: true,
      })),
      { source: "/privacy", destination: "/pt/privacidade", permanent: false },
      { source: "/", destination: "/pt", permanent: true },
      // Section pages folded into the home
      { source: "/pt/produto", destination: "/pt", permanent: true },
      { source: "/pt/grafico", destination: "/pt", permanent: true },
      { source: "/en/product", destination: "/en", permanent: true },
      { source: "/en/graphic", destination: "/en", permanent: true },
      { source: "/pt/studio", destination: "/pt/estudio", permanent: true },
      { source: "/en/estudio", destination: "/en/studio", permanent: true },
      { source: "/pt/project", destination: "/pt/projecto", permanent: true },
      { source: "/en/projecto", destination: "/en/project", permanent: true },
      {
        source: "/pt/work/carpool",
        destination: "/pt/trabalho/carpool",
        permanent: true,
      },
      {
        source: "/en/trabalho/carpool",
        destination: "/en/work/carpool",
        permanent: true,
      },
      // The Buyon case grew into the Spotside one
      {
        source: "/pt/trabalho/buyon",
        destination: "/pt/trabalho/spotside",
        permanent: true,
      },
      {
        source: "/en/work/buyon",
        destination: "/en/work/spotside",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
