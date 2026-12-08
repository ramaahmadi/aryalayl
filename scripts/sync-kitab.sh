#!/usr/bin/env bash
# ==============================================================================
# Aryalayl (ارياليل) — Skrip Sinkronisasi & Rename Otomatis 25 Berkas Kitab
#
# Fitur otomatis:
#   1. Menarik versi terbaru repositori dari GitHub (git pull --rebase --autostash)
#   2. Memindai ~/Downloads (Unicode NFD/NFC safe) & otomatis MENGUBAH NAMA
#      setiap berkas sesuai judul kitab yang rapi dan ramah URL ke kitab-pdf/:
#        - Sirah-Nabawiyah-Lengkap.html
#        - Al-Bidayah-wa-an-Nihayah-Jilid-01.html .. Jilid-11.html
#        - Badai-az-Zuhur-Muqaddimah.html, Jilid-01A/01B, Jilid-02..05.html
#        - Fikih-Empat-Madzhab-Jilid-01.html .. Jilid-06.html
#   3. Membuat kitab-pdf/manifest.json otomatis
#   4. Otomatis meringkas HTML bila ada file > 90 MB (batas GitHub 100 MB)
#   5. Otomatis git commit & git push origin main -> Vercel langsung redeploy!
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

echo "================================================================="
echo "  Aryalayl (ارياليل) — Sinkronisasi & Rename Otomatis 25 Kitab"
echo "================================================================="
echo "Sumber berkas : $SRC_DIR"
echo "Folder tujuan : $DEST_DIR"
echo ""

if [[ -d "$REPO_DIR/.git" ]]; then
  echo "[1/4] Menyinkronkan repositori dengan origin/main..."
  git -C "$REPO_DIR" pull --rebase --autostash origin main || {
    echo "  Peringatan: git pull dilewati (periksa koneksi atau status branch)."
  }
fi

echo "[2/4] Memindai, mengganti nama sesuai judul kitab & menyalin 25 berkas..."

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

# Pemetaan: (Nama file asli di Downloads -> Nama file baru sesuai judul kitab)
FILE_MAPPING = [
    ("Sirah Nabawiyah_djvu.html", "Sirah-Nabawiyah-Lengkap.html"),
    ("البداية والنهاية للامام ابن كثير جلد 1_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-01.html"),
    ("البداية والنهاية للامام ابن كثير جلد 2_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-02.html"),
    ("البداية والنهاية للامام ابن كثير جلد 3_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-03.html"),
    ("البداية والنهاية للامام ابن كثير جلد 4_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-04.html"),
    ("البداية والنهاية للامام ابن كثير جلد 5_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-05.html"),
    ("البداية والنهاية للامام ابن كثير جلد 6_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-06.html"),
    ("البداية والنهاية للامام ابن كثير جلد 7_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-07.html"),
    ("البداية والنهاية للامام ابن كثير جلد 8_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-08.html"),
    ("البداية والنهاية للامام ابن كثير جلد 9_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-09.html"),
    ("البداية والنهاية للامام ابن كثير جلد 10_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-10.html"),
    ("البداية والنهاية للامام ابن كثير جلد 11_djvu.html", "Al-Bidayah-wa-an-Nihayah-Jilid-11.html"),
    ("00_17749_djvu.html", "Badai-az-Zuhur-Muqaddimah.html"),
    ("01_17749a_djvu.html", "Badai-az-Zuhur-Jilid-01A.html"),
    ("01_17749b_djvu.html", "Badai-az-Zuhur-Jilid-01B.html"),
    ("02_17750_djvu.html", "Badai-az-Zuhur-Jilid-02.html"),
    ("03_17751_djvu.html", "Badai-az-Zuhur-Jilid-03.html"),
    ("04_17752_djvu.html", "Badai-az-Zuhur-Jilid-04.html"),
    ("05_17753_djvu.html", "Badai-az-Zuhur-Jilid-05.html"),
    ("Fikih Empat Madzhab Jilid 1 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-01.html"),
    ("Fikih Empat Madzhab Jilid 2 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-02.html"),
    ("Fikih Empat Madzhab Jilid 3 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-03.html"),
    ("Fikih Empat Madzhab Jilid 4 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-04.html"),
    ("Fikih Empat Madzhab Jilid 5 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-05.html"),
    ("Fikih Empat Madzhab Jilid 6 by Syeikh Abdurrahman Al-Juzairi_djvu.html", "Fikih-Empat-Madzhab-Jilid-06.html"),
]

