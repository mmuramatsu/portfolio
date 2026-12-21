import { ACADEMIC_LINKS, DEVELOPER_INFO } from "@/data/portfolio";

export function DeveloperInfoSection() {
  return (
    <section
      id="profile"
      className="mx-auto max-w-[1200px] px-6 sm:px-8 xl:px-0"
    >
      <div className="border-t border-[#f6f1e724] py-16 md:py-[96px]">
        <div className="grid grid-cols-1 gap-[28px] lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Left vertical amber rail */}
          <div className="relative flex flex-col gap-[20px] border-l-2 border-[#d99a2b52] pl-[22px]">
            {DEVELOPER_INFO.railItems.map((item) => (
              <div key={item.index} className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-[4px] size-[14px] rounded-[7px] bg-[#d99a2b] shadow-[0px_0px_0px_6px_rgba(217,154,43,0.12)]"
                />
                <span className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
                  {item.index}
                </span>
                <p className="font-sans text-[16px] font-normal leading-[24.8px] text-[#a9b3aa]">
                  {item.subtitle}
                </p>
              </div>
            ))}

            {/* Academic & competitive profiles */}
            <div className="mt-2 flex flex-wrap gap-2 pt-2">
              {ACADEMIC_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-3 py-1 font-mono text-[11px] text-[#a9b3aa] transition-colors hover:border-[#d99a2b] hover:text-[#f6f1e7]"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>

          {/* Right large cream card */}
          <div className="flex flex-col rounded-[24px] border border-[#17201c29] bg-[#f3efe3] p-6 shadow-[0px_24px_40px_rgba(0,0,0,0.24)] sm:p-[35px]">
            <h2 className="font-display text-[36px] font-normal leading-[1] tracking-[-0.05em] text-[#17201c] sm:text-[48px]">
              {DEVELOPER_INFO.heading}
            </h2>

            <p className="mt-3 pb-[24px] font-sans text-[17px] font-normal leading-[27.9px] text-[#59645c] sm:text-[18px]">
              {DEVELOPER_INFO.summary}
            </p>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-3">
              {DEVELOPER_INFO.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="flex flex-col items-start rounded-[18px] border border-[#17201c29] p-[18px]"
                >
                  <span className="font-mono text-[28px] font-bold leading-[43.4px] text-[#b8663b]">
                    {kpi.value}
                  </span>
                  <span className="font-sans text-[15px] font-normal leading-[23px] text-[#17201c]">
                    {kpi.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
