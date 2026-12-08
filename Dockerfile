# Single-service demo image; local Compose continues to use separate images.
FROM node:24.22.3-alpine AS frontend
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/tsconfig.json frontend/vite.config.ts frontend/index.html ./
COPY frontend/src ./src
COPY frontend/public ./public
RUN npm run build

FROM golang:1.25.5-alpine AS backend
WORKDIR /src
COPY backend/go.mod ./
COPY backend/cmd ./cmd
COPY backend/internal ./internal
RUN CGO_ENABLED=0 go build -trimpath -o /out/calculator ./cmd/api

FROM scratch
COPY --from=backend /out/calculator /calculator
COPY --from=frontend /app/dist /web
ENV STATIC_DIR=/web PORT=10000
USER 65532:65532
EXPOSE 10000
ENTRYPOINT ["/calculator"]
