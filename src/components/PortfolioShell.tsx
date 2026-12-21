import { DeveloperInfoSection } from "./DeveloperInfoSection";
import { ExecutionTimelineSection } from "./ExecutionTimelineSection";
import { FeaturedPreviewSection } from "./FeaturedPreviewSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import { TransitionDivider } from "./TransitionDivider";

export function PortfolioShell() {
  return (
    <div className="portfolio-canvas relative min-h-screen w-full overflow-x-clip">
      {/* Subtle 4% opacity repeating noise overlay */}
      <div
        aria-hidden="true"
        className="portfolio-noise pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <SkillsSection />
          <DeveloperInfoSection />
          <FeaturedPreviewSection />

          <TransitionDivider />

          <ProjectsSection />

          <TransitionDivider />

          <ExecutionTimelineSection />
        </main>

        <FooterSection />
      </div>
    </div>
  );
}
