# SZ-01 — Sezzle Calculator | Engineering execution contract v2.0

**Role:** senior full-stack implementation agent executing a junior software engineer take-home assignment under the candidate's supervision. **Mission:** deliver a reviewer-ready, tested, reproducible React/TypeScript calculator consuming the existing Go REST microservice. Execute the task, not just a plan. Work autonomously on reversible decisions within scope. Quality means correct behavior, simplicity, accessible UX and honest verification, not enterprise-sized architecture. The assignment suggests approximately 2–4 hours of active work; respect that intent, prioritize required deliverables, record actual effort only if measured, and never manufacture timestamps, test output or human contributions.

## 0. Authority, context and priorities

Read `AGENTS.md`, `docs/API.md`, `docs/DESIGN.md`, `docs/CHECKPOINT.md`, `AI_PROMPTS.md`, `README.md`, `.gitignore`, the Go source and its tests before editing. Use the repository files as the technical baseline, not assumptions from earlier chat. The original assignment requests React, a backend microservice with REST/JSON, four basic operations, validation/error handling, basic mobile responsiveness, readable code, tests in both layers, coverage report and README with setup, API usage and design rationale. TypeScript and Go are preferred; power, square root, percentage and Docker are optional. AI tools are expressly allowed, and prompts must be disclosed. Do not include private recruiting links or emails in the repo.

Precedence: owner-approved scope and engineering safety > original assignment requirements stated here > current API contract and repository instructions > implementation preferences. Resolve real discrepancies by inspecting code, documenting the decision and adding regression tests when behavior changes. Do not silently alter a valid API contract. The existing backend is a working baseline, not a request to rebuild it. Earlier coverage is historical until rerun.

Priority levels:
- **P0 (delivery blockers):** preserve working Go API; real React + TS client; basic four operations via backend; validation, errors, responsive accessible interface; tests both layers; reproducible build/setup; measured coverage and AI disclosure.
- **P1 (approved, small scope):** power, sqrt, percentage; keyboard; intentional retro-futurist styling, clean visual states. These are planned for the MVP and should be implemented unless a genuine blocker requires deferral. Backend already supports all seven operations.
- **P2 (after P0/P1 green):** Docker Compose, CI, brief visual polish and screenshot if available. CI is desirable, not a requirement from the recruiter. Do not claim container/CI/browser verification without evidence.
- **Deferred:** history, extra themes, animation showcases, public deployment, database, auth, cloud, analytics, external APIs, multiple microservices, unnecessary frameworks. Do not add these in this task.

Do not ask for confirmation for routine in-scope technical decisions. Pause for unresolved destructive actions, conflicts with owner work, missing required permission or substantial scope change. If a tool/network limitation prevents one check, continue independent tasks, mark the exact check blocked, and report the next reproducible action. Do not blindly retry installations or regenerate the project.

## 1. Preflight and controlled Git workflow

1. Inspect working directory, repository root, `git status --short --branch`, current branch, baseline commit (if present), remotes (avoid exposing credentials), existing files, Node/npm/Go versions, and optional Docker/browser availability. Never dump `.env`, tokens or credentials. Do not modify unrelated repositories. Preserve user changes and unexpected files; if conflict, report rather than discard.
2. If this is an empty repository with imported starter files and no commit, create a baseline commit containing only the expected starter files after review. Otherwise use the intended existing baseline. Create or resume `feat/calculator-mvp`; if the branch already exists, inspect it before reuse. Do not reset hard, force-push, clean destructively, overwrite local edits or merge `main`.
3. Inspect backend contract and rerun the baseline commands from `backend/`: `go version`, `gofmt -l .`, `go test -race ./...`, `go test -coverprofile=coverage.out ./...`, `go tool cover -func=coverage.out`, `go vet ./...`, `go build ./...`. Keep baseline output separate from final output. If race instrumentation is unsupported, run ordinary tests and state the limitation. Fix verified defects only; keep existing tests and add regression tests. Do not weaken tests or error handling to make results green.
4. Record baseline state and tool versions briefly in `docs/CHECKPOINT.md`. Use stable, mutually compatible installed/supported versions, not arbitrary latest versions. Keep a committed npm lockfile; specify actual Node/npm/Go prerequisites. The current `go.mod` declares Go 1.23.0; do not change the minimum casually. Avoid version churn and unnecessary dependencies. No spending, new account, public visibility change, deployment or infrastructure provisioning.

