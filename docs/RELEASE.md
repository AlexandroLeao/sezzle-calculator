# Assessment release (historical)

This page preserves the December 8 assessment review. Its submission status is as of that review, not a current recruitment status. The [assessment-ready revision](https://github.com/AlexandroLeao/sezzle-calculator/tree/4dd8c3bd5841e68692bee49c4b287ae05e1c10ef) is also retained on `archive/sezzle-assessment-2026-12-08`. On December 14, the owner authorized the independent CalcCore identity; [PR #7](https://github.com/AlexandroLeao/sezzle-calculator/pull/7) was merged after successful CI. This is a portfolio branding change, not a revision of the original assessment requirements or delivery record.

The owner approved the calculator generally on December 8, 2026, during the SZ-07 closing review. Individual manual acceptance tests and manual screen-reader testing were not recorded. The original technical assessment email was rechecked on December 8: the requirements below cover its requested deliverables, including AI prompt disclosure. The company requests a repository link and submission through its designated assessment form; public hosting and public repository visibility are not mandatory.

| Reference | Revision or status |
| --- | --- |
| Merged application and visual polish | `8e485125b043e93a085ff712790ce96aa16edca2`, [PR #2](https://github.com/AlexandroLeao/sezzle-calculator/pull/2) |
| Main revision audited for SZ-09 | `a41411517943b8962b7cb3b91bca6bbdf1630d71`, same runtime files as the merged application |
| Demo | Public workload checked during SZ-09. The deployment revision and source branch are the last recorded provider settings. [Deployment](DEPLOYMENT.md) |
| Source | [GitHub repository](https://github.com/AlexandroLeao/sezzle-calculator). Verify reviewer access before submission, whether public or access-controlled. |

## Requirement traceability

| Requirement | Evidence |
| --- | --- |
| React frontend and TypeScript | [Calculator UI](../frontend/src/App.tsx) and [package manifest](../frontend/package.json) |
| Go REST API, JSON validation and errors | [API contract](API.md) and [HTTP handler](../backend/internal/httpapi/httpapi.go) |
| Required and optional operations | [Arithmetic engine](../backend/internal/calculator/calculator.go) and [HTTP smoke](../scripts/hosted-smoke.mjs) |
| Responsive and keyboard-operable interface | [Design](DESIGN.md) and [browser checks](../scripts/layout-smoke.mjs) |
| Testable state, transport and engine | [State transitions](../frontend/src/calculator.ts), [HTTP client](../frontend/src/api.ts) and [verification](VERIFICATION.md) |
| Setup and sample API call | [README](../README.md) |
| Optional Docker and automated verification | [Root Dockerfile](../Dockerfile), [Compose](../compose.yaml) and [workflow](../.github/workflows/verify.yml) |
| AI disclosure and prompt evidence | [AI collaboration record](../AI_PROMPTS.md) |

Before submitting, confirm that reviewers can open the repository without an access error, and try the hosted calculator. Submit the repository URL through the assessment form provided by the recruiter. The public demo is supplementary. The assessment has not been submitted as of this review. The owner authorized documentation changes; publication and submission remain separate owner-controlled actions. [SZ-09 finalization authorization](SZ-09-finalization.md) · [Verification](VERIFICATION.md)
