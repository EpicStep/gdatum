// Copyright 2026 Stepan Rabotkin.
// SPDX-License-Identifier: Apache-2.0.

package frontend

import (
	"fmt"
	"io/fs"
	"net/http"
	"strings"
)

// Handler ...
func Handler(static fs.FS) (http.Handler, error) {
	sub, err := fs.Sub(static, "web/out")
	if err != nil {
		return nil, fmt.Errorf("fs.Sub: %w", err)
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
