# Optional hosted demonstration (Render)

The owner authorized one free public application demo, not publication of the repository or a merge. The existing local React/Vite + Go and Compose paths remain unchanged. The root multi-stage Dockerfile builds React and Go separately and copies the compiled binary and static client into one non-root scratch image. Go optionally serves the built client with STATIC_DIR; the REST handler and arithmetic are unchanged. This keeps same-origin requests and avoids independent cold starts. No secrets, database or external runtime dependencies.

## Local image check

```sh
docker build -t calculator-demo .
docker run --rm -d --name calculator-demo -p 127.0.0.1:18088:10000 calculator-demo
node scripts/hosted-smoke.mjs http://127.0.0.1:18088
docker stop calculator-demo
```

Use Node 24. CI runs this smoke against the actual image and checks HTML, bundled CSS/JS, health, seven operations and expected JSON errors. Browser acceptance is separate.

## Render settings

- Git provider: connected private repository AlexandroLeao/sezzle-calculator.
- Branch: feat/calculator-mvp until owner-approved merge; then select main after confirming the same implementation and CI.
- Name: sezzle-calculator (subject to availability).
- Runtime: Docker; context: repository root; Dockerfile: ./Dockerfile.
- Compute: Free only; region: Virginia proposed (no dependent services).
- Health check: /healthz; PORT defaults to 10000 in image, Render may supply PORT.
- Auto-deploy: off initially; no paid add-ons or custom domain. Do not enable billable overages.
- Connect Git provider in Dashboard if repo access is missing. Never make source public merely to connect Render.

Free is a demonstration tier, not a production SLA. It spins down after 15 minutes idle, can take about a minute to wake and consumes shared quotas. See https://render.com/docs/free and inspect included usage before provisioning.

## Verification

Local Go 1.23.2: 40 existing plus 12 new named subtests, race tests, vet and build passed; webui coverage 100%, Go overall 80.0%, arithmetic 96.2%, HTTP 100%. Compiled listener served fixture HTML/JS, health and seven operations. Fixtures are not the React production build. Docker unavailable locally. New hosted-image CI is pending until observed. No Render service created because workspace confirmation is required.

Before announcing a URL, confirm exact deployment SHA and live status, run hosted-smoke against HTTPS, verify browser desktop/mobile, console/network and keyboard, document results and obtain owner acceptance. Stop if billing or security issues arise. No submission, source visibility change or main merge without separate approval.

## Initial live deployment and responsive correction

Render service `sezzle-calculator` was created in the owner-confirmed workspace on the Free plan, Virginia, auto-deploy off. Initial deploy `dep-dcc46vt6e07s73bncto0` is live at https://sezzle-calculator-oxfr.onrender.com on `d30ddaca1801e4549d2c2ff8195d847f5e6a2bb1`. The push and PR workflows passed (48122245401 and 48122258084), including the actual hosted image. The owner opened the demo and reported vertical scrolling at a short desktop viewport; SZ-05 adds compact height-aware CSS and real-browser CI checks. The correction is not live until the updated deploy is verified. Current monthly quota/billing settings and HTTP health-check configuration are not independently confirmed; no paid resources requested.

## SZ-06 polish

The owner confirmed the corrected layout in the hosted browser and requested a minimal favicon and removal of the visible keyboard hint. The optimized PNG is served through the existing `/assets/` route; both Vite and Docker package it. No backend route change is needed. The Render service stays Free with manual deployment; the existing source branch remains the deployment source until explicitly changed. Verify the exact new commit and CI before triggering a deploy. The previous responsive version was confirmed live; new favicon verification is pending until the new deploy completes.

## Current deployment (SZ-07)

Render deploy dep-dcc4i159el5s73acua80 is live at https://sezzle-calculator-oxfr.onrender.com on tested SHA 45cd7f61059a7af146a87217b687c9b083d5f910, merged at `8e485125b043e93a085ff712790ce96aa16edca2`. Main CI passed. Earlier pending statuses are historical. Free service, Virginia, manual deployment from feat/calculator-mvp retained. The application's /healthz is available in the tested image; provider health-check configuration and shared quota not independently confirmed. Direct external HTTPS from the review environment failed DNS. Owner approved the project generally. Documentation-only updates require no redeploy of identical runtime code. For future code changes, configure deployment source from main before deploying. No repository visibility change or submission.
