# CalcCore

CalcCore is an independent portfolio project: a retro-futuristic calculator with a responsive React and TypeScript keypad and a stateless Go REST API. It supports addition, subtraction, multiplication, division, power, square root and percentage.

[Try the original live demo](https://sezzle-calculator-oxfr.onrender.com). The Render Free service can take about a minute to wake after inactivity. The deployed assessment build still uses the previous Calculator title; the CalcCore build is available from `main` and can be run locally. Local setup works independently of the demo.

![Original assessment-era calculator showing 25 + 17 = 42 on an olive LCD](docs/screenshots/calculator-desktop.jpg)

[Original mobile screenshot](docs/screenshots/calculator-mobile.jpg)

## Getting started

Clone the repository (GitHub access is required if the repository is private).

```sh
git clone https://github.com/AlexandroLeao/sezzle-calculator.git
cd sezzle-calculator
```

### Docker Compose

With Docker and Compose v2, run from the repository root.

```sh
docker compose up --build -d
docker compose ps
```

Open http://localhost:8088. Nginx serves the frontend and proxies API calls to Go on the Compose network. Only the frontend port is published, bound to loopback. Run `docker compose down` when finished. [Deployment guide](docs/DEPLOYMENT.md)

### Native development

Use Go 1.23 or newer and Node.js 24 LTS with npm. Start Go in one terminal from the repository root.

```sh
cd backend
go run ./cmd/api
```

From the repository root in a second terminal, start Vite.

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Vite forwards API and health requests to Go on port 8080. To use a different Go port, set `PORT` for the backend and point Vite's `API_PROXY_TARGET` at the corresponding origin.

## Using the calculator

| Keys | Action |
| --- | --- |
| `0`–`9`, `.` | Enter a number |
| `+`, `-`, `*`, `/`, `^`, `%` | Choose an operation |
| `=`, `Enter` | Evaluate. Enter activates the focused button when a button has focus. |
| `Backspace`, `Esc` | Delete an input character or clear |
| `Tab`, `Space` | Navigate and activate buttons, including square root and sign |

Calculations proceed left to right. For example, `2 + 3 × 4 =` returns `20`. Percentage divides the current operand by 100. While a calculation is pending, wait for the result or use **AC** to cancel.

## Architecture

React handles input, presentation and request state. Go validates requests and performs arithmetic. API calls use the page's origin in Vite, Compose and the single-service hosted image. Results are rounded for display and reused at full returned precision. Binary floating-point arithmetic can introduce rounding, including in decimal calculations. [Design and interaction details](docs/DESIGN.md)

## API example

With local Go running on its default port, the following returns `{"result":5}`.

```sh
curl -fsS http://localhost:8080/api/v1/calculate \
  -H 'Content-Type: application/json' \
  -d '{"operation":"add","a":2,"b":3}'
```

[Endpoint, operand and error reference](docs/API.md)

## Testing

From the repository root in a POSIX shell, run the Go and frontend tests. The subshell commands keep each check in its own working directory.

```sh
(cd backend && test -z "$(gofmt -l .)" && go test -race ./...)
(cd frontend && npm ci && npm test)
```

With both development servers running on the default ports, run `node scripts/smoke.mjs` from the root for HTTP checks. The latest local audit passed 52 named Go subtests and 30 frontend tests, with 80.0% and 94.11% statement coverage respectively. [Full verification commands and evidence](docs/VERIFICATION.md)

## Project records

- [Preserved assessment-ready source (December 8, 2026)](https://github.com/AlexandroLeao/sezzle-calculator/tree/4dd8c3bd5841e68692bee49c4b287ae05e1c10ef)
- [CalcCore identity change (PR #7)](https://github.com/AlexandroLeao/sezzle-calculator/pull/7)

- [Release acceptance and assessment delivery](docs/RELEASE.md)
- [AI contributions and exact prompt evidence](AI_PROMPTS.md)

Originally created for a technical assessment, CalcCore retains the historical assessment records and AI-assistance disclosure. The portfolio identity does not change the original assessment revision or claim a new implementation. Developed with disclosed AI assistance and owner direction.
