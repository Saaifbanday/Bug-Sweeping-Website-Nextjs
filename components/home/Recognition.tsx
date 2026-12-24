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
      </div>
    </section>
  );
}
