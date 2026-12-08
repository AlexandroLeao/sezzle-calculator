# CALCULATOR — FINAL DOCUMENTATION VALIDATION, MERGE & ENGINEERING DELIVERY

## Task SZ-09 — Finalization and Repository Handover

### 1. Engineering mission

Act as a senior software engineer, technical documentation reviewer and release engineer responsible for completing the final documentation maintenance and repository delivery of the Calculator project.

The objective is to leave the repository in a fully updated, consistent, professionally documented, verified and reviewer-ready state on the remote GitHub main branch.

This is an execution and finalization order, not a request for another implementation plan.

Reuse the documentation work already completed. Do not unnecessarily repeat the original audit, regenerate existing deliverables or consume additional resources without a justified engineering reason.

Execute all necessary actions within the authorized scope until the final delivery is completed or a genuine external blocker prevents completion.

### 2. Repository and existing work

- Repository: `AlexandroLeao/sezzle-calculator`
- Target branch: `main`
- Documentation branch: `docs/engineering-documentation-refinement`
- Previously reviewed main commit: `a41411517943b8962b7cb3b91bca6bbdf1630d71`
- Completed local documentation commit: `9290723`
- Project: Calculator
- Frontend: React, TypeScript, Vite and CSS Modules.
- Backend: Go REST API.
- Infrastructure: Docker, Docker Compose, GitHub Actions and the existing Render demonstration service.

The previous SZ-09 execution reported:

- Completed documentation audit and consolidation.
- README reduction from 158 to 94 lines.
- Updated permanent engineering instructions.
- Corrected API documentation.
- Updated architecture and design documentation.
- Consolidated deployment and verification guides.
- Clear separation of historical and current information.
- Updated AI contribution records.
- Preservation of original prompt evidence.
- New desktop and mobile screenshots.
- Successful frontend and backend checks.
- Successful native and hosted HTTP smoke tests.
- Successful browser layout checks.
- Validation of 93 relative links, image paths and anchors.
- Clean local working tree.
- No changes to runtime behavior, dependencies or delivery configuration.

Treat these as previously reported results. Verify their supporting evidence and current repository state before final delivery.

### 3. Explicit owner authorization

The repository owner explicitly authorizes you to:

- Inspect the completed local documentation commit.
- Review and correct any remaining documentation issues.
- Update documentation and verified screenshots where necessary.
- Create justified documentation-only commits.
- Push the completed documentation branch to GitHub.
- Create and update a Pull Request targeting main.
- Execute and inspect relevant verification procedures.
- Resolve documentation-related conflicts safely.
- Correct failures introduced by the documentation changes.
- Verify GitHub Actions on the exact published commit.
- Merge the Pull Request into main once all mandatory acceptance gates are satisfied.
- Verify the resulting main branch and its GitHub Actions status.
- Close the completed Pull Request through the normal merge workflow.
- Remove the temporary documentation branch after a verified successful merge, provided it contains no unrelated or unmerged work.
- Perform all other routine, reversible engineering actions strictly necessary to complete this documentation delivery.

This authorization supersedes the previous SZ-09 restriction requiring separate owner approval before merging the documentation Pull Request.

No additional owner confirmation is required for routine actions within this authorized scope.

### 4. Non-negotiable scope boundaries

The application is already implemented and approved. Preserve its existing functionality and design.

Do not:

- Introduce new product features.
- Rewrite or refactor working application code without separate authorization.
- Change the arithmetic engine.
- Modify valid API behavior.
- Redesign the user interface.
- Introduce new runtime dependencies.
- Upgrade dependencies unnecessarily.
- Modify package manifests or lockfiles as part of editorial maintenance.
- Change repository visibility.
- Add an unauthorized software license.
- Change hosting plans, billing or cloud resources.
- Create new infrastructure.
- Trigger an unnecessary deployment.
- Change the existing Render source branch or automatic deployment configuration.
- Modify branch protection or bypass required GitHub checks.
- Submit the assessment or grant external reviewer access.
- Force-push, rewrite repository history or discard unrelated owner changes.
- Fabricate engineering evidence or approval.