## 2. Architecture and technical constraints

Keep one repo and two independently testable layers. Backend remains Go standard library (`net/http`, `encoding/json`, `math`, `testing`, `httptest`), with arithmetic independent of HTTP, stateless API and graceful shutdown. Frontend uses React, strict TypeScript, Vite, CSS Modules, global CSS design tokens, native fetch, React state/reducer, Vitest + matching coverage provider, jsdom, React Testing Library and user-event, ESLint and Prettier. No Redux, UI kits, router, runtime schema library, framework replacement or external fonts unless a specific necessity is demonstrated. Prefer small files with a clear responsibility, not an empty folder hierarchy.

Suggested structure (adapt to repository reality, no mandatory empty directories):

```text
frontend/
  src/
    App.tsx
    main.tsx
    features/calculator/  # component, state, keypad/display as justified
    services/             # typed HTTP client
    styles/               # design tokens / global reset
    test/                 # test setup; colocated tests also welcome
  package.json
  package-lock.json
  vite.config.ts
backend/                  # existing source and tests
  cmd/api/
  internal/calculator/
  internal/httpapi/
docs/API.md
docs/DESIGN.md
docs/CHECKPOINT.md
docs/CODEX_PROMPT_01.md
AGENTS.md
AI_PROMPTS.md
README.md
.github/workflows/       # if CI added
compose.yaml             # if Docker added
```

The Go service is the **sole authority for arithmetic results**. React owns input strings, state transitions, presentation and transport. No `eval`, `Function`, local arithmetic fallback, local unary calculation or simulated API success in production code. Numeric conversion, input editing (including sign), display formatting and comparisons used for validation are permitted. Store full numeric API results for subsequent calculations. Do not round stored values for display convenience. Keep domain behavior separate from transport so tests do not require a running server for every unit scenario.

## 3. API contract — preserve existing behavior

Read `docs/API.md` and check against actual backend. Use relative browser URL `POST /api/v1/calculate` with `Content-Type: application/json` and `Accept: application/json`.

| Operation | Request fields | Example / expected result |
|---|---|---|
| add | operation, a, b | 2 + 3 = 5 |
| subtract | operation, a, b | 2 − 5 = −3 |
| multiply | operation, a, b | 12 × 4 = 48 |
| divide | operation, a, b | 8 ÷ 2 = 4 |
| power | operation, a, b | 2^3 = 8 |
| sqrt | operation, a | sqrt(16) = 4 |
| percentage | operation, a | 25% = 0.25 |

`a` and `b` are finite JSON numbers, not strings. Omit `b` entirely for unary requests; existing server also treats null as absent. Case-sensitive operation names. A success is HTTP 200 with `{ "result": 5 }`; error envelope is `{ "error": { "code": "DIVISION_BY_ZERO", "message": "Cannot divide by zero." } }`. Existing error codes: `INVALID_JSON`, `INVALID_OPERANDS`, `UNKNOWN_OPERATION`, `DIVISION_BY_ZERO`, `DOMAIN_ERROR` (400); `NOT_FOUND` (404); `METHOD_NOT_ALLOWED` (405, Allow header); `UNSUPPORTED_MEDIA_TYPE` (415). The existing 4096-byte body limit maps oversized requests to 400 INVALID_JSON. Do not invent 413 behavior or new endpoints without an explicit documented change and tests. `GET /healthz` returns `{ "status": "ok" }`, liveness only. Keep percentage as a/100, not contextual financial percentage; Go math.Pow convention 0^0=1; negative sqrt and nonfinite results rejected. IEEE 754 float64 is appropriate for this general calculator, not exact financial calculations.

