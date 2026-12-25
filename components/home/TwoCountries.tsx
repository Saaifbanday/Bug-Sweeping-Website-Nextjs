import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cities } from "@/lib/location-data";
import { states } from "@/lib/state-data";

const featured = ["delhi", "mumbai", "bengaluru", "hyderabad", "gurugram", "chennai", "pune", "kolkata"];

// Dubai wording follows the owner's confirmation of 25 December 2026: assignments are
// delivered through a licensed local partner firm, and enquiries use the India number.
// No Dubai office, address or local licence of this firm is claimed anywhere.
const WORLD_WHATSAPP =
  "https://wa.me/918882732221?text=" +
  encodeURIComponent("Hello, I would like to discuss a bug sweep outside India.");

const DUBAI_WHATSAPP =
  "https://wa.me/918882732221?text=" +
  encodeURIComponent("Hello, I would like to discuss a bug sweep in Dubai.");

export default function TwoCountries() {
  const lead = featured
    .map((slug) => cities.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow mb-5">Where we work</p>
          <h2 className="section-title mb-6">One standard of work, wherever you are</h2>
          <p className="section-subtitle" style={{ maxWidth: "44rem" }}>
            The sweep itself does not change with the address. What changes is everything around
            it: the law on covert recording, who you report a find to, and how access to a
            building is arranged. Each country is handled on its own terms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* India */}
          <article className="lux-card p-7 sm:p-10 flex flex-col">
            <p className="eyebrow mb-4">India</p>
            <h3
              className="font-display mb-4"
              style={{ color: "var(--color-text)", fontSize: "1.875rem", fontWeight: 600, lineHeight: 1.2 }}
            >
              Across the country, from New Delhi
            </h3>
            <p className="mb-7" style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>
              Sweeps are arranged across India. {cities.length} city guides and {states.length} state
              guides set out the local position for each place: which police force covers an
              address, whether an online complaint registers an FIR, and which helpline the state
              publishes.
            </p>
            <ul className="grid grid-cols-2 gap-2 mb-8">
              {lead.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/locations/${c.slug}`}
                    className="flex items-center gap-1.5 text-sm py-2 px-3 rounded-md"
                    style={{
                      color: "var(--color-text)",
                      border: "1px solid var(--color-border)",
                      textDecoration: "none",
                    }}
                  >
                    <MapPin size={13} style={{ color: "var(--color-accent)", flex: "0 0 auto" }} />
                    {c.city}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/locations" className="btn-ghost-gold mt-auto self-start">
              All India locations
              <ArrowRight size={16} />
            </Link>
          </article>

          {/* Dubai */}
          <article
            className="lux-card p-7 sm:p-10 flex flex-col"
            style={{ borderColor: "var(--color-gold-line)" }}
          >
            <p className="eyebrow mb-4">United Arab Emirates</p>
            <h3
              className="font-display mb-4"
              style={{ color: "var(--color-text)", fontSize: "1.875rem", fontWeight: 600, lineHeight: 1.2 }}
            >
              Dubai
            </h3>
            <p className="mb-5" style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>
              Assignments in Dubai are delivered through a licensed local partner firm. Enquiries
              come to the same team, on the same number, and the scope is agreed with you before
              anything is arranged.
            </p>
            <p className="mb-8" style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>
              Offices, villas, apartments, hotel suites and vehicles. From the UAE, call or
              message{" "}
              <a href="tel:+918882732221" style={{ color: "var(--color-accent-soft)" }}>
                +91 888 273 2221
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3 mt-auto">
              <Link href="/locations/dubai" className="btn-ghost-gold">
                The Dubai guide
                <ArrowRight size={16} />
              </Link>
              <a href={DUBAI_WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Discuss Dubai
              </a>
            </div>
          </article>

          {/* Other countries. Owner confirmation, 25 Dec 2026 (site-facts row 17): assignments
              elsewhere are arranged through contacts made in the World Association of Detectives. */}
          <article className="lux-card p-7 sm:p-10 flex flex-col">
            <p className="eyebrow mb-4">Worldwide</p>
            <h3
              className="font-display mb-4"
              style={{ color: "var(--color-text)", fontSize: "1.875rem", fontWeight: 600, lineHeight: 1.2 }}
            >
              Other countries, by arrangement
            </h3>
            <p className="mb-5" style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>
              Assignments outside India and the UAE are arranged through investigators Hardesh
              Bhardwaj knows through the World Association of Detectives, an international body
              established in 1925.
            </p>
            <p className="mb-8" style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>
              The scope, the timing and the local rules on recording and reporting are agreed with
              you before anything is booked.
            </p>
            <a href={WORLD_WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-primary mt-auto self-start">
              Discuss another country
              <ArrowRight size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
