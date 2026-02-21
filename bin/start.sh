#!/usr/bin/env bash
# ============================================
#  College Connect - Production Start Script
#  Usage: bash bin/start.sh
# ============================================

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
export NODE_ENV=production

echo ""
echo " Starting College Connect in PRODUCTION mode..."
echo ""

node "$ROOT_DIR/bin/www"
