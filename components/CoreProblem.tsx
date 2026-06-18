import { SectionHeader } from "./SectionHeader";

const inquiryPoints = [
  "facts",
  "scene inquiry",
  "witness accounts",
  "recovery",
  "access",
  "motive",
  "communication",
  "movement",
  "documentary records",
  "corroboration"
];

export function CoreProblem() {
  return (
    <section className="section-shell" id="core-problem">
      <SectionHeader eyebrow="The core problem" title="When suspicion is treated as conclusion, the case file becomes weak before it reaches review.">
        <p>
          Many criminal investigations fail because suspicion is treated as conclusion. Police may properly begin with suspicion, but they must test it through facts, scene inquiry, witness accounts, recovery, access, motive, communication, movement, documentary records, and corroboration.
        </p>
      </SectionHeader>

      <div className="problem-grid">
        <div className="doctrine-card large">
          <p>
            “An allegation must be converted into evidence. Evidence must have a trail. A case file must tell the story of how suspicion became proof.”
          </p>
        </div>
        <div className="index-card">
          <h3>Investigation-quality failure often begins when:</h3>
          <ul className="disciplined-list">
            <li>the nearest person becomes the suspect;</li>
            <li>the poorest person becomes the accused;</li>
            <li>the vulnerable person becomes the pressure point;</li>
            <li>the real offender remains outside the file.</li>
          </ul>
        </div>
      </div>

      <div className="tag-wall" aria-label="Facts that should be tested">
        {inquiryPoints.map((point) => (
          <span key={point}>{point}</span>
        ))}
      </div>
    </section>
  );
}
