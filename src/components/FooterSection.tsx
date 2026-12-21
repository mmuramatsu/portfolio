"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ACADEMIC_LINKS,
  DESIGN_CREDIT,
  FOOTER_LINKS,
  SITE_META,
} from "@/data/portfolio";

export function FooterSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable.
    }
  }

  return (
    <footer
      id="contact"
      className="w-full border-t border-[#f6f1e724] bg-[#070a09] pt-[72px] pb-[40px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-[32px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          {/* Left CTA & email */}
          <div className="flex flex-col items-start">
            <p className="font-mono text-[12px] font-semibold leading-[18.6px] tracking-[1.44px] uppercase text-[#d99a2b]">
              CONTACT
            </p>

            <h2 className="mt-1 max-w-[520px] pb-[20px] font-display text-[40px] font-normal leading-[1] tracking-[-0.055em] text-[#f6f1e7] sm:text-[56px]">
              Let’s build useful AI &amp; software systems.
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="font-sans text-[18px] font-normal leading-[31px] text-[#a9b3aa] transition-colors hover:text-[#f6f1e7] sm:text-[20px]"
              >
                {SITE_META.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-[#f6f1e724] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#a9b3aa] transition-colors hover:border-[#d99a2b] hover:text-[#f6f1e7]"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <p className="mt-2 font-mono text-[12px] leading-[18.6px] text-[#a9b3aa]/80">
              {SITE_META.location} · {SITE_META.languages}
            </p>
          </div>

          {/* Right pill links */}
          <div className="flex flex-wrap content-start items-start gap-[12px] lg:justify-end">
            {FOOTER_LINKS.map((link) => {
              if (link.download) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    download="Mario-Muramatsu-Junior-Resume.pdf"
                    className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
                  >
                    {link.label}
                  </a>
                );
              }

              if (link.external) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
                  >
                    {link.label}
                  </a>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#f6f1e724] px-[19px] font-sans text-[16px] font-bold leading-[24.8px] text-[#f6f1e7] whitespace-nowrap transition-colors hover:border-[#f6f1e760] hover:bg-[#f6f1e70a]"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Copyright, design credit & academic profiles bar */}
        <div className="mt-[32px] flex flex-col justify-between gap-4 border-t border-[#f6f1e724] pt-[23px] lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-2.5">
            <p className="font-mono text-[12px] font-normal leading-[18.6px] text-[#a9b3aa]">
              {SITE_META.copyright}
            </p>
            <a
              href={DESIGN_CREDIT.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#f6f1e724] bg-[#f6f1e70a] px-3 py-1 font-mono text-[11px] leading-[17px] text-[#a9b3aa] transition-colors hover:border-[#d99a2b] hover:bg-[#d99a2b14]"
            >
              <span>{DESIGN_CREDIT.role}</span>
              <span aria-hidden="true" className="text-[#f6f1e733]">
                ·
              </span>
              <span className="text-[#f6f1e7] transition-colors group-hover:text-[#d99a2b]">
                {DESIGN_CREDIT.name}
              </span>
              <span aria-hidden="true" className="text-[#d99a2b]">
                ↗
              </span>
            </a>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4">
            {ACADEMIC_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-[12px] text-[#a9b3aa] transition-colors hover:text-[#d99a2b]"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
