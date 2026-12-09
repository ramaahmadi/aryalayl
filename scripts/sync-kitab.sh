#!/usr/bin/env bash
# ==============================================================================
# Aryalayl (ارياليل) — Skrip Sinkronisasi Otomatis Kitab (.epub & _djvu.html)
#
# Mendukung otomatis KEDUA format berkas di ~/Downloads:
#   - .epub (mis. البداية والنهاية للامام ابن كثير جلد 1..11.epub, 00_17749..05_17753.epub)
#   - _djvu.html (Sirah Nabawiyah, Al-Bidayah, Bada'i az-Zuhur, Fikih 4 Madzhab)
#
# Otomatis mengekstrak teks lengkap dari .epub / .html, mengubah nama sesuai judul
# kitab di folder kitab-pdf/, membuat manifest.json, dan push ke GitHub/Vercel!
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
echo "  Aryalayl (ارياليل) — Sinkronisasi Otomatis (.epub & _djvu.html)"
echo "================================================================="
echo "Sumber berkas : $SRC_DIR"
echo "Folder tujuan : $DEST_DIR"
echo ""

if [[ -d "$REPO_DIR/.git" ]]; then
  echo "[1/4] Menyinkronkan repositori dengan origin/main..."
  git -C "$REPO_DIR" pull --rebase --autostash origin main || true
fi

echo "[2/4] Memindai berkas .epub & _djvu.html serta mengganti nama sesuai judul..."

python3 - "$SRC_DIR" "$DEST_DIR" <<'PYEOF'
import html
import json
import os
import re
import shutil
import sys
import unicodedata
import zipfile
from datetime import datetime, timezone

src_dir = os.path.expanduser(sys.argv[1])
dest_dir = sys.argv[2]

