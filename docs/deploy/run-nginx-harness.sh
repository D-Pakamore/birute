#!/usr/bin/env bash
# Reproducible local Nginx harness for multilingual SEO routing checks.
# Usage (from repository root):
#   ./docs/deploy/run-nginx-harness.sh          # start (foreground-friendly daemon off via nginx)
#   ./docs/deploy/run-nginx-harness.sh stop
#   ./docs/deploy/run-nginx-harness.sh test     # nginx -t only
#
# Listens on http://127.0.0.1:8766 with document root = repository root.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
TEMPLATE="$ROOT/docs/deploy/nginx-local-harness.conf"
CONF="/tmp/berifors-nginx-harness.conf"
PIDFILE="/tmp/berifors-nginx-harness.pid"

cmd="${1:-start}"

stop_nginx() {
  if [[ -f "$PIDFILE" ]]; then
    kill "$(cat "$PIDFILE")" 2>/dev/null || true
    rm -f "$PIDFILE"
  fi
  # Fallback if pid file missing
  pkill -f "nginx: master process.*berifors-nginx-harness" 2>/dev/null || true
}

case "$cmd" in
  stop)
    stop_nginx
    echo "Harness stopped"
    ;;
  test)
    sed "s|BERIFORS_DOCROOT|$ROOT|g" "$TEMPLATE" > "$CONF"
    mkdir -p /tmp/berifors-nginx-body /tmp/berifors-nginx-proxy /tmp/berifors-nginx-fastcgi /tmp/berifors-nginx-uwsgi /tmp/berifors-nginx-scgi
    nginx -t -c "$CONF"
    ;;
  start)
    stop_nginx
    sed "s|BERIFORS_DOCROOT|$ROOT|g" "$TEMPLATE" > "$CONF"
    mkdir -p /tmp/berifors-nginx-body /tmp/berifors-nginx-proxy /tmp/berifors-nginx-fastcgi /tmp/berifors-nginx-uwsgi /tmp/berifors-nginx-scgi
    nginx -t -c "$CONF"
    nginx -c "$CONF" >/tmp/berifors-nginx-harness-stdout.log 2>&1 &
    sleep 0.3
    if [[ -f "$PIDFILE" ]]; then
      echo "Harness listening on http://127.0.0.1:8766 (pid $(cat "$PIDFILE"))"
    else
      echo "Harness may have failed; see /tmp/berifors-nginx-harness-error.log" >&2
      exit 1
    fi
    ;;
  *)
    echo "Usage: $0 {start|stop|test}" >&2
    exit 2
    ;;
esac
