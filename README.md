# Retro-futurist calculator

Work in progress — full-stack calculator take-home with a React/TypeScript frontend and a Go REST microservice. The initial backend is implemented; frontend and final setup are pending. This repository is an independent assessment submission, not an official Sezzle product.

## Backend quick start

Go 1.23 or newer compatible version (initial checks used Go 1.23.2).

```sh
cd backend
go run ./cmd/api
```

In a second terminal:

```sh
curl -s http://localhost:8080/healthz
curl -s http://localhost:8080/api/v1/calculate -H 'Content-Type: application/json' -d '{"operation":"add","a":2,"b":3}'
```

## Backend checks

```sh
cd backend
go test -race ./...
go test -coverprofile=coverage.out ./...
go tool cover -func=coverage.out
go vet ./...
go build ./...
```

See [API contract](docs/API.md), [design direction](docs/DESIGN.md), [current checkpoint](docs/CHECKPOINT.md), and [AI usage](AI_PROMPTS.md). The final README must include frontend, full-stack and Docker instructions (if implemented), API examples, design rationale, coverage and limitations.
