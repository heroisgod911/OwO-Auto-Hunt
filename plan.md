Rencana Pengembangan (Project Plan)
Dokumen ini berisi rincian spesifikasi teknis, referensi repositori, struktur direktori, daftar fitur, panduan penggunaan, skema konfigurasi, dan standar pemeliharaan untuk sistem otomatisasi berbasis TypeScript.

1. Informasi & Spesifikasi Proyek
Nama Proyek: OwO (4.0.0-alpha-2.7)
Judul Referensi: Discord OwO Tool Farm — Lfathh Auto OwO (Auto Farm Owo Bot Discord)
Repositori Utama: github.com/lfathh/OwO.git
Checklist & Dokumentasi Eksternal (Notion): OwO Checklist
Referensi Upstream / Issue Tracker: github.com/Kyou-Izumi/advanced-discord-owo-tool-farm
Bahasa & Runtime: TypeScript (ES Module), Node.js >=16
Lisensi: MIT (Open Source)
Topik & Tagar Repositori: autofarm, discord, discordbot, node-js, owo-bot, owo-self-bot, owobot, selfbot, selfbot-discord
Skrip Pengembangan & Eksekusi
Perintah	Deskripsi
npm run setup	Menginstal seluruh dependensi proyek (npm install)
npm run dev	Menjalankan aplikasi dalam mode pengembangan (NODE_ENV=development)
npm start	Menjalankan langsung file TypeScript utama (npx tsx index.ts)
npm run build	Mengompilasi kode TypeScript dan menyelesaikan path alias (tsc && tsc-alias)
npm run start:js	Menjalankan hasil kompilasi JavaScript (node dest/index.js)
2. Arsitektur & Stack Teknologi (package.json)
Integrasi Discord: discord.js-selfbot-v13 untuk koneksi klien (via Token maupun QR Code) dan interaksi pesan/RPC.
Antarmuka CLI & Tampilan Terminal: yargs (parsing argumen CLI), @inquirer/core & @inquirer/prompts (prompt interaktif), serta chalk (pewarnaan output terminal).
HTTP Client & Manajemen Sesi: axios, axios-cookiejar-support, dan tough-cookie untuk komunikasi API serta pengelolaan cookie sesi web.
Penyelesaian Captcha: 2captcha untuk integrasi layanan penyelesaian captcha pihak ketiga.
Validasi & Utilitas Data: zod untuk validasi skema konfigurasi, lodash untuk manipulasi data, dan adm-zip untuk penanganan arsip/pembaruan.
Logging & Notifikasi: winston dan debug untuk pencatatan log sistem, serta node-notifier untuk notifikasi desktop.
3. Struktur Direktori Proyek
Menggabungkan struktur inti dari repositori referensi (assets/, doc/security/, src/, run.bat, SECURITY.md, index.ts) dengan arsitektur modular berbasis Single Responsibility Principle (SRP):

