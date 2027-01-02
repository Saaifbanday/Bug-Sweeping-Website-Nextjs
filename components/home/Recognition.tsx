import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Every row is legible on the award itself (the trophy shows the body, its founding
// year, the date, the conference and the city) or on the conference certificates
// published at /meet-the-founder. Status: first-party documentary, site-facts.md rows 4 and 5.
const facts = [
  { term: "Awarding body", detail: "World Association of Detectives, established 1925" },
  { term: "Presented", detail: "5 September 2026" },
  { term: "Occasion", detail: "101st Annual Conference, Cannes, France" },
  { term: "Earlier", detail: "Delegate at the 99th Annual Conference, Kuala Lumpur, 2024" },
];

const fspdFacts = [
  { term: "Association", detail: "FSPD, Fachverband Schweizerischer Privat-Detektive, Zurich" },
  { term: "Founded", detail: "1952" },
  { term: "Admitted", detail: "3 November 2026, as an International Member" },
  { term: "Signed by", detail: "Christian Mönch, President" },
];

export default function Recognition() {
  return (
    <section
      className="py-20 sm:py-28"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderTop: "1px solid var(--color-gold-line)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div
              className="relative rounded-2xl overflow-hidden aspect-3/4 mx-auto"
              style={{ maxWidth: "24rem", border: "1px solid var(--color-gold-line)" }}
            >
              <Image
                src="/images/home/award-trophy.webp"
                alt="The engraved Investigator of the Year Award 2026 presented to Hardesh Bhardwaj by the World Association of Detectives at the 101st Annual Conference in Cannes"
                fill
                sizes="(max-width: 1024px) 24rem, 24rem"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="eyebrow mb-5">International recognition</p>
            <h2 className="section-title mb-7">
              Named Investigator of the Year 2026 by the World Association of Detectives
            </h2>
            <p className="mb-5" style={{ color: "var(--color-muted)", fontSize: "1.0625rem", lineHeight: 1.85 }}>
              Counter-surveillance is a field where anyone can call themselves an expert, because
              the work happens in private and the results are rarely discussed. Recognition from
              an international professional body is a better guide than adjectives, which is why
              the award photographs and documents are published in full rather than summarised.
            </p>
            <p className="mb-10" style={{ color: "var(--color-muted)", fontSize: "1.0625rem", lineHeight: 1.85 }}>
              The award was presented to Hardesh Bhardwaj in Cannes in September 2026, at the
              association&apos;s 101st annual conference.
            </p>

            <dl className="mb-10" style={{ borderTop: "1px solid var(--color-border)" }}>
              {facts.map((f) => (
                <div
                  key={f.term}
                  className="grid sm:grid-cols-3 gap-1 sm:gap-6 py-4"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <dt className="eyebrow" style={{ paddingTop: "0.2rem" }}>
                    {f.term}
                  </dt>
                  <dd className="sm:col-span-2" style={{ color: "var(--color-text)", fontSize: "1.0625rem" }}>
                    {f.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <Link href="/meet-the-founder" className="btn-ghost-gold">
              See the photographs and documents
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* FSPD membership. Certificate published at /portfolio; the association's founding
            year and Zurich seat are confirmed on fspd.ch. site-facts.md rows 18 and 19. */}
        <div
          className="mt-20 sm:mt-24 pt-16 sm:pt-20 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          style={{ borderTop: "1px solid var(--color-gold-line)" }}
        >
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">Professional membership, Switzerland</p>
            <h3
              className="font-display mb-6"
              style={{ fontSize: "clamp(1.625rem, 3vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2, color: "var(--color-text)" }}
            >
              International Member of the Association of Swiss Private Investigators
            </h3>
            <p className="mb-8" style={{ color: "var(--color-muted)", fontSize: "1.0625rem", lineHeight: 1.85 }}>
              The FSPD has represented private investigators in Switzerland since 1952. Hardesh
              Bhardwaj was admitted as an International Member in November 2026. Members pledge
              to follow the association&apos;s code of ethics, discretion and integrity.
            </p>

            <dl className="mb-10" style={{ borderTop: "1px solid var(--color-border)" }}>
              {fspdFacts.map((f) => (
                <div
                  key={f.term}
                  className="grid sm:grid-cols-3 gap-1 sm:gap-6 py-4"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <dt className="eyebrow" style={{ paddingTop: "0.2rem" }}>
                    {f.term}
                  </dt>
                  <dd className="sm:col-span-2" style={{ color: "var(--color-text)", fontSize: "1.0625rem" }}>
                    {f.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="/portfolio/fspd-membership-certificate.pdf"
              target="_blank"
              rel="noopener"
              className="btn-ghost-gold"
            >
              View the membership certificate
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="lg:col-span-6">
            <a
              href="/portfolio/fspd-membership-certificate.pdf"
              target="_blank"
              rel="noopener"
              className="block relative mx-auto"
              style={{ maxWidth: "36rem" }}
              aria-label="Open the FSPD membership certificate (PDF)"
            >
              <span
                aria-hidden="true"
                className="absolute rounded-xl"
                style={{ inset: 0, transform: "translate(14px, 14px)", border: "1px solid var(--color-gold-line)" }}
              />
              <span
                className="relative block rounded-xl overflow-hidden aspect-[1600/1131]"
                style={{ border: "1px solid var(--color-gold-line)", boxShadow: "0 30px 60px -30px rgba(0,0,0,0.7)" }}
              >
                <Image
                  src="/images/home/fspd-certificate.webp"
                  alt="Certificate of Membership naming Hardesh Bhardwaj of ADA Advance Detective Agency an International Member of the Association of Swiss Private Investigators FSPD, admitted 3 November 2026, signed by President Christian Mönch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 36rem"
                  className="object-cover"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
