import type { Metadata } from "next";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projects & Research — Mario Muramatsu Júnior",
  description:
    "Complete catalog of software engineering systems, open-source repositories, AI/ML pipelines, robotics HMI research, and academic publications.",
};

export default function ProjectsPage() {
  return (
    <div className="portfolio-canvas relative min-h-screen w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="portfolio-noise pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <ProjectsCatalog />
        </main>
        <FooterSection />
      </div>
    </div>
  );
}
