# CALCULATOR — ENGINEERING DOCUMENTATION QUALITY AUDIT & CONSOLIDATION

## Task SZ-09 — Documentation Engineering and Repository Quality

### 1. Role and mission

Act as a senior software engineer and technical documentation reviewer responsible for improving the quality, accuracy, maintainability, consistency and reviewer experience of the Calculator repository.

Perform a complete repository documentation audit and implement the necessary corrections. Do not stop at recommendations or planning.

The objective is to deliver concise, accurate, modern and professionally structured documentation consistent with real-world software engineering practices, while preserving the existing working application, architecture, verified evidence and historical records.

This is a documentation-focused maintenance task, not a new application implementation.

### 2. Repository context

- Repository: `AlexandroLeao/sezzle-calculator`
- Base branch: `main`
- Previously reviewed commit: `a41411517943b8962b7cb3b91bca6bbdf1630d71`
- Suggested working branch: `docs/engineering-documentation-refinement`
- Frontend: React, TypeScript, Vite and CSS Modules.
- Backend: Go standard library and REST/JSON.
- Verification: Go testing, httptest, Vitest, React Testing Library, HTTP smoke tests and Chromium browser checks.
- Delivery: Docker, Docker Compose, GitHub Actions and an existing Render demonstration service.

The reviewed commit is a reference point, not an instruction to revert newer work. Inspect the actual repository HEAD before making changes.

The project has already been implemented, reviewed, merged and generally approved by its owner.

Preserve the existing product scope.

### 3. Engineering authority and constraints

Follow these mandatory constraints:

- Preserve working application behavior.
- Preserve the public API contract unless a verified discrepancy requires documentation clarification.
- Do not introduce new features.
- Do not redesign the interface.
- Do not refactor application code merely for stylistic preferences.
- Do not add runtime dependencies.
- Do not upgrade dependencies as part of this documentation task.
- Do not change Docker, CI or hosting configuration without a demonstrated requirement and separate authorization.
- Do not create cloud resources, modify billing, deploy the application or change repository visibility.
- Do not merge into main.
- Do not rewrite Git history.
- Do not discard existing owner changes.
- Do not fabricate test results, human contributions, prompt records, screenshots or deployment evidence.

If a genuine application defect is discovered, reproduce it where possible and report it separately. Do not silently expand this task into application maintenance.

Use professional English for all repository-facing documentation, commit messages and pull request descriptions.

### 4. Phase A — Repository discovery and baseline verification

Inspect:

- Current Git branch, HEAD, working tree and recent commits.
- All tracked Markdown files.
- Documentation directories and image assets.
- Historical implementation prompts and evidence.
- Frontend and backend source code.
- Unit and integration tests.
- Package manifests and lockfile.
- Go module configuration.
- Vite configuration.
- Dockerfiles and Compose configuration.
- Nginx configuration.
- GitHub Actions workflows.
- Smoke and browser verification scripts.
- Available release, pull request and CI evidence.

Read AGENTS.md before editing and respect its applicable instructions.

Build an internal documentation inventory identifying:

- Document purpose.
- Intended audience.
- Current versus historical status.
- Authoritative source.
- Duplicated information.
- Incorrect or outdated claims.
- Broken references.
- Missing information.
- Recommended action.

Inspect actual implementation before accepting documentation claims as facts.

Use git status and git diff throughout the task to maintain scope control.

### 5. Documentation quality standard

Apply the relevant principles of:

- GitHub's official README guidance.
- Diátaxis technical documentation principles.
- Single Source of Truth.
- Documentation as Code.
- Clear separation of operational documentation and historical evidence.
- Reproducible engineering verification.
- Progressive disclosure of technical detail.

Reference material:

- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- https://diataxis.fr/
- https://github.com/prettier/prettier
- https://github.com/psf/requests
- https://gds-way.digital.cabinet-office.gov.uk/manuals/readme-guidance.html

Use these sources as editorial and structural references, not as templates to copy verbatim.

Scale the documentation to the actual size and complexity of this application.

Prefer:

- Clear technical language.
- Short paragraphs.
- Descriptive headings.
- Consistent terminology.
- Working examples.
- Relative repository links.
- Factual statements backed by implementation or verified evidence.
- Simple navigation.
- Minimal duplication.

Avoid:

- Marketing language.
- Artificial enterprise terminology.
- Decorative badges and excessive visual elements.
- Repetitive summaries.
- Empty documentation sections.
- Speculative architecture.
- Unnecessary documentation files.
- Claims of production readiness or certification without evidence.
- Conversational transcripts in reviewer-facing technical guides.

Do not add complexity merely to satisfy a documentation framework.

### 6. Phase B — Correct known documentation findings