Documentation-only changes do not require redeployment when application runtime files remain unchanged.

If an issue outside this scope is discovered, document it accurately and continue with independent authorized work where possible.

Do not silently expand the project.

### 5. Phase A — Recover and verify completed work

Inspect the current environment and repository state.

Verify:

- Repository identity and configured remote.
- Current branch.
- Current HEAD.
- Working tree status.
- Existing local documentation branch.
- Commit `9290723`.
- Commit ancestry and changes relative to main.
- Whether the branch or commit has already been published.
- Whether an existing Pull Request already exists.
- Whether main has advanced since the original audit.

Use appropriate Git commands, including:

- `git status --short --branch`
- `git log --oneline`
- `git show --stat 9290723`
- `git fetch origin`
- `git diff --check`
- `git diff --stat origin/main...HEAD`
- `git diff --name-status origin/main...HEAD`

Reuse the existing commit and branch whenever possible.

If the completed commit is already published, continue from the published work.

If an existing Pull Request is available, reuse it rather than creating a duplicate.

If main has advanced, inspect the changes and safely reconcile the documentation branch using an appropriate non-destructive workflow.

Do not reset the project to the historical audit revision.

Do not recreate completed work merely because a branch name or environment differs.

If the original local commit is genuinely unavailable, search available repository references and existing task artifacts before considering reconstruction.

Report any unrecoverable work explicitly.

### 6. Phase B — Final documentation quality review

Perform a focused final review of the completed documentation diff.

Use actual repository files, source code, configuration and verified engineering evidence as the technical source of truth.

Confirm that all active documentation is:

- Accurate.
- Current.
- Concise.
- Internally consistent.
- Professionally written.
- Easy to navigate.
- Maintainable.
- Appropriate for the actual project scope.
- Free from unnecessary duplication.
- Free from obsolete operational instructions.
- Free from unsupported technical claims.

Apply relevant principles from:

- GitHub official README guidance.
- Diátaxis.
- Documentation as Code.
- Single Source of Truth.
- Progressive disclosure.
- Reproducible software engineering verification.

Reference established engineering documentation practices and recognized repositories where helpful:

- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- https://diataxis.fr/
- https://github.com/prettier/prettier
- https://github.com/psf/requests

These are editorial references, not templates to copy verbatim.

Do not introduce enterprise-level documentation complexity into a small technical assessment project.

### 7. Final README acceptance criteria

Inspect README.md as the primary entry point for reviewers and developers.

Ensure it follows a modern, professional and proportionate structure.

It should contain:

- Project name.
- Concise description.
- Working demonstration link, with relevant hosting limitations.
- Current application screenshot or appropriately labeled visual evidence.
- Main features.
- Essential prerequisites.
- Docker Compose quick start.
- Native development instructions.
- Concise architecture and design rationale.
- Representative API usage.
- Essential testing instructions.
- Verification and coverage summary.
- Relevant documentation links.
- Appropriate AI disclosure reference.

Confirm that a reviewer can understand, run and evaluate the project without reading the entire documentation directory.

Keep the README concise. The previously achieved 94-line length is acceptable if all essential information remains present.

Do not expand it unnecessarily.

Remove or correct:

- Repeated explanations.
- Duplicated coverage tables.
- Historical implementation instructions.
- Obsolete screenshots presented as current.
- Redundant links.
- Excessive technical detail better maintained in supporting documents.
- Unverified quality claims.
- Unnecessary decorative elements.
- Marketing language.

Avoid excessive badges, emojis, banners, animations and promotional descriptions.

Use a restrained, consistent and professional visual presentation.

Ensure Markdown renders correctly on GitHub.

### 8. Final documentation responsibilities

Confirm that each active document has a clear purpose and that overlapping information is maintained in the appropriate authoritative location.

#### README.md

Project overview, quick start and reviewer navigation.

#### AGENTS.md

Permanent engineering instructions and maintenance conventions.

Remove or clearly supersede task-specific MVP instructions that no longer apply.

Ensure that future coding agents are not instructed to repeat completed implementation work.

Preserve all necessary engineering safeguards and authorization boundaries.

