import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

// Latin typeface (French / English fallback).
const latin = Geist({
  variable: "--font-latin",
  subsets: ["latin"],
  display: "swap",
});

// Arabic typeface (premium, used for RTL content).
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MY WAY — إدارة الحياة",
    template: "%s · MY WAY",
  },
  applicationName: "MY WAY",
  description:
    "MY WAY — مساحتك الواحدة لإدارة حياتك بالكامل · Votre espace unique pour gérer toute votre vie · Your life. Your way.",
  appleWebApp: {
    capable: true,
    title: "MY WAY",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  // Extend under the iPhone notch / home indicator; safe-area insets (used in
  // the shell) keep content clear of them. No-op on desktop/Android.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1222" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Arabic + RTL is the default. The LanguageProvider updates lang/dir on the
  // client if the user switches language (preference persisted).
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${latin.variable} ${arabic.variable} h-full`}
    >
      <body className="min-h-full">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
