import { Phone, ArrowRight } from "lucide-react";

interface ContactCTAProps {
  title?: string;
  subtitle?: string;
  variant?: "dark" | "accent";
}

// Both variants sit on navy. The "accent" variant carries a gold frame instead of a
// solid gold fill, because light text on gold fails contrast and dark text on a full
// gold band reads as a sale banner rather than a private consultancy.
export default function ContactCTA({
  title = "You Should Contact Us for Professional Bug Sweep Services",
  subtitle,
  variant = "dark",
}: ContactCTAProps) {
  const framed = variant === "accent";

  return (
    <section
      className="py-14"
      style={{
        background: "linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-card) 100%)",
        borderTop: `1px solid ${framed ? "var(--color-gold-line)" : "var(--color-border)"}`,
        borderBottom: `1px solid ${framed ? "var(--color-gold-line)" : "var(--color-border)"}`,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2
              className="font-display text-2xl md:text-3xl font-semibold mb-2"
              style={{ color: "var(--color-text)", lineHeight: 1.25 }}
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-base" style={{ color: "var(--color-muted)" }}>
                {subtitle}
              </p>
            )}
          </div>
          <div className="shrink-0">
            <a
              href="https://wa.me/918882732221"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Phone size={16} />
              Contact Us Now
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
