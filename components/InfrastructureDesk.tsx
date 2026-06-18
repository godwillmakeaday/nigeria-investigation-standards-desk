import { infrastructureItems } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

export function InfrastructureDesk() {
  return (
    <section className="section-shell infrastructure" id="infrastructure">
      <SectionHeader eyebrow="Public Infrastructure Crime Desk" title="Documenting community harm without lowering investigation standards.">
        <p>
          This desk covers transformer theft, cable theft, utility vandalism, school property theft, hospital equipment theft, water infrastructure damage, streetlight vandalism, and community assets. It is not sensational crime reporting. It documents how public infrastructure crimes affect communities and how investigations should be responsibly handled.
        </p>
      </SectionHeader>

      <div className="asset-grid">
        {infrastructureItems.map((item) => (
          <article className="asset-card" key={item}>
            <span className="mini-label">Community asset</span>
            <h3>{item}</h3>
            <p>Record ownership, location, access control, maintenance history, witnesses, damage, recovery trail, and community impact.</p>
          </article>
        ))}
      </div>

      <div className="doctrine-card wide">
        <p>“Public infrastructure theft harms a community, but the seriousness of the offence must not lower the standard of investigation.”</p>
      </div>
    </section>
  );
}
