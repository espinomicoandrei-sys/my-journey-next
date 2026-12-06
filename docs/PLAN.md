# Implementation Plan

## Goal

Rebuild the static "Mico's CS Journey" prototypes as a production-quality Next.js
App Router website. The collectible-card design is the primary experience, while
the constellation prototype remains documented as an alternate reference.

## Source of Truth

- `reference/index-cards.html` is the primary visual and interaction reference.
- `reference/index.html` is an alternate constellation reference.
- A git-branch prototype is not in scope.
- Personal post copy is not inventing or hardcoding content; placeholder text and
  yellow `[EDIT]` markers are retained until content is supplied.

## Assumptions

- npm is the package manager.
- Content will be loaded from `content-sample/` in local mode and from a GitHub
  repository in deployed mode.
- The Next.js version is installed and its current caching APIs are verified
  before the content layer is implemented.
- The fixed progress bar and content source define the intro plus all year
  sections; the Reflection year is included.

## Folder Structure

```text
.
├─ README.md
├─ docs/
├─ reference/
├─ content-sample/
├─ public/
├─ src/
│  ├─ app/
│  ├─ components/
│  ├─ config/
│  ├─ hooks/
│  ├─ lib/
│  └─ styles/
└─ tests/
```

## Phase 1: Foundation

**Status: complete**

- Scaffold Next.js, TypeScript, App Router, Tailwind CSS, ESLint, and Prettier.
- Move both reference prototypes into `reference/`.
- Add Vitest and project scripts: `dev`, `build`, `lint`, `typecheck`, and `test`.
- Add environment, Git, and editor ignore/configuration files.
- Establish design tokens for section accents, rarity colors, background, and
  foreground values.
- Create the documented starter folder structure.

Exit checks: `npm run lint`, `npm run typecheck`, `npm run test`, and
`npm run build` pass; the repository is in a clean or intentionally documented
state and a Conventional Commit is made.

## Phase 2: Content Layer

- Define strict Zod schemas and content types.
- Implement `ContentSource`, local disk content, GitHub tree/contents sources,
  frontmatter parsing, Markdown/HTML processing, sanitization, and asset URL
  resolution.
- Add `content-sample/` data for intro, five sections, and placeholder posts.
- Add focused Vitest coverage for validation, parsing, slug resolution, and asset
  URL resolution.
- Document known content limitations and graceful fallback behavior.

Exit checks: all four project checks pass, local content loads, malformed data is
skipped with a clear server-side log, and a Conventional Commit is made.

## Phase 3: Card Homepage

- Build the intro, section, card, deck, progress bar, and footer components.
- Implement pointer tilt, card flip, collected counters, active scroll tracking,
  keyboard focus, and reduced-motion behavior.
- Generate progress points and section colors from content.
- Preserve the dark collectible aesthetic and animated jeepney footer.

Exit checks: all four project checks pass, responsive 360px behavior is manually
smoke-tested, and a Conventional Commit is made.

## Phase 4: Posts and Deployment Readiness

- Add post routes, metadata, loading, not-found, and error states.
- Render sanitized Markdown/HTML and show cover, title, section accent,
  previous/next navigation, and safe image fallbacks.
- Add GitHub webhook revalidation with HMAC verification and last-cached fallback
  behavior.
- Configure content cache tags and time-based revalidation.

Exit checks: all four project checks pass and a Conventional Commit is made.

## Phase 5: Documentation

- Complete the README and all documentation pages in `docs/`.
- Keep setup, architecture, authoring, deployment, and folder documentation in
  sync with the implementation.

Exit checks: all four project checks pass and a documentation Conventional
Commit is made.

## Phase 6: Polish

- Review reduced-motion and keyboard behavior.
- Run responsive and Lighthouse-oriented performance checks.
- Remove avoidable assets and optimize client JavaScript.
- Do only low-risk optional enhancements, such as a data-configured alternate
  theme, if they do not duplicate content logic.

Exit checks: all four project checks pass and a final polish Conventional Commit
is made.
