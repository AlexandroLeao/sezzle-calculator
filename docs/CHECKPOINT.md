# Historical engineering checkpoint — 2026-12-08

Entries capture the state and next steps at each milestone. See [Release](RELEASE.md) for acceptance and [Verification](VERIFICATION.md) for subsequent checks.

## Implemented by ChatGPT (local Linux environment)
- Stateless Go service: seven operations, finite operands/results, JSON API, input/error validation, request-size limit, health endpoint, timeouts and graceful shutdown.
- 21 arithmetic and 19 HTTP table-driven test scenarios; all passed.
- Go 1.23.2: `gofmt -w .`; `go test -coverprofile=coverage.out ./...`; `go tool cover -func=coverage.out`; `go vet ./...`; `go build ./...`; `go test -race ./...` — all executed successfully.
- Statement coverage: calculator package 96.2%, HTTP package 100.0%, all Go packages 80.2% (server entrypoint main untested). See the [raw baseline output](backend-coverage-initial.txt).
- Compiled server was launched on a temporary loopback port; four actual HTTP smoke checks passed (health, multiplication, square root and division by zero). See the [raw baseline output](backend-coverage-initial.txt). Contract and engineering/design guidelines recorded. No external runtime, frontend, CI or Docker checks yet. GitHub account verified; at that earlier checkpoint, repository had not yet been created or pushed. Human validation pending.

## Historical next steps (before SZ-01)
1. Owner opens the already imported repository in Codex. No manual ZIP import is necessary.
2. Codex reads AGENTS.md and the contract/design, reruns backend checks and implements the complete React/TypeScript MVP, tests, integration, README and if possible Docker/CI. Exact task: [Engineering Execution Contract v2.0](CODEX_PROMPT_01.md).
3. Review evidence and screenshots; fix real issues in one targeted second pass, verify integration and reviewer access, request approval before merge and assessment submission.

## Decisions and limits
- Percentage = a / 100; binary power; Go math.Pow 0^0 convention; float64 arithmetic with documented IEEE 754 limitations. No financial decimal claims.
- Same-origin Vite dev proxy; reverse proxy for containerized deployment. No public hosting required.
- No third-party reference images included; design is original CSS inspired by the owner's references.
- No claimed human review, frontend completion, Docker success, GitHub CI result or delivery.

## Planning revision — 2026-12-08
- ChatGPT inspected the starter archive and expanded `docs/CODEX_PROMPT_01.md` to v2.0, clarifying calculator transitions, response validation, verification gates and handoff. Backend code and historical evidence are unchanged; no new test run or implementation is claimed. Codex execution remains pending.

## Repository import — 2026-12-08
- Alexandro created the private repository `AlexandroLeao/sezzle-calculator`; ChatGPT verified write access and imported the complete 15-file starter v2.0 to `main` at commit `1dc38448a572160fdaab1be48eae0f10424e37f5`. All 15 remote Git blob SHAs matched the ZIP. No backend source, design or master contract changes were made.
- Revalidated the exact extracted source in local Linux with Go 1.23.2: `go test -count=1 -coverprofile=/tmp/sezzle-import-coverage.out ./...`, `go tool cover -func=/tmp/sezzle-import-coverage.out`, `go vet ./...`, `go build ./...` all succeeded. Coverage: calculator 96.2%, HTTP 100%, overall 80.2%. This is local evidence, not CI or frontend verification.
- Next: execute SZ-01 in Codex using the master contract. Frontend, integration, Docker, CI, PR, owner review and submission remain pending. Keep repository private until reviewer access is explicitly approved.

## SZ-01 implementation handoff — 2026-12-08

- Branch `feat/calculator-mvp` started at `807ff0fa8a38b8408d2dc8936bb20aae00cf76b6`, matching the remote baseline. Codex preserved the Go source and public API contract and implemented the React keypad, typed transport, original CSS styling, frontend tests, Docker packaging, CI workflow and review documentation.
- Go verification passed with Go 1.25.5, including 40 named subtests and 80.2% overall statement coverage. Frontend verification passed with Node.js 24.22.3 and npm 11.19.1, including 30 tests and 94.11% statement coverage. See [commands, scope and integration evidence](VERIFICATION.md).
- Candidate review and assessment submission are pending. Active effort was not measured. Next, review the feature branch against `main` and run the two-terminal quickstart or Compose path in the [README](../README.md).

