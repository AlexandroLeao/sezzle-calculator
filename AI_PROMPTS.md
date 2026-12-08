# AI-assisted engineering — project direction and execution

This record describes how AI tools were used in the Calculator technical assessment. AI assistance was expressly permitted. Alexandro Milhomes Leão directed the scope, selected priorities, authorized implementation and release decisions, reviewed the hosted interface and approved the project. ChatGPT and Codex performed the AI-assisted engineering work described below.

The project briefs in this document are **editorially consolidated English restatements of the candidate's actual instructions**, not verbatim prompts or newly executed tasks. Original prompt records and the exact Codex execution instructions are indexed in [Prompt evidence](docs/AI_PROMPT_RECORD.md).

## 1. Governance and responsibilities

| Role / tool | Responsibility |
| --- | --- |
| Candidate — project direction | Define scope, technical preferences and visual direction; authorize changes; review the delivered experience and approve release |
| ChatGPT — engineering assistance | Requirements analysis, Go baseline, engineering contract, repository setup, independent review, hosting, targeted refinements and documentation |
| Codex — implementation agent | Implement and verify the full-stack MVP, then audit and consolidate repository documentation in a separate maintenance task |
| ChatGPT image generation | Create the candidate-approved pixel-art calculator icon |

Engineering priorities: correctness, clarity, maintainability and testability before optional features; minimal dependencies; reproducible verification; scoped Git changes; accurate reporting; no unnecessary paid infrastructure.

## 2. Project direction and execution record

### Baseline — requirements, architecture and engineering setup

**Directed brief:** Establish a focused delivery workflow using React, TypeScript and Go. Implement the required arithmetic operations through a REST API. Prioritize the original assessment requirements, define a testable architecture, and prepare a detailed execution contract for Codex. Use direct ChatGPT implementation where it avoids unnecessary Codex usage. Create an original retro-futuristic interface inspired by vintage calculator hardware, olive LCD displays and modern restrained metallic finishes.

**Execution:** ChatGPT reviewed the assessment, defined engineering conventions, implemented and tested the initial Go service, documented the API and visual direction, refined the execution contract to v2.0, and imported the verified baseline into the candidate-created private GitHub repository.

**Evidence:** [Engineering rules](AGENTS.md) · [API contract](docs/API.md) · [Visual design](docs/DESIGN.md) · [Historical checkpoint](docs/CHECKPOINT.md)

### SZ-01 — Full-stack MVP

**Directed brief:** Complete the React/TypeScript frontend and integrate the existing Go backend without rewriting working functionality. Implement all seven operations, keyboard controls, responsive layout, validation, error handling, automated tests, coverage and reproducible documentation. Add Docker and CI where feasible. Preserve the approved scope and submit a reviewable pull request.

**Execution:** Codex ran one reported implementation task using the exact launch prompt and its referenced engineering contract. It implemented the frontend, state transitions, typed API client, styling, tests, Compose packaging and CI, then verified real integration and reported results.

