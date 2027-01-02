// Single source of truth for the site's identity: the profiles shown in the UI and the
// profiles asserted in schema come from this one list, so the two cannot drift apart.
//
// Entity model, confirmed by the owner on 31 October 2026: bugsweepingtscm.com is the
// TSCM brand of Advance Detective Agency Pvt. Ltd., not a separate company. One
// Organization node therefore carries the firm's own domains and profiles in sameAs,
// and the founder is a separate Person node related to it by worksFor, never merged
// with it.
//
// Every URL below was checked on 31 October 2026 and is recorded in
// content-engine/site-facts.md with its evidence status.

export type ProfileIcon =
  | "x"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "youtube"
  | "whatsapp";

export interface SocialProfile {
  label: string;
  url: string;
  icon: ProfileIcon;
  /** Which entity the profile identifies. Person profiles never go on the Organization. */
  entity: "organisation" | "person";
  /** Shown in the footer's profile row. */
  inFooter: boolean;
  /** Asserted in schema sameAs. A messaging deep link is not an identity profile. */
  inSameAs: boolean;
}

export const socialProfiles: SocialProfile[] = [
  {
    label: "X",
    url: "https://x.com/advancedetectiv",
    icon: "x",
    entity: "organisation",
    inFooter: true,
    inSameAs: true,
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/AdvanceDetectiveAgencyOfficial/",
    icon: "facebook",
    entity: "organisation",
    inFooter: true,
    inSameAs: true,
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/advancedetectiveagency_",
    icon: "instagram",
    entity: "organisation",
    inFooter: true,
    inSameAs: true,
  },
  {
    label: "YouTube",
    url: "https://www.youtube.com/@adaadvancedetectiveagencyp7889",
    icon: "youtube",
    entity: "organisation",
    inFooter: true,
    inSameAs: true,
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/hardesh-b-85a64811b/",
    icon: "linkedin",
    entity: "person",
    inFooter: true,
    inSameAs: true,
  },
  {
    // A messaging deep link, not a profile: shown to readers, kept out of sameAs.
    label: "WhatsApp",
    url: "https://wa.me/918882732221",
    icon: "whatsapp",
    entity: "organisation",
    inFooter: true,
    inSameAs: false,
  },
];

/** The firm's other web properties, linked visibly so the schema claim is corroborated on the page. */
export const groupSites = [
  { label: "advancedetectiveagency.com", url: "https://www.advancedetectiveagency.com/" },
  { label: "hardeshbhardwaj.com", url: "https://hardeshbhardwaj.com/" },
];

/** The firm's Google Business Profile. Strong identity signal, no footer icon of its own. */
const googleBusinessProfile = "https://g.page/AdvDetectiveAgent";

const ORG_ID = "https://www.bugsweepingtscm.com/#organization";
const WEBSITE_ID = "https://www.bugsweepingtscm.com/#website";
const PERSON_ID = "https://www.bugsweepingtscm.com/meet-the-founder#person";

const sameAsFor = (entity: SocialProfile["entity"]) =>
  socialProfiles.filter((p) => p.inSameAs && p.entity === entity).map((p) => p.url);

/**
 * The sitewide identity graph. Rendered from the root layout, so it ships on every
 * route and the @id references used by page-level graphs always resolve.
 */
export const siteEntityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "BugSweepingTSCM",
      alternateName: ["Advance Detective Agency", "ADA Advance Detective Agency"],
      legalName: "ADA Advance Detective Agency Private Limited",
      url: "https://www.bugsweepingtscm.com",
      // Kept as a plain URL so it does not conflict with the per-page Organization
      // nodes that already carry this property as a string under the same @id.
      logo: "https://www.bugsweepingtscm.com/images/logo/bug-sweep.png",
      description:
        "Technical surveillance countermeasures in India and Dubai: hidden cameras, listening devices and GPS trackers found and documented. Dubai assignments are delivered through a licensed local partner firm.",
      email: "info@advancedetectiveagency.com",
      telephone: "+91-8882732221",
      foundingDate: "2021-11-18",
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      ],
      memberOf: { "@type": "Organization", name: "World Association of Detectives" },
      founder: { "@id": PERSON_ID },
      sameAs: [
        groupSites[0].url,
        ...sameAsFor("organisation"),
        googleBusinessProfile,
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+91-8882732221",
          email: "info@advancedetectiveagency.com",
          areaServed: ["IN", "AE"],
          availableLanguage: ["en", "hi"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: "https://www.bugsweepingtscm.com",
      name: "BugSweepingTSCM.com",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Hardesh Bhardwaj",
      jobTitle: "Founder and Lead TSCM Specialist",
      url: "https://www.bugsweepingtscm.com/meet-the-founder",
      image: "https://www.bugsweepingtscm.com/portfolio/award-ceremony-hero.jpg",
      worksFor: { "@id": ORG_ID },
      award: "Investigator of the Year 2026, World Association of Detectives",
      // FSPD membership is personal (certificate names Hardesh Bhardwaj). site-facts.md row 18.
      memberOf: {
        "@type": "Organization",
        name: "Association of Swiss Private Investigators FSPD",
        alternateName: "Fachverband Schweizerischer Privat-Detektive",
        url: "https://fspd.ch/",
        foundingDate: "1952",
      },
      knowsAbout: [
        "Technical surveillance countermeasures",
        "Hidden camera detection",
        "Covert audio device detection",
        "GPS tracker detection",
        "Corporate counter-espionage",
      ],
      sameAs: [groupSites[1].url, ...sameAsFor("person")],
    },
  ],
};

/** Inline SVG path data, so the footer needs no icon dependency for brand marks. */
export const profileIconPaths: Record<ProfileIcon, string> = {
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
};
