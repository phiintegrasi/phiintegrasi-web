# DESIGN.md: Arah Desain phiintegrasi.com

Dokumen ini adalah sumber acuan desain untuk situs company profile **PT PHI Integrasi** (`phiintegrasi.com`).
Desain kanonik dibuat di FigCraft (`design/build-figcraft.mjs` → `design/phiintegrasi-web.figcraft`), lalu
di-port 1:1 ke aplikasi Svelte 5 + Tailwind v4 + Flowbite-Svelte di `src/`.

## 1. Identitas & Karakter Produk
- **Nama Entitas**: PT PHI Integrasi (`phiintegrasi.com`)
- **Kategori**: Perusahaan Solusi IT Enterprise — Infrastruktur Jaringan & Server HA, Arsitektur Backend & Aplikasi Lintas Platform, Perangkat Keras IoT/AI On-Premise, dan Integrasi Protokol Terbuka (OCPP)
- **Rekam Jejak & Portofolio Nyata**: Terhubung ke organisasi resmi **PT PHI Integrasi** (`github.com/phiintegrasi`) dan portofolio rekayasa **Nanda Harry Nurbudyana, S.T.** (`github.com/harrynurbudyana`) serta **Ivan Tanjaya Sutrisna** (`github.com/ivantans`), mencakup 55+ repositori publik gabungan, 3+ HAKI Kemenkumham & kolaborasi riset Telkom University, serta pengalaman infrastruktur enterprise bersama **PT Nusantara Compnet Integrator (Compnet)**, **Direktorat PuTI Telkom University**, dan **CoE Smart EV**.
- **Audiens Utama**: Direktur IT (CIO/CTO), Kepala Divisi Operasional, Manajer Proyek TI, dan Tim Pengadaan Enterprise
- **Karakter Visual**: Tegas, modern, dan terstruktur layaknya platform produk digital berskala enterprise. Kertas arsitektural terang (`#F7F5EE`), tipografi neo-grotesque **Helvetica Neue**, aksen biru-navy-cyan mengikuti logo resmi, serta ilustrasi isometrik infrastruktur TI sebagai hero (tanpa pemutar video).

## 2. Prinsip Desain
- **Tanpa penomoran bab**: navigasi dan judul bagian memakai *eyebrow* uppercase singkat (`KAPABILITAS REKAYASA`, `PORTOFOLIO & BUKTI IMPLEMENTASI`), bukan `§ 01`, `§ 02`.
- **EV/SPKLU bukan pembuka**: ekosistem OCPP/EV hanya satu portofolio (dan satu domain kapabilitas "Protokol Terbuka"), bukan tajuk utama. Hero menonjolkan "Dari jaringan hingga aplikasi." dengan ilustrasi topologi isometrik.
- **Tanpa `<video>`**: hero memakai SVG isometrik vektor (`public/images/network.svg`), bukan pemutar video.
- **Data nyata + placeholder jujur**: portofolio, HAKI, dan profil teknis dari repositori nyata; metadata badan hukum yang belum dipublikasikan tidak lagi memakai `[REAL DATA]` di UI (disederhanakan), dan tetap hanya menampilkan fakta yang terverifikasi.
- **Fidelitas terhadap FigCraft**: `design/build-figcraft.mjs` adalah sumber kebenaran konten & tata letak; `src/lib/siteData.js` memuat salinan data yang sama.

## 3. Palet Warna & Kontras (Mengikuti Logo: Navy `#03045E`, Blue `#0077B6`, Cyan `#00B4D8`)

Palet UI selaras dengan identitas logo PT PHI Integrasi (`public/brand`): navy pekat sebagai tinta, biru sebagai aksi utama, cyan sebagai aksen/status, di atas kertas arsitektural netral. Tidak memakai hijau pinus maupun teal dari arahan awal.

### Mode Terang (Default)
- **Permukaan Utama (Neutral Base)**: Architectural Paper (`#F7F5EE`)
- **Permukaan Kartu / Sekunder**: Warm Surface (`#EFECE2`) dan Pure White (`#FFFFFF`)
- **Tinta Utama / Teks Primer**: Navy Ink (`#03045E`). Rasio kontras di atas `#F7F5EE`: **16.3:1** (Lulus WCAG AAA)
- **Teks Sekunder**: Muted Slate (`#46546B`). Rasio kontras di atas `#F7F5EE`: **7.0:1** (Lulus WCAG AA/AAA)
- **Aksi Utama (CTA)**: Brand Blue (`#0077B6`), hover Navy Blue (`#023E8A`). Kontras dengan teks putih `#FFFFFF`: **4.9:1** (Lulus WCAG AA); `#023E8A` **10.2:1**
- **Aksen & Status**: Brand Cyan (`#00B4D8`) dan Light Cyan (`#90E0EF`) untuk LED/data/status; dekoratif saja (tidak untuk teks di atas kertas)
- **Garis Batas Komponen Interaktif**: Hairline (`#C9D6DF`). Rasio kontras di atas `#F7F5EE`: **3.3:1** (Lulus WCAG 1.4.11 Non-Text Contrast >= 3:1)

