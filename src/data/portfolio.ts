export type ProjectCategory =
  | "All"
  | "AI & ML"
  | "Full-Stack"
  | "Systems"
  | "Data"
  | "Research";

export type ProjectTier = "flagship" | "engineering" | "academic";

export type ProjectCoverVariant =
  | "waseda"
  | "heartapp"
  | "ribbitlive"
  | "aina-sensei"
  | "hrv-collector"
  | "dti-biosignal"
  | "nfreader"
  | "sigil"
  | "rppg"
  | "yeah-buddy"
  | "aina"
  | "kuzushiji"
  | "petrobras"
  | "web-qa"
  | "coding-challenges";

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProgressMetric {
  label: string;
  percentage: number;
}

export interface KpiStat {
  value: string;
  label: string;
}

export interface ExternalLinkItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  eyebrow: string;
  meta: string;
  period: string;
  status: string;
  tier: ProjectTier;
  featured: boolean;
  homeGrid: boolean;
  theme: "light" | "dark";
  categories: Exclude<ProjectCategory, "All">[];
  coverVariant: ProjectCoverVariant;
  image?: string;
  imageFit?: "cover" | "cover-top" | "contain-dark" | "contain-light" | "avatar";
  detailMedia?:
    | {
        type: "image";
        src: string;
        alt: string;
        width: number;
        height: number;
        caption?: string;
      }
    | {
        type: "embed";
        embedUrl: string;
        externalUrl: string;
        title: string;
        caption?: string;
      };
  featuredDescription: string;
  gridDescription: string;
  previewSummary: string;
  isPrivateRepo?: boolean;
  privateLabel?: string;
  links: ExternalLinkItem[];
  caseStudy: {
    overview: string;
    problem: string;
    architecture: string[];
    architectureMedia?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      lightSurface?: boolean;
    };
    features: string[];
    impact: string;
    stack: string[];
    metrics: { label: string; value: string }[];
  };
}

export interface TimelineMilestone {
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  accent: "amber" | "sage";
}

export const SITE_META = {
  name: "Mario Muramatsu Júnior",
  fullName: "Mario Muramatsu Júnior",
  location: "São Paulo, Brazil",
  languages: "Portuguese (Native) · English (Professional)",
  roleEyebrow: "M.SC. COMPUTER SCIENCE (USP) / FULL-STACK • APPLIED AI • SYSTEMS",
  heroLead:
    "Software Engineer and Computer Science Master's graduate (USP) building full-stack platforms, applied ML pipelines, native desktop tools, and real-time biosignal systems — turning research into deployable products.",
  // Update this address (or set NEXT_PUBLIC_CONTACT_EMAIL) once your VPS mailbox is live.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@mmuramatsu.com",
  websiteUrl: "https://mmuramatsu.com",
  linkedinUrl: "https://www.linkedin.com/in/mario-muramatsu-jr/",
  githubUrl: "https://github.com/mmuramatsu",
  orcidUrl: "https://orcid.org/0000-0002-8498-8495",
  lattesUrl: "https://lattes.cnpq.br/7653002498131407",
  scholarUrl:
    "https://scholar.google.com.br/citations?hl=pt-BR&user=4Xqzvs8AAAAJ",
  leetcodeUrl: "https://leetcode.com/u/mmuramatsu/",
  resumeUrl: "/Mario-Muramatsu-Junior-Resume.pdf",
  copyright:
    "© 2026 Mario Muramatsu Júnior — Full-Stack • Applied AI • Systems",
} as const;

export const DESIGN_CREDIT = {
  name: "Isabella Hikari Chinen",
  role: "UI/UX Design",
  url: "https://www.linkedin.com/in/isabella-hikari-chinen-379728280/",
} as const;

export const ACADEMIC_LINKS: ExternalLinkItem[] = [
  { label: "ORCID", href: SITE_META.orcidUrl },
  { label: "Google Scholar", href: SITE_META.scholarUrl },
  { label: "Lattes CV", href: SITE_META.lattesUrl },
  { label: "LeetCode", href: SITE_META.leetcodeUrl },
];

export const NAV_LINKS = [
  { label: "PROJECTS", href: "/projects", external: false },
  { label: "ABOUT ME", href: "/#about", external: false },
  { label: "RESUME", href: SITE_META.resumeUrl, external: true },
  { label: "LINKEDIN", href: SITE_META.linkedinUrl, external: true },
  { label: "GITHUB", href: SITE_META.githubUrl, external: true },
] as const;

export const HERO_PROFILE = {
  avatar: "/images/hero-avatar.png",
  focusEyebrow: "CURRENT FOCUS",
  focusTitle: "Biosignal R&D + full-stack AI",
  focusTags: ["Python", "Rust", "React"],
  meters: [
    { label: "Full-Stack & Backend", percentage: 94 },
    { label: "Applied AI & Data", percentage: 88 },
    { label: "Systems & Biosignals", percentage: 86 },
  ] satisfies ProgressMetric[],
  terminalLines: [
    "$ mmuramatsu.run portfolio",
    "role: rd_software_eng @ ime_usp",
    "stack: python + rust + typescript",
    "focus: fullstack + ai + biosignals",
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Full-Stack & Backend",
    items: ["Python", "TypeScript", "React", "Django", "FastAPI", "REST APIs"],
  },
  {
    title: "Applied AI & Data",
    items: ["PyTorch", "scikit-learn", "Pandas", "OpenCV", "CNNs", "LLMs"],
  },
  {
    title: "Systems & Native",
    items: ["Rust", "C / C++", "Tauri v2", "Flutter", "WebRTC", "BLE / rPPG"],
  },
  {
    title: "Infra & Scientific",
    items: ["Docker", "SQLite / SQL", "Pytest", "MNE / SciPy", "CI/CD", "Git"],
  },
];