**Evidence:** [Exact Codex launch prompt](docs/SZ-01-launch.md) · [Full execution contract](docs/CODEX_PROMPT_01.md) · [PR #1](https://github.com/AlexandroLeao/sezzle-calculator/pull/1) · [Verification](docs/VERIFICATION.md)

### SZ-02 — Independent engineering review

**Directed brief:** Review the delivered code and evidence independently of the implementation agent. Identify reproducible defects, check quality gates and preserve the working architecture. Make only justified corrections and reserve additional Codex usage for substantive blockers.

**Execution:** ChatGPT inspected the source, screenshots and CI logs, recorded findings and clarified pending-request behavior in the README. No blocking code defect was identified in the reviewed scope.

**Evidence:** [Engineering review](docs/REVIEW.md) · [PR #1](https://github.com/AlexandroLeao/sezzle-calculator/pull/1)

### SZ-04 — Hosted demonstration

**Directed brief:** Resolve the inaccessible private preview by preparing a reproducible public demonstration. Preserve the local development workflow and private source repository. Provision one Render Free service only, with explicit workspace approval and no paid resources.

**Execution:** ChatGPT added optional static hosting, a single-service Docker image, routing tests and hosted-image CI. After the candidate confirmed the workspace and authorized provisioning, ChatGPT created the Free service and verified the platform deployment state.

**Evidence:** [Deployment guide](docs/DEPLOYMENT.md) · [Hosted demo](https://sezzle-calculator-oxfr.onrender.com)

### SZ-05 — Responsive height refinement

**Directed brief:** Fit the complete calculator within the available desktop browser height without unnecessary scrolling. Preserve the visual design, all controls and accessibility; allow natural scrolling when the viewport is too short to fit usable controls. Verify regression cases before merging.

**Execution:** ChatGPT implemented compact height-aware CSS and real-browser layout checks. The tested correction was merged with owner authorization and deployed to the existing Render service.

**Evidence:** [PR #1 release evidence](https://github.com/AlexandroLeao/sezzle-calculator/pull/1) · [Verification](docs/VERIFICATION.md)

### SZ-06 — Final visual polish

**Directed brief:** Remove the visible keyboard legend while preserving all keyboard interactions and documenting them in the README. Introduce a minimal pixel-art favicon using the project's olive and graphite palette. Maintain existing layout, API behavior, tests and deployment compatibility.

**Execution:** ChatGPT image generation created the icon. The candidate approved the visual direction and selected the generated asset; ChatGPT optimized it to a 32×32 PNG, integrated it into the application and updated browser and HTTP tests. The approved changes were merged and deployed after CI passed.

**Evidence:** [Favicon](frontend/public/assets/favicon.png) · [PR #2](https://github.com/AlexandroLeao/sezzle-calculator/pull/2) · [Verification](docs/VERIFICATION.md)

### SZ-07 — Release review

**Directed brief:** Audit the final implementation against the assessment, confirm code quality and test evidence, improve reviewer-facing documentation and verify transparent AI attribution. Avoid feature expansion once the agreed requirements are met.

**Execution:** ChatGPT checked the original requirements, main source, test and coverage logs, deployment state and documentation. The candidate approved the project generally and authorized the closing review. The documentation-only release review was merged.

**Evidence:** [PR #3](https://github.com/AlexandroLeao/sezzle-calculator/pull/3) · [Release review](docs/RELEASE.md) · [README](README.md)

### SZ-08 — Editorial refinement of AI disclosure

**Directed brief:** Present the AI collaboration as structured project leadership instructions, with objectives, constraints, execution and evidence. Replace informal conversational excerpts in the primary reviewer document with professional English summaries while retaining access to original prompts.

**Execution:** ChatGPT reorganized this record and created a prompt-evidence index. This is a documentation-only change, not another Codex execution or a modification of the application.

### SZ-09 — Documentation maintenance

Codex audited the repository at `a41411517943b8962b7cb3b91bca6bbdf1630d71`, corrected the active guides against source, preserved the historical artifacts and captured current screenshots from a locally running application. The maintenance work changed documentation and screenshot assets. The owner subsequently authorized Codex to publish and merge SZ-09 once the exact-head checks passed. The same finalization order requires remote main verification and preserves the scope of the documentation maintenance. [Exact finalization authorization](docs/SZ-09-finalization.md) [Exact maintenance prompt](docs/SZ-09-launch.md) · [Verification](docs/VERIFICATION.md)

### Submission-readiness review

The candidate requested a final critical review against the original assessment email and authorized documentation-only corrections for submission readiness. ChatGPT inspected the source, configuration, main CI logs, deployment metadata and public page/health endpoint, checked the available commit diffs for recognizable credential patterns, and reconciled the deliverables against the recruiter's instructions. The exact candidate requests are recorded in [Prompt evidence](docs/AI_PROMPT_RECORD.md#submission-readiness-review). This is review and documentation maintenance, not an additional Codex execution or a claim of independent human implementation.

## 3. Prompt transparency

SZ-01 is the reported Codex full-stack implementation task. Its launch prompt and referenced specification remain unchanged. SZ-09 is a separate, executed documentation maintenance task. ChatGPT was used across multiple stages; image generation was also used. The professional briefs above summarize actual direction and do not imply that these rewritten texts were sent to the tools.

See the [original prompt record and exact execution artifacts](docs/AI_PROMPT_RECORD.md). Proposed contingency prompts are not listed as executed tasks.

## 4. Acceptance and limitations

The candidate provided project direction, release authorization, visual feedback and general acceptance. AI-generated implementation is not presented as independent human authorship. Individual manual acceptance-test results and exact active effort were not measured or asserted. Automated verification and remaining limitations are documented in [Verification](docs/VERIFICATION.md) and [Release review](docs/RELEASE.md).
