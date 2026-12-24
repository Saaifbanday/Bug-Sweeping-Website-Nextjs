const steps = [
  {
    title: "A private first conversation",
    body: "You describe what prompted the concern. Together we agree what is in scope (rooms, vehicles, phones) and when the work can be done without drawing attention.",
  },
  {
    title: "Radio-frequency analysis",
    body: "A spectrum analyser surveys the radio environment and compares inside against outside, looking for transmitters, GSM devices and Wi-Fi or Bluetooth signals that should not be there.",
  },
  {
    title: "Physical, optical and thermal inspection",
    body: "Non-linear junction detection finds electronics even when they are switched off. Lens detection, thermal imaging and a hands-on search cover what radio analysis cannot.",
  },
  {
    title: "Findings, plainly stated",
    body: "What was found, what was examined, and what a sweep can and cannot establish, explained in plain terms, with the next steps if something was found.",
  },
];

export default function SweepMethod() {
  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Method</p>
            <h2 className="section-title mb-6">How a sweep is conducted</h2>
            <p className="section-subtitle">
              No single instrument finds everything. A sweep layers several methods, each one
              covering a gap the others leave.
            </p>
          </div>
          <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-12">
            {steps.map((s, i) => (
              <li key={s.title} className="pt-6" style={{ borderTop: "1px solid var(--color-gold-line)" }}>
                <span className="font-display block mb-3 gold-text" style={{ fontSize: "2.25rem", fontWeight: 500, lineHeight: 1 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-3" style={{ color: "var(--color-text)", fontSize: "1.1875rem", fontWeight: 700, lineHeight: 1.35 }}>
                  {s.title}
                </h3>
                <p style={{ color: "var(--color-muted)", lineHeight: 1.8 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
