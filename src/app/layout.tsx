import type { Metadata, Viewport } from "next";
import { Anuphan } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { BeforeFooter } from "@/components/BeforeFooter";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { businessJsonLd, sharedOpenGraph, sharedTwitter } from "@/lib/seo";

const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-anuphan",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  category: "business",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Stop iOS turning bank-account numbers into phone links
  formatDetection: { telephone: false },
  // Optional: paste the code from Google Search Console into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    ...sharedOpenGraph,
    title: `${siteConfig.name} — ${siteConfig.concept}`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    ...sharedTwitter,
    title: `${siteConfig.name} — ${siteConfig.concept}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  // Matches the green hero band so the mobile browser bar blends in
  themeColor: "#d6f2c2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={anuphan.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2"
        >
          ข้ามไปเนื้อหาหลัก
        </a>
        <Header />
        <main id="main">
          {children}
          <BeforeFooter />
        </main>
        <Footer />
        <FloatingContact />
        <RevealOnScroll />
      </body>
    </html>
  );
}
