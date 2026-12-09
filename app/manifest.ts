import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Acctx — Private, Offline-First Personal Finance",
    short_name: "Acctx",
    description: "100% offline desktop personal finance and smart bill manager with secure local encryption.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B131E",
    theme_color: "#0B131E",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48 32x32 16x16",
        type: "image/x-icon",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
