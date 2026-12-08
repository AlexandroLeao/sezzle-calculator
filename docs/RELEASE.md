# Assessment release

The owner approved the calculator generally on December 8, 2026, during the SZ-07 closing review. This records project acceptance. Individual manual acceptance tests and manual screen-reader testing were not recorded.

| Reference | Revision or status |
| --- | --- |
| Merged application and visual polish | `8e485125b043e93a085ff712790ce96aa16edca2`, [PR #2](https://github.com/AlexandroLeao/sezzle-calculator/pull/2) |
| Main revision audited for SZ-09 | `a41411517943b8962b7cb3b91bca6bbdf1630d71`, same runtime files as the merged application |
| Demo | Public workload checked during SZ-09. The deployment revision and source branch are the last recorded provider settings. [Deployment](DEPLOYMENT.md) |
| Source | Private GitHub repository. Reviewer access and assessment submission remain pending. |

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

Before submitting, the owner should confirm source access for the identified reviewers. The public demo gives reviewers an application to try while source access is handled in GitHub. The owner authorized the SZ-09 documentation merge subject to the delivery checks. This authorization covers the documentation only. [Finalization authorization](SZ-09-finalization.md) · [Verification](VERIFICATION.md)
