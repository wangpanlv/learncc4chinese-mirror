#!/bin/bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
CONFIG_FILE="$ROOT_DIR/page.json"

if [ ! -f "$CONFIG_FILE" ]; then
  echo "Config file not found: $CONFIG_FILE"
  echo
  echo "Make sure page.json exists before starting."
  read -r -p "Press Enter to close..."
  exit 1
fi

CONFIG_JSON="$(python3 - <<'PY' "$CONFIG_FILE"
import json
import sys

with open(sys.argv[1], "r", encoding="utf-8") as f:
    data = json.load(f)

required = ["siteDir", "port", "openPath", "pythonCommand"]
missing = [key for key in required if key not in data]
if missing:
    raise SystemExit(f"Missing required keys in page.json: {', '.join(missing)}")

print(data["siteDir"])
print(data["port"])
print(data["openPath"])
print(data["pythonCommand"])
print("1" if data.get("autoOpenBrowser", True) else "0")
PY
)"

SITE_DIR_REL="$(printf '%s\n' "$CONFIG_JSON" | sed -n '1p')"
PORT="${1:-$(printf '%s\n' "$CONFIG_JSON" | sed -n '2p')}"
OPEN_PATH="$(printf '%s\n' "$CONFIG_JSON" | sed -n '3p')"
PYTHON_CMD="$(printf '%s\n' "$CONFIG_JSON" | sed -n '4p')"
AUTO_OPEN="$(printf '%s\n' "$CONFIG_JSON" | sed -n '5p')"

SITE_DIR="$ROOT_DIR/$SITE_DIR_REL"
URL="http://127.0.0.1:${PORT}${OPEN_PATH}"

if [ ! -d "$SITE_DIR" ]; then
  echo "Site mirror not found: $SITE_DIR"
  echo
  echo "Check the siteDir value in page.json."
  read -r -p "Press Enter to close..."
  exit 1
fi

echo "Starting mirrored site from page.json..."
echo "Config: $CONFIG_FILE"
echo "Directory: $SITE_DIR"
echo "URL: $URL"
echo

sleep 1
if [ "$AUTO_OPEN" = "1" ]; then
  open "$URL" >/dev/null 2>&1 || true
fi

echo "Press Ctrl+C to stop the server."
echo

"$PYTHON_CMD" -m http.server "$PORT" --directory "$SITE_DIR"
