"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE_META } from "@/data/portfolio";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#f6f1e724] bg-[#0b0f0e]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-[15px] font-bold leading-[31px] tracking-[-0.6px] text-[#f6f1e7] whitespace-nowrap transition-opacity hover:opacity-85 sm:text-[20px]"
        >
          {SITE_META.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[22px] md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/projects" && pathname.startsWith("/projects");

            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-[12px] font-normal leading-[18.6px] tracking-[0.72px] uppercase text-[#a9b3aa] whitespace-nowrap transition-colors hover:text-[#f6f1e7]"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-mono text-[12px] font-normal leading-[18.6px] tracking-[0.72px] uppercase whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#d99a2b]"
                    : "text-[#a9b3aa] hover:text-[#f6f1e7]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="amber-cta-shadow inline-flex h-[40px] items-center justify-center rounded-full bg-[#d99a2b] px-[14px] font-sans text-[14px] font-extrabold leading-[24.8px] text-[#0b0f0e] whitespace-nowrap transition-transform hover:scale-[1.02] hover:brightness-105 active:scale-[0.99] sm:h-[42px] sm:px-[18px] sm:text-[16px]"
          >
            Contact me
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-[42px] items-center justify-center rounded-full border border-[#f6f1e724] text-[#f6f1e7] transition-colors hover:border-[#f6f1e755] md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#f6f1e724] bg-[#0b0f0e]/95 px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 font-mono text-[12px] tracking-[0.72px] uppercase text-[#a9b3aa] transition-colors hover:text-[#f6f1e7]"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 font-mono text-[12px] tracking-[0.72px] uppercase text-[#a9b3aa] transition-colors hover:text-[#f6f1e7]"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
