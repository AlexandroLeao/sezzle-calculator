# Running and hosting Calculator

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

The [public demonstration](https://sezzle-calculator-oxfr.onrender.com) is separate from the private source repository. The Free tier can sleep after inactivity and take about a minute to wake. [Render Free documentation](https://render.com/docs/free)

The SZ-07 release record identifies deployment `dep-dcc4i159el5s73acua80` at `45cd7f61059a7af146a87217b687c9b083d5f910`. Its last recorded configuration was a Free Docker web service in Virginia, built from the repository root and manually deployed from `feat/calculator-mvp` with auto-deploy off. SZ-09 verified the public HTTPS workload and `/healthz`. Current provider settings and deployed SHA require Render workspace access. The provider's configured health-check path and shared quota remain unverified.

Future authorized application deploys should use the reviewed `main` revision and confirm CI, the live deploy SHA and external HTTP behavior. Changes limited to documentation do not require rebuilding or deploying unchanged runtime code.

[Historical provisioning and rollout record](https://github.com/AlexandroLeao/sezzle-calculator/blob/a41411517943b8962b7cb3b91bca6bbdf1630d71/docs/DEPLOYMENT.md) · [Release and reviewer access](RELEASE.md)
