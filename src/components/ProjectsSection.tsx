"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectCover } from "./ProjectCover";

const HOME_PROJECTS = PROJECTS.filter((project) => project.homeGrid);

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activePreviewSlug, setActivePreviewSlug] = useState<string>(
    HOME_PROJECTS[0]?.slug ?? ""
  );

  const filteredProjects =
    selectedCategory === "All"
      ? HOME_PROJECTS
      : HOME_PROJECTS.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 md:py-[92px] xl:px-0"
    >
      <div className="flex flex-col gap-[28px]">
        {/* Projects header & filter bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[660px] flex-col items-start gap-[18px]">
            <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
              SELECTED WORK · FLAGSHIP HIGHLIGHTS
            </p>

            <h2 className="pb-[8px] font-display text-[clamp(3.25rem,7vw,6rem)] font-normal leading-[0.86] tracking-[-0.065em] text-[#f6f1e7]">
              <span className="block">Selected</span>
              <span className="block">Projects</span>
            </h2>

            <p className="pb-[10px] font-sans text-[18px] font-normal leading-[31px] text-[#a9b3aa] sm:text-[20px]">
              Highlights spanning international robotics research in Japan,
              applied AI, native Rust systems, and full-stack products. Hover
              any card to preview or click to open its full case study.
            </p>

            <div
              role="tablist"
              aria-label="Filter featured projects by category"
              className="flex flex-wrap items-center gap-[10px]"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category);
                      const nextVisible =
                        category === "All"
                          ? HOME_PROJECTS
                          : HOME_PROJECTS.filter((p) =>
                              p.categories.includes(category)
                            );
                      if (
                        nextVisible.length > 0 &&
                        !nextVisible.some((p) => p.slug === activePreviewSlug)
                      ) {
                        setActivePreviewSlug(nextVisible[0].slug);
                      }
                    }}
                    className={`inline-flex h-[39px] items-center justify-center rounded-full border px-[14px] py-[9px] font-mono text-[12px] leading-[18.6px] transition-colors ${
                      isActive
                        ? "border-[#d99a2b] bg-[#d99a2b] text-[#0b0f0e]"
                        : "border-[#f6f1e724] text-[#f6f1e7] hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            href="/projects"
            className="inline-flex h-[42px] items-center justify-center self-start rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[15px] font-bold text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#d99a2b] hover:text-[#d99a2b] lg:self-end"
          >
            View all {PROJECTS.length} works →
          </Link>
        </div>

        {/* 3-column checkerboard alternating Cream / Dark card grid */}
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isLight =
              selectedCategory === "All"
                ? project.theme === "light"
                : index % 2 === 0;
            const isExpanded = activePreviewSlug === project.slug;

            return (
              <article
                key={project.slug}
                onMouseEnter={() => setActivePreviewSlug(project.slug)}
                onFocus={() => setActivePreviewSlug(project.slug)}
                className={`group flex min-h-[362px] flex-col overflow-hidden rounded-[22px] border p-px shadow-[0px_20px_60px_0px_rgba(0,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "border-[#17201c29] bg-[#f3efe3]"
                    : "border-[#f6f1e724] bg-[#151c19]"
                }`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex flex-1 flex-col text-left focus:outline-none"
                >
                  {/* Cover visual */}
                  <div className="relative h-[160px] w-full shrink-0 overflow-hidden rounded-t-[20px]">
                    <ProjectCover
                      project={project}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 387px"
                    />
                  </div>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col gap-[12px] p-[20px]">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`font-mono text-[12px] leading-[18.6px] ${
                          isLight ? "text-[#59645c]" : "text-[#a9b3aa]"
                        }`}
                      >
                        {project.meta}
                      </p>
                    </div>

                    <h3
                      className={`font-display text-[25px] font-normal leading-[26.25px] tracking-[-1px] ${
                        isLight ? "text-[#17201c]" : "text-[#f6f1e7]"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`font-sans text-[16px] font-normal leading-[24.8px] ${
                        isLight ? "text-[#17201c]" : "text-[#a9b3aa]"
                      }`}
                    >
                      {project.gridDescription}
                    </p>

                    {/* Expandable hover preview tray */}
                    <div className="mt-auto pt-2">
                      {isExpanded ? (
                        <div className="border-t border-[#d99a2b73] bg-[#d99a2b1a] px-[16px] py-[16px] transition-all duration-200">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`font-sans text-[14px] font-bold leading-[21.7px] ${
                                isLight ? "text-[#17201c]" : "text-[#f6f1e7]"
                              }`}
                            >
                              Expanded preview
                            </p>
                            {project.isPrivateRepo && (
                              <span
                                className={`font-mono text-[10px] uppercase tracking-[0.06em] ${
                                  isLight ? "text-[#59645c]" : "text-[#a9b3aa]"
                                }`}
                              >
                                Private
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-1 font-sans text-[14px] font-normal leading-[21.7px] ${
                              isLight ? "text-[#17201c]" : "text-[#f6f1e7]/90"
                            }`}
                          >
                            {project.previewSummary}{" "}
                            <span
                              aria-hidden="true"
                              className="inline-block whitespace-nowrap font-mono font-bold text-[#d99a2b] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              ↗
                            </span>
                          </p>
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="h-[10px] w-full border-t border-[#d99a2b40] bg-[#d99a2b14] transition-all duration-200"
                        />
                      )}
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {/* Archive callout bar */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-[20px] border border-[#f6f1e724] bg-[#151c19] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
              COMPLETE PORTFOLIO ARCHIVE
            </p>
            <p className="mt-1 font-sans text-[16px] leading-[24.8px] text-[#a9b3aa]">
              Includes NFreader, Sigil (Rust CLI), rPPG, Yeah!Buddy PWA, AIna,
              ENIAC 2019 publication, UNESP fellowships, and algorithm archives.
            </p>
          </div>
          <Link
            href="/projects"
            className="amber-cta-shadow inline-flex h-[42px] shrink-0 items-center justify-center rounded-full bg-[#d99a2b] px-[20px] font-sans text-[15px] font-extrabold text-[#0b0f0e] whitespace-nowrap transition-transform hover:scale-[1.02] hover:brightness-105"
          >
            Browse all {PROJECTS.length} projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
