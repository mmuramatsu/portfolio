# Mario Muramatsu Júnior — Portfolio

Personal portfolio website for **Mario Muramatsu Júnior** (M.Sc. in Computer Science — USP, R&D Software Engineer at IME-USP, Full-Stack & Applied AI), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

Live domain: [mmuramatsu.com](https://mmuramatsu.com)

---

## Highlights

- **Editorial Dark + Parchment Aesthetic:** High-contrast `#0B0F0E` / `#151C19` surfaces paired with `#F3EFE3` highlight cards, `#D99A2B` amber and `#6F8F72` sage accents, subtle radial glows, and Space Grotesk / Manrope / IBM Plex Mono typography.
- **Progressive Disclosure Architecture:**
  - **`/` (Home):** Hero & profile focus card, 4-pillar Skills & Tools matrix, Developer Info & verified metrics, Top 3 Featured Case Studies, Top 6 Selected Projects with category filtering and hover preview trays, Execution Timeline (`2017 – Present`), and Contact footer with one-click email copy.
  - **`/projects` (Full Catalog):** Interactive category filters and tech search across all 15 engineering systems, open-source repositories, commercial products, and academic contributions organized into 3 tiers.
  - **`/projects/[slug]` (Static Case Studies):** Statically generated (`generateStaticParams`) deep dives covering Problem, Architecture, Key Features, Outcome, Tech Stack, KPIs, and repository/DOI links.
- **Production Docker Setup:** Multi-stage `node:22-slim` Next.js `standalone` container running as a non-root user, bound to `127.0.0.1:3003` for reverse-proxying behind Caddy.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, `output: "standalone"`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + `next/font/google`
- **Containerization:** Docker + Docker Compose (`node:22-slim`, non-root runtime, healthcheck)

---

## Project Structure

```text
.
├── public/
│   ├── Mario-Muramatsu-Junior-Resume.pdf
│   └── images/
│       └── repos/               # Screenshots from public repositories
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Fonts, SEO metadata, dark theme shell
│   │   ├── globals.css          # Tailwind v4 theme tokens & ambient layers
│   │   ├── page.tsx             # Home page (/)
│   │   └── projects/
│   │       ├── page.tsx         # Complete catalog (/projects)
│   │       └── [slug]/page.tsx  # Statically generated case studies
│   ├── components/              # Modular section & UI components
│   └── data/
│       └── portfolio.ts         # Centralized typed portfolio & project data
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

---

## Local Development

### Prerequisites

- Node.js 20+ (LTS)

### Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks & Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Deployment (Docker + Caddy)

1. *(Optional)* Copy `.env.example` to `.env` to override defaults:

   ```bash
   cp .env.example .env
   ```

2. Build and start the container (bound to `127.0.0.1:3003` by default):

   ```bash
   docker compose up -d --build
   ```

3. Reverse-proxy from Caddy (`Caddyfile`):

   ```caddyfile
   mmuramatsu.com {
       reverse_proxy 127.0.0.1:3003
   }

   www.mmuramatsu.com {
       redir https://mmuramatsu.com{uri} permanent
   }
   ```

### Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3003` | Host loopback port mapped to container port `3000` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `contact@mmuramatsu.com` | Contact email displayed in the footer (applied at build time) |

---

## Credits

- **UI/UX Design:** [Isabella Hikari Chinen](https://www.linkedin.com/in/isabella-hikari-chinen-379728280/)
- **Engineering & Content:** [Mario Muramatsu Júnior](https://www.linkedin.com/in/mario-muramatsu-jr/)

---

## License

This project is licensed under the [MIT License](LICENSE).
