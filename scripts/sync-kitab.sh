#!/usr/bin/env bash
# ==============================================================================
# Aryalayl (ارياليل) — Skrip Sinkronisasi Otomatis 25 Berkas Kitab _djvu.html
#
# Fitur otomatis:
#   1. Menarik versi terbaru repositori dari GitHub (git pull --rebase --autostash)
#   2. Mencocokkan 25 berkas _djvu.html dari ~/Downloads (mendukung Unicode
#      macOS NFD/NFC untuk nama berkas berbahasa Arab secara akurat)
#   3. Menyalin ke kitab-pdf/ & membuat kitab-pdf/manifest.json otomatis
#   4. Jika berkas > 90 MB (batas GitHub 100 MB), otomatis meringkas tag HTML
#      berlebih tanpa menghilangkan teks isi kitab
#   5. Otomatis git commit & git push ke main agar Vercel langsung redeploy!
#
# Cara pakai di Mac:
#   bash scripts/sync-kitab.sh
#   bash scripts/sync-kitab.sh "/path/ke/folder/lain"
#   bash scripts/sync-kitab.sh --no-push     (hanya sinkron lokal tanpa push)
# ==============================================================================

set -euo pipefail

AUTO_PUSH=1
SRC_DIR="$HOME/Downloads"

for arg in "$@"; do
  case "$arg" in
    --no-push)
      AUTO_PUSH=0
      ;;
    *)
      SRC_DIR="$arg"
      ;;
  esac
done

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DEST_DIR="$REPO_DIR/kitab-pdf"
mkdir -p "$DEST_DIR"

echo "============================================================"
echo "  Aryalayl (ارياليل) — Sinkronisasi Otomatis 25 Berkas Kitab"
echo "============================================================"
echo "Sumber berkas : $SRC_DIR"
echo "Folder tujuan : $DEST_DIR"
echo ""

# 1. Tarik perubahan terbaru dari GitHub agar tidak bentrok saat push
if [[ -d "$REPO_DIR/.git" ]]; then
  echo "[1/4] Menyinkronkan repositori dengan origin/main..."
  git -C "$REPO_DIR" pull --rebase --autostash origin main || {
    echo "  Peringatan: git pull dilewati (periksa koneksi atau status branch)."
  }
fi

# 2. Sinkronisasi Unicode-safe (macOS NFD <-> NFC) + pembuatan manifest.json via Python 3
echo "[2/4] Memindai & menyalin 25 berkas _djvu.html..."

python3 - "$SRC_DIR" "$DEST_DIR" <<'PYEOF'
import json
import os
import re
import shutil
import sys
import unicodedata
from datetime import datetime, timezone

src_dir = os.path.expanduser(sys.argv[1])
dest_dir = sys.argv[2]

EXPECTED_FILES = [
    "Sirah Nabawiyah_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 1_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 2_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 3_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 4_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 5_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 6_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 7_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 8_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 9_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 10_djvu.html",
    "البداية والنهاية للامام ابن كثير جلد 11_djvu.html",
    "00_17749_djvu.html",
    "01_17749a_djvu.html",
    "01_17749b_djvu.html",
    "02_17750_djvu.html",
    "03_17751_djvu.html",
    "04_17752_djvu.html",
    "05_17753_djvu.html",
    "Fikih Empat Madzhab Jilid 1 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
    "Fikih Empat Madzhab Jilid 2 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
    "Fikih Empat Madzhab Jilid 3 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
    "Fikih Empat Madzhab Jilid 4 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
    "Fikih Empat Madzhab Jilid 5 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
    "Fikih Empat Madzhab Jilid 6 by Syeikh Abdurrahman Al-Juzairi_djvu.html",
]

def norm(name: str) -> str:
    return unicodedata.normalize("NFC", name).strip().lower()

