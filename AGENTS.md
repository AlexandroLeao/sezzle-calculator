# Calculator engineering instructions

## Scope and architecture

- Maintain the existing calculator and its seven operations. Get owner authorization before expanding product scope, introducing dependencies or changing infrastructure. Persistence, authentication, analytics, external arithmetic APIs and additional services are outside the current scope.
- Go owns arithmetic through the REST API, including unary operations and chained calculations. Keep React responsible for input, display and request state. Use relative browser URLs and same-origin routing. Preserve the [API contract](docs/API.md) and avoid local arithmetic fallbacks or permissive CORS.
- Keep the Go standard-library backend and the React, TypeScript, Vite and CSS Modules frontend simple and typed. Use English for repository-facing code, documentation, commits and pull requests.
- Preserve semantic controls, accessible names, visible keyboard focus, reduced-motion support and usable touch targets.

## Tests and documentation

- Inspect the working tree and reproduce defects before changing behavior. Use focused regression tests for changes to calculation rules, validation, state or transport. Use real HTTP and browser checks when changing routing, packaging or UI.
- Run the applicable commands in [Verification](docs/VERIFICATION.md). Attribute results to the revision and environment tested. Keep generated artifacts out of Git and report missing checks explicitly.
- Update the relevant source of truth when changing behavior. The [README](README.md) is the entry point. Use [API](docs/API.md) for the contract, [Design](docs/DESIGN.md) for rationale, [Deployment](docs/DEPLOYMENT.md) for delivery and [Release](docs/RELEASE.md) for acceptance. Preserve historical evidence and exact prompts.
- Record substantive AI assistance, the tool and scope, and actual prompts verbatim or through exact links in [AI disclosure](AI_PROMPTS.md). Label summaries, proposed work, verified results and human review accurately.

## Git, privacy and authorization

- Work on a scoped branch from the appropriate current base, usually `main`. Preserve existing changes and use reviewable semantic commits. Avoid force pushes, history rewrites and destructive Git operations.
- Push branches and open pull requests only with authorization. Obtain separate owner approval before merging, deploying, provisioning resources, changing service configuration or billing, granting access, changing repository visibility or submitting an assessment. Historical approvals apply to the work they covered.
- Keep credentials, personal data, private preview or recruiting links and private reference assets out of commits, logs, screenshots and pull requests. Use original or appropriately licensed assets. Avoid exposing stack traces or internal details in application errors.
