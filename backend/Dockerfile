FROM golang:1.25.5-alpine AS build
WORKDIR /src
COPY go.mod ./
COPY cmd ./cmd
COPY internal ./internal
RUN CGO_ENABLED=0 go build -trimpath -o /out/calculator ./cmd/api

FROM scratch
COPY --from=build /out/calculator /calculator
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/calculator"]