Project-root/
│
├── .github/                      # Workflow & konfigurasi GitHub Actions
├── .gitignore
├── index.ts
├── package.json
├── tsconfig.json
├── README.md
├── run.bat
├── test.js
├── LICENSE
├── SECURITY.md
├── CHANGELOG.md
├── obfuscate.cmd
│
├───assets/                       # Aset visual dokumentasi (logo.png)
│
├───docs/                         # Dokumentasi & referensi keamanan (doc/security)
│   └───security/
│       └───[Mid0aria] owofarmbot_stable/
│
├───logs/
│   └── console.log
│
├───src/
│
│   ├───main/                     # App entry and orchestration
│   │   ├── App.ts                # Entry composition root
│   │   └── Bootstrap.ts          # Initialization logic (e.g., run.ts logic)
│
│   ├───core/                     # Domain logic (SRP modules here)
│   │   ├── BaseAgent.ts
│   │   ├── CommandExecutor.ts
│   │   ├── QuestManager.ts
│   │   ├── InventoryManager.ts
│   │   ├── StateTracker.ts
│   │   ├── AutomationScheduler.ts
│   │   ├── DiscordClientManager.ts
│   │   └── LoginManager.ts
│
│   ├───config/                   # Configuration management
│   │   ├── ConfigManager.ts
│   │   ├── ConfigEditor.ts
│   │   ├── ConfigStorage.ts
│   │   ├── CLIAccountSelector.ts
│   │   └── prompts/              # Subfolder for all CLI prompt helpers
│   │       ├── notifyPrompts.ts
│   │       ├── tokenPrompt.ts
│   │       └── otherPrompts.ts
│
│   ├───commands/                 # CLI or bot commands
│   │   ├── config.ts
│   │   ├── help.ts
│   │   ├── say.ts
│   │   └── ...
│
│   ├───features/                 # Isolated features (can later be converted into plugins)
│   │   ├── captcha.ts
│   │   ├── checklist.ts
│   │   ├── notify.ts
│   │   ├── presence.ts
│   │   ├── quest.ts
│   │   ├── sweeper.ts
│   │   ├── update.ts
│   │   └── ...
│   │
│   ├───handlers/                 # Event/message handlers
│   │   ├── commandHandler.ts
│   │   ├── dmsHandler.ts
│   │   └── owoHandler.ts
│   │
│   ├───security/                 # Encryption/decryption modules
│   │   ├── encrypt.ts
│   │   ├── decrypt.ts
│   │   └── ...
│   │
│   ├───shared/                   # Shared utilities and helpers
│   │   ├── logger.ts
│   │   ├── utils.ts
│   │   └── timeHandler.ts
│   │
│   ├───typings/                  # Type definitions and constants
│   │   ├── typings.ts
│   │   └── quotes.ts
│
└───tree.txt                      # Old structure snapshot (reference)
Pemetaan Tanggung Jawab Modul (src/)
main/: Titik masuk utama dan orkestrasi inisialisasi aplikasi (App.ts, Bootstrap.ts).
core/: Logika inti domain aplikasi, meliputi manajemen siklus hidup agen (BaseAgent.ts), eksekusi perintah & sistem delay (CommandExecutor.ts), penjadwalan otomatisasi (AutomationScheduler.ts), pelacakan status (StateTracker.ts), manajemen inventaris/quest (InventoryManager.ts, QuestManager.ts), serta pengelolaan koneksi & autentikasi klien (DiscordClientManager.ts, LoginManager.ts).
config/: Manajemen penyimpanan, penyuntingan, pemilihan akun CLI, serta prompt interaktif (notifyPrompts.ts, tokenPrompt.ts, otherPrompts.ts).
commands/: Definisi perintah interaktif yang dapat dijalankan pengguna melalui bot maupun CLI (config.ts, help.ts, say.ts) dengan dukungan useCustomPrefix.
features/: Modul fitur terisolasi yang dirancang siap dikembangkan menjadi sistem plugin (captcha.ts, checklist.ts, notify.ts, presence.ts, quest.ts, sweeper.ts, update.ts).
handlers/: Penangan event dan pesan masuk dari perintah pengguna, DM, maupun respons bot OwO (commandHandler.ts, dmsHandler.ts, owoHandler.ts).
security/: Modul enkripsi dan dekripsi data sensitif (encrypt.ts, decrypt.ts).
shared/: Utilitas bersama untuk pencatatan log (logger.ts), fungsi pembantu umum (utils.ts), dan manajemen waktu/interval (timeHandler.ts).
typings/: Definisi tipe TypeScript global (typings.ts) serta penyimpanan daftar kutipan acak (quotes.ts).
4. Antarmuka, Autentikasi & Kontrol Pengguna
[x] Dual Account Login (src/core/LoginManager.ts): Mendukung 2 metode autentikasi akun, yakni melalui Token maupun pemindaian QR Code.
[x] CLI Support (src/config/): Dukungan antarmuka baris perintah interaktif menggunakan yargs dan @inquirer/prompts untuk pemilihan akun, konfigurasi awal, dan pemantauan di terminal.
[x] Internationalization (Multi-Language Support): Dukungan sistem terjemahan multi-bahasa untuk antarmuka CLI dan pesan log sistem.
[x] Selfbot Commands & Custom Prefix (src/commands/, src/handlers/commandHandler.ts): Perintah kustom yang dapat dijalankan langsung melalui akun selfbot (mendukung pengaturan useCustomPrefix) untuk mengontrol fitur (config, help, say, start/stop, status, dll.).
[x] Prompt Sent Command with Time (src/shared/logger.ts, src/shared/timeHandler.ts): Menampilkan log/prompt setiap perintah yang dikirim lengkap dengan stempel waktu (timestamp) yang akurat menggunakan winston dan chalk.
[x] Cool Activities (showRPC - src/features/presence.ts): Menampilkan status aktivitas kustom (Discord Rich Presence / Custom Status) pada profil akun.
[x] Clean Code & Open Source: Struktur kode modular yang bersih dan terbuka untuk kontribusi komunitas.
5. Sistem Deteksi & Penyelesaian Captcha
[x] Automatic Stop on Captcha Detected (src/core/StateTracker.ts, src/handlers/owoHandler.ts): Menghentikan seluruh aktivitas otomatisasi secara instan ketika sistem mendeteksi adanya verifikasi captcha.
[x] Attempt to Solve Captcha by Using 3rd Party Captcha-API Website (src/features/captcha.ts): Integrasi pustaka 2captcha untuk mencoba menyelesaikan captcha secara otomatis.
[x] Solve Captcha from OwO Website (src/features/captcha.ts): Dukungan penyelesaian verifikasi captcha berbasis web dari situs owobot.com/captcha menggunakan manajemen sesi axios dan tough-cookie.
[x] Huntbot Captcha Solving API (Beta Version, Currently Free) (src/features/captcha.ts): Integrasi API khusus versi Beta (gratis) untuk menyelesaikan captcha pada fitur Huntbot.
[x] DMs Selfbot Account to Send Captcha Answer to OwO (src/handlers/dmsHandler.ts): Alur penyelesaian manual berbantuan di mana pengguna mengirimkan jawaban captcha melalui DM ke akun selfbot, lalu selfbot meneruskannya ke OwO (user -> selfbot -> OwO).
[x] Automatic Resume on Captcha Solved (autoResume - src/core/AutomationScheduler.ts): Melanjutkan kembali siklus otomatisasi secara otomatis setelah captcha berhasil diselesaikan.
6. Otomatisasi Fitur & Gameplay OwO
[x] Auto Sleep (autoSleep - src/core/AutomationScheduler.ts, src/shared/timeHandler.ts): Membuat jeda istirahat acak (5–20 menit) di sela-sela aktivitas agar pola penggunaan terlihat lebih natural.
[x] Improved Delay System (src/shared/timeHandler.ts): Sistem pengaturan jeda waktu antar perintah yang ditingkatkan untuk mencegah pembatasan laju (rate limit).
[x] Auto Pray (autoPray - src/core/CommandExecutor.ts): Mengirimkan perintah pray secara otomatis sesuai interval yang dikonfigurasi.
[x] Level Up with Random Stored Quotes (src/typings/quotes.ts, src/core/CommandExecutor.ts): Mengirimkan kutipan acak yang tersimpan secara otomatis untuk membantu proses leveling.
[x] Automatic Loot Boxes and Use Gems (src/core/InventoryManager.ts): Membuka loot boxes dan menggunakan gems secara otomatis untuk meningkatkan efisiensi farming.
[x] Automatic Run/Pup/Piku Randomly (src/core/CommandExecutor.ts): Menjalankan perintah run, pup, dan piku secara acak dengan interval yang natural.
[x] Automatic Claim Daily Reward (src/features/checklist.ts): Mengklaim hadiah harian (daily reward) secara otomatis setiap hari.
[x] Automatic Sell Animals Once Cash Runs Out (src/core/InventoryManager.ts, src/features/sweeper.ts): Menjual koleksi hewan secara otomatis ketika saldo cash habis agar aktivitas dapat terus berjalan.
[x] Automatic Send/Receive, Upgrade Trait Huntbot (src/core/QuestManager.ts, src/features/quest.ts): Mengelola pengiriman, penerimaan hasil, serta peningkatan trait pada Huntbot secara otomatis.
7. Sistem Notifikasi
[x] Send Notification via Webhook/DMs/Call/Desktop (src/features/notify.ts): Mengirimkan peringatan penting (seperti deteksi captcha atau error kritis) melalui berbagai saluran pilihan:
Discord Webhook
Direct Messages (DMs)
Panggilan suara (Call)
Notifikasi Desktop (node-notifier)
8. Stabilitas, Error Handling & Pemeliharaan
[x] Unhandled Rejection Handler (src/main/Bootstrap.ts, src/shared/logger.ts): Penanganan global untuk unhandled promise rejections yang dicatat ke konsol dan logs/console.log melalui winston agar aplikasi tidak berhenti mendadak (crash).
[x] Double/Triple Spam Error Handler (src/core/CommandExecutor.ts, src/handlers/owoHandler.ts): Mekanisme pencegahan dan penanganan error akibat pengiriman perintah berulang (spam) atau rate limit.
[x] Automatic Reload Configuration Daily (autoReload - src/config/ConfigManager.ts): Memuat ulang dan memvalidasi file konfigurasi (zod) secara otomatis setiap hari tanpa perlu restart manual.
[x] Automatic Check for Update (src/features/update.ts): Pemeriksaan dan ekstraksi versi terbaru (adm-zip) secara otomatis saat aplikasi dijalankan atau secara berkala.
[x] Credential Security (src/security/): Enkripsi dan dekripsi data sensitif menggunakan modul encrypt.ts dan decrypt.ts.
9. Roadmap Pengembangan & Catatan Arsitektur
Mengacu pada status pengembangan di repositori lfathh/OwO:

