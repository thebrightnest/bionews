#!/usr/bin/env bash
set -euo pipefail

mkdir -p .agents/smoke
TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

echo "[smoke] 1/3 Building application..."
npm run build >/dev/null

echo "[smoke] 2/3 Checking database seed..."
npx tsx src/db/seed.ts >/dev/null

echo "[smoke] 3/3 Booting server and probing /api/health and /api/events..."
PORT=4399 HOST=127.0.0.1 node dist/server/entry.mjs >/tmp/bionews-smoke.log 2>&1 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true' EXIT

for _ in $(seq 1 20); do
  if curl -fsS http://127.0.0.1:4399/api/health >/dev/null 2>&1; then
    break
  fi
  sleep 0.3
done

HEALTH_JSON=$(curl -fsS http://127.0.0.1:4399/api/health)
curl -fsS http://127.0.0.1:4399/api/events >/dev/null

cat > .agents/smoke/last-run.json <<EOF
{
  "timestamp": "$TIMESTAMP",
  "status": "pass",
  "health": $HEALTH_JSON
}
EOF

echo "[smoke] PASS: $HEALTH_JSON"
