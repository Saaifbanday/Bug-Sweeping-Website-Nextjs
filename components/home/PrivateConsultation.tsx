import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

const channels = [
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 888 273 2221",
    href: "https://wa.me/918882732221",
    external: true,
  },
  { Icon: Phone, label: "Telephone", value: "+91 888 273 2221", href: "tel:+918882732221", external: false },
  {
    Icon: Mail,
    label: "Email",
    value: "info@advancedetectiveagency.com",
    href: "mailto:info@advancedetectiveagency.com",
    external: false,
  },
];

export default function PrivateConsultation() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-28"
      style={{
        background: "radial-gradient(90% 120% at 50% 0%, #131e36 0%, #080d1a 70%)",
        borderTop: "1px solid var(--color-gold-line)",
      }}
    >
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="eyebrow mb-5">Private consultation</p>
        <h2 className="section-title mb-6">Begin with a private conversation</h2>
        <p className="section-subtitle mx-auto mb-10">
          Tell us what prompted the concern. A first consultation costs nothing, and we will
          explain what a sweep would cover before anything is arranged. If you suspect a device
          is in the room you are in, call from a different phone and a different room.
        </p>

        <a
          href="https://wa.me/918882732221"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mb-12"
        >
          Request a private consultation
          <ArrowRight size={16} />
        </a>

        <ul className="grid sm:grid-cols-3 gap-4 text-left">
          {channels.map(({ Icon, label, value, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="lux-card flex items-center gap-4 p-5 h-full"
                style={{ textDecoration: "none" }}
              >
                <Icon size={20} style={{ color: "var(--color-accent)", flex: "0 0 auto" }} />
                <span className="min-w-0">
                  <span className="eyebrow block mb-1">{label}</span>
                  <span className="block text-sm" style={{ color: "var(--color-text)", overflowWrap: "anywhere" }}>
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm mt-6" style={{ color: "var(--color-muted)" }}>
          Enquiries from outside India, including Dubai, use the same number.
        </p>
      </div>
    </section>
  );
}
