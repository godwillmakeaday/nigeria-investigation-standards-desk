import { suspicionFramework } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function SuspicionEvidence() {
  return (
    <section className="section-shell" id="framework">
      <SectionHeader eyebrow="Suspicion vs Evidence Framework" title="Suspicion begins the inquiry. Evidence carries the file.">
        <p>
          A disciplined investigation separates allegation, suspicion, reasonable suspicion, evidence, and proof. Each stage has a different legal and practical meaning.
        </p>
      </SectionHeader>

      <div className="framework-grid">
        {suspicionFramework.map((item, index) => (
          <article className="framework-card" key={item.title}>
            <div className="card-number">0{index + 1}</div>
            <span className="status-badge">{item.label}</span>
            <h3>{item.title}</h3>
            <p className="example">Example: “{item.example}”</p>
            <p>{item.note}</p>
          </article>
        ))}
      </div>

      <div className="doctrine-card centered">
        <p>“Investigative relevance is not the same thing as criminal responsibility.”</p>
      </div>
    </section>
  );
}
