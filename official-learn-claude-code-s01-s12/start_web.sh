#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")/web"
npm run dev -- --hostname 127.0.0.1 --port 3001
