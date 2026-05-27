# Contributing

Thanks for your interest in `gdatum`! This document covers the local
development setup, day-to-day workflow, and the release process. For a
deeper look at how the system is put together, see
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Requirements

| Tool        | Version  | Notes                                                |
|-------------|----------|------------------------------------------------------|
| Go          | 1.26+    | See [`go.mod`](go.mod).                              |
| Node.js     | 20+      | For the embedded frontend.                           |
| pnpm        | 11+      | Frontend package manager.                            |
| Docker      | any      | For local ClickHouse via Compose.                    |
| ClickHouse  | 26.x     | The bundled `docker-compose.yaml` pins `26.4`.       |

---

## Local setup

```bash
# 1. Bring up ClickHouse
docker compose up -d

# 2. Build the embedded frontend
./hack/build-frontend.sh

# 3. Build the Go binary
go build -o gdatum ./cmd/app

# 4. Apply migrations
DATABASE_DSN='clickhouse://default:dev-password@127.0.0.1:9000/default' \
  ./gdatum --migrate

# 5. Run
DATABASE_DSN='clickhouse://default:dev-password@127.0.0.1:9000/default' \
  ./gdatum
```

The public UI is now on <http://127.0.0.1:8080>, admin endpoints on
<http://127.0.0.1:8081>.

---

## Common tasks

The [`Makefile`](Makefile) wraps the most common commands:

```bash
make generate        # Run all `go generate` directives (ogen, etc.)
make build           # Build a local Linux binary and a Docker image
make test            # go test ./... with -race
make coverage        # Generate a coverage profile
make lint            # Run golangci-lint
make actionlint      # Lint GitHub Actions workflows
```

`golangci-lint` is invoked via `go run` and pinned in the `Makefile` —
no separate installation is needed. The lint configuration lives in
[`.golangci.yml`](.golangci.yml).

---

## Regenerating the API stub

The Go server stub in [`pkg/api/`](pkg/api) is generated from
[`api/spec.yaml`](api/spec.yaml) by
[ogen](https://github.com/ogen-go/ogen). After editing the spec:

```bash
make generate
```

Do **not** edit files under `pkg/api/` by hand — they are regenerated on
every release.

The frontend reads the same spec. After spec changes, regenerate the
TypeScript types from inside `web/`:

```bash
cd web
pnpm gen:api
```

This refreshes `web/src/lib/api/schema.ts`. The release pipeline
deliberately does **not** regenerate this file, so commit it together
with the spec change.

---

## Database migrations

Migrations live in [`migrations/`](migrations) and are managed by
[goose](https://github.com/pressly/goose). They are embedded into the
binary, so applying them only requires the binary itself:

```bash
DATABASE_DSN='clickhouse://...' ./gdatum --migrate
```

When adding a migration:

1. Create a new `<timestamp>_<name>.sql` file in `migrations/`.
2. Use `-- +goose Up` / `-- +goose Down` and `-- +goose StatementBegin`
   / `-- +goose StatementEnd` markers (see existing files for examples).
3. Both `Up` and `Down` must be defined — there is no rollback escape
   hatch.

---

## Frontend development

The web UI is a separate Next.js 16 workspace under [`web/`](web).

```bash
cd web
pnpm install
pnpm dev          # http://127.0.0.1:3000 with API proxy
pnpm build        # SSG → web/out/ (picked up by go:embed)
pnpm lint
pnpm typecheck
```

When you change the API spec, run `pnpm gen:api` and commit the updated
`web/src/lib/api/schema.ts`.

---

## Code style and conventions

- **Lint** with `make lint` before pushing. CI runs the same configuration.
- **Format** with `gofmt` and `goimports`. The latter is configured to
  group `github.com/EpicStep/gdatum` imports as local — see
  [`.golangci.yml`](.golangci.yml).
- **Headers** — every Go file starts with a 2-line Apache-2.0 header
  enforced by the `goheader` linter:

  ```go
  // Copyright 2026 Stepan Rabotkin.
  // SPDX-License-Identifier: Apache-2.0.
  ```

- **Imports** — keep stdlib, third-party, and local groups separate;
  `goimports` handles this automatically.
- **Errors** — use [`github.com/go-faster/errors`](https://github.com/go-faster/errors)
  exclusively; the stdlib `"errors"` package is banned by `depguard`
  in [`.golangci.yml`](.golangci.yml), and `fmt.Errorf` is not used for
  wrapping. Wrap with `errors.Wrap(err, "lowercase op")` (or
  `errors.Wrapf` when formatting) and check with `errors.Is` /
  `errors.As`. Skip prefixes like `failed to`/`could not` and Go
  function names — the stack frame already has those. Sentinel errors
  live in [`internal/domain/errors.go`](internal/domain/errors.go).
- **Logging** — use the package-level `zap.L()` logger; pass an
  explicit `*zap.Logger` to constructors that need contextual fields.

---

## Tests

```bash
make test         # go test ./... -race
make coverage     # coverage profile + summary
```

CI also runs the lint and test job on every PR
([`.github/workflows/tests-and-lint.yml`](.github/workflows/tests-and-lint.yml)).

---

## Submitting changes

1. Fork and create a topic branch from `master`.
2. Make focused commits with clear messages.
3. Run `make lint` and `make test` locally.
4. Push and open a pull request against `master`. CI must be green.

---

## Releasing

> Maintainers only.

Releases are cut by the
[Release workflow](.github/workflows/release.yml). Trigger it manually
from the GitHub Actions UI, choosing the bump type (`patch`, `minor`,
`major`).

The workflow:

1. Runs the full test + lint suite via the reusable
   `tests-and-lint.yml` workflow.
2. Computes the next tag via
   [`hack/create-next-tag.sh`](hack/create-next-tag.sh).
3. Drives [GoReleaser](https://goreleaser.com/), which:
   - builds the embedded frontend via
     [`hack/build-frontend.sh`](hack/build-frontend.sh),
   - cross-compiles binaries for Linux, macOS and Windows
     (`amd64` + `arm64`),
   - builds and pushes multi-arch images to
     `ghcr.io/epicstep/gdatum` (`:latest`, `:VERSION`, `:VERSION-debug`),
   - generates SBOMs for every archive,
   - signs archives, checksums, SBOMs and container digests with
     [Cosign](https://github.com/sigstore/cosign) (keyless / OIDC).
4. Attaches SLSA build-provenance attestations to all release artifacts.

Local dry-run:

```bash
./hack/build-frontend.sh
goreleaser release --snapshot --clean
```