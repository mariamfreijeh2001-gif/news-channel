#!/usr/bin/env bash
# Replays every migration on a throwaway local Postgres database to prove the
# SQL applies cleanly. Requires a local postgres (psql) and either DATABASE_URL
# pointing at a scratch database or a local cluster reachable as the current user.
set -euo pipefail
cd "$(dirname "$0")/.."
DB_NAME="${DB_CHECK_NAME:-newschannel_check}"
PSQL="${PSQL:-psql}"
ADMIN_URL="${DB_CHECK_ADMIN_URL:-postgres:///postgres}"
$PSQL "$ADMIN_URL" -v ON_ERROR_STOP=1 -qc "drop database if exists $DB_NAME;" -qc "create database $DB_NAME;"
URL="${DB_CHECK_URL:-postgres:///$DB_NAME}"
$PSQL "$URL" -v ON_ERROR_STOP=1 -q -f supabase/local-stubs.sql
for f in supabase/migrations/*.sql; do
  echo "applying $f"
  $PSQL "$URL" -v ON_ERROR_STOP=1 -q -f "$f"
done
if [ -f supabase/seed.sql ]; then
  echo "applying supabase/seed.sql"
  $PSQL "$URL" -v ON_ERROR_STOP=1 -q -f supabase/seed.sql
fi
$PSQL "$URL" -v ON_ERROR_STOP=1 -c "select count(*) as tables from information_schema.tables where table_schema='public' and table_type='BASE TABLE';"
echo "db-check: OK"
