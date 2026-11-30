// Sumber data terpusat company profile phiintegrasi.com.
// Konten mengikuti desain FigCraft (design/build-figcraft.mjs): hero "Dari jaringan hingga aplikasi.",
// ilustrasi topologi isometrik, 4 domain kapabilitas, portofolio 2 bukti fisik + 6 repositori,
// metodologi 5 tahapan, HAKI & tim, wawasan teknis, serta footer konsultasi navy.
export const initialSiteData = {
  brand: {
    // Aset resmi logo PHI Integrasi (public/brand) — blue palette #03045E / #0077B6 / #00B4D8.
    logo: {
      alt: "PT PHI Integrasi Teknologi",
      markLight: "/brand/phi-mark-light.svg",
      markDark: "/brand/phi-mark-dark.svg",
      lockupLight: "/brand/phi-lockup-light.svg",
      lockupDark: "/brand/phi-lockup-dark.svg"
    },
    companyName: "PT PHI Integrasi",
    domain: "phiintegrasi.com",
    legalEntity: "PT PHI Integrasi Teknologi",
    registrationNumber: "3+ HAKI Terdaftar (Kemenkumham RI)",
    foundedYear: "2017 — Sekarang (Kolaborasi Rekayasa & Open-Source)",
    city: "Bandung, Jawa Barat, Indonesia",
    githubOrgUrl: "https://github.com/phiintegrasi"
  },

  // Navigasi utama (tanpa penomoran section) + CTA header.
  nav: [
    { href: "#kapabilitas", label: "Kapabilitas" },
    { href: "#portofolio", label: "Portofolio" },
    { href: "#metodologi", label: "Metodologi" },
    { href: "#profil", label: "HAKI & Tim" },
    { href: "#wawasan", label: "Wawasan" }
  ],
  headerCtaText: "Diskusikan sistem",

  hero: {
    eyebrow: "Rekayasa Infrastruktur, Backend & Sistem Terintegrasi",
    headline: "Dari jaringan hingga aplikasi.",
    subheadline:
      "Kami merancang jaringan enterprise, mengelola klaster server dan database ketersediaan tinggi, serta membangun aplikasi lintas platform yang menghubungkan perangkat lapangan dengan sistem operasional Anda.",
    primaryCtaText: "Diskusikan kebutuhan sistem",
    secondaryCtaText: "Lihat organisasi GitHub",
    evidence: [
      { value: "Repositori Terbuka", note: "github.com/phiintegrasi" },
      { value: "HAKI Terdaftar", note: "Kemenkumham RI" },
      { value: "Rekam Jejak", note: "Compnet, PuTI & Tel-U" }
    ],
    topologySrc: "/images/network.svg",
    topologyCaption:
      "Topologi infrastruktur terpadu: router fiber WAN, direktori identitas, firewall perimeter, sasis server blade, klaster database HA, pod kontainer, message broker, server inti & UPS, switch L3, penyimpanan SAN NVMe, API gateway, gateway IoT lapangan, konsol NOC, dan aplikasi klien."
  },

  capabilities: {
    eyebrow: "Kapabilitas Rekayasa",
    title: "Satu tim teknis dari lapisan fisik hingga aplikasi produksi.",
    description:
      "Berdasarkan implementasi nyata di jaringan enterprise, klaster server ketersediaan tinggi, arsitektur backend microservices, perangkat keras tertanam, dan protokol standar terbuka.",
    domains: [
      {
        tag: "Jaringan & Server HA",
        title: "Infrastruktur Jaringan Enterprise, Klaster Database & DevSecOps",
        description:
          "Perancangan topologi jaringan (Cisco OSPF/BGP/VLAN, Fortinet Firewall), virtualisasi Proxmox/VMware, failover database Patroni PostgreSQL/MongoDB/Oracle DB, serta pemantauan 24/7 via Zabbix dan Uptime Kuma.",
        specs: "Cisco Routing/Switching  |  Patroni PostgreSQL  |  GitLab CI/CD Terisolasi  |  Optimasi Kontainer ML"
      },
      {
        tag: "Backend & Aplikasi",
        title: "Arsitektur Backend API, SSO Terpusat & Aplikasi Lintas Platform",
        description:
          "Pengembangan layanan backend hemat memori dengan Rust Axum (~12-18 MB RAM) dan NestJS + Prisma ORM, autentikasi SSO OAuth 2.1 + PKCE, portal web Svelte 5 / Next.js, aplikasi desktop Tauri (1.2-1.9 MB), serta mobile Flutter.",
        specs: "Rust (Axum & Tauri)  |  Svelte 5 & Next.js  |  NestJS & Prisma ORM  |  SSO OAuth 2.1 + JWT RBAC"
      },
      {
        tag: "IoT & AI On-Premise",
        title: "Perangkat Keras IoT, Skematik PCB & Visi Komputer Lokal",
        description:
          "Perancangan papan sirkuit tercetak (PCB) bebas derau listrik untuk sensor industri, firmware C++ ESP32, ekstraksi dokumen KTP OCR lokal sesuai UU PDP menggunakan PaddleOCR-VL, serta deteksi objek YOLO.",
        specs: "PCB CAD & ESP32 C++  |  Load-Cell HX711 & pH Sensor  |  PaddleOCR-VL Lokal  |  YOLO Computer Vision"
      },
      {
        tag: "Protokol Terbuka",
        title: "Integrasi Smart Mobility & Ekosistem OCPP WebSockets",
        description:
          "Implementasi komunikasi dua arah antara stasiun pengisian di lapangan dan Central System melalui WebSockets untuk manajemen sesi, reservasi, saldo, penagihan operator (KedaiCas), dan simulator beban tanpa alat fisik.",
        specs: "OCPP JSON WebSockets  |  KedaiCas CPO Platform  |  Azure IoT Edge  |  Charge Point Simulator"
      }
    ]
  },

  portfolio: {
    eyebrow: "Portofolio & Bukti Implementasi",
    title: "Dokumentasi perangkat lapangan dan katalog repositori aktif.",
    filters: ["Semua Proyek", "Infrastruktur & API", "Web & Desktop"],
    searchPlaceholder: "Cari proyek atau stack...",
    highlights: [
      {
        image: "/images/pcb-loker-multiplexer.webp",
        imageAlt: "Render PCB modul multiplexer loker pintar dan akuisisi sensor industri",
        eyebrow: "Embedded Hardware & Telemetry",
        title: "Perancangan PCB Kustom Multiplexer Loker Pintar & Akuisisi Sensor Industri",
        description:
          "Desain skematik PCB berisolasi derau untuk pembacaan load-cell HX711 dan pH-meter real-time menggunakan C++ ESP32 dengan streaming WebSockets ke server pemantauan."
      },
      {
        image: "/images/spklu-panel.webp",
        imageAlt: "Panel kendali lapangan dan integrasi Central System OCPP KedaiCas",
        eyebrow: "HAKI Terdaftar Kemenkumham RI",
        title: "Integrasi Panel Kendali Lapangan & Central System OCPP (KedaiCas)",
        description:
          "Salah satu portofolio integrasi perangkat lapangan dengan backend WebSockets, manajemen sesi, saldo, dan dashboard operator hasil kolaborasi CoE Smart EV & FIT Telkom University."
      }
    ],
    repos: [
      {
        name: "FIT E-Office: Sistem Layanan Sekretariat",
        client: "Fakultas Ilmu Terapan, Telkom University",
        stack: "Rust (Axum), Svelte 5, SQLx SQLite, SMTP TLS",
        impact: "Konsumsi RAM backend ~12-18 MB dengan single-process serving",
        repo: "harrynurbudyana/layanan-sekretariat-rust",
        category: "Web & Desktop"
      },
      {
        name: "SSO OAuth 2.1 + PKCE Authorization API",
        client: "Arsitektur Keamanan & Layanan Akademik",
        stack: "NestJS, TypeScript, Prisma ORM, Passport JWT",
        impact: "Kebijakan single-device login, RBAC, dan rotasi refresh token",
        repo: "ivantans/authorization-api",
        category: "Infrastruktur & API"
      },
      {
        name: "Klaster DB HA, CI/CD Terisolasi & Optimasi ML",
        client: "Infrastruktur Produksi & Dual-Node Cluster",
        stack: "Kubernetes, GitLab CI, Patroni PG, Cisco, Uptime Kuma",
        impact: "Ukuran Docker image ML turun 87% (21 GB ke 2.65 GB) & anti-downtime",
        repo: "harrynurbudyana/hardtech-web",
        category: "Infrastruktur & API"
      },
      {
        name: "KTP OCR On-Premise & Validasi Silang NIK",
        client: "Riset Ekstraksi Dokumen Patuh UU PDP",
        stack: "Python, PaddleOCR-VL, JSON Schema, Validasi NIK",
        impact: "Inferensi lokal sepenuhnya tanpa mengirim foto KTP ke cloud luar",
        repo: "ivantans/ktp-ocr-poc",
        category: "Infrastruktur & API"
      },
      {
        name: "Claude MD Viewer Desktop Lintas OS",
        client: "Open-Source Desktop Tool (macOS, Windows, Linux)",
        stack: "Rust, Tauri, Native OS WebView, GitHub Actions",
        impact: "Ukuran installer hanya 1.2-1.9 MB tanpa beban bundling Chromium",
        repo: "ivantans/claude-md-viewer",
        category: "Web & Desktop"
      },
      {
        name: "Portal Akademik & Integrasi SIMLAB FIT",
        client: "Laboratorium Fakultas Ilmu Terapan, Tel-U",
        stack: "Next.js, React, TypeScript, Tailwind CSS, Node.js",
        impact: "Penyatuan akses modul inventaris perangkat keras & praktikum aktif",
        repo: "harrynurbudyana/labfit-portal",
        category: "Web & Desktop"
      }
    ]
  },

  methodology: {
    eyebrow: "Metodologi Implementasi",
    title: "Tahapan terukur dari pemetaan topologi hingga serah terima kode.",
    phases: [
      {
        stage: "Pemetaan",
        duration: "1-2 Minggu",
        name: "Audit Jaringan & Arsitektur Awal",
        summary:
          "Inventarisasi VLAN/routing, kebutuhan API, protokol perangkat lapangan, dan kapasitas server.",
        deliverable: "Output: Dokumen spesifikasi & diagram topologi awal"
      },
      {
        stage: "Perancangan",
        duration: "2-3 Minggu",
        name: "Kontrak API, Skema DB & Skematik PCB",
        summary:
          "Penyepakatan payload REST/WebSockets, tabel Prisma/SQLx, alur OAuth 2.1, atau skematik PCB.",
        deliverable: "Output: Kontrak API, skema DB & rencana pengujian"
      },
      {
        stage: "Pengembangan",
        duration: "4-12 Minggu",
        name: "Implementasi Modular & CI/CD Terisolasi",
        summary:
          "Pembangunan layanan Rust/NestJS, antarmuka Svelte 5/Tauri, dan simulasi beban otomatis.",
        deliverable: "Output: Rilis staging & kontainer Docker ramping"
      },
      {
        stage: "Validasi",
        duration: "2-4 Minggu",
        name: "Uji Terima Pengguna (UAT) & Parallel Run",
        summary:
          "Pengujian berdampingan dengan sistem eksisting untuk memvalidasi akurasi telemetri dan kestabilan.",
        deliverable: "Output: Berita acara UAT & skrip rekonsiliasi"
      },
      {
        stage: "Operasional",
        duration: "Sesuai SLA",
        name: "Rilis Produksi & Serah Terima Kode",
        summary:
          "Deployment ke klaster produksi, konfigurasi Zabbix/Uptime Kuma, pelatihan, dan penyerahan penuh IP.",
        deliverable: "Output: Repositori penuh & buku panduan insiden"
      }
    ]
  },

  profile: {
    hakiEyebrow: "HAKI & Rekam Jejak Riset",
    hakiTitle: "Berakar pada riset terapan dan hak kekayaan intelektual terdaftar.",
    hakiDescription:
      "PHI Integrasi dipimpin oleh kolaborasi insinyur sistem, arsitek microservices, dan spesialis jaringan berpengalaman di PT Nusantara Compnet Integrator, Direktorat PuTI, serta Fakultas Ilmu Terapan Telkom University.",
    haki: [
      {
        badge: "HAKI Terdaftar Kemenkumham RI",
        title: "KedaiCas: Aplikasi Layanan Pengisian Daya Kendaraan Listrik (SPKLU)",
        meta: "Kolaborasi Riset & Rekayasa Backend OCPP | Telkom University"
      },
      {
        badge: "HAKI Terdaftar Kemenkumham RI",
        title: "Simulator Operasional Konversi Sepeda Motor Listrik",
        meta: "Inventor / Pemegang Hak Cipta | Fakultas Ilmu Terapan, Telkom University"
      },
      {
        badge: "Publikasi Ilmiah & Riset Blockchain",
        title: "Desain Purwarupa Smart Contract Rantai Pasok Teh Putih",
        meta: "Tim Peneliti & Pengembang Smart Contract | Telkom University & LPPM"
      }
    ],
    teamEyebrow: "Kepemimpinan Teknis & Divisi Rekayasa",
    team: [
      {
        initials: "NHN",
        name: "Nanda Harry Nurbudyana, S.T.",
        role: "Principal Systems Architect | Full-Stack, IoT & Network Engineer",
        bio: "Spesialis sistem tertanam (IoT), pengembang full-stack (Svelte 5, TypeScript, Rust), serta Network & Server Engineer berpengalaman di PT Nusantara Compnet Integrator dan FIT Telkom University."
      },
      {
        initials: "ITS",
        name: "Ivan Tanjaya Sutrisna",
        role: "Lead Backend & Microservices Architect | AI & Self-Hosted Infra",
        bio: "Backend Developer di Direktorat PuTI Telkom University dan eks CoE Smart EV. Fokus pada arsitektur NestJS, Prisma, Rust Tauri, SSO OAuth 2.1, KTP OCR lokal, dan klaster server mandiri."
      },
      {
        initials: "OPS",
        name: "Divisi DevSecOps, Database HA & Embedded Hardware",
        role: "Infrastructure Reliability, Failover DB & Custom PCB",
        bio: "Mengelola klaster Patroni PostgreSQL/MongoDB/Oracle DB, isolasi pipeline GitLab Runner, optimasi kontainer ML, serta desain PCB berisolasi derau dan firmware ESP32/C++."
      }
    ]
  },

  insights: {
    eyebrow: "Wawasan Teknis",
    featured: {
      eyebrow: "Wawasan Teknis  |  Keamanan Data & AI Lokal",
      title:
        "Kepatuhan UU Perlindungan Data Pribadi melalui Ekstraksi KTP OCR On-Premise dengan PaddleOCR-VL",
      description:
        "Menjalankan ekstraksi struktur KTP langsung di server internal organisasi tanpa mengirim foto identitas warga ke API cloud pihak ketiga, dilengkapi validasi silang kode wilayah dan tanggal lahir pada NIK.",
      link: "Baca dokumentasi & kode di github.com/ivantans/ktp-ocr-poc",
      repoUrl: "https://github.com/ivantans/ktp-ocr-poc"
    },
    notes: [
      {
        eyebrow: "Efisiensi Backend  |  Rust Axum + Svelte 5",
        title:
          "Arsitektur Layanan Sekretariat dengan Konsumsi Memori ~12-18 MB RAM pada Single-Process Binary",
        repo: "github.com/harrynurbudyana/layanan-sekretariat-rust",
        repoUrl: "https://github.com/harrynurbudyana/layanan-sekretariat-rust"
      },
      {
        eyebrow: "Pengujian Protokol  |  OCPP JSON & IoT Edge",
        title:
          "Simulasi Transaksi dan Pengujian Beban Central System Tanpa Ketergantungan Unit Fisik di Lapangan",
        repo: "github.com/ivantans/ocpp16-charge-point-simulator",
        repoUrl: "https://github.com/ivantans/ocpp16-charge-point-simulator"
      }
    ]
  },

  contact: {
    eyebrow: "Diskusi Arsitektur & Konsultasi Proyek",
    title: "Petakan kebutuhan jaringan, klaster server, atau aplikasi Anda bersama arsitek kami.",
    subtitle:
      "Sampaikan gambaran topologi eksisting atau integrasi perangkat yang direncanakan. Tim teknis kami akan meninjau spesifikasi dan menyiapkan opsi arsitektur yang terukur.",
    email: "harrynurbudyana@gmail.com",
    secondaryEmail: "customer@hardtechsolution.com",
    phonePlaceholder: "+62 851-4844-3939",
    addressPlaceholder: "Bandung, Jawa Barat (On-Site & Remote)",
    workingHours: "Senin s.d. Jumat, 09.00 s.d. 17.30 WIB",
    githubOrgUrl: "https://github.com/phiintegrasi",
    details: [
      { key: "Email Utama", value: "harrynurbudyana@gmail.com", type: "email" },
      { key: "Email Layanan", value: "customer@hardtechsolution.com", type: "email" },
      { key: "Telepon / WhatsApp", value: "+62 851-4844-3939", type: "phone" },
      { key: "Lokasi Kerja", value: "Bandung, Jawa Barat (On-Site & Remote)", type: "text" },
      { key: "Jam Operasional", value: "Senin s.d. Jumat, 09.00 s.d. 17.30 WIB", type: "text" }
    ],
    form: {
      nameLabel: "Nama & Institusi",
      namePlaceholder: "Budi Santoso (RS / Kampus / PT)",
      emailLabel: "Email Kerja",
      emailPlaceholder: "nama@institusi.co.id",
      scopeLabel: "Cakupan Infrastruktur / Sistem",
      scopeDefault: "Jaringan Enterprise, Klaster Server HA & Aplikasi Backend",
      briefLabel: "Ringkasan Kebutuhan Teknis",
      briefPlaceholder:
        "Jelaskan sistem yang sedang berjalan, target kapasitas pengguna, atau perangkat keras yang akan diintegrasikan...",
      submitLabel: "Kirim rincian kebutuhan teknis"
    }
  },

  footer: {
    copyright: "2026 PT PHI Integrasi Teknologi  |  Bandung, Jawa Barat, Indonesia",
    right: "github.com/phiintegrasi  |  HAKI Terdaftar Kemenkumham RI"
  }
};
