import { rightsTopics } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function PoliceStationRights() {
  return (
    <section className="section-shell rights-section" id="rights">
      <SectionHeader eyebrow="Police Station Rights Desk" title="Calm documentation, lawful representation, and due process at the police station.">
        <p>
          This section respects lawful policing. It does not encourage obstruction, hostility, confrontation, or evasion. It emphasizes lawful documentation, legal representation, calm communication, and due process.
        </p>
      </SectionHeader>

      <div className="rights-grid">
        {rightsTopics.map((topic) => (
          <article className="rights-card" key={topic.title}>
            <h3>{topic.title}</h3>
            <p>{topic.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