Rencana Pengembangan Mendatang (Coming Soon List)
[ ] Selfbot Captcha Solving API: Penyelesaian captcha mandiri secara internal tanpa lagi bergantung pada layanan pihak ketiga (no longer 3rd party).
[ ] Automatic Vote OwO on top.gg: Otomatisasi proses voting harian di situs top.gg (saat ini dalam tahap pengujian / in testing).
[ ] Application with UI Support: Pengembangan aplikasi dengan dukungan antarmuka grafis (UI) di luar mode terminal CLI.
Fitur yang Dihentikan / Dibatalkan (Removed / Cancelled)
[x] Use Slash Command: Dihapus karena faktor ketidakstabilan (removed due to instability).
[x] Automatic Gamble (slot / coinflip / blackjack): Dihapus karena faktor ketidakstabilan dan risiko pengelolaan saldo (removed due to instability).
[x] Automatic Claim/Handle Quest & Checklog: Dibatalkan dari siklus otomatisasi utama (cancelled).
10. Panduan Penggunaan & Praktik Terbaik (Usage Guidelines)
Berdasarkan panduan resmi pada README.md repositori referensi, berikut adalah standar pengaturan yang disarankan sebelum menjalankan sistem:

A. Pengaturan Sistem yang Direkomendasikan
Aktifkan autoSleep: true untuk menciptakan jeda acak antar sesi aktivitas.
Aktifkan autoResume: true agar otomatisasi berlanjut otomatis setelah verifikasi captcha selesai.
Konfigurasikan kunci API pada layanan penyelesaian captcha (Captcha API).
Gunakan jeda waktu (delay) yang moderat antar perintah agar tidak memicu rate limit.
B. Syarat & Validasi Konfigurasi Gem (Inventory Requirements)
Sebelum mengaktifkan fitur penggunaan gem otomatis, pastikan kondisi berikut terpenuhi:

