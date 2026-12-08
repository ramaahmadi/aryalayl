#!/usr/bin/env bash
# Klik dua kali berkas ini di Finder macOS untuk menyinkronkan otomatis
# seluruh 25 berkas kitab _djvu.html dari ~/Downloads ke GitHub & Vercel.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
bash "$SCRIPT_DIR/sync-kitab.sh"

echo ""
read -n 1 -s -r -p "Tekan tombol apa saja untuk menutup jendela ini..."
echo ""
