1. Repository Description
   Bahasa Inggris :
Modular Discord OwO auto-farm tool built with TypeScript, featuring a real-time Nightmare Red web control panel, WebSocket live logs, anti-ban randomized delays, auto-sleep, and captcha detection. (Educational purposes)

   Bahasa Indonesia:
Tool automasi Discord OwO Auto Farm modular berbasis TypeScript dengan Control Panel Web bertema Nightmare Red, live log WebSocket, delay acak anti-ban, auto-sleep, dan deteksi captcha. (Untuk tujuan edukasi)

    typescript nodejs express websocket discord owo-bot automation control-panel


# 🩸 NIGHTMARE — Discord OwO Auto Farm & Control Panel

Sistem otomatisasi Discord OwO Auto Farm modular berkinerja tinggi yang dibangun sesuai spesifikasi teknis `plan.md` dengan antarmuka **Control Panel Web bertema Nightmare Red**.

---

## 📸 Fitur Utama (Berdasarkan `plan.md`)

- **🩸 Control Panel Web Bertema Merah Nightmare (`http://localhost:3000`)**:
  - Tampilan visual eksklusif dark-cybernetic & blood-red glow.
  - Live console terminal log dengan WebSocket real-time.
  - Panel statistik perburuan (Hunt, Battle, Pray/Curse, Lootbox, Gems, Quotes, Captchas, Uptime).
  - Kontrol ON/OFF untuk seluruh modul tanpa perlu restart terminal.
- **🏹 Core Auto Farming**:
  - `autoHunt` (`owo h`) & `autoBattle` (`owo b`) dengan delay natural dan acak.
  - `autoPray` & `autoCurse` setiap interval 5 menit.
  - `autoDaily` mengklaim daily reward otomatis setiap hari.
  - `autoLootbox` & `autoUseGems` (`owo lb all` & `owo crate all`) setiap 10 menit.
  - `autoLevelQuote` mengirim kutipan bertema gelap dari `quotes.ts` untuk XP leveling.
- **🛡️ Sistem Keamanan & Anti-Ban**:
  - **Auto Sleep**: Istirahat acak 5–12 menit secara otomatis di sela-sela puluhan sesi perburuan untuk mensimulasikan pola manusia.
  - **Deteksi Captcha**: Langsung menghentikan proses farming otomatis saat terdeteksi pesan verifikasi/captcha dari OwO dan membunyikan alarm visual di Control Panel.
  - **Auto Resume**: Otomatis melanjutkan farming setelah jeda/verifikasi.
  - **Pencegah Rate Limit**: Jeda waktu acak antar-siklus (default: 14.000 ms – 22.000 ms).

---

## 🚀 Cara Menjalankan

### Cara 1: Menggunakan File Batch (Paling Praktis)
Cukup klik dua kali (double click) file:
```bat
run.bat
```
Browser akan otomatis membuka `http://localhost:3000` dan server engine akan berjalan.

### Cara 2: Melalui Terminal
```bash
# Jalankan langsung dengan TSX
npm start
# Atau mode dev
npm run dev
```

---

## ⚙️ Konfigurasi Awal (Control Panel)

1. Buka browser di [http://localhost:3000](http://localhost:3000).
2. Masukkan **Discord User Token** dan **Target Channel ID** tempat Anda ingin bot melakukan farming.
3. Klik tombol **SIMPAN KREDENSIAL**.
4. Aktifkan/nonaktifkan fitur yang diinginkan di kolom modul.
5. Klik **▶ START FARM**.

---

## ⚠️ Disclaimer & Lisensi

Proyek ini dibuat untuk tujuan edukasi. Penggunaan *self-bot* atau automasi akun pengguna melanggar *Terms of Service* Discord—risiko penggunaan ditanggung oleh pengguna.

**Copyright © 2026 by hertoddd** — Dirilis di bawah lisensi [MIT](LICENSE).
