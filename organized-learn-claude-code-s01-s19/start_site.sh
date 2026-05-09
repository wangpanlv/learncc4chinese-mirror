#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")/site/site-mirror/learn.shareai.run"
python3 -m http.server 8019