# Indeks seluruh file .html/.htm di src_dir (maks kedalaman 2 agar tetap cepat)
available = {}
if os.path.isdir(src_dir):
    for root, dirs, files in os.walk(src_dir):
        depth = root[len(src_dir):].count(os.sep)
        if depth > 2:
            dirs[:] = []
            continue
        for fname in files:
            if fname.lower().endswith((".html", ".htm")):
                key = norm(fname)
                if key not in available:
                    available[key] = os.path.join(root, fname)

GITHUB_SAFE_BYTES = 90 * 1024 * 1024  # 90 MB safety margin

def copy_or_slim(src_path: str, dst_path: str) -> int:
    size = os.path.getsize(src_path)
    if size <= GITHUB_SAFE_BYTES:
        shutil.copy2(src_path, dst_path)
        return os.path.getsize(dst_path)

    # Jika file > 90 MB, bersihkan tag HTML berlebihan & simpan teks bersih dalam <pre>
    print(f"    -> File melebihi 90 MB ({size / (1024*1024):.1f} MB), mengoptimalkan HTML agar lolos batas GitHub...")
    with open(src_path, "r", encoding="utf-8", errors="ignore") as f:
        raw = f.read()
    text = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", raw, flags=re.I | re.S)
    text = re.sub(r"<[^>]+>", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    out_html = f"<!DOCTYPE html><html><head><meta charset='utf-8'></head><body><pre>{text}</pre></body></html>"
    with open(dst_path, "w", encoding="utf-8") as f:
        f.write(out_html)
    return os.path.getsize(dst_path)

copied = 0
already_present = 0
missing = []
manifest_files = []

for canonical in EXPECTED_FILES:
    dst_path = os.path.join(dest_dir, canonical)
    src_path = available.get(norm(canonical))

    if src_path:
        final_size = copy_or_slim(src_path, dst_path)
        copied += 1
        print(f"  [OK] {canonical} ({final_size / 1024:.0f} KB)")
        manifest_files.append({"fileName": canonical, "bytes": final_size})
    elif os.path.isfile(dst_path):
        final_size = os.path.getsize(dst_path)
        already_present += 1
        print(f"  [ADA] {canonical} ({final_size / 1024:.0f} KB)")
        manifest_files.append({"fileName": canonical, "bytes": final_size})
    else:
        missing.append(canonical)
        print(f"  [BELUM DITEMUKAN] {canonical}")

manifest = {
    "generatedAt": datetime.now(timezone.utc).isoformat(),
    "totalExpected": len(EXPECTED_FILES),
    "syncedCount": len(manifest_files),
    "files": manifest_files,
}

manifest_path = os.path.join(dest_dir, "manifest.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print("")
print(f"[3/4] Manifest diperbarui: {manifest['syncedCount']}/{manifest['totalExpected']} berkas siap dibaca.")
if missing:
    print(f"      Belum ditemukan di {src_dir}: {len(missing)} berkas.")
PYEOF

# 4. Otomatis commit & push ke GitHub untuk memicu redeploy Vercel
if [[ "$AUTO_PUSH" -eq 1 && -d "$REPO_DIR/.git" ]]; then
  echo ""
  echo "[4/4] Memeriksa perubahan untuk commit & push ke GitHub (auto-redeploy Vercel)..."
  git -C "$REPO_DIR" add kitab-pdf/
  if git -C "$REPO_DIR" diff --cached --quiet; then
    echo "  Tidak ada berkas baru untuk di-commit. Semua berkas sudah sinkron!"
  else
    SYNCED_COUNT="$(python3 -c 'import json; print(json.load(open("'"$DEST_DIR"'/manifest.json"))["syncedCount"])')"
    git -C "$REPO_DIR" commit -m "chore(kitab): sync ${SYNCED_COUNT}/25 berkas kitab _djvu.html"
    git -C "$REPO_DIR" push origin main
    echo ""
    echo "BERHASIL! ${SYNCED_COUNT}/25 berkas kitab telah di-push ke GitHub."
    echo "Vercel sedang otomatis redeploy -> https://aryalayl.vercel.app"
  fi
else
  echo ""
  echo "[4/4] Mode lokal (--no-push): berkas tersimpan di $DEST_DIR."
fi
