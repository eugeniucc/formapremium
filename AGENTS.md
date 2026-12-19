# FORMA engineering guide

Read [PRODUCT.md](PRODUCT.md) for scope and [DESIGN.md](DESIGN.md) for composition and motion. Keep project Markdown in English unless requested otherwise. Document only confirmed decisions.

## Project settings

- Use pnpm 12.18.0 and `pnpm-lock.yaml`. The app uses Next.js 16.5.3 (App Router), React 19.3.1, strict TypeScript and Tailwind CSS 4.3.3.
- Compose the landing page in `src/app/page.tsx`. The root layout and metadata live in `src/app/layout.tsx`. Both files still contain Create Next App defaults.
- Check `src/components/ui` for shadcn/ui primitives (Base UI, base-nova) and `src/lib/utils.ts` for shared utilities. Use the existing `@/` alias for `src/`.
- Tailwind theme mappings live in `src/app/globals.css`. The current Geist fonts and neutral theme are starter defaults. Keep brand choices in [DESIGN.md](DESIGN.md).

## 3D and animation

The planned stack includes Three.js, React Three Fiber, Drei and GSAP with ScrollTrigger. These libraries are pending installation.

- Verify the license of the chosen GLB before use. Check model size, texture cost and loading time. Optimize the delivery asset and avoid loading duplicate models.
- Keep the page content server-rendered. Isolate the viewer, interactive controls and browser animation code in client components.
- Keep camera, lighting and material setup with the scene. Map showcase scroll progress to model rotation and apply the selected color to the relevant materials.
- Scope GSAP work to its component. Revert animations and clean up ScrollTriggers, listeners and frame callbacks on teardown. Use CSS for simple transitions.
- Keep timelines to the minimum needed for the [four effects](DESIGN.md#motion). Avoid custom shaders and complex physics.

## Scope and code quality

- Prefer Next.js, React, strict TypeScript and Tailwind CSS for new work where they fit. Follow existing architecture, naming, formatter and lockfile. Get approval for migrations, new dependencies or tools, component installations or overwrites, commits, pushes, merges and deployments.
- Change only the requested feature and necessary callers. Preserve user edits, working interactions and adjacent sections. Keep visual changes within the presentation layer. Agree separately on changes to the backend, API, authentication, business logic or wider architecture.
- Scale implementation and verification to the task’s complexity and risk. Inspect only relevant source files, dependencies and configuration. Load Skills and call MCP tools for a specific question, reusing reliable results before scanning further or repeating diagnostics.
- Apply KISS, DRY and SOLID pragmatically. Check existing components, hooks, utilities, types, constants and tokens first. Give business rules one owner. Favor readable code and abstractions with a concrete shared responsibility.
- In the Next.js App Router, prefer Server Components. Limit client boundaries to interaction, effects and browser APIs. Derive values during render. Reserve `useEffect` for external synchronization and `useMemo` or `useCallback` for justified computation or identity needs. Narrow `unknown`, justify unavoidable `any` and fix type or lint failures at their source.
- Extend shadcn/ui and other primitives through public props, variants, composition and documented slots. Keep project behavior in wrappers around generated files. Verify affected states after upstream changes.

## Architecture and file organization

Follow the current App Router structure. Keep section-specific components, state and helpers together. Extract a hook only when it clarifies substantial lifecycle or animation logic. Discuss significant structural changes before implementation.

## Tailwind and CSS

- Put ordinary utilities on the owning element. Start with flex, wrapping, `grid-cols-2`, `gap-4`, standard spacing, sizing and breakpoint steps such as `text-base md:text-lg`. Prefer `min-h-screen` for a simple viewport minimum. Use `svh`, `dvh`, custom tracks, `minmax()`, `fr`, `calc()` or arbitrary values for a demonstrated need.
- Use Tailwind for new local styles in Tailwind projects. Avoid introducing CSS Modules. Reserve global CSS for tokens, theme configuration, base rules, keyframes, library selectors and coordinated effects. Edit only affected rules. Reserve inline styles for runtime values.
- Use the existing Tailwind v4 semantic utilities and `@theme inline` mappings. Load fonts centrally with `next/font`.

## HTML and accessibility

- Target WCAG 2.2 AA. Use native landmarks, one visible `main`, a descriptive `h1` and logical subheadings. Use `header`, `nav`, `section`, `article`, `aside`, `footer`, paragraphs, lists and figures where meaningful. Keep headings outside `address`. Prefer paragraphs or list items for simple label/value pairs. Description lists (`dl`, `dt`, `dd`) are valid HTML.
- Use real links and fragment targets for navigation and buttons for actions. Preserve skip navigation, keyboard operation, visible focus, native link behavior and reading order. On dialog dismissal return focus to the opener, or to the selected destination after navigation.
- A native `<button type="button">Save</button>` already has a role and name. Name icon-only controls, label fields and associate their errors. Preserve keyboard and accessibility behavior supplied by dialogs, menus and accordions.
- Use valid ARIA only for a missing meaning or real state. Keep `aria-expanded`, `aria-controls` and `aria-current` accurate. Use descriptive alt text for informative images and `alt=""` for decoration. Restrict `aria-hidden` to decorative or duplicate, nonfocusable content without focusable descendants. Decorative 404 numerals need a separate accessible message. Use `aria-live` for meaningful updates and reserve `role="alert"` for urgent feedback.

## Content and assets

- Use Next.js metadata for confirmed page information. Publish only verified product claims and licensed media.
- Reserve media dimensions, prioritize the main visible asset and defer heavy work until needed. Keep secrets out of public assets, client props and logs.

## References and tools

- Follow the global engineering guidelines. Apply `typescript-clean-code` to TypeScript, `next-best-practices` to Next.js, `vitest` to unit tests and `code-review` to significant changes.
- For the viewer, choose among `threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-animation` and `threejs-performance` as needed. For scroll motion use `gsap-react` and `gsap-scrolltrigger`.

- For a visual reference, inspect the live demo and original source. If needed, run the official demo in an external temporary directory. Respect licenses and match composition, typography, layers and intermediate motion states within the existing stack. Explain any fidelity limit.
- Use Awwwards for reference discovery, Context7 for version-specific documentation, shadcn for registry searches after checking local primitives, and Next DevTools for compatible running Next.js apps. Use `vercel-react-best-practices` for React, `web-design-guidelines` for UI review and the GSAP Skill for the effect in use. Use `security-best-practices` for a security review and `security-threat-model` for trust boundaries and mitigations. Reserve full tool diagnostics for environment work.
- Run browser MCPs headless by default. Use Playwright for interactions and saved screenshots, Chrome DevTools for console, network, performance and inline images. Keep demos, tool scratch files, logs, snapshots and traces outside the repository. With Playwright use `--output-dir` for automatic names and absolute external paths for explicit filenames. Use external paths for named Chrome logs. If Chrome denies external image writes, use an inline image or Playwright with existing sandbox permissions.

## Commands

- Run `pnpm dev` for local development.
- Use `pnpm lint`, `pnpm format:check`, `pnpm typecheck` and `pnpm test:run` for individual checks.
- `pnpm build` runs all four checks before the Next.js production build. Run `pnpm test:e2e` separately for Playwright coverage.

## Acceptance

- Define observable outcomes. Run relevant configured lint, typecheck, tests and production checks. Check script side effects first and use documented dry runs for publishing or submission hooks. For documentation, check content, examples and links.
- Inspect UI changes on desktop, tablet, mobile and short viewports, plus 1920px and 2560px when relevant. Check overflow, clipping, shifts, focus, hover, pressed and touch states, reduced motion, JavaScript-free content and failure recovery. Inspect relevant console and network errors.
- Sample scroll scenes at 0%, 25%, 50%, 75% and 100% in both directions, after resize and with scrolling stopped. For performance work measure LCP, CLS and interaction latency on a representative production build. Use field INP data and Lighthouse where appropriate.
- Report what changed, checks completed and outstanding limits. Keep files and reports within the requested scope.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
