import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";
import { ProjectCover } from "./ProjectCover";

export function FeaturedPreviewSection() {
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <section
      id="featured"
      className="mx-auto max-w-[1200px] px-6 sm:px-8 xl:px-0"
    >
      <div className="flex flex-col gap-[28px] border-t border-[#f6f1e724] py-16 md:py-[96px]">
        {/* Section header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col">
            <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
              FEATURED PREVIEW
            </p>
            <h2 className="font-display text-[36px] font-normal leading-[1] tracking-[-0.05em] text-[#f6f1e7] sm:text-[48px]">
              Projects built as case studies.
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
          >
            Open projects page
          </Link>
        </div>

        {/* 3 alternating horizontal case-study cards */}
        <div className="flex flex-col gap-[16px]">
          {featuredProjects.map((project) => {
            const isLight = project.theme === "light";

            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`group grid w-full grid-cols-1 items-center gap-[22px] rounded-[22px] border px-[18px] py-[19px] text-left transition-all duration-200 hover:-translate-y-0.5 md:grid-cols-[260px_minmax(0,1fr)_auto] ${
                  isLight
                    ? "border-[#17201c29] bg-[#f3efe3] hover:shadow-[0px_20px_40px_rgba(0,0,0,0.28)]"
                    : "border-[#f6f1e724] bg-[#151c19] hover:border-[#f6f1e745] hover:shadow-[0px_20px_40px_rgba(0,0,0,0.34)]"
                }`}
              >
                <div className="relative h-[180px] w-full overflow-hidden rounded-[16px] md:h-[150px]">
                  <ProjectCover
                    project={project}
                    sizes="(max-width: 768px) 100vw, 260px"
                    compact
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
                      {project.eyebrow}
                    </span>
                    {project.isPrivateRepo && (
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                          isLight
                            ? "border-[#17201c29] text-[#59645c]"
                            : "border-[#f6f1e724] text-[#a9b3aa]"
                        }`}
                      >
                        Private Repo
                      </span>
                    )}
                  </div>
                  <h3
                    className={`font-display text-[25px] font-normal leading-[26.25px] tracking-[-1px] ${
                      isLight ? "text-[#17201c]" : "text-[#f6f1e7]"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`mt-1 font-sans text-[16px] font-normal leading-[24.8px] ${
                      isLight ? "text-[#17201c]" : "text-[#a9b3aa]"
                    }`}
                  >
                    {project.featuredDescription}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={`flex size-[44px] shrink-0 items-center justify-center justify-self-end rounded-full border transition-all duration-200 ${
                    isLight
                      ? "border-[#17201c] text-[#17201c] group-hover:bg-[#17201c] group-hover:text-[#f3efe3]"
                      : "border-[#f6f1e7] text-[#f6f1e7] group-hover:bg-[#f6f1e7] group-hover:text-[#0b0f0e]"
                  }`}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
