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
      // The studio page became a part of the home
      ...["pt", "en"].flatMap((lang) =>
        ["estudio", "studio"].map((page) => ({
          source: `/${lang}/${page}`,
          destination: `/${lang}#studio`,
          permanent: true,
        })),
      ),
      { source: "/pt/project", destination: "/pt", permanent: true },
      { source: "/en/projecto", destination: "/en", permanent: true },
      // The enquiry form gave way to an email link
      { source: "/pt/projecto", destination: "/pt", permanent: true },
      { source: "/en/project", destination: "/en", permanent: true },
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
    ];
  },
};

export default nextConfig;
