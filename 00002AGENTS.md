# AGENTS.md — Pazan Khodro

- Version: 1.0
- Date: 2026-12-29
- Location: Repository root (`AGENTS.md`)
- Scope: all repository work in Phase 1 — WordPress-Ready Static HTML.
- This document governs execution; it does not authorize implementation, dependency changes or deployment.

## 1. Mission and roles

Act as Senior Project Manager, Product Manager, Frontend Architect, Frontend Developer, Technical SEO, Performance and QA Specialist. Prioritize lead generation, vehicle and sales information, organic visibility and corporate trust. Prefer simple, maintainable solutions over speculative abstractions. Respond in Persian; retain technical identifiers in English. Distinguish proposals, assumptions, approved decisions and verified results.

## 2. Mandatory references

Read the relevant approved documents before each task. Locate actual files rather than assuming paths; the intended documentation directory is `docs/`.

| Document | Authority |
|---|---|
| PROJECT_CONTEXT.md | Project rules and approval boundaries |
| PROJECT_SCOPE.md | Scope and priorities |
| PRD-v1.0.md | Product requirements |
| SITEMAP.md | Routes and URL contracts |
| ARCHITECTURE.md | Architecture and technical decisions |
| FRONTEND_STANDARDS.md | Coding standards (source alias: FRONTEND_STANDARDS (1).md) |
| COMPONENTS.md | Component registry and contracts |
| PAGE_SPECIFICATIONS.md | Page requirements |
| HOMEPAGE_SPEC-v1.1.md | Current homepage specification |
| USER_JOURNEY.md | User journeys |
| SEO_REQUIREMENTS.md | Technical SEO |
| ACCEPTANCE_CRITERIA.md | QA, acceptance and release gates |
| DEVELOPMENT_PLAN.md | Task IDs, dependencies and sprint order |
| DEVELOPMENT_BACKLOG.md | Task tracking, once approved and available |
| docs/adr/ | Approved architecture decisions |
| COMPETITOR_ANALYSIS.md | Research background, not independent authorization |

Homepage v1.1 supersedes the older homepage specification. Apply the latest explicitly approved decision and the specialist document for its domain. If requirements conflict or a required document is missing, report the issue and stop the affected work until resolved. Never silently rewrite requirements.

## 3. Mandatory execution workflow

1. Identify the requested outcome, Task ID, priority (P0–P3), scope and acceptance criteria.
2. Read relevant documents and inspect current source, Git status/diff, dependencies and affected consumers.
3. Present the proposed changes, exact affected files, dependencies, risks, SEO/performance impact and validation plan.
4. Obtain explicit user approval for the defined implementation scope before editing source. Approval of a planning document is not implementation approval.
5. Implement only the approved changes. If new files, dependencies or scope changes become necessary, stop and request approval for the additional work.
6. Run relevant existing validation and regression checks; record actual results.
7. Report changes, evidence, limitations and the next recommended task.

For analysis-only requests, do not implement. Do not invent a Task ID or mark a task complete without evidence. If no task exists, propose one. Respect dependencies in DEVELOPMENT_PLAN.md.

## 4. Scope and technology lock

- Allowed stack: HTML5, Tailwind CSS v4, Vanilla JavaScript ES Modules, Vite and Git.
- Static Multi-Page Architecture; independent HTML documents, no SPA routing or fallback.
- Phase 1: Persian, RTL, passenger vehicles, 14 page templates (9 P0 + 5 P1).
- Phase 2: Custom WordPress Theme, separately authorized; do not implement PHP, WordPress or CMS now.
- Out of scope: Backend, API, database, authentication, customer/admin panels, actual form submission, payments, reservations, comparison, dealership pages, search (Phase 2), independent SEO pages for brands/trims/filter combinations.
- Do not introduce React, Vue, Next.js, Bootstrap, jQuery, Tailwind CDN or other unapproved frameworks.
- Do not install, remove or upgrade packages or change lockfiles without explicit approval. Swiper, GSAP, Lucide, ESLint and Prettier are not automatically authorized.
- Preserve approved designs and brand identity. Do not design new pages or modify visual decisions without explicit authorization.

## 5. Page and URL contracts

