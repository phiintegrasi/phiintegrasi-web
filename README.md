# PT PHI Integrasi (`phiintegrasi.com`)

Aplikasi web profil perusahaan (*company profile*) dan katalog arsitektur rekayasa untuk **PT PHI Integrasi (`phiintegrasi.com`)**. Dibangun menggunakan **Svelte 5**, **Vite 6**, **Tailwind CSS v4**, dan **AOS (Animate On Scroll)** dengan tipografi **Helvetica Neue** serta dukungan penuh Mode Gelap (*Obsidian & Atmospheric Teal*) dan Mode Terang.

Situs ini mengintegrasikan portofolio rekayasa nyata yang dipusatkan di bawah **GitHub Organization resmi [github.com/phiintegrasi](https://github.com/phiintegrasi)**, Hak Kekayaan Intelektual (HAKI), dan rekam jejak implementasi kepemimpinan teknis:
- **Nanda Harry Nurbudyana, S.T.** ([github.com/harrynurbudyana](https://github.com/harrynurbudyana))
- **Ivan Tanjaya Sutrisna** ([github.com/ivantans](https://github.com/ivantans) | [ivantans.id](https://ivantans.id))

---

## Fitur Utama

1. **Panggung Hero & Kanvas Arsitektur Interaktif (`HeroSection.svelte`)**
   - Menampilkan indikator repositori terbuka (`55+ Repositori`), HAKI terdaftar (`3+ HAKI & Riset`), dan rekam jejak infrastruktur (`Compnet, PuTI & FIT Tel-U`).
   - Dilengkapi 3 tab skema arsitektur interaktif: *Ekosistem EV Charging (OCPP 1.6/2.0)*, *Aplikasi Web, Desktop, & API (Rust, Svelte 5, NestJS)*, serta *Infrastruktur HA, DevSecOps, AI OCR, & IoT*.
2. **Kapabilitas Rekayasa & Cetak Biru Bertingkat (`CapabilitiesSection.svelte`)**
   - Satu panel spesifikasi layanan utama lebar penuh (*Infrastruktur Jaringan Enterprise, Server HA, & Backend API*) diikuti tiga kartu cetak biru bertingkat (*staggered blueprint cards*) dengan diagram teknis SVG.
3. **Katalog 12 Portofolio Proyek & Simulasi UI States (`CaseStudiesSection.svelte`)**
   - Menyajikan 12 proyek nyata dari repositori aktif `github.com/harrynurbudyana` dan `github.com/ivantans` yang dinaungi di bawah ekosistem `phiintegrasi` (`ev-dashboard`, `layanan-sekretariat-rust`, `claude-md-viewer`, `ktp-ocr-poc`, `authorization-api`, `hardtech-web`, `ocpp16-charge-point-simulator`, `labfit-portal`, `taartely_ui`, `phmeter`, `traffic-sign-detection-using-yolo`, dan `url-shortener`).
   - Dilengkapi filter kategori rekayasa, pencarian kata kunci secara langsung, tautan ke repositori GitHub, modal rincian arsitektur, serta simulator status tampilan data (*Data Normal*, *Status Memuat*, *Status Kosong*, dan *Status Gangguan*).
4. **Metodologi Rekayasa 5 Fase (`MethodologySection.svelte`)**
   - Komponen akordeon interaktif yang merinci tahapan kerja mulai dari pemetaan arsitektur hingga serah terima kode sumber dan SLA.
5. **Profil Perusahaan, HAKI, & Kepemimpinan Teknis (`ProfileSection.svelte`)**
   - Menampilkan tabel identitas perusahaan, matriks 2x2 prinsip rekayasa, daftar HAKI Kemenkumham RI & riset terapan, serta profil arsitek utama.
6. **Diskusi Teknis & Editor Template Langsung (`ContactSection.svelte` & `TemplateEditorModal.svelte`)**
   - Formulir ringkasan kebutuhan teknis dengan validasi input di sisi klien dan pembuatan draf `mailto:` terstruktur.
   - Modal **Editor Template** yang memungkinkan perubahan data perusahaan/placeholder secara langsung di peramban dan pengunduhan berkas `siteData.js` baru.

---

## Struktur Proyek

```text
phiintegrasi/
├── DESIGN.md                              # Dokumen arah desain, palet warna, kontras WCAG, & alasan keputusan UI
├── index.html                             # Kerangka utama HTML (default data-theme="dark")
├── package.json                           # Konfigurasi paket & skrip npm
├── svelte.config.js                       # Konfigurasi compiler Svelte 5
├── vite.config.js                         # Konfigurasi Vite 6 & plugin Tailwind CSS v4
└── src/
    ├── main.js                            # Titik masuk aplikasi Svelte
    ├── app.css                            # Variabel tema, aturan tipografi Helvetica Neue, & tata letak responsif
    ├── App.svelte                         # Komponen induk, inisialisasi AOS, & pengelola state tema/data
    └── lib/
        ├── siteData.js                    # Sumber data terpusat (mudah diedit untuk memperbarui seluruh isi situs)
        └── components/
            ├── Header.svelte              # Navigasi utama, pengalih Tema Gelap/Terang, & pemicu Editor Template
            ├── HeroSection.svelte         # Hero terpusat & 3-panel showcase skema arsitektur
            ├── CapabilitiesSection.svelte # Panel layanan utama & 3 kartu cetak biru bertingkat
            ├── CaseStudiesSection.svelte  # Katalog filter 12 portofolio GitHub, simulator UI state, & modal detail
            ├── MethodologySection.svelte  # Akordeon 5 fase metodologi implementasi
            ├── ProfileSection.svelte      # Tabel legalitas, grid 2x2 prinsip, HAKI, & profil tim
            ├── ContactSection.svelte      # Kontak langsung, fitur cetak PDF, & formulir konsultasi tervalidasi
            └── TemplateEditorModal.svelte # Dialog editor konten langsung & pengekspor berkas siteData.js
```

---

## Cara Menjalankan Proyek

Pastikan **Node.js** (versi 18 atau 20 LTS ke atas) dan **npm** telah terpasang di perangkat Anda.

Jika ini pertama kali Anda menjalankan proyek, salin repositori dan masuk ke direktorinya:

```bash
git clone https://github.com/phiintegrasi/phiintegrasi-web.git
cd phiintegrasi-web
```

1. **Pasang dependensi paket:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan lokal (Development):**
   ```bash
   npm run dev
   ```

3. **Bangun bundel produksi (Production Build):**
   ```bash
   npm run build
   ```
   Hasil kompilasi statis akan tersimpan di dalam folder `dist/`.

4. **Tinjau hasil kompilasi produksi secara lokal:**
   ```bash
   npm run preview
   ```

---

## Cara Mengubah Data Konten

Seluruh teks dwibahasa (`id` / `en`), daftar layanan, katalog portofolio, tahapan kerja, dan kontak disimpan terpusat di:

- `src/lib/siteData.js`

---

## Deploy ke VPS (Docker + Auto-Pull & Auto-Build)

Repositori ini menyediakan konfigurasi multi-stage **Docker (`node:22-alpine` -> `nginx:1.27-alpine`)** serta dua mekanisme otomasi *auto-pull & auto-build* yang dapat dipakai sendiri-sendiri atau bersamaan:

### Opsi 1 — Otomatis Langsung di VPS (Systemd Timer, Tanpa Konfigurasi Secret)
Cukup jalankan satu kali di VPS setelah `git clone`:

```bash
git clone https://github.com/phiintegrasi/phiintegrasi-web.git /opt/phiintegrasi-web
cd /opt/phiintegrasi-web
sudo ./scripts/setup-vps.sh
```

Skrip `setup-vps.sh` otomatis:
1. Membuat `.env` dari `.env.example` (default port `4080`).
2. Menjalankan `docker compose up -d --build`.
3. Mengaktifkan `phiintegrasi-autodeploy.timer` yang memeriksa commit baru di GitHub setiap **60 detik**. Jika ada commit baru, VPS otomatis melakukan `git fetch/reset` + `docker compose up -d --build` + `docker image prune -f`.

Perintah pemantauan di VPS:
```bash
docker compose ps
sudo journalctl -u phiintegrasi-autodeploy.service -f
./scripts/deploy.sh   # trigger pull & rebuild manual kapan saja
```

### Opsi 2 — Push-Deploy Instan via GitHub Actions SSH
Workflow `.github/workflows/deploy.yml` selalu memvalidasi `npm run build` pada setiap push ke `master`/`main`. Jika Anda ingin deploy terpicu **instan** dari GitHub Actions via SSH begitu build lolos, tambahkan **Repository Secrets** berikut di GitHub (`Settings -> Secrets and variables -> Actions`):

| Secret | Wajib | Keterangan |
|---|---|---|
| `VPS_HOST` | Ya | IP publik atau domain VPS |
| `VPS_USER` | Ya | User SSH di VPS (pastikan masuk grup `docker`) |
| `VPS_SSH_KEY` | Ya | Private key SSH khusus deploy |
| `VPS_PORT` | Opsional | Port SSH (default `22`) |
| `VPS_APP_DIR` | Opsional | Lokasi clone repo di VPS (default `/opt/phiintegrasi-web`) |

### Reverse Proxy Domain & SSL (Opsional)
Jika menggunakan Nginx di host VPS untuk domain `phiintegrasi.com`, salin contoh konfigurasi `deploy/nginx-vps.conf.example` ke `/etc/nginx/sites-available/phiintegrasi.com` (set `APP_BIND=127.0.0.1` pada `.env`), lalu pasang sertifikat TLS dengan `certbot --nginx`.


