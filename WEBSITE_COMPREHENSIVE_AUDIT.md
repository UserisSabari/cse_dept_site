# CSE Department Website — Engineering, Design, UX & Production Readiness Audit

**Institution:** Department of Computer Science and Engineering, Government Engineering College Sreekrishnapuram (Palakkad)  
**Audit Date:** 2026-11-28  
**Branch / HEAD:** `main` @ `a5d2ef1` (`git status` shows only untracked Next.js-generated `AGENTS.md` and this `WEBSITE_COMPREHENSIVE_AUDIT.md`)  
**Scope:** Exhaustive read-only engineering, architecture, UI/UX, content, SEO, performance, accessibility, security, branding, and QA audit of the entire repository (`src/`, `public/`, `tests/`, `.github/`, configs) plus live production HTTP route verification.

> **Inspection Limitation Disclosure:** Live Chrome DevTools visual/DOM/console inspection failed to attach because no Chrome instance was running with remote debugging enabled (`DevToolsActivePort` `ENOENT` at `C:\Users\sabar\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`). Consequently, client-side Web Vitals (`LCP`, `INP`, `CLS`), runtime JS console output, and rendered pixel-level viewport overflow (`320px`–`1920px`) are assessed via source-level inspection and live production HTTP probing (`next start` on port `3099`), and **no** browser-measured Core Web Vitals or Lighthouse scores are fabricated.

---

## Phase 0–15 Audit Coverage Map

