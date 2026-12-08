# Calculator

<img src="frontend/public/assets/favicon.png" alt="" width="48" height="48" align="right">

A responsive, retro-futuristic calculator built with React, TypeScript and a Go REST service. Seven arithmetic operations, keyboard input, an original LCD-inspired interface and reproducible automated tests.

**[Live demo](https://sezzle-calculator-oxfr.onrender.com)** · [API reference](docs/API.md) · [Tests & coverage](docs/VERIFICATION.md) · [AI usage](AI_PROMPTS.md)

Render Free may take about a minute to wake after inactivity. Local execution is independent of hosting. This is an independent engineering assessment, not an official Sezzle product.

## Features

- Four basic operations, exponentiation, square root and percentage.
- Input validation, safe error messages, cancellation and precision-preserving chaining.
- Responsive tactile keypad, keyboard navigation, visible focus and reduced-motion support.
- Automated unit, HTTP and browser tests; Docker and CI.

[Desktop screenshot](docs/screenshots/desktop.png) · [Mobile screenshot](docs/screenshots/mobile.png) (initial implementation; the live version has a compact layout, no visible keyboard legend and a custom favicon).

## Quick start

Clone the repository after obtaining access:

```sh
git clone https://github.com/AlexandroLeao/sezzle-calculator.git
cd sezzle-calculator
```

### Docker Compose (recommended)

Requires Docker with Compose v2.

```sh
docker compose up --build -d
docker compose ps
```

Open **http://localhost:8088** while the stack is running. Nginx serves the frontend and proxies API requests to the Go container; only the frontend port is published on loopback. Stop with `docker compose down`. Optionally run `node scripts/smoke.mjs http://127.0.0.1:8088` with Node 24 installed.

### Native development

Use Go 1.23 or newer and Node.js 24 LTS with npm. Verification used Go 1.25.5, Node.js 24.22.3 and npm 11.19.1.

From a clean clone, start the API in one terminal.

```sh
cd backend
go run ./cmd/api
```

Start Vite in another terminal and open `http://localhost:5173`.

```sh
cd frontend
npm ci
npm run dev
```

Vite proxies `/api` and `/healthz` to `http://127.0.0.1:8080`. To change the API port, set `PORT` for Go and set `API_PROXY_TARGET` to the matching URL for Vite. Both are server-side settings.

## Architecture & design decisions

```mermaid
flowchart LR
    UI["React UI"] --> State["Calculator state"]
    State --> Client["Typed HTTP client"]
    Client -->|REST / JSON| API["Go HTTP handler"]
    API --> Engine["Arithmetic engine"]
```

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, CSS Modules |
| Backend | Go standard library: net/http, encoding/json, math |
| Tests | Vitest, React Testing Library, Go testing/httptest, Chromium |
| Delivery | Docker, Compose, Nginx, GitHub Actions, Render |

Go owns arithmetic; the frontend manages input, presentation and asynchronous state. The service is stateless, without a database or authentication. Relative API URLs and same-origin hosting avoid unnecessary CORS configuration. The root Dockerfile packages the compiled frontend and Go binary in a non-root image; Compose retains separate services locally. The original visual design combines olive LCD, graphite, subtle reflections and tactile controls.

```text
frontend/           React UI, state, HTTP client and tests
backend/cmd/api/    Service entrypoint
backend/internal/   Arithmetic, HTTP API, static hosting
scripts/            Integration and browser checks
docs/               Technical documentation
.github/workflows/  Automated verification
```

## Use the calculator

Keyboard shortcuts remain supported even though the visual hint was removed for a cleaner interface.

| Keyboard | Action |
| --- | --- |
| `0`–`9`, `.` | Enter digits or a decimal point |
| `+`, `-`, `*`, `/`, `^` | Select a binary operation |
| `%` | Divide the active operand by 100 |
| `Enter`, `=` | Evaluate. Enter activates the focused key if a keypad button has focus |
| `Backspace`, `Esc` | Delete an input character or clear all |
| `Tab`, `Space` | Navigate and activate any key, including square root and sign |

Operations execute immediately from left to right. For example, `2 + 3 × 4 =` gives `20`. Pressing a binary operator twice before entering the second operand replaces it. Equals needs both operands and does nothing after a completed result. Backspace edits typed input only. The sign key edits the sign while preserving the stored precision, and a digit starts a fresh entry after a result.

Typed input accepts up to 15 digits, counting zero before a decimal point. Results display up to 12 significant digits while subsequent requests use the full returned number. IEEE 754 float64 can represent `0.1 + 0.2` internally as `0.30000000000000004`, which displays as `0.3`. Percentage is division by 100, including when used on the second operand. Use a digit or AC to recover after an error. AC cancels an in-flight request, which otherwise times out after 10 seconds. While a calculation is pending, other keypad and calculator keyboard actions are ignored; wait for the result before continuing a chain. This prevents conflicting or duplicate requests.

## API examples

Run against the default Go port. The same paths work through Vite and Nginx.

```sh
curl -sS http://localhost:8080/healthz
curl -sS http://localhost:8080/api/v1/calculate -H 'Content-Type: application/json' \
  -d '{"operation":"add","a":2,"b":3}'
curl -sS http://localhost:8080/api/v1/calculate -H 'Content-Type: application/json' \
  -d '{"operation":"sqrt","a":81}'
curl -isS http://localhost:8080/api/v1/calculate -H 'Content-Type: application/json' \
  -d '{"operation":"divide","a":8,"b":0}'
```

The calculations return `{"result":5}`, `{"result":9}` and HTTP 400 with error code `DIVISION_BY_ZERO`, respectively. [API contract](docs/API.md)

## Development checks

```sh
(cd backend && gofmt -l . && go test -race ./... && go test -coverprofile=coverage.out ./... \
  && go tool cover -func=coverage.out && go vet ./... && go build ./...)
(cd frontend && npm ci && npm run lint && npm run typecheck && npm run format:check \
  && npm test && npm run test:coverage && npm run build)
node scripts/smoke.mjs  # With both local servers running on the default ports
```

Commands above use a POSIX shell; on Windows run the commands individually in the respective directories.

Go owns all arithmetic. The frontend models entry and pending operations in a pure transition function. Its typed fetch client checks response shape and keeps request cancellation separate from the keypad and original CSS design. Vitest and React Testing Library mock fetch at the transport boundary. The Go tests exercise arithmetic and HTTP handlers with `httptest`.

See the [verification report](docs/VERIFICATION.md) for measured coverage and browser evidence, the [mobile screenshot](docs/screenshots/mobile.png) for the narrow-screen layout, and the [design notes](docs/DESIGN.md) and [AI disclosure](AI_PROMPTS.md) for project context. See the [independent engineering review](docs/REVIEW.md) for release acceptance status.

## Release test results

| Suite | Measured result |
| --- | --- |
| Go arithmetic, HTTP and static hosting | 52 named subtests; 80.0% overall statement coverage |
| Go calculator / HTTP / static hosting | 96.2% / 100% / 100% statement coverage |
| React / TypeScript | 30 tests; 94.11% statements, 91.78% branches, 100% functions, 97.41% lines |
| Hosted image | Real HTTP smoke: seven operations, errors, health, assets and favicon |
| Browser layout | 24 states across six viewport sizes, keyboard and 44px minimum targets |

Verified in [main CI](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/48127801100) for the merged application code. Raw coverage is reproducible with the development checks above. The Go entrypoint has no unit coverage but is exercised by the hosted-image test. Manual screen-reader testing was not performed.

## Documentation

- [API contract](docs/API.md) and [design rationale](docs/DESIGN.md)
- [Test and coverage evidence](docs/VERIFICATION.md)
- [Docker and hosting guide](docs/DEPLOYMENT.md)
- [Final release review](docs/RELEASE.md)
- [AI disclosure and exact prompts](AI_PROMPTS.md)

AI assistance was allowed. ChatGPT prepared the Go baseline and refinements; Codex implemented the frontend and integration in one execution task. The candidate directed scope and approved the result. See the disclosure for details.