## SZ-02 independent review — 2026-12-08
- ChatGPT reviewed PR #1 at implementation commit `d783cf25178d8d308070fe2cf7e4e744760714e5`, inspected source/configuration and actual desktop/mobile PNGs, verified both GitHub Actions runs and checked PR-job coverage logs. See [independent review](REVIEW.md). No blocking implementation defect identified in the inspected scope; no new runtime tests were run by ChatGPT.
- This handoff is documentation-only; CI evidence belongs to the reviewed implementation commit. Check the new PR head and its own CI before merge. Candidate functional/visual acceptance, explicit merge approval, reviewer access and submission remain pending. Manual screen-reader testing remains unverified. Do not expand scope without a reproduced defect.

## SZ-04 hosted demo preparation — 2026-12-08
- Owner authorized a free hosted demo after the private Codex preview returned 403. Previous audit commit 09c98eb8729a08a012d62d1033b8f8111a7d8b9e passed push and PR CI. ChatGPT added optional Go static hosting, a separate root Dockerfile, 12 routing subtests and hosted-image smoke CI. Core arithmetic, API handler, React source and local Compose unchanged. See [deployment guide](DEPLOYMENT.md).
- Local Go 1.23.2 race tests (52 named subtests across all packages), vet and build passed. New webui coverage 100%, overall 80.0%. Compiled HTTP listener served fixture HTML/JS, health and seven real arithmetic operations. Docker unavailable locally; real bundled image CI and live/browser verification remain pending.
- Render workspace confirmation required. No service created, no main merge or visibility change. Confirm workspace, quota, exact-head CI and private repository access before creating one Free service. Candidate acceptance and submission pending.

## SZ-05 short-viewport correction — 2026-12-08
- Initial Render deployment `dep-dcc46vt6e07s73bncto0` is live at https://sezzle-calculator-oxfr.onrender.com on `d30ddaca1801e4549d2c2ff8195d847f5e6a2bb1`. Both CI runs for that commit passed, including the real Docker image smoke. Owner viewed the demo and requested fitting the whole calculator without vertical scrolling; screenshot indicates approximately 617 CSS px of browser content height (unconfirmed zoom). Owner explicitly authorized merge if necessary and updates.
- Added a height-based compact CSS layout preserving 44px minimum controls, all keys, errors, keyboard hint and natural scrolling on exceptionally short/zoomed screens. No arithmetic/API changes. Added real-browser layout regression checks in hosted-image CI at 1366x617, 1280x600, 1280x900, 360x740, 320x640 and 360x400 fallback, checking initial/result/long input/error states. CI and updated Render deployment must be verified before release; candidate final functional acceptance still pending.

## SZ-06 final UI polish — 2026-12-08
- Owner confirmed the previous responsive correction visually and requested removal of the visible keyboard legend plus the approved pixel-art favicon. Owner authorized merge and updates. ChatGPT removed only the legend and unused styles; all keyboard actions and accessible names remain. The generated icon was cropped, resized and optimized to a transparent 32×32 PNG (537 bytes). Vite public assets and the existing `/assets/` route deliver it without changing Go. Root Docker build includes the public asset. Browser smoke checks now verify icon delivery, keyboard input, no legend, and previous layout cases; hosted HTTP smoke checks verify PNG signature, size and MIME type. README links to the live demo and documents shortcuts. No application dependencies or arithmetic changes. New CI and updated live deployment require verification before release.
- Previous SZ-05 merge `a12d1aa12f15c6890e98cc17ee767b3469befb0a` passed main CI (48124748763); Render deploy `dep-dcc4aqm1egvs73dltb60` was confirmed live on `85cd6e2`. Candidate viewed the corrected site and approved the visual direction; full functional acceptance remains pending.

## SZ-07 closing audit — December 8, 2026
- SZ-06 merged at `8e485125b043e93a085ff712790ce96aa16edca2`; main CI 48127801100 passed all three jobs. Render deploy dep-dcc4i159el5s73acua80 is live on tested SHA 45cd7f6. The owner approved the project generally and authorized the closing audit. No new functionality is needed. Earlier pending statuses are historical. Current delivery/access gate: [release review](RELEASE.md).
