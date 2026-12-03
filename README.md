# Bank of America Demo

A static, interactive conversation aid built with React, TypeScript, Vite, and Tailwind CSS. Three workflows share a Sources / Case / Checks workspace, deterministic local evidence, and an explicit human-review boundary.

**Simulated demonstration. Synthetic data. Human review required. No bank systems connected.** This is not a marketing site, product offering, approved bank implementation, production integration, or endorsement.

## Run locally

Use Node.js 24 LTS (the deployment workflow pins 24.11.1) and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. No environment variables, credentials, API keys, remote services, or external fonts are needed. The runtime makes no remote requests; public research links open only when selected.

```bash
npm run test
npx playwright install chromium
npm run test:e2e
npm run build
npm run preview
```

The Chromium install is a one-time browser-test setup, separate from npm dependencies. On Linux, use `npx playwright install --with-deps chromium` if browser system libraries are missing. `test:e2e` builds production assets first, then starts and stops its own Vite server on port 4817. It deliberately refuses to reuse another process on that port.

On shared machines, Playwright's shared cache can be changed by other projects. Set `PLAYWRIGHT_BROWSERS_PATH` to the same private cache directory for both installation and test commands if needed. Nothing from that cache belongs in this repository.

## Using the demonstration

- Release evidence opens first, with exception case REL-014. Each workflow has an exception and a clean case in the Sources selector.
- Previous / Next step through Sources, Read, Check, Findings, Human review, and Discuss. Play advances every 1.8 seconds, stopping at Human review. Next explicitly opens the discovery dialog; it does not authorize anything.
- Evidence buttons open local documents. Dashed unavailable slots are not document links. Evidence inspection never changes results.
- Reset keeps the current case, restores its default document, and pauses. Workflow switching preserves that workflow's case, step, and selection while pausing. Case switching resets only that workflow.
- Research and discovery dialogs pause playback, trap focus, close on Escape, and restore focus. Workflow tabs support Left/Right, Home, and End. Scrollable evidence and findings are keyboard-focusable.
- At 1366 x 768 the frame and review boundary fit without document scrolling. Longer documents/findings scroll inside their panels. At medium widths Checks moves below Sources and Case; mobile uses Sources, Case, Checks in natural page flow.

Use the [two-minute presenter flow](docs/demo-script.md) for a short discussion.

## Scope and research limitations

The intended conversation context is Kathryn Moncur; no partner feedback, confirmed ownership, agreed pain points, or implementation permission was supplied. Personal/partner names are deliberately absent from the interface.

The supplied concepts are truncated: AI-release evidence readiness is explicitly supported; financial-close variance support is explicitly named but lightly described; the third ends at "Servicing documen...". **Servicing document completeness is a provisional scope assumption**, not a recovered original concept. It is limited to a fictional organization-contact update without personal, account, or customer data.

All requirements are illustrative demo rules, not Bank of America policies. Existing governance, finance, servicing, assistance, coding-support, and automation tools may already cover these concepts. Workflow relevance is unconfirmed. Responsible Growth and client/risk themes provide conversation context, not evidence of a workflow gap. No quantified outcomes, savings, deployment status, or integration claims are made.

Two official context pages were checked. Individual Erica, employee-assistance, EricaAssist, and coding-support claims are not established by this demo. Unverified dates, particularly July-November 2026 material, are not used to support deployment claims. An outreach draft is not independent evidence. See [research notes, exact supplied URLs, statuses, and palette evidence](docs/research.md).

## Fixtures and architecture

`src/data/` holds the six typed cases, evidence slots, and separate public research metadata. Discriminated unions in `src/domain/types.ts` carry workflow-specific fields. Document body text is generated from the same fields evaluated by pure functions, preventing fixture text/field drift.

| Workflow | Exception case | Clean case | Fixed scenario |
| --- | --- | --- | --- |
| Release evidence | REL-014: evaluation 2.3 vs target 2.4; rollback missing | REL-015: matching 1.8, pass, owner and rollback present | 2026-03-15 |
| Close variance | VAR-021: $120,000 variance; $110,000 documented; $80,000 backed; $30,000 unsupported; $10,000 unexplained | VAR-022: $40,000 variance and backed explanation; $0 residual | Reporting period 2026-02 |
| Servicing documents | SRV-031: authorization expired 2026-02-28; register missing | SRV-032: authorization expires 2026-12-31; register present | As-of 2026-03-15 |

Close calculations use integer cents. Unsupported explanation is part of documented explanation, **not** an additional unexplained residual. Dates use fixed ISO calendar strings, with authorization valid through its expiry date inclusively; no current-date comparisons occur.

Evaluators return evidence-linked findings and deterministic notes. Stages filter by `revealedAt` rather than retaining animated results. `playbackReducer` owns per-workflow state and prevents timer advancement beyond human review. `usePlayback` owns one interval with effect cleanup on pause, workflow/case switch, overlay open, reset, and unmount. No storage, random values, LLM calls, networking, account operations, posting, or approvals exist.

Shared components implement one interaction model rather than three applications. Neutral UI colors are design choices; red/navy are observed site CSS tokens, not a claim to formal brand specifications. The official masthead and assets are not reproduced.

## Verification

Unit tests cover expected outcomes, changed input fields, missing records, date boundaries, cents, evidence integrity, and reducer transitions. Browser tests cover all workflows, evidence selection, reveal rollback, timer cleanup under React StrictMode, clean-case review boundaries, keyboard/dialog behavior, desktop fit, mobile overflow/stacking, reduced motion, no external runtime requests, and automated WCAG A/AA checks using axe. Automated checks do not replace a full assistive-technology audit.

### Reproduce repository-subpath loading

```bash
npm ci
npx playwright install chromium
npm run test:e2e -- --grep "repository subpath"
```

This builds `dist` and serves it from **`/BoFA/`**, with the server returning 404 outside that prefix. It opens the actual production bundle, verifies JS and CSS return 200 under the prefix, checks applied grid styling, and exercises Close variance calculations. This tests relative assets instead of relying on Vite's development fallback.

`vite.config.ts` uses `base: "./"`; the entry and generated assets are relative. There is no client-side path routing, root-relative runtime asset, or SPA rewrite requirement.

## GitHub Pages deployment

1. Push this folder to a GitHub repository with default branch `main`.
2. Enable **Settings > Pages > Source: GitHub Actions**.
3. The included `.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch: checkout, pinned Node LTS, `npm ci`, unit tests, production build, Pages configuration, upload of `dist`, and deployment.
4. Open the deployment URL emitted by the `github-pages` environment. Repository-site URLs end with the repository name and a slash, for example `/BoFA/`.

Only `contents: read`, `pages: write`, and `id-token: write` permissions are requested. GitHub's built-in workflow token/OIDC handles deployment; no personal access token, secret, or credentials must be added to the repository. Repository or organization policy may require environment approval. Browser tests can be run locally as above; the deployment workflow intentionally only requires unit tests and build.

To initialize and publish manually when not already done:

```bash
git init -b main
git add .
git commit -m "Build synthetic workflow demonstration"
gh repo create BoFA --public --source=. --remote=origin
git push -u origin main
```

The application retains all state only in memory. Reloading returns to the initial synthetic exception case.
