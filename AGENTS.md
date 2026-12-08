# Calculator — engineering instructions

## Authority and scope
- This is a junior software engineer take-home: a React client consuming a Go REST microservice. Correctness, clarity, maintainability and tests outrank extras. Target approximately 2–4 hours of active work; report actual effort honestly, never fabricate timestamps or evidence.
- Required operations: add, subtract, multiply, divide. Approved optional operations: power, square root, percentage. Keyboard support is approved; history/theme switching are deferrable and must not delay required work. No database, authentication, analytics, external APIs, cloud provisioning or additional services.
- Source of truth: `docs/API.md` (contract), `docs/DESIGN.md` (design), `docs/CHECKPOINT.md` (current evidence), `README.md` (reviewer instructions). The initial Go service is implemented and tested; inspect it before making changes. Do not rewrite working code without a demonstrated reason.
- Use React, TypeScript, Vite, CSS Modules, Vitest and React Testing Library; Go standard library, go test and httptest; ESLint, Prettier, npm lockfile; GitHub Actions; Docker/Compose if time allows. Use supported stable versions available in the actual environment, pin reproducible dependency versions, and record prerequisites. Avoid unnecessary libraries, Redux, UI kits, elaborate architecture and speculative abstractions.
- English UI, code, comments, documentation, commits and PRs. Code should be idiomatic, typed, readable and easy for the owner to explain.

## Engineering invariants
- Go is the sole arithmetic authority. All actual calculations, including unary operations and chained calculations, must use the REST API. No eval, local mathematical fallback or fake API results. Frontend handles input, display formatting and UX state only.
- Keep API compatibility with docs/API.md. Change implementation and contract together only when justified. Do not expose stack traces, credentials or private application links. Same-origin Vite proxy in dev and reverse proxy for Docker. No wildcard CORS. Relative browser API URLs, not localhost hardcoded in production bundle.
- Test binary/unary operations, invalid inputs, zero division, negative root, nonfinite results, keyboard input, decimal and sign handling, loading/errors, recovery, stale responses, accessibility and responsive layout. Use mocked fetch in frontend unit tests and actual server smoke checks to prove integration. Unit tests alone do not prove browser integration.
- Keep controls semantic and labeled; keyboard focus visible; support prefers-reduced-motion; mobile target sizes at least 44px where practical. Do not sacrifice contrast to visual styling.
- No secrets, candidate emails, private assessment URLs, personal information or third-party reference images in repository, logs, screenshots or PRs. Use original CSS visuals and licensed assets only. Do not fabricate completion or pass status.

## Git and handoff
- Inspect git status first. Work on a scoped branch `feat/calculator-mvp` (create if absent); do not overwrite existing work. Keep reviewable semantic commits; no force pushes, destructive git operations, uncontrolled merge or deployment. If remote exists and credentials/permission work, push branch and open a PR only if explicitly requested in the task. Do not merge main without Alexandro's approval. No public repository visibility change without his approval.
- Update docs/CHECKPOINT.md at each handoff with exact commands/results, paths, known issues and next action. Keep raw coverage reports reproducible, summarize real results and scope; never claim CI or Docker passed unless executed. Do not chase arbitrary coverage numbers through artificial tests.
- Record each actual AI prompt verbatim or link its exact preserved record, tool and scope in AI_PROMPTS.md or its linked prompt evidence index; clearly label editorial summaries as such, with status and human validation accurately labeled. Never invent prompts, omit substantive AI contribution, or include credentials. If a prompt contains a secret, explicitly redact only the secret. The initial backend was generated and tested by ChatGPT; candidate review is still pending.
- Prioritize mandatory requirements and integration, then optional Docker/CI and visual refinement. If environment blocks dependency installs or checks, continue safe tasks, state exact blocker and do not pretend success. Keep reports concise and factual.

## Owner-authorized SZ-04 demo exception
- One Render Free Web Service for the calculator demonstration is authorized, subject to workspace confirmation and included quota. No database, paid resource, custom domain, other service, repository visibility change or main merge. Preserve local Compose; root Dockerfile is the separate hosted path. Verify exact-head CI and live HTTPS before claiming deployment success. See docs/DEPLOYMENT.md.

## Closing state (SZ-07)
- Implementation and hosting complete; owner approved the project. Earlier pending statuses are historical. See docs/RELEASE.md. Future changes require scoped branches from main, exact-head verification and owner authorization before merge/deploy. Source visibility and assessment submission require separate approval.
