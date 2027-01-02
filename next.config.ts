import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Drawings and photographs seldom change: a day in the browser, a week while a new one is fetched
      ...["/hero/:path*", "/images/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
    ];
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
      // The studio page gave way to the biography
      ...["pt", "en"].flatMap((lang) =>
        ["estudio", "studio"].map((page) => ({
          source: `/${lang}/${page}`,
          destination: lang === "pt" ? "/pt/sobre" : "/en/about",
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