export const DEVELOPER_INFO = {
  railItems: [
    { index: "01 / PROFILE", subtitle: "M.Sc. USP • R&D Software Engineer" },
    { index: "02 / PROOF", subtitle: "Tokyo HMI, apps & research" },
  ],
  heading: "Developer info",
  summary:
    "Software Engineer and M.Sc. in Computer Science (University of São Paulo, FAPESP Fellow) currently working as an R&D Software Engineer at IME-USP building cross-platform multimodal biosignal analytics software. My background spans international robotics HMI research under Japan's JST Moonshot Goal 3 program at Waseda University (Tokyo), commercial full-stack product delivery (NFreader), native Rust/WebRTC desktop applications, and end-to-end applied machine learning systems.",
  kpis: [
    { value: "15", label: "Projects, repos & publications" },
    { value: "73%", label: "HRV choice-model accuracy (M.Sc.)" },
    { value: "4", label: "Funded fellowships & Tokyo HMI" },
  ] satisfies KpiStat[],
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Systems",
  "Data",
  "Research",
];

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // TIER 1 — FLAGSHIP & FRONT PAGE SHOWCASE (6 projects; first 3 = Featured)
  // =========================================================================
  {
    slug: "waseda-dry-airec-hmi",
    title: "Dry-AIREC Robot HRV Interface",
    eyebrow: "WASEDA UNIVERSITY, TOKYO / JST MOONSHOT GOAL 3 / HMI",
    meta: "JST Moonshot • ROS / Gazebo • Polar H10 • Tokyo",
    period: "2023 (1 month)",
    status: "JST Moonshot Goal 3 · Waseda",
    tier: "flagship",
    featured: true,
    homeGrid: true,
    theme: "light",
    categories: ["Research", "Systems"],
    coverVariant: "waseda",
    image: "/images/repos/dry-airec.webp",
    imageFit: "cover-top",
    detailMedia: {
      type: "embed",
      embedUrl:
        "https://drive.google.com/file/d/1lYZypLrsyybgV40ivKabxsFn_4dxhhVy/preview",
      externalUrl:
        "https://drive.google.com/file/d/1lYZypLrsyybgV40ivKabxsFn_4dxhhVy/view?usp=sharing",
      title:
        "Dry-AIREC humanoid robot demo operated via Heart Rate Variability HMI at Waseda University (JST Moonshot Goal 3)",
      caption:
        "Live lab demo — operating the Dry-AIREC humanoid robot in ROS/Gazebo via live Polar H10 HRV signals (Waseda University, Tokyo · JST Moonshot Goal 3)",
    },
    featuredDescription:
      "Non-invasive Heart Rate Variability Human-Machine Interface developed at Waseda University (Tokyo) under Japan's JST Moonshot Goal 3 program to control the Dry-AIREC humanoid robot.",
    gridDescription:
      "JST Moonshot Goal 3 robotics research at Prof. Shigeki Sugano's lab (Tokyo): real-time Polar H10 HRV streaming and ROS/Gazebo control for the Dry-AIREC humanoid robot.",
    previewSummary:
      "Developed at Waseda University under Japan's JST Moonshot R&D Program (Goal 3): non-invasive Polar H10 HRV signal control driving Dry-AIREC via ROS & Gazebo. Open case study",
    links: [
      {
        label: "Watch Demo Video",
        href: "https://drive.google.com/file/d/1lYZypLrsyybgV40ivKabxsFn_4dxhhVy/view?usp=sharing",
      },
      {
        label: "JST Moonshot Goal 3",
        href: "https://www.jst.go.jp/moonshot/en/program/goal3/",
      },
    ],
    caseStudy: {
      overview:
        "Developed during an international research internship at Prof. Shigeki Sugano's laboratory at Waseda University (Tokyo, Japan) as part of a collaboration between IME-USP and Japan's JST (Japan Science and Technology Agency) Moonshot R&D Program — Goal 3 ('Realization of AI robots that autonomously learn, adapt to their environment, evolve in intelligence, and act alongside human beings by 2050'). The project explores a novel, non-invasive Human-Machine Interface (HMI) driven purely by Heart Rate Variability (HRV) to control the Dry-AIREC humanoid robot.",
      problem:
        "Traditional brain-machine and human-machine interfaces rely on EEG, fMRI, fNIRS, or invasive ECoG—technologies limited by high hardware cost, low signal-to-noise ratio, strict immobility requirements, and the fact that they ignore brain–body interoceptive feedback loops. Bridging human physiological intent to assistive robotics demands a low-cost, wearable, high-SNR alternative capable of real-time closed-loop control.",
      architecture: [
        "Non-invasive wearable cardiac acquisition via a Polar H10 ECG/RR-interval sensor—delivering orders-of-magnitude higher signal-to-noise ratio than scalp EEG at a fraction of the cost and setup complexity.",
        "Real-time preprocessing pipeline filtering ectopic beats, skin-contact noise, and QRS artifacts while extracting sliding-window time- and frequency-domain HRV metrics.",
        "Intent modulation layer leveraging conscious HRV changes (guided breathing and cognitive-state shifts such as resting vs. mental arithmetic) to generate reliable directional/state control signals.",
        "Asynchronous Python + ROS communication pipeline translating live HRV telemetry into Dry-AIREC humanoid joint and motion commands validated inside Gazebo physics simulation.",
      ],
      features: [
        "Associated with Japan's JST Moonshot R&D Program (Goal 3) under Project Manager Prof. Shigeki Sugano at Waseda University.",
        "Non-invasive, low-cost HRV-only Human-Machine Interface designed with accessibility and assistive healthcare applications in mind.",
        "Real-time Polar H10 telemetry ingestion integrated directly with ROS and Gazebo Dry-AIREC humanoid simulation.",
        "Decoupled low-latency asynchronous control loop with ectopic-beat filtering and embedded-ready processing optimizations.",
      ],
      impact:
        "Demonstrated end-to-end proof-of-concept physiological control of the Dry-AIREC humanoid robot in ROS/Gazebo using live Polar H10 HRV signals—advancing non-invasive, low-cost HMI research for assistive robotics and human-symbiotic AI under JST Moonshot Goal 3.",
      stack: [
        "Python",
        "ROS",
        "Gazebo",
        "Polar H10 / BLE",
        "HRV Signal Processing",
        "Async Pipelines",
        "Humanoid Robotics",
        "JST Moonshot Goal 3",
      ],
      metrics: [
        { label: "Program", value: "JST Moonshot" },
        { label: "Host Lab", value: "Waseda (Tokyo)" },
        { label: "Robot Platform", value: "Dry-AIREC" },
      ],
    },
  },
  {
    slug: "heartapp-ecosystem",
    title: "HeartApp Ecosystem",
    eyebrow: "STARTUP PROTOTYPE / FLUTTER / DJANGO",
    meta: "Flutter rPPG • Django API • Biofeedback",
    period: "2026",
    status: "Private Startup Prototype",
    tier: "flagship",
    featured: true,
    homeGrid: true,
    theme: "dark",
    categories: ["AI & ML", "Full-Stack"],
    coverVariant: "heartapp",
    featuredDescription:
      "Cross-platform Flutter mobile app and Django backend enabling contactless camera rPPG Heart Rate Variability biofeedback training with cryptographic PoW sync.",
    gridDescription:
      "End-to-end rPPG biofeedback startup prototype combining 60 FPS mobile computer vision with a PoW-authenticated Django sync backend.",
    previewSummary:
      "Dart Isolate camera rPPG extraction (FFT + RMSSD), guided Repouso/Atividade breathing cycles, and Django REST API with Altcha Proof-of-Work auth. Open case study",
    isPrivateRepo: true,
    privateLabel: "Private Startup Repositories (Mobile + Backend)",
    links: [],
    caseStudy: {
      overview:
        "HeartApp is an end-to-end startup prototype composed of two private repositories — a cross-platform Flutter mobile application (HeartApp) and a centralized Django REST server (HeartApp-backend) — enabling zero-contact HRV biofeedback training using only a smartphone's front camera.",
      problem:
        "Autonomic nervous system biofeedback normally requires dedicated chest-strap or finger hardware, while consumer health backends face bot spam and high-frequency waveform upload bursts if left unprotected.",
      architecture: [
        "Spatial facial localization isolating forehead and cheek skin pixel regions from live front-camera video frames.",
        "Background Dart Isolate pipeline performing per-frame RGB chrominance extraction, Green-channel noise filtering, FFT, and peak detection for instant BPM and RMSSD at 60 FPS UI smoothness.",
        "Interactive biofeedback HUD pulsing in sync with S1/S2 heart beats across alternating Repouso (3s low-HRV) and Atividade (2s high-HRV) training cycles.",
        "Django REST synchronization backend integrating Altcha SHA-256 Proof-of-Work anonymous device verification, DRF Token auth, and multi-tier IP/user throttling middleware.",
      ],
      features: [
        "Contactless rPPG heart-rate and HRV tracking with real-time circular viewfinder stability feedback (Green/Orange/Red).",
        "Dual-state guided training cycles with customizable intervals and structural session balance checks.",
        "Post-session scoring (Bronze/Silver/Gold alignment classifications), longitudinal progress charts, and interactive 8-slide onboarding.",
        "Anonymous cryptographic Proof-of-Work (Altcha) device onboarding avoiding password friction while stopping automated abuse.",
        "Structured session persistence storing BPM, RMSSD HRV, alignment scores, and raw signal arrays (hr_list, rr_list, nn_list, hrv_list).",
      ],
      impact:
        "Validated a complete hardware-free biofeedback product architecture from on-device computer vision signal processing through spam-resistant cloud telemetry synchronization.",
      stack: [
        "Flutter",
        "Dart Isolates",
        "rPPG / FFT",
        "Django",
        "Django REST Framework",
        "Altcha PoW",
        "SQLite",
      ],
      metrics: [
        { label: "UI Frame Rate", value: "60 FPS" },
        { label: "Auth Protocol", value: "Altcha PoW" },
        { label: "Sync Throttle", value: "120 req/m" },
      ],
    },
  },
  {
    slug: "ribbitlive",
    title: "RibbitLive",
    eyebrow: "WEBRTC / RUST / TAURI V2",
    meta: "TypeScript • Rust • Selective P2P Mesh",
    period: "Nov – Dec 2026",
    status: "Open Source · Live",
    tier: "flagship",
    featured: true,
    homeGrid: true,
    theme: "light",
    categories: ["Full-Stack", "Systems"],
    coverVariant: "ribbitlive",
    featuredDescription:
      "Direct peer-to-peer screen sharing with selective WebRTC mesh networking and a native Rust/Tauri v2 Windows capture & per-app WASAPI audio engine.",
    gridDescription:
      "Zero-bloat P2P screen sharing combining a WebRTC monorepo with native Rust Windows.Graphics.Capture and per-app Opus audio.",
    previewSummary:
      "Selective P2P mesh (near-zero idle bandwidth), borderless Rust capture via Google libwebrtc, direct WASAPI process-tree audio isolation, and Docker + Coturn. Open case study",
    links: [
      {
        label: "Live Demo",
        href: "https://live.mmuramatsu.com",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/RibbitLive",
      },
    ],
    caseStudy: {
      overview:
        "RibbitLive is a real-time peer-to-peer screen sharing web and desktop application built as an npm workspaces monorepo (@ribbitlive/shared, @ribbitlive/server, @ribbitlive/client) paired with a native Tauri v2 + Rust Windows broadcast engine.",
      problem:
        "Browser-based screen sharing often suffers from WebView capture popups, yellow OS borders, Chromium 5.1/7.1 surround loopback audio bugs, and wasted media server costs when idle participants stay connected.",
      architecture: [
        "Ephemeral Node.js + WebSocket signaling server with strict in-memory room state purged immediately when the last peer disconnects.",
        "Selective P2P WebRTC Mesh creating outbound RTCPeerConnection streams only when a viewer explicitly clicks Watch.",
        "Native Windows Rust broadcaster (client/src-tauri) using Windows.Graphics.Capture + Google libwebrtc (VP8/VP9/H.264, libyuv SIMD, GCC congestion control, NACK/FEC).",
        "Direct WASAPI Process Loopback → 48 kHz / 128 kbps stereo Opus pipeline supporting per-app audio isolation (INCLUDE_TARGET_PROCESS_TREE) and echo-free system audio.",
        "Containerized Docker Compose deployment with optional bundled coturn TURN relay and short-lived HMAC-SHA1 per-session credentials.",
      ],
      features: [
        "Ephemeral rooms via Room ID or direct invite link (/room/:roomId) with concurrent broadcasters and multi-viewer playback.",
        "Custom Discord-style source picker with live screen/window thumbnails and live switching without disconnecting viewers.",
        "Per-app audio isolation (e.g., share a game or VLC while excluding Discord voice calls) plus browser capture fallback.",
        "Live WebRTC telemetry (getStats() resolution, FPS, bitrate, RTT), local volume/mute, and fullscreen controls.",
        "Signed Ed25519 auto-updates via GitHub Releases and tauri-plugin-updater.",
      ],
      impact:
        "Engineered a production-grade real-time media stack spanning TypeScript signaling, low-level Windows graphics/audio Rust bindings, and self-hostable NAT-traversal Docker infrastructure.",
      stack: [
        "TypeScript",
        "Rust",
        "Tauri v2",
        "WebRTC / libwebrtc",
        "React",
        "Node.js / ws",
        "WASAPI / Opus",
        "Docker / Coturn",
      ],
      metrics: [
        { label: "Capture Quality", value: "1080p 60fps" },
        { label: "Audio Pipeline", value: "48kHz Opus" },
        { label: "Media Relay", value: "P2P Mesh" },
      ],
    },
  },
  {
    slug: "aina-sensei",
    title: "AIna-sensei",
    eyebrow: "TAURI V2 / RUST / MULTIMODAL LLMS",
    meta: "TypeScript • Rust • OCR & LLM HUD",
    period: "Aug – Sep 2026",
    status: "Open Source · 1★",
    tier: "flagship",
    featured: false,
    homeGrid: true,
    theme: "dark",
    categories: ["AI & ML", "Systems"],
    coverVariant: "aina-sensei",
    featuredDescription:
      "Cross-platform visual AI tutor and reading assistant built with Tauri v2, Rust, and React for instant regional screen capture and streaming LLM breakdowns.",
    gridDescription:
      "On-demand desktop visual AI tutor combining global hotkeys, SVG-masked regional OCR, multimodal fallback, and streaming LLM chat.",
    previewSummary:
      "Lightweight (~15–20 MB) Tauri v2 + Rust overlay HUD supporting Ollama, LM Studio, Gemini, OpenAI, and Anthropic with customizable system prompts. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/AIna-sensei",
      },
    ],
    caseStudy: {
      overview:
        "AIna-sensei is a cross-platform desktop visual AI tutor and reading assistant built with Tauri v2, Rust, React, TypeScript, and Tailwind CSS v4. Triggered via global hotkeys, it captures any screen region and streams contextual explanations, translations, and interactive follow-ups inside a glassmorphic HUD.",
      problem:
        "Reading foreign-language text (such as Japanese in games, PDFs, or videos) requires disruptive copy-pasting into external translators—or fails altogether when text is rendered inside images or non-selectable windows.",
      architecture: [
        "Rust backend core handling memory-safe OS-level screen capture, system-wide hotkeys, tray icon management, and persistent native JSON configuration.",
        "Zero-lag SVG-masked regional snipping overlay integrated with React and Tailwind CSS v4.",
        "Dual-path vision pipeline: Cloud Vision OCR extraction with automatic direct multimodal fallback (e.g., Gemini Flash or local minicpm-v) when no OCR API key is configured.",
        "Provider-agnostic streaming LLM client dynamically switching between local servers (Ollama, LM Studio, OpenAI-compatible) and cloud APIs (Gemini, OpenAI, Anthropic).",
      ],
      features: [
        "System-wide capture shortcuts with frameless, resizable, 'Always on Top' glassmorphic HUD.",
        "Context-aware conversational follow-up chat preserving both captured segment history and dialogue state.",
        "Real-time markdown streaming for romaji, furigana vocabulary cards, grammar breakdowns, or any custom system prompt.",
        "Centralized system-tray configuration GUI for providers, models, API keys, opacity, themes, and hotkeys.",
      ],
      impact:
        "Delivered a fast, low-footprint (~15–20 MB binary) AI desktop workflow across 69 commits demonstrating native Rust OS integration alongside modern multimodal LLM engineering.",
      stack: [
        "Tauri v2",
        "Rust",
        "TypeScript",
        "React",
        "Tailwind CSS v4",
        "OCR / Multimodal LLMs",
        "Ollama / Gemini",
      ],
      metrics: [
        { label: "Binary Footprint", value: "~15–20 MB" },
        { label: "LLM Backends", value: "Local + Cloud" },
        { label: "Contributions", value: "69 commits" },
      ],
    },
  },
  {
    slug: "hrv-choice-prediction",
    title: "HRV Choice Prediction & Heart-Rate-Collector",
    eyebrow: "M.SC. USP / MACHINE LEARNING / BLE",
    meta: "Python • PyQt5 • Polar H10 • FAPESP",
    period: "2021.04 – 2024.06",
    status: "M.Sc. Thesis · 6★ GitHub",
    tier: "flagship",
    featured: false,
    homeGrid: true,
    theme: "light",
    categories: ["Research", "AI & ML"],
    coverVariant: "hrv-collector",
    image: "/images/repos/heart-rate-collector.png",
    imageFit: "contain-dark",
    featuredDescription:
      "USP Master's thesis predicting cognitive choices at 73% accuracy from Heart Rate Variability + emotion, paired with open-source Polar H10 BLE lab software.",
    gridDescription:
      "FAPESP-funded M.Sc. ML research (73% accuracy) plus the open-source Polar H10 cardiac telemetry suite (6★) and experimental dataset.",
    previewSummary:
      "Demonstrated that combining interoceptive HRV features with emotional metrics predicts decisions at 73% accuracy; built PyQt5/BLE lab tooling used across simultaneous studies. Open case study",
    links: [
      {
        label: "Heart-Rate-Collector Repo",
        href: "https://github.com/mmuramatsu/Heart-rate-collector",
      },
      {
        label: "ChoicePrediction Dataset",
        href: "https://github.com/mmuramatsu/ChoicePrediction_data",
      },
    ],
    caseStudy: {
      overview:
        "Developed during my Master of Science in Computer Science at IME-USP under a competitive FAPESP fellowship (Process 2021/05658-0), this work combines the thesis 'Heart rate variability predicts high cognitive demand choices', the open-source Heart-Rate-Collector acquisition tool (6 GitHub stars), and the public ChoicePrediction_data repository.",
      problem:
        "Understanding whether physiological bodily states (interoception) predict intuitive System-1 decisions requires both reliable, standardized multi-sensor cardiac collection software and rigorous machine learning evaluation against baseline preference/emotion signals.",
      architecture: [
        "Cross-platform Python + PyQt5 desktop utility (Heart-Rate-Collector) connecting to Polar H10 sensors over Bluetooth Low Energy (bleak) for synchronized HR, RR-interval (1/1024s conversion), and ECG capture.",
        "Real-time preprocessing cleaning ectopic beats and outliers, computing sliding-window sdNN, plotting live decision boundaries, and logging tapping-experiment timestamps.",
        "Experimental protocol capturing physiological and affective responses while participants evaluated movie trailers and decided whether to watch them.",
        "Supervised ML modeling pipeline extracting time- and frequency-domain HRV features combined with emotional measures to classify participant choices.",
      ],
      features: [
        "BLE scanning, battery/model diagnostics, live HR/sdNN graphing, ECG capture, and structured CSV/SVG/JSON experiment exports.",
        "Automated Pytest coverage and modular config.json experiment profiles adopted across multiple concurrent laboratory studies.",
        "Open experimental dataset published at mmuramatsu/ChoicePrediction_data for reproducible psychophysiology research.",
      ],
      impact:
        "Achieved 73% classification accuracy—outperforming emotion or genre-preference baselines alone—while establishing Heart-Rate-Collector as a core laboratory infrastructure utility at USP.",
      stack: [
        "Python",
        "scikit-learn",
        "Pandas",
        "NumPy",
        "PyQt5",
        "BLE (bleak)",
        "Polar H10",
        "Pytest",
      ],
      metrics: [
        { label: "Prediction Accuracy", value: "73%" },
        { label: "GitHub Stars", value: "6★" },
        { label: "Funding", value: "FAPESP" },
      ],
    },
  },
  {
    slug: "ime-usp-biosignal-platform",
    title: "Multimodal Biosignal Analytics Platform",
    eyebrow: "CURRENT ROLE / R&D ENGINEERING / IME-USP",
    meta: "Python • MNE-Python • NeuroKit2 • ECG/EEG",
    period: "2026 – Present",
    status: "Active R&D · IME-USP",
    tier: "flagship",
    featured: false,
    homeGrid: true,
    theme: "dark",
    categories: ["Research", "Data"],
    coverVariant: "dti-biosignal",
    featuredDescription:
      "Current R&D engineering role at IME-USP building cross-platform modular software for ECG, EEG, and respiration preprocessing, feature extraction, and interactive analysis.",
    gridDescription:
      "Cross-platform scientific software standardizing ECG, EEG, and respiratory pipelines across 4 active IME-USP psychophysiology research tracks.",
    previewSummary:
      "Ingests LSL/XDF, EDF, BrainVision & CSV; computes QRS/HRV (SDNN, RMSSD, pNN50) & EEG spectral features via MNE-Python/NeuroKit2 with Parquet/CSV/JSON exports. Open case study",
    links: [],
    caseStudy: {
      overview:
        "As an R&D Software Engineer (CNPq Technological Development Grant) in Prof. Dr. André Fujita's group at IME-USP, I am architecting and implementing a 12-month cross-platform scientific software suite that unifies preprocessing, feature extraction, interactive visualization, and reproducible export for multimodal physiological time series.",
      problem:
        "Four active multimodal studies (breathing protocols & cognitive flexibility, short-video executive control, threat biofeedback, and real-time affective ML) generate massive heterogeneous ECG, EEG, and respiration streams via Lab Streaming Layer (LSL). Ad-hoc scripts create operational friction, limit researcher autonomy, and threaten analytical reproducibility.",
      architecture: [
        "Multi-format ingestion engine parsing XDF (LSL), EDF, BrainVision, and CSV datasets into unified time-aligned internal structures.",
        "Configurable Python scientific core integrating MNE-Python, NeuroKit2, and SciPy for filtering, resampling, artifact rejection, event-based segmentation, and full parameter provenance logging.",
        "Domain feature extractors computing QRS complexes, HRV metrics (SDNN, RMSSD, pNN50, spectral bands), EEG frequency-band power, and respiratory indicators.",
        "No-code cross-platform GUI (Windows, Linux, macOS) providing interactive time/frequency visualizations, exploratory pattern analysis, and structured CSV/JSON/Parquet export.",
      ],
      features: [
        "End-to-end reproducibility through automatic logging of all preprocessing and extraction parameters.",
        "Zero-code graphical workflow empowering psychophysiology and neuroscience researchers without programming overhead.",
        "Cross-study validation benchmarking outputs directly against established scientific reference libraries.",
        "Structured exports (CSV, JSON, Parquet) ready for downstream multimodal machine learning pipelines.",
      ],
      impact:
        "Establishes a reusable, standardized computational backbone accelerating four concurrent IME-USP multimodal research lines and future real-time affective ML models.",
      stack: [
        "Python",
        "MNE-Python",
        "NeuroKit2",
        "SciPy",
        "LSL / XDF / EDF",
        "ECG / EEG / HRV",
        "Parquet",
      ],
      metrics: [
        { label: "Supported Studies", value: "4 Tracks" },
        { label: "Modalities", value: "ECG/EEG/Resp" },
        { label: "Targets", value: "Win/Lin/Mac" },
      ],
    },
  },

  // =========================================================================
  // TIER 2 — ADDITIONAL PRODUCTS, SYSTEMS & APPLIED AI (/projects)
  // =========================================================================
  {
    slug: "nfreader",
    title: "NFreader",
    eyebrow: "COMMERCIAL PRODUCT / FULL-STACK / E-COMMERCE",
    meta: "Full-Stack • Fiscal APIs • Logistics Automation",
    period: "2025",
    status: "Commercial Product",
    tier: "engineering",
    featured: false,
    homeGrid: false,
    theme: "light",
    categories: ["Full-Stack"],
    coverVariant: "nfreader",
    featuredDescription:
      "Production e-commerce platform developed for small businesses automating electronic invoice (NF-e) ingestion, persistence, and optimized shipping label generation.",
    gridDescription:
      "Market-launched full-stack e-commerce automation platform for fiscal invoice processing and shipping label workflows.",
    previewSummary:
      "End-to-end commercial product integrating government fiscal APIs, logistics providers, resilient error handling, and production data persistence. Open case study",
    isPrivateRepo: true,
    privateLabel: "Commercial Product (Closed Source)",
    links: [],
    caseStudy: {
      overview:
        "NFreader is a market-ready commercial software product built independently in 2025 for small e-commerce businesses to streamline post-sale fiscal document processing and shipping fulfillment.",
      problem:
        "Small online merchants lose hours daily manually parsing electronic fiscal invoices (NF-e), reconciling order records, and formatting shipping labels across fragmented carrier portals.",
      architecture: [
        "Automated fiscal XML/invoice ingestion pipeline validating document schemas and persisting normalized order/tax records.",
        "Secure integration layer communicating with external governmental and logistics REST APIs with automated retries and error handling.",
        "Optimized batch shipping-label generator tailored to high-throughput daily dispatch workflows.",
      ],
      features: [
        "Automated electronic invoice (NF-e) parsing, storage, and searchable management.",
        "Direct logistics API workflow generating ready-to-print shipping labels.",
        "Production-hardened error recovery, compliant persistence, and merchant-focused UX.",
      ],
      impact:
        "Successfully launched on the market as a standalone commercial product, reducing manual fulfillment overhead and fiscal transcription errors for small e-commerce operators.",
      stack: [
        "Full-Stack",
        "Python",
        "REST APIs",
        "Fiscal XML / NF-e",
        "Data Persistence",
        "Logistics Integrations",
      ],
      metrics: [
        { label: "Status", value: "Launched" },
        { label: "Domain", value: "E-Commerce" },
        { label: "Year", value: "2025" },
      ],
    },
  },
  {
    slug: "sigil",
    title: "Sigil",
    eyebrow: "SYSTEMS / RUST CLI / FILE INTEGRITY",
    meta: "Rust • Trie Data Structure • Parallelism",
    period: "Dec 2025 – Jul 2026",
    status: "Open Source",
    tier: "engineering",
    featured: false,
    homeGrid: false,
    theme: "dark",
    categories: ["Systems"],
    coverVariant: "sigil",
    detailMedia: {
      type: "image",
      src: "/images/repos/sigil-demo.gif",
      alt: "Sigil Rust CLI live demo scanning files and detecting magic-number extension mismatches",
      width: 980,
      height: 560,
      caption:
        "Live CLI demo — parallel magic-number verification and mismatch summary",
    },
    featuredDescription:
      "High-performance pure Rust CLI validating file integrity by matching binary magic numbers against declared extensions using a Trie and parallel directory scans.",
    gridDescription:
      "Pure Rust magic-number file verification utility with Trie prefix matching, parallel traversal, and regex filtering.",
    previewSummary:
      "Parses custom JSON byte-signature specs into a Trie, reads minimal file headers in parallel, detects disguised extensions, and supports clean piped reports. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/sigil",
      },
    ],
    caseStudy: {
      overview:
        "Sigil is a pure Rust command-line security and integrity tool that detects mislabeled or disguised files by comparing binary header magic numbers against declared file extensions.",
      problem:
        "File extensions are trivially spoofed or corrupted across bulk transfers, yet linear signature checks across thousands of nested files become slow and memory-heavy.",
      architecture: [
        "Parses an extensible JSON signature database defining file types, byte sequences, and header offsets.",
        "Compiles all binary signatures into a prefix-matching Trie for fast header lookup independent of database size.",
        "Reads only the minimal header prefix needed per file and executes multi-file directory scans in parallel.",
        "Automatically detects interactive TTY vs. redirected pipes to strip ANSI colors/emojis for machine-friendly logs.",
      ],
      features: [
        "Single-file, directory, recursive (-r), and regex-path scanning with longest existing prefix resolution.",
        "Custom signature database injection (-i /path/to/signatures.json).",
        "Aggregated reporting separating verified matches, extension mismatches, and I/O errors.",
      ],
      impact:
        "Delivers a zero-bloat, memory-safe Rust binary showcasing algorithmic data-structure optimization (Trie) and parallel systems programming.",
      stack: ["Rust", "Trie", "Parallel Processing", "CLI", "Binary Parsing", "Regex"],
      metrics: [
        { label: "Language", value: "100% Rust" },
        { label: "Index Structure", value: "Byte Trie" },
        { label: "Directory Scan", value: "Parallel" },
      ],
    },
  },
  {
    slug: "rppg-pipeline",
    title: "rPPG Biosignal Pipeline",
    eyebrow: "COMPUTER VISION / SIGNAL PROCESSING / PYTHON",
    meta: "Python • OpenCV • MediaPipe • PySide6",
    period: "Apr – Oct 2026",
    status: "Open Source · 1★",
    tier: "engineering",
    featured: false,
    homeGrid: false,
    theme: "light",
    categories: ["AI & ML", "Data"],
    coverVariant: "rppg",
    image: "/images/repos/rppg-demo.png",
    imageFit: "contain-light",
    featuredDescription:
      "Real-time Remote Photoplethysmography desktop pipeline built with Python, OpenCV, MediaPipe Face Mesh, and PySide6 extracting BPM and sdNN from video or webcam.",
    gridDescription:
      "Modular webcam/video rPPG system implementing GREEN, CHROM, and POS algorithms with Welch PSD frequency analysis.",
    previewSummary:
      "Multi-ROI facial patch tracking via MediaPipe Face Mesh, CHROM/POS chrominance extraction, real-time sdNN HRV graphs, and standalone .exe releases. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/rPPG",
      },
    ],
    caseStudy: {
      overview:
        "A modular desktop Remote Photoplethysmography (rPPG) system built in Python using OpenCV, MediaPipe Face Mesh, and PySide6 to extract Blood Volume Pulse (BVP), heart rate (BPM), and HRV (sdNN) from recorded videos or live webcam streams.",
      problem:
        "Benchmarking different camera-based cardiac extraction algorithms under varying illumination and head motion requires clean separation between facial ROI tracking, color-to-BVP conversion, and HR/HRV estimation.",
      architecture: [
        "Five-stage modular pipeline: VideoCapture → RoiProcessor → FrameProcessor → HrProcessor → MainWindow worker-thread UI.",
        "MediaPipe Face Mesh supporting both holistic face masks and multi-patch (forehead + cheeks) tracking with median noise aggregation.",
        "Swappable signal extractors: GREEN (low CPU), CHROM (illumination-robust chrominance), and POS (Plane-Orthogonal-to-Skin motion-robust).",
        "Dual extraction backends: Time-domain peak detection (LINEAR) for HRV precision and frequency-domain Welch Power Spectral Density (FREQUENCY).",
      ],
      features: [
        "Supports both live webcam capture and offline video file benchmarking.",
        "Real-time scrolling visualization of sdNN (HRV) and BPM with interactive parameter tooltips.",
        "Packaged standalone Windows .exe builds distributed via GitHub Releases.",
      ],
      impact:
        "Provided an extensible desktop experimentation testbed validating the core rPPG algorithms powering subsequent mobile biofeedback work.",
      stack: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "PySide6",
        "Signal Processing",
        "CHROM / POS",
        "Welch PSD",
      ],
      metrics: [
        { label: "Algorithms", value: "GREEN/CHROM/POS" },
        { label: "ROI Tracking", value: "Face Mesh" },
        { label: "Distribution", value: "Py + .exe" },
      ],
    },
  },
  {
    slug: "yeah-buddy",
    title: "Yeah!Buddy",
    eyebrow: "FULL-STACK PWA / FASTAPI / DOCKER",
    meta: "TypeScript • FastAPI • SQLite WAL • PWA",
    period: "Dec 2026",
    status: "Open Source",
    tier: "engineering",
    featured: false,
    homeGrid: false,
    theme: "dark",
    categories: ["Full-Stack", "Data"],
    coverVariant: "yeah-buddy",
    featuredDescription:
      "Self-hosted gym workout tracker Progressive Web App built with FastAPI, SQLite (WAL), React, and Tailwind — engineered for Docker and Cloudflare Zero Trust.",
    gridDescription:
      "Installable offline-capable gym PWA with sequential split rotation, progression analytics, Docker single-container deploy, and Pytest suite.",
    previewSummary:
      "Unified User/Admin PWA shell, localStorage offline buffering with idempotent retry queue, 12-week adherence heatmap, and full SQLite/JSON backup export. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/Yeah-Buddy",
      },
    ],
    caseStudy: {
      overview:
        "Yeah!Buddy is a lightweight, self-hosted Progressive Web App for managing training splits, executing gym sessions one-handed on mobile, and analyzing lift progression—packaged as a single multi-stage Docker container with SQLite persistence.",
      problem:
        "Commercial fitness apps lock personal workout logs behind subscriptions and break when gym Wi-Fi drops mid-session.",
      architecture: [
        "FastAPI + Pydantic v2 backend serving both REST endpoints and the compiled Vite/React SPA from a single origin backed by SQLite in WAL mode.",
        "Workbox PWA service worker configured with crossorigin='use-credentials' and /api/* + /cdn-cgi/* denylists for seamless Cloudflare Zero Trust reverse-proxy authentication.",
        "Client-side localStorage workout buffering with an automatic idempotent upsert retry queue and expired proxy-session detection.",
        "Pytest API and SQLite reliability test suite validating rotations, edits, and exports.",
      ],
      features: [
        "Automatic sequential split rotation with pre-filled weights/reps from the most recent completed session and ≥ 44×44 px touch steppers.",
        "Non-blocking rest timer (-15s / +15s / Skip) with audio and haptic cues that persists across tab switches.",
        "Analytics dashboard with weekly streak, 12-week adherence calendar heatmap, and per-exercise max weight / volume / reps progression charts.",
        "Soft-archiving routine admin, JSON split import/export, and online SQLite .db backup downloads.",
      ],
      impact:
        "Demonstrates pragmatic full-stack craftsmanship: resilient offline-first PWA UX, zero-exposed-port Cloudflare Tunnel deployment, and automated backend testing.",
      stack: [
        "TypeScript",
        "React",
        "FastAPI",
        "SQLite (WAL)",
        "Tailwind CSS",
        "PWA / Workbox",
        "Docker",
        "Pytest",
      ],
      metrics: [
        { label: "Deployment", value: "1 Container" },
        { label: "Offline Support", value: "Idempotent Queue" },
        { label: "Security", value: "Zero Trust" },
      ],
    },
  },
  {
    slug: "aina",
    title: "AIna — Conversational AI Partner",
    eyebrow: "APPLIED AI / LOCAL LLMS / PYTHON",
    meta: "Python • Voice & Text • Local LLMs",
    period: "Aug 2025 – Oct 2026",
    status: "Open Source · 39 Commits",
    tier: "engineering",
    featured: false,
    homeGrid: false,
    theme: "light",
    categories: ["AI & ML"],
    coverVariant: "aina",
    image: "/images/repos/aina-app.png",
    imageFit: "avatar",
    featuredDescription:
      "Privacy-first Python desktop conversational partner for practicing English and Japanese via voice and text, powered by local LLMs (LM Studio).",
    gridDescription:
      "Desktop voice-and-text language practice partner running on local LLMs with adjustable difficulty and standalone executables.",
    previewSummary:
      "Predecessor to AIna-sensei: bilingual English/Japanese voice & text dialogue, Basic/Advanced levels, auto-send transcription, and private local LLM inference. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/AIna",
      },
    ],
    caseStudy: {
      overview:
        "AIna is a privacy-focused Python desktop application designed to help learners practice natural English and Japanese conversations using both voice and text backed by local Large Language Models.",
      problem:
        "Practicing spoken foreign languages daily with cloud AI tutors can be costly and raises privacy concerns around continuous voice recordings.",
      architecture: [
        "Python desktop client connecting directly to local OpenAI-compatible LLM endpoints (such as LM Studio on localhost:1234).",
        "Dual voice-and-text interaction loop with speech transcription and optional auto-send for fluid spoken dialogue.",
        "Dynamic prompt switching for English/Japanese language selection and Basic/Advanced proficiency levels mid-conversation.",
      ],
      features: [
        "Bilingual English & Japanese conversation practice with instant level switching.",
        "Voice transcription + text input with customizable light/dark themes.",
        "Pre-compiled standalone .exe release for non-technical users.",
      ],
      impact:
        "Iterated across 39 commits and served as the direct UX and local-LLM foundation that inspired the Rust/Tauri v2 successor AIna-sensei.",
      stack: ["Python", "Local LLMs", "LM Studio", "Voice / STT", "Desktop UI"],
      metrics: [
        { label: "Languages", value: "EN & JP" },
        { label: "Privacy", value: "100% Local" },
        { label: "Commits", value: "39" },
      ],
    },
  },

  // =========================================================================
  // TIER 3 — PUBLICATIONS, UNDERGRAD FELLOWSHIPS & PRACTICE (/projects)
  // =========================================================================
  {
    slug: "kuzushiji-cnn-eniac",
    title: "Kuzushiji Ideogram Classification with CNNs",
    eyebrow: "PUBLISHED PAPER / ENIAC 2019 / DEEP LEARNING",
    meta: "CNNs • Computer Vision • DOI: 10.5753/eniac.2019.9293",
    period: "2019",
    status: "Published Paper · Cited",
    tier: "academic",
    featured: false,
    homeGrid: false,
    theme: "dark",
    categories: ["Research", "AI & ML"],
    coverVariant: "kuzushiji",
    image: "/images/repos/kuzushiji.png",
    imageFit: "contain-light",
    featuredDescription:
      "Peer-reviewed paper published at ENIAC 2019 evaluating Convolutional Neural Network architectures on complex historical handwritten Japanese Kuzushiji ideograms.",
    gridDescription:
      "Published deep learning study applying CNN architectures to historical handwritten Japanese character recognition (ENIAC 2019).",
    previewSummary:
      "MURAMATSU JUNIOR, Mario. Anais do ENIAC 2019. Contributed to digital humanities by benchmarking CNN recognition across non-standardized cursive ideograms. Open case study",
    links: [
      {
        label: "Paper DOI (10.5753/eniac.2019.9293)",
        href: "https://doi.org/10.5753/eniac.2019.9293",
      },
      {
        label: "Google Scholar Profile",
        href: SITE_META.scholarUrl,
      },
    ],
    caseStudy: {
      overview:
        "Published in the proceedings of the National Meeting on Artificial and Computational Intelligence (Anais do ENIAC 2019), this study investigates deep Convolutional Neural Networks for classifying historical handwritten Japanese Kuzushiji characters.",
      problem:
        "Centuries of classical Japanese documents are written in cursive Kuzushiji script that most modern readers cannot decipher, characterized by extreme stylistic variance and non-standardized character strokes.",
      architecture: [
        "Image preprocessing and dataset structuring for 28×28 grayscale Kuzushiji-MNIST historical cursive character classes.",
        "Custom CNN architecture: two ReLU convolutional stages (32 filters 4×4 followed by 64 filters 7×7), 2×2 average pooling, dropout regularization (p = 0.25 and p = 0.50), and fully connected dense layers (5184×256 ReLU → output layer).",
      ],
      architectureMedia: {
        src: "/images/repos/kuzushiji2.png",
        alt: "CNN model architecture diagram from the ENIAC 2019 paper showing 28x28x1 input, 32 4x4 filters, 64 7x7 filters, 2x2 average pooling, dropout, and dense layers",
        width: 1962,
        height: 1362,
        caption:
          "Figure 3 (ENIAC 2019 paper) — Proposed CNN architecture for Kuzushiji character classification",
        lightSurface: true,
      },
      features: [
        "Empirical benchmark of CNN generalization on non-standardized handwritten characters.",
        "Indexed in international scientific literature with Google Scholar citation (H-index 1).",
      ],
      impact:
        "Contributed applied deep learning evidence to digital humanities efforts aimed at digitizing and transcribing historical Japanese archives.",
      stack: ["Deep Learning", "CNNs", "Computer Vision", "Python", "Digital Humanities"],
      metrics: [
        { label: "Venue", value: "ENIAC 2019" },
        { label: "DOI", value: "10.5753" },
        { label: "Citations", value: "1 (Scholar)" },
      ],
    },
  },
  {
    slug: "unesp-petrobras-document-ingestion",
    title: "Large-Scale Document Upload & Pytest Suite",
    eyebrow: "UNESP / PETROBRAS / FUNDUNESP FELLOWSHIP",
    meta: "Backend • High-Throughput Ingestion • Pytest",
    period: "2019 – 2020",
    status: "Funded Research Fellowship",
    tier: "academic",
    featured: false,
    homeGrid: false,
    theme: "light",
    categories: ["Full-Stack", "Data"],
    coverVariant: "petrobras",
    featuredDescription:
      "Undergraduate research fellowship (UNESP/Petrobras/FUNDUNESP) architecting a bulk document ingestion mechanism and full automated Pytest test infrastructure.",
    gridDescription:
      "High-throughput document upload architecture and automated Pytest reliability suite funded by UNESP / Petrobras / FUNDUNESP.",
    previewSummary:
      "Acted with junior-developer ownership over bulk data upload architecture and automated test coverage ensuring resilience and maintainability. Open case study",
    links: [],
    caseStudy: {
      overview:
        "Funded by a UNESP / Petrobras / FUNDUNESP scientific initiation fellowship (2019–2020), this project focused on designing and implementing a resilient mechanism for uploading large sets of documents alongside a comprehensive automated testing suite.",
      problem:
        "Ingesting large batches of heterogeneous documents reliably requires fault-tolerant upload architecture and thorough automated regression testing to prevent silent corruption or service failures.",
      architecture: [
        "Modular bulk upload pipeline designed to handle large document sets cleanly without memory exhaustion.",
        "Comprehensive automated test suite built with Pytest covering upload edge cases, validation paths, and regression safety.",
      ],
      features: [
        "High-throughput batch document ingestion workflow.",
        "End-to-end automated testing infrastructure enforcing code coverage and maintainability.",
      ],
      impact:
        "Consolidated production-oriented software engineering discipline—bridging academic research with industry-grade automated testing practices.",
      stack: ["Python", "Pytest", "Backend Architecture", "Data Ingestion", "Automated Testing"],
      metrics: [
        { label: "Sponsor", value: "Petrobras" },
        { label: "Testing", value: "Pytest Suite" },
        { label: "Period", value: "2019–2020" },
      ],
    },
  },
  {
    slug: "unesp-igce-web-services-qa",
    title: "Web Services Quality Assurance Study",
    eyebrow: "UNESP / IGCE FELLOWSHIP (PROCESS 828/2018)",
    meta: "Web Services • Architecture • Quality Metrics",
    period: "2018 – 2019",
    status: "Funded Research Fellowship",
    tier: "academic",
    featured: false,
    homeGrid: false,
    theme: "dark",
    categories: ["Research", "Systems"],
    coverVariant: "web-qa",
    featuredDescription:
      "Undergraduate research fellowship investigating architectural quality attributes and performance metrics for quality assurance in enterprise web services.",
    gridDescription:
      "IGCE-funded study evaluating architectural quality attributes and reliability metrics across web-based service systems.",
    previewSummary:
      "Analyzed quality assurance attributes, reliability benchmarks, and service architecture patterns under IGCE Process 828/2018 at UNESP. Open case study",
    links: [],
    caseStudy: {
      overview:
        "Conducted under an IGCE undergraduate research fellowship (Process 828/2018) at São Paulo State University (UNESP), this project investigated measurable quality attributes and assurance practices for modern web services.",
      problem:
        "Enterprise web services often lack objective, systematic evaluation criteria for non-functional attributes such as reliability, maintainability, and latency under load.",
      architecture: [
        "Systematic taxonomy of architectural quality attributes for web-based service interfaces.",
        "Performance and reliability evaluation framework mapping measurable service indicators to QA practices.",
      ],
      features: [
        "Structured quality-attribute evaluation across web service designs.",
        "Foundation for later production API engineering, throttling, and automated test design.",
      ],
      impact:
        "Established strong software-quality fundamentals that directly inform my current API architecture and testing workflows.",
      stack: ["Web Services", "Quality Assurance", "Software Architecture", "Performance Metrics"],
      metrics: [
        { label: "Process", value: "IGCE 828/18" },
        { label: "Institution", value: "UNESP" },
        { label: "Period", value: "2018–2019" },
      ],
    },
  },
  {
    slug: "coding-challenges",
    title: "Coding Challenges Archive",
    eyebrow: "ALGORITHMS / DATA STRUCTURES / POLYGLOT",
    meta: "Python • C++ • JavaScript • Elixir",
    period: "Jun – Aug 2025",
    status: "Open Source · 40 Commits",
    tier: "academic",
    featured: false,
    homeGrid: false,
    theme: "light",
    categories: ["Systems"],
    coverVariant: "coding-challenges",
    featuredDescription:
      "Curated repository of LeetCode and HackerRank algorithmic solutions across Python, C++, JavaScript, and Elixir with time and space complexity write-ups.",
    gridDescription:
      "Structured multi-language algorithms repository (Python, C++, JS, Elixir) documenting approaches and complexity analyses.",
    previewSummary:
      "Organized by platform and difficulty (Easy/Medium/Hard/Contest) with complexity breakdowns and multi-language implementations. Open case study",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mmuramatsu/coding-challenges",
      },
      {
        label: "LeetCode Profile",
        href: SITE_META.leetcodeUrl,
      },
    ],
    caseStudy: {
      overview:
        "A disciplined, continuously organized collection of algorithmic solutions from LeetCode and HackerRank implemented primarily in Python, with companion implementations in C++, JavaScript, and Elixir.",
      problem:
        "Maintaining sharp algorithmic intuition across imperative, typed, and functional paradigms requires deliberate practice and written complexity explanations.",
      architecture: [
        "Hierarchical repository organization by platform (LeetCode, HackerRank), difficulty (Easy, Medium, Hard, Contest), and problem ID.",
        "Annotated markdown explanations detailing intuition, edge cases, and Big-O time/space complexity for harder problems.",
      ],
      features: [
        "100% Python coverage alongside C++, JavaScript, and functional Elixir solutions.",
        "Detailed write-ups for hard algorithmic challenges and contest problems.",
      ],
      impact:
        "Demonstrates polyglot fluency and strong foundations in data structures, graph/string algorithms, and dynamic programming.",
      stack: ["Python", "C++", "JavaScript", "Elixir", "Algorithms", "Data Structures"],
      metrics: [
        { label: "Languages", value: "4" },
        { label: "Commits", value: "40" },
        { label: "Platforms", value: "LC / HR" },
      ],
    },
  },
];

