const heroCtas = [
  { label: "Explore Investigation Standards", href: "#registry", primary: true },
  { label: "Check Suspicion vs Evidence", href: "#framework" },
  { label: "Submit an Investigation Concern", href: "#submit" },
  { label: "Read Police Station Rights", href: "#rights" }
];

export function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Public-interest investigation standards observatory</p>
          <h1>
            Nigeria Investigation Standards Desk is a public-interest legal information system for criminal investigation literacy, evidence discipline, police-station due process, public infrastructure crime documentation, and lawful accountability in Nigeria.
          </h1>
          <p className="hero-lede">
            Nigeria does not only have a crime problem. Nigeria has an investigation-quality problem. Suspicion is a starting point for investigation, not a substitute for evidence.
          </p>
          <div className="hero-actions" aria-label="Hero actions">
            {heroCtas.map((cta) => (
              <a key={cta.href} className={cta.primary ? "button primary" : "button"} href={cta.href}>
                {cta.label}
              </a>
            ))}
          </div>
          <p className="trust-line">For public legal education only. Not a substitute for police, courts, lawyers, or emergency services.</p>
        </div>

        <aside className="hero-panel" aria-label="Investigation discipline snapshot">
          <div className="panel-topline">
            <span>Case-quality lens</span>
            <span className="status-badge sober">Due process</span>
          </div>
          <div className="evidence-stack">
            <div>
              <small>01</small>
              <strong>Allegation</strong>
              <span>What exactly is being alleged?</span>
            </div>
            <div>
              <small>02</small>
              <strong>Suspicion</strong>
              <span>Why is this person or event relevant?</span>
            </div>
            <div>
              <small>03</small>
              <strong>Evidence</strong>
              <span>What fact connects the allegation to a person?</span>
            </div>
            <div>
              <small>04</small>
              <strong>Proof</strong>
              <span>Can the file lawfully support responsibility?</span>
            </div>
          </div>
          <blockquote>
            “Investigative relevance is not the same thing as criminal responsibility.”
          </blockquote>
        </aside>
      </div>
    </section>
  );
}
