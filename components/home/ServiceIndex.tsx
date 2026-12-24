import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Offices and boardrooms",
    body: "Executive offices, meeting rooms and the places confidential decisions are discussed.",
    items: ["Boardrooms and conference rooms", "Ceilings, light fittings, smoke detectors", "Telephone systems and VoIP handsets"],
  },
  {
    title: "Residences",
    body: "Private homes, rented flats and villas, including the rooms where privacy matters most.",
    items: ["Bedrooms, bathrooms and dressing areas", "Home offices and study rooms", "Wi-Fi routers and smart-home devices"],
  },
  {
    title: "Listening devices",
    body: "Hidden microphones and transmitters, whether they broadcast, record or use a SIM card.",
    items: ["RF and GSM transmitters", "Voice-activated recorders", "Devices that are switched off"],
  },
  {
    title: "Hidden cameras",
    body: "Covert lenses in rooms, fittings and everyday objects, wired or wireless.",
    items: ["Pinhole and Wi-Fi IP cameras", "Cameras inside chargers and clocks", "Changing areas and bathrooms"],
  },
  {
    title: "Phones and lines",
    body: "Signs of compromise on mobile phones, and taps on landline and IP telephone systems.",
    items: ["Spyware and stalkerware checks", "Landline and VoIP line analysis", "Bluetooth and Wi-Fi devices"],
  },
  {
    title: "Vehicles",
    body: "GPS trackers and listening devices in personal, family and company vehicles.",
    items: ["Live GPS trackers and data loggers", "OBD port and dashboard cavities", "Under-body and wheel-arch checks"],
  },
];

export default function ServiceIndex() {
  return (
    <section
      id="services"
      className="py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-surface)", borderTop: "1px solid var(--color-border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">Services</p>
            <h2 className="section-title mb-6">What a sweep covers</h2>
            <p className="section-subtitle">
              Six kinds of work, often combined in one visit. The scope is agreed with you first,
              so the time is spent where the concern actually is.
            </p>
          </div>
          <Link href="/services" className="btn-ghost-gold whitespace-nowrap self-start md:self-auto">
            All services
            <ArrowRight size={16} />
          </Link>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-3" style={{ borderTop: "1px solid var(--color-border)" }}>
          {services.map((s, i) => (
            <li
              key={s.title}
              className="py-9 md:pr-10"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <span className="font-display block mb-4 gold-text" style={{ fontSize: "1.25rem", fontWeight: 500 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-3" style={{ color: "var(--color-text)", fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.3 }}>
                {s.title}
              </h3>
              <p className="mb-5" style={{ color: "var(--color-muted)", lineHeight: 1.75 }}>
                {s.body}
              </p>
              <ul className="flex flex-col gap-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-base" style={{ color: "var(--color-muted)" }}>
                    <span
                      aria-hidden="true"
                      className="mt-3 shrink-0"
                      style={{ width: "14px", height: "1px", backgroundColor: "var(--color-accent)" }}
                    />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