# Pemetaan: (Daftar kandidat nama asli [.epub / _djvu.html], Nama file rapi di kitab-pdf/)
FILE_MAPPING = [
    (["Sirah Nabawiyah.epub", "Sirah Nabawiyah_djvu.html"], "Sirah-Nabawiyah-Lengkap.html"),
    (["البداية والنهاية للامام ابن كثير جلد 1.epub", "البداية والنهاية للامام ابن كثير جلد 1_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-01.html"),
    (["البداية والنهاية للامام ابن كثير جلد 2.epub", "البداية والنهاية للامام ابن كثير جلد 2_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-02.html"),
    (["البداية والنهاية للامام ابن كثير جلد 3.epub", "البداية والنهاية للامام ابن كثير جلد 3_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-03.html"),
    (["البداية والنهاية للامام ابن كثير جلد 4.epub", "البداية والنهاية للامام ابن كثير جلد 4_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-04.html"),
    (["البداية والنهاية للامام ابن كثير جلد 5.epub", "البداية والنهاية للامام ابن كثير جلد 5_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-05.html"),
    (["البداية والنهاية للامام ابن كثير جلد 6.epub", "البداية والنهاية للامام ابن كثير جلد 6_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-06.html"),
    (["البداية والنهاية للامام ابن كثير جلد 7.epub", "البداية والنهاية للامام ابن كثير جلد 7_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-07.html"),
    (["البداية والنهاية للامام ابن كثير جلد 8.epub", "البداية والنهاية للامام ابن كثير جلد 8_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-08.html"),
    (["البداية والنهاية للامام ابن كثير جلد 9.epub", "البداية والنهاية للامام ابن كثير جلد 9_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-09.html"),
    (["البداية والنهاية للامام ابن كثير جلد 10.epub", "البداية والنهاية للامام ابن كثير جلد 10_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-10.html"),
    (["البداية والنهاية للامام ابن كثير جلد 11.epub", "البداية والنهاية للامام ابن كثير جلد 11_djvu.html"], "Al-Bidayah-wa-an-Nihayah-Jilid-11.html"),
    (["00_17749.epub", "00_17749_djvu.html"], "Badai-az-Zuhur-Muqaddimah.html"),
    (["01_17749a.epub", "01_17749a_djvu.html"], "Badai-az-Zuhur-Jilid-01A.html"),
    (["01_17749b.epub", "01_17749b_djvu.html"], "Badai-az-Zuhur-Jilid-01B.html"),
    (["02_17750.epub", "02_17750_djvu.html"], "Badai-az-Zuhur-Jilid-02.html"),
    (["03_17751.epub", "03_17751_djvu.html"], "Badai-az-Zuhur-Jilid-03.html"),
    (["04_17752.epub", "04_17752_djvu.html"], "Badai-az-Zuhur-Jilid-04.html"),
    (["05_17753.epub", "05_17753_djvu.html"], "Badai-az-Zuhur-Jilid-05.html"),
    (["Fikih Empat Madzhab Jilid 1 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 1 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-01.html"),
    (["Fikih Empat Madzhab Jilid 2 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 2 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-02.html"),
    (["Fikih Empat Madzhab Jilid 3 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 3 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-03.html"),
    (["Fikih Empat Madzhab Jilid 4 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 4 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-04.html"),
    (["Fikih Empat Madzhab Jilid 5 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 5 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-05.html"),
    (["Fikih Empat Madzhab Jilid 6 by Syeikh Abdurrahman Al-Juzairi.epub", "Fikih Empat Madzhab Jilid 6 by Syeikh Abdurrahman Al-Juzairi_djvu.html"], "Fikih-Empat-Madzhab-Jilid-06.html"),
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
            if fname.lower().endswith((".epub", ".html", ".htm")):
                key = norm(fname)
                if key not in available:
                    available[key] = os.path.join(root, fname)

def strip_html(raw: str) -> str:
    txt = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", raw, flags=re.I | re.S)
    txt = re.sub(r"</(p|div|h[1-6]|li|br|tr)>", "\n\n", txt, flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = html.unescape(txt)
    txt = re.sub(r"[ \t]{2,}", " ", txt)
    txt = re.sub(r"\n{3,}", "\n\n", txt)
    return txt.strip()

def extract_epub_to_html(epub_path: str, dst_path: str) -> int:
    chunks = []
    with zipfile.ZipFile(epub_path, "r") as zf:
        names = sorted(
            n for n in zf.namelist()
            if n.lower().endswith((".xhtml", ".html", ".htm")) and "nav" not in os.path.basename(n).lower()
        )
        for name in names:
            try:
                raw = zf.read(name).decode("utf-8", errors="ignore")
                cleaned = strip_html(raw)
                if len(cleaned) > 20:
                    chunks.append(cleaned)
            except Exception:
                continue
    full_text = "\n\n".join(chunks)
    out_html = f"<!DOCTYPE html><html><head><meta charset='utf-8'></head><body><pre>{html.escape(full_text)}</pre></body></html>"
    with open(dst_path, "w", encoding="utf-8") as f:
        f.write(out_html)
    return os.path.getsize(dst_path)

GITHUB_SAFE_BYTES = 90 * 1024 * 1024

def convert_or_copy(src_path: str, dst_path: str) -> int:
    if src_path.lower().endswith(".epub"):
        return extract_epub_to_html(src_path, dst_path)
    if os.path.getsize(src_path) <= GITHUB_SAFE_BYTES:
        shutil.copy2(src_path, dst_path)
        return os.path.getsize(dst_path)
    with open(src_path, "r", encoding="utf-8", errors="ignore") as f:
        cleaned = strip_html(f.read())
    out_html = f"<!DOCTYPE html><html><head><meta charset='utf-8'></head><body><pre>{html.escape(cleaned)}</pre></body></html>"
    with open(dst_path, "w", encoding="utf-8") as f:
        f.write(out_html)
    return os.path.getsize(dst_path)

manifest_files = []
missing = 0

for candidates, clean_name in FILE_MAPPING:
    dst_path = os.path.join(dest_dir, clean_name)
    found_path = None
    for cand in candidates + [clean_name]:
        if norm(cand) in available:
            found_path = available[norm(cand)]
            break

    if found_path:
        final_size = convert_or_copy(found_path, dst_path)
        print(f"  [OK] {clean_name}  <-  {os.path.basename(found_path)} ({final_size / 1024:.0f} KB)")
        manifest_files.append({"fileName": clean_name, "sourceFileName": os.path.basename(found_path), "bytes": final_size})
    elif os.path.isfile(dst_path):
        final_size = os.path.getsize(dst_path)
        print(f"  [ADA] {clean_name} ({final_size / 1024:.0f} KB)")
        manifest_files.append({"fileName": clean_name, "sourceFileName": candidates[0], "bytes": final_size})
    else:
        missing += 1
        print(f"  [BELUM DITEMUKAN] {clean_name}")

manifest = {
    "generatedAt": datetime.now(timezone.utc).isoformat(),
    "totalExpected": len(FILE_MAPPING),
    "syncedCount": len(manifest_files),
    "files": manifest_files,
}
with open(os.path.join(dest_dir, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"\n[3/4] Manifest diperbarui: {manifest['syncedCount']}/{manifest['totalExpected']} berkas siap di kitab-pdf/.")
PYEOF

if [[ "$AUTO_PUSH" -eq 1 && -d "$REPO_DIR/.git" ]]; then
  echo ""
  echo "[4/4] Commit & push ke GitHub untuk auto-redeploy Vercel..."
  git -C "$REPO_DIR" add kitab-pdf/
  if git -C "$REPO_DIR" diff --cached --quiet; then
    echo "  Tidak ada berkas baru untuk di-commit."
  else
    SYNCED_COUNT="$(python3 -c 'import json; print(json.load(open("'"$DEST_DIR"'/manifest.json"))["syncedCount"])')"
    git -C "$REPO_DIR" commit -m "chore(kitab): sync ${SYNCED_COUNT}/25 kitab (.epub/_djvu.html) sesuai judul"
    git -C "$REPO_DIR" push origin main
    echo "BERHASIL! Vercel sedang otomatis redeploy -> https://aryalayl.vercel.app"
  fi
fi