Validate the following previously identified findings against the current repository before applying corrections.

#### ENG-DOC-001 — Outdated AGENTS.md instructions

Remove or explicitly supersede MVP-specific instructions that are no longer applicable.

Resolve contradictory statements concerning candidate acceptance, implementation status and the original feature branch.

Maintain a concise set of permanent engineering instructions covering:

- Project scope.
- Architecture invariants.
- Coding conventions.
- Testing requirements.
- Documentation maintenance.
- Git workflow.
- Security and privacy.
- AI transparency.
- Authorization boundaries.

Do not weaken existing safety or ownership rules.

Preserve historical implementation instructions in their original evidence records.

#### ENG-DOC-002 — Historical checkpoint mixed with current state

Ensure docs/CHECKPOINT.md cannot be mistaken for an active implementation plan.

Preserve historical milestones, exact commands, commit references and recorded results.

Either clearly classify the document as historical or relocate it to a minimal archive structure if doing so improves organization.

If relocating files, update every affected link and reference. Preserve immutable references where necessary.

Do not add another duplicated project-status report.

#### ENG-DOC-003 — Deployment documentation inconsistency

Consolidate docs/DEPLOYMENT.md into a practical operational guide.

Clearly distinguish:

- Native development.
- Local Docker Compose.
- Single-service hosted image.
- Existing Render demonstration deployment.
- Verified configuration.
- Historical deployment records.
- Unverified infrastructure settings.

The previous release record identifies a manual Render deployment from feat/calculator-mvp.

Verify this fact if authorized read-only access is available.

If it cannot be verified, label it as the last recorded configuration.

Recommend alignment with main for future application deployments, but do not modify the actual service or deployment branch.

Remove obsolete provisioning instructions from the current operational workflow or classify them as historical.

Document that documentation-only changes do not require redeployment when the runtime code is unchanged.

#### ENG-DOC-004 — Design documentation still written as a proposal

Update docs/DESIGN.md to describe the actual implemented system.

Cover only meaningful architectural and design decisions, including:

- Separation of frontend and backend responsibilities.
- Arithmetic authority in Go.
- Calculator state transitions.
- Typed HTTP client.
- Asynchronous request management and cancellation.
- Stateless service architecture.
- Same-origin communication.
- Native and containerized delivery paths.
- Original retro-futuristic visual design.
- Responsive layout.
- Accessibility-related implementation decisions.
- Known numerical and operational limitations.

Inspect actual CSS values and implementation before documenting design tokens.

Clearly distinguish original design intent from current implemented behavior.

Avoid speculative features and unnecessary architecture diagrams.

#### ENG-DOC-005 — Outdated visual assets

Inspect the existing screenshots.

If browser tooling and a real working application are available, capture new screenshots representing the current implementation:

- Desktop: approximately 1280 × 900.
- Mobile: approximately 360 × 740.

Capture the actual rendered application rather than a generated mockup.

Ensure that screenshots reflect the current layout, keypad and absence of the old visible keyboard legend.

Verify favicon delivery separately.

Use optimized image files and descriptive names.

Preserve existing historical screenshots where required by prior evidence.

Update README references to the current screenshots.

If screenshot generation is blocked, retain the historical label and report the blocker. Never describe old or fabricated screenshots as current.

#### ENG-DOC-006 — Duplicated verification results

Make docs/VERIFICATION.md the authoritative source for detailed verification evidence.

Organize the document with the most recent verified application results first.

Distinguish:

- Historical baseline measurements.
- Release measurements.
- Newly executed checks.
- Current commit CI status.
- Unit tests.
- Real HTTP integration tests.
- Browser checks.
- Docker image verification.
- Manual validation.
- Unverified checks.

Do not combine historical and current coverage figures without identifying the corresponding commits.

Preserve raw historical evidence.

Keep only a concise verification summary and link in README.md.

Use RELEASE.md for acceptance and requirement traceability rather than repeating complete coverage tables.

#### ENG-DOC-007 — Deployment source and release status

Verify consistency between the current source revision, reviewed application revision and last recorded deployed revision.

A documentation-only commit is not necessarily the deployed runtime revision.

Do not claim that the latest Git commit has been deployed unless verified.

Clearly document repository privacy, reviewer-access requirements and submission status.

Do not claim that reviewer access or assessment submission has occurred without evidence.

#### ENG-DOC-008 — AI transparency and prompt evidence

Review AI_PROMPTS.md and docs/AI_PROMPT_RECORD.md.

Preserve the existing distinction between:

- Actual executed prompts.
- Exact execution specifications.
- Editorial summaries.
- Candidate direction and approvals.
- ChatGPT-generated work.
- Codex implementation.
- Image generation.
- Proposed but unexecuted tasks.

