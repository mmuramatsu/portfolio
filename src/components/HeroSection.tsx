import Image from "next/image";
import Link from "next/link";
import { HERO_PROFILE, SITE_META } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1200px] px-6 py-14 sm:px-8 md:py-[76px] xl:px-0"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* Left column — Identity, display headline, summary, CTAs */}
        <div className="flex flex-col items-start gap-[18px]">
          <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
            {SITE_META.roleEyebrow}
          </p>

          <h1 className="hero-headline-shadow pb-[8px] font-display text-[clamp(3.1rem,9.2vw,8.25rem)] font-normal leading-[0.86] tracking-[-0.065em] text-[#f6f1e7]">
            <span className="block">Mario</span>
            <span className="block">Muramatsu</span>
            <span className="block">Júnior</span>
          </h1>

          <p className="max-w-[640px] pb-[14px] font-sans text-[18px] font-normal leading-[1.55] text-[#a9b3aa] sm:text-[20px]">
            {SITE_META.heroLead}
          </p>

          <div className="flex flex-wrap items-center gap-[14px]">
            <Link
              href="/#contact"
              className="amber-cta-shadow inline-flex h-[42px] items-center justify-center rounded-full bg-[#d99a2b] px-[18px] font-sans text-[16px] font-extrabold leading-[24.8px] text-[#0b0f0e] whitespace-nowrap transition-transform hover:scale-[1.02] hover:brightness-105 active:scale-[0.99]"
            >
              Contact me
            </Link>

            <Link
              href="/projects"
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
            >
              View Projects
            </Link>

            <a
              href={SITE_META.resumeUrl}
              download="Mario-Muramatsu-Junior-Resume.pdf"
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right column — Cream profile & focus card */}
        <aside className="mx-auto flex w-full max-w-[349px] flex-col gap-[16px] rounded-[24px] border border-[#17201c29] bg-[#f3efe3] p-[19px] shadow-[0px_24px_40px_rgba(0,0,0,0.34)] lg:mx-0 lg:justify-self-end">
          {/* Avatar image */}
          <div className="relative h-[353px] w-full overflow-hidden rounded-[18px] border border-[#17201c2e] bg-[#0b0f0e]">
            <Image
              src={HERO_PROFILE.avatar}
              alt="Mario Muramatsu Júnior workspace avatar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 349px"
              className="object-cover"
            />
          </div>

          {/* Current focus + micro pills */}
          <div className="flex items-start justify-between gap-3 border-t border-[#17201c29] pt-[13px]">
            <div className="flex flex-col gap-[2px]">
              <span className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
                {HERO_PROFILE.focusEyebrow}
              </span>
              <p className="max-w-[146px] font-sans text-[16px] font-bold leading-[24.8px] text-[#17201c]">
                {HERO_PROFILE.focusTitle}
              </p>
            </div>

            <div className="flex max-w-[152px] flex-wrap content-start gap-[8px]">
              {HERO_PROFILE.focusTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-[#17201c29] px-[11px] py-[7px] font-mono text-[11px] leading-[17.05px] text-[#17201c]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Proficiency progress meters */}
          <div className="flex flex-col gap-[16px]">
            {HERO_PROFILE.meters.map((meter) => (
              <div key={meter.label} className="flex flex-col">
                <div className="flex items-center justify-between border-t border-[#17201c29] pt-[15px]">
                  <span className="font-sans text-[16px] font-normal leading-[24.8px] text-[#17201c]">
                    {meter.label}
                  </span>
                  <span className="font-sans text-[16px] font-bold leading-[24.8px] text-[#17201c]">
                    {meter.percentage}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={meter.label}
                  aria-valuenow={meter.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-[2px] h-[8px] w-full overflow-hidden rounded-[99px] bg-[#17201c1c]"
                >
                  <div
                    className="h-full rounded-[99px] bg-gradient-to-r from-[#6f8f72] to-[#d99a2b]"
                    style={{ width: `${meter.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Embedded dark terminal widget */}
          <div className="rounded-[14px] bg-[#17201c] px-[16px] py-[15px] font-mono text-[12px] leading-[20.4px] text-[#f3efe3]">
            {HERO_PROFILE.terminalLines.map((line) => (
              <p
                key={line}
                className="overflow-hidden text-ellipsis whitespace-nowrap"
              >
                {line}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
