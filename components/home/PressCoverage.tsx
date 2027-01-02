import { ArrowUpRight } from "lucide-react";

// Coverage of the award announcement dated 30 December 2026. Every link below was opened
// and checked to name Hardesh Bhardwaj before publishing (site-facts.md row 20). Outlet
// names are set as type, not as logo images, because the logos belong to the publishers.
// Aggregators (Google News, Bing News, Jio News, Dailyhunt) are deliberately left out.
type Outlet = {
  name: string;
  region: string;
  href: string;
  style: React.CSSProperties;
};

const serif: React.CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 600 };
const sans: React.CSSProperties = { fontWeight: 800, letterSpacing: "0.02em" };

const outlets: Outlet[] = [
  {
    name: "The Tribune",
    region: "Chandigarh",
    href: "https://www.tribuneindia.com/news/business/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-france/",
    style: { ...serif, fontSize: "1.6rem" },
  },
  {
    name: "Lokmat Times",
    region: "Maharashtra",
    href: "https://www.lokmattimes.com/business/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-a001-w01/",
    style: { ...sans, fontSize: "1.4rem" },
  },
  {
    name: "Punjab Kesari",
    region: "English edition",
    href: "https://english.punjabkesari.com/business/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-france/",
    style: { ...serif, fontSize: "1.55rem", fontStyle: "italic" },
  },
  {
    name: "The Daily Guardian",
    region: "New Delhi",
    href: "https://thedailyguardian.com/india/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-france-786196/",
    style: { ...serif, fontSize: "1.4rem" },
  },
  {
    name: "Big News Network",
    region: "International",
    href: "https://www.bignewsnetwork.com/news/279532878/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-france",
    style: { ...sans, fontSize: "1.2rem", textTransform: "uppercase", letterSpacing: "0.08em" },
  },
  {
    name: "WebIndia123",
    region: "News",
    href: "https://news.webindia123.com/news/Articles/Business/20261230/4538394.html",
    style: { ...sans, fontSize: "1.4rem" },
  },
  {
    name: "Loktej",
    region: "English edition",
    href: "https://english.loktej.com/article/36377/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes--france",
    style: { ...serif, fontSize: "1.6rem" },
  },
];

const ANI_URL =
  "https://aninews.in/news/business/hardesh-bhardwaj-receives-prestigious-wad-investigator-of-the-year-award-2026-in-cannes-france20261230104232/";

export default function PressCoverage() {
  return (
    <section
      aria-labelledby="press-heading"
      className="py-20 sm:py-24"
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="eyebrow mb-5">In the press</p>
          <h2 id="press-heading" className="section-title mb-5">
            The award, as reported
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "1.0625rem", lineHeight: 1.8 }}>
            News of the Investigator of the Year award was carried by ANI and by national and
            regional publications across India, with syndicated coverage abroad.
          </p>
        </div>

        {/* Lead item: ANI */}
        <a
          href={ANI_URL}
          target="_blank"
          rel="noopener"
          className="press-lead group block rounded-2xl mx-auto mb-6 p-8 sm:p-10"
          style={{ maxWidth: "56rem" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <div className="shrink-0 text-center sm:text-left">
              <span
                className="block"
                style={{ fontWeight: 900, fontSize: "3rem", lineHeight: 1, letterSpacing: "0.04em", color: "var(--color-text)" }}
              >
                ANI
              </span>
              <span className="eyebrow block mt-2" style={{ fontSize: "0.65rem" }}>
                Asian News International
              </span>
            </div>
            <div
              className="hidden sm:block self-stretch"
              style={{ width: 1, backgroundColor: "var(--color-gold-line)" }}
              aria-hidden="true"
            />
            <div className="text-center sm:text-left">
              <p
                className="font-display mb-3"
                style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.5rem)", lineHeight: 1.35, color: "var(--color-text)", fontWeight: 500 }}
              >
                &ldquo;Hardesh Bhardwaj receives prestigious WAD Investigator of the Year Award 2026
                in Cannes, France&rdquo;
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-sm font-semibold"
                style={{ color: "var(--color-accent)" }}
              >
                Read on aninews.in, 30 December 2026
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </a>

        {/* Other outlets */}
        <ul className="press-grid mx-auto" style={{ maxWidth: "56rem" }}>
          {outlets.map((o) => (
            <li key={o.name}>
              <a href={o.href} target="_blank" rel="noopener" className="press-mark group">
                <span style={{ ...o.style, color: "var(--color-text)", lineHeight: 1.15 }}>{o.name}</span>
                <span className="press-mark-meta">
                  {o.region}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
                <span className="sr-only"> (opens the article on the publisher&apos;s site)</span>
              </a>
            </li>
          ))}
          <li>
            <div className="press-mark press-mark-more">
              <span className="font-display gold-text" style={{ fontSize: "2rem", fontWeight: 600, lineHeight: 1 }}>
                240+
              </span>
              <span className="press-mark-meta">more news sites, India and abroad</span>
            </div>
          </li>
        </ul>

        <p className="text-center mt-8 text-xs" style={{ color: "var(--color-muted)" }}>
          Coverage of the award announcement of 30 December 2026. Links open the original articles
          on each publisher&apos;s website.
        </p>
      </div>
    </section>
  );
}
