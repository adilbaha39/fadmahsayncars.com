import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Canonical host: apex -> www
      { source: "/:path*", has: [{ type: "host", value: "fadmahsayncars.com" }], destination: "https://www.fadmahsayncars.com/:path*", permanent: true },
      // Cities
      { source: "/en/location-voiture-marrakech", destination: "/en/car-rental-marrakech", permanent: true },
      { source: "/es/location-voiture-marrakech", destination: "/es/alquiler-coche-marrakech", permanent: true },
      { source: "/ar/location-voiture-marrakech", destination: "/ar/kiraa-sayyarat-marrakech", permanent: true },
      { source: "/en/location-voiture-merzouga", destination: "/en/car-rental-merzouga", permanent: true },
      { source: "/es/location-voiture-merzouga", destination: "/es/alquiler-coche-merzouga", permanent: true },
      { source: "/ar/location-voiture-merzouga", destination: "/ar/kiraa-sayyarat-merzouga", permanent: true },
      { source: "/en/location-voiture-errachidia", destination: "/en/car-rental-errachidia", permanent: true },
      { source: "/es/location-voiture-errachidia", destination: "/es/alquiler-coche-errachidia", permanent: true },
      { source: "/ar/location-voiture-errachidia", destination: "/ar/kiraa-sayyarat-errachidia", permanent: true },
      // One-way
      { source: "/en/location-voiture-aller-simple", destination: "/en/one-way-car-rental", permanent: true },
      { source: "/es/location-voiture-aller-simple", destination: "/es/alquiler-coche-solo-ida", permanent: true },
      { source: "/ar/location-voiture-aller-simple", destination: "/ar/kiraa-ittijah-wahid", permanent: true },
      // FAQ
      { source: "/en/faq", destination: "/en/car-rental-faq", permanent: true },
      { source: "/es/faq", destination: "/es/preguntas-frecuentes-alquiler", permanent: true },
      { source: "/ar/faq", destination: "/ar/asila-kiraa", permanent: true },
      // Conditions
      { source: "/en/conditions", destination: "/en/rental-terms", permanent: true },
      { source: "/es/conditions", destination: "/es/condiciones-alquiler", permanent: true },
      { source: "/ar/conditions", destination: "/ar/shurut-kiraa", permanent: true },
      // Contact
      { source: "/en/contact", destination: "/en/contact-car-rental", permanent: true },
      { source: "/es/contact", destination: "/es/contacto-alquiler", permanent: true },
      { source: "/ar/contact", destination: "/ar/ittisal", permanent: true },
      // Blog index + posts
      { source: "/en/blog", destination: "/en/car-rental-blog", permanent: true },
      { source: "/es/blog", destination: "/es/blog-alquiler-coches", permanent: true },
      { source: "/ar/blog", destination: "/ar/mudawwana-kiraa", permanent: true },
      { source: "/en/blog/:slug", destination: "/en/car-rental-blog/:slug", permanent: true },
      { source: "/es/blog/:slug", destination: "/es/blog-alquiler-coches/:slug", permanent: true },
      { source: "/ar/blog/:slug", destination: "/ar/mudawwana-kiraa/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
