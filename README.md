# Calculator

A responsive React and TypeScript calculator backed by a Go REST service. It supports addition, subtraction, multiplication, division, power, square root and percentage. This is an independent engineering assessment.

[Open the live demo](https://sezzle-calculator-oxfr.onrender.com) (Render Free; the first request after inactivity may take longer).

## Run locally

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

### Docker Compose

With Docker and Compose v2, run these commands from the repository root.

```sh
docker compose up --build -d
docker compose ps
node scripts/smoke.mjs http://127.0.0.1:8088
docker compose down
```

Open `http://127.0.0.1:8088` while the stack is running. Nginx serves the static frontend and proxies API requests to the internal Go service. Compose publishes only the frontend on loopback.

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

Go owns all arithmetic. The frontend models entry and pending operations in a pure transition function. Its typed fetch client checks response shape and keeps request cancellation separate from the keypad and original CSS design. Vitest and React Testing Library mock fetch at the transport boundary. The Go tests exercise arithmetic and HTTP handlers with `httptest`.

See the [verification report](docs/VERIFICATION.md) for measured coverage and browser evidence, the [mobile screenshot](docs/screenshots/mobile.png) for the narrow-screen layout, and the [design notes](docs/DESIGN.md) and [AI disclosure](AI_PROMPTS.md) for project context. See the [independent engineering review](docs/REVIEW.md) for release acceptance status.

## Optional hosted demo

See the [single-service deployment guide](docs/DEPLOYMENT.md) for the root Dockerfile, smoke test and Render Free settings. Local Vite and Compose workflows remain supported. The hosted demo is available at the link above; the local setup remains the reproducible alternative.
