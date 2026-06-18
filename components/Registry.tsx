import { registryCategories, registryFields } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function Registry() {
  return (
    <section className="section-shell registry-section" id="registry">
      <SectionHeader eyebrow="Investigation Standards Registry" title="A category-by-category guide to the questions a case file should answer.">
        <p>
          The registry is not a crime bulletin. It is an index of investigation standards, evidence concerns, assumptions to avoid, recurring failures, and safeguards that should protect all sides of a criminal allegation.
        </p>
      </SectionHeader>

      <div className="registry-table" role="table" aria-label="Investigation standards registry">
        <div className="registry-row registry-head" role="row">
          <div role="columnheader">Matter category</div>
          {registryFields.map((field) => (
            <div role="columnheader" key={field}>{field}</div>
          ))}
        </div>
        {registryCategories.map((category, index) => (
          <div className="registry-row" role="row" key={category}>
            <div className="registry-category" role="cell">
              <span>REG-{String(index + 1).padStart(2, "0")}</span>
              <strong>{category}</strong>
            </div>
            <div role="cell">Who complained, what happened, where did it happen, who had access, and what fact makes a person relevant?</div>
            <div role="cell">Scene notes, witness accounts, ownership records, recovery, movement, communication, exhibits, and corroboration.</div>
            <div role="cell">Presence, poverty, employment role, community suspicion, prior history, or pressure from complainants should not be treated as proof.</div>
            <div role="cell">No scene visit, forced confession, ignored alternatives, weak exhibit handling, undocumented interviews, and conclusion before inquiry.</div>
            <div role="cell">Notice of allegation, voluntary statement, humane treatment, counsel access, bail consideration, and careful case-file review.</div>
          </div>
        ))}
      </div>
    </section>
  );
}
