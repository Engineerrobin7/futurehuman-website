import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/hero/hero-section";
import { TrustedBySection } from "@/components/sections/trusted-by";
import { SmartbandSection } from "@/components/sections/smartband-section";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { MemorySection } from "@/components/sections/memory-section";
import { ProactiveSection } from "@/components/sections/proactive-section";
import { MeetingPrepSection } from "@/components/sections/meeting-prep-section";
import { MeetingNotesSection } from "@/components/sections/meeting-notes-section";
import { FollowUpsSection } from "@/components/sections/follow-ups-section";
import { RoutinesSection } from "@/components/sections/routines-section";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main" className="relative">
        <HeroSection />
        <TrustedBySection />
        <SmartbandSection />
        <HowItWorksSection />
        <MemorySection />
        <ProactiveSection />
        <MeetingPrepSection />
        <MeetingNotesSection />
        <FollowUpsSection />
        <RoutinesSection />
      </main>
      <SiteFooter />
    </>
  );
}
