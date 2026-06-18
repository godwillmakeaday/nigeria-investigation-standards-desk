import { evidenceFlow } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function EvidenceGenealogy() {
  return (
    <section className="section-shell genealogy-section" id="methodology">
      <SectionHeader eyebrow="Evidence Genealogy Doctrine" title="Evidence has genealogy.">
        <p>
          A proper case file should show how evidence was born, where it came from, who handled it, what it proves, what it does not prove, and how it connects to the allegation.
        </p>
      </SectionHeader>

      <div className="genealogy-card">
        <div className="flow-line" aria-label="Evidence flow visual">
          {evidenceFlow.map((step, index) => (
            <div className="flow-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="method-grid">
        <article>
          <h3>What it proves</h3>
          <p>Each fact should identify its function: identity, access, ownership, movement, possession, intention, injury, loss, damage, recovery, or corroboration.</p>
        </article>
        <article>
          <h3>What it does not prove</h3>
          <p>Evidence discipline also records limits. A fact may show presence without participation, negligence without theft, or relevance without responsibility.</p>
        </article>
        <article>
          <h3>Who handled it</h3>
          <p>Documents, exhibits, phones, tools, photographs, and recovered property require a traceable handling story to protect reliability.</p>
        </article>
      </div>
    </section>
  );
}
