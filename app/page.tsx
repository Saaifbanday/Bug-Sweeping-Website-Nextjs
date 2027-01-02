import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomeHero from "@/components/home/HomeHero";
import Recognition from "@/components/home/Recognition";
import PressCoverage from "@/components/home/PressCoverage";
import TwoCountries from "@/components/home/TwoCountries";
import ServiceIndex from "@/components/home/ServiceIndex";
import SweepMethod from "@/components/home/SweepMethod";
import PrivateConsultation from "@/components/home/PrivateConsultation";
import Equipment from "@/components/sections/Equipment";
import Insights from "@/components/sections/Insights";
import { serializeJsonLd } from "@/lib/json-ld";

const TITLE = "Bug Sweeping & TSCM in India and Worldwide | Award-Winning";
const DESCRIPTION =
  "Bug sweeping and TSCM in India, Dubai and worldwide, led by Hardesh Bhardwaj, Investigator of the Year 2026 (World Association of Detectives).";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.bugsweepingtscm.com" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: "BugSweepingTSCM.com",
    url: "https://www.bugsweepingtscm.com",
    images: [
      {
        url: "https://www.bugsweepingtscm.com/images/home/award-ceremony.webp",
        alt: "Hardesh Bhardwaj receiving the Investigator of the Year 2026 award in Cannes",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// The Organization and Person nodes are defined once in the root layout
// (lib/site-entity.ts). This page only references them. Dubai is listed as an area
// served, not as a location of the firm: work there is delivered through a licensed
// local partner, so no Dubai address or LocalBusiness node is published.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.bugsweepingtscm.com/#webpage",
      url: "https://www.bugsweepingtscm.com",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://www.bugsweepingtscm.com/#website" },
      about: { "@id": "https://www.bugsweepingtscm.com/#organization" },
      primaryImageOfPage: "https://www.bugsweepingtscm.com/images/home/award-ceremony.webp",
    },
    {
      "@type": "Service",
      "@id": "https://www.bugsweepingtscm.com/#service",
      name: "Bug sweeping and TSCM services in India, Dubai and other countries",
      serviceType: "Technical surveillance countermeasures",
      provider: { "@id": "https://www.bugsweepingtscm.com/#organization" },
      areaServed: [
        { "@type": "Country", name: "India" },
        {
          "@type": "City",
          name: "Dubai",
          containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
        },
      ],
      mainEntityOfPage: { "@id": "https://www.bugsweepingtscm.com/#webpage" },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <HomeHero />
        <Recognition />
        <PressCoverage />
        <TwoCountries />
        <ServiceIndex />
        <SweepMethod />
        <Equipment />
        <Insights />
        <PrivateConsultation />
      </main>
      <Footer />
    </>
  );
}
