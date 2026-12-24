#!/bin/sh
set -eu

case "${1:-}" in
  /app/docker-entrypoint.sh|docker-entrypoint.sh) shift ;;
esac

DATA_DIR="$(dirname "${DATABASE_PATH:-./data/ecc.db}")"

mkdir -p "$DATA_DIR"

if [ ! -w "$DATA_DIR" ]; then
    echo "ERROR: Database directory is not writable: $DATA_DIR"
    exit 1
fi

echo "Database directory is writable: $DATA_DIR"
echo "Starting ECC Agency..."

exec node server.js
