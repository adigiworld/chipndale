
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Chip & Dale Preschool",
    short_name: "Chip & Dale",
    description: "A happy place for little learners to play and grow.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FFFAF1",
    theme_color: "#5B9A72",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