| Phase | Section(s) | Verification Basis |
|---|---|---|
| Phase 0 — Safety & Documentation | [A. Executive Summary & Phase 0](#a-executive-summary--phase-0-safety-verification) | Read-only repo scan, `git status`, `README.md`, `.env.example`, `AGENTS.md`, `ANTIGRAVITY_MANUAL_AND_GUIDELINES.md`, `.github/workflows/ci.yml` |
| Phase 1 — Codebase Reconnaissance | [B. Technology, Architecture & Dependencies](#b-technology-architecture-and-dependencies) | `package.json`, `next.config.mjs`, `tailwind.config.js`, `eslint.config.mjs`, `jsconfig.json`, `components.json`, `pnpm audit --prod`, `src/` scan |
| Phase 2 — Route, Page & Subpage Audit | [C. Complete Page & Route Inventory](#c-complete-page-and-route-inventory-44-routes--system-endpoints) | All 44 `page`/`route` files + `not-found.js`/`robots.js`/`sitemap.js` inspected + 25 live HTTP probes |
| Phase 3 — Navigation & IA | [D. Navigation and Information Architecture](#d-navigation-and-information-architecture) | `Navbar.jsx`, `Footer.jsx`, `Sidebar.jsx`, `AdminShell.jsx`, `Header.jsx`, route discoverability across 9 personas |
| Phase 4 — Design System & Visual Identity | [E. Design-System Audit](#e-design-system-audit) | `globals.css`, `tailwind.config.js`, public components, two conflicting `EmptyState` & skeleton patterns |
| Phase 5 — Bugs & Edge Cases | [F. Functional and Technical Bugs](#f-functional-and-technical-bugs) | Cross-layer schema/validation/action/UI verification (`BUG-01`–`BUG-14`) |
| Phase 6 — Backend, API & Database | [G. Backend, Server Actions & Database Audit](#g-backend-server-actions-and-database-audit) | All 4 API routes (`5` handlers incl. UploadThing `core.js`), all 19 Server Action files, all 21 Mongoose models |
| Phase 7 — Content & Academic Completeness | [H. Content and Academic Completeness Audit](#h-content-and-academic-completeness-audit) | `contents.js`, `DeptConstants.js`, `faculty.js`, `association.js`, `eventsData.js`, `magazine.js`, `blog/content.js`, `History.jsx`, `Contact.jsx` |
| Phase 8 — SEO & Search Discoverability | [I. SEO and Search Discoverability Audit](#i-seo-and-search-discoverability-audit) | Live SSR HTML inspection (`<title>`, `<meta>`, `<h1>`, canonicals), `robots.js`, `sitemap.js`, `next.config.mjs` redirects |
| Phase 9 — Performance & CWV | [J. Performance and Core Web Vitals Audit](#j-performance-and-core-web-vitals-audit) | `next build --webpack`, HTTP TTFB/byte sizes, `public/` file size & reference scan, `<img>` vs `<Image>` count |
| Phase 10 — Accessibility & Responsiveness | [K. Accessibility and Responsiveness Audit](#k-accessibility-and-responsiveness-audit-wcag-22-aa) | Interactive controls, ARIA/modal focus handling, motion checks, responsive breakpoint matrix (`320px`–`1920px`) |
| Phase 11 — Favicon, Branding & Assets | [L. Favicon, Branding & Asset Consistency Audit](#l-favicon-branding-and-asset-consistency-audit) | `favicon.ico`, `public/branding/`, `public/icons/`, SVG byte sizes, filename hygiene, 48 unused assets |
| Phase 12 — Security, Auth, Privacy & Env | [M. Security, Auth and Environment Audit](#m-security-auth-and-environment-audit) | `auth.js`, `session.js`, `security.js`, `db.js`, OAuth routes, UploadThing middleware, CSP headers, `pnpm audit --prod` |
| Phase 13 — Testing, QA & Error Handling | [N. Testing, QA, Error Handling & Observability](#n-testing-qa-error-handling-and-observability) | `pnpm run lint`, `pnpm test` (`4` files / `20` tests), `.github/workflows/ci.yml`, `error.js`, `global-error.js`, `not-found.js` |
| Phase 14 & 15 — Roadmap, Decisions & Score | [O–Q. Improvements, Roadmap & Quality Score](#o-proposed-improvements-prioritized-summary) | Priority tiers `P0–P3`, dependencies, regressions, confirmation/approval gates, weighted score |

---

## A. Executive Summary & Phase 0 Safety Verification

### Phase 0 — Environment, Safety & Documentation State
- **Safety Compliance:** No source files, styles, configs, dependencies, `.env` files, or MongoDB records were modified, deleted, or committed during this audit. Only this audit report (`WEBSITE_COMPREHENSIVE_AUDIT.md`) was written.
- **Documentation Inspected:**
  - `README.md` (`1–29`): explicitly declares the site is *"student-run"* and *"not officially affiliated with the Department of Computer Science and Engineering, Government Engineering College Palakkad"* (`line 6`), and describes unimplemented items like *"exam timetables"* and *"academic schedules"* (`line 18`).
  - `AGENTS.md`: Next.js 16 warning banner pointing to `node_modules/next/dist/docs/`.
  - `PRODUCTION_READINESS_REPORT.md`: prior audit record on disk.
  - `.env.example` (`1–11`): lists `MONGODB_URI`, `UPLOADTHING_TOKEN`, `HOST_NAME`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `AUTHORIZED_EMAILS`, `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. **Gap:** `NEXT_PUBLIC_APP_URL` (used in `src/app/robots.js:3` and `src/app/sitemap.js:3`) is omitted from `.env.example`.
  - `.github/workflows/ci.yml` (`1–39`): GitHub Actions runs `pnpm run lint`, `pnpm run test`, and `pnpm run build` on Node 22 for `push`/`pull_request` to `main`.
  - `C:\Web Development\ANTIGRAVITY_MANUAL_AND_GUIDELINES.md`: accessible and read (`lines 1–100`).
  - **No secrets or credential values were exposed or logged.**

### Current State & Overall Assessment
The website is a functional Next.js 16 App Router full-stack application (`React 19`, `Tailwind CSS 3.4`, `MongoDB/Mongoose 8`, `Google OAuth 2.0 + Arctic`, `UploadThing v7`) covering department overview, academics, faculty/staff/association directory, placements, activities (events, magazines, student groups, unlinked blogs), achievements, gallery, developer credits, and an authenticated `/admin` CMS.

- **Major Strengths:**
  - Clean App Router boundary separating `(withnav)` public pages from `force-dynamic` `(admin)` pages protected by `isAuthenticated()` (`src/app/(admin)/layout.jsx:7-14`).
  - Solid baseline OAuth/session design: PKCE flow via Arctic, `httpOnly`/`sameSite: 'lax'` cookies, SHA-256 hashed 160-bit tokens in MongoDB, allowlisted emails (`AUTHORIZED_EMAILS`), `email_verified === true` enforcement (`src/lib/session.js`, `src/app/api/login/google/callback/route.js`), and UploadThing upload auth middleware (`src/app/api/uploadthing/core.js`).
  - Strong HTTP response headers in `next.config.mjs:58-90` (`CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
  - Automated `robots.txt`, `sitemap.xml`, `error.js`, `global-error.js`, `not-found.js`, clean `next build --webpack` (`25/25` static workers, `0` errors), and `20/20` passing unit tests.
- **Critical Weaknesses:**
  - **Broken Admin/Public Schema Contracts:** `Syllabus` creation/editing fails across form/action/model (`BUG-01`); `/academics` reads `sub.sem`/`sub.courseCode` instead of `semester`/`subCode` (`BUG-02`); `SuccessStory` UI reads `title`/`description`/`batch` instead of `personType`/`person`/`year` (`BUG-03`); `DeleteDialog` hides caught errors (`BUG-05`).
  - **Missing CMS Pages & Dead Mock Routes:** `PlacementStat` and `SuccessStory` lack admin CRUD routes; `General` model has no actions or UI; 3 unlinked mock routes (`/admin/accredition/edit`, `/admin/saved`, `/admin/request-status`) contain hardcoded placeholder data and no-op buttons.
  - **Security & Dependency Risk:** `mongoose@8.24.2` carries `1` Critical (`GHSA-pcrw-h46h-c93h`) and `2` High CVEs among `16` total production advisories; `15` of `19` server actions lack Zod validation; `downloadDriveImage` validates URLs before following HTTP redirects (`SSRF`); OAuth state/verifier cookies remain uncleared after callback.
  - **Institutional Contradictions & Asset Bloat:** Footer/README disclaim official affiliation while root metadata claims *"Official website..."*; founding year conflicts (`2012` vs `1999`); `48` unreferenced `public/` files (`32.55 MB` `bg.mp4`), `21.07 MB` `Quanta22.pdf`, `5.11 MB` `preload="auto"` `frontVid.mp4`, `51` unoptimized `<img>` tags, `3` `<h1>` tags on `/`, and keyboard-inaccessible desktop dropdowns.
- **Launch Verdict:** **Not ready for official institutional launch** without fixing P0 schema/CMS bugs, upgrading `mongoose`, hardening validation/SSRF, fixing keyboard navigation, and resolving official vs. unofficial claims.

---

## B. Technology, Architecture and Dependencies

### Architecture Overview
| Layer | Technology / Version | Observed Evidence |
|---|---|---|
| Framework | `next@^16.4.5` (`16.4.5`), `react@^19.0.0` | App Router with `--webpack` flag forced in `dev`/`build` (`package.json:6-7`) |
| Language | JavaScript (ES Modules, `jsconfig.json`) | `@/*` -> `./src/*`; no TypeScript files |
| Styling & UI | `tailwindcss@^3.3.0`, `tailwindcss-animate`, `class-variance-authority`, `tailwind-merge`, `clsx`, shadcn/ui (`components.json`: `new-york`) | Mixed raw tokens (`#DD846E`, `#F6F6F5`) + shadcn HSL CSS variables (`src/app/globals.css:101-155`); custom breakpoints `nav-md: 950px`, `nav-lg: 1150px` (`tailwind.config.js:13-21`) |
| State & Data Fetching | `jotai@^2.9.1` (`navbarAtom`), `@tanstack/react-query@^5.59.15`, Next.js Server Actions (`'use server'`) | React Query mutations used in admin forms; many public routes are `'use client'` shells calling Server Actions in `useEffect` |
| Database | `mongoose@^8.7.0` (`8.24.2`), MongoDB Atlas (`cse_website`) | Global `bufferCommands: false`, `dns.setServers(['8.8.8.8','1.1.1.1'])`, hardcoded Atlas shard fallback (`src/lib/db.js:5-64`) |
| Auth & Uploads | `arctic@^1.9.2`, `@oslojs/crypto@^1.0.1`, `@oslojs/encoding@^1.1.0`, `uploadthing@^7.7.4` | Google OAuth PKCE + MongoDB `Session` + `imageUploader` (`4MB`) / `pdfUploader` (`16MB`) |
| Animation & Media | `framer-motion@^11.0.3`, `gsap@^3.12.5`, `@gsap/react`, `lenis@^1.1.9`, `aos@^2.3.4`, `chart.js`, `react-chartjs-2`, `react-slick`, `lucide-react`, `react-icons` | Overlapping animation stacks (`GSAP` + `Framer Motion` + `AOS` + `Lenis`) + static `dflip` jQuery scripts in `public/dflip/` |
| Forms & Parsing | `react-hook-form@^7.53.0`, `@hookform/resolvers`, `zod@^3.23.8` (`3.25.76`), `exceljs@^3.4.0` (`3.10.0`), `@emailjs/browser@^4.4.1` | Bulk faculty `.xlsx`/`.csv` import (`FacultyImport.jsx`) + client-side EmailJS (`Contact.jsx`) |
| Tooling & CI | `pnpm@10.11.0`, `eslint@^9.39.5`, `eslint-config-next@^16.4.5`, `node --test`, GitHub Actions | `eslint.config.mjs` disables `@next/next/no-img-element` & `@next/next/no-html-link-for-pages` |

### Rendering Strategy & Directory Concerns
- **Route Groups (`src/app/`):**
  - Root `layout.js` wraps every page in `<QueryProvider>` and `<LenisScroll>` (intercepts wheel scroll even on `/admin/*`).
  - `(withnav)/layout.js`: injects `<Navbar />`, `<main id="main-content">`, and `<Footer />`.
  - `(admin)/layout.jsx`: sets `dynamic = 'force-dynamic'`, checks `isAuthenticated()`, redirects unauthenticated users to `/api/login/google`, wraps children in `<AdminShell>`.
- **Rendering Modes:**
  - **ISR (`revalidate = 3600`):** `/academics`, `/achievement`, `/achievement/acheivers`, `/achievement/more-acheivers`, `/gallery`.
  - **SSG Static (`○`) + Client Hydration Fetch:** `/`, `/aboutus`, `/people`, `/placements`, `/activity`, `/activity/events`, `/activity/magazine`, `/activity/student_gp`, `/activity/blog`, `/developers`.
  - **Dynamic (`ƒ`):** `/activity/events/[product]`, `/activity/blog/[id]`, all `22` `/admin/*` pages, and all `/api/*` routes.
- **Dead / Unreferenced Source Code:**
  - `src/components/horizontal-scroll.js` (unreferenced; leaks window listeners)
  - `src/components/nooverflow.css` (unreferenced)
  - `src/lib/convertRange.js` (unreferenced)
  - `src/lib/models/General.js` (schema exists for HOD message, zero actions or UI consume it)

### Dependency Audit (`package.json` & `pnpm audit --prod`)
| Package | Installed | Status / Risk | Evidence & Action |
|---|---|---|---|
| `mongoose` | `8.24.2` | **Critical (1), High (2), Moderate (2)** | `GHSA-pcrw-h46h-c93h` (`sanitizeFilter` bypass on `countDocuments` `<8.24.3`); upgrade to `>=8.24.7`. |
| `zod` | `3.25.76` | **High (1)** | `GHSA-mrhx-c7xc-m3w5` (DoS `<4.6.6`); check `@hookform/resolvers` compatibility before upgrading to `4.x`. |
| `uploadthing` (`effect`, `@effect/platform`) | `7.7.4` | **High (3)** | Transitive `effect` (`GHSA-38f7-945m-qr2g`, `GHSA-7589-6fvf-x4pw`) & `@effect/platform` (`GHSA-chp3-j5qr-2vfr`). |
| `exceljs` (`brace-expansion`, `uuid`) | `3.10.0` | **High/Mod advisories** | Admin-only bulk import; verify fixed overrides/updates or restrict upload inputs tightly. |
| `@oslojs/crypto` | `^1.0.1` | **Deprecated package** | Official package deprecated; session hashing can use Node built-in `node:crypto` `createHash('sha256')`. |
| `@rooks/use-boundingclientrect` | `^7.7.4` | **Unused dependency** | Zero imports in `src/`; remove from `package.json`. |
| `react-image-grid-gallery` | `^2.0.5` | **Unused dependency** | Zero imports in `src/`; remove from `package.json`. |

---

## C. Complete Page and Route Inventory (44 Routes + System Endpoints)

Every route file in `src/app/` was discovered directly via directory traversal; public routes and admin redirect gates were probed live against `next start` (`127.0.0.1:3099`). Scores: **D**=Design, **U**=Usability, **C**=Content, **F**=Functionality, **A**=Accessibility, **S**=SEO, **M**=Mobile (each out of 10). *Note: For `/admin/*` routes, visual layout was audited from shared `AdminShell`, `Header`, `Sidebar`, and per-page React components (`edit/page.jsx`, forms, lists) since `/admin` redirects `307` to Google OAuth without a live session; SEO scores are `N/A` (`robots.txt` disallows `/admin/`).*

### 1. Public & System Routes (21 Targets)
| Route URL | HTTP / TTFB | Render | Page Title & Canonical | `<h1>` | Main Components Used | Working & Missing Functionality / Issues | Pri | D | U | C | F | A | S | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | `200` `33ms` | Static + Client | Custom absolute (`50` chars); desc `191`; canonical `""` | **3** | `HeroSection`, `DeptInfo`, `ColoredSection`, `DeptLogo`, `HorizontalScrollCarousel`, `HodMessage`, `References` | Notification bell + smooth scroll work; **3 `<h1>`s**, `5.11 MB` `preload="auto"` `frontVid.mp4`, clickable notification `<div>`, `"2012"` vs `"1999"` contradiction, Vision/Mission image headings. | P0 | 8 | 7 | 7 | 8 | 5 | 6 | 7 |
| `/aboutus` | `200` `22ms` | Static + Client | `About Us \| CSE GEC Palakkad`; desc `200`; canonical `""` | 1 | `AboutHero`, `CourseOfferedSection`, `History`, `AboutAdvisoryBoard`, `Contact` | Layout/EmailJS contact form work; 4/4 fallback advisory board cards use `/images/anonymous.png`; conflicting `1999` history vs homepage `2012`; intake `"66 + 6"` vs `"66"` needs confirmation. | P1 | 8 | 8 | 7 | 8 | 7 | 7 | 8 |
| `/academics` | `200` `24ms` | ISR `1h` | `Academics \| CSE GEC Palakkad`; desc `163`; canonical `""` | 1 | `AcademicsIntro`, `AcademicsPrograms`, `AcademicsLabs` | PEO/PO/PSO & labs display cleanly; **BUG-02** reads `sub.sem`/`sub.courseCode` instead of `semester`/`subCode`; `Syllabus` model not rendered on page; no semester/scheme filter. | P0 | 8 | 7 | 6 | 5 | 7 | 7 | 8 |
| `/people` | `200` `28ms` | Static + Client | `People \| CSE GEC Palakkad`; desc `129`; canonical `""` | 1 | `Cardpeople` (`PersonCard`, `PersonModal`), `SkeletonList` | Role tabs & `PersonModal` (`Escape`, `aria-modal`) work; fallback `faculty.js` contains `2026-08/09` dates and mixed Gmail addresses; `association.js` repeats 1 group photo for all 18 members. | P1 | 8 | 8 | 6 | 8 | 7 | 7 | 8 |
| `/placements` | `200` `29ms` | Static + Client | `Placements \| CSE GEC Palakkad`; desc `150`; canonical `""` | 1 | `PlacementIntro`, `PlacementStatus`, `PlacementGraph`, `PlacementRecruiters` | Batch filter & table work; `PlacementGraph` returns `null` when DB is empty; no admin UI to seed `PlacementStat`; `PlacementIntro` still uses legacy `#e9e8e9` & `py-32`. | P1 | 7 | 8 | 4 | 6 | 7 | 7 | 8 |
| `/activity` | `200` `41ms` | Static + Client | **Root fallback title**; desc `209`; canonical `""` | 1 | `activity/page.jsx` (self-contained) | Hub cards/links work; misses `activity/layout.jsx` metadata; blogs hidden in UI yet `/activity/blog` remains live. | P2 | 8 | 8 | 6 | 8 | 7 | 5 | 8 |
| `/activity/events` | `200` `20ms` | Static + Client | `Events \| CSE GEC Palakkad`; desc `147`; canonical `""` | 1 | `activity/events/page.jsx`, `eventsData.js` | Academic year filter & sort work; fallback events reuse 1 group photo; clickable `<div>` cards instead of semantic `<Link>`/`<button>`; July/Sept 2026 events sit in Upcoming. | P1 | 8 | 8 | 5 | 8 | 6 | 7 | 8 |
| `/activity/events/[product]` | `200` `89ms` | Dynamic | Inherits `Events`; canonical `""` | **0** | `activity/events/[product]/page.jsx` | Registration links/details work client-side; SSR HTML emits only spinner (`0` `<h1>`, generic `<title>`), misses `generateMetadata` & server `notFound()`. | P2 | 8 | 8 | 5 | 7 | 7 | 4 | 8 |
| `/activity/magazine` | `200` `23ms` | Static + Client | `Magazine & Newsletters \| ...`; desc `154`; canonical `""` | 1 | `Magazine`, `FlipBook`, `modal.jsx`, `magazine.js` | PDF modal + `dflip` viewer render; `"QUANTA'23"` links to `Quanta22.pdf` (`21.07 MB`!); `"Sepetember"` typo (`magazine.js:165`); clickable `<div>` cards. | P1 | 8 | 7 | 6 | 7 | 6 | 7 | 7 |
| `/activity/student_gp` | `200` `28ms` | Static + Client | `Student Groups \| ...`; desc `153`; canonical `""` | 1 | `student_gp/page.jsx`, `content.js` | Accordion/modal list works; 4/8 clubs use generic `activity2.png`; clickable `<div>` rows; modal lacks `role="dialog"`, `aria-modal`, `Escape`; underscore route URL. | P1 | 7 | 7 | 6 | 7 | 5 | 7 | 8 |
| `/activity/blog` | `200` `30ms` | Static + Client | `Blog \| ...`; desc `167`; canonical `""` | 1 | `activity/blog/page.jsx`, `content.js`, `SkeletonList` | Fetches blogs cleanly; hidden from nav yet reachable with dummy `"details"` sample article (`content.js:85-86`); clickable `<div>` blog cards. | P2 | 7 | 7 | 4 | 7 | 6 | 6 | 7 |
| `/activity/blog/[id]` | `200` `1418ms` | Dynamic | Inherits `Blog`; canonical `""` | 1 | `activity/blog/[id]/page.jsx` | Renders article & author info; **1418ms TTFB** (**BUG-11**: `dbConnect()` before `ObjectId.isValid`); legacy `#e9e8e9` styling; lacks `generateMetadata`. | P2 | 5 | 6 | 4 | 7 | 6 | 5 | 6 |
| `/achievement` | `200` `25ms` | ISR `1h` | `Achievements \| ...`; desc `154`; canonical `""` | 1 | `ExpandableCards`, `Achievers`, `AchieversHorizontalScroll` | Layout/animations work; **BUG-03**: `ExpandableCards` reads `title`/`description`/`batch` instead of `SuccessStory` schema (`person`/`personType`/`year`); dummy `cgpa: 9.3` toppers. | P0 | 8 | 7 | 5 | 5 | 7 | 7 | 8 |
| `/achievement/acheivers` | `200` `34ms` | ISR `1h` | Inherits `Achievements`; canonical `""` | **0** | `AchieversClient` | **BUG-10:** Component fragment exposed as standalone route without Hero, `<h1>`, or back-link; misspelled `acheivers` URL. | P2 | 6 | 4 | 5 | 7 | 6 | 3 | 7 |
| `/achievement/acheiversHorizontalScroll` | `200` `28ms` | Static | Inherits `Achievements`; canonical `""` | **0** | `acheiversHorizontalScroll/page.jsx` | **BUG-10:** Fragment component exposed as standalone route without Hero, `<h1>`, or back-link; misspelled URL. | P2 | 6 | 4 | 5 | 7 | 6 | 3 | 7 |
| `/achievement/more-acheivers` | `200` `33ms` | ISR `1h` | Inherits `Achievements`; canonical `""` | 1 | `MoreAchieversClient` | Year filter & Load More pagination work; misspelled `more-acheivers` URL; relies on static dummy toppers if DB empty. | P2 | 8 | 8 | 5 | 8 | 7 | 6 | 8 |
| `/gallery` | `200` `39ms` | ISR `1h` | `Gallery \| ...`; desc `151`; canonical `""` | 1 | `Gallery` | Keyboard lightbox (`Escape`, arrows) works; unoptimized `<img>` loads `1.14–1.79 MB` JPEGs directly (`1.jpg`, `5.jpg`, `6.jpg`). | P2 | 8 | 8 | 7 | 8 | 7 | 7 | 8 |
| `/developers` | `200` `22ms` | Static | `Developers \| ...`; desc `138`; canonical `""` | 1 | `developers/page.jsx` | Design/links work; RAF marquee lacks keyboard pause & `prefers-reduced-motion`, duplicates all links without `aria-hidden="true"`, loads `1.7–3.3 MB` JPEGs via `<Image>`. | P1 | 8 | 6 | 8 | 7 | 4 | 6 | 7 |
| `/nonexistent-test` | `404` `34ms` | Static | Root fallback; `<h1>'404 ERROR'</h1>` | 1 | `src/app/not-found.js` | Interactive Dino Easter egg; injects `/dino-files/index.js` directly via `document.createElement`, clickable `<div>` trigger (`line 80`), `w-screen` mobile risk (`line 109`). | P2 | 7 | 7 | 7 | 7 | 5 | 6 | 7 |
| `/robots.txt` | `200` `7ms` | Static | Plain text (`101 B`) | — | `src/app/robots.js` | Correctly allows `/` and disallows `/admin/`, `/api/`; relies on `NEXT_PUBLIC_APP_URL` missing from `.env.example`. | P3 | — | — | — | 8 | — | 7 | — |
| `/sitemap.xml` | `200` `15ms` | Static | Valid XML (`2189 B`) | — | `src/app/sitemap.js` | Lists 13 static URLs; omits dynamic `/activity/events/[id]` & blogs, hardcodes `new Date()`, advertises misspelled `more-acheivers`. | P2 | — | — | — | 7 | — | 6 | — |

### 2. Admin Routes (22 Routes — All Probed `307 -> /api/login/google` Unauthenticated)
*(D/U/C/F/A/M evaluated from `AdminShell.jsx`, `Header.jsx`, `Sidebar.jsx`, `DataTable.jsx`, and each route's form/list components; `C` covers admin copy/labels.)*

| Route URL | Purpose | Components Used | Working & Missing Functionality / Code-Verified Issues | Pri | D | U | C | F | A | M |
|---|---|---|---|---|---|---|---|---|---|---|
| `/admin` | Entry redirect | `admin/page.jsx` | Redirects immediately to `/admin/faculty/edit`; lacks dedicated analytics/health overview dashboard. | P3 | — | 7 | — | 8 | — | — |
| `/admin/faculty/edit` | Manage teaching/tech staff + bulk Excel import | `FacultyForm`, `FacultyList`, `FacultyImport` | Bulk import validates dates/SSRF; **BUG-04**: empty DB lists fallback `"faculty-1"` IDs causing edit/delete `CastError`; raw `<img>` avatars. | P0 | 8 | 7 | 8 | 6 | 7 | 8 |
| `/admin/faculty/update/[id]` | Edit single employee | `FacultyEditForm`, `FormField`, `UploadCard` | Form validation works for DB records; **BUG-04** breaks if navigated from fallback ID; ESLint `watch()` warnings. | P0 | 8 | 7 | 8 | 6 | 7 | 8 |
| `/admin/student/edit` | Manage students by course/batch | `StudentForm`, `StudentList` | Correctly uses `Course` `<Select>` dropdown; **BUG-13**: `getStudents` omits null `conn` guard. | P2 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/course/edit` | Manage degree courses | `CourseForm`, `CourseList` | Full CRUD + UploadThing PDF/image; `course.action.js` lacks Zod & `ObjectId.isValid`. | P1 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/subject/edit` | Manage subjects | `SubjectForm`, `SubjectList` | **BUG-07:** `SubjectForm` requires typing raw 24-char `courseId` hex instead of `<Select>`; no Zod on `subject.action.js`. | P0 | 8 | 4 | 7 | 6 | 7 | 8 |
| `/admin/syllabus/edit` | Manage course syllabi | `SyllabusForm`, `SyllabusList` | **BUG-01 (Critical):** Triple mismatch across form (`course` string), action (`syllabusId`), and schema (`ObjectId`, `sem`, `syllabus`); cannot create/edit. | P0 | 8 | 3 | 6 | 2 | 7 | 8 |
| `/admin/event/edit` | Manage events & workshops | `EventForm`, `EventList` | **BUG-06:** `z.date()` fails on ISO string `initialData.date` during edit; empty `regLinks` violate Mongoose `required`; lacks `academicYear` field. | P0 | 8 | 6 | 7 | 5 | 7 | 8 |
| `/admin/blog/edit` | Manage department blogs | `BlogForm`, `BlogList` | **BUG-08:** `blogSchema` allows empty author strings that fail `Blog.js` `required: true`; blog UI currently hidden publicly. | P1 | 8 | 7 | 7 | 6 | 7 | 8 |
| `/admin/magazine/edit` | Manage Quanta/newsletters | `MagazineForm`, `MagazineList` | Zod validated + PDF upload; `updateMagazine`/`deleteMagazine` omit `ObjectId.isValid`. | P2 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/toppers/edit` | Manage topper records | `TopperForm`, `TopperList` | **BUG-04:** `getTopperList()` injects static rows with `_id: null`; Edit/Delete fails on unseeded DB; action lacks Zod. | P0 | 8 | 6 | 8 | 5 | 7 | 8 |
| `/admin/associationmembers/edit` | Manage CSE Association team | `AssociationMemberForm`, `AssociationMemberList` | **BUG-04:** `getAssociationMembers()` injects static `"assoc-*"` IDs when DB empty; Edit/Delete fails; lacks Zod validation. | P0 | 8 | 6 | 8 | 5 | 7 | 8 |
| `/admin/advisorbound/edit` | Manage Advisory Board | `AdvisorBoundForm`, `AdvisoryBoardList` | Spelling quirk in route (`advisorbound`); `advisoryboard.action.js` lacks Zod & `ObjectId.isValid`. | P1 | 8 | 8 | 7 | 7 | 7 | 8 |
| `/admin/facility/edit` | Manage labs & facilities | `FacilityForm`, `FacilityList` | Working CRUD + PDF; `facility.action.js` lacks Zod & `ObjectId.isValid`. | P1 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/gallery/edit` | Manage photo gallery | `GalleryForm`, `GalleryList` | Working CRUD + cropper (**BUG-09** wide ratio distortion in `ImageCropModal`); lacks Zod validation. | P1 | 8 | 7 | 8 | 7 | 7 | 8 |
| `/admin/recruiter/edit` | Manage recruiters | `RecruiterForm`, `RecruiterList` | Working CRUD; `recruiter.action.js` lacks Zod & `ObjectId.isValid`. | P1 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/certificate/edit` | Manage certificates | `CertificateForm`, `certificateList` | **BUG-13:** `getCertificates` omits `if (!conn) return []`; action lacks Zod; inconsistent filename casing (`certificateList.jsx`). | P2 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/poster/edit` | Manage notice/event posters | `PosterForm`, `PosterList` | **BUG-13:** `getPosters` omits `if (!conn) return []`; action lacks Zod; posters UI unused on public home/events. | P2 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/studentgroup/edit` | Manage student clubs | `StudentGroupForm`, `StudentGroupList` | Working CRUD; `studentgroup.action.js` lacks Zod & `ObjectId.isValid`. | P1 | 8 | 8 | 8 | 7 | 7 | 8 |
| `/admin/accredition/edit` | Legacy accreditation mock | `AccreditionForm`, `AccreditionList` | **BUG-12:** Unlinked from Sidebar; `AccreditionForm` renders hardcoded `// Static placeholder`; misspelled `accredition`. | P1 | 7 | 2 | 4 | 1 | 7 | 8 |
| `/admin/saved` | Legacy saved requests mock | `SavedList`, `SubmitAllButton` | **BUG-12:** Unlinked from Sidebar; static dummy NBA strings (`id: 'dkjdajjkdkajdk'`); `SubmitAllButton` has no-op `onClick={() => {}}`. | P1 | 7 | 2 | 3 | 1 | 7 | 8 |
| `/admin/request-status` | Legacy request status mock | `RequestStatusList` | **BUG-12:** Unlinked from Sidebar; static hardcoded mock array with `'Data not Clear'`. | P1 | 7 | 2 | 3 | 1 | 7 | 8 |

### 3. API Route Handlers (4 Files)
| Route | Methods | Gate | Notes |
|---|---|---|---|
| `/api/login/google` | `GET` | Public | Generates PKCE state/verifier cookies & redirects to Google OAuth (`route.js:9-53`) |
| `/api/login/google/callback` | `GET` | OAuth state + allowlist | Validates PKCE + `email_verified` + `AUTHORIZED_EMAILS`, creates DB `Session` (`route.js:39-128`) |
| `/api/logout` | `POST`, `GET` | Session cookie | `POST` invalidates session & deletes cookie; `GET` redirects to `/` |
| `/api/uploadthing` | `GET`, `POST` | `getAuth()` middleware | Exposes `imageUploader` (4MB) & `pdfUploader` (16MB) (`core.js:7-57`) |

---

## D. Navigation and Information Architecture

### Findings (`src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/admin/Sidebar.jsx`)
1. **Desktop Dropdown Keyboard Failure (`Navbar.jsx:322-386`):** Sub-menus rely solely on CSS hover (`hidden group-hover/main:block`). Keyboard (`Tab`) users cannot reveal dropdowns, and parent links omit `aria-haspopup`/`aria-expanded` or `group-focus-within/main:block`.
2. **Primary Nav Typo (`Navbar.jsx:77`):** Label reads `"PO, PsO and PEO"` instead of `"PO, PSO and PEO"`.
3. **Discoverability & Dead Ends:**
   - `/developers` is discoverable only via Footer & mobile drawer `"CSE STUDENTS"`.
   - `/activity/blog` was commented out of `Navbar.jsx:135-139` & `activity/page.jsx:136` yet stays publicly accessible at `/activity/blog` and editable in `/admin/blog/edit`.
   - `/achievement/acheivers` and `/achievement/acheiversHorizontalScroll` expose UI component fragments as live routes without Hero or back links.
   - `5` of `22` admin pages are unlinked in `Sidebar.jsx`, while `PlacementStat` and `SuccessStory` are missing completely from Admin navigation.
4. **Mobile Drawer Issues (`Navbar.jsx:238-307, 389-463`):** `MobileNavbarItem` uses `<button>` without `type="button"` or `aria-expanded`; `[-webkit-text-stroke-width:0.2]` misses units (`0.2px`); `w-screen` (`lines 183, 246`) risks Windows horizontal scrollbar overflow.
5. **Stakeholder / Persona Gaps:**
   - **Prospective students & Parents:** Missing KEAM admission process/cutoff overview, tuition/scholarship links, hostel/campus life summary, and verified placement packages.
   - **Current students:** Missing semester timetables, academic calendar, KTU syllabus downloads on `/academics`, and exam/notice archive (README claims schedules/timetables exist).
   - **Faculty & Researchers:** Missing research thrust areas, lab equipment specs, faculty publications/Google Scholar/IRINS links, and funded projects.
   - **Alumni:** Missing alumni association/network section, distinguished alumni stories (blocked by `BUG-03`), and alumni mentorship/talk links.
   - **Recruiters & Academic Institutions (NBA/NAAC/KTU):** Missing Placement Brochure PDF, T&P coordinator contact, batch-wise statistics breakdown, and NBA accreditation validity dates/certificate viewer.
   - **General visitors:** Broken internal contradiction between *"Official"* metadata and *"Not officially affiliated"* footer disclaimer.

### Proposed Sitemap & Navigation Hierarchy
```text
/ (Home: Hero + Vision/Mission + Quick Highlights + HOD Message + Official Contact Banner)
├── /aboutus (Department Overview, Programmes Summary, History [1999–], Advisory Board, Contact)
├── /academics (PO/PEO/PSO Accordion, Programmes, Filterable Courses [Sem/Scheme] + Syllabus PDFs, Labs & Calendar)
├── /people (Tabs: Teaching Staff [with Research Links] | Technical Staff | CSE Association)
├── /placements (Placement Summary, Interactive Batch/Package Graph, Year-wise Stats Table, Top Recruiters, Brochure PDF)
├── /activity (Activities Hub)
│   ├── /activity/events (/events/[slug-or-id])
│   ├── /activity/magazine (Magazines & Newsletters)
│   └── /activity/student-groups (rename from student_gp; keep redirect from student_gp)
├── /achievement (Achievements Overview + Working Success Stories + Toppers Showcase)
│   └── /achievement/achievers (canonical spelling; 301 redirect from /more-acheivers, remove fragment routes)
├── /gallery (Filterable Event & Campus Photo Lightbox)
└── /developers (Student Maintainers & Contributors — discoverable via Footer)
```

---

## E. Design-System Audit

### Observed Inconsistencies
1. **Split Visual Languages:**
   - Newly reworked pages (`/academics`, `/people`, `/activity`, `/activity/events`, `/activity/magazine`, `/achievement`, `/gallery`, `/developers`) share sharp `0px` radii, `1px`/`2px` solid `#000` borders, `#F6F6F5` surfaces, uppercase `Bebas Neue` section headings (`. SECTION` with black square), and `#DD846E` coral hovers.
   - Untouched legacy modules (`PlacementIntro`, `PlacementRecruiters`, `activity/blog/[id]`, `src/components/ui/EmptyState.jsx`, `not-found.js`) retain legacy `#e9e8e9`, `#696969`, `#9E9E9E`, `rounded`, and `py-32` padding.
2. **Duplicate / Conflicting UI Primitives:**
   - Two incompatible `EmptyState` components exist: `src/components/ui/EmptyState.jsx` (legacy coral rounded button, `text-gray-400`, JSX `icon`) vs. `src/components/admin/ui/EmptyState.jsx` (shadcn Lucide icon prop + `subtitle`).
   - Similarly, `SkeletonCard.jsx` uses rounded `bg-gray-200` shapes even inside sharp `0px`-radius pages.
3. **Typography & Contrast Defects:**
   - `Bebas Neue` (`weight: 400` only) has `font-bold` / `font-semibold` classes applied (`AboutAdvisoryBoard.jsx:68`, `History.jsx:49`, `PlacementIntro.jsx:12`, `EmptyState.jsx:21`), causing faux-bold browser synthesis.
   - Muted grays (`text-gray-400` `#9CA3AF` on white = `2.54:1`, `#9E9E9E` on `#E9E9E8` = `<2.2:1`, `#DD846E` small text on white = `2.73:1`) fail WCAG 2.2 AA `4.5:1` minimum contrast.
4. **Raster Text Headings & Animation Overlap:**
   - `DeptLogo.jsx:177-202` renders `"Vision"` and `"Mission"` as raster PNGs instead of semantic `<h2>` text.
   - Four animation engines (`Lenis`, `GSAP`, `Framer Motion`, `AOS`) plus RAF marquees run without `prefers-reduced-motion` guards.

### Proposed Unified Design-Token System
```css
:root {
  --bg-page: #ffffff;
  --bg-surface: #f6f6f5;
  --bg-inverse: #0a0a0a;
  --ink-primary: #111111;
  --ink-secondary: #404040;    /* >= 7:1 on white & #f6f6f5 */
  --ink-muted: #595959;        /* >= 4.5:1 AA on #f6f6f5 */
  --ink-inverse: #ffffff;
  --accent-coral: #dd846e;     /* fills / dark-bg highlight */
  --accent-coral-text: #a9442e;/* >= 4.5:1 AA small text on white */
  --border-strong: #000000;
  --border-subtle: rgba(0, 0, 0, 0.15);
  --font-display: var(--font-bebasneue), sans-serif; /* weight 400 only */
  --font-body: var(--font-montserrat), sans-serif;
  --radius-public: 0px;
  --radius-admin: 0.5rem;
}
```

---

## F. Functional and Technical Bugs

| ID | Sev | Location | Description & Evidence | Reproduction Steps | Root Cause | Recommended Solution |
|---|---|---|---|---|---|---|---|
| **BUG-01** | **Critical** | `Syllabus.js:3-25`, `syllabus.action.js:20-87`, `SyllabusForm.jsx:16-58` | Syllabus create/update always fails. | Submit `/admin/syllabus/edit`. | Form collects `{course: string, yearOfScheme, pdfUrl}`; action writes `{course, sem, yearOfScheme, syllabusId, pdfUrl}`; model requires `{course: ObjectId, sem, syllabus, yearOfScheme, pdfUrl}` & has no `syllabusId`. | Align `SyllabusForm` (Course `<Select>`, `sem`, `syllabus`, `yearOfScheme`, `pdfUrl`), Zod schema, and `syllabus.action.js` to `Syllabus.js`. |
| **BUG-02** | **High** | `academics/page.jsx:78-83`, `Subject.js:13-20` | Subject cards show fallback `"Semester"` & hide codes when DB records exist. | Seed a `Subject` (`semester: 'S5'`, `subCode: 'CST301'`); open `/academics`. | Page reads `sub.sem` & `sub.courseCode`; model & `SubjectForm` save `semester` & `subCode`. | Read `sub.semester` & `sub.subCode` in `academics/page.jsx`. |
| **BUG-03** | **High** | `ExpandableCards.jsx:43-57`, `SuccessStory.js:3-21` | DB Success Stories render blank title/description/batch on `/achievement`. | Seed `SuccessStory` (`personType`, `name`, `person`, `year`); open `/achievement`. | `ExpandableCards` reads `story.title`, `story.description`, `story.batch`. | Render `story.person`, `story.personType`, `story.year` (or extend `SuccessStory` schema + admin form). |
| **BUG-04** | **High** | `faculty.action.js`, `associationmembers.action.js`, `topper.action.js` | Admin Edit/Delete on static fallback items throws Mongoose `CastError`. | With empty DB, open `/admin/toppers/edit`, `/admin/faculty/edit`, or `/admin/associationmembers/edit` and edit/delete a row. | Read actions return static arrays with `"faculty-1"`, `"assoc-1"`, or `_id: null` and admin lists reuse the same getters. | Pass `includeFallback = false` from admin pages + validate `ObjectId.isValid(id)` in every action. |
| **BUG-05** | **High** | `DeleteDialog.jsx:30-43,58-82` | Delete errors are caught and set in state but never displayed to the admin. | Trigger any failing delete action. | `error` state (`line 40`) is never rendered inside `AlertDialogContent`. | Render `{error && <p className="text-sm text-destructive">{error}</p>}`. |
| **BUG-06** | **High** | `EventForm.jsx:18-56,122-128`, `Event.js:31-36` | Editing events fails date validation or saves invalid empty `regLinks`. | Edit an event without re-entering date, or leave blank `regLinks`. | Form validates `z.date()` while `defaultValues.date` passes string `"YYYY-MM-DD"`; `regLinks` allows `""` while `Event.js` requires strings; missing `academicYear` field. | Use `z.coerce.date()` / ISO string validation, strip empty `regLinks`, add `academicYear` control. |
| **BUG-07** | **Medium** | `SubjectForm.jsx:93-101` | Admin must manually paste raw 24-hex Mongo `courseId`. | Open `/admin/subject/edit`. | Plain text `<FormField>` instead of `<Select>` backed by `getCourses()`. | Pass `courses` from `subject/edit/page.jsx` and render `<Select>`. |
| **BUG-08** | **Medium** | `validations/index.js:13-22`, `Blog.js:17-28` | Server Zod accepts empty `authorPosition`/`authorImage`/`authorLinkedin` that fail Mongoose `required`. | Call `createBlog` with `authorPosition: ''`. | `blogSchema` sets `.optional().default('')` while `Blog.js` marks them `required: true`. | Align `Blog.js` (`required: false`) or `blogSchema` (`.min(1)`). |
| **BUG-09** | **Medium** | `ImageCropModal.jsx:145-153,208-214,245` | `4:3`/`16:9` crop presets oversize preview and `min={0.5}` allows white letterboxing. | Pick `16:9 Wide` in `UploadCard` cropper. | `displayW/H` uses unclamped `frameWidth` (`569px`) instead of clamped `boxWidth` (`420px`). | Base scale on clamped `boxWidth`/`boxHeight`; clamp zoom `min={1}` if full-bleed is desired. |
| **BUG-10** | **Medium** | `acheivers/page.jsx`, `acheiversHorizontalScroll/page.jsx` | Partial UI fragments exposed as public routes (`200 OK`, `h1: 0`). | Visit `/achievement/acheivers` or `/achievement/acheiversHorizontalScroll`. | React fragments saved as `page.jsx` under `achievement/`. | Move components to `src/components/achievement/` and redirect legacy URLs to `/achievement`. |
| **BUG-11** | **Medium** | `blog.action.js:21-31` | `/activity/blog/1` waits `1.4s+` when DB is unreachable before returning `null`. | Visit `/activity/blog/1` offline/unwhitelisted. | `await dbConnect()` runs before `ObjectId.isValid(id)`. | Check `ObjectId.isValid(id)` before calling `dbConnect()`. |
| **BUG-12** | **Medium** | `accredition/edit/`, `saved/`, `request-status/` | Dead mock admin pages left in codebase. | Visit `/admin/saved`, `/admin/request-status`, `/admin/accredition/edit`. | Unfinished legacy components with hardcoded dummy arrays & no-op handlers (`SubmitAllButton`). | Wire to DB models if needed or delete dead routes/components. |
| **BUG-13** | **Low** | `certificate.action.js:24-33`, `poster.action.js:7-16`, `student.action.js:24-33`, `magazine.action.js:95-100` | Read functions throw when `dbConnect()` returns `null` (`MONGODB_URI` absent or Atlas down). | Call getters when DB returns `null`. | Missing `if (!conn) return [];` guard present in sibling actions. | Add consistent null-connection guard across all getters. |
| **BUG-14** | **Low** | `placement.action.js:8-53` | Placements cannot be edited (`updatePlacementStat` missing) and payloads bypass Zod validation. | Attempt to edit placement stats. | Incomplete CRUD implementation + no admin UI (`P1-03`). | Add Zod schema, `updatePlacementStat`, and `/admin/placements/edit`. |

---

## G. Backend, Server Actions and Database Audit

### API Endpoints (`src/app/api/`)
| Endpoint | Methods | Handler | Auth / Authz | Validation & Error Handling | DB & External Deps |
|---|---|---|---|---|---|
| `/api/login/google` | `GET` | `login/google/route.js` | Public | Generates Arctic state + PKCE verifier, sets `httpOnly` `lax` cookies (`10m`); redirects to Google OAuth (`auth.js` uses fallback dummy strings if env vars missing). | None / Google OAuth2 |
| `/api/login/google/callback` | `GET` | `login/google/callback/route.js` | PKCE state + email allowlist | Validates `code`/`state` & `email_verified === true`; **issues:** `AUTHORIZED_EMAILS` parsed at module import (`line 12`); OAuth state/verifier cookies not deleted after callback; returns `400`/`403`/`500` JSON errors. | `User`, `Session` (MongoDB) / Google OAuth2 |
| `/api/logout` | `POST`, `GET` | `logout/route.js` | Session cookie | `POST` invalidates session & clears cookie; `GET` redirects `/` (graceful cookie cleanup even on invalid token). | `Session` (MongoDB) |
| `/api/uploadthing` | `GET`, `POST` | `uploadthing/route.js` + `core.js` | `getAuth()` middleware | Checks authenticated user ID before issuing signed upload URLs (`imageUploader` max `4MB`, `pdfUploader` max `16MB`). | UploadThing cloud |

### Server Actions Inventory (All 19 Files in `src/actions/`)
| Action File | Auth on Writes | Zod Validation | `ObjectId.isValid` Check | Safe `conn === null` on Reads | Admin UI Wired | Key Observations |
|---|---|---|---|---|---|---|
| `advisoryboard.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/advisorbound/edit` | Raw fields passed to `new AdvisoryBoard` & `findByIdAndUpdate` |
| `associationmembers.action.js` | Yes | **No** | **No** | Fallback array | `/admin/associationmembers/edit` | **BUG-04**: Fallback returns `"assoc-*"` string IDs to admin list |
| `blog.action.js` | Yes | Yes (`blogSchema`) | Partial (`getBlogById` only) | Yes (`[]` / `null`) | `/admin/blog/edit` | **BUG-08, BUG-11**: `dbConnect()` precedes `ObjectId.isValid`; `update`/`delete` lack ObjectId guard |
| `certificate.action.js` | Yes | **No** | **No** | **No** | `/admin/certificate/edit` | **BUG-13**: `getCertificates` throws when `conn === null` |
| `course.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/course/edit` | Raw params to `Course`; no `ObjectId` guard |
| `event.action.js` | Yes | Yes (`eventSchema`) | **No** | Yes (`[]` / `null`) | `/admin/event/edit` | Missing `ObjectId.isValid` on `getEventById`, `updateEvent`, `deleteEvent` |
| `facility.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/facility/edit` | Missing Zod & `ObjectId.isValid` |
| `faculty.action.js` | Yes (incl. `getFacultyById` & `importFaculties`) | Yes (`facultySchema`) | **No** | Fallback array | `/admin/faculty/edit` & `update/[id]` | **SEC-03:** `downloadDriveImage` uses `redirect: 'follow'` (SSRF bypass); **BUG-04** fallback IDs |
| `gallery.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/gallery/edit` | Missing Zod & `ObjectId.isValid` |
| `magazine.action.js` | Yes | Yes (`magazineSchema`) | **No** | Partial | `/admin/magazine/edit` | `getMagazinesByCategory` omits `if (!conn) return []`; update/delete omit `ObjectId.isValid` |
| `placement.action.js` | Yes | **No** | Yes (`deletePlacementStat`) | Yes (`[]`) | **None (Missing)** | **BUG-14:** Missing `updatePlacementStat`, Zod schema, and admin UI |
| `poster.action.js` | Yes | **No** | **No** | **No** | `/admin/poster/edit` | **BUG-13**: `getPosters` omits `if (!conn)` check |
| `recruiter.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/recruiter/edit` | Missing Zod & `ObjectId.isValid` |
| `student.action.js` | Yes | **No** | **No** | **No** | `/admin/student/edit` | **BUG-13**: `getStudents` omits `if (!conn)` check; `course` ObjectId unvalidated |
| `studentgroup.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/studentgroup/edit` | Missing Zod & `ObjectId.isValid` |
| `subject.action.js` | Yes | **No** | **No** | Yes (`[]`) | `/admin/subject/edit` | **BUG-07**: Manual `courseId` entry unvalidated; UI mismatches `sem`/`courseCode` (**BUG-02**) |
| `successstory.action.js` | Yes | **No** | **No** | Yes (`[]`) | **None (Missing)** | **BUG-03**: Schema/UI mismatch; no admin CRUD route |
| `syllabus.action.js` | Yes | **No** | Yes (`update`/`delete`) | Yes (`[]`) | `/admin/syllabus/edit` | **BUG-01**: Writes `syllabusId` not in model; misses `syllabus` field |
| `topper.action.js` | Yes | **No** | **No** | Fallback array | `/admin/toppers/edit` | **BUG-04**: Fallback rows have `_id: null` |

### Mongoose Data Models Inventory (All 21 Models in `src/lib/models/`)
- **Indexed Models (`4`):** `User` (`email` unique + index), `Session` (`_id` String PK + `user` ref `User`), `Faculty` (`email` unique, trim, lowercase), `Magazine` (`category: 1, date: -1` compound index).
- **Relational Refs (`2`):** `Student.course -> Course` (`ObjectId`), `Syllabus.course -> Course` (`ObjectId`).
- **Stand-alone Content Models (`14`):** `AdvisoryBoard`, `AssociationMember`, `Blog`, `Certificate`, `Course`, `Event`, `Facility`, `Gallery`, `PlacementStat`, `Poster`, `Recruiter`, `StudentGroup`, `Subject`, `SuccessStory`, `Topper` (missing indexes on `Event.date`, `PlacementStat.batch`, `Topper.category`, `Subject.courseId`).
- **Orphaned Model (`1`):** `General` (`hodMessage`, `hodImage`, `hodName`, `hodDesignation`) — zero actions, zero UI.

---

## H. Content and Academic Completeness Audit

1. **Missing Content Expected for a University Department:**
   - Admissions & KEAM cutoff/eligibility details, fee/scholarship links, and KTU syllabus PDFs (`2019`/`2024` schemes) on `/academics`.
   - Faculty research profiles (specialization, Google Scholar/ORCID/IRINS links, publications, grants, office extensions) on `/people`.
   - Verified batch-wise placement statistics (`PlacementStat` DB empty -> `PlacementGraph` disappears), highest/median CTC, higher-studies data, and placement brochure on `/placements`.
   - Mandatory academic links: semester timetables, academic calendar, NBA accreditation certificate/validity dates, anti-ragging/grievance links.
2. **Content Needing Better Presentation:**
   - `AcademicsIntro.jsx` renders long unbroken walls of PO1–PO12/PEO/PSO text (better as accordions or structured cards).
   - `/academics` courses list lacks semester (`S1–S8`), programme (`B.Tech`/`M.Tech`), and scheme filters.
   - `eventsData.js` and `association.js` reuse the same `/events/cse-association-execom-2026-27.jpg` photo for all 8 fallback events and all 18 association members; 4/8 clubs in `student_gp` reuse `/events/activity2.png`.
3. **Contradictions & Factual Cleanups Required (`Department Approval Needed`):**
   - **Official vs. Unofficial Identity:** `src/app/layout.js:27` & `src/app/(withnav)/page.js:13` declare *"Official website..."* whereas `Footer.jsx:289-290` & `README.md:6` declare *"NOT OFFICIALLY AFFILIATED TO CSE DEPARTMENT OF GEC PALAKKAD"*.
   - **Founding Year Conflict:** `src/constants/DeptConstants.js:3` states *"under the University of Calicut from 2012 onwards"* whereas `src/components/History.jsx:8` states *"1999: Department Established"* (and *"2011: Postgraduate Programme"*).
   - **Magazine Metadata Errors (`magazine.js`):** `"QUANTA'23"` (`line 4`) links to `quanta'22.png`, `Quanta22.pdf`, and `December 21, 2022`; newsletter reads `"Sepetember, 2021"` (`line 165`).
   - **Placeholder Data:** `contents.js:10-188` repeats dummy toppers (`Hashiq`, `Jerald`, `Bimal`, `cgpa: 9.3`, `"description"`); `blog/content.js:85-86` has placeholder `"details"` copy; `eventsData.js` still lists 2026 events under Upcoming.
   - **Unverified Details (`Verify with Dept`):** Approved B.Tech intake (`66 + 6` in `CourseOfferedSection.jsx:15` vs `66` in `contents.js:196`); `Dr. Princy Ann Thomas` designation (`Assistant Professor` in `faculty.js:29` vs `Associate Professor` in `eventsData.js:31`); `2026-08`/`2026-09` future/unverified joining dates and `@gmail.com` emails in `faculty.js`; `csehod@gecskp.ac.in` vs `hod@gecskp.ac.in` in `Contact.jsx`.

---

## I. SEO and Search Discoverability Audit

- **Canonical URLs:** `canonical: ""` across all 21 probed public/system routes — `alternates.canonical` is completely unconfigured.
- **Heading Hierarchy (`<h1>`):**
  - `/` emits **3 `<h1>` tags** (`HeroSection` + mobile `DeptInfo` + desktop `DeptInfo`).
  - `/activity/events/[product]`, `/achievement/acheivers`, `/achievement/acheiversHorizontalScroll` emit **0 `<h1>` tags** in SSR HTML.
- **Route Metadata:**
  - `/activity` has no route `layout.jsx` / metadata (defaults to `"CSE Department | GEC Palakkad"`).
  - `/activity/events/[product]` and `/activity/blog/[id]` omit `generateMetadata`, giving every dynamic detail URL identical generic `<title>` & `<meta description>`.
- **URL Hygiene & Misspellings:** `/achievement/acheivers`, `/achievement/acheiversHorizontalScroll`, `/achievement/more-acheivers`, `/activity/student_gp`, and `/admin/advisorbound` / `accredition` contain typos or underscores; `next.config.mjs:99-107` redirects correct `/achievement/achievers` *to* misspelled `/achievement/more-acheivers` instead of canonicalizing clean spelling.
- **Sitemap (`src/app/sitemap.js`):** Static 13-route array; omits dynamic events/blogs, emits `lastModified: new Date()` dynamically, and lists `/achievement/more-acheivers`.
- **Structured Data:** No `JSON-LD` (`EducationalOrganization`, `WebSite`, `BreadcrumbList`, `Event`, `Person`) exists anywhere.

---

## J. Performance and Core Web Vitals Audit

- **Build & Server Measurements:** `next build --webpack` compiled in `9.0s` (`25/25` static workers in `4.7s`). Live `next start` served 20 of 21 public/system routes in `7ms–89ms` (`30–100 KB` HTML), with `/activity/blog/1` spiking to **`1418ms`** due to **BUG-11** (`dbConnect()` before `ObjectId` guard).
- **Heavy Media & Unoptimized Image Bottlenecks:**
  - `51` raw `<img>` elements vs. `12` `<Image>` components in `src/`, bypassing WebP/AVIF resizing and responsive `srcset`.
  - Uncompressed multi-megabyte `public/` files directly served to visitors:
    - `public/pdf/Quanta22.pdf`: **`21.07 MB`** (referenced on `/activity/magazine`)
    - `public/media/frontVid.mp4`: **`5.11 MB`** with `preload="auto"` on `/` (`HeroSection.jsx:94`)
    - `public/cse-association-report-2025-26.pdf`: **`3.61 MB`**
    - `public/people/`: `bimal.jpeg` (`3.31 MB`), `nishan.jpeg` (`3.02 MB`), `hashiq.jpg` (`2.18 MB`), `ali.jpeg` (`1.69 MB`)
    - `public/ImageScroll/` & `public/gallery/`: `image1.png` (`2.04 MB`), `1.jpg` (`1.79 MB`), `image2.png` (`1.21 MB`), `5.jpg` (`1.15 MB`), `6.jpg` (`1.14 MB`)
    - Unreferenced `public/media/bg.mp4`: **`32.55 MB`** + `public/media/bg.png`: **`2.17 MB`**
- **Client-Side Data Waterfalls:** `/`, `/people`, `/placements`, `/activity`, `/activity/events`, `/activity/magazine`, `/activity/student_gp`, `/activity/blog`, and `/activity/events/[product]` render as `'use client'` shells fetching Server Actions via `useEffect` on mount instead of Server Component props + ISR.

---

## K. Accessibility and Responsiveness Audit (WCAG 2.2 AA)

### Accessibility Findings (Source-Verified)
- **Keyboard Operability (`WCAG 2.1.1`):**
  - `Navbar.jsx:358-362`: Desktop dropdowns open only on `:hover` (`group-hover/main:block`); completely inaccessible via keyboard (`Tab`).
  - Native semantics missing on clickable `<div>` elements (no `role="button"`, `tabIndex={0}`, or `onKeyDown`): `HeroSection.jsx:125` (notification icon), `activity/events/page.jsx:17`, `activity/magazine/page.jsx:18`, `activity/student_gp/page.jsx:74`, `activity/blog/page.jsx:92`, `not-found.js:80`.
  - `MobileNavbarItem` (`Navbar.jsx:393-410`) omits `type="button"` and `aria-expanded`.
- **Modal Dialogs (`WCAG 4.1.2`):**
  - `student_gp/page.jsx:107-143` omits `role="dialog"`, `aria-modal="true"`, `Escape` handler, and focus management.
  - `Cardpeople.jsx` (`PersonModal`), `Gallery.jsx`, and `magazine/modal.jsx` implement `role="dialog"` + `Escape`, but omit focus trapping and trigger focus restoration on close.
- **Reduced Motion & Duplicate DOM (`WCAG 2.3.3`, `1.3.1`):**
  - Zero `prefers-reduced-motion` handling in `HeroSection.jsx`, `Developers` (`requestAnimationFrame` marquee), `PlacementRecruiters` marquee, `DeptLogo` GSAP animations, or `LenisScroll`.
  - `developers/page.jsx:191-193` duplicates all developer links in the DOM without `aria-hidden="true"` on the cloned strip.
- **Contrast & Semantic Headings (`WCAG 1.4.3`, `1.3.1`):**
  - `DeptLogo.jsx:177,196` uses image assets (`Vision.png`, `Mission.png`) instead of semantic `<h2>` tags.
  - `text-gray-400` (`EmptyState.jsx:25`), `#9E9E9E` metadata text, and coral `#DD846E` text on white fail `4.5:1` contrast.

### Responsive Breakpoint Matrix (Source-Verified; Visual Confirmation Blocked by `DevToolsActivePort` `ENOENT`)
`tailwind.config.js:13-21` defines standard breakpoints (`640px`, `768px`, `1024px`, `1280px`, `1536px`) plus custom **`nav-md: 950px`** and **`nav-lg: 1150px`**.

| Viewport Width | Layout Behavior & Observed Risks in Source | Visual Status |
|---|---|---|
| `320px–375px` (Small mobile) | `Navbar.jsx:183,246` & `not-found.js:109` use `w-screen` (`100vw`), risking `15–17px` horizontal overflow on Windows scrollbars; `SkeletonCard` `person` uses fixed `w-[240px]`; admin `DataTable` scrolls inside `overflow-x-auto`. | Requires live Chrome check |
| `390px–430px` (Standard mobile) | Stacked flex layouts across `(withnav)` pages; `developers` marquee cards switch to `260px`; `ImageCropModal` preview constrained, though `4:3`/`16:9` zoom math clips asymmetrically (`BUG-09`). | Requires live Chrome check |
| `768px` (`md`) | Admin tables switch headers/columns; public grid cards move to 2–3 columns; mobile navbar remains active below `nav-md` (`950px`). | Requires live Chrome check |
| `950px–1150px` (`nav-md` / `nav-lg`) | Desktop horizontal navbar becomes visible at `nav-md` (`950px`) and expands spacing at `nav-lg` (`1150px`); admin sidebar stays collapsed/drawer until `lg` (`1024px`, `AdminShell.jsx:44-46`). | Requires live Chrome check |
| `1366px–1440px` (Laptop/Desktop) | Admin main container caps at `max-w-[1500px]` (`AdminShell.jsx:52`); two-column `AdminPageLayout` (`form` + `list`) sits cleanly side by side. | Requires live Chrome check |
| `1920px+` (Ultrawide) | `PlacementIntro` legacy `py-32` creates tall vertical whitespace; horizontal marquees (`DeptLogo`, `PlacementRecruiters`, `Developers`) stretch full viewport width cleanly inside `overflow-hidden`. | Requires live Chrome check |

---

## L. Favicon, Branding and Asset Consistency Audit

- **Favicon & App Icons:**
  - Only `src/app/favicon.ico` (`25,931 B`) exists. No `icon.png`, `apple-icon.png`, Open Graph social preview card (`opengraph-image`), or `manifest.webmanifest` exists for mobile home-screen pins or rich link previews.
- **Logo & Branding Variants (`public/branding/`, `public/icons/`):**
  - `public/branding/` contains conflicting variants (`logo.png` `3.3 KB`, `logo(black).png` `3.0 KB`, `SIMPLE_logo.png` `74.0 KB`, `cse.png` `7.1 KB`), a **584.5 KB** bloated `nba.svg`, and unreferenced Next.js starter SVGs (`next.svg` `1.3 KB`, `vercel.svg` `0.6 KB`).
  - `public/icons/` mixes raster PNG and SVG versions of the same marks (`btech-logo.png` `36.8 KB` vs `.svg` `22.9 KB`; `mtech-logo.png` `48.0 KB` vs `.svg` `54.9 KB`) plus rasterized typography (`Vision.png`, `Mission.png`) and typoed asset names (`acadamic-logo1.svg`–`3.svg`).
- **Raster-Stuffed SVGs & Asset Bloat:**
  - `public/images/1h.svg` (`1.17 MB`), `public/images/s.svg` (`1.16 MB`), and `public/branding/nba.svg` (`584.5 KB`) contain large embedded paths/bitmaps instead of compact vector exports or WebP images.
- **Filename & Path Hygiene:**
  - Files in `public/` contain apostrophes (`quanta'22.png`, `quanta'24.png`), spaces (`Frame 77.jpg`, `Frame77 .jpg`), inconsistent casing (`StudentLIst.jsx` vs `TopperList.jsx`), and `48` completely unreferenced `public/` assets (`bg.mp4` `32.55 MB`, `notify.jpg` `0.94 MB`, `coderelay.jpeg` `0.60 MB`, `images/card.jpeg` `0.74 MB`), while `next.config.mjs:110-159` still carries ~45 legacy asset rewrite rules.

---

## M. Security, Auth and Environment Audit

| ID | Sev | Area | Finding & Evidence | Remediation |
|---|---|---|---|---|
| **SEC-01** | **Critical** | Dependencies | `mongoose@8.24.2` carries `1 Critical` (`GHSA-pcrw-h46h-c93h` `sanitizeFilter` bypass), `2 High`, and `2 Moderate` advisories (`pnpm audit --prod`). | Upgrade `mongoose` to `>=8.24.7` (with department approval). |
| **SEC-02** | **High** | Dependencies | `zod@3.25.76` (`GHSA-mrhx-c7xc-m3w5` High), `uploadthing` (`effect`/`@effect/platform` 3 High advisories), and `exceljs` transitive advisories. | Upgrade `zod` (check `@hookform/resolvers`), `uploadthing`, and resolve transitive advisories. |
| **SEC-03** | **High** | SSRF (`faculty.action.js:294-301`, `security.js:6-54`) | `downloadDriveImage` calls `isSafeUrl(candidate)` *before* `fetch(candidate, { redirect: 'follow' })`. HTTP 301/302 redirects to `127.0.0.1` or `169.254.169.254` bypass the pre-flight check, and `isSafeUrl` does not resolve DNS or block IPv4-mapped IPv6 (`::ffff:127.0.0.1`). | Use `redirect: 'manual'`, validate every redirect hop + resolved IP via `dns.lookup`, and reject `::ffff:` mapped private ranges. |
| **SEC-04** | **Medium** | Input Validation | **15 of 19** server actions lack Zod validation; **16 of 19** omit `ObjectId.isValid(id)`. | Enforce Zod schemas + `isValidObjectId` across all server actions. |
| **SEC-05** | **Medium** | OAuth & Env (`callback/route.js:12,43-60`, `auth.js:31-34`, `.env.example`) | `AUTHORIZED_EMAILS` is read once at module load; OAuth `google_oauth_state`/`google_code_verifier` cookies stay in browser post-callback; `auth.js` falls back to placeholder OAuth strings when env vars are unset; `.env.example` omits `NEXT_PUBLIC_APP_URL`. | Parse allowlist per request, delete temporary OAuth cookies in callback, fail fast on missing prod OAuth secrets, update `.env.example`. |
| **SEC-06** | **Medium** | CSP (`next.config.mjs:3`) | `script-src` allows `'unsafe-inline'` and `'unsafe-eval'`, reducing XSS containment. | Migrate toward strict CSP / nonces after isolating `dflip` & `dino-files` script requirements. |
| **SEC-07** | **Low** | DB Coupling (`db.js:8,63`) | Hardcoded Atlas replica-set shard hostnames and global `dns.setServers(['8.8.8.8','1.1.1.1'])`. | Remove hardcoded cluster hostnames and rely cleanly on environment-configured URI. |

---

## N. Testing, QA, Error Handling and Observability

### Current Test & Lint Baseline
- **`pnpm run lint` (`eslint src`):** Passed (`0` errors, **`39` warnings** — `react-hooks/set-state-in-effect` across admin `edit/page.jsx`/`ImageCropModal`/`HeroSection`, and `react-hooks/incompatible-library` on RHF `watch()`). Note: `eslint.config.mjs:7-8` suppresses `@next/next/no-img-element` and `@next/next/no-html-link-for-pages`.
- **`pnpm test` (`node --test tests/*.test.mjs`):** **`20/20` tests passed** across `auth.test.mjs`, `events.test.mjs`, `security.test.mjs`, `validations.test.mjs`.
  - **Coverage Gap:** `auth.test.mjs` tests a locally copied `isEmailAuthorized()` helper instead of importing the real callback allowlist helper; **0 integration tests** cover the 19 server actions, API routes, UploadThing middleware, or broken schemas (`Syllabus`, `Subject`, `SuccessStory`); **0 E2E/visual/a11y tests** exist.
- **CI Pipeline (`.github/workflows/ci.yml`):** Runs `lint`, `test`, and `build` on Node 22 + pnpm, but does not run `pnpm audit`, bundle checks, or browser smoke tests.

### Error Handling & Observability
- **Boundaries Present:** `src/app/error.js` and `src/app/global-error.js` provide clean styled retry + Home fallback screens. `src/app/not-found.js` handles `404` with the interactive Dino Easter egg.
- **Silent Failure Patterns:** Admin delete errors are hidden in `DeleteDialog.jsx` (**BUG-05**); `getCertificates`, `getPosters`, `getStudents`, and `getMagazinesByCategory` throw if `dbConnect()` returns `null` (**BUG-13**); structured server logging/monitoring (e.g., request correlation or error reporting) is absent beyond `console.error`.

### Practical QA Strategy Recommended
1. **Fix Unit Import Fidelity:** Export `parseAuthorizedEmails` / `isEmailAuthorized` from production auth code and test the real module.
2. **Server Action & Validation Contract Tests:** Add `node:test` integration checks validating form defaults -> Zod schema -> Mongoose schema alignment for `Syllabus`, `Subject`, `Event`, `Blog`, `SuccessStory`, `PlacementStat` (prevents `BUG-01`/`02`/`03`/`06`/`08` regressions).
3. **Playwright Smoke & A11y Checks in CI:** Test all public routes (`h1Count === 1`, non-`500` responses, desktop/mobile viewport `scrollWidth <= innerWidth`, keyboard Tab on Navbar dropdowns, unauthenticated `/admin` redirect).

---

## O. Proposed Improvements (Prioritized Summary)

1. **Fix Broken CMS & Public Schema Contracts First (`P0`):** Repair `Syllabus` schema/action/form (`BUG-01`), `/academics` subject fields (`BUG-02`), `SuccessStory` UI/schema (`BUG-03`), admin fallback-ID safety (`BUG-04`), `DeleteDialog` error UI (`BUG-05`), and `EventForm`/`Blog` schema mismatches (`BUG-06`, `BUG-08`).
2. **Upgrade `mongoose` & Harden Security (`P0`):** Bump `mongoose >= 8.24.7` (`SEC-01`), patch `downloadDriveImage` redirect SSRF (`SEC-03`), enforce Zod + `ObjectId.isValid` across all 19 actions (`SEC-04`), clean OAuth callback cookies (`SEC-05`), and add `NEXT_PUBLIC_APP_URL` to `.env.example`.
3. **Resolve Institutional Contradictions, Accessibility & Missing CMS (`P1`):** Align official vs. unofficial copy, verify `1999` vs `2012` history and faculty/intake records with department leadership, build admin CRUD for `PlacementStat` & `SuccessStory`, delete dead mock admin routes (`BUG-12`), and fix keyboard accessibility (`Navbar`, clickable `<div>`s, `student_gp` dialog, reduced motion).
4. **Eliminate Media Bloat, Fix SSR & SEO (`P2`):** Remove unused `32.55 MB` `bg.mp4` + `47` unreferenced `public/` files, compress `Quanta22.pdf` and developer/gallery JPEGs, convert `51` `<img>` tags to `<Image>`, move client-fetching pages to SSR/ISR, enforce 1 `<h1>`/page, add canonical URLs, `generateMetadata`, JSON-LD, and clean `/achievement/achievers` URLs.
5. **Expand Academic Features & Automated QA (`P3`):** Add semester/scheme filters & Syllabus PDF downloads on `/academics`, add faculty research/timetables/calendar, and add Playwright smoke/a11y + contract tests to `.github/workflows/ci.yml`.

---

## P. Final Implementation Roadmap & Stop-Condition Governance

### Decision Classification Before Any Implementation
| Category | Items |
|---|---|
| **Confirmed Bugs (Fix Immediately — `P0`)** | `BUG-01` (`Syllabus` broken), `BUG-02` (`Academics` wrong Subject keys), `BUG-03` (`SuccessStory` wrong UI keys), `BUG-04` (fallback IDs trigger `CastError`), `BUG-05` (silent `DeleteDialog` errors), `BUG-06` (`EventForm` date/links), `BUG-07` (raw `courseId`), `BUG-08` (`Blog` schema drift), `BUG-11` (`/activity/blog/1` 1.4s delay), `SEC-01` (`mongoose` Critical CVE), `SEC-03` (SSRF via redirects) |
| **Necessary Structural / A11y / Identity Fixes (`P1`)** | `Navbar` keyboard dropdowns (`group-focus-within` / ARIA) & `"PsO"` typo, clickable `<div>` replacement, `student_gp` dialog ARIA, `PlacementStat`/`SuccessStory` admin CRUD, removing 3 dead mock admin routes (`BUG-12`), resolving Official vs. Unofficial & `1999` vs. `2012` contradictions, fixing `QUANTA'23` -> `Quanta22.pdf` & `"Sepetember"` typo |
| **Optional / Polish Enhancements (`P2–P3`)** | Unified token refactor on legacy `PlacementIntro`/`blog/[id]`, removing unused starter/legacy files (`bg.mp4`, unused npm packages), JSON-LD rich snippets, `/academics` S1–S8 interactive filters, Playwright CI pipeline |
| **Items Requiring Department Approval / Verified Inputs** | 1) Official vs. Unofficial departmental status (`Footer.jsx`, `layout.js`, `README.md`); 2) B.Tech intake (`66` vs `66 + 6`), founding timeline (`1999` vs `2012`); 3) Verified HOD/dept email (`csehod@` vs `hod@`), phone numbers, faculty designations (`Dr. Princy Ann Thomas`), `2026` joining dates, verified placement packages, topper grades, and authentic student association/club photos |

### P0 — Critical Bugs, Security, and Broken Functionality
| Task ID | Description | Reason | Affected Files / Components | Deps & Regression Risk | Expected Outcome | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| **P0-01** | Fix `Syllabus` triple-mismatch across form, action, and model | Creating/editing syllabi always fails | `SyllabusForm.jsx`, `syllabus.action.js`, `Syllabus.js`, `syllabus/edit/page.jsx`, `validations/index.js` | **Dep:** Existing DB records; **Risk:** breaking existing syllabus docs if fields renamed instead of mapped | Admin can create/edit/delete syllabi linked to `Course` | M | Create & edit syllabus succeeds in MongoDB and renders in `SyllabusList`. |
| **P0-02** | Fix `/academics` Subject fields & `SubjectForm` `<Select>` | Subjects show fallback `"Semester"` & hide codes; admin needs raw ObjectId | `academics/page.jsx`, `SubjectForm.jsx`, `subject/edit/page.jsx` | **Dep:** None; **Risk:** low, keep fallback `sub.semester \|\| sub.sem` briefly if needed | Seeded DB subjects show `semester` & `subCode`; admin picks course by name | S | Seeded `Subject` displays `semester` & `subCode` on `/academics`; `SubjectForm` uses `<Select>`. |
| **P0-03** | Fix `SuccessStory` schema/UI mismatch | `ExpandableCards` renders blank cards on `/achievement` | `ExpandableCards.jsx`, `SuccessStory.js`, `successstory.action.js` | **Dep:** Verify existing `SuccessStory` collection shape; **Risk:** none if schema normalized | Success stories render complete person, role/title, and year | S | Seeded `SuccessStory` renders non-blank title, detail, and year. |
| **P0-04** | Fix admin fallback IDs & display `DeleteDialog` errors | Empty DB exposes non-ObjectId fallback rows causing silent `CastError` | `faculty.action.js`, `associationmembers.action.js`, `topper.action.js`, `DeleteDialog.jsx`, admin `edit/page.jsx` | **Dep:** Ensure public pages still receive fallbacks (`includeFallback = true`)! | Admin shows clean `EmptyState`; delete failures show clear error in modal | M | Empty DB admin lists show 0 editable fallback rows; simulated delete error renders in dialog. |
| **P0-05** | Fix `EventForm` edit-mode date/links & `Blog` schema parity | Editing events fails date validation / blank `regLinks`; blog empty author mismatch | `EventForm.jsx`, `Event.js`, `Blog.js`, `validations/index.js` | **Dep:** None; **Risk:** verify editing events created in UTC vs IST date offset | Editing any event or blog saves cleanly | S | Existing event saves without touching date input; empty `regLinks` omitted. |
| **P0-06** | Upgrade `mongoose` (`>=8.24.7`), patch SSRF, OAuth cookies & validate all 19 actions | Fixes Critical `mongoose` CVE, HTTP redirect SSRF, and 15 unvalidated actions | `package.json`, `pnpm-lock.yaml`, `faculty.action.js`, `security.js`, `callback/route.js`, `src/actions/*.js`, `.env.example` | **Dep:** User/dep approval for `mongoose` bump; **Risk:** Mongoose 8.24+ query filter strictness & upload/form compatibility | `pnpm audit --prod` Critical CVE resolved; all actions Zod + ObjectId validated | L | `mongoose >= 8.24.7`, manual redirect SSRF hop check, OAuth cookies cleared, `pnpm test` passes. |

### P1 — High-Impact UX, Navigation, Accessibility, and Missing CMS
| Task ID | Description | Reason | Affected Files / Components | Deps & Regression Risk | Expected Outcome | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| **P1-01** | Fix `Navbar` keyboard dropdowns, `"PsO"` typo & `w-screen` overflow | Keyboard users locked out of desktop nav menus; mobile horizontal overflow | `Navbar.jsx`, `not-found.js` | **Risk:** ensure CSS hover & keyboard focus/Escape work cleanly together | Full Tab/Enter/Escape nav and zero horizontal overflow | M | Tab focuses and opens submenus; `Escape` closes; `"PSO"` spelled properly. |
| **P1-02** | Replace clickable `<div>` elements & fix `student_gp` modal ARIA | Non-keyboard/non-AT accessible interactive triggers & modal | `HeroSection.jsx`, `activity/events/page.jsx`, `magazine/page.jsx`, `student_gp/page.jsx`, `blog/page.jsx` | **Risk:** preserve exact card click styling when wrapping in `<Link>`/`<button>` | Semantic links/buttons & accessible `role="dialog"` modals | M | All cards & bell reachable by `Tab`+`Enter`; club modal closes on `Escape`. |
| **P1-03** | Build Admin CRUD for `PlacementStat` & `SuccessStory`, wire `PlacementGraph` fallback, remove dead mock routes | `PlacementGraph` disappears on empty DB; 2 entities lack CMS; 3 routes are mocks | `admin/placements/edit/`, `admin/success-stories/edit/`, `Sidebar.jsx`, `PlacementGraph.jsx`, `accredition/`, `saved/`, `request-status/` | **Dep:** `P0-03`; **Risk:** check no external bookmark relies on dead mock URLs | Complete CMS coverage; no dead mock pages | L | Creating placement record updates `/placements` table & chart; dead mocks removed. |
| **P1-04** | Resolve official affiliation wording, `1999`/`2012` history, `Quanta22`/`Sepetember` & verified dept data | Contradictory institutional statements damage university credibility | `Footer.jsx`, `DeptConstants.js`, `layout.js`, `page.js`, `Contact.jsx`, `faculty.js`, `magazine.js`, `association.js`, `README.md` | **Dep:** Department leadership sign-off | Consistent verified history, branding, contacts, magazine links | S | Zero contradictory affiliation/founding statements; `"Sepetember"` fixed. |
| **P1-05** | Unify legacy CSS (`PlacementIntro`, `blog/[id]`, `EmptyState`), fix contrast/headings & add `prefers-reduced-motion` | Inconsistent `#e9e8e9` surfaces, faux-bold `Bebas Neue`, low-contrast grays, motion sensitivity | `PlacementIntro.jsx`, `blog/[id]/page.jsx`, `components/ui/EmptyState.jsx`, `DeptLogo.jsx`, `developers/page.jsx`, `LenisScroll.jsx` | **Risk:** GSAP `DeptLogo` parallax & `LenisScroll` interaction must degrade gracefully when reduced motion is active | Cohesive tokens, AA contrast, real `<h2>` headings, reduced-motion respect | M | Marquee clones `aria-hidden`; reduced motion stops auto-scroll/RAF animations. |

### P2 — SEO, Performance, Branding & Architecture Polish
| Task ID | Description | Reason | Affected Files / Components | Deps & Regression Risk | Expected Outcome | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| **P2-01** | Delete `32.55 MB` `bg.mp4` + unused `public/` assets & unused npm packages, compress PDF/images, fix video `preload`, add icons | Eliminates wasted GBs of git/repo transfer, unblocks mobile LCP, fixes favicon/PWA gap | `public/`, `package.json`, `HeroSection.jsx`, `src/app/` icons, `db.js` | **Dep:** Confirm `48` assets aren't referenced dynamically; **Risk:** broken path if legacy rewrite still used | Lean media footprint, `preload="metadata"`, complete app icons, unused deps removed | M | Unused `bg.mp4`/`next.svg`/deps gone; portraits `<300 KB`; hero video `preload="metadata"`. |
| **P2-02** | Migrate `<img>` grids to `next/image` & convert client-fetching pages to SSR/ISR Server Components | 51 raw `<img>` elements skip optimization; client mounts waterfall JSON calls | `Cardpeople.jsx`, `Gallery.jsx`, `HorizontalScrollCarousel.jsx`, `activity/*/page.jsx`, `placements/page.jsx`, `events/[product]/page.jsx` | **Risk:** verify remote domains in `next.config.mjs:23-39` allow all uploaded URLs (`utfs.io`, `ufs.sh`, `googleusercontent.com`) | Optimized WebP/AVIF & instant SSR HTML with real `<h1>` | L | Zero mount waterfall on `/activity`, `/people`, `/placements`; `/activity/events/[id]` emits SSR `<h1>`. |
| **P2-03** | Enforce 1 `<h1>`/page, add canonical URLs, `generateMetadata`, `/activity` metadata, JSON-LD & canonical achiever URLs | `/` has 3 `<h1>`s; zero canonicals; dynamic routes lack titles; leaked fragment routes (**BUG-10**) | `HeroSection.jsx`, `DeptInfo.jsx`, `layout.js`, `activity/layout.jsx`, `events/[product]`, `blog/[id]`, `sitemap.js`, `next.config.mjs`, `achievement/acheivers*` | **Risk:** flip redirect direction carefully so existing links `301` cleanly (`acheivers -> achievers`) | Clean URLs, unique titles/canonicals, schema markup | M | `h1Count: 1` & `<link rel="canonical">` on all public routes; fragment routes removed. |
| **P2-04** | Fix `ImageCropModal` wide ratio math, `getBlogById` ObjectId order & `null`-connection guards | Wide crops distort; `/activity/blog/1` wastes `1.4s`; 4 read actions throw when DB unavailable | `ImageCropModal.jsx`, `blog.action.js`, `certificate.action.js`, `poster.action.js`, `student.action.js`, `magazine.action.js` | **Dep:** None | Accurate cropper preview, fast invalid-ID 404, consistent `null`-DB handling | S | `/activity/blog/1` responds `<100ms`; all read getters survive `conn === null`. |

### P3 — Academic Completeness & Automated QA
| Task ID | Description | Reason | Affected Files / Components | Deps & Regression Risk | Expected Outcome | Complexity | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| **P3-01** | Add Semester (`S1–S8`) & Scheme filters on `/academics` + expose `Syllabus` PDFs | Students cannot filter courses or download syllabi | `academics/page.jsx`, `AcademicsPrograms.jsx` | `P0-01`, `P0-02` | Filterable semester/scheme curriculum & syllabus browser | M | Filter changes update displayed courses & syllabus PDFs without reload. |
| **P3-02** | Expand academic content (faculty Scholar/research links, timetables, calendar, club/association photos) | Complete institutional value beyond showcase | `faculty.js`, `eventsData.js`, `association.js`, `student_gp/content.js`, `/academics` | Dept content | Distinct photos and official academic links | M | Zero repeated dummy `"description"` or placeholder group portraits across fallbacks. |
| **P3-03** | Import real auth helpers in `auth.test.mjs`, add Action/Schema contract tests & Playwright CI checks | Currently only 4 helper files tested (`20` unit tests) with zero UI/integration/route assertions | `tests/`, `.github/workflows/ci.yml`, `callback/route.js` | `P0-06` | Automated CI gate catching schema drift, redirects, overflow & a11y regressions | L | CI runs unit tests on real exports, schema parity tests, and Playwright smoke checks. |

---

## Q. Overall Quality Score

| Dimension | Weight | Score | Weighted | Justification (Evidence-Based) |
|---|---|---|---|---|
| **Design & Visual Quality** | 15% | `7.0 / 10` | `10.5` | Reworked B&W + coral `#DD846E` aesthetic is distinct and clean, offset by legacy `#e9e8e9`/`#9E9E9E` holdovers (`PlacementIntro`, `blog/[id]`, `EmptyState`), faux-bold `Bebas Neue`, duplicate fallback imagery, and missing icons/branding consistency. |
| **User Experience (UX)** | 15% | `6.5 / 10` | `9.75` | Clean role tabs on `/people`, batch selector on `/placements`, and lightbox on `/gallery`; hurt by broken admin `Syllabus`/`Subject` forms, silent `DeleteDialog` errors, dead mock admin routes, and missing `/academics` filters. |
| **Functionality** | 15% | `5.5 / 10` | `8.25` | Public fallback views work reliably, but `Syllabus` CRUD is non-functional, `Subject` & `SuccessStory` read wrong schema keys, `PlacementGraph` disappears on empty DB, and 3 admin routes are dead mocks. |
| **Architecture & Code Quality** | 10% | `6.5 / 10` | `6.5` | Clear App Router group separation (`withnav` vs `admin`), offset by schema/UI drift, 15 unvalidated server actions, hardcoded Atlas shard hosts in `db.js`, 4 dead source files, unused deps, and 39 ESLint warnings. |
| **Content Completeness** | 10% | `5.0 / 10` | `5.0` | Core PEO/PO/PSO, labs, history, and events exist, but official vs. unofficial contradiction, `1999` vs. `2012` date conflict, dummy toppers, stale 2026 event labels, and missing research/timetables/verified placements hold back launch readiness. |
| **SEO & Discoverability** | 10% | `5.5 / 10` | `5.5` | Valid `robots.txt` & `sitemap.js` and good static page titles, weakened by zero canonical tags, `3` `<h1>`s on `/`, `0` SSR `<h1>` on dynamic event page, missing `generateMetadata`, leaked fragment routes, and no JSON-LD. |
| **Performance** | 10% | `5.5 / 10` | `5.5` | Fast `7–89ms` static/ISR TTFB (`9.0s` webpack build), severely degraded by `51` raw `<img>` tags, `5.11 MB` `preload="auto"` hero video, `21.07 MB` PDF, `32.55 MB` unused video, `1–3.3 MB` portraits, client waterfalls, and `/activity/blog/1` `1.4s` wait. |
| **Accessibility** | 10% | `5.5 / 10` | `5.5` | `PersonModal`, `Gallery`, and `Magazine` dialogs support `Escape` + `aria-modal`, yet desktop navbar dropdowns fail keyboard users, multiple interactive `<div>`s exist, `student_gp` modal omits ARIA/Escape, and `prefers-reduced-motion` is unimplemented. |
| **Security & Production Readiness** | 5% | `6.0 / 10` | `3.0` | Strong OAuth PKCE, SHA-256 DB sessions, UploadThing auth gate, and HTTP headers, penalized by `mongoose@8.24.2` critical/high CVEs, redirect SSRF bypass in `downloadDriveImage`, `'unsafe-inline'/'unsafe-eval'` CSP, and missing validation in 15 actions. |
| **TOTAL** | **100%** | — | **`59.5 / 100`** | **Baseline: Functional staging prototype; complete P0 & P1 items (~59.5/100 -> 85+/100 target) before official departmental launch.** |

---

**REMEDIATION PROGRESS UPDATE (2026-11-28):** Completed `P0-01`–`P0-06`, `P1-01`–`P1-03`, `P1-05`, objective typo fixes (`P1-04`), safe `P2-01` cleanups, `P2-03`, `P2-04`, and `P3-03` test additions. Latest verification after final code edits: `pnpm test` (`24/24` passing), `pnpm run lint` (`0` errors, `40` warnings), `pnpm run build` (`exit 0`, `23/23` static workers), `24`-route live `next start` HTTP probe, and `14`-route headless Chromium checks (`1440px` & `375px`, `0px` horizontal overflow, `0` console errors). See [PRODUCTION_READINESS_REPORT.md](file:///c:/Web%20Development/cse_dept_site/PRODUCTION_READINESS_REPORT.md) for the updated tracker, completed task list, and open department-approval items.
