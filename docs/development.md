# Development and architecture

The application is a single static Astro package. The pages in `src/pages/` (English at the
root, Spanish under `es/`) only name a language; the markup is in `src/components/pages/`,
inside `BaseLayout.astro`, with the texts of `src/content/<language>/`. `src/lib/routes.ts` is
the one table of page addresses. `src/lib/structured-data.ts` builds one graph per page (a
profile on a home page, a work with breadcrumbs on a project page), validates HTTPS URLs and
escapes less-than characters before embedding JSON-LD.
The pages ship no client script and request nothing from other sites.

## Configuration and dependencies

| File                                            | Purpose and dependency rationale                                                                                             |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `mise.toml`, `.npmrc`, `package.json`, lockfile | Exact Node/npm contract, private MIT package, reproducible exact direct dependencies                                         |
| `astro.config.mjs`                              | Astro static output; Tailwind 4 through `@tailwindcss/vite`, no legacy integration                                           |
| `tsconfig.json`, `tsconfig.tooling.json`        | Astro strict TypeScript plus checked Node script/config JavaScript; `@types/node` supplies runtime types                     |
| `eslint.config.mjs`                             | ESLint flat JS/TypeScript/Astro presets, correct parsers/globals; Prettier compatibility disables competing formatting rules |
| `prettier.config.mjs`, `.prettierignore`        | Prettier with Astro parser, separate write/check; preserve upstream Spec Kit and reviewer-owned checklist files              |
| `cspell.config.json`, project dictionary        | CSpell across owned readable source/docs/specs; reviewed technical terms and generated exclusions                            |
| `vitest.config.ts`                              | Vitest Node unit/integration suites and matching V8 coverage; no implicit builds or browsers                                 |
| `playwright.config.ts`                          | Playwright Chromium built-site acceptance at approved viewports, served by `wrangler dev` on port 4321                       |
| `commitlint.config.mjs`                         | Commitlint conventional messages; direct CLI works independently of hooks                                                    |
| `lefthook.yml`                                  | Lefthook stage orchestration; project-owned Node scripts handle Git policy without extra branch packages                     |
| `.gitignore`                                    | Dependencies, artifacts, environments, reports and machine-local overrides excluded                                          |

`@astrojs/check` and TypeScript validate separately from build. npm scripts expose each tool;
there are no redundant linters, schema packages or icon libraries. Dependencies are development
build/test tools; the public artifact is HTML, CSS and JSON-LD.
`scripts/check-runtime.mjs`, `check-branch.mjs`, `check-staged.mjs`, `check-push-commits.mjs`
and `install-hooks.mjs` document their inputs and errors inline. Tests live in unit,
integration and E2E directories, with intentional Git operations isolated in temporary repos.

## Runtime and recovery

