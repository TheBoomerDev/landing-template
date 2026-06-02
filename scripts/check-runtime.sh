#!/usr/bin/env bash
set -euo pipefail
for pkg in astro remotion tsx; do
  command -v "$pkg" >/dev/null 2>&1 || echo "missing:$pkg"
done