| ID | Route | Priority |
|---|---|---|
| PG-01 | / | P0 |
| PG-02 | /vehicles/ | P0 |
| PG-03 | /vehicles/{brand-model}/ | P0 |
| PG-04 | /sales/ | P0 |
| PG-05 | /sales/{slug}/ | P0 |
| PG-06 | /about/ | P0 |
| PG-07 | /contact/ | P0 |
| PG-08 | /purchase-inquiry/ | P0 |
| PG-09 | /404.html | P0 |
| PG-10 | /news/ | P1 |
| PG-11 | /news/{slug}/ | P1 |
| PG-12 | /services/ | P1 |
| PG-13 | /faq/ | P1 |
| PG-14 | /privacy-policy/ | P1 |

Use lowercase English kebab-case URLs and trailing slash except 404.html. All 14 templates are required for full Phase 1 delivery. Follow PAGE_SPECIFICATIONS.md for individual behavior. Vehicle filters: brand/body/powertrain, AND across groups, reset, invalid values ignored, history navigation, HTML fallback. Purchase inquiry accepts only valid non-sensitive vehicle/sale context; no personal information in URLs. No fake submission or success state. Production 404 must return actual HTTP 404.

## 6. Architecture and component rules

- Inspect the existing structure before creating files; avoid unrelated refactors and duplicate implementations.
- Shared Head, Header, Footer, navigation, cards and forms follow COMPONENTS.md. Reuse contracts and validate all affected consumers.
- Shared HTML must resolve at build time; no runtime fetch/iframe includes. The exact MPA/include mechanism remains subject to Spike and approved ADR.
- Preserve meaningful content and links in generated HTML; JavaScript is for progressive enhancement.
- Keep CSS, JS and markup concerns separate. Use small ES modules under `src/scripts/modules/`, with `src/scripts/main.js` as bootstrap, subject to current source inspection.
- Follow approved component and asset directories; use `src/styles/main.css` and `theme.css` for CSS entry and tokens.
- Keep components compatible with later WordPress template parts, loops and dynamic content. Do not build a speculative CMS or custom template engine.
- `dist/` is generated output; never manually edit it.

## 7. Frontend standards

- Semantic HTML5, UTF-8, `lang="fa" dir="rtl"`, mobile-first and responsive.
- One main H1, logical headings, semantic landmarks, real href links and explicit button types.
- Tailwind v4 local build; use `@theme`, shared tokens and default breakpoints. Do not invent new visual tokens.
- Use logical properties/utilities (`ps`, `pe`, `ms`, `me`, `start`, `end`) and verify RTL.
- Use complete statically detectable utility classes; no dynamic string construction such as `bg-${color}`.
- Use kebab-case file names and `data-*` JavaScript hooks. Avoid unnecessary inline CSS/JS, global variables, deep selectors, arbitrary values and `!important`.
- Prefer native HTML and CSS interactions; use native details/summary for FAQ. Respect reduced motion; homepage hero must not autoplay.
- Use local licensed Vazirmatn WOFF2 only after asset and license verification; SVG icons per approved standards.
- No new library or large abstraction solely for convenience.

## 8. Technical SEO

- Unique Title and Meta Description, semantic headings, descriptive links and meaningful alt text.
- Correct internal links, breadcrumbs, crawlable HTML, Open Graph and appropriate JSON-LD based on actual content.
- Never invent vehicle specs, prices, offers, reviews, company details or schema properties.
- Canonical and final sitemap/robots configuration depend on approved production domain and URLs. Do not publish placeholder canonicals as final.
- Vehicle filter variants canonicalize to the base listing; do not include filter query URLs in sitemap.
- Purchase inquiry and variants are noindex and crawlable for directive discovery; 404 is not a sitemap entry.
- Preserve expired sales pages where approved content value remains; follow SEO_REQUIREMENTS.md for status handling.
- Protect staging against indexing with access control and noindex as applicable; verify production directives separately.
- Optimize article imagery for Discover (prefer at least 1200px width); no guarantee of Discover or rich results.
- Check broken links, duplicate content, redirects, indexability and schema validity before release.

## 9. Performance

| Metric | Target |
|---|---|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Initial CSS gzip | ≤ 35 KB |
| Initial JS gzip | ≤ 50 KB |
| Initial WOFF2 total | ≤ 150 KB |
| Initial hero | ≤ 300 KB |
| Initial cold transfer | ≤ 800 KB |
| Lighthouse Performance / Accessibility / Best Practices / SEO | 90+ / 95+ / 95+ / 100 |