Keep docs/CODEX_PROMPT_01.md and docs/SZ-01-launch.md unchanged as exact historical execution evidence.

Preserve the original historical disclosure reference and raw backend coverage evidence.

Do not retroactively rewrite previous prompts.

Record this documentation task as a separate Codex maintenance execution, not another full-stack implementation task.

Preserve this exact prompt or link to a verifiable exact record according to the repository's AI disclosure policy.

Accurately describe the work performed and its verification status.

Do not attribute AI-generated implementation to independent human authorship.

Do not claim manual approval of this new task before it occurs.

#### ENG-DOC-009 — API contract precision

Review docs/API.md against:

- backend/internal/calculator/calculator.go
- backend/internal/httpapi/httpapi.go
- backend/internal/webui/webui.go
- backend/cmd/api/main.go
- Relevant automated tests.
- frontend/src/api.ts
- frontend/src/calculator.ts

Verify:

- Supported endpoints and HTTP methods.
- Request and response schemas.
- Required operands.
- Unary and binary operations.
- Null and omitted fields.
- Request body size limit.
- Content-Type handling.
- Error codes and HTTP statuses.
- Unknown fields and trailing JSON.
- Finite-number requirements.
- Floating-point behavior.
- Division by zero.
- Negative square roots.
- Power and percentage semantics.
- Static hosting behavior.

Document the actual handling of malformed or out-of-range JSON numbers separately from mathematical domain errors.

Do not claim stricter JSON parsing behavior than the implementation provides.

Clarify that frontend sign editing and display formatting are presentation concerns, while the seven supported arithmetic operations are performed by the backend.

Do not change valid API behavior to match an inaccurate documentation statement.

#### ENG-DOC-010 — Verification command accuracy

Ensure documented development commands match actual scripts and CI.

For Go formatting verification, use a command that fails when unformatted Go files exist, such as:

`test -z "$(gofmt -l .)"`

Distinguish commands executed from the repository root, backend directory and frontend directory.

Identify POSIX-specific shell syntax where applicable.

Verify runtime prerequisites against go.mod, package.json, Dockerfiles and GitHub Actions.

Distinguish minimum supported or declared versions from exact versions used in verification.

### 7. Phase C — Rewrite README.md

Create a concise, modern, reviewer-oriented README.

It must answer:

1. What is this application?
2. What does it do?
3. How can someone try it?
4. How can a developer run it locally?
5. How is it architected?
6. How can it be tested?
7. Where is the detailed documentation?

Use the following structure as a guideline:

- Project title and concise description.
- Live demonstration link, with relevant hosting limitations.
- Current screenshot, if verified.
- Main features.
- Getting started.
- Docker Compose quick start.
- Native development quick start.
- Architecture and design rationale.
- One representative API example.
- Testing and verification.
- Documentation links and AI disclosure.

Preserve any setup, API, architecture rationale or coverage information required by the original assessment.

Maintain a short, useful keyboard or usage summary. Move extensive interaction semantics to a dedicated usage guide only if this meaningfully reduces duplication.

The README should retain sufficient information for a reviewer to evaluate and execute the application without reading every supporting document.

Do not repeat complete error-code tables, historical coverage reports, release chronologies, implementation prompts or deployment logs.

Aim for approximately 80–120 lines as a flexible editorial target.

Do not sacrifice required technical information to meet a line count.

Do not add a license, contribution policy or open-source claims without authorization.

If using a CI badge, ensure it points to the real workflow and is appropriate for repository access restrictions.

### 8. Phase D — Consolidate documentation architecture

Apply a pragmatic Single Source of Truth model:

- README.md: overview and getting started.
- AGENTS.md: permanent engineering instructions.
- AI_PROMPTS.md: primary AI collaboration disclosure.
- docs/API.md: authoritative REST contract.
- docs/DESIGN.md: implemented architecture and design rationale.
- docs/VERIFICATION.md: test procedures and measured evidence.
- docs/DEPLOYMENT.md: operational and hosting guidance.
- docs/RELEASE.md: requirement traceability, acceptance and delivery status.
- docs/AI_PROMPT_RECORD.md: original prompt evidence index.
- docs/USAGE.md: detailed calculator behavior and keyboard controls, only if justified.

Historical reviews and checkpoints may remain at their existing paths with explicit historical classification or move into a minimal docs/archive/ directory.

Choose the smallest structural change that improves clarity and maintainability.

Do not create duplicate documents or empty directory hierarchies.

Do not delete original evidence to achieve a cleaner appearance.

Preserve historical prompt content byte-for-byte wherever possible.

### 9. Phase E — Cross-document consistency verification

After editing, audit all active documentation again.

Verify consistency for:

