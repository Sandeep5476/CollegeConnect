#!/usr/bin/env bash
# ============================================
#  College Connect - Production Build Script
#  Usage: bash bin/build.sh
# ============================================

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo ""
echo "========================================"
echo "  College Connect - Production Build"
echo "========================================"
echo ""

# ----------------------------
#  Step 1: Install server dependencies
# ----------------------------
echo "[1/4] Installing server dependencies..."
cd "$ROOT_DIR/server"
npm ci --production
echo "      Server dependencies installed successfully."
echo ""

# ----------------------------
#  Step 2: Install client dependencies
# ----------------------------
echo "[2/4] Installing client dependencies..."
cd "$ROOT_DIR/client"
npm ci
echo "      Client dependencies installed successfully."
echo ""

# ----------------------------
#  Step 3: Build the React client
# ----------------------------
echo "[3/4] Building React client for production..."
npm run build
echo "      Client built successfully."
echo ""

# ----------------------------
#  Step 4: Done
# ----------------------------
echo "[4/4] Build complete!"
echo ""
echo "========================================"
echo "  Build artifacts:"
echo "    Client:  client/dist/"
echo "    Server:  Ready to run"
echo ""
echo "  Start production server:"
echo "    bash bin/start.sh"
echo "========================================"
echo ""

cd "$ROOT_DIR"