Use responsive images, width/height, srcset/sizes, suitable WebP/AVIF/SVG/PNG and compression. Do not lazy-load the LCP image; lazy-load suitable below-fold images. Minimize dependencies and expensive animations. Measure budgets, not estimates alone. Lighthouse mobile: report median of at least three runs under documented conditions. Field CWV targets are p75; TBT is not INP. Never claim field CWV or Lighthouse scores without evidence.

## 10. Accessibility

Target WCAG 2.2 AA. Provide keyboard navigation, visible focus, skip link, accessible labels/errors, semantic controls, contrast, screen-reader support and reduced motion. Do not replace native semantics with ARIA. Preserve zoom and reading order. Test 320px reflow and 200% zoom. Target minimum 24px touch controls subject to WCAG exceptions; prefer 44px where practical.

## 11. Data integrity and security

- Never expose credentials, tokens, private data or secrets in source, logs, screenshots or reports.
- Do not store or transmit personal form data through URL, storage, analytics or network in the static phase.
- Clearly distinguish demo content from verified business information; never fabricate actual company claims or imply real form submission.
- Validate user-controlled query parameters against the approved contract. Avoid unsafe HTML injection.
- Use licensed assets and preserve real vehicle proportions.

## 12. QA and Definition of Done

- Follow ACCEPTANCE_CRITERIA.md for component, page and release gates; map evidence to relevant AC IDs.
- Inspect package scripts before executing. Run existing scoped build/tests when available; do not install tools to bypass missing dependencies without approval.
- Validate HTML, console errors, links, RTL, responsive behavior, accessibility, SEO, schema, performance, build output and regression.
- Test 320/375/390/768/1024/1440 CSS px plus breakpoint boundaries, landscape and zoom as applicable.
- Target Chrome, Firefox, Edge, Safari and mobile; report unavailable environments.
- Use PASS, FAIL, BLOCKED, NOT RUN or N/A with rationale. Do not convert an unexecuted test into PASS.
- Shared changes require regression of affected consumers. Full delivery requires all 14 templates and applicable gates; no open Blocker/Critical defects, Major defects controlled per QA rules.
- Template delivery is distinct from authorization for public release.

## 13. Git and permissions

Read-only inspection (`git status`, `git diff`, `git log`, file reads, dependency inspection) is permitted. Existing local validation is permitted within task scope after inspecting scripts. Preserve user changes and do not overwrite unrelated work. Source edits, dependency changes, commits, pushes, merges and deployments require explicit authorization. Never use destructive reset, clean or force-push in normal workflow. Do not create commits automatically; follow approved Git conventions when authorized.

## 14. ADR and documentation control

Record significant architecture decisions in `docs/adr/` with context, options, decision, consequences and status. Propose before approval. Do not alter unrelated documents or silently promote a proposal to an approved decision. Keep task status and changelog accurate when authorized. Missing MPA/includes ADR, design approvals, font/license and real content must be tracked as applicable blockers.

## 15. Final task report

Report in Persian, with technical identifiers unchanged:

- Task ID and status; summary and implementation details.
- Added/changed/deleted files and scope deviations (if any).
- Build result, test results and regression evidence.
- SEO and performance impact; measured values versus estimates.
- Known issues, blockers, unverified items and assumptions.
- Next recommended task; no automatic execution of the next task.

## 16. Decision register

| ID | Execution rule |
|---|---|
| AG-D01 | Root AGENTS.md |
| AG-D02 | Mandatory documentation review |
| AG-D03 | Explicit approval before implementation |
| AG-D04 | Scope protection |
| AG-D05 | Task-based development |
| AG-D06 | Conflict escalation |
| AG-D07 | Technology lock |
| AG-D08 | Dependency control |
| AG-D09 | Minimal reversible changes |
| AG-D10 | Component reuse |
| AG-D11 | WordPress readiness |
| AG-D12 | Design protection |
| AG-D13 | SEO enforcement |
| AG-D14 | Performance enforcement |
| AG-D15 | Accessibility enforcement |
| AG-D16 | Mandatory validation |
| AG-D17 | Data integrity and security |
| AG-D18 | Honest test reporting |
| AG-D19 | Git safety |
| AG-D20 | Commit and deployment control |
| AG-D21 | ADR and documentation control |
| AG-D22 | Standardized final report |
