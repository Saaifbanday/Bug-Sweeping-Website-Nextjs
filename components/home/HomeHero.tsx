import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Figures are limited to what site-facts.md permits. The case and sweep totals are the
// firm's own reported figures and carry that attribution directly beneath them.
const credentials = [
  { value: "Since 2013", label: "In practice" },
  { value: "3,000+", label: "Cases handled" },
  { value: "500+", label: "TSCM sweeps completed" },
  { value: "Worldwide", label: "Assignments by arrangement" },
];

export default function HomeHero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 15% 0%, #121c33 0%, #080d1a 55%, #060a14 100%)" }}
    >
      {/* Fine gold glow behind the photograph, kept faint so it reads as light, not decoration */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          right: "-10%",
          width: "46rem",
          height: "46rem",
          background: "radial-gradient(circle, rgba(201,164,92,0.12) 0%, transparent 62%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Investigator of the Year 2026</span>
              <span aria-hidden="true" style={{ color: "var(--color-gold-line)" }}>
                |
              </span>
              <span style={{ color: "var(--color-muted)", letterSpacing: "0.16em" }}>
                World Association of Detectives
              </span>
            </p>

            <h1
              className="font-display mb-7"
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: "-0.015em",
                color: "var(--color-text)",
              }}
            >
              Bug sweeping and TSCM,
              <br />
              <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 500 }}>
                in India and worldwide.
              </span>
            </h1>

            <p
              className="mb-8"
              style={{ color: "var(--color-muted)", fontSize: "1.1875rem", lineHeight: 1.75, maxWidth: "38rem" }}
            >
              Technical surveillance countermeasures for boardrooms, residences, hotel suites and
              vehicles. Radio-frequency analysis, non-linear junction detection, and optical and
              thermal inspection, with the findings explained to you in plain terms.
            </p>

            <p
              className="mb-10 pl-5"
              style={{
                borderLeft: "1px solid var(--color-accent)",
                color: "var(--color-text)",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                maxWidth: "38rem",
              }}
            >
              Led by <strong>Hardesh Bhardwaj</strong>, founder of ADA Advance Detective Agency and
              in practice since 2013, named Investigator of the Year 2026 by the World Association
              of Detectives at its 101st Annual Conference in Cannes.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="https://wa.me/918882732221"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Request a private consultation
                <ArrowRight size={16} />
              </a>
              <Link href="/meet-the-founder" className="btn-ghost-gold">
                View the credentials
              </Link>
            </div>

            <div className="gold-rule mb-7" />
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6">
              {credentials.map((c) => (
                <div key={c.label}>
                  <dt
                    className="font-display"
                    style={{ color: "var(--color-text)", fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.1 }}
                  >
                    {c.value}
                  </dt>
                  <dd className="text-sm mt-1.5" style={{ color: "var(--color-muted)", lineHeight: 1.4 }}>
                    {c.label}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm mt-4" style={{ color: "var(--color-muted)" }}>
              Case and sweep totals are the firm&apos;s own reported figures.
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative mx-auto" style={{ maxWidth: "27rem" }}>
              {/* Offset hairline frame */}
              <div
                aria-hidden="true"
                className="absolute rounded-2xl pointer-events-none"
                style={{ inset: "-14px 14px 14px -14px", border: "1px solid var(--color-gold-line)" }}
              />
              <div
                className="relative rounded-2xl overflow-hidden aspect-3/4"
                style={{ border: "1px solid var(--color-gold-line)", boxShadow: "0 30px 80px rgba(0,0,0,0.45)" }}
              >
                <Image
                  src="/images/home/award-ceremony.webp"
                  alt="Hardesh Bhardwaj receiving the Investigator of the Year 2026 award from the World Association of Detectives in Cannes, France"
                  fill
                  priority
                  sizes="(max-width: 1024px) 27rem, 27rem"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-6 pt-20"
                  style={{ background: "linear-gradient(to top, rgba(6,10,20,0.96) 20%, transparent)" }}
                >
                  <figcaption>
                    <span className="eyebrow block mb-2">Cannes, 5 September 2026</span>
                    <span className="block text-base" style={{ color: "var(--color-text)", lineHeight: 1.5 }}>
                      Receiving the award at the 101st W.A.D. Annual Conference
                    </span>
                  </figcaption>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