Parameter autoGem tidak diatur ke 0.
Array gemTier berisi daftar tingkat (tier) gem yang ingin digunakan.
Akun memiliki jumlah gem yang mencukupi di dalam inventaris (inventory).
11. Struktur Konfigurasi (config.json)
Berikut adalah referensi opsi pengaturan utama yang dikelola oleh ConfigManager.ts dan divalidasi menggunakan zod:

{
    "autoSleep": true, // Create random pause gaps (5-20 mins)
    "autoReload": true, // Auto reload config daily
    "autoResume": true, // Auto resume after solving captcha
    "showRPC": true // Show Discord Rich Presence
}
12. Standar Pelaporan Masalah & Dukungan (Support & Troubleshooting)
Apabila ditemukan kendala teknis atau bug selama pengujian maupun penggunaan, laporan wajib menyertakan informasi berikut agar dapat direproduksi dan ditangani dengan cepat:

Versi Node.js: Versi runtime yang terpasang (contoh: node -v, minimal >=16).
Sistem Operasi: Jenis dan versi OS yang digunakan (Windows, Linux, macOS).
Pesan Error / Log: Kutipan pesan error di terminal atau isi berkas logs/console.log.
Langkah Reproduksi (Steps to Reproduce): Urutan langkah atau konfigurasi yang memicu terjadinya masalah.
