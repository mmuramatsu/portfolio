import Image from "next/image";
import Link from "next/link";
import {
  ABOUT_PROFILE,
  ACADEMIC_LINKS,
  TIMELINE_MILESTONES,
} from "@/data/portfolio";

export function ExecutionTimelineSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 md:py-[92px] xl:px-0"
    >
      <div className="flex flex-col gap-[28px]">
        {/* Section header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col">
            <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
              ABOUT ME / RESUME
            </p>
            <h2 className="font-display text-[36px] font-normal leading-[1] tracking-[-0.05em] text-[#f6f1e7] sm:text-[48px]">
              Execution timeline
            </h2>
          </div>

          <p className="font-sans text-[16px] font-normal leading-[24.8px] text-[#a9b3aa]">
            Education, fellowships, international research, and shipped systems.
          </p>
        </div>

        {/* 2-column sticky sidebar + vertical timeline */}
        <div className="grid grid-cols-1 items-start gap-[36px] lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* Left cream profile sidebar card */}
          <aside className="flex flex-col rounded-[24px] border border-[#17201c29] bg-[#f3efe3] p-[23px] lg:sticky lg:top-[96px]">
            <div className="relative mb-[18px] h-[218px] w-full overflow-hidden rounded-[18px] bg-[#17201c]">
              <Image
                src={ABOUT_PROFILE.portrait}
                alt={ABOUT_PROFILE.name}
                fill
                sizes="(max-width: 1024px) 100vw, 292px"
                className="object-cover"
              />
            </div>

            <h3 className="font-display text-[25px] font-normal leading-[26.25px] tracking-[-1px] text-[#17201c]">
              {ABOUT_PROFILE.name}
            </h3>

            <p className="mt-2 pb-[16px] font-sans text-[15px] font-normal leading-[23.5px] text-[#59645c]">
              {ABOUT_PROFILE.bio}
            </p>

            <div className="flex flex-col gap-[10px]">
              {ABOUT_PROFILE.actions.map((action) => {
                if (action.download) {
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      download="Mario-Muramatsu-Junior-Resume.pdf"
                      className="inline-flex h-[47px] w-full items-center justify-between rounded-full border border-[#17201c29] px-[14px] py-[11px] font-sans text-[16px] font-bold leading-[24.8px] text-[#17201c] transition-colors hover:border-[#17201c66] hover:bg-[#17201c0d]"
                    >
                      <span>{action.label}</span>
                      <span className="font-mono text-[11px] font-normal text-[#59645c]">
                        PDF
                      </span>
                    </a>
                  );
                }

                if (action.external) {
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex h-[47px] w-full items-center justify-between rounded-full border border-[#17201c29] px-[14px] py-[11px] font-sans text-[16px] font-bold leading-[24.8px] text-[#17201c] transition-colors hover:border-[#17201c66] hover:bg-[#17201c0d]"
                    >
                      <span>{action.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[12px] text-[#59645c]"
                      >
                        ↗
                      </span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="inline-flex h-[47px] w-full items-center justify-start rounded-full border border-[#17201c29] px-[14px] py-[11px] font-sans text-[16px] font-bold leading-[24.8px] text-[#17201c] transition-colors hover:border-[#17201c66] hover:bg-[#17201c0d]"
                  >
                    {action.label}
                  </Link>
                );
              })}
            </div>

            {/* Academic profile badges */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#17201c29] pt-4">
              {ACADEMIC_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-[#17201c29] px-2.5 py-1 font-mono text-[11px] text-[#17201c] transition-colors hover:bg-[#17201c] hover:text-[#f3efe3]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Right vertical milestone timeline */}
          <ol className="relative flex flex-col gap-[22px] border-l-2 border-[#d99a2b52] pl-[30px]">
            {TIMELINE_MILESTONES.map((milestone) => {
              const isAmber = milestone.accent === "amber";

              return (
                <li
                  key={`${milestone.period}-${milestone.title}`}
                  className="relative flex flex-col rounded-[20px] border border-[#f6f1e724] bg-[#151c19] p-[23px]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[38px] top-[24px] size-[14px] rounded-[7px] ${
                      isAmber
                        ? "bg-[#d99a2b] shadow-[0px_0px_0px_6px_rgba(217,154,43,0.14)]"
                        : "bg-[#6f8f72] shadow-[0px_0px_0px_6px_rgba(111,143,114,0.14)]"
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[22px] font-semibold leading-[34px] text-[#d99a2b] sm:text-[25px] sm:leading-[38.75px]">
                      {milestone.period}
                    </span>
                    <span className="font-mono text-[12px] tracking-[0.04em] text-[#a9b3aa]">
                      {milestone.organization}
                    </span>
                  </div>

                  <h3 className="mt-0.5 font-display text-[25px] font-normal leading-[28px] tracking-[-1px] text-[#f6f1e7]">
                    {milestone.title}
                  </h3>

                  <p className="mt-2 font-sans text-[16px] font-normal leading-[24.8px] text-[#a9b3aa]">
                    {milestone.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-[8px]">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-[11px] py-[8px] font-mono text-[12px] leading-[18.6px] text-[#f6f1e7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
