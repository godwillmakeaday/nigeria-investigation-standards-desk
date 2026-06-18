import { auditQuestions, statusSystem } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function CaseFileAudit() {
  return (
    <section className="section-shell audit-section" id="audit">
      <SectionHeader eyebrow="Case File Quality Audit" title="An investigation file should show work, not merely pressure.">
        <p>
          This audit checklist is designed for early review by citizens, lawyers, families, institutions, and public-interest monitors. It helps distinguish a lead from a conclusion and a gap from proof.
        </p>
      </SectionHeader>

      <div className="audit-layout">
        <div className="checklist-panel" aria-label="Case file audit checklist">
          {auditQuestions.map((question, index) => (
            <label className="check-row" key={question}>
              <input type="checkbox" aria-label={question} />
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{question}</strong>
            </label>
          ))}
        </div>
        <aside className="status-panel">
          <h3>Status system</h3>
          <p>Use a cautious status label until the file shows a reliable evidence trail.</p>
          <div className="status-cloud">
            {statusSystem.map((status) => (
              <span className="status-badge" key={status}>{status}</span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
