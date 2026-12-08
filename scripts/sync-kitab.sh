#!/usr/bin/env bash
# ==============================================================================
# Aryalayl (ارياليل) — Skrip Sinkronisasi 25 Berkas Kitab _djvu.html
# Jalankan di Mac Anda dari root repositori aryalayl:
#   bash scripts/sync-kitab.sh
# ==============================================================================

set -euo pipefail

SRC_DIR="${1:-$HOME/Downloads}"
DEST_DIR="$(cd "$(dirname "$0")/.." && pwd)/kitab-pdf"
mkdir -p "$DEST_DIR"

FILES=(
  "Sirah Nabawiyah_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 1_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 2_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 3_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 4_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 5_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 6_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 7_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 8_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 9_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 10_djvu.html"
  "البداية والنهاية للامام ابن كثير جلد 11_djvu.html"
  "00_17749_djvu.html"
  "01_17749a_djvu.html"
  "01_17749b_djvu.html"
  "02_17750_djvu.html"
  "03_17751_djvu.html"
  "04_17752_djvu.html"
  "05_17753_djvu.html"
  "Fikih Empat Madzhab Jilid 1 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
  "Fikih Empat Madzhab Jilid 2 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
  "Fikih Empat Madzhab Jilid 3 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
  "Fikih Empat Madzhab Jilid 4 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
  "Fikih Empat Madzhab Jilid 5 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
  "Fikih Empat Madzhab Jilid 6 by Syeikh Abdurrahman Al-Juzairi_djvu.html"
)

COPIED=0
MISSING=0

echo "Menyalin 25 berkas kitab dari: $SRC_DIR -> $DEST_DIR"
for f in "${FILES[@]}"; do
  if [[ -f "$SRC_DIR/$f" ]]; then
    cp -f "$SRC_DIR/$f" "$DEST_DIR/$f"
    echo "  [OK] $f"
    COPIED=$((COPIED + 1))
  else
    echo "  [TIDAK DITEMUKAN] $f"
    MISSING=$((MISSING + 1))
  fi
done

echo ""
echo "Selesai: $COPIED berkas tersalin, $MISSING tidak ditemukan."
echo "Jalankan server lokal (mis. 'python3 -m http.server 8000') lalu buka http://localhost:8000"
