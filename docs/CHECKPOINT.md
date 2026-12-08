# Engineering checkpoint — 2026-12-08

## Implemented by ChatGPT (local Linux environment)
- Stateless Go service: seven operations, finite operands/results, JSON API, input/error validation, request-size limit, health endpoint, timeouts and graceful shutdown.
- 21 arithmetic and 19 HTTP table-driven test scenarios; all passed.
- Go 1.23.2: `gofmt -w .`; `go test -coverprofile=coverage.out ./...`; `go tool cover -func=coverage.out`; `go vet ./...`; `go build ./...`; `go test -race ./...` — all executed successfully.
- Statement coverage: calculator package 96.2%, HTTP package 100.0%, all Go packages 80.2% (server entrypoint main untested). See `docs/backend-coverage-initial.txt` for actual output.
- Compiled server was launched on a temporary loopback port; four actual HTTP smoke checks passed (health, multiplication, square root and division by zero). See backend-coverage-initial.txt. Contract and engineering/design guidelines recorded. No external runtime, frontend, CI or Docker checks yet. GitHub account verified; repository not created or pushed. Human validation pending.

## Next
1. Owner creates empty repository and imports these files, then opens it in Codex.
2. Codex reads AGENTS.md and the contract/design, reruns backend checks and implements the complete React/TypeScript MVP, tests, integration, README and if possible Docker/CI. Exact task: docs/CODEX_PROMPT_01.md.
3. Review evidence and screenshots; fix real issues in one targeted second pass, verify integration and reviewer access, request approval before merge and assessment submission.

## Decisions and limits
- Percentage = a / 100; binary power; Go math.Pow 0^0 convention; float64 arithmetic with documented IEEE 754 limitations. No financial decimal claims.
- Same-origin Vite dev proxy; reverse proxy for containerized deployment. No public hosting required.
- No third-party reference images included; design is original CSS inspired by the owner's references.
- No claimed human review, frontend completion, Docker success, GitHub CI result or delivery.

## Planning revision — 2026-12-08
- ChatGPT inspected the starter archive and expanded `docs/CODEX_PROMPT_01.md` to v2.0, clarifying calculator transitions, response validation, verification gates and handoff. Backend code and historical evidence are unchanged; no new test run or implementation is claimed. Codex execution remains pending.
