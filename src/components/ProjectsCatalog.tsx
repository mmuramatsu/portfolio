"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectCover } from "./ProjectCover";

const TIERS: {
  id: ProjectItem["tier"];
  eyebrow: string;
  heading: string;
  subtitle: string;
}[] = [
  {
    id: "flagship",
    eyebrow: "01 / FLAGSHIP SHOWCASE",
    heading: "Featured Systems & International Research",
    subtitle:
      "Highlighted works across Tokyo humanoid robotics, startup biofeedback, native Rust networking, multimodal LLMs, and USP biosignal R&D.",
  },
  {
    id: "engineering",
    eyebrow: "02 / PRODUCTS, SYSTEMS & APPLIED AI",
    heading: "Commercial Software, Rust Tools & Open Source",
    subtitle:
      "Production e-commerce software, pure Rust CLI tooling, real-time computer vision rPPG pipelines, and offline-first full-stack apps.",
  },
  {
    id: "academic",
    eyebrow: "03 / PUBLICATIONS, FELLOWSHIPS & PRACTICE",
    heading: "Scientific Contributions & Foundations",
    subtitle:
      "Peer-reviewed deep learning research (ENIAC 2019), Petrobras & IGCE undergraduate fellowships, and multi-language algorithm archives.",
  },
];

function ProjectGridCard({
  project,
  isLight,
}: {
  project: ProjectItem;
  isLight: boolean;
}) {
  return (
    <article
      className={`group flex min-h-[372px] flex-col overflow-hidden rounded-[22px] border p-px shadow-[0px_20px_60px_0px_rgba(0,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 ${
        isLight
          ? "border-[#17201c29] bg-[#f3efe3]"
          : "border-[#f6f1e724] bg-[#151c19]"
      }`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-1 flex-col text-left focus:outline-none"
      >
        <div className="relative h-[168px] w-full shrink-0 overflow-hidden rounded-t-[20px]">
          <ProjectCover
            project={project}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 387px"
          />
        </div>

        <div className="flex flex-1 flex-col gap-[12px] p-[20px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] leading-[17px] ${
                isLight ? "text-[#59645c]" : "text-[#a9b3aa]"
              }`}
            >
              {project.meta}
            </span>
          </div>

          <h3
            className={`font-display text-[24px] font-normal leading-[26px] tracking-[-0.04em] ${
              isLight ? "text-[#17201c]" : "text-[#f6f1e7]"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`font-sans text-[15px] font-normal leading-[23.5px] ${
              isLight ? "text-[#17201c]" : "text-[#a9b3aa]"
            }`}
          >
            {project.gridDescription}
          </p>

          <div className="mt-auto flex flex-col gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                  isLight
                    ? "border-[#17201c29] text-[#17201c]"
                    : "border-[#f6f1e724] bg-[#f6f1e70a] text-[#f6f1e7]"
                }`}
              >
                {project.status}
              </span>
              {project.isPrivateRepo && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                    isLight
                      ? "border-[#b8663b55] text-[#b8663b]"
                      : "border-[#d99a2b55] text-[#d99a2b]"
                  }`}
                >
                  Private Repo
                </span>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#d99a2b40] bg-[#d99a2b14] px-3.5 py-2.5 transition-colors group-hover:border-[#d99a2b80] group-hover:bg-[#d99a2b22]">
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                  isLight ? "text-[#17201c]" : "text-[#f6f1e7]"
                }`}
              >
                Read case study
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[13px] font-bold text-[#d99a2b] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function ProjectsCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const isFiltered = selectedCategory !== "All" || normalizedQuery.length > 0;

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.title,
        project.eyebrow,
        project.meta,
        project.status,
        project.gridDescription,
        project.featuredDescription,
        ...project.caseStudy.stack,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery]);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 sm:px-8 md:py-[80px] xl:px-0">
      {/* Header */}
      <div className="flex flex-col gap-[20px]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#a9b3aa] transition-colors hover:text-[#d99a2b]"
          >
            ← Back to Home
          </Link>
          <span className="font-mono text-[12px] text-[#f6f1e724]">/</span>
          <span className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
            PROJECTS CATALOG ({PROJECTS.length})
          </span>
        </div>

        <h1 className="font-display text-[clamp(3.1rem,7.2vw,6rem)] font-normal leading-[0.88] tracking-[-0.065em] text-[#f6f1e7]">
          All Projects &amp; Research
        </h1>

        <p className="max-w-[700px] font-sans text-[18px] leading-[1.55] text-[#a9b3aa] sm:text-[20px]">
          Complete archive of my engineering systems, open-source repositories,
          startup prototypes, commercial software, and academic publications at
          USP, Waseda University (Tokyo), and UNESP.
        </p>

        {/* Controls: Category pills + Search */}
        <div className="mt-2 flex flex-col justify-between gap-4 border-y border-[#f6f1e724] py-5 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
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
                  onClick={() => setSelectedCategory(category)}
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

          <div className="flex items-center gap-3">
            <label htmlFor="project-search" className="sr-only">
              Search projects and technologies
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tech (Rust, PyTorch...)"
              className="h-[40px] w-full rounded-full border border-[#f6f1e724] bg-[#151c19] px-4 font-mono text-[12px] text-[#f6f1e7] placeholder:text-[#a9b3aa]/70 focus:border-[#d99a2b] focus:outline-none sm:w-[290px]"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {isFiltered ? (
        <div className="mt-10">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#a9b3aa]">
              Showing {filteredProjects.length} of {PROJECTS.length} works
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="font-mono text-[12px] text-[#d99a2b] hover:underline"
            >
              Reset filters
            </button>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-[22px] border border-[#f6f1e724] bg-[#151c19] p-10 text-center">
              <p className="font-display text-[24px] text-[#f6f1e7]">
                No matching projects found.
              </p>
              <p className="mt-2 font-sans text-[16px] text-[#a9b3aa]">
                Try clearing your search or selecting another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectGridCard
                  key={project.slug}
                  project={project}
                  isLight={index % 2 === 0}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-12 flex flex-col gap-16">
          {TIERS.map((tier) => {
            const tierProjects = PROJECTS.filter((p) => p.tier === tier.id);

            return (
              <section key={tier.id} className="flex flex-col gap-7">
                <div className="flex flex-col justify-between gap-4 border-l-2 border-[#d99a2b52] pl-5 lg:flex-row lg:items-end">
                  <div>
                    <p className="font-mono text-[12px] font-semibold tracking-[1.44px] uppercase text-[#d99a2b]">
                      {tier.eyebrow}
                    </p>
                    <h2 className="mt-1 font-display text-[32px] font-normal leading-[1.05] tracking-[-0.04em] text-[#f6f1e7] sm:text-[40px]">
                      {tier.heading}
                    </h2>
                  </div>
                  <p className="max-w-[440px] font-sans text-[15px] leading-[23.5px] text-[#a9b3aa]">
                    {tier.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
                  {tierProjects.map((project, index) => (
                    <ProjectGridCard
                      key={project.slug}
                      project={project}
                      isLight={
                        tier.id === "flagship"
                          ? project.theme === "light"
                          : index % 2 === 0
                      }
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
