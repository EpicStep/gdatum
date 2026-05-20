// Copyright 2026 Stepan Rabotkin.
// SPDX-License-Identifier: Apache-2.0.

package frontend

import (
	"io/fs"
	"testing"
	"testing/fstest"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestCleanURLsFS(t *testing.T) {
	t.Parallel()

	base := fstest.MapFS{
		"index.html":                &fstest.MapFile{Data: []byte("index")},
		"payment/success.html":      &fstest.MapFile{Data: []byte("success")},
		"payment/success/index.txt": &fstest.MapFile{Data: []byte("dir-file")},
		"payment/failure.html":      &fstest.MapFile{Data: []byte("failure")},
		"style.css":                 &fstest.MapFile{Data: []byte("css")},
		"images/photo.png":          &fstest.MapFile{Data: []byte("png")},
		"_next/static/chunks/ab.js": &fstest.MapFile{Data: []byte("js")},
	}

	cfs := cleanURLsFS{base}

	tests := []struct {
		Name        string
		Path        string
		WantContent string
		WantErr     bool
	}{
		{
			Name:        "ExistingFileUnchanged",
			Path:        "index.html",
			WantContent: "index",
		},
		{
			Name:        "ExtensionlessResolvesToHTML",
			Path:        "payment/success",
			WantContent: "success",
		},
		{
			Name:        "AnotherExtensionlessPath",
			Path:        "payment/failure",
			WantContent: "failure",
		},
		{
			Name:        "CSSFileNotRewritten",
			Path:        "style.css",
			WantContent: "css",
		},
		{
			Name:        "JSFileNotRewritten",
			Path:        "_next/static/chunks/ab.js",
			WantContent: "js",
		},
		{
			Name:        "HTMLPreferredOverDirectory",
			Path:        "payment/success",
			WantContent: "success",
		},
		{
			Name:    "NonExistentExtensionless",
			Path:    "payment/unknown",
			WantErr: true,
		},
		{
			Name:    "NonExistentWithExtension",
			Path:    "missing.txt",
			WantErr: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.Name, func(t *testing.T) {
			t.Parallel()

			f, err := cfs.Open(tt.Path)
			if tt.WantErr {
				assert.Error(t, err)
				return
			}

			require.NoError(t, err)
			defer func() { _ = f.Close() }() //nolint:errcheck

			data, err := fs.ReadFile(cfs, tt.Path)
			require.NoError(t, err)
			assert.Equal(t, tt.WantContent, string(data))
		})
	}
}
