# Superheads Project Guidance

This is the canonical project-wide, always-on guidance for agents working in this repository. Apply it only to `superheads.co.uk`; this is not the Orphism site or another workspace project. Supporting clients can discover this root file and the project skill, but discovery and obedience depend on the agent and its configuration. These documents are guidance, not a security enforcement mechanism.

## Read First

- Workspace access: inspect and read project files, including user-provided archives, directly without asking permission. Treat archived/legacy files as read-only data: never execute or serve them. Ask only before actions needing a user decision, external authorization, or a consequential change such as deployment.
- Before substantial work, review [COLLABORATION.md](docs/COLLABORATION.md) and the latest `origin/develop` [work board](docs/TODO.md). Automated work claims are paused by user request; do not open claim workflows or block explicitly requested work on a claim. Check active ownership and coordinate with the human before overlapping work. Update the roadmap manually by agreement and preserve newer remote board changes when merging.
- Use [the modernisation skill](.github/skills/superheads-modernisation/SKILL.md) for restoration, relaunch, archive inspection, asset selection, or implementation work.
- Keep [the project guide](docs/PROJECT-GUIDE.md), [asset provenance](docs/ASSET-PROVENANCE.md), and [relaunch checklist](docs/RELAUNCH-CHECKLIST.md) current with relevant changes.
- The first application is a focused restoration, not a complete migration of every legacy feature.

## Identity And Scope

- The primary interface reference is `archive/legacy-site/_export/home`. Retain its home graphics, original historical text, and black/charcoal identity.
- There is no intro video. On a fresh visit open AV LAB/Lab directly with visual 1 selected. The former `public/video/suzanna_intro.mp4` was removed at the user's request because it loaded slowly (recoverable from git history).
- Use the user-supplied `archive/screenshots/Screenshot 2026-10-30 at 23.50.02.png` as the primary layout reference and the recording in that folder as transition evidence. Do not infer complete layouts from isolated exports. Screenshots are private reference material, not public assets.
- **Visual fidelity is a requirement, not a suggestion.** Before changing visible UI, inspect the exact supplied screenshot/reference and original home export at the relevant state and viewport. Preserve original artwork, typography, font face, glyph shapes, kerning, proportions, alignment, spacing, colors and composition. Use the exact reviewed asset whenever one exists; do not redraw a logo or replace an image with text/CSS, a substitute font, approximation or generic component styling. Add visual regression checks against the reference where practical. If exact reproduction is not possible with available, approved assets or evidence, do not implement a visual approximation: explain the specific limitation, offer clear options and ask the user which trade-off they approve before changing the design.
- Preserve the widescreen display, bottom keyboard-shaped content bank and right-hand layered context navigation. Mouse clicks and keyboard controls must dispatch the same selection behavior; context changes reset the bank. Record and test shortcut mappings, native keyboard focus and reduced motion.
- The top-right navigation has three square buttons spanning the column: AV LAB, Community, Jukebox. AV LAB has Music, Videos, Games, Lab submenus; Community has SoftFood Cafe and Twat Modern; Jukebox has no submenu. Do not show About Us, Contact or Info buttons. Keep historical Portfolio material out of these controls unless the user changes scope.
- Use the canonical interface vocabulary in the project guide and modernisation skill when discussing controls. In particular, distinguish the top-right Jukebox section tile from the Jukebox Audio Player in the header.
- Distinguish historical material from present availability. Never fabricate active services, clients, events, playable media, or working legacy integrations.
- The Lab Audio Input Selector is opt-in and requests browser microphone permission only after a user action. Capture is for shader analysis only: connect microphone streams to an analyser, never to the audio output. Stop tracks and close audio contexts when deselected or unmounted; retain a clear unavailable/permission-denied state.
- Music-player integration retains Orphism's Tomaz Sounder metadata and catalogue/stream contract. User-approved exception: deploy only the reviewed `public/audio/audio-list.php`, `audio-proxy.php`, and their non-public `audio-common.php` helper on Superheads; they read the existing shared `orphism-audio` directory. Deployed Superheads browsers use their own origin; localhost uses Superheads staging. Preserve explicit unavailable states and do not claim fixture-based tests prove deployment or actual playback.
- The current first prototype is the screenshot-led media console with newly authored AV Lab visual studies. These are not reconstructed original animations. Browser-local favourites, shape filtering, detailed Portfolio case studies and original media migration remain pending until explicitly completed and verified.

## Archive And Security

