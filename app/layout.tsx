import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Acordes de alabanzas para guitarra`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE}. Sin letras, con transpositor y diagramas.`,
  keywords: ["acordes de alabanzas", "alabanzas con acordes", "acordes cristianos", "adoración", "ministerio de alabanza", "capo", "números Nashville"],
  openGraph: {
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_TAGLINE,
    type: "website",
    locale: "es_419",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#151716" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={franklin.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
