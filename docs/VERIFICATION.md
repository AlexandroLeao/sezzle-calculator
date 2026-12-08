# SZ-01 verification

Executed December 8, 2026, in Codex Cloud on Linux amd64 using Go 1.25.5, Node.js 24.22.3, npm 11.19.1, Docker Engine 29.9.2 and Compose 2.40.3.

## Go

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

## React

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

## Real HTTP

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

## Browser and accessibility

Headless Chromium 156.0.8078.79 with Playwright Core 1.65.2 exercised all seven operations against Go at 1280×900, 360×740 and 320×640. Checks included outgoing relative requests and payloads, divide-by-zero and recovery, keyboard entry and native button activation, visible keyboard focus, 22 controls at least 44×44 CSS pixels, and no horizontal overflow with a long signed entry. The axe-core 4.14.1 scan found zero violations for its WCAG 2.0/2.1 A and AA rules after correcting two button names. The console showed only the expected HTTP 400 diagnostic. A supplementary Vite check at 320 pixels verified that chaining used Go's returned intermediate result, then checked the negative-square-root error announcement, layout and axe scan. Manual screen-reader testing is pending.

The same browser checks passed against the Compose build at all three viewports. Captured and inspected app-only screenshots at [1280×900](screenshots/desktop.png) and [360×740](screenshots/mobile.png).

## Compose and CI

- Docker Compose config, image build, running services, HTTP smoke checks through port 8088 and project teardown were exercised. The first build hit the Cloud proxy's CA trust error. The successful build supplied the session CA as a temporary BuildKit secret with TLS verification enabled. The unprivileged Nginx image also required explicit read permissions on the copied config, which the final Dockerfile sets.
- GitHub Actions runs the local check matrix as independent frontend and backend jobs. The initial workflow surfaced a Node 20 action-runtime warning. The final action pins use Node 24. See the pull request checks for the exact-commit status.
