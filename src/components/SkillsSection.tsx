import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-[1200px] px-6 sm:px-8 xl:px-0"
    >
      <div className="flex flex-col gap-[28px] border-t border-[#f6f1e724] py-16 md:py-[96px]">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[851px] flex-col">
            <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
              SKILLS &amp; TOOLS
            </p>
            <h2 className="font-display text-[36px] font-normal leading-[1] tracking-[-0.05em] text-[#f6f1e7] sm:text-[48px]">
              A practical stack for shipping intelligent software.
            </h2>
          </div>

          <p className="font-sans text-[16px] font-normal leading-[24.8px] text-[#a9b3aa] lg:max-w-[325px]">
            Organized for recruiters and collaborators to scan fast.
          </p>
        </div>

        {/* 4-column two-tone skill cards */}
        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#f6f1e724] bg-[#151c19] shadow-[0px_18px_50px_0px_rgba(0,0,0,0.22)]"
            >
              <div className="bg-[#f3efe3] p-[16px]">
                <h3 className="font-display text-[22px] font-normal leading-[34.1px] tracking-[-0.66px] text-[#17201c]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-wrap content-start gap-[8px] p-[14px] pb-[20px]">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-[11px] py-[8px] font-mono text-[12px] leading-[18.6px] text-[#f6f1e7]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
