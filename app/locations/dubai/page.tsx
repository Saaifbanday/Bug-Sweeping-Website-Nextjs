import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { serializeJsonLd, faqPageNode } from "@/lib/json-ld";

// Dubai hub. Every legal and procedural statement below was checked on 25 December 2026
// against an official source, recorded in content-engine/content-ledger.json:
//  - Article 44, Federal Decree-Law No. 34 of 2021 (English text hosted by ADGM)
//  - Dubai Police contact page (999, 901) and home page ("Make a Report")
//  - Al Ameen, alameen.gov.ae (8004444, WhatsApp +971 54 800 4444)
//  - SIRA legal library and "Security Conditions and Requirements of the Hotels and
//    Similar Facilities", version 4.1, 27 February 2023
//  - DIFC Commissioner of Data Protection page (DIFC Law No. 5 of 2020)
// The firm's own position (owner confirmation, site-facts.md rows 14 and 15): Dubai work is
// delivered through a licensed local partner firm; no Dubai office or UAE number exists.

const URL = "https://www.bugsweepingtscm.com/locations/dubai";
const TITLE = "Bug Sweeping in Dubai: TSCM, Hidden Cameras and the Law";
const DESCRIPTION =
  "Bug sweeping in Dubai through a licensed local partner. What UAE law says about hidden cameras, bugs and trackers, and who to call in Dubai if you find one.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "en_IN",
    siteName: "BugSweepingTSCM.com",
    images: [{ url: "https://www.bugsweepingtscm.com/images/home/award-ceremony.webp" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const SRC = {
  law34:
    "https://assets.adgm.com/download/assets/Federal%2BDecreeLaw%2BNo%2B34%2Bof%2B2021%2BOn%2BCountering%2BRumors%2Band%2BCybercrimes.pdf/7b3c845c864f11ef8ccdca0b2c1f6c13",
  dpContact: "https://www.dubaipolice.gov.ae/app/home/contactus",
  alameen: "https://www.alameen.gov.ae/",
  siraLibrary: "https://www.sira.gov.ae/en/legal-library/agencies-legislations",
  siraHotels:
    "https://www.sira.gov.ae/assets/download/39449e73/Security%20Requirements%20for%20Hotels%20and%20Similar%20Facilities%20-%20March%202023_638804024001590496.pdf.aspx",
  difc: "https://www.difc.com/business/registrars-and-commissioners/commissioner-of-data-protection",
};

const WHATSAPP_DUBAI =
  "https://wa.me/918882732221?text=" +
  encodeURIComponent("Hello, I would like to discuss a bug sweep in Dubai.");

const faqs = [
  {
    q: "Is it illegal to hide a camera in someone's home or room in Dubai?",
    a: "Yes, in the cases that usually prompt a sweep. Article 44 of Federal Decree-Law No. 34 of 2021 makes it an offence to use any information technology means to invade someone's private or family life without consent, including recording audio or visual material and taking photos of people in any public or private place. The penalty is imprisonment of at least six months and/or a fine of AED 150,000 to AED 500,000.",
  },
  {
    q: "Is it illegal to track someone's car or phone location in the UAE?",
    a: "Article 44 lists tracking, monitoring, revealing, transmitting, disclosing, copying or keeping the geographic location data of third parties as one of the acts that invade privacy, when it is done without consent and outside what the law authorises. A hidden GPS tracker on another person's car falls squarely within that description.",
  },
  {
    q: "Who do I call in Dubai if I find a hidden camera or listening device?",
    a: "Call 999 if you are in danger or something is happening now. For anything that is not an emergency, Dubai Police take calls on 901, and the Dubai Police website and app have a Make a Report service. Al Ameen, the government service for confidential security reports, is on 8004444 and on WhatsApp at +971 54 800 4444.",
  },
  {
    q: "Are there cameras inside Dubai hotel rooms?",
    a: "Not as part of the system the security regulator requires. SIRA's security requirements for hotels and similar facilities, which include hotel apartments and holiday homes, list camera positions such as entrances, reception desks, lift lobbies, inside lifts, emergency exits and the corridors facing the rooms. Every position on that list is a shared area. Recordings must be kept for at least 31 days.",
  },
  {
    q: "Do you have an office in Dubai?",
    a: "No. Assignments in Dubai are delivered through a licensed local partner firm. Enquiries come to the same team that handles work in India, on +91 888 273 2221 by phone or WhatsApp, and the scope is agreed with you before anything is arranged.",
  },
  {
    q: "Does the DIFC have different privacy rules from the rest of Dubai?",
    a: "For how organisations handle personal data, yes. The Dubai International Financial Centre has its own Data Protection Law, DIFC Law No. 5 of 2020, enforced by the DIFC Commissioner of Data Protection, whose office takes complaints from individuals. A concealed recording device is still a matter to report to Dubai Police.",
  },
];

const article44 = [
  {
    act: "Eavesdropping, intercepting, recording, transmitting, broadcasting or revealing conversations, communications or audio or visual materials",
    sweep: "Audio bugs, GSM listening devices, voice-activated recorders, and cameras that record sound",
  },
  {
    act: "Taking photos of third parties in any public or private place, or preparing, transferring, disclosing, copying or keeping electronic photos",
    sweep: "Hidden cameras in bedrooms, bathrooms, changing areas and offices, and the files they store",
  },
  {
    act: "Publishing news, photos, scenes, data or information, even if true, with intention of harming the person",
    sweep: "Footage from a hidden device that is shared or threatened to be shared",
  },
  {
    act: "Tracking, monitoring, revealing, transmitting, disclosing, copying or keeping the geographic location data of third parties",
    sweep: "GPS trackers on vehicles, Bluetooth tags, and location-sharing on a phone",
  },
];

const areaGroups = [
  {
    group: "Business districts",
    areas: "DIFC, Downtown Dubai, Business Bay, Trade Centre and Sheikh Zayed Road, Dubai Internet City, Dubai Media City, JLT, Dubai Silicon Oasis, Jebel Ali",
    settings: "Boardrooms, executive offices, meeting rooms used for negotiations, serviced offices",
  },
  {
    group: "Waterfront and towers",
    areas: "Dubai Marina, JBR, Palm Jumeirah, Bluewaters, Dubai Harbour, Dubai Creek Harbour, Al Sufouh",
    settings: "Apartments, penthouses, hotel suites and holiday-home lets",
  },
  {
    group: "Villa communities",
    areas: "Emirates Hills, Dubai Hills Estate, Arabian Ranches, The Meadows and The Springs, Jumeirah Golf Estates, Al Barari, Jumeirah, Umm Suqeim, Mirdif",
    settings: "Family homes, home offices, household staff quarters, vehicles",
  },
  {
    group: "Older city and mixed districts",
    areas: "Deira, Bur Dubai, Karama, Al Barsha, Al Quoz, Al Jaddaf, Al Garhoud",
    settings: "Trading offices, warehouses, shops, rented flats",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": "https://www.bugsweepingtscm.com/#website" },
      about: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      dateModified: "2026-12-25",
    },
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Bug sweeping and TSCM in Dubai",
      serviceType: "Technical surveillance countermeasures",
      provider: { "@id": "https://www.bugsweepingtscm.com/#organization" },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      description:
        "Bug sweeping in Dubai, delivered through a licensed local partner firm, covering hidden cameras, listening devices, GPS trackers and phones.",
      mainEntityOfPage: { "@id": `${URL}#webpage` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bugsweepingtscm.com" },
        { "@type": "ListItem", position: 2, name: "Locations", item: "https://www.bugsweepingtscm.com/locations" },
        { "@type": "ListItem", position: 3, name: "Dubai", item: URL },
      ],
    },
    faqPageNode(faqs, `${URL}#faq`),
  ],
};

