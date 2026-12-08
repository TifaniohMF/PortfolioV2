#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

echo "Installation du portfolio pour Ubuntu..."
rm -rf node_modules package-lock.json
npm install
echo
echo "Installation terminée. Lance ensuite : npm run dev"
