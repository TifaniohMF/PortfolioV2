#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."

echo "Installation du portfolio pour Termux / Android..."
echo "Le projet doit se trouver dans le répertoire privé de Termux, sous \$HOME."
rm -rf node_modules package-lock.json
npm install
echo
echo "Installation terminée. Lance ensuite : npm run dev"