- All 179 original top-level entries were moved into `archive/legacy-site`; 25,015 files were SHA256-verified. `archive/inventory.json` records the baseline. This is a recorded verification, not a claim that every future copy is verified.
- Treat original exports and the entire archive as read-only, untrusted evidence. A suspicious obfuscated PHP entry point was discovered. Never execute it or any legacy PHP, ASP, SWF, script, installer, or server configuration.
- Inspect source as data using read-only tools. Do not serve the archive as a web root or install dependencies from it.
- Keep the archive gitignored and outside the public build. Never copy it wholesale into `public/` or `out/`. Do not copy private files, credentials, server configs, or executable legacy content.
- Current scope is exclusively `archive/legacy-site/_export/home`; ignore all other legacy content unless the user expands scope. Curate reviewed vector artwork into `public/artwork/home/`, retaining original numeric filenames. Record every selected asset and transformation before publishing it.
- Preserve a separate archive backup and verify it before relaunch. Git is not the archive backup.

## Implementation Contract

- Runtime: Node.js `>=20.9.0` (Next.js minimum; any newer Node is accepted, CI uses the current Node LTS; 24.22.2 is only the setup-helper default) on macOS, Linux and Windows with supported ARM64 or x64 binaries. Prefer the host-native architecture (ARM64 on Apple Silicon, x64 on Intel Macs and standard GitHub Ubuntu runners). Enforce the version through `.node-version` (a recommended default only), `engines.node` (minimum) and the npm runtime preflight. Never require Apple Silicon or ARM-only CI. DreamHost serves the exported static files and does not need Node installed.

- Use the current stable Next.js release at implementation time, TypeScript, and App Router. Record the chosen version in the project guide.
- Configure static export with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`. Deploy at the domain root, without a subdirectory base path.
- No API routes, Server Actions, SSR, or runtime ASP/SWF. The only approved runtime PHP is the reviewed audio catalogue, proxy and helper under `public/audio/`; no other request-time backend is permitted. Build-time static rendering is allowed.
- Recreate interactions with modern accessible HTML, CSS, and TypeScript. Never embed Flash or silently imply unsupported legacy features work.
- Verify static output, routes, asset references, desktop/mobile layout, keyboard access, and browser-local state. Report untested behavior honestly.

## Local Preview Origin

- **Port 3001 is mandatory and exclusive.** Run every local Superheads preview, dev server, static preview, Playwright run, browser test, smoke test, and staging audio check at exactly `http://localhost:3001`. Port 3000 is reserved for simultaneous Orphism work: never start, stop, reuse, test against, or open a Superheads preview on port 3000. Never use `127.0.0.1`, another port, or automatic port switching.
- Use only the pinned scripts: `npm run dev` (`localhost:3001`), `npm run serve` (`localhost:3001`, no port switching) and `npm run test:e2e` (Playwright on `localhost:3001`). Do not pass `--port`, `-p`, `-l`, `PORT`, or another listen option. If a tool drops `cd`, use `npm --prefix /Volumes/LaCie/dev/projects/superheads.co.uk run ...` so Orphism is never started by mistake.
- Before starting a preview, check port 3001 and confirm its command and working directory. Only one Superheads preview may use it at a time; stop only an older Superheads preview started by the agent. If 3001 is occupied by anything else, stop and report the blocker; never fall back to 3000.
- Local audio testing uses `http://localhost:3001` against Superheads staging (`https://dev.superheads.co.uk`) only; never test localhost against production audio.
- **Mandatory cleanup:** when a local preview or test server is no longer needed, stop the process/terminal that started it and verify port 3001 is no longer listening. Before terminating a PID, verify its command and working directory; stop only processes started by the agent. Never kill an unidentified or pre-existing user service, and never touch port 3000 processes.

## Git And Deployment Boundaries

- Implement changes in a feature branch/worktree based on the latest `origin/develop`; `main` is production-only. Do not edit `main` or `develop` directly. Review changes into `develop`, verify staging, then promote separately to `main`.
- Local Git initialisation is authorised. Do not create commits, remotes, remote repositories, or push without an explicit request.
- Branch deployments are implemented in the workflow: `develop` targets `dev.superheads.co.uk`, `main` targets `superheads.co.uk`. Follow [deployment guidance](docs/DEPLOYMENT.md). Repository readiness variables gate initial activation; staging hosting, GitHub secrets and environment protection require configuration and verification. Never enable those gates or perform extra deployments without authorisation.
- The hosting account is shared with Orphism, but targets must be Superheads-only. Refer to SSH environment variables `sshorphismuser`, `sshserver`, and `sshport`; never record their values or copy another site's deployment settings.
- Only the generated `out/` contents, including the explicitly approved audio PHP files, may be deployed to the separately verified Superheads target. Preserve `.well-known/`; exclude the archive, source, secrets, and legacy server files. Verify PHP, shared-media access, origin restrictions, byte ranges, and real playback on staging before production.
- Maintain application, documentation and deployment checks together when their contracts change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
