# Superheads

Screenshot-led restoration of the original Flash interface as a static Next.js media console. Original files are preserved privately under `archive/legacy-site`; screenshots and recording remain private references in `archive/screenshots`.

Read [the project guide](docs/PROJECT-GUIDE.md) for design decisions and controls, [AGENTS.md](AGENTS.md) for shared agent rules, and [the modernisation skill](.github/skills/superheads-modernisation/SKILL.md) for the restoration workflow.

## Local Development

New Mac collaborator: open [MAC-SETUP.md](docs/MAC-SETUP.md), then double-click [Setup Superheads.command](Setup%20Superheads.command). Tools and key creation are guided and opt-in; each person uses their own GitHub and Copilot account.

Before starting work, review the [latest develop TODO board](https://github.com/tambo/superheads.co.uk/blob/develop/docs/TODO.md) and coordinate with the human if a task is already active. Automated work claims are paused; see [COLLABORATION.md](docs/COLLABORATION.md).

Requires Node.js 24.22.2 or newer within Node 24. Use your host's native architecture: ARM64 on Apple Silicon and x64 on Intel. GitHub Actions uses its standard x64 Ubuntu runner. `.node-version`, npm lifecycle checks and CI enforce the supported Node version. Dependencies are pinned through the lockfile.

```bash
npm ci
npm run dev
```

Use exactly `http://localhost:3001` for all local Superheads previews and tests; `npm run dev`, `npm run serve` and Playwright are pinned to it. Port 3000 is reserved for Orphism, so never run Superheads there, substitute `127.0.0.1`, or override the port. Locally, the audio player uses Superheads staging once the approved audio endpoints are deployed. Stop an older Superheads preview occupying port 3001 before starting another.

## Static Verification

```bash
npm run build
npm test
npm run typecheck
npx playwright install chromium
npm run test:e2e
npm run serve
```

Static build output is `out/`; `npm run serve` serves it at `http://localhost:3001`. Stop the dev server before starting the static preview, and vice versa. No Node runtime is needed on the hosting server. Original exported artwork is already curated into public assets; the optional `npm run assets:curate` command requires the local private archive.

## Branch Deployments

The production prototype is live and source is tracked on GitHub. Branch deployment is now implemented: `develop` targets `dev.superheads.co.uk`, and `main` targets `superheads.co.uk`. Builds and tests run automatically; initial deploys are gated by repository readiness variables. Configure the new repository's SSH secrets and environment protection before enabling either gate. See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for the exact setup and Dreamhost requirements. This status supersedes the original setup-only notes below.

Current AV Lab visuals are new studies, not recovered legacy animations. Music/video/game entries, historical portfolio details, favourites and legacy tools remain pending. No deployment, commits or remote creation has occurred. See [the relaunch checklist](docs/RELAUNCH-CHECKLIST.md) for manual release gates. Deployment commands are reserved but their scripts and verified targets are not yet configured.I want you to create a skill to help me modernise and relaunch the superheads.co.uk the files currently at /Volumes/LaCie/dev/projects/superheads.co.uk are a download of the existing site files. I'd like you to move everything there into an archive folder before starting the modernisation process, and then begin updating the site with modern design and functionality. The orignal site was built in flash and I want to retain the design and some of the cool graphics that it had. I've already had another agent export the swf content to the _export folder and the assets are ready to be integrated into the modernised site. I want the modernised site to maintain the visual identity of the original while being fully functional with modern web standards. I also want to base the new site on the same approach used in my site for orphism.co.uk at /Volumes/LaCie/dev/projects/orphism.co.uk which is a nextJS staticly generated site which allows for simple hosting, deploymnet and maintenance. I also want to ensure that the modernised site is responsive and works well across different devices and screen sizes. I would like all skills and agents to automatically follow these guidelines and best practices, as well as maintain the guide for me and other developer partners in this location so that everyone involved has a clear understanding of the process and standards to follow. I also want this to be tracke as a git repository and handled in much the same way as orphism.co.uk using the same hosting and SSH transfers etc.