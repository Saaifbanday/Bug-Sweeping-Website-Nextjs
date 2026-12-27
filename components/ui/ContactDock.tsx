"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, X } from "lucide-react";

const PHONE_DISPLAY = "+91 888 273 2221";
const PHONE_TEL = "tel:+918882732221";
const WHATSAPP =
  "https://wa.me/918882732221?text=" +
  encodeURIComponent("Hello, I would like to discuss a bug sweep.");

function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.2-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5 2.54 0 4.93 1 6.72 2.79a9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5zm8.09-17.59A11.36 11.36 0 0 0 12.04.56C5.73.56.6 5.69.6 12c0 2.02.53 3.98 1.53 5.72L.5 23.5l5.92-1.55A11.4 11.4 0 0 0 12.03 23.4h.01c6.3 0 11.44-5.13 11.44-11.44 0-3.06-1.19-5.93-3.35-8.09z" />
    </svg>
  );
}

// Floating contact control shown on every page. Collapsed it is a single gold button;
// opened it offers WhatsApp and a phone call. Closes on Escape, on an outside click,
// and after either option is chosen.
export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("touchstart", onClick, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("touchstart", onClick);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="contact-dock" data-open={open ? "true" : "false"}>
      <div id="contact-dock-menu" className="contact-dock-menu" aria-hidden={!open}>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-dock-option"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          <span className="contact-dock-icon contact-dock-icon-wa">
            <WhatsAppGlyph />
          </span>
          <span className="contact-dock-text">
            <span className="contact-dock-label">WhatsApp</span>
            <span className="contact-dock-sub">Message us privately</span>
          </span>
        </a>
        <a
          href={PHONE_TEL}
          className="contact-dock-option"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          <span className="contact-dock-icon">
            <Phone size={19} />
          </span>
          <span className="contact-dock-text">
            <span className="contact-dock-label">Call</span>
            <span className="contact-dock-sub">{PHONE_DISPLAY}</span>
          </span>
        </a>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className="contact-dock-toggle"
        aria-expanded={open}
        aria-controls="contact-dock-menu"
        aria-label={open ? "Close contact options" : "Contact us by WhatsApp or phone"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="contact-dock-toggle-icon" data-show={!open}>
          <Phone size={22} />
        </span>
        <span className="contact-dock-toggle-icon" data-show={open}>
          <X size={24} />
        </span>
      </button>
    </div>
  );
}
