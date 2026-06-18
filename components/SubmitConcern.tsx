import { concernFields, requestTypes } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function SubmitConcern() {
  return (
    <section className="section-shell submit-section" id="submit">
      <SectionHeader eyebrow="Submit an Investigation Concern" title="Record the concern without publishing unverified accusations.">
        <p>
          The submission structure is for documentation guidance and case-quality review. It is not a public allegation board. Names, accusations, and sensitive details should be handled carefully, lawfully, and with due respect for all affected persons.
        </p>
      </SectionHeader>

      <form className="concern-form" aria-label="Investigation concern form preview">
        {concernFields.map((field) => {
          if (field === "What happened" || field === "What evidence exists" || field === "What investigation steps appear missing") {
            return (
              <label className="form-field full" key={field}>
                <span>{field}</span>
                <textarea placeholder="Write a careful factual summary. Avoid insults, rumours, and public accusations." rows={4} />
              </label>
            );
          }

          if (field === "Request type") {
            return (
              <label className="form-field" key={field}>
                <span>{field}</span>
                <select defaultValue="">
                  <option value="" disabled>Select request type</option>
                  {requestTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>
            );
          }

          if (field === "Urgency level") {
            return (
              <label className="form-field" key={field}>
                <span>{field}</span>
                <select defaultValue="">
                  <option value="" disabled>Select urgency</option>
                  <option>Routine documentation</option>
                  <option>Time-sensitive rights concern</option>
                  <option>Detention or vulnerability concern</option>
                  <option>Public infrastructure incident</option>
                </select>
              </label>
            );
          }

          return (
            <label className="form-field" key={field}>
              <span>{field}</span>
              <input placeholder={field} />
            </label>
          );
        })}
        <div className="form-footer full">
          <p>“Submissions do not create legal representation, emergency response, or official police action.”</p>
          <button type="button" className="button primary">Preview submission pathway</button>
        </div>
      </form>
    </section>
  );
}