Use the README's `mise trust`, `mise install`, `mise exec -- npm ci` sequence.
For an interactive shell, follow [mise activation](https://mise.jdx.dev/dev-tools/).
For an editor or Git client, launch it from that activated shell or configure it to inherit
mise's Node PATH. A wrong Node version is rejected with the expected pin and remediation.
`mise exec -- npm run hooks:install` repairs hooks after dependency installation. Non-Git
source archives skip hook installation; CI skips local hook installation explicitly, while
independent validation commands remain available. No undocumented absolute machine paths
are embedded in project scripts.

Pre-push checks the exact runtime before outgoing messages, types or tests. If a shell
still selects another Node installation, check `node --version` against `mise.toml`.
Run `mise install`, then `mise exec -- npm run check:runtime` and
`mise exec -- git push` when ready to push. This also passes the pinned runtime to
the hooks; it does not bypass them. Do not change the project pin to match a local default.

Browser binaries are installed explicitly with `npm run test:e2e:install`. On supported Linux,
`-- --with-deps` also requests required system libraries; follow Playwright's printed diagnosis
if unavailable. macOS and WSL2 are supported targets, but only the recorded Linux environment
was exercised here. `preview` uses `--ignore-lock` to keep Astro in the foreground even when
an agent is detected; strict port handling prevents silently testing a different endpoint.
Stop a separate local server first. Test reports, browser traces and screenshots are ignored.

## Continuous integration

`.github/workflows/ci.yml` runs on pull requests to `develop` and `main`, and on pushes to
both. It has one job, `quality`, with read-only access and no secrets:

| Step                 | Reproduce locally                               | If it fails                                |
| -------------------- | ----------------------------------------------- | ------------------------------------------ |
| Install              | `npm ci`                                        | Lockfile and `package.json` disagree       |
| Branch name          | `npm run lint:branch`                           | Rename the branch                          |
| Commit messages (PR) | `npm run lint:commits -- --from BASE --to HEAD` | Reword the commit named in the log         |
| Lint, format         | `npm run lint`, `npm run format:check`          | The log names file and rule                |
| Spelling             | `npm run spellcheck`                            | Fix it or add the word to the project list |
| Types, tests         | `npm run check:types`, `npm run test:coverage`  | The log names the test                     |
| Build, browser tests | `npm run build`, `npm run test:e2e`             | Download the `reports` artifact            |
| Lighthouse           | `npm run audit:lighthouse`                      | A category fell under 95                   |

Actions are pinned to a commit; to update one, change the commit and its version comment
together. CI skips merge commits, whose message GitHub writes, and checks every other commit.
The local command above also checks merges, so it can reject a range that CI accepts.

**Still by hand, in GitHub**: protect `develop` and `main` (Settings, then Rules, then
Rulesets): require a pull request and the `quality` check, and block force pushes and deletion.
Until then the workflow reports but does not block.

## Deployment

The `deploy` job runs only for a push to `main`, after `quality` passes, and waits in the
`production` environment until the owner presses **Review deployments**, then **Approve and
deploy**. It publishes the files `quality` built to the Worker named in `wrangler.jsonc`, and
refuses if `main` has moved on since.

Set up once, by the owner, **before the workflow reaches `main`**; without the environment,
GitHub would create it with no approval:

1. GitHub, Settings, Environments: `production`, with the owner as required reviewer and `main`
   as the only deployment branch.
2. Cloudflare: an API token with the Editor role on the single Worker
   `antoniocamacho-manual-test`, and no zone permission
   ([roles](https://developers.cloudflare.com/workers/authorization/workers/)).
3. That environment's secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

The domain was attached in the Cloudflare dashboard and is not in `wrangler.jsonc`: check it
after the first deployment. **To go back**, open the Worker's Deployments in Cloudflare and roll
back to the previous version. There is no staging environment yet.

## Delivery boundary

DNS and paid services are unconfigured by this repository. A passing run does not prove
staging. See [delivery direction](delivery-architecture.md).

Lefthook uses `scripts/run-lefthook.mjs` with `--no-stage-fixed` so its default unstaged-change
hiding cannot bypass our overlap rejection. This disables automatic stash/fix behavior, not
quality checks. See the [custom command option](https://lefthook.dev/configuration/lefthook/)
and [upstream guard discussion](https://github.com/evilmartians/lefthook/issues/1561).
The shared `scripts/git-utils.mjs` runs argument arrays and preserves error causes.
`allowScripts.lefthook: false` suppresses duplicate dependency postinstall; the project
`prepare` entry point performs the explicit, documented hook installation instead.

## Content and pages

- **Texts**: `content.en.md` (English) and `contenido.md` (Spanish) are the approved records.
  `src/content/en/` and `src/content/es/` copy them line by line, with the types of
  `src/content/types.ts`, and `tests/integration/content.test.ts` fails if either side changes
  alone or the two languages lose the same sections. Bracketed lines are notes and are never
  published.
- **Adding or changing a text**: get the owner's approval in both languages, edit the record and
  its module together, run `npm test`, and run `npm run images:share` if a headline or
  invitation changed. A difference in content between the languages is listed in the
  clarifications of spec 005.
- **Words in the other language**: list them in `ui.foreign` of that language; `Prose.astro`
  marks them with their language.
- **Contact**: `siteIdentity.email` in `src/content/site.ts` is empty; the "Correo" link appears
  once it is filled in and both records carry the address on their email line.
- **Addresses**: `build.format: 'file'` with `trailingSlash: 'never'`. `public/_redirects` sends
  the old `/proyectos/*` pages and share images to the Spanish ones; only the host and
  `wrangler dev` apply it, not `npm run preview`. No redirect depends on the browser language.
- **Not found**: each language has its own `404.html`; the host serves the nearest one.
- **Discovery**: `src/lib/page-meta.ts` gives each page its title, description, canonical and
  share image address and alternates; `src/pages/sitemap.xml.ts` and `public/robots.txt` list the
  site.
- **Share images**: `npm run images:share` draws `public/og/en/` and `public/og/es/` from the narrative headlines and
  the invitation texts, not the search titles, and writes `manifest.json`. Run it and commit the
  result after changing either or the colors; a test fails if the images' texts fall behind (it
  does not notice color changes).
- **Search and sharing texts**: each entry of `pages` in each language's `ui.ts` has a title (60
  characters at most), a search description (155 at most) and an invitation, used as the sharing
  description and drawn in the share image. The limits are a project rule; Google truncates by
  width.
- **Keywords**: each language's `keywords.ts` lists the approved terms of each page, and
  `tests/integration/keywords.test.ts` fails if a page stops saying one. Drop or add a term only
  with the owner's approval.
- **Profile**: `src/content/profile.ts` holds the job, place, university and topics published in
  the structured data. Add only facts the owner has confirmed.
- **Styles**: `src/styles/global.css` holds the design reference v4 chosen by the owner; its colors and
  widths are variables at the top. The typeface comes from `@fontsource-variable/schibsted-grotesk`
  (OFL-1.1) and is served by the site. Tailwind is installed but not imported.
- **Portrait**: none yet. Strip location and camera metadata from a photo, put it in
  `src/assets/` and add it to `src/content/portraits.ts` with its description and the caption
  the owner approved; `Portrait.astro` shows the first one. Rotating between several is not
  built yet.
- **Home order**: `src/content/home.ts` gives the section order and the margin notes, which
  repeat text and are shown only on wide screens. "Leer la historia completa" no longer exists.
- **Removed**: the WIP page, its LinkedIn link and animation; they remain in Git history.
- **Hosting**: `wrangler.jsonc` serves `404.html` for unknown addresses; not yet tried on a
  deployed site.