### Mode Gelap (Footer & Panel Konsultasi)
- **Permukaan Utama**: Deep Navy (`#0A1B52`)
- **Permukaan Kartu**: Navy Card (`#16337A`)
- **Tinta Utama / Teks Primer**: Navy Text (`#0A1B52` → `#C7D4E8`). Rasio kontras di atas `#0A1B52`: **10.9:1** (Lulus WCAG AAA)
- **Aksen**: Light Cyan (`#90E0EF`). Rasio kontras di atas `#0A1B52`: **10.9:1** (Lulus WCAG AAA)
- **Garis Batas**: Navy Line (`#2A4A8C`)

Token warna didefinisikan di `src/app.css` (`@theme`): ramp `primary-*` = biru brand, ramp `secondary-*`/`teal-*` = cyan brand, plus netral semantik `paper/surface/ink/muted/line/line-soft` dan `navy/navy-card/navy-line/navy-text/navy-accent`.

## 4. Tipografi
- **Font Utama (Heading, UI, & Body)**: `"Helvetica Neue", "TeX Gyre Heros", Helvetica, Arial, sans-serif` — neo-grotesque korporat yang bersih dan berwibawa.
- **Font Teknis (Metadata & Kode Referensi)**: `IBM Plex Mono` — dipakai untuk eyebrow/eyebrow mono, kode stack, dan label kecil. Tidak dipakai sebagai tajuk besar.
- **Skala**: Hero `58px` (desktop, `-2.5%` tracking), judul bagian `34px`, domain kapabilitas `20px`, body `15–17px`.

## 5. Tata Letak & Urutan Bagian
Urutan dari atas ke bawah (ID anchor untuk navigasi & CTA):
1. **Header** (`#home`) — logo lockup PHI, navigasi (Kapabilitas, Portofolio, Metodologi, HAKI & Tim, Wawasan), CTA "Diskusikan sistem" → scroll ke `#kontak`.
2. **Hero** — eyebrow "Rekayasa Infrastruktur, Backend & Sistem Terintegrasi", tajuk "Dari jaringan hingga aplikasi.", deskripsi, CTA "Diskusikan kebutuhan sistem" + tautan "Lihat organisasi GitHub", ringkasan bukti (Repositori Terbuka / HAKI Terdaftar / Rekam Jejak), dan ilustrasi topologi isometrik + keterangan.
3. **Kapabilitas** (`#kapabilitas`) — pengantar + 4 domain (Jaringan & Server HA, Backend & Aplikasi, IoT & AI On-Premise, Protokol Terbuka).
4. **Portofolio** (`#portofolio`) — filter + pencarian, 2 kartu dokumentasi perangkat (PCB multiplexer & panel OCPP), tabel 6 repositori (proyek & instansi, stack, capaian terukur, sumber).
5. **Metodologi** (`#metodologi`) — 5 tahapan terukur (Pemetaan → Perancangan → Pengembangan → Validasi → Operasional).
6. **Profil, HAKI & Tim** (`#profil`) — kolom HAKI & riset (3 item) + kolom tim inti (3 anggota).
7. **Wawasan** (`#wawasan`) — catatan utama KTP OCR on-premise + 2 catatan arsitektur.
8. **Kontak & Footer** (`#kontak`) — informasi kontak (5 baris) + formulir kebutuhan sistem, lalu baris hak cipta + logo + tautan GitHub.

## 6. Interaksi & Gerak
- **Navigasi & CTA**: tombol CTA header/hero memakai tautan jangkar (`href="#kontak"`) dengan `scroll-behavior: smooth`; dikembalikan ke `auto` saat `prefers-reduced-motion: reduce`.
- **Portofolio**: filter kategori (Semua Proyek / Infrastruktur & API / Web & Desktop) dan pencarian string; baris kosong menampilkan *empty state* "Atur ulang filter".
- **Formulir**: pengiriman via `mailto:` (tanpa penyimpanan data pihak ketiga), dengan validasi isian minimal.
- **Ilustrasi hero**: SVG dengan animasi CSS halus (aliran paket, LED berkedip, bar meter); dihormati oleh `prefers-reduced-motion`.
- Tidak ada animasi scroll-reveal pihak ketiga (AOS) dan tidak ada pemutar video.

## 7. Aset Brand & Visual
- **Logo**: `public/brand/phi-lockup-light.svg`, `phi-lockup-dark.svg`, `phi-mark-light.svg`, `phi-mark-dark.svg` (palet biru `#03045E`/`#023E8A`/`#0077B6`/`#00B4D8`, divider `#90E0EF`).
- **Ilustrasi hero**: `public/images/network.svg` (di-generate `design/infra-hero/build-svg.mjs`; viewBox `36 32 1005 540`).
- **Foto dokumentasi**: `public/images/pcb-loker-multiplexer.webp`, `spklu-panel.webp` (dipakai pada kartu portofolio).

## 8. Catatan Resolusi Arah Desain
- Arah awal (referensi gelap/teal, penomoran `§`, animasi AOS, tema gelap default) telah digantikan sesuai keputusan pengguna untuk **mengikuti palet logo biru** dan **menyamakan desain `src/` dengan FigCraft**: mode terang kertas arsitektural sebagai default, tanpa penomoran bab, tanpa AOS, dan EV/SPKLU hanya sebagai satu portofolio.
