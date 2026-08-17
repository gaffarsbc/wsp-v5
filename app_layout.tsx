import type { Metadata } from "next";
import { Libre_Baskerville, Montserrat } from "next/font/google";
import "./globals.css";
import { IS_INDEXABLE_PRODUCTION, SITE_URL, WSP_DESCRIPTOR, WSP_NAME, WSP_TAGLINE } from "./config";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${WSP_NAME} | ${WSP_DESCRIPTOR}`,
  description:
    "Business, nonprofit and human services strategy, operations and executive advisory for organizations ready to build, strengthen, restructure, optimize, fund, lead, expand or sustain.",
  other: {
    "codex-preview": "development",
  },
  robots: IS_INDEXABLE_PRODUCTION ? { index: true, follow: true } : { index: false, follow: false, noarchive: true },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  applicationName: "Wallace Strategic Partners",
  category: "Strategic Advisory",
  keywords: ["organizational development", "executive advisory", "fractional executive", "nonprofit strategy", "business operations", "human services strategy", "organizational restructuring"],
  openGraph: {
    type: "website",
    title: WSP_NAME,
    description: `${WSP_DESCRIPTOR}. ${WSP_TAGLINE}`,
    url: SITE_URL,
    siteName: WSP_NAME,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${WSP_NAME} — ${WSP_TAGLINE}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: WSP_NAME,
    description: `${WSP_DESCRIPTOR}. ${WSP_TAGLINE}`,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
