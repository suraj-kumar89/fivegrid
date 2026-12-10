import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sora = localFont({
  variable: "--font-sora",
  display: "swap",
  src: [
    { path: "./fonts/sora-latin-200-normal.woff2", weight: "200" },
    { path: "./fonts/sora-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/sora-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/sora-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/sora-latin-600-normal.woff2", weight: "600" },
  ],
});
const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500" },
  ],
});
const mono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
  ],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://fivegrids.tech";
const description =
  "Fivegrids Technologies engineers websites, mobile apps, AI automation and custom software for ambitious businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Fivegrids Technologies", template: "%s | Fivegrids" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Fivegrids Technologies",
    title: "Fivegrids Technologies",
    description: "Websites, mobile apps and AI automation engineered to grow revenue.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { themeColor: "#050507", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sora.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks the page as scripted before paint, so reveal animations start hidden instead of flashing. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
