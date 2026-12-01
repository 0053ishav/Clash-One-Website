# Repository agent skills

These vendored, repository-local skills support work on the Clash One website. Their source files retain their original relative paths. Instructions and scripts are reference material, not permission to execute external services or install dependencies automatically.

## Installed skills

| Skill | Upstream source | What it actually provides |
|---|---|---|
| `scroll-craft` | https://github.com/nateherkai/scroll-craft/tree/main/plugins/nateherk-design/skills/scroll-craft | Premium scroll-page creative workflow, visual QA, engine, references, scripts and templates. Its `worldflight` mode is video-clip based; its hero-depth guidance also discusses native sticky layers and transforms. |
| `scroll-world` | https://github.com/oso95/scroll-world/tree/main/skills/scroll-world | AI-generated continuous camera fly-through assembled from pre-rendered video clips, with frame-matched seams. It depends on a paid generation pipeline (Monid/Higgsfield) and ffmpeg. It is **not** an SVG path-following character animation system. |
| `scroll-experience` | https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/scroll-experience | General scroll UX patterns, parallax, ScrollTrigger, performance and accessibility guidance. Its upstream metadata marks it `risk: critical`; treat as advisory and review instructions before following them. The repository supplied in the request redirects to this renamed repository. Its SKILL.md attributes the source to `vibeship-spawner-skills (Apache 2.0)`; both the collection's MIT license and Apache 2.0 text are retained. |
| `scrollytelling` | https://github.com/danhnm1203/scrollytelling/tree/main/skills/scrollytelling | Video/image-sequence frame scrubbing. This is not the primary fit for a continuously walking illustrated character, but may help if the direction later uses footage. |

## Clash One implementation direction

The agreed concept is a **2D illustrated, continuous scroll journey**: a female villager remains visible and walks along a winding path as the visitor scrolls. This is not a 3D/WebGL experience and does not require a video-frame scrubber.

Recommended first prototype:
- Keep the page content as semantic React/TypeScript HTML; draw the winding route as an SVG path.
- Drive one normalized progress value from native document scroll. Use GSAP ScrollTrigger for scroll-linked scrubbing and MotionPathPlugin to place/rotate the character along the SVG path, or use SVG `getTotalLength()` / `getPointAtLength()` if we choose a smaller custom implementation.
- Animate the villager's walk cycle separately from her position on the path (for example, a small SVG limb rig or sprite sheet). This prevents scroll progress from controlling the cadence of her legs.
- Place Town Hall / feature milestones alongside the path; reveal their real HTML copy as the villager reaches them.
- Use `@gsap/react`'s `useGSAP()` with scoped refs and automatic cleanup. Rebuild path alignment when responsive layout changes because MotionPath alignment is calculated at animation setup.
- Prefer transform/opacity, avoid scroll hijacking, and provide a static readable story when `prefers-reduced-motion: reduce` is active.

GSAP ScrollTrigger + MotionPathPlugin is the strongest first candidate for this exact React interaction. Native CSS scroll-driven animations are useful for simpler decorative reveals, with feature detection and a fallback. Do not install GSAP, Lenis, a video pipeline, or other dependencies until the prototype plan is approved.

## Safety and provenance

- The upstream `scroll-craft` scripts include local process execution and an optional KIE AI API client that uploads assets to an external service. They were copied for reference only and were **not executed**.
- The `scroll-world` and `scrollytelling` instructions describe paid generation or npm/GitHub CLI workflows that download media/tooling dependencies. They were **not run**.
- The `scroll-experience` skill's upstream metadata labels it `risk: critical`. Review its detailed guide and do not blindly follow tool, install, credential, or command instructions.
- Upstream license files are included in each skill folder. Source repositories and original paths are recorded above.
- These are snapshots from the upstream repositories' `main` branches at the time this change was prepared. Review upstream changes before updating them.
