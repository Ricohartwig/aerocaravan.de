import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "AeroCaravan von CarWo Dresden", short_name: "AeroCaravan", description: "Flache Wohnwagen für E-Autos und V2L-Umbau", lang: "de", start_url: "/", display: "browser", background_color: "#eef2f6", theme_color: "#0a1730", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