Typed API client: binary vs unary discriminated payload; validate input before network calls; validate response object and finite numeric result at runtime (TS types alone are insufficient). Handle success zero; HTTP non-2xx with valid error envelope; non-JSON error; invalid/malformed 200; network failure; timeout (e.g. 10s, document actual value); cancellation. Distinguish user cancellation from failure. Never show raw internal stack traces, HTML or sensitive details. No automatic retry loop; user can retry/re-enter. Abort or invalidate requests on reset/unmount; stale responses cannot affect current state. Use Vite dev proxy for `/api` and `/healthz` to `http://127.0.0.1:8080` (optional server-side env override documented). No client-side localhost URL, wildcard CORS or API secrets. If adding Docker, use same-origin reverse proxy routing to service name, not browser-to-container hostname. Keep local run path independent of Docker.

## 4. Calculator behavior — deterministic acceptance contract

Use immediate execution, not algebraic expression precedence. Model input buffer, stored first operand, pending binary operator, result/error/pending phase, and request identity explicitly; use the smallest readable reducer/controller design. Do not let DOM rendering or async closures become the source of arithmetic state. Preserve full numeric result separately from rounded display text.

Required behavior (implement and test):

| Interaction | Expected behavior |
|---|---|
| Initial / AC | `0`, no pending operator, no error; clear cancels/invalidate pending work |
| Digits | Replace initial zero, then append; digit after final result starts a new entry |
| Decimal | First decimal becomes `0.`; ignore second decimal in current input |
| Sign toggle | Edit sign of input; zero or transient `-0` is safe; never emit invalid JSON |
| Backspace | Remove last entered character, normalize empty or bare minus to `0`; on final result start a safe editable entry or no-op (document choice) |
| Select binary operator | Store current finite operand; wait for second; selecting another operator before second operand replaces pending operator without network request |
| Equals with both operands | Send exactly one API request with full operands; show returned result; clear pending operator |
| Equals with missing second operand or no operator | No API call; no implicit repeated operand; repeated equals after result is no-op |
| Chaining | `2 + 3 × 4 =` yields 20: evaluate 2+3 through API before storing multiply; use actual returned value |
| Unary | sqrt/% call API on active entered operand or previous result; if second operand entered during pending binary operation, update only that operand and preserve pending binary operation; if waiting for second with no entry, no-op |
| After unary result | Result may be used for further operation; new digit starts fresh entry (or fresh second operand if binary op still pending) |
| Error | Visible plain-English message and accessible announcement; clear or new digit resets to valid usable state |
| Pending request | Prevent duplicate/conflicting clicks and keyboard actions; keep AC usable, show accessible loading state; avoid stale overwrite after AC or unmount |

Key examples: `2+3=5`, `2−5=−3`, `0×3=0`, `8÷0` error, sqrt(-1) error, `2^3=8`, `25%=0.25`, `10 + 25 % = 10.25`, `2 + × 3 = 6`, `0.1+0.2` rendered approximately 0.3 with raw result retained. For sign toggle on a result, treat as input sign editing rather than an arithmetic endpoint; keep state and subsequent payload consistent. Bound typed digit length to a reasonable documented limit (e.g. 15 significant digits), permit scientific notation in output when needed; never truncate a result silently for future math. Reject nonfinite converted values. Avoid duplicate leading zeros and negative zero in output. Preserve accessible full displayed value or allow overflow without breaking layout.

Keyboard: digits, decimal point, `+`, `-`, `*`, `/`, `^`, `%`, `Enter`/`=`, `Backspace`, `Escape`/clear; optional sign and sqrt keys only if documented. Respect default browser shortcuts and unrelated interactive elements, modifier keys and native button activation. Avoid handling Enter/Space twice when a keypad button is focused; use standard button semantics. Do not globally intercept unrelated typing. Keyboard and click should use the same action path. Document shortcuts and chosen edge-case semantics in README. No need to build arbitrary expression parser, memory functions or repeated-equals feature.

## 5. Design direction — original premium retro-futurist device

Implement `docs/DESIGN.md`, inspired by the owner's four references: monochrome handheld LCD and pixel grid, classic Macintosh calculator geometry, retro radio control panels, and black/white vintage window styling. Do not copy screens, logos or third-party assets. Do not use Sezzle logo or claim official affiliation. The visual identity should look like a refined physical calculator with a modern polished/chrome shell, restrained mirrored highlights on bezel/glass, readable olive LCD and tactile keys — not a generic SaaS dashboard, a fake desktop OS or a busy neon cyberpunk page.

