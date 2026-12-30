import type { MetadataRoute } from "next";

import { CLUB } from "@/content/club";

/** Lets supporters add the site to their home screen with the club's name and crest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CLUB.name,
    short_name: CLUB.shortName,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a2a9c",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
