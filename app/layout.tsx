import type { Metadata, Viewport } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/TopBar";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { LocalBusinessSchema } from "@/components/schema/LocalBusinessSchema";
import { business } from "@/lib/business";

const display = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.name} | AC Repair & Heating Service in San Bernardino, CA`,
    template: `%s | ${business.name}`,
  },
  description: `${business.shortDescription} Family-owned since ${business.established}. Call ${business.phone}.`,
  keywords: [
    "ac repair san bernardino",
    "air conditioning repair san bernardino",
    "heating repair san bernardino",
    "furnace repair san bernardino",
    "hvac contractor san bernardino",
    "mobile home hvac",
  ],
  authors: [{ name: business.name }],
  creator: business.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: business.url,
    siteName: business.name,
    title: `${business.name} — Honest HVAC Service Since ${business.established}`,
    description: business.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} — Honest HVAC Service Since ${business.established}`,
    description: business.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <TopBar />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
