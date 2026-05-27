// Copyright 2026 Stepan Rabotkin.
// SPDX-License-Identifier: Apache-2.0.

package migrations

import (
	"context"
	"io/fs"

	"github.com/ClickHouse/clickhouse-go/v2"
	"github.com/go-faster/errors"
	goose "github.com/pressly/goose/v3"
)

const (
	gooseDialect       = "clickhouse"
	gooseMigrationsDir = "migrations"
)

// Run migrations on provided dsn.
func Run(ctx context.Context, dsn string, fSys fs.FS) error {
	opts, err := clickhouse.ParseDSN(dsn)
	if err != nil {
		return errors.Wrap(err, "parse dsn")
	}

	db := clickhouse.OpenDB(opts)

	if err = db.PingContext(ctx); err != nil {
		return errors.Wrap(err, "ping db")
	}

	goose.SetBaseFS(fSys)

	if err = goose.SetDialect(gooseDialect); err != nil {
		return errors.Wrap(err, "set goose dialect")
	}

	if err = goose.UpContext(ctx, db, gooseMigrationsDir); err != nil {
		return errors.Wrap(err, "run migrations")
	}

	return nil
}