def norm(name: str) -> str:
    return unicodedata.normalize("NFC", name).strip().lower()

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

GITHUB_SAFE_BYTES = 90 * 1024 * 1024  # 90 MB

def copy_or_slim(src_path: str, dst_path: str) -> int:
    size = os.path.getsize(src_path)
    if size <= GITHUB_SAFE_BYTES:
        shutil.copy2(src_path, dst_path)
        return os.path.getsize(dst_path)

    print(f"    -> File melebihi 90 MB ({size / (1024*1024):.1f} MB), meringkas HTML agar lolos batas GitHub...")
    with open(src_path, "r", encoding="utf-8", errors="ignore") as f:
        raw = f.read()
    text = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", raw, flags=re.I | re.S)
    text = re.sub(r"<[^>]+>", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    out_html = f"<!DOCTYPE html><html><head><meta charset='utf-8'></head><body><pre>{text}</pre></body></html>"
    with open(dst_path, "w", encoding="utf-8") as f:
        f.write(out_html)
    return os.path.getsize(dst_path)

manifest_files = []
missing = []

for src_name, clean_name in FILE_MAPPING:
    dst_path = os.path.join(dest_dir, clean_name)
    src_path = available.get(norm(src_name)) or available.get(norm(clean_name))

    if src_path:
        final_size = copy_or_slim(src_path, dst_path)
        print(f"  [OK] {clean_name}  <-  {os.path.basename(src_path)} ({final_size / 1024:.0f} KB)")
        manifest_files.append({
            "fileName": clean_name,
            "sourceFileName": src_name,
            "bytes": final_size,
        })
    elif os.path.isfile(dst_path):
        final_size = os.path.getsize(dst_path)
        print(f"  [ADA] {clean_name} ({final_size / 1024:.0f} KB)")
        manifest_files.append({
            "fileName": clean_name,
            "sourceFileName": src_name,
            "bytes": final_size,
        })
    else:
        missing.append((src_name, clean_name))
        print(f"  [BELUM DITEMUKAN] {clean_name} (dicari: {src_name})")

manifest = {
    "generatedAt": datetime.now(timezone.utc).isoformat(),
    "totalExpected": len(FILE_MAPPING),
    "syncedCount": len(manifest_files),
    "files": manifest_files,
}

with open(os.path.join(dest_dir, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print("")
print(f"[3/4] Manifest diperbarui: {manifest['syncedCount']}/{manifest['totalExpected']} berkas siap di kitab-pdf/.")
if missing:
    print(f"      Belum ditemukan di {src_dir}: {len(missing)} berkas.")
PYEOF

if [[ "$AUTO_PUSH" -eq 1 && -d "$REPO_DIR/.git" ]]; then
  echo ""
  echo "[4/4] Memeriksa perubahan untuk commit & push ke GitHub (auto-redeploy Vercel)..."
  git -C "$REPO_DIR" add kitab-pdf/
  if git -C "$REPO_DIR" diff --cached --quiet; then
    echo "  Tidak ada berkas baru untuk di-commit. Semua berkas sudah sinkron!"
  else
    SYNCED_COUNT="$(python3 -c 'import json; print(json.load(open("'"$DEST_DIR"'/manifest.json"))["syncedCount"])')"
    git -C "$REPO_DIR" commit -m "chore(kitab): upload & rename ${SYNCED_COUNT}/25 berkas kitab sesuai judul"
    git -C "$REPO_DIR" push origin main
    echo ""
    echo "BERHASIL! ${SYNCED_COUNT}/25 berkas kitab telah diubah namanya & di-push ke GitHub."
    echo "Vercel sedang otomatis redeploy -> https://aryalayl.vercel.app"
  fi
else
  echo ""
  echo "[4/4] Mode lokal (--no-push): berkas tersimpan di $DEST_DIR."
fi