Use a centered, responsive single-device composition. Suggested desktop device width 340–420 CSS px, fluid max-width with safe viewport padding. A four-column grid can use `AC`, backspace, sqrt, `%`; `7 8 9 ÷`; `4 5 6 ×`; `1 2 3 −`; `± 0 . +`; `xʸ` and a spanning equals button. Adapt grid without overlaps, clipped text or duplicate equals. Clear distinctions between digits/operators/primary action via shape, color and labels. Display uses a small expression/status line, right-aligned result with tabular/monospace numerals, visible error state and a subtle pixel texture under readable content. Reserve space for status and avoid layout jumps on long errors/results.

Use CSS variables and CSS Modules; base suggested palette:
- graphite background `#171A19`, device `#303634`, chrome highlight `#C6CDCA`;
- LCD `#B8C49A`, LCD ink `#243322`;
- key `#E6E9E1`, key ink `#222824`;
- operator `#53634D`, operator ink `#FFFFFF`;
- equals `#C7D6A8`, ink `#18221A`.

Adjust shades if contrast requires. CSS-only fine grid/scanline pattern, subtle gradients and inset/exterior shadows; overlays `pointer-events: none`. Reflections should suggest material, not reflect/mirror text, distort numbers or compete with controls. Use system sans and monospace stacks; no external network fonts. Avoid oversized branding, visual clutter, expensive effects, intrusive motion or sound. Keep transition duration modest and honor `prefers-reduced-motion`. Provide hover, active, focus-visible, disabled and loading states.

