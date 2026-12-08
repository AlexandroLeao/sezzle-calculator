# Release review — SZ-07

**Status:** technical implementation complete; owner approved the project on December 8, 2026. Reviewer source access and assessment submission remain pending.

## Requirements traceability

| Requirement | Evidence |
| --- | --- |
| React, TypeScript preferred | frontend/src/App.tsx, frontend/package.json |
| Backend microservice, Go preferred | backend/cmd/api/main.go |
| REST, JSON, validation and error handling | backend/internal/httpapi; [API](API.md) |
| Four required and three optional operations | backend/internal/calculator; keypad; hosted smoke |
| Intuitive responsive UI | CSS Modules; six browser viewports |
| Clean and testable code | separate state, HTTP client, handlers and engine |
| Unit tests and coverage | [Verification](VERIFICATION.md) |
| Setup, API examples, rationale | [README](../README.md), [Design](DESIGN.md) |
| Optional Dockerfile | root Dockerfile, Compose, hosted-image CI |
| Git repository and AI prompts | main; [AI disclosure](../AI_PROMPTS.md) |
| Share repository link | Pending reviewer access and actual submission |

## Critical findings

- No blocking implementation defect identified in the inspected scope; do not expand features. Stateless API, bounded JSON input, finite operands/results, cancellation, safe errors, same-origin requests and non-root hosted container are appropriate for this brief.
- Main application commit `8e485125b043e93a085ff712790ce96aa16edca2` passed CI (48127801100). The 52 Go named subtests and 30 frontend tests are supplemented by actual HTTP and browser checks. The entrypoint is not unit-covered. Manual screen-reader testing and comprehensive security/secret-history scans are not claimed. Tree inspection found no obvious tracked credentials or generated build outputs. npm reported zero known vulnerabilities at that run.
- Deliberate limits: float64 rather than financial-grade decimal arithmetic; sequential evaluation, not expression precedence; percentage means divide by 100; no persistence; scrolling on very short/zoomed viewports; 10-second client timeout. Original Compose/axe tests and screenshots are historical, while root image and browser layout CI reflect the final implementation.
- Render deploy dep-dcc4i159el5s73acua80 is live on tested SHA 45cd7f61059a7af146a87217b687c9b083d5f910, merged into main above. Free plan can sleep; source branch remains feat/calculator-mvp and automatic deploy is off. Direct public HTTPS verification in the closing environment failed DNS; platform state and owner approval are observed, not a fresh independent external HTTP test.
- Owner approved the project generally; this does not claim individual manual test results. Active effort was not measured; the suggested 2–4 hours is not represented as an observed duration.

## Delivery gate

The repository remains private. The public demo does not replace source access. Before submitting the repository link, grant access to identified reviewers or explicitly approve public source after considering assessment confidentiality. No source visibility change, invitations or submission made in this audit. No further Codex task required.