- Project name.
- Technology stack.
- Runtime versions.
- Local URLs and ports.
- API routes and operations.
- Error codes.
- Calculator behavior.
- Keyboard controls.
- Numerical limitations.
- Docker and Compose commands.
- CI configuration.
- Test counts and coverage.
- Deployment status.
- Repository visibility.
- Owner approval.
- AI contribution records.
- Current versus historical information.

Validate relative Markdown links, image paths and internal anchors.

Check for unresolved references introduced by file moves.

Distinguish inaccessible private links and network failures from confirmed broken links.

Ensure Markdown renders correctly on GitHub.

Ensure headings are consistent, code blocks have appropriate language identifiers and tables remain readable.

Do not add dependencies solely to perform documentation validation if existing or temporary tooling is sufficient.

### 10. Phase F — Engineering validation

Execute the applicable existing verification matrix.

Backend, from backend/:

- `test -z "$(gofmt -l .)"`
- `go test -count=1 -race ./...`
- `go test -count=1 -coverprofile=coverage.out ./...`
- `go tool cover -func=coverage.out`
- `go vet ./...`
- `go build ./...`

Frontend, from frontend/:

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm run format:check`
- `npm test`
- `npm run test:coverage`
- `npm run build`

Where supported, verify:

- Native Go and Vite integration.
- The documented Docker Compose quick start.
- Local HTTP smoke tests.
- The existing single-service Docker image.
- Hosted-image smoke tests.
- Existing browser layout checks.
- Current screenshot capture.

Use the actual repository scripts and their documented prerequisites.

Ensure temporary containers, servers and generated verification artifacts are cleaned up safely.

Do not commit node_modules, coverage output, temporary binaries, logs, credentials or unrelated generated files.

Do not claim verification success for commands that were not executed.

If the environment blocks any check, report the exact command, blocker and verification status.

Do not modify working application code merely to work around an environment limitation.

### 11. Acceptance criteria — Definition of Done

The task is complete when:

- All active documentation has been reviewed against the actual implementation.
- Confirmed documentation inconsistencies have been corrected.
- Outdated operational instructions have been removed or clearly classified as historical.
- The README is concise, modern, accurate and reviewer-friendly.
- Required assessment information remains accessible.
- Detailed information has a clear authoritative source.
- Unnecessary duplication has been eliminated.
- AGENTS.md contains consistent permanent engineering instructions.
- Historical prompts and evidence remain intact.
- AI contributions and the current maintenance task are accurately documented.
- Documentation links and image references are valid.
- Current and historical verification results are distinguishable.
- Deployment claims are supported or explicitly qualified.
- No unauthorized changes to runtime behavior, dependencies or infrastructure have occurred.
- Applicable verification checks have passed or blockers are explicitly reported.
- The final Git diff is scoped and reviewable.
- No secrets or private assessment materials have been introduced.

Do not classify the task as fully verified if a mandatory acceptance criterion remains unresolved.

### 12. Git workflow and delivery

Use a scoped documentation branch from the latest appropriate main revision when the environment supports it.

Suggested branch:

`docs/engineering-documentation-refinement`

Preserve unrelated local changes.

Review the complete final diff and confirm that runtime source files, dependency manifests and lockfiles remain unchanged unless separately authorized.

Run:

- `git status --short`
- `git diff --check`
- `git diff --stat`

Use a concise semantic commit when committing is supported and appropriate:

`docs: consolidate and refine engineering documentation`

Produce a reviewable patch or commit.

If the execution environment provides a pull request workflow, prepare a concise pull request description.

Do not push to main, merge, deploy, publish the repository or change infrastructure.

Remote publication of the branch and pull request creation must follow the user's authorization and the execution environment's capabilities.

### 13. Final engineering handoff

Return a factual report containing:

1. Executive summary.
2. Initial repository state and reviewed commit.
3. Confirmed documentation findings.
4. Finding severity and resolution status.
5. Files changed, moved or created.
6. Justification for each meaningful structural decision.
7. README improvements and before/after size.
8. Duplicate or outdated content eliminated.
9. Historical evidence preserved.
10. AI disclosure updates.
11. Actual verification commands and results.
12. Measured coverage, if freshly executed.
13. Screenshot verification status.
14. Remaining limitations and unresolved issues.
15. Branch and commit information.
16. Pull request information, if applicable.
17. Confirmation that runtime behavior was preserved.
18. Recommended next action.

Classify each check as PASS, FAIL, BLOCKED or NOT RUN.

Classify the overall delivery as:

- READY FOR REVIEW
- PARTIAL
- BLOCKED

Base the classification exclusively on verified evidence.

Execute the documentation audit and consolidation now, making the smallest justified changes necessary to achieve a professional, maintainable and reviewer-ready repository.