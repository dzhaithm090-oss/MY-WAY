/**
 * Capacitor config for the MY WAY native iOS shell.
 *
 * The CI (or a Mac) copies this file to the repo ROOT before `npx cap add ios`.
 * It is kept under native/ios/ so it never enters the Next.js web typecheck.
 *
 * MY WAY is a local-first PWA. The simplest working wrapper loads the HOSTED
 * site (deploy it free on Vercel/Netlify) so the assistant API route keeps
 * working; IndexedDB persists per-origin inside the WebView and the widget
 * bridge writes the snapshot to the App Group from there.
 *
 * Set `server.url` to your deployed URL below. (A full offline bundle is not
 * used because the app has an /api/assistant server route that cannot be
 * statically exported.)
 */
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.myway.app",
  appName: "MY WAY",
  // Placeholder bundle; the real UI is loaded from server.url. CI creates it.
  webDir: "www",
  ios: {
    contentInset: "always",
  },
  server: {
    // TODO: replace with your deployed MY WAY URL (e.g. https://my-way.vercel.app)
    url: "https://REPLACE-WITH-YOUR-DEPLOYED-MY-WAY-URL",
    cleartext: false,
  },
};

export default config;
