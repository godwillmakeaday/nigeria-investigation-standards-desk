import { platformIs, platformIsNot } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function PlatformIdentity() {
  return (
    <section className="section-shell split-section" id="about">
      <SectionHeader eyebrow="Platform identity" title="What this platform is / what it is not">
        <p>
          The Desk is designed to improve legal literacy around investigations without turning public safety into spectacle, blame, or fear. It protects the dignity of complainants, suspects, communities, lawful institutions, and victims at the same time.
        </p>
      </SectionHeader>

      <div className="two-column-cards">
        <article className="index-card positive">
          <h3>What it is</h3>
          <ul className="check-list">
            {platformIs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="index-card caution">
          <h3>What it is not</h3>
          <ul className="check-list muted">
            {platformIsNot.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