const h2 = "font-display mt-16 mb-5";
const h2Style = { color: "var(--color-text)", fontSize: "clamp(1.625rem, 3.4vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2 } as const;

export default function DubaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{
            background: "radial-gradient(110% 90% at 85% 0%, #141f38 0%, #080d1a 60%, #060a14 100%)",
            borderBottom: "1px solid var(--color-gold-line)",
          }}
        >
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm" style={{ color: "var(--color-muted)" }}>
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/" style={{ color: "var(--color-muted)" }}>Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/locations" style={{ color: "var(--color-muted)" }}>Locations</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" style={{ color: "var(--color-text)" }}>Dubai</li>
              </ol>
            </nav>
            <p className="eyebrow mb-5">United Arab Emirates</p>
            <h1
              className="font-display mb-6"
              style={{ color: "var(--color-text)", fontSize: "clamp(2.25rem, 5.5vw, 3.75rem)", fontWeight: 600, lineHeight: 1.08 }}
            >
              Bug sweeping and TSCM <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 500 }}>in Dubai</span>
            </h1>
            <p className="mb-9" style={{ color: "var(--color-muted)", fontSize: "1.1875rem", lineHeight: 1.75, maxWidth: "44rem" }}>
              Hidden cameras, listening devices, GPS trackers and compromised phones, checked in
              offices, villas, apartments, hotel suites and vehicles. Dubai assignments are delivered
              through a licensed local partner firm, arranged by the team led by Hardesh Bhardwaj,
              Investigator of the Year 2026 of the World Association of Detectives.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP_DUBAI} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={16} />
                Discuss a Dubai assignment
              </a>
              <a href="tel:+918882732221" className="btn-ghost-gold">
                <Phone size={16} />
                +91 888 273 2221
              </a>
            </div>
          </div>
        </section>

        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 prose-custom" style={{ color: "var(--color-muted)" }}>
          <div className="answer-box">
            <p>
              <strong>Short answer:</strong>{" "}In the UAE, recording someone, photographing them or
              tracking their location without consent is a criminal offence under Article 44 of
              Federal Decree-Law No. 34 of 2021, punishable by at least six months&apos; imprisonment
              and/or a fine of AED 150,000 to AED 500,000. If you think a device has been planted, a
              sweep establishes what is there. If you find one, leave it in place and report it to
              Dubai Police on 901, or 999 if you are in danger.
            </p>
          </div>

          <h2 className={h2} style={h2Style}>How a Dubai assignment is arranged</h2>
          <p>
            Security work in Dubai is a regulated industry. The{" "}
            <a href={SRC.siraLibrary} target="_blank" rel="noopener noreferrer">
              Security Industry Regulatory Agency
            </a>
            , SIRA, was established in 2016 by decree of the Ruler of Dubai, and its legal library lists
            Law No. (12) of 2016 regulating the security industry in the emirate, its amendment by
            Law No. (3) of 2018, and an executive regulation issued by Resolution No. (1) of 2026. That
            is the reason sweeps in Dubai are carried out through a local partner firm licensed to
            operate there, rather than by a team flying in on its own.
          </p>
          <p>
            For you, the process starts in the same place as it does in India. You call or message
            +91 888 273 2221 from a phone you trust, away from the room you are worried about. We
            talk through what prompted the concern and agree the scope: which rooms, which vehicles,
            whether phones are included, and when the work can happen without drawing attention.
            Only then is the visit arranged with the partner firm.
          </p>
          <p>
            What helps at that first conversation is detail. A conversation that seems to have
            leaked, a device you do not recognise, a car that someone always seems to find, a
            hotel or holiday-home stay that felt wrong. Each one points the sweep at a different
            set of instruments and places.
          </p>

          <h2 className={h2} style={h2Style}>What UAE law says about hidden devices</h2>
          <p>
            The provision that matters most for a sweep is Article 44 of{" "}
            <a href={SRC.law34} target="_blank" rel="noopener noreferrer">
              Federal Decree-Law No. 34 of 2021 on Countering Rumors and Cybercrimes
            </a>
            , headed &ldquo;Revealing Secrets and Invasion of
            Privacy&rdquo;. It applies to anyone who uses an information network, an information system
            or any information technology means to invade the privacy of someone&apos;s private or family
            life without consent, in cases other than those the law authorises. Almost every modern
            surveillance device qualifies: it records digitally, transmits over a mobile or Wi-Fi
            network, or does both.
          </p>
          <p>The article lists the acts. Four of them map directly onto what a sweep looks for:</p>

          <div className="table-wrap">
            <table>
              <caption className="sr-only">Acts listed in Article 44 and the devices a sweep checks for</caption>
              <thead>
                <tr>
                  <th scope="col">What Article 44 lists</th>
                  <th scope="col">What it means in a sweep</th>
                </tr>
              </thead>
              <tbody>
                {article44.map((row) => (
                  <tr key={row.sweep}>
                    <td>{row.act}</td>
                    <td>{row.sweep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The penalty for each is imprisonment for at least six months and/or a fine of not less
            than AED 150,000 and not more than AED 500,000. The same article adds a heavier tier for
            anyone who uses technology to modify or process a record, photo or scene to defame or
            insult another person: at least one year and/or a fine of AED 250,000 to AED 500,000.
          </p>
          <p>
            Two points follow for anyone deciding what to do. Location tracking is named on its own,
            so a tracker on a car is not a grey area. And the article covers keeping photos as well as
            taking them, which is one reason not to copy or forward anything you find on a device:
            hand it to the police instead.
          </p>

          <h2 className={h2} style={h2Style}>If you find a device in Dubai</h2>
          <ol>
            <li>
              <strong>Leave it where it is.</strong> Do not unplug, open or move it. Its position, its
              power source and what it points at are evidence.
            </li>
            <li>
              <strong>Photograph it in place</strong> from a few angles, with something in the frame
              that shows the room.
            </li>
            <li>
              <strong>Move the conversation elsewhere.</strong> Assume the device can hear the room you
              are in, and make calls from another room and another phone.
            </li>
            <li>
              <strong>Report it.</strong>{" "}
              <a href={SRC.dpContact} target="_blank" rel="noopener noreferrer">Dubai Police</a> list 999
              for immediate assistance in an emergency and 901 for non-urgent matters, and the Dubai Police website and app carry a
              Make a Report service.{" "}
              <a href={SRC.alameen} target="_blank" rel="noopener noreferrer">Al Ameen</a>, the government
              service that receives security reports confidentially, is on 8004444 and on WhatsApp at +971 54 800 4444.
            </li>
          </ol>
          <p>
            Dubai Police also note on their contact page that knowingly submitting a false complaint
            is an offence, which is a reason to report what you found, as you found it, rather than
            what you suspect about who placed it.
          </p>

          <h2 className={h2} style={h2Style}>Hotels, hotel apartments and holiday homes</h2>
          <p>
            Visitors often ask whether cameras in a Dubai hotel are normal. SIRA publishes the
            answer. Its{" "}
            <a href={SRC.siraHotels} target="_blank" rel="noopener noreferrer">
              <em>Security Conditions and Requirements of the Hotels and Similar Facilities</em>
            </a>{" "}
            (version 4.1, released 27 February 2023) covers hotels of every star
            rating, hostels, floating hotels, resorts, hotel apartments and vacation homes, and sets
            out where the surveillance cameras go: all entrances, reception desks, lift lobbies on
            every floor, inside lifts, emergency exits, loading areas, and the corridors facing the
            rooms.
          </p>
          <p>
            Every one of those positions is a shared or public area. A camera you find inside a
            bedroom or bathroom is not part of the system the regulator requires, and should be
            treated as a device that should not be there. The same document requires recordings to
            be kept for at least 31 days, so if something happened in a corridor or a lobby, the
            footage exists for a month and the police can ask for it. Vacation homes have additional
            requirements, including SIRA-approved smart locks.
          </p>

          <h2 className={h2} style={h2Style}>Offices in the DIFC and the free zones</h2>
          <p>
            Many of the offices that ask for a sweep sit in a free zone. The Dubai International
            Financial Centre is the clearest case of a separate regime: its own Data Protection Law,
            DIFC Law No. 5 of 2020, enforced by the{" "}
            <a href={SRC.difc} target="_blank" rel="noopener noreferrer">
              DIFC Commissioner of Data Protection
            </a>
            , whose office explains that photos can be personal data and takes complaints from individuals. If a
            DIFC firm finds a device in its meeting rooms, the data protection position (what was
            captured, about whom, and what notifications follow) runs under that law.
          </p>
          <p>
            None of that turns a hidden recorder into a civil matter. A planted device is still
            something to report to Dubai Police, and the Article 44 offences above are federal.
          </p>

          <h2 className={h2} style={h2Style}>Areas covered across Dubai</h2>
          <p>
            Sweeps are arranged across the emirate. The table groups the districts by the kind of
            premises we are usually asked to check there. A district that is not named is not
            excluded.
          </p>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Dubai districts covered and the typical settings in each</caption>
              <thead>
                <tr>
                  <th scope="col">Group</th>
                  <th scope="col">Districts</th>
                  <th scope="col">Typical settings</th>
                </tr>
              </thead>
              <tbody>
                {areaGroups.map((g) => (
                  <tr key={g.group}>
                    <td><strong>{g.group}</strong></td>
                    <td>{g.areas}</td>
                    <td>{g.settings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2} style={h2Style}>What a sweep covers</h2>
          <p>
            A sweep layers several methods because no single instrument finds everything.
            Radio-frequency analysis looks for devices that transmit, including GSM bugs and Wi-Fi or
            Bluetooth devices. Non-linear junction detection finds electronics even when they are
            switched off. Lens detection, thermal imaging and a hands-on search cover the cameras and
            recorders that radio analysis misses. Vehicles are checked for trackers in the places
            they are usually hidden: the OBD port, behind trim panels, under the body and in the wheel
            arches. The instruments are described on the{" "}
            <Link href="/">home page</Link> and the services on the <Link href="/services">services page</Link>.
          </p>

          <h2 className={h2} style={h2Style}>What a check can and cannot establish</h2>
          <p>
            A sweep reports what was found in the areas examined, with the methods used, at the time
            of the visit. Finding nothing does not prove nothing was ever there, and no sweep keeps a
            space clean afterwards. A device that is removed before the visit leaves no trace for an
            instrument to find. A phone check can show signs of compromise, but it cannot always
            prove who was responsible. We would rather say that plainly than promise complete
            detection.
          </p>

          <h2 className={h2} style={h2Style} id="faq">Frequently asked questions</h2>
          <div className="faq">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <p className="note">
            Legal points on this page are summarised from the official texts named above, checked
            on 25 December 2026. They are not legal advice; for a decision about a specific case, speak
            to a lawyer licensed in the UAE. The credentials behind the work are on the{" "}
            <Link href="/meet-the-founder">founder page</Link>, and work in India is covered on the{" "}
            <Link href="/locations">locations page</Link>.
          </p>
        </article>

        {/* Closing consultation band */}
        <section
          className="py-16 sm:py-20"
          style={{ background: "linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-card) 100%)", borderTop: "1px solid var(--color-gold-line)" }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="eyebrow mb-4">Private consultation</p>
            <h2 className="section-title mb-5">Discuss a sweep in Dubai</h2>
            <p className="section-subtitle mx-auto mb-9">
              From the UAE, call or message +91 888 273 2221. Use a phone you trust, from a room other
              than the one you are worried about.
            </p>
            <a href={WHATSAPP_DUBAI} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Message us on WhatsApp
              <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
