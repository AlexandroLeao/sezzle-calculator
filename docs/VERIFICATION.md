# Verification

## CalcCore branding verification — December 14, 2026

[PR #7](https://github.com/AlexandroLeao/sezzle-calculator/pull/7) changed the README, visible heading, browser title, frontend package metadata and hosted smoke assertion. The [pull request CI](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/49337843212) and [branch push CI](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/49337802177) at `dc295806c84b3293d4d3555166d7c621671223d5` completed successfully. The pull request run passed all three jobs: Go race/coverage/vet/build, frontend lint/typecheck/format/tests/coverage/build, and the Docker image HTTP/browser checks. Merged as `f324c9b5b9355f49336da216400fd2e5f10b0290`.

The earlier results and screenshots below describe the original assessment-era revisions. They are retained as historical evidence, not new screenshot captures or fresh coverage measurements for the portfolio brand. The existing Render service has not been redeployed; for reproducing the original title-sensitive hosted checks, use the [assessment-ready source](https://github.com/AlexandroLeao/sezzle-calculator/tree/4dd8c3bd5841e68692bee49c4b287ae05e1c10ef).

## Submission-readiness review — December 8, 2026

The [main CI run](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48137751732) at `c4ab0fe7aea3c6ea8cf979d94c4976c273aef4dd` passed all three jobs. Logs confirm 30 frontend tests, unchanged coverage figures below, successful Go race tests, formatting, vet and builds, and zero npm vulnerabilities reported at install time. The actual single-service Docker image passed the HTTP smoke test (all seven operations and expected errors) and Chromium layout checks across six viewports and four states. [Backend](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48137751732/job/147730733632) · [Frontend](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48137751732/job/147730733840) · [Hosted image](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48137751732/job/147730733113)

The final review also confirmed the public calculator page rendered all 22 keys and `/healthz` returned `{"status":"ok"}` over HTTPS. Render reported the previously recorded deployment live; see [Deployment](DEPLOYMENT.md). This was a fresh reachability check, not a new full live arithmetic or manual accessibility test. No local Compose rebuild was performed in this review. The original assessment email was checked against the implemented requirements in [Release](RELEASE.md).

## SZ-09 documentation audit — December 8, 2026

Local checks ran against the application at main revision `a41411517943b8962b7cb3b91bca6bbdf1630d71` with Go 1.25.5, Node.js 24.22.3, npm 11.19.1, Chromium 156.0.8078.79 and Playwright Core 1.65.2. The audit changes only documentation and screenshots. The [exact-base CI run](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48131739381) passed the backend, frontend and hosted-demo jobs. For final delivery, the documentation pull request and the main branch each retain revision-specific workflow results. [Verify workflow](https://github.com/AlexandroLeao/sezzle-calculator/actions/workflows/verify.yml)

### Unit checks and coverage

| Directory | Command | Result |
| --- | --- | --- |
| `backend/` | `test -z "$(gofmt -l .)"` | PASS, no formatting differences |
| `backend/` | `go test -count=1 -race ./...` | PASS |
| `backend/` | `go test -count=1 -coverprofile=coverage.out ./...` | PASS |
| `backend/` | `go tool cover -func=coverage.out` | PASS |
| `backend/` | `go vet ./...` and `go build ./...` | PASS |
| `frontend/` | `npm ci` | PASS, clean install from the lockfile |
| `frontend/` | `npm run lint`, `npm run typecheck`, `npm run format:check` | PASS |
| `frontend/` | `npm test`, `npm run test:coverage` | PASS, 30 tests across two files |
| `frontend/` | `npm run build` | PASS |

The formatting command uses POSIX shell syntax. Run Go commands independently from `backend/` and npm commands from `frontend/`. Go counted 52 named subtests from `go test -count=1 -json ./...` (21 arithmetic, 19 API, 12 static hosting). The entrypoint is exercised by HTTP checks and has no unit coverage.

| Scope | Measured coverage |
| --- | --- |
| Go statements | 80.0% overall, 96.2% arithmetic, 100.0% API, 100.0% static hosting, 0.0% entrypoint |
| Frontend | 94.11% statements (128/136), 91.78% branches (134/146), 100% functions (23/23), 97.41% lines (113/116) |

Generate Go HTML with `go tool cover -html=coverage.out -o coverage.html` from `backend/` after the coverage run. Vitest writes HTML and LCOV under `frontend/coverage/`. Go's HTTP tests use `httptest`. Frontend tests mock fetch at the transport boundary.

### HTTP, browser and deployment checks

Execute smoke scripts from the repository root with Node.js 24. The browser script needs an installed Chromium-family browser and Playwright Core 1.65.2, installed outside the application dependencies. The following commands use a POSIX shell.

| Check | Result |
| --- | --- |
| `node scripts/smoke.mjs http://127.0.0.1:8091 http://127.0.0.1:5173` | PASS through direct Go and Vite. Go used `PORT=8091` and Vite used the matching `API_PROXY_TARGET`. |
| `node scripts/hosted-smoke.mjs http://127.0.0.1:18089` | PASS with the test binary serving the Vite build via `STATIC_DIR`. Verified HTML, assets, favicon, health, seven operations, error responses and unknown API routes. |
| Focused HTTP probes against Go | PASS, ten decoding/operation cases and four static routing cases. Checked field matching, null handling, numeric overflow versus domain errors, the body limit and static methods. |
| `node scripts/layout-smoke.mjs <origin>` with `PLAYWRIGHT_CORE_DIR` and `CHROME_BIN` set | PASS against Vite and the Go-served production bundle. Six viewports × four states each. Confirmed keyboard input, no visible legend, 44×44 CSS px minimum targets, and separate 32×32 PNG favicon delivery. |
| Screenshots | PASS, visually inspected the local production bundle at [1280×900](screenshots/calculator-desktop.jpg) and [360×740](screenshots/calculator-mobile.jpg). |
| `NODE_USE_ENV_PROXY=1 node scripts/hosted-smoke.mjs https://sezzle-calculator-oxfr.onrender.com` | PASS over public HTTPS through the Cloud proxy. The first direct attempt returned `ECONNREFUSED`. HTTP evidence establishes workload behavior. Provider configuration and deployed revision require separate access. |
| `docker compose -p calculator-sz09 config --quiet` | PASS, checked the tracked Compose configuration. |
| Local Compose build and root image build | BLOCKED. Both failed with `ENOSPC` in Docker build layers. The attempts used temporary Cloud CA overrides with TLS verification enabled. No containers started. The unchanged root image passed the hosted-demo job on the audited main revision. |
| Render provider configuration | BLOCKED, no Render workspace was selected for the read-only connector. See [Deployment](DEPLOYMENT.md) for the last recorded settings. |
| Manual screen-reader and individual owner acceptance checks | NOT RUN in SZ-09. Previous general owner acceptance is recorded in [Release](RELEASE.md). |

The Docker attempts ran from the repository root. The temporary Dockerfiles only added a CA secret to the npm install step. These commands record the attempted builds, with `scratch` set to the audit's temporary directory.

```sh
docker build -f "$scratch/hosted.Dockerfile" \
  --secret id=proxy_ca,src="$CODEX_PROXY_CERT" -t calculator-demo:sz09 .
docker compose -p calculator-sz09 -f compose.yaml -f "$scratch/compose.yaml" up --build -d
```

To reproduce the browser check, set the two tool locations and pass the running app origin. The CI workflow uses this script against the root Docker image.

```sh
PLAYWRIGHT_CORE_DIR=/path/to/node_modules/playwright-core \
  CHROME_BIN="$(command -v chromium)" \
  node scripts/layout-smoke.mjs http://127.0.0.1:18088
```

## Release verification — December 8, 2026 (SZ-06)

The merged application at `8e485125b043e93a085ff712790ce96aa16edca2` passed all three [main CI jobs](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48127801100). ChatGPT inspected their logs during the closing audit.

| Go statements | Coverage |
| --- | ---: |
| Calculator | 96.2% |
| HTTP API | 100.0% |
| Static hosting | 100.0% |
| Server entrypoint | 0.0% |
| Overall | 80.0% |

52 named Go subtests (21 arithmetic, 19 API, 12 static hosting); race, formatting, vet and build passed. Frontend: 30 tests; 94.11% statements, 91.78% branches, 100% functions, 97.41% lines; lint, typecheck, formatting, coverage and build passed. npm install reported zero known vulnerabilities at that time, not a security certification.

The actual root Docker image passed HTML/assets/favicon/health checks, all seven operations and expected errors. Chromium verified keyboard input, no visible keyboard legend and four layout states (initial, result, long signed input, error) across 1366×617, 1280×600, 1280×900, 360×740, 320×640 and 360×400; the last retains natural scrolling. All 22 keys retained at least 44×44 CSS px. See [hosted job](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48127801100/job/147695471647), [backend job](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48127801100/job/147695472136), [frontend job](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48127801100/job/147695480083).

Regenerate raw coverage in backend with `go test -coverprofile=coverage.out ./...` and `go tool cover -html=coverage.out -o coverage.html`; in frontend with `npm ci` and `npm run test:coverage` (HTML and LCOV in coverage/). The original Compose and axe checks and committed screenshots are historical SZ-01 evidence, not fresh final-version checks. Manual screen-reader testing is not verified.

## Historical SZ-01 verification

Executed for the original MVP (final SZ-01 branch revision `d783cf25178d8d308070fe2cf7e4e744760714e5`) on December 8, 2026, in Codex Cloud on Linux amd64 using Go 1.25.5, Node.js 24.22.3, npm 11.19.1, Docker Engine 29.9.2 and Compose 2.40.3.

### Go

| Command from `backend/` | Result |
| --- | --- |
| `gofmt -l .` | PASS, no files listed |
| `go test -count=1 -race ./...` | PASS |
| `go test -count=1 -json -coverprofile=coverage.out ./...` | PASS, 21 calculator and 19 HTTP subtests |
| `go tool cover -func=coverage.out` | PASS, statement coverage below |
| `go tool cover -html=coverage.out -o coverage.html` | PASS, local HTML generated |
| `go vet ./...` | PASS |
| `go build ./...` | PASS |

Subtest counts are the JSON `pass` records whose test names include a slash. The same package coverage was measured on the baseline before implementation.

| Go statement coverage | Result |
| --- | ---: |
| Calculator | 96.2% |
| HTTP API | 100.0% |
| Server entrypoint | 0.0% |
| All Go packages | 80.2% |

### React

| Command from `frontend/` | Result |
| --- | --- |
| `npm ci` | PASS, lockfile install |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm run format:check` | PASS |
| `npm test` | PASS, 30 tests across 2 files |
| `npm run test:coverage` | PASS, 30 tests across 2 files, HTML and LCOV generated |
| `npm run build` | PASS |
| `npm audit` | PASS, zero advisories reported by npm at time of check |

Vitest v4.1.12 with the V8 provider instrumented all production TypeScript under `frontend/src`, including the React entrypoint. Transport tests mock fetch. The real browser loads the entrypoint and sends live requests.

| Frontend metric | Measured coverage |
| --- | ---: |
| Statements | 94.11% (128/136) |
| Branches | 91.78% (134/146) |
| Functions | 100% (23/23) |
| Lines | 97.41% (113/116) |

### Real HTTP

Go was built from `backend/` with `go build -o /workspace/work/sezzle-api ./cmd/api` and run on port 8090. Vite ran with `API_PROXY_TARGET=http://127.0.0.1:8090` and `npm run dev -- --host 0.0.0.0 --port 3000 --strictPort`. The [smoke script](../scripts/smoke.mjs) checked exact JSON, status and calculation content type on each origin.

```sh
node scripts/smoke.mjs http://127.0.0.1:8090 http://127.0.0.1:3000
```

| Request | Direct Go | Vite proxy | Compose Nginx |
| --- | --- | --- | --- |
| Health | 200, ok | 200, ok | 200, ok |
| Add 2 and 3 | 200, 5 | 200, 5 | 200, 5 |
| Multiply 12 by 4 | 200, 48 | 200, 48 | 200, 48 |
| Square root of 81 | 200, 9 | 200, 9 | 200, 9 |
| Divide 8 by 0 | 400, DIVISION_BY_ZERO | 400, DIVISION_BY_ZERO | 400, DIVISION_BY_ZERO |

### Browser and accessibility

Headless Chromium 156.0.8078.79 with Playwright Core 1.65.2 exercised all seven operations against Go at 1280×900, 360×740 and 320×640. Checks included outgoing relative requests and payloads, divide-by-zero and recovery, keyboard entry and native button activation, visible keyboard focus, 22 controls at least 44×44 CSS pixels, and no horizontal overflow with a long signed entry. The axe-core 4.14.1 scan found zero violations for its WCAG 2.0/2.1 A and AA rules after correcting two button names. The console showed only the expected HTTP 400 diagnostic. A supplementary Vite check at 320 pixels verified that chaining used Go's returned intermediate result, then checked the negative-square-root error announcement, layout and axe scan. Manual screen-reader testing is pending.

The same browser checks passed against the Compose build at all three viewports. Captured and inspected app-only screenshots at [1280×900](screenshots/desktop.png) and [360×740](screenshots/mobile.png).

### Compose and CI

- Docker Compose config, image build, running services, HTTP smoke checks through port 8088 and project teardown were exercised. The first build hit the Cloud proxy's CA trust error. The successful build supplied the session CA as a temporary BuildKit secret with TLS verification enabled. The unprivileged Nginx image also required explicit read permissions on the copied config, which the final Dockerfile sets.
- GitHub Actions runs the local check matrix as independent frontend and backend jobs. The initial workflow surfaced a Node 20 action-runtime warning. The final action pins use Node 24. See the pull request checks for the exact-commit status.

The initial Go-only measurements are preserved in the [raw baseline report](backend-coverage-initial.txt) and [historical checkpoint](CHECKPOINT.md).
