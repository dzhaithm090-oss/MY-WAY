import type { MetadataRoute } from "next";

/** PWA manifest — installed app name, colors and icons for MY WAY. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MY WAY — Your Life. Your Way.",
    short_name: "MY WAY",
    description: "Your personal life operating system — study, health, goals and time, your way.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1222",
    theme_color: "#17304f",
    dir: "auto",
    icons: [
      // Scalable mark — used by Chrome/Android at any size (and as maskable;
      // the tile has built-in padding so it is safe inside a mask).
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any", purpose: "any" },
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any", purpose: "maskable" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180", purpose: "any" },
    ],
  };
}
