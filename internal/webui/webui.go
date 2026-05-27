// Copyright 2026 Stepan Rabotkin.
// SPDX-License-Identifier: Apache-2.0.

package webui

import (
	"io"
	"io/fs"
	"net/http"
	"strings"

	"github.com/go-faster/errors"
)

// FrontendHandler ...
func FrontendHandler(static fs.FS) (http.Handler, error) {
	sub, err := fs.Sub(static, "web/out")
	if err != nil {
		return nil, errors.Wrap(err, "open frontend assets")
	}

	return http.FileServer(http.FS(cleanURLsFS{sub})), nil
}

// cleanURLsFS wraps an fs.FS so that extensionless paths like
// "payment/success" transparently resolve to "payment/success.html".
// This matches the behaviour expected by Next.js static export
// (output: "export") without requiring trailingSlash.
type cleanURLsFS struct{ fs.FS }

func (c cleanURLsFS) Open(name string) (fs.File, error) {
	// Prefer .html file over a same-named directory so that
	// http.FileServer does not 301-redirect to "name/" when both
	// "name.html" and "name/" exist (Next.js static export produces both).
	if !strings.Contains(name, ".") {
		if fHTML, errHTML := c.FS.Open(name + ".html"); errHTML == nil {
			return fHTML, nil
		}
	}
	return c.FS.Open(name)
}

// OpenAPIHandler ...
func OpenAPIHandler(spec []byte) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/yaml")
		_, _ = w.Write(spec) //nolint:errcheck
	})
}

const docsHTML = `<!doctype html>
<html>
<head>
  <title>API documentation</title>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body>
  <script id="api-reference" data-url="/openapi.yaml"></script>
  <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
</body>
</html>
`

// DocsHandler ...
func DocsHandler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		_, _ = io.WriteString(w, docsHTML) //nolint:errcheck
	})
}
