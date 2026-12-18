import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fcfdfe",
    theme_color: "#193250",
    icons: [
      {
        src: "/brand/kinsena-mark-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