#### docs/API.md

Authoritative REST API reference.

Verify operation names, endpoints, HTTP methods, request and response schemas, error codes, input validation, JSON parsing behavior, numerical limitations and static hosting behavior against the actual Go implementation.

Do not silently alter API behavior to match documentation.

#### docs/DESIGN.md

Implemented architecture, visual direction and meaningful engineering decisions.

Ensure it describes the delivered application rather than an obsolete implementation proposal.

#### docs/VERIFICATION.md

Authoritative source for testing procedures, measured results, coverage and verification limitations.

Clearly distinguish historical results from current results.

Identify the source revision and execution environment for measured evidence.

#### docs/DEPLOYMENT.md

Current operational guidance for native development, Docker Compose and the hosted application image.

Distinguish verified provider configuration from previously recorded settings.

Do not represent unverified deployment information as current fact.

#### docs/RELEASE.md

Requirement traceability, acceptance status, delivery evidence, remaining limitations and submission/access requirements.

Distinguish approval of the previously delivered application from approval and completion of this documentation maintenance task.

Do not claim that external assessment submission has occurred.

#### docs/CHECKPOINT.md and docs/REVIEW.md

Historical engineering evidence.

Ensure their status is explicit and that historical instructions cannot be mistaken for current operational requirements.

Preserve useful chronological records and commit references.

#### AI_PROMPTS.md and docs/AI_PROMPT_RECORD.md

Accurate and transparent AI-assisted engineering disclosure.

Preserve the distinction between actual prompts, execution records, editorial summaries, candidate direction, ChatGPT contributions, Codex contributions and image generation.

Record the SZ-09 documentation task and this finalization authorization accurately.

Do not represent the finalization step as another independent full-stack implementation.

Preserve exact executed prompt evidence where required by the existing disclosure policy.

#### Historical evidence

Preserve the original contents of:

- `docs/CODEX_PROMPT_01.md`
- `docs/SZ-01-launch.md`
- `docs/SZ-09-launch.md`
- `docs/backend-coverage-initial.txt`
- Original historical screenshots.
- Previously referenced immutable disclosure records.

Do not rewrite historical evidence to make the project appear more complete.

Keep the existing documentation structure unless a small, justified adjustment is necessary.

### 9. Screenshot and visual evidence validation

Verify the new desktop and mobile screenshots created during SZ-09.

Confirm that:

- The screenshots depict the actual application.
- They correspond to the current implemented layout.
- The obsolete visible keyboard legend is absent.
- The calculator controls remain visible and usable.
- Desktop and mobile representations are appropriate.
- File names and paths are correct.
- Image assets are reasonably optimized.
- README links resolve correctly.
- Historical screenshots remain identifiable as historical evidence.

Reuse the existing verified screenshots if they satisfy these requirements.

Do not regenerate images unnecessarily.

Never substitute generated mockups for actual application screenshots.

### 10. Cross-document consistency and evidence integrity

Review active documentation for inconsistencies involving:

- Project name.
- Architecture.
- Technologies and runtime versions.
- Supported calculator operations.
- Keyboard interaction.
- API endpoints and behavior.
- Local ports.
- Development commands.
- Docker configuration.
- CI workflows.
- Test counts.
- Coverage metrics.
- Hosting configuration.
- Deployment revisions.
- Owner approval.
- AI contributions.
- Historical versus current state.

Validate relative Markdown links, image paths and internal anchors.

Check that references to immutable commits and original evidence remain valid.

Use concise references instead of duplicating complete reports.

Ensure no credentials, private recruiting links, sensitive information or unrelated artifacts have been introduced.

Perform a final review of the complete documentation diff.

### 11. Verification strategy and resource efficiency

Reuse the verified SZ-09 results when the underlying runtime code and relevant configuration remain unchanged.

Do not repeatedly execute expensive local verification procedures without a technical reason.

At minimum, perform the applicable final checks for:

- Documentation consistency.
- Markdown structure.
- Relative links and anchors.
- Screenshot references.
- Git diff integrity.
- Historical evidence preservation.
- Changed-file scope.
- Current branch and commit status.

