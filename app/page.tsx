import { AuthoritySignals } from "@/components/AuthoritySignals";
import { CaseFileAudit } from "@/components/CaseFileAudit";
import { ClosingStatement } from "@/components/ClosingStatement";
import { CoreProblem } from "@/components/CoreProblem";
import { EvidenceGenealogy } from "@/components/EvidenceGenealogy";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InfrastructureDesk } from "@/components/InfrastructureDesk";
import { NegligenceLiability } from "@/components/NegligenceLiability";
import { PlatformIdentity } from "@/components/PlatformIdentity";
import { PoliceStationRights } from "@/components/PoliceStationRights";
import { Registry } from "@/components/Registry";
import { SubmitConcern } from "@/components/SubmitConcern";
import { SuspicionEvidence } from "@/components/SuspicionEvidence";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CoreProblem />
        <PlatformIdentity />
        <SuspicionEvidence />
        <Registry />
        <InfrastructureDesk />
        <NegligenceLiability />
        <CaseFileAudit />
        <PoliceStationRights />
        <EvidenceGenealogy />
        <SubmitConcern />
        <AuthoritySignals />
        <ClosingStatement />
      </main>
      <Footer />
    </>
  );
}
