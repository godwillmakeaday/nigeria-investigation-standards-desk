import { authoritySignals } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function AuthoritySignals() {
  return (
    <section className="section-shell authority-section">
      <SectionHeader eyebrow="Why This Desk Matters" title="Better investigation standards protect everyone in the justice chain.">
        <p>
          The same discipline that protects a suspect from wrongful accusation also protects victims from weak case files and protects police from pressure-driven investigation failures.
        </p>
      </SectionHeader>

      <div className="signal-grid">
        {authoritySignals.map((signal) => (
          <article className="signal-card" key={signal}>
            <span aria-hidden="true">§</span>
            <p>{signal}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