Execute:

- `git diff --check`
- `git status --short`
- Appropriate documentation link validation.
- Appropriate Markdown validation using existing or temporary tooling.

Do not introduce permanent dependencies solely for documentation validation.

The previous local Docker builds were blocked by Cloud disk exhaustion (`ENOSPC`).

Do not repeatedly retry those builds if the environment limitation remains.

Instead, use the existing hosted-image GitHub Actions workflow to validate Docker builds and runtime integration on the exact published revision.

Do not claim that blocked local checks passed.

Preserve the distinction between:

- Previously executed local checks.
- Newly executed checks.
- GitHub Actions results.
- Historical evidence.
- Blocked or unexecuted checks.

### 12. Publish the documentation branch

Once the focused final review is satisfactory:

1. Ensure all intended documentation changes are committed.
2. Ensure the working tree is clean.
3. Verify the remote repository identity.
4. Confirm that the branch contains only authorized changes.
5. Publish the existing documentation branch to GitHub.
6. Verify that the remote branch contains the expected commit.

Use an appropriate command such as:

`git push -u origin docs/engineering-documentation-refinement`

Do not force-push.

If additional documentation corrections were required, use a concise semantic commit message, for example:

`docs: finalize documentation consistency and release evidence`

Do not create unnecessary empty commits.

### 13. Pull Request creation and review

Create or update a Pull Request targeting main.

Suggested title:

`docs: consolidate and finalize engineering documentation`

The Pull Request description must include:

- Purpose and scope.
- Main documentation improvements.
- README consolidation.
- Updated visual evidence.
- Historical evidence preservation.
- AI disclosure updates.
- Validation results.
- Remaining limitations.
- Confirmation that runtime source, dependencies and infrastructure were preserved.

Ensure the Pull Request is not left in draft status when ready for review and merge.

Review the actual remote Pull Request diff.

Confirm that the remote changes match the intended local work.

Do not create duplicate Pull Requests.

### 14. Mandatory pre-merge quality gates

Before merging, verify the exact current Pull Request head.

All mandatory quality gates must be satisfied:

- Correct target repository and branch.
- Expected documentation changes.
- No unauthorized runtime changes.
- No unauthorized dependency or infrastructure changes.
- No unresolved merge conflicts.
- No known broken documentation references.
- No unresolved material documentation inaccuracies.
- Original historical prompt evidence preserved.
- Reviewable and scoped Git diff.
- GitHub Actions backend job successful.
- GitHub Actions frontend job successful.
- GitHub Actions hosted-demo job successful.
- Required repository checks successful.
- Current Pull Request head matches the revision whose checks passed.

Inspect GitHub Actions results directly.

Do not confuse a previous successful CI run with verification of the current Pull Request head.

If CI fails, inspect the actual failure and correct only issues within the authorized documentation scope.

If an unrelated application or infrastructure failure occurs, report it rather than making unauthorized changes.

Do not merge while mandatory checks are failing, pending, missing or unverifiable.

Do not use administrator privileges to bypass repository requirements.

### 15. Authorized merge into main

Once all mandatory pre-merge gates are satisfied, proceed directly with the merge.

The owner has explicitly authorized this documentation merge.

Do not stop merely to request another merge approval.

Use the repository's established merge strategy and supported GitHub workflow.

Preserve traceability between the Pull Request, source commits and resulting main revision.

Do not merge unrelated work.

Record:

- Pull Request number and URL.
- Final Pull Request head SHA.
- Successful CI execution references.
- Merge method.
- Resulting main commit SHA.

### 16. Post-merge verification — mandatory

After merging, independently verify the remote main branch.

Confirm that:

- The Pull Request is marked as merged.
- Main contains the approved documentation changes.
- README.md reflects the new version.
- The updated documentation files exist on main.
- Current screenshot assets exist on main.
- Historical evidence remains accessible.
- All final documentation references are valid.
- The latest main revision includes the intended changes.
- No unauthorized runtime or infrastructure changes occurred.

Inspect the README directly from the remote main branch rather than relying on local files.

Verify the GitHub Actions execution associated with the resulting main revision.

