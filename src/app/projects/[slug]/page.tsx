import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { ProjectCover } from "@/components/ProjectCover";
import { getProjectBySlug, PROJECTS } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found — Mario Muramatsu Júnior" };
  }

  return {
    title: `${project.title} — Mario Muramatsu Júnior`,
    description: project.featuredDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const previousProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  return (
    <div className="portfolio-canvas relative min-h-screen w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="portfolio-noise pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-[1040px] flex-1 px-6 py-14 sm:px-8 md:py-[80px] xl:px-0">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.06em]">
            <Link
              href="/projects"
              className="text-[#a9b3aa] transition-colors hover:text-[#d99a2b]"
            >
              ← All Projects
            </Link>
            <span className="text-[#f6f1e724]">/</span>
            <Link
              href="/"
              className="text-[#a9b3aa] transition-colors hover:text-[#f6f1e7]"
            >
              Home
            </Link>
            <span className="text-[#f6f1e724]">/</span>
            <span className="text-[#d99a2b]">{project.period}</span>
          </div>

          {/* Hero header */}
          <header className="mt-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                {project.eyebrow}
              </span>
              <span className="rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-3 py-0.5 font-mono text-[11px] text-[#f6f1e7]">
                {project.status}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.05em] text-[#f6f1e7]">
              {project.title}
            </h1>

            <p className="max-w-[780px] font-sans text-[18px] leading-[1.6] text-[#a9b3aa] sm:text-[20px]">
              {project.caseStudy.overview}
            </p>

            {/* Action links or Private notice */}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              {project.links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={
                    index === 0
                      ? "amber-cta-shadow inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#d99a2b] px-[20px] font-sans text-[15px] font-extrabold text-[#0b0f0e] transition-transform hover:scale-[1.02] hover:brightness-105"
                      : "inline-flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[15px] font-bold text-[#f6f1e7] transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
                  }
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="font-mono text-[13px]">
                    ↗
                  </span>
                </a>
              ))}

              {project.isPrivateRepo && (
                <span className="inline-flex h-[42px] items-center rounded-full border border-[#d99a2b55] bg-[#d99a2b14] px-4 font-mono text-[12px] text-[#d99a2b]">
                  {project.privateLabel ?? "Private Repository"}
                </span>
              )}
            </div>
          </header>

          {/* Visual cover or dedicated detail demo media */}
          <div className="mt-10 overflow-hidden rounded-[24px] border border-[#f6f1e724] bg-[#0e1412] shadow-[0px_24px_50px_rgba(0,0,0,0.35)]">
            {project.detailMedia?.type === "embed" ? (
              <figure className="flex flex-col">
                <div className="relative aspect-video w-full bg-[#0b0f0e]">
                  <iframe
                    src={project.detailMedia.embedUrl}
                    title={project.detailMedia.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full border-0"
                  />
                </div>
                {project.detailMedia.caption && (
                  <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f6f1e724] bg-[#151c19] px-5 py-3 font-mono text-[11px] tracking-[0.04em] text-[#a9b3aa]">
                    <span>{project.detailMedia.caption}</span>
                    <a
                      href={project.detailMedia.externalUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="shrink-0 rounded-full border border-[#d99a2b55] bg-[#d99a2b14] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#d99a2b] transition-colors hover:bg-[#d99a2b] hover:text-[#0b0f0e]"
                    >
                      Open Video ↗
                    </a>
                  </figcaption>
                )}
              </figure>
            ) : project.detailMedia?.type === "image" ? (
              <figure className="flex flex-col">
                <div className="relative w-full bg-[#0b0f0e]">
                  <Image
                    src={project.detailMedia.src}
                    alt={project.detailMedia.alt}
                    width={project.detailMedia.width}
                    height={project.detailMedia.height}
                    unoptimized={project.detailMedia.src.endsWith(".gif")}
                    priority
                    className="block h-auto w-full"
                  />
                </div>
                {project.detailMedia.caption && (
                  <figcaption className="flex items-center justify-between gap-3 border-t border-[#f6f1e724] bg-[#151c19] px-5 py-3 font-mono text-[11px] tracking-[0.04em] text-[#a9b3aa]">
                    <span>{project.detailMedia.caption}</span>
                    <span className="shrink-0 rounded-full border border-[#d99a2b55] bg-[#d99a2b14] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#d99a2b]">
                      GIF
                    </span>
                  </figcaption>
                )}
              </figure>
            ) : (
              <div className="relative h-[240px] w-full sm:h-[360px]">
                <ProjectCover
                  project={project}
                  sizes="(max-width: 1040px) 100vw, 1040px"
                />
              </div>
            )}
          </div>

          {/* Metrics strip — Cream parchment tiles */}
          <section
            aria-label="Key project highlights"
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {project.caseStudy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[20px] border border-[#17201c29] bg-[#f3efe3] p-5 shadow-[0px_18px_40px_rgba(0,0,0,0.22)]"
              >
                <p className="font-mono text-[26px] font-bold leading-[1.25] text-[#b8663b]">
                  {metric.value}
                </p>
                <p className="mt-1 font-sans text-[15px] text-[#17201c]">
                  {metric.label}
                </p>
              </div>
            ))}
          </section>

          {/* Structured case study body */}
          <div className="mt-12 flex flex-col gap-10 border-t border-[#f6f1e724] pt-10">
            {/* 01 / Problem */}
            <section className="grid grid-cols-1 gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                01 / PROBLEM
              </h2>
              <p className="font-sans text-[17px] leading-[1.7] text-[#f6f1e7]/90">
                {project.caseStudy.problem}
              </p>
            </section>

            {/* 02 / Architecture & Mechanism */}
            <section className="grid grid-cols-1 gap-4 border-t border-[#f6f1e724] pt-10 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                02 / ARCHITECTURE
              </h2>
              <div className="flex flex-col gap-6">
                <ol className="relative flex flex-col gap-4 border-l-2 border-[#d99a2b52] pl-6">
                  {project.caseStudy.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="relative rounded-[18px] border border-[#f6f1e724] bg-[#151c19] p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[32px] top-[22px] size-[12px] rounded-full bg-[#d99a2b] shadow-[0px_0px_0px_5px_rgba(217,154,43,0.14)]"
                      />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#d99a2b]">
                        Step 0{index + 1}
                      </span>
                      <p className="mt-1 font-sans text-[16px] leading-[1.6] text-[#f6f1e7]/90">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>

                {project.caseStudy.architectureMedia && (
                  <figure className="overflow-hidden rounded-[20px] border border-[#f6f1e724] bg-[#151c19] shadow-[0px_18px_40px_rgba(0,0,0,0.25)]">
                    <div
                      className={`p-4 sm:p-6 ${
                        project.caseStudy.architectureMedia.lightSurface
                          ? "bg-[#f8f6f0]"
                          : "bg-[#0b0f0e]"
                      }`}
                    >
                      <Image
                        src={project.caseStudy.architectureMedia.src}
                        alt={project.caseStudy.architectureMedia.alt}
                        width={project.caseStudy.architectureMedia.width}
                        height={project.caseStudy.architectureMedia.height}
                        unoptimized={project.caseStudy.architectureMedia.src.endsWith(
                          ".gif"
                        )}
                        className={`mx-auto block h-auto w-full max-w-[780px] ${
                          project.caseStudy.architectureMedia.lightSurface
                            ? "mix-blend-multiply"
                            : ""
                        }`}
                      />
                    </div>
                    {project.caseStudy.architectureMedia.caption && (
                      <figcaption className="border-t border-[#f6f1e724] bg-[#151c19] px-5 py-3 font-mono text-[11px] tracking-[0.04em] text-[#a9b3aa]">
                        {project.caseStudy.architectureMedia.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </section>

            {/* 03 / Key Features */}
            <section className="grid grid-cols-1 gap-4 border-t border-[#f6f1e724] pt-10 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                03 / KEY FEATURES
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.caseStudy.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-[18px] border border-[#f6f1e724] bg-[#151c19] p-5 font-sans text-[15px] leading-[1.6] text-[#a9b3aa]"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* 04 / Impact & Outcomes */}
            <section className="grid grid-cols-1 gap-4 border-t border-[#f6f1e724] pt-10 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                04 / OUTCOME
              </h2>
              <div className="rounded-[20px] border border-[#17201c29] bg-[#f3efe3] p-6">
                <p className="font-sans text-[17px] leading-[1.65] text-[#17201c]">
                  {project.caseStudy.impact}
                </p>
              </div>
            </section>

            {/* 05 / Stack */}
            <section className="grid grid-cols-1 gap-4 border-t border-[#f6f1e724] pt-10 md:grid-cols-[220px_minmax(0,1fr)]">
              <h2 className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                05 / TECH STACK
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.caseStudy.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-3.5 py-2 font-mono text-[12px] text-[#f6f1e7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-14 grid grid-cols-1 gap-4 border-t border-[#f6f1e724] pt-10 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group flex flex-col rounded-[20px] border border-[#f6f1e724] bg-[#151c19] p-5 transition-colors hover:border-[#d99a2b]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#a9b3aa]">
                ← Previous
              </span>
              <span className="mt-1 font-display text-[22px] text-[#f6f1e7] group-hover:text-[#d99a2b]">
                {previousProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-[20px] border border-[#f6f1e724] bg-[#151c19] p-5 text-right transition-colors hover:border-[#d99a2b]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#a9b3aa]">
                Next →
              </span>
              <span className="mt-1 font-display text-[22px] text-[#f6f1e7] group-hover:text-[#d99a2b]">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </main>

        <FooterSection />
      </div>
    </div>
  );
}
