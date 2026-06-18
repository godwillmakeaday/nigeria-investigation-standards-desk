import { negligenceCards } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function NegligenceLiability() {
  return (
    <section className="section-shell" id="negligence">
      <SectionHeader eyebrow="Negligence vs Criminal Liability Desk" title="A person may be negligent without being criminally responsible.">
        <p>
          A guard may be relevant to an investigation because he was on duty, controlled access, failed to report properly, slept on duty, abandoned post, or gave inconsistent explanations. But criminal liability requires more than poor performance. It requires a factual link to participation, agreement, assistance, concealment, benefit, or knowledge of the offence.
        </p>
      </SectionHeader>

      <div className="four-card-grid">
        {negligenceCards.map((card) => (
          <article className="index-card" key={card.title}>
            <span className="mini-label">Classification</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <div className="doctrine-card centered">
        <p>“Poor duty performance may justify disciplinary inquiry. It does not automatically prove theft, conspiracy, or criminal participation.”</p>
      </div>
    </section>
  );
}