If post-merge CI fails, investigate the actual cause.

Correct documentation-related defects through a small, properly verified follow-up change when necessary.

Do not perform destructive rollback operations or unauthorized application changes.

If the post-merge CI result remains pending or unavailable, clearly report the exact incomplete gate.

### 17. Final repository hygiene

After the merge and required verification are successful:

- Confirm the documentation Pull Request is closed through merging.
- Remove the completed temporary documentation branch if safe.
- Confirm the working tree is clean.
- Remove temporary verification artifacts.
- Stop temporary local servers and containers created during this task.
- Ensure no generated build files, dependency directories, coverage artifacts or logs were committed unintentionally.
- Verify that unrelated branches and historical records remain intact.

Do not delete the original application implementation branch, especially while it remains a recorded deployment source.

Do not alter the existing Render service.

### 18. Definition of Done

The task is considered fully complete only when:

- All necessary documentation corrections are implemented.
- README.md is modern, concise, accurate and reviewer-friendly.
- Technical documentation reflects the actual application.
- Unnecessary duplication has been eliminated.
- Historical and current records are clearly distinguished.
- Original engineering evidence is preserved.
- AI contributions and executed prompts remain traceable.
- Screenshots accurately represent their documented application revisions.
- Documentation links and image paths are valid.
- The documentation branch has been published.
- The Pull Request has been created or reused.
- Mandatory pre-merge GitHub Actions checks have passed.
- The Pull Request has been merged into main.
- Updated documentation has been independently confirmed on remote main.
- Post-merge GitHub Actions checks have passed.
- No unauthorized application, dependency, infrastructure or visibility changes occurred.
- Any remaining limitations are accurately documented.

A local commit, unpublished branch or open Pull Request alone does not constitute final delivery.

Do not classify the documentation delivery as complete until the changes are actually integrated and verified on the remote main branch.

### 19. Final engineering delivery report

Return a concise but complete professional engineering handoff containing:

#### Delivery status

Use one of the following:

- COMPLETE — MERGED AND VERIFIED
- MERGED — POST-MERGE VERIFICATION PENDING
- PARTIAL — EXPLICIT BLOCKERS
- BLOCKED

#### Repository evidence

- Repository URL.
- Previous main commit.
- Final documentation commit.
- Pull Request number and URL.
- Merge commit SHA.
- Current remote main SHA.
- Pre-merge CI status and URL.
- Post-merge CI status and URL.

#### Documentation results

- Files modified or created.
- Main findings resolved.
- README before/after line count.
- Documentation consistency improvements.
- Screenshot updates.
- Historical evidence preservation.
- AI disclosure updates.
- Final documentation navigation.

#### Engineering verification

For each relevant check, report one of:

- PASS
- FAIL
- BLOCKED
- NOT RUN

Clearly distinguish newly executed checks from previously verified evidence.

#### Scope preservation

Explicitly confirm whether the following remained unchanged:

- Application runtime source.
- Arithmetic behavior.
- API behavior.
- UI behavior.
- Dependency manifests.
- Lockfiles.
- Docker configuration.
- CI configuration.
- Hosting configuration.
- Repository visibility.

#### Remaining limitations

Report only genuine remaining limitations and their impact.

Do not conceal blocked checks or represent unverified claims as facts.

Clearly distinguish repository engineering completion from external reviewer access and assessment submission.

#### Final assessment

State whether the repository is professionally documented, technically consistent and ready for reviewer access and assessment submission.

Do not claim that submission or external reviewer authorization has occurred.

### 20. Final execution directive

Proceed directly with the existing SZ-09 work.

Use the completed documentation commit as the starting point.

Make only the smallest necessary additional corrections.

Publish, review, verify, merge and independently confirm the final remote main state.

You have explicit owner authorization to complete the documentation merge once the established engineering quality gates are satisfied.

Do not stop at a plan, local commit or Pull Request creation.

Do not request redundant approval.

Prioritize correctness, clarity, maintainability, professional presentation, accurate evidence and efficient execution.

Deliver the completed, merged and verified documentation update on GitHub.