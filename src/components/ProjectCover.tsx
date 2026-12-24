import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCoverProps {
  project: ProjectItem;
  sizes: string;
  compact?: boolean;
}

const COVER_COPY: Record<
  ProjectItem["coverVariant"],
  { tag: string; code: string; accent: "amber" | "sage" }
> = {
  waseda: { tag: "DRY-AIREC // HMI", code: "HRV → ASYNC → ROBOT", accent: "amber" },
  heartapp: { tag: "RPPG + ALTCHA POW", code: "60 FPS ISOLATE · RMSSD", accent: "amber" },
  ribbitlive: { tag: "WEBRTC + LIBWEBRTC", code: "P2P MESH · WASAPI OPUS", accent: "sage" },
  "aina-sensei": { tag: "TAURI V2 + RUST", code: "SVG OCR → STREAMING LLM", accent: "amber" },
  "hrv-collector": { tag: "POLAR H10 // BLE", code: "ECG · RR · SDNN", accent: "sage" },
  "dti-biosignal": { tag: "IME-USP // R&D", code: "ECG · EEG · LSL / XDF", accent: "sage" },
  nfreader: { tag: "E-COMMERCE // NF-E", code: "FISCAL XML → LABELS", accent: "amber" },
  sigil: { tag: "RUST // BYTE TRIE", code: "MAGIC BYTES · PARALLEL", accent: "amber" },
  rppg: { tag: "OPENCV // MEDIAPIPE", code: "GREEN · CHROM · POS", accent: "sage" },
  "yeah-buddy": { tag: "FASTAPI // PWA", code: "SQLITE WAL · ZERO TRUST", accent: "sage" },
  aina: { tag: "LOCAL LLM // VOICE", code: "EN ↔ JP DIALOGUE", accent: "amber" },
  kuzushiji: { tag: "ENIAC 2019 // CNN", code: "KUZUSHIJI IDEOGRAMS", accent: "amber" },
  petrobras: { tag: "UNESP // PETROBRAS", code: "BULK UPLOAD · PYTEST", accent: "sage" },
  "web-qa": { tag: "IGCE // 828-2018", code: "WEB SERVICES QA", accent: "sage" },
  "coding-challenges": { tag: "ALGORITHMS // 4 LANGS", code: "PY · C++ · JS · ELIXIR", accent: "amber" },
};

function CoverArtwork({
  variant,
  accent,
}: {
  variant: ProjectItem["coverVariant"];
  accent: "amber" | "sage";
}) {
  const strokeMain = accent === "amber" ? "#d99a2b" : "#6f8f72";
  const strokeSoft =
    accent === "amber" ? "rgba(217,154,43,0.35)" : "rgba(111,143,114,0.38)";

  if (
    variant === "waseda" ||
    variant === "heartapp" ||
    variant === "dti-biosignal"
  ) {
    return (
      <svg
        viewBox="0 0 360 140"
        fill="none"
        className="h-full w-full opacity-90"
        aria-hidden="true"
      >
        {/* Subtle baseline grid */}
        <path
          d="M0 35H360M0 70H360M0 105H360M60 0V140M120 0V140M180 0V140M240 0V140M300 0V140"
          stroke="rgba(246,241,231,0.06)"
          strokeWidth="1"
        />
        {/* Secondary trace (EEG / respiration) */}
        <path
          d="M12 96 C 42 74, 72 114, 102 92 C 132 70, 162 110, 192 88 C 222 66, 252 108, 282 86 C 312 68, 336 96, 352 84"
          stroke={strokeSoft}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Primary ECG / HRV pulse trace */}
        <path
          d="M12 72 H68 L80 62 L90 80 L102 28 L114 106 L124 68 L136 72 H188 L200 60 L210 82 L222 24 L234 108 L244 68 L256 72 H348"
          stroke={strokeMain}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="102" cy="28" r="4" fill={strokeMain} />
        <circle cx="222" cy="24" r="4" fill={strokeMain} />
      </svg>
    );
  }

  if (variant === "ribbitlive" || variant === "sigil" || variant === "petrobras") {
    return (
      <svg
        viewBox="0 0 360 140"
        fill="none"
        className="h-full w-full opacity-90"
        aria-hidden="true"
      >
        <path
          d="M0 35H360M0 70H360M0 105H360M90 0V140M180 0V140M270 0V140"
          stroke="rgba(246,241,231,0.06)"
          strokeWidth="1"
        />
        {/* Selective mesh / Trie node graph */}
        <path
          d="M72 70 L165 36 M72 70 L165 104 M165 36 L278 36 M165 36 L278 72 M165 104 L278 72 M165 104 L278 108"
          stroke={strokeSoft}
          strokeWidth="1.8"
        />
        <circle cx="72" cy="70" r="14" fill="#151c19" stroke={strokeMain} strokeWidth="2.2" />
        <circle cx="72" cy="70" r="4.5" fill={strokeMain} />
        <circle cx="165" cy="36" r="10" fill="#151c19" stroke={strokeMain} strokeWidth="2" />
        <circle cx="165" cy="104" r="10" fill="#151c19" stroke="#f6f1e7" strokeOpacity="0.45" strokeWidth="1.6" />
        <circle cx="278" cy="36" r="8" fill={strokeMain} fillOpacity="0.22" stroke={strokeMain} strokeWidth="1.8" />
        <circle cx="278" cy="72" r="8" fill={strokeMain} fillOpacity="0.22" stroke={strokeMain} strokeWidth="1.8" />
        <circle cx="278" cy="108" r="8" fill="#151c19" stroke="#f6f1e7" strokeOpacity="0.35" strokeWidth="1.6" />
      </svg>
    );
  }

  // OCR reticle / HUD / Dashboard / CNN / Code grid visual
  return (
    <svg
      viewBox="0 0 360 140"
      fill="none"
      className="h-full w-full opacity-90"
      aria-hidden="true"
    >
      <path
        d="M0 35H360M0 70H360M0 105H360M60 0V140M120 0V140M180 0V140M240 0V140M300 0V140"
        stroke="rgba(246,241,231,0.06)"
        strokeWidth="1"
      />
      {/* Corner reticle / HUD frame */}
      <rect
        x="44"
        y="22"
        width="136"
        height="96"
        rx="12"
        fill="rgba(21,28,25,0.85)"
        stroke={strokeMain}
        strokeWidth="1.6"
        strokeDasharray="6 4"
      />
      <rect
        x="200"
        y="26"
        width="116"
        height="88"
        rx="12"
        fill="rgba(243,239,227,0.06)"
        stroke="rgba(246,241,231,0.2)"
        strokeWidth="1.2"
      />
      <rect x="64" y="44" width="64" height="8" rx="4" fill={strokeMain} />
      <rect x="64" y="62" width="96" height="6" rx="3" fill="rgba(246,241,231,0.45)" />
      <rect x="64" y="76" width="82" height="6" rx="3" fill="rgba(246,241,231,0.28)" />
      <rect x="64" y="90" width="52" height="6" rx="3" fill={strokeSoft} />

      <rect x="218" y="44" width="44" height="8" rx="4" fill="#f3efe3" fillOpacity="0.8" />
      <rect x="218" y="62" width="80" height="6" rx="3" fill={strokeSoft} />
      <rect x="218" y="76" width="68" height="6" rx="3" fill="rgba(246,241,231,0.28)" />
      <rect x="218" y="90" width="54" height="6" rx="3" fill={strokeMain} />
    </svg>
  );
}

