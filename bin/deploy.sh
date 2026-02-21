#!/usr/bin/env bash
# ============================================
#  College Connect - Full Deploy Script
#  Runs build + start in sequence
#  Usage: bash bin/deploy.sh
# ============================================

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo ""
echo "========================================"
echo "  College Connect - Full Deployment"
echo "========================================"
echo ""

# Step 1: Build
bash "$ROOT_DIR/bin/build.sh"

# Step 2: Start
bash "$ROOT_DIR/bin/start.sh"