export const ABOUT_PROFILE = {
  portrait: "/images/about-portrait.png",
  name: SITE_META.fullName,
  bio: "M.Sc. in Computer Science (USP) and B.Sc. (UNESP) based in São Paulo, Brazil. R&D Software Engineer at IME-USP building full-stack, applied AI, and biosignal systems. Portuguese (Native) & English (Professional).",
  actions: [
    { label: "Contact me", href: "/#contact", external: false, download: false },
    {
      label: "Download Resume",
      href: SITE_META.resumeUrl,
      external: false,
      download: true,
    },
    {
      label: "LinkedIn",
      href: SITE_META.linkedinUrl,
      external: true,
      download: false,
    },
    {
      label: "GitHub",
      href: SITE_META.githubUrl,
      external: true,
      download: false,
    },
  ],
} as const;

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    period: "2026 – Present",
    title: "R&D Software Engineer",
    organization: "IME-USP · University of São Paulo",
    description:
      "Architecting a cross-platform multimodal biosignal platform (ECG, EEG, respiration; LSL/XDF/EDF/CSV) with MNE-Python, NeuroKit2, and SciPy for preprocessing, HRV/spectral feature extraction, interactive visualizations, and Parquet/CSV/JSON exports across 4 active lab research tracks.",
    tags: ["R&D", "Python", "MNE-Python", "NeuroKit2", "ECG / EEG"],
    accent: "amber",
  },
  {
    period: "2024 – Present",
    title: "Independent Full-Stack & Applied AI Engineer",
    organization: "Freelance & Open Source",
    description:
      "Launched NFreader (2025 commercial e-commerce fiscal & shipping automation software), engineered the HeartApp rPPG mobile + Django startup prototype, and built open-source systems including RibbitLive, AIna-sensei, Sigil, rPPG, and Yeah!Buddy.",
    tags: ["Full-Stack", "Rust", "Flutter", "Django", "LLMs"],
    accent: "sage",
  },
  {
    period: "2021.04 – 2024.06",
    title: "M.Sc. in Computer Science",
    organization: "University of São Paulo (USP) · FAPESP Fellow",
    description:
      "Awarded FAPESP fellowship (Process 2021/05658-0). Thesis: 'Heart rate variability predicts high cognitive demand choices' achieving 73% accuracy combining HRV and emotional metrics. Conceived and built Heart-Rate-Collector for Polar H10 lab experiments.",
    tags: ["FAPESP", "Machine Learning", "HRV", "Python", "Polar H10"],
    accent: "sage",
  },
  {
    period: "2023 (1 month)",
    title: "Research Intern — Robotics & HMI (JST Moonshot Goal 3)",
    organization: "Waseda University · Prof. Shigeki Sugano Lab · Tokyo, Japan",
    description:
      "Developed a non-invasive Heart Rate Variability Human-Machine Interface associated with Japan's JST Moonshot R&D Program (Goal 3), connecting live Polar H10 cardiac telemetry to ROS/Gazebo motion control for the Dry-AIREC humanoid robot.",
    tags: ["JST Moonshot", "ROS / Gazebo", "Polar H10", "HMI", "Tokyo"],
    accent: "sage",
  },
  {
    period: "2019 – 2020",
    title: "Undergraduate Research Fellow & ENIAC Publication",
    organization: "UNESP / Petrobras / FUNDUNESP",
    description:
      "Architected a high-throughput bulk document upload mechanism with a full automated Pytest test suite, and published 'Classificação de imagens de ideogramas Kuzushiji com Redes Neurais Convolucionais' at ENIAC 2019 (DOI: 10.5753/eniac.2019.9293).",
    tags: ["Petrobras", "Pytest", "CNNs", "ENIAC 2019"],
    accent: "sage",
  },
  {
    period: "2017.03 – 2021.03",
    title: "B.Sc. in Computer Science",
    organization: "São Paulo State University (UNESP)",
    description:
      "Core computer science foundation in algorithms, databases, distributed systems, and software engineering, including an IGCE undergraduate research fellowship (2018–2019, Process 828/2018) evaluating web services quality assurance attributes.",
    tags: ["Algorithms", "Databases", "Web QA", "IGCE"],
    accent: "sage",
  },
];

export const FOOTER_LINKS = [
  { label: "Contact me", href: "/#contact", external: false, download: false },
  {
    label: "LinkedIn",
    href: SITE_META.linkedinUrl,
    external: true,
    download: false,
  },
  {
    label: "GitHub",
    href: SITE_META.githubUrl,
    external: true,
    download: false,
  },
  {
    label: "Resume",
    href: SITE_META.resumeUrl,
    external: false,
    download: true,
  },
  { label: "Projects", href: "/projects", external: false, download: false },
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