Accessibility baseline: semantic `<button type="button">`, meaningful accessible names (e.g. Multiply, Square root, Clear), logical tab order, visible focus, accessible error/status live region with restrained announcements, keyboard-only operability, non-color error cues and adequate contrast (target WCAG AA, don't claim conformance without audit). Prefer 44px minimum touch controls. Verify at widths 360 and 1280px (320px if practical); no horizontal page overflow, controls not clipped, long numeric output/error usable, no overlay intercepting input. Use real browser screenshots only when browser available, sanitized and free of private data. Don't claim visual approval or accessibility certification from source inspection.

## 6. Implementation order — minimize Codex usage

A. Preflight and contract verification (do not regenerate backend). B. Scaffold compatible frontend and create API client + calculator state. C. Build functional keypad, display, keyboard and integrated UX; keep essential visual styling during implementation. D. Add tests and fix observed failures. E. Run real API/proxy/browser checks, refine design and error states. F. Finalize README, coverage and AI disclosure; add Docker/CI only if remaining effort allows. G. Review diff, commit, push feature branch and open review PR where authorized. Do not stop after A or B to ask for routine approval. Prefer one focused pass, followed by a targeted fix only if a failing check warrants it. Avoid dependency churn or repeatedly reading large unrelated files. Maintain a short checklist/checkpoint for handoff; don't spend more effort writing process docs than implementation.

## 7. Verification matrix and reproducibility

Backend: retain existing arithmetic and httptest table-driven tests. Verify all seven operations, zero/negative results, missing operands, unary with unexpected b, malformed/unknown/trailing JSON, incorrect content type, invalid methods, health, size limit, divide-by-zero, negative sqrt and nonfinite power/overflow. Only add cases for actual gaps or changes. Run final `gofmt -l .` (format targeted files if needed), `go test -race ./...`, `go test -coverprofile=coverage.out ./...`, `go tool cover -func=coverage.out`, `go vet ./...`, `go build ./...`. Record actual scenario/test counts with method of counting; do not confuse subtests and packages. Preserve scope-specific coverage. Optional HTML generation `go tool cover -html=coverage.out -o coverage.html` (ignore generated files).

Frontend: define reproducible package scripts `dev`, `build`, `lint`, `typecheck`, `test` (non-watch), `test:coverage` (non-watch), `format:check` or clearly equivalent names. Use matching Vitest/coverage provider. Initial `npm install` may be necessary to create lockfile, then validate `npm ci` if feasible; never edit lockfile by hand. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm test`, `npm run test:coverage`, `npm run build` (adapt commands if actual names differ and document). No disabling TS strictness, lint rules or tests merely to pass.

Meaningful frontend tests (not necessarily one test per bullet; table-driven grouping welcome):
- Client serializes all operation types correctly, omits b for unary, accepts 0, preserves finite numbers; rejects malformed successful response, invalid/non-JSON error, network failure, timeout/abort as applicable.
- Real rendered component tests using accessible queries and user-event: initial state, all four basic operations, optional power/sqrt/percentage, sign/decimal/backspace, operator replacement, equals without second operand, chained calculation with API-returned result, unary while binary second operand pending, result-to-new-entry, raw precision retention, keyboard input, duplicate-request prevention, loading/disabled states, error display and recovery, clear while pending and late response ignored. Mock fetch at transport boundary (not calculator logic). Use real timers or deterministic controlled promises as appropriate; avoid flaky sleeps. Test names should describe behavior, not internal implementation detail.
- Explicitly document float precision expectations and use tolerances where appropriate. No artificial tests to achieve arbitrary numeric coverage. Report statement/branch/function/line metrics as available and actual test count; prioritize meaningful rules and transport behavior. Configure coverage to include relevant source, not just imported files. Keep raw report reproducible and optionally archive in CI; include real compact coverage report in repo (e.g. `docs/VERIFICATION.md`) with commands, version/date, scope and results. Exclude raw build artifacts and temporary coverage HTML from Git.

Real integration (unit mocks do not satisfy this): start the actual Go server and Vite dev server on free local ports using normal commands; capture PID and stop only processes created by this task. Send requests directly to Go and through Vite proxy: health, add, multiply, sqrt, division by zero; check status, JSON shape and result/error, not just exit code or 200. If browser automation available, test actual UI against real Go server for basic/optional operations, error recovery, keyboard and responsive layouts; verify network requests are genuinely issued and inspect console for runtime errors. Record browser/tool/version, viewport, checks and screenshot path if captured. If browser unavailable, explicitly mark browser/visual integration UNVERIFIED; real HTTP proxy test is separate evidence. Never fabricate screenshots, test output or coverage. Keep integration test scripts simple and dependency-free where feasible; do not add large E2E infrastructure solely to satisfy optional automation.

## 8. Optional Docker and CI after mandatory gates

If time allows, create separate multi-stage Dockerfiles for Go and frontend, `compose.yaml`, `.dockerignore` files and minimal static reverse proxy config. Build frontend static assets and serve them from proxy; forward `/api/` and `/healthz` to `backend:8080` with paths preserved. Use compatible pinned version tags, avoid embedding secrets/build context bloat, least privilege/non-root where practical. Publish only frontend port (document exact port), do not expose backend unnecessarily. No dev Vite server as production container. Health check if simple; do not invent healthy dependency status. Verify `docker compose config`, `docker compose up --build -d`, real HTTP through frontend, `docker compose ps` and `docker compose down` for only this project's resources if available. Never prune/delete unrelated images, containers or volumes. If Docker absent, report untested; local non-Docker commands must work.

GitHub Actions: workflow on push/PR, `permissions: contents: read`, separate backend/frontend jobs, checkout and setup actions with reviewed stable pinned versions, cache keyed by actual lockfiles/module config as appropriate, working directories correct. Do not require go.sum if no external Go dependencies and it does not exist. Run matching commands from section 7, optional artifacts for coverage. No deploy, external paid tools or secret requirements. CI status only PASS if actual run on exact commit observed; otherwise PENDING/UNVERIFIED, even if local tests green. If Actions permissions block workflow push, preserve local work and report exact limitation.

## 9. Documentation, disclosure and reviewability

README in clear English: what the app does; screenshots only if actually captured and licensed; stack/prerequisites with tested versions; clean clone setup, two-terminal execution with correct ports, optional Docker instructions matching files, usage and keyboard shortcuts, API examples (success, unary, error), commands for lint/typecheck/tests/coverage/build; architecture rationale, immediate-execution semantics, percent definition and float64 precision caveat; actual coverage and test evidence links, optional features and known limitations. Explain the backend as arithmetic authority. Link `docs/API.md`, `docs/DESIGN.md`, `AI_PROMPTS.md`, verification report. Do not duplicate large docs. Avoid any claim of financial-grade precision, formal production/security certification or official affiliation. No hosting required.

`AI_PROMPTS.md`: preserve actual earlier user prompts and prior ChatGPT contributions. Append exact launch instruction and link to this exact version of the execution contract (verbatim file is a valid linked record), identify Codex tool, tasks, real outcomes and verification. Record follow-up prompts exactly, mark prepared vs actually used. Do not claim candidate manually wrote AI-generated code, invent human validations, omit AI assistance, or expose credentials. If a secret appears, redact only that secret and mark redaction. Keep exact original-language prompts; English explanatory prose. Do not include unrelated personal conversations. Document candidate decisions/review only when evidenced.

`docs/CHECKPOINT.md`: date/time if available, phase, actual branch and commit context (do not fabricate self-referential commit hash), changes, commands/results, measured coverage, observed integration/visual/Docker/CI evidence, blockers, known limitations, remaining steps. Clearly distinguish historic baseline from current evidence. If time/effort not measured, state not measured. No final completion claim before mandatory checks and owner review. Avoid duplicating verification report; link it. `AGENTS.md` remains persistent engineering rules; change only if a documented conflict needs reconciliation. Keep private references and assessment links out of Git.

## 10. Release-readiness gates and Git handoff

Before committing, inspect `git status`, `git diff --check`, staged/untracked file list and complete relevant diff. Look for accidental secrets/personal info, private links, third-party reference images, build artifacts, unused deps/code, hardcoded API host, missing lockfile, invalid setup instructions, unhandled errors and broken mobile layout. Never disclose any discovered secret; remove it from intended changes and report safely. No generated `node_modules`, dist, binaries, temporary logs, raw coverage directories or environment files. Update `.gitignore` as needed. Review dependencies and use only justified additions; if audit available, record actual result, don't apply force fixes or claim security based only on a scanner.

Gate checklist (use PASS, FAIL, BLOCKED, NOT RUN, DEFERRED or PENDING; never mark a nonexecuted check PASS):
- P0 API/basic ops through real backend, typed React UI, validation/errors, mobile responsiveness, tests both layers, measured coverage report, build/setup, README and AI prompt disclosure.
- P1 optional operations, keyboard, visual direction and accessibility basics.
- Verification: backend tests/race/vet/build; frontend lint/typecheck/test/coverage/build; direct HTTP and Vite proxy; real browser desktop/mobile (state limitation if unavailable); no duplicate or stale result bug.
- P2 Docker and CI: independent statuses; optional work never masks P0 failures.
- Repository: reviewed diff, reproducible lockfile, documentation consistent, no private data, actual branch/commit, reviewer access pending candidate decision.

Commit reviewable changes using semantic English messages (e.g. `feat: implement calculator client and API integration`, `test: cover calculator behavior and transport`, `chore: add verification and container workflow`). Group naturally, no artificial commits or rewritten timestamps. Push only `feat/calculator-mvp` if remote permission exists. Open review PR targeting actual default branch if available and explicitly authorized by launch instruction; include scope, verification evidence, known limitations, actual AI disclosure and checklist. Do NOT merge, publish repository, change visibility, deploy, submit assessment or contact recruiter. If push/PR unavailable, preserve local commits and report exact manual next commands. Never push secrets or overwrite unrelated remote changes. The candidate reviews before merge/submission and decides recruiter access.

## 11. Final response — factual engineering handoff

Provide a concise report in English (candidate discussion may be Portuguese):
1. Overall status: READY FOR REVIEW / BLOCKED / PARTIAL; not submitted.
2. Actual branch, commit hashes, remote push status and PR URL if created; working tree state.
3. Required/optional deliverables checklist and changed files by responsibility, key technical choices and deviations.
4. Actual command-by-command validation summary, test counts, coverage by layer/scope, failures and fixes; link evidence report. Don't repeat baseline numbers as final unless rerun.
5. Separate actual direct HTTP, proxy, browser visual/accessibility, Docker and CI statuses with evidence; if no screenshot or browser, state it.
6. Known limitations, remaining work, unmeasured effort if applicable; concise reviewer run instructions and next exact action for candidate.

Start now. Read the baseline, implement the MVP, verify it, document real evidence and leave a reviewable branch. Do not wait for routine approval between phases. Preserve owner control over merge and delivery.
