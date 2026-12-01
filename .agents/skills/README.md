# Repository agent skills

These vendored, repository-local skills support work on the Clash One website. Their source files retain their original relative paths. Instructions and scripts are reference material, not permission to execute external services or install dependencies automatically.

## Installed skills

| Skill | Upstream source | Intended use here |
|---|---|---|
| `scroll-craft` | https://github.com/nateherkai/scroll-craft/tree/main/plugins/nateherk-design/skills/scroll-craft | Creative brief, continuous-world storytelling when explicitly requested, scroll choreography and visual QA. Includes engine, references, scripts and templates. |
| `scroll-world` | https://github.com/oso95/scroll-world/tree/main/skills/scroll-world | Long-form illustrated scroll world, path/scene composition and scrub mechanics. |
| `scroll-experience` | https://github.com/sickn33/agentic-awesome-skills/tree/main/skills/scroll-experience | General scroll UX patterns, performance and accessibility guidance. Its upstream metadata marks it `risk: critical`; treat as advisory and review instructions before following them. The repository supplied in the request redirects to this renamed repository. |
| `scrollytelling` | https://github.com/danhnm1203/scrollytelling/tree/main/skills/scrollytelling | Video/image-sequence frame scrubbing. This is not the primary fit for a continuously walking illustrated character, but may help if the direction later uses footage. |

## Clash One implementation direction

The agreed concept is a **2D illustrated, continuous scroll journey**: a female villager remains visible and walks along a winding path as the visitor scrolls. This is not a 3D/WebGL experience and does not require a video-frame scrubber.

For the first implementation, prioritize:
- A semantic React/TypeScript page with ordinary HTML content and accessible headings.
- An SVG path as the source of truth for the route; calculate the villager's position and tangent from normalized path progress.
- Scroll-linked transforms for the villager and optional scenery layers; keep motion tied to native scroll rather than hijacking wheel/touch input.
- Town Hall / feature milestones positioned alongside the route.
- A reduced-motion alternative that presents the same story as static, readable content.

GSAP ScrollTrigger is a strong candidate for precise scrubbed timelines and path-following choreography. Native CSS scroll-driven animations are worth considering for simpler effects, with feature detection and a fallback. Do not install GSAP, Lenis, a video pipeline, or other dependencies until the implementation plan demonstrates the need.

## Safety and provenance

- The upstream `scroll-craft` scripts include local process execution and an optional KIE AI API client that uploads assets to an external service. They were copied for reference only and were **not executed**.
- The `scrollytelling` instructions describe an npm/GitHub CLI workflow that downloads dependencies and an ffmpeg binary. It was **not run**.
- The `scroll-experience` skill's upstream metadata labels it `risk: critical`. Review its detailed guide and do not blindly follow tool, install, credential, or command instructions.
- Each skill folder includes the upstream repository's root MIT license. The original source and path are recorded above; the `scroll-experience` SKILL.md also retains its original source attribution metadata.
- These are snapshots from the upstream repositories' `main` branches at the time this change was prepared. Review upstream changes before updating them.
