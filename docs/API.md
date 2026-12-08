# Calculator API contract

The Go service is the sole arithmetic authority. The React client sends operands and operations, never evaluates user expressions or falls back to local arithmetic. The API is stateless and uses JSON. During development Vite proxies `/api` and `/healthz` to the Go server; for Compose use the same-origin reverse proxy, and for the hosted root image Go serves the frontend and API together (no wildcard CORS required).

## POST /api/v1/calculate

`Content-Type: application/json`. Request body limit: 4096 bytes. Exactly one JSON object; unknown fields and trailing JSON are rejected. `a` is a required finite JSON number. `b` is required for binary operations; for unary operations omit it (JSON null is treated as absent). Operation names are case-sensitive.

| operation | operands | behavior |
|---|---|---|
| add | a, b | a + b |
| subtract | a, b | a - b |
| multiply | a, b | a × b |
| divide | a, b | a / b; zero divisor rejected |
| power | a, b | a raised to b; non-finite results rejected; Go math.Pow convention 0^0 = 1 |
| sqrt | a | square root; negative input rejected |
| percentage | a | a / 100; not contextual percentage change |

Example: `curl -s http://localhost:8080/api/v1/calculate -H 'Content-Type: application/json' -d '{"operation":"multiply","a":12,"b":4}'`

200: `{"result":48}`. Error response: `{"error":{"code":"DIVISION_BY_ZERO","message":"Cannot divide by zero."}}`.

| Status | Code | Meaning |
|---|---|---|
| 400 | INVALID_JSON | malformed/oversized body, wrong shape, unknown fields or trailing JSON |
| 400 | INVALID_OPERANDS | missing or disallowed operands |
| 400 | UNKNOWN_OPERATION | operation unsupported |
| 400 | DIVISION_BY_ZERO | zero divisor |
| 400 | DOMAIN_ERROR | negative square root, NaN or infinite result |
| 405 | METHOD_NOT_ALLOWED | wrong method (Allow header) |
| 415 | UNSUPPORTED_MEDIA_TYPE | non-JSON request |
| 404 | NOT_FOUND | unknown route |

`GET /healthz` returns `200 {"status":"ok"}`. This is liveness only, not deployment acceptance. All API routes return JSON; optional hosted static routes serve HTML/assets or ordinary HTTP errors. No credentials, persistence or external services.

Numbers use IEEE 754 double precision (`float64` / JavaScript number); this is a general-purpose calculator, not financial-grade decimal arithmetic. UI may format results to ~12 significant digits but should preserve the numeric response for subsequent operations. Reject NaN/infinite results. Document floating-point limitations, including 0.1+0.2.
