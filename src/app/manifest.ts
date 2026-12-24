import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.nameAr} — ${siteConfig.name}`,
    short_name: siteConfig.name,
    description:
      "Authorized distributor of Samsung Healthcare ultrasound systems in Syria — sales, installation, training and service.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A1A5C",
    theme_color: "#1A3FD1",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

