import type { Metadata } from "next";
import { activeContacts, siteConfig } from "@/config/site";
import { categoryStartPrice, priceList } from "@/config/pricing";
import { serviceCategories } from "@/config/services";

/**
 * Per-page metadata: sets <title>, description, canonical URL and the Open Graph / X card
 * title + URL so a shared link to e.g. /pricing previews as "ราคา", not the home page.
 * The share image is inherited from app/opengraph-image.tsx.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page's openGraph/twitter replace the layout's entirely, so repeat the shared fields.
    openGraph: { ...sharedOpenGraph, title: fullTitle, description, url: path },
    twitter: { ...sharedTwitter, title: fullTitle, description },
  };
}

export const sharedOpenGraph = {
  type: "website",
  locale: siteConfig.locale,
  siteName: siteConfig.name,
} as const;

export const sharedTwitter = {
  card: "summary_large_image",
  site: siteConfig.xHandle || undefined,
  creator: siteConfig.xHandle || undefined,
} as const;

/** schema.org data for Google: the business, its services with starting prices, and the website. */
export function businessJsonLd() {
  const url = siteConfig.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#business`,
        name: siteConfig.name,
        description: siteConfig.description,
        slogan: siteConfig.concept,
        url,
        logo: `${url}/icon-512.png`,
        image: `${url}/opengraph-image`,
        priceRange: `฿${Math.min(...priceList.filter((p) => p.price !== null).map((p) => p.price as number))}+`,
        currenciesAccepted: "THB",
        paymentAccepted: "โอนเงินผ่านธนาคาร, พร้อมเพย์",
        areaServed: { "@type": "Country", name: "Thailand" },
        availableLanguage: ["th"],
        sameAs: activeContacts.filter((c) => c.id !== "email").map((c) => c.url),
        contactPoint: activeContacts.map((c) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          url: c.url,
          availableLanguage: "th",
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "บริการทั้งหมด",
          itemListElement: serviceCategories.map((c) => {
            const startPrice = categoryStartPrice(c.id);
            return {
              "@type": "OfferCatalog",
              name: c.name,
              itemListElement: c.items.map((item) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: item },
                ...(startPrice !== null && {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: startPrice,
                    priceCurrency: "THB",
                  },
                }),
              })),
            };
          }),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: siteConfig.name,
        inLanguage: "th-TH",
        publisher: { "@id": `${url}/#business` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${url}/services?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