export function ProjectCover({
  project,
  sizes,
  compact = false,
}: ProjectCoverProps) {
  if (project.image) {
    const bgClass =
      project.imageFit === "contain-light"
        ? "bg-[#f8f6f0]"
        : project.imageFit === "avatar"
          ? "bg-gradient-to-br from-[#151c19] via-[#1c2621] to-[#292114]"
          : "bg-[#151c19]";

    const imgClass =
      project.imageFit === "cover"
        ? "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        : project.imageFit === "cover-top"
          ? "object-cover object-[center_18%] transition-transform duration-300 group-hover:scale-[1.03]"
          : project.imageFit === "avatar"
            ? "object-contain pt-2 transition-transform duration-300 group-hover:scale-[1.04]"
            : project.imageFit === "contain-light"
              ? "object-contain p-2 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02]"
              : "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]";

    return (
      <div className={`relative h-full w-full overflow-hidden ${bgClass}`}>
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          unoptimized={project.image.endsWith(".gif")}
          sizes={sizes}
          className={imgClass}
        />
      </div>
    );
  }

  const meta = COVER_COPY[project.coverVariant];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1412]"
      style={{
        backgroundImage:
          meta.accent === "amber"
            ? "radial-gradient(circle at 85% 15%, rgba(217,154,43,0.22), transparent 55%), radial-gradient(circle at 12% 88%, rgba(111,143,114,0.16), transparent 55%)"
            : "radial-gradient(circle at 18% 18%, rgba(111,143,114,0.24), transparent 55%), radial-gradient(circle at 86% 85%, rgba(217,154,43,0.16), transparent 55%)",
      }}
    >
      <div className="absolute inset-0">
        <CoverArtwork variant={project.coverVariant} accent={meta.accent} />
      </div>

      <div
        className={`relative z-10 flex items-center justify-between ${
          compact ? "px-3 pt-2.5" : "px-4 pt-3.5"
        }`}
      >
        <span className="rounded-full border border-[#f6f1e724] bg-[#0b0f0e]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-[#d99a2b] backdrop-blur-sm">
          {meta.tag}
        </span>
        <span className="font-mono text-[10px] tracking-[0.06em] text-[#a9b3aa]">
          {project.period}
        </span>
      </div>

      <div
        className={`relative z-10 flex items-center justify-between bg-gradient-to-t from-[#0b0f0e]/90 via-[#0b0f0e]/50 to-transparent ${
          compact ? "px-3 pb-2.5 pt-4" : "px-4 pb-3 pt-5"
        }`}
      >
        <span className="font-mono text-[11px] tracking-[0.08em] text-[#f6f1e7]/90">
          {meta.code}
        </span>
      </div>
    </div>
  );
}
