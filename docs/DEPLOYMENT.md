# Running and hosting CalcCore

| Path | Frontend | API | Default entry point |
| --- | --- | --- | --- |
| Native development | Vite dev server | Go via Vite proxy | http://localhost:5173 |
| Local Compose | Nginx with compiled frontend | Private Go container | http://localhost:8088 |
| Single-service image | Compiled frontend served by Go | Same Go process | Port 10000 inside container |

See the [README](../README.md#getting-started) for native and Compose commands. Native Go listens on port 8080 unless `PORT` is set. `API_PROXY_TARGET` is a Vite server setting and defaults to `http://127.0.0.1:8080`. Compose publishes only Nginx on loopback and forwards `/api/` and `/healthz` to the Go service.

## Single-service image

The root Dockerfile builds the frontend and the Go binary separately, then packages both into a non-root scratch image. It sets `STATIC_DIR=/web` and `PORT=10000`. Run these commands from the repository root with Docker and Node.js 24. Wait for the container's health endpoint before running the smoke test.

```sh
docker build -t calculator-demo .
docker run --rm -d --name calculator-demo -p 127.0.0.1:18088:10000 calculator-demo
curl -fsS http://127.0.0.1:18088/healthz
node scripts/hosted-smoke.mjs http://127.0.0.1:18088
docker stop calculator-demo
```

For diagnosis with a locally built frontend, Go can serve `frontend/dist` through an absolute `STATIC_DIR` without Docker. [Verification procedures](VERIFICATION.md)

## Existing Render demo

The [public demonstration](https://sezzle-calculator-oxfr.onrender.com) still serves the original assessment-era build. The source repository is public. The CalcCore rename on `main` has not been deployed to this service. The Free tier can sleep after inactivity and take about a minute to wake. [Render Free documentation](https://render.com/docs/free)

On December 8, 2026, a read-only Render check confirmed deployment `dep-dcc4i159el5s73acua80` was live at `45cd7f61059a7af146a87217b687c9b083d5f910`. The service uses the Free Docker plan in Virginia, builds from the repository root, tracks `feat/calculator-mvp`, and has auto-deploy disabled. No custom health-check path is configured; `/healthz` remains available. The public page and health endpoint were independently reachable during the submission-readiness review. A Git comparison against `c4ab0fe7aea3c6ea8cf979d94c4976c273aef4dd` showed only documentation and screenshot changes since the deployed revision. The shared Free-tier quota was not checked.

For a future portfolio deployment, use the reviewed `main` revision and confirm CI, the live deploy SHA and external HTTP behavior. Preserve the original demo until a replacement or migration is explicitly approved. The current hosted smoke script expects the CalcCore title; use the [preserved assessment revision](https://github.com/AlexandroLeao/sezzle-calculator/tree/4dd8c3bd5841e68692bee49c4b287ae05e1c10ef) for title-sensitive verification of the original demo. Changes limited to documentation do not require rebuilding or deploying unchanged runtime code.

[Historical provisioning and rollout record](https://github.com/AlexandroLeao/sezzle-calculator/blob/a41411517943b8962b7cb3b91bca6bbdf1630d71/docs/DEPLOYMENT.md) · [Release and reviewer access](RELEASE.md)
