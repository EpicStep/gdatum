// Copyright 2026 Stepan Rabotkin.
// SPDX-License-Identifier: Apache-2.0.

package gdatum

import (
	"embed"
)

// MigrationsFS ...
//
//go:embed migrations
var MigrationsFS embed.FS

// FrontendFS ...
//
//go:embed all:web/out
var FrontendFS embed.FS

// OpenAPISpec ...
//
//go:embed api/spec.yaml
var OpenAPISpec []byte
