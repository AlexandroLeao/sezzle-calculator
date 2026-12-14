# CalcCore API

The portfolio rename does not change the existing HTTP contract.

## Endpoints

| Method and path | Success |
| --- | --- |
| `GET /healthz` | HTTP 200 with `{"status":"ok"}`. Service liveness. |
| `POST /api/v1/calculate` | HTTP 200 with a JSON object such as `{"result":48}`. |

API responses use `application/json; charset=utf-8` and `Cache-Control: no-store`. Method errors include the allowed method in `Allow`.

## Calculate

Send a single JSON object with `operation`, `a` and, for binary operations, `b`. The body limit is 4,096 bytes. The media type must parse as `application/json`. Parameters such as `charset=utf-8` are accepted.

| `operation` | Operands | Result |
| --- | --- | --- |
| `add` | `a`, `b` | Sum |
| `subtract` | `a`, `b` | `a − b` |
| `multiply` | `a`, `b` | Product |
| `divide` | `a`, `b` | `a / b`. Zero divisor is an error. |
| `power` | `a`, `b` | `a` raised to `b`. Go's `math.Pow` defines `0^0` as 1. |
| `sqrt` | `a` | Square root. A negative operand is an error. |
| `percentage` | `a` | `a / 100`. |

Operation values are case-sensitive. A missing or null required operand is invalid. For unary operations omit `b` or send `null`. A numeric `b` on a unary operation is invalid.

The Go decoder rejects unknown fields, incorrect JSON types and content after the first object, except whitespace. It matches field names case-insensitively when no exact match exists and accepts duplicate known keys using standard Go decoding rules. An absent or null operation decodes as an empty string and follows the unsupported-operation path.

Operands and results use finite IEEE 754 binary64 numbers. Quoted numbers, malformed JSON numbers and overflowing JSON operands such as `1e400` fail decoding as `INVALID_JSON`. A calculation on decoded inputs that yields infinity or NaN is a `DOMAIN_ERROR`. Results equal to zero are normalized to positive zero. Decimal rounding follows binary floating-point behavior. Frontend sign editing and display formatting are presentation operations, and all seven calculations run in Go.

```sh
curl -fsS http://localhost:8080/api/v1/calculate \
  -H 'Content-Type: application/json' \
  -d '{"operation":"multiply","a":12,"b":4}'
```

## Errors

The error envelope contains a code and message, for example `{"error":{"code":"DIVISION_BY_ZERO","message":"Cannot divide by zero."}}`.

| HTTP | Code | Cause |
| --- | --- | --- |
| 400 | `INVALID_JSON` | Invalid, oversized or empty body, null or non-object root, unknown fields, invalid numeric encoding, or trailing content |
| 400 | `INVALID_OPERANDS` | Required operand missing or null, or unary operation supplied a numeric `b` |
| 400 | `UNKNOWN_OPERATION` | Unsupported operation value |
| 400 | `DIVISION_BY_ZERO` | Division by zero, including negative zero |
| 400 | `DOMAIN_ERROR` | Negative square root or non-finite result |
| 404 | `NOT_FOUND` | Path not handled by the API |
| 405 | `METHOD_NOT_ALLOWED` | Wrong method for a known API endpoint |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | Missing, malformed or unsupported request media type |

## Static client

With `STATIC_DIR` set, Go requires a regular `index.html` at startup. The static handler accepts GET and HEAD at `/` and for regular files under `/assets/`. Static errors use plain text, with `Allow: GET, HEAD` for unsupported methods. Other paths reach the JSON handler, including unknown API routes and `/index.html`. With `STATIC_DIR` unset, every request reaches the API handler. Vite and Compose serve their own frontend files. [Deployment](DEPLOYMENT.md)
