# Aryalayl (ارياليل)

**Aryalayl** (*Alif · Ra · Ya · Alif · Lam · Ya · Lam* — `ارياليل`) adalah website Islam interaktif dan modern yang menghimpun peta perjalanan sejarah peradaban Islam, perpustakaan empat kitab klasik monumental (25 jilid/berkas penuh), berbagai disiplin pemahaman Islam, serta Studio Kutipan Islami khusus untuk dibagikan ke **Instagram** dan berbagai media sosial lainnya.

## Fitur Utama

1. **Atlas Peta Perjalanan Sejarah Interaktif**
   - Empat rute sejarah dengan jalur animasi, zoom/pan, dan mode **Putar Perjalanan**: *Rute Sirah & Hijrah*, *Bentang Kekhalifahan*, *Rihlah Ilmu & Hadits*, dan *Jalur Dakwah Nusantara*.
   - Setiap kota memuat kronik sejarah, tokoh utama, rujukan kitab langsung, dan kutipan siap bagikan ke Instagram.
2. **Perpustakaan Kitab Lengkap (4 Karya · 25 Berkas `_djvu.html`)**
   - *Al-Bidayah wa an-Nihayah* — Imam Ibnu Katsir (Jilid 1–11 lengkap)
   - *Bada'i az-Zuhur fi Waqa'i ad-Duhur* — Imam Ibnu Iyas (Muqaddimah & Jilid 1A–5, 7 berkas)
   - *Fikih Empat Madzhab* — Syaikh Abdurrahman Al-Juzairi (Jilid 1–6 lengkap)
   - *Sirah Nabawiyah* Lengkap
   - Dilengkapi Pembaca Kitab bawaan dengan dukungan auto-load `kitab-pdf/`, pemuatan lokal massal (drag-and-drop / multi-file), paginasi teks besar, pencarian dalam kitab, mode RTL/LTR, tema baca (*Terang*, *Manuskrip Sepia*, *Malam Aryalayl*), bookmark `localStorage`, dan fitur kutip langsung ke Instagram.
3. **Khazanah Pemahaman Islam & Matriks 4 Madzhab**
   - Pembahasan terstruktur: Aqidah & Tauhid, Ulumul Qur'an & Tafsir, Ulumul Hadits, Fikih & Maqashid Syariah, Tasawwuf & Tazkiyatun Nafs, serta Filsafat & Sains Peradaban Islam.
   - Matriks perbandingan interaktif *Fikih Empat Madzhab* (Hanafi, Maliki, Syafi'i, Hanbali).
4. **Studio Kutipan Islami & Share Khusus Instagram**
   - Generator kartu kutipan **1080p PNG** berbasis HTML5 Canvas dalam 3 rasio (**IG Story 9:16**, **IG Feed 4:5**, **IG Square 1:1**) dan 4 tema visual (*Layl Indigo*, *Manuskrip*, *Zamrud Cordoba*, *Senja Hijaz*).
   - Salin caption + hashtag Instagram otomatis, Web Share API untuk berbagi langsung dari perangkat seluler, serta tautan share ke WhatsApp, X, Telegram, Facebook, dan Threads.

## Menjalankan & Menghubungkan 25 Berkas Kitab `_djvu.html`

1. Salin 25 berkas `_djvu.html` Anda ke `kitab-pdf/` dengan menjalankan:
   ```bash
   bash scripts/sync-kitab.sh
   ```
   *(Atau langsung klik tombol **Muat Berkas _djvu.html Lokal** di dalam website dan pilih berkas dari folder Downloads.)*
2. Jalankan server lokal di folder proyek:
   ```bash
   python3 -m http.server 8000
   ```
3. Buka `http://localhost:8000` di browser Anda.