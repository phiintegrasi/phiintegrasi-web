// Sumber data dwibahasa (ID & EN) PT PHI Integrasi Teknologi (phiintegrasi.com)
// Selaras 1:1 dengan design/phiintegrasi-web.figcraft (struktur referensi Pinterest + palet resmi logo PHI).

export const BRAND = {
  companyName: 'PT PHI Integrasi Teknologi',
  shortName: 'PT PHI Integrasi',
  domain: 'phiintegrasi.com',
  githubOrgUrl: 'https://github.com/phiintegrasi',
  logo: {
    alt: 'PT PHI Integrasi Teknologi',
    lockupLight: '/brand/phi-lockup-light.svg',
    lockupDark: '/brand/phi-lockup-dark.svg',
    markLight: '/brand/phi-mark-light.svg',
    markDark: '/brand/phi-mark-dark.svg'
  }
};

export const SITE_CONTENT = {
  id: {
    pageTitle: 'PT PHI Integrasi Teknologi — Infrastruktur & Aplikasi untuk Bisnis',
    nav: [
      { label: 'Tentang Kami', href: '#tentang' },
      { label: 'Layanan Kami', href: '#layanan' },
      { label: 'Portofolio', href: '#portofolio' },
      { label: 'Cara Kerja', href: '#cara-kerja' },
      { label: 'Kontak', href: '#kontak' }
    ],
    mobileMenuBtn: 'Menu',
    mobileMenuClose: 'Tutup',

    hero: {
      headline: 'Infrastruktur &\nAplikasi untuk Bisnis',
      headlineMobile: 'Infrastruktur &\nAplikasi Bisnis',
      subtitle:
        'Perancangan jaringan enterprise ketersediaan tinggi, pengembangan aplikasi web & mobile, serta integrasi sistem IoT terpadu untuk operasional Anda.',
      subtitleMobile:
        'Jaringan enterprise HA, pengembangan web & mobile, serta integrasi sistem IoT terpadu.',
      cta: 'Mulai kerja sama',
      ctaHref: '#kontak',
      secondaryCta: 'Jelajahi layanan',
      secondaryHref: '#layanan',
      desktopImg: '/images/visuals/hero-architecture.png',
      mobileImg: '/images/visuals/hero-mobile.png',
      parallaxDesktopImg: '/images/visuals/hero-parallax-desktop.png?v=2',
      parallaxMobileImg: '/images/visuals/hero-parallax-mobile.png?v=2',
      imgAlt: 'Arsitektur sistem dan infrastruktur modern PT PHI Integrasi Teknologi'
    },

    about: {
      heading: 'Tentang Kami',
      body: 'PT PHI Integrasi Teknologi adalah mitra rekayasa sistem terpadu yang beroperasi dari Bandung untuk institusi pendidikan, layanan publik, hingga korporasi. Tim insinyur kami berpengalaman di jaringan enterprise (Compnet), arsitektur microservices (PuTI & Telkom University), klaster server ketersediaan tinggi, hingga perancangan perangkat keras IoT ber-HAKI terdaftar sampai serah terima penuh.',
      bodyMobile:
        'Mitra rekayasa sistem terpadu dari Bandung yang menangani jaringan enterprise, klaster server HA, pengembangan web/mobile, hingga perangkat keras IoT ber-HAKI terdaftar.',
      metrics: [
        { value: '8+', label: 'tahun kolaborasi rekayasa' },
        { value: '12+', label: 'sistem & repositori aktif' },
        { value: '3+', label: 'HAKI terdaftar Kemenkumham' },
        { value: '99.9%', label: 'target reliabilitas klaster HA' }
      ],
      partners: [
        { icon: '/icons/eco-telu.svg', label: 'Telkom University' },
        { icon: '/icons/eco-kedaicas.svg', label: 'KedaiCas HAKI' },
        { icon: '/icons/eco-network.svg', label: 'Cisco & Fortinet' },
        { icon: '/icons/eco-cluster.svg', label: 'Proxmox & Patroni' },
        { icon: '/icons/eco-code.svg', label: 'Rust & Svelte 5' },
        { icon: '/icons/eco-edge.svg', label: 'ESP32 & Edge AI' }
      ]
    },

    services: {
      eyebrow: 'LAYANAN KAMI',
      title: 'Solusi rekayasa modular dari lapisan fisik hingga aplikasi',
      titleMobile: 'Layanan Kami',
      subtitle:
        'Pilih layanan spesifik sesuai kebutuhan organisasi Anda atau rancang arsitektur lintas sistem bersama tim kami.',
      cardCta: 'Pelajari lebih lanjut',
      modalEyebrow: 'SPESIFIKASI LAYANAN REKAYASA  •  PT PHI INTEGRASI TEKNOLOGI',
      modalClose: 'Tutup',
      modalConsultCta: 'Konsultasikan layanan ini',
      modalStackHeading: 'Teknologi & Standar Utama',
      cards: [
        {
          code: 'WEB',
          scopeValue: 'Web Development (Portal, Backend API & SSO)',
          icon: '/icons/service-web.svg',
          title: 'Web Development',
          shortDesc:
            'Portal enterprise, dashboard operasional, backend API cepat, dan autentikasi SSO terpusat.',
          detailTitle: 'Web Development: Portal Enterprise, Backend API & SSO Terpusat',
          desc: 'Pengembangan portal web modern (Svelte 5, Next.js), layanan backend berkinerja tinggi dengan Rust Axum (~12-18 MB RAM) serta NestJS + Prisma ORM, dan autentikasi SSO OAuth 2.1 + PKCE.',
          deliverables:
            'Kontrak OpenAPI/REST terverifikasi, antarmuka responsif berbasis komponen, manajemen sesi berkeamanan tinggi, dan kontainer produksi ramping.',
          chips: ['Svelte 5 & Next.js', 'Rust Axum & NestJS', 'SSO OAuth 2.1 + RBAC', 'Tailwind CSS & Flowbite']
        },
        {
          code: 'NET',
          scopeValue: 'Network Infrastructure & Klaster Server HA',
          icon: '/icons/service-network.svg',
          title: 'Network Infrastructure',
          shortDesc:
            'Topologi jaringan Cisco/Fortinet, virtualisasi server, klaster database HA, dan monitoring 24/7.',
          detailTitle: 'Network Infrastructure: Jaringan Enterprise, Klaster Server HA & DevSecOps',
          desc: 'Perancangan topologi jaringan (Cisco OSPF/BGP/VLAN, Fortinet Firewall), virtualisasi Proxmox/VMware, failover database Patroni PostgreSQL/MongoDB/Oracle DB, serta pemantauan 24/7 via Zabbix.',
          deliverables:
            'Diagram topologi L2/L3, konfigurasi firewall perimeter, klaster database otomatis anti-downtime, dan pipeline GitLab CI/CD terisolasi.',
          chips: ['Cisco OSPF/BGP/VLAN', 'Fortinet Firewall', 'Proxmox & Patroni HA', 'GitLab CI/CD & Zabbix 24/7']
        },
        {
          code: 'MOB',
          scopeValue: 'Mobile Application (Android & iOS)',
          icon: '/icons/service-mobile.svg',
          title: 'Mobile Application',
          shortDesc:
            'Aplikasi Android & iOS lintas platform yang terhubung real-time dengan sistem inti Anda.',
          detailTitle: 'Mobile Application: Aplikasi Android & iOS Terintegrasi Real-Time',
          desc: 'Pembangunan aplikasi mobile lintas platform berbasis Flutter yang terhubung langsung dengan REST API, WebSockets real-time, autentikasi terpusat, dan telemetri perangkat lapangan.',
          deliverables:
            'Aplikasi Android & iOS siap rilis, sinkronisasi data offline-first, notifikasi push terukur, serta integrasi QR/pembayaran/sensor.',
          chips: ['Flutter (Android & iOS)', 'WebSockets Real-Time', 'Push Notification & JWT', 'Offline-First Sync']
        },
        {
          code: 'IOT',
          scopeValue: 'IoT System Design, PCB & Protokol OCPP',
          icon: '/icons/service-iot.svg',
          title: 'IoT System Design',
          shortDesc:
            'Perancangan skematik PCB kustom, firmware ESP32, akuisisi sensor industri, dan OCPP.',
          detailTitle: 'IoT System Design: Skematik PCB, Firmware ESP32 & Protokol OCPP',
          desc: 'Perancangan papan sirkuit tercetak (PCB) bebas derau untuk akuisisi sensor industri (HX711, pH), firmware C++ ESP32, visi komputer lokal, hingga integrasi protokol stasiun lapangan (OCPP).',
          deliverables:
            'File skematik & Gerber PCB produksi, firmware mikrokontroler teruji, gateway telemetri real-time, dan dashboard kontrol terpusat.',
          chips: ['PCB CAD & ESP32 C++', 'Sensor HX711 & pH', 'OCPP JSON WebSockets', 'Edge AI On-Premise']
        },
        {
          code: 'CUSTOM',
          isCustom: true,
          scopeValue: 'Solusi Arsitektur Kustom Lintas Sistem',
          icon: '/icons/service-custom.svg',
          title: 'Ingin membuat yang lain? Kamu yang tentukan.',
          shortDesc:
            'Punya kebutuhan arsitektur khusus lintas perangkat dan aplikasi? Tim kami siap merancangnya.',
          ctaLabel: 'Diskusikan sekarang'
        }
      ]
    },

    catalog: {
      heading: 'Katalog\nPortofolio',
      headingMobile: 'Katalog Portofolio',
      subtitle:
        'Pilihan implementasi infrastruktur, aplikasi enterprise, dan perangkat keras lapangan untuk bisnis Anda.',
      repoLink: 'Lihat detail repositori →',
      prevAria: 'Portofolio sebelumnya',
      nextAria: 'Portofolio berikutnya',
      items: [
        {
          specId: 'infra-ha',
          img: '/images/visuals/catalog-infra.png',
          title: 'Klaster Server HA & Jaringan',
          meta: 'Patroni PG, Cisco VLAN & Docker -87%'
        },
        {
          specId: 'fit-eoffice',
          img: '/images/visuals/catalog-platform.png',
          title: 'Portal Enterprise, Web & Mobile',
          meta: 'FIT E-Office (~12MB RAM) & OAuth 2.1'
        },
        {
          specId: 'iot-ocpp',
          img: '/images/visuals/catalog-iot.png',
          title: 'Sistem IoT, PCB & SPKLU OCPP',
          meta: 'HAKI KedaiCas, ESP32 & KTP OCR Lokal'
        },
        {
          specId: 'pcb-multiplexer',
          img: '/images/pcb-loker-multiplexer.webp',
          title: 'PCB Multiplexer & Sensor Industri',
          meta: 'ESP32 C++, HX711 Load-Cell & WebSockets'
        },
        {
          specId: 'kedaicas-panel',
          img: '/images/spklu-panel.webp',
          title: 'Panel Kendali SPKLU & KedaiCas',
          meta: 'HAKI Kemenkumham RI & OCPP 1.6J'
        }
      ]
    },

    howWeWork: {
      heading: 'Cara Kami Bekerja',
      subtitle:
        'Kami membuat proses rekayasa dan integrasi sistem berjalan sederhana, transparan, dan terukur.',
      badgeText: 'Konsultasi\nArsitektur\nGratis',
      visualImg: '/images/visuals/how-we-work.png',
      visualAlt: 'Proses rekayasa terukur PT PHI Integrasi Teknologi',
      steps: [
        {
          icon: '/icons/step-consult.svg',
          title: 'Konsultasi & analisis kebutuhan',
          desc: 'Diskusi awal dan pemetaan masalah operasional. Pada tahap ini kami menentukan arsitektur yang tepat bagi sistem Anda.'
        },
        {
          icon: '/icons/step-design.svg',
          title: 'Audit topologi & perancangan sistem',
          desc: 'Kami menyusun kontrak REST/WebSockets API, skema database HA, topologi VLAN, atau skematik PCB terverifikasi.'
        },
        {
          icon: '/icons/step-build.svg',
          title: 'Pengembangan modular & CI/CD',
          desc: 'Pembangunan layanan backend, antarmuka web/mobile, firmware IoT, serta pipeline kontainer otomatis yang terisolasi.'
        },
        {
          icon: '/icons/step-verify.svg',
          title: 'Uji terima (UAT) & verifikasi keamanan',
          desc: 'Pengujian menyeluruh berdampingan dengan sistem eksisting untuk menjamin kestabilan beban, keamanan, dan akurasi data.'
        },
        {
          icon: '/icons/step-launch.svg',
          title: 'Rilis produksi & serah terima penuh',
          desc: 'Pendampingan deployment produksi, konfigurasi pemantauan 24/7, dokumentasi teknis, dan penyerahan penuh kode sumber.'
        }
      ]
    },

    contact: {
      eyebrow: 'DISKUSI ARSITEKTUR & KERJA SAMA PROYEK',
      title: 'Siap membangun infrastruktur atau aplikasi berikutnya?',
      desc: 'Sampaikan gambaran singkat sistem eksisting atau ide produk yang ingin dibangun. Tim arsitek kami siap memberikan opsi solusi yang terukur.',
      email: 'harrynurbudyana@gmail.com',
      whatsappDigits: '6285148443939',
      whatsappCta: 'Chat via WhatsApp',
      details: [
        { label: 'Email Utama', value: 'harrynurbudyana@gmail.com', type: 'email' },
        { label: 'Layanan Pelanggan', value: 'customer@hardtechsolution.com', type: 'email' },
        { label: 'Telepon / WhatsApp', value: '+62 851-4844-3939', type: 'phone' },
        { label: 'Basis Operasional', value: 'Bandung, Jawa Barat (On-Site & Remote)', type: 'text' }
      ],
      form: {
        nameLabel: 'Nama & Organisasi',
        namePlaceholder: 'Budi Santoso (Institusi / Perusahaan)',
        emailLabel: 'Email Kerja',
        emailPlaceholder: 'nama@organisasi.co.id',
        scopeLabel: 'Cakupan Layanan',
        scopeOptions: [
          'Web Development (Portal, Backend API & SSO)',
          'Network Infrastructure & Klaster Server HA',
          'Mobile Application (Android & iOS)',
          'IoT System Design, PCB & Protokol OCPP',
          'Solusi Arsitektur Kustom Lintas Sistem'
        ],
        summaryLabel: 'Ringkasan Kebutuhan',
        summaryPlaceholder:
          'Jelaskan sistem yang ingin dibangun, target kapasitas, atau perangkat yang akan diintegrasikan...',
        submitLabel: 'Kirim permintaan diskusi',
        validationError: 'Mohon lengkapi nama, email kerja, dan ringkasan kebutuhan proyek Anda.',
        successNote: 'Membuka aplikasi email Anda dengan draf diskusi terstruktur...'
      }
    },

    footer: {
      links: [
        { label: 'Tentang Kami', href: '#tentang' },
        { label: 'Layanan Kami', href: '#layanan' },
        { label: 'Portofolio', href: '#portofolio' },
        { label: 'Cara Kerja', href: '#cara-kerja' },
        { label: 'GitHub', href: 'https://github.com/phiintegrasi', external: true },
        { label: 'Kontak', href: '#kontak' }
      ],
      copyrightBy: 'PT PHI Integrasi Teknologi™.',
      copyrightMessage: 'Seluruh hak cipta dilindungi  •  HAKI Terdaftar Kemenkumham RI',
      copyrightMessageMobile: 'Seluruh hak cipta dilindungi.'
    },

    repoModal: {
      closeLabel: 'Tutup',
      selectHeading: 'Pilih Spesifikasi Proyek',
      challengeHeading: 'Tantangan Operasional',
      solutionHeading: 'Arsitektur Solusi & Capaian Terukur',
      cta: 'Buka repositori GitHub',
      consultCta: 'Diskusikan arsitektur serupa',
      specs: [
        {
          id: 'fit-eoffice',
          shortTab: 'FIT E-Office (Rust + Svelte 5)',
          eyebrow: 'SPESIFIKASI IMPLEMENTASI  •  FAKULTAS ILMU TERAPAN, TELKOM UNIVERSITY',
          title: 'FIT E-Office: Sistem Layanan Sekretariat (Svelte 5 + Rust Axum)',
          challengeBody:
            'Proses penomoran surat keluar lintas unit kerja dan persetujuan peminjaman ruangan membutuhkan sistem terpusat yang cepat, hemat sumber daya VPS, dan terhubung dengan notifikasi email otomatis.',
          solutionBody:
            'Backend tunggal berbasis Rust (Axum + SQLx async SQLite pool) yang menyajikan REST API sekaligus aset statis Svelte 5 dalam satu proses (~12-18 MB RAM), dilengkapi pengiriman email SMTP TLS otomatis.',
          stack: 'Stack: Rust (Axum)  •  Svelte 5  •  SQLx SQLite  •  Tailwind CSS  •  SMTP TLS',
          repoUrl: 'https://github.com/harrynurbudyana/layanan-sekretariat-rust'
        },
        {
          id: 'infra-ha',
          shortTab: 'Klaster Server HA & Jaringan',
          eyebrow: 'SPESIFIKASI INFRASTRUKTUR  •  DUAL-NODE HA & DEVSECOPS',
          title: 'Klaster Database HA, Jaringan VLAN Enterprise & Optimasi Kontainer (-87%)',
          challengeBody:
            'Beban layanan produksi dan model inferensi ML membutuhkan klaster database anti-downtime, segmentasi jaringan yang ketat, serta ukuran image Docker yang ramping agar deployment CI/CD berjalan cepat.',
          solutionBody:
            'Implementasi failover otomatis Patroni PostgreSQL, routing VLAN Cisco & firewall perimeter, pipeline GitLab Runner terisolasi, serta pemangkasan image kontainer ML sebesar 87% (dari 21 GB menjadi 2,65 GB) dengan observabilitas 24/7.',
          stack: 'Stack: Patroni PostgreSQL  •  Cisco VLAN/OSPF  •  Proxmox/K8s  •  GitLab CI  •  Uptime Kuma',
          repoUrl: 'https://github.com/harrynurbudyana/hardtech-web'
        },
        {
          id: 'iot-ocpp',
          shortTab: 'IoT OCPP & KTP OCR Lokal',
          eyebrow: 'HAKI TERDAFTAR KEMENKUMHAM RI  •  IOT, OCPP & EDGE AI',
          title: 'Ekosistem Pengisian Daya OCPP (KedaiCas) & Ekstraksi KTP OCR On-Premise',
          challengeBody:
            'Stasiun pengisian kendaraan listrik membutuhkan orkestrasi sesi dua arah yang presisi, sementara ekstraksi identitas KTP wajib berjalan di server internal demi kepatuhan penuh terhadap UU Perlindungan Data Pribadi.',
          solutionBody:
            'Komunikasi real-time OCPP JSON WebSockets antara panel stasiun lapangan dan Central System (manajemen sesi, reservasi, saldo), dipadukan layanan ekstraksi KTP lokal berbasis PaddleOCR-VL dengan validasi silang NIK.',
          stack: 'Stack: OCPP 1.6J WebSockets  •  ESP32 C++  •  PaddleOCR-VL Lokal  •  NestJS & Prisma',
          repoUrl: 'https://github.com/ivantans/ktp-ocr-poc'
        },
        {
          id: 'pcb-multiplexer',
          shortTab: 'PCB Multiplexer & Sensor',
          eyebrow: 'EMBEDDED HARDWARE & TELEMETRY  •  DESAIN PCB KUSTOM',
          title: 'Perancangan PCB Multiplexer Loker Pintar & Akuisisi Sensor Industri',
          challengeBody:
            'Pembacaan multi-kanal sensor berat (load-cell HX711) dan sensor pH di lingkungan berderau listrik tinggi sering memicu fluktuasi sinyal apabila menggunakan papan prototipe generik.',
          solutionBody:
            'Perancangan jalur PCB berisolasi derau untuk pembacaan presisi tinggi menggunakan firmware C++ ESP32 dengan pengiriman telemetri real-time via WebSockets ke dashboard pemantauan.',
          stack: 'Stack: Custom PCB CAD  •  ESP32 C++  •  HX711 Load-Cell & pH  •  WebSockets Telemetry',
          repoUrl: 'https://github.com/phiintegrasi'
        },
        {
          id: 'kedaicas-panel',
          shortTab: 'SSO OAuth 2.1 & SPKLU',
          eyebrow: 'KEAMANAN IDENTITAS & INTEGRASI LAPANGAN  •  OAUTH 2.1 + OCPP',
          title: 'Integrasi Panel Kendali SPKLU Lapangan & Layanan SSO OAuth 2.1 + PKCE',
          challengeBody:
            'Ekosistem multi-aplikasi dan stasiun pengisian di lapangan memerlukan manajemen identitas tunggal (single-device policy & rotasi token) serta simulator pengujian beban tanpa ketergantungan unit fisik.',
          solutionBody:
            'Arsitektur Authorization Server OAuth 2.1 + PKCE berbasis NestJS & Passport JWT yang terhubung dengan dashboard operator KedaiCas serta simulator transaksi OCPP otomatis.',
          stack: 'Stack: NestJS  •  TypeScript  •  Prisma ORM  •  OAuth 2.1 + PKCE  •  OCPP Simulator',
          repoUrl: 'https://github.com/ivantans/authorization-api'
        }
      ]
    }
  },

  en: {
    pageTitle: 'PT PHI Integrasi Teknologi — Infrastructure & Apps for Business',
    nav: [
      { label: 'About Us', href: '#tentang' },
      { label: 'Our Services', href: '#layanan' },
      { label: 'Portfolio', href: '#portofolio' },
      { label: 'How We Work', href: '#cara-kerja' },
      { label: 'Contacts', href: '#kontak' }
    ],
    mobileMenuBtn: 'Menu',
    mobileMenuClose: 'Close',

    hero: {
      headline: 'Infrastructure &\nApps for Business',
      headlineMobile: 'Infrastructure &\nBusiness Apps',
      subtitle:
        'High-availability enterprise networks, modern web & mobile engineering, and turnkey IoT system integration built for your operations.',
      subtitleMobile:
        'High-availability networks, modern web & mobile apps, and turnkey IoT system integration.',
      cta: 'Start cooperation',
      ctaHref: '#kontak',
      secondaryCta: 'Explore services',
      secondaryHref: '#layanan',
      desktopImg: '/images/visuals/hero-architecture.png',
      mobileImg: '/images/visuals/hero-mobile.png',
      parallaxDesktopImg: '/images/visuals/hero-parallax-desktop.png?v=2',
      parallaxMobileImg: '/images/visuals/hero-parallax-mobile.png?v=2',
      imgAlt: 'Modern systems architecture and enterprise infrastructure by PT PHI Integrasi Teknologi'
    },

    about: {
      heading: 'About Us',
      body: 'PT PHI Integrasi Teknologi is an end-to-end systems engineering partner based in Bandung serving universities, public institutions, and growing enterprises. Our engineers bring proven field experience across enterprise networks (Compnet), microservices (PuTI & Telkom University), high-availability server clusters, and registered IP IoT hardware through full handover.',
      bodyMobile:
        'Bandung-based systems engineering partner delivering enterprise networks, HA server clusters, web/mobile apps, and registered IP IoT hardware.',
      metrics: [
        { value: '8+', label: 'years of engineering collaboration' },
        { value: '12+', label: 'active systems & repositories' },
        { value: '3+', label: 'registered IP rights (HAKI RI)' },
        { value: '99.9%', label: 'HA cluster reliability target' }
      ],
      partners: [
        { icon: '/icons/eco-telu.svg', label: 'Telkom University' },
        { icon: '/icons/eco-kedaicas.svg', label: 'KedaiCas IP' },
        { icon: '/icons/eco-network.svg', label: 'Cisco & Fortinet' },
        { icon: '/icons/eco-cluster.svg', label: 'Proxmox & Patroni' },
        { icon: '/icons/eco-code.svg', label: 'Rust & Svelte 5' },
        { icon: '/icons/eco-edge.svg', label: 'ESP32 & Edge AI' }
      ]
    },

    services: {
      eyebrow: 'OUR SERVICES',
      title: 'Modular engineering from physical layers to production apps',
      titleMobile: 'Our Services',
      subtitle:
        'Select a dedicated engineering pillar for your stack or shape a custom cross-system solution with our team.',
      cardCta: 'Learn more',
      modalEyebrow: 'ENGINEERING SERVICE SPECIFICATION  •  PT PHI INTEGRASI TEKNOLOGI',
      modalClose: 'Close',
      modalConsultCta: 'Consult this service',
      modalStackHeading: 'Core Technologies & Standards',
      cards: [
        {
          code: 'WEB',
          scopeValue: 'Web Development (Portals, Backend APIs & SSO)',
          icon: '/icons/service-web.svg',
          title: 'Web Development',
          shortDesc:
            'Enterprise portals, operational dashboards, fast backend APIs, and centralized SSO.',
          detailTitle: 'Web Development: Enterprise Portals, Backend APIs & Centralized SSO',
          desc: 'Modern web platforms (Svelte 5, Next.js), memory-efficient backend APIs built with Rust Axum (~12-18 MB RAM) and NestJS + Prisma ORM, and OAuth 2.1 + PKCE SSO authentication.',
          deliverables:
            'Verified OpenAPI/REST contracts, responsive component-driven interfaces, hardened session security, and lean production containers.',
          chips: ['Svelte 5 & Next.js', 'Rust Axum & NestJS', 'OAuth 2.1 SSO + RBAC', 'Tailwind CSS & Flowbite']
        },
        {
          code: 'NET',
          scopeValue: 'Network Infrastructure & HA Server Clusters',
          icon: '/icons/service-network.svg',
          title: 'Network Infrastructure',
          shortDesc:
            'Cisco/Fortinet topologies, server virtualization, HA database clusters, and 24/7 monitoring.',
          detailTitle: 'Network Infrastructure: Enterprise Topologies, HA Clusters & DevSecOps',
          desc: 'Enterprise topology design (Cisco OSPF/BGP/VLAN, Fortinet Firewall), Proxmox/VMware virtualization, Patroni PostgreSQL/MongoDB/Oracle DB failover clusters, and 24/7 Zabbix observability.',
          deliverables:
            'L2/L3 network topology blueprints, perimeter firewall policies, automated zero-downtime database failover, and isolated GitLab CI/CD pipelines.',
          chips: ['Cisco OSPF/BGP/VLAN', 'Fortinet Firewall', 'Proxmox & Patroni HA', 'GitLab CI/CD & Zabbix 24/7']
        },
        {
          code: 'MOB',
          scopeValue: 'Mobile Application (Android & iOS)',
          icon: '/icons/service-mobile.svg',
          title: 'Mobile Application',
          shortDesc:
            'Cross-platform Android & iOS applications connected in real time to your core systems.',
          detailTitle: 'Mobile Application: Real-Time Connected Android & iOS Apps',
          desc: 'Cross-platform Flutter mobile applications connected to REST APIs, real-time WebSockets, centralized identity providers, and live field hardware telemetry.',
          deliverables:
            'Production-ready Android & iOS builds, offline-first data synchronization, scalable push notifications, and QR/payment/telemetry integration.',
          chips: ['Flutter (Android & iOS)', 'Real-Time WebSockets', 'Push Notifications & JWT', 'Offline-First Sync']
        },
        {
          code: 'IOT',
          scopeValue: 'IoT System Design, Custom PCB & OCPP',
          icon: '/icons/service-iot.svg',
          title: 'IoT System Design',
          shortDesc:
            'Custom noise-isolated PCB schematics, ESP32 firmware, industrial sensors, and OCPP.',
          detailTitle: 'IoT System Design: Custom PCB Schematics, ESP32 Firmware & OCPP',
          desc: 'Noise-isolated printed circuit board (PCB) design for industrial sensors (HX711, pH), ESP32 C++ firmware, local computer vision, and field station WebSockets integration (OCPP).',
          deliverables:
            'Manufacturing-ready PCB schematics & Gerber files, hardened MCU firmware, real-time telemetry gateways, and centralized operator dashboards.',
          chips: ['PCB CAD & ESP32 C++', 'HX711 & pH Sensors', 'OCPP JSON WebSockets', 'On-Premise Edge AI']
        },
        {
          code: 'CUSTOM',
          isCustom: true,
          scopeValue: 'Custom Cross-System Architecture',
          icon: '/icons/service-custom.svg',
          title: 'Want to build something else? You decide.',
          shortDesc:
            'Need a bespoke architecture spanning custom hardware and software? We engineer it with you.',
          ctaLabel: 'Discuss your idea'
        }
      ]
    },

    catalog: {
      heading: 'Project\nCatalog',
      headingMobile: 'Project Catalog',
      subtitle:
        'Selected infrastructure clusters, enterprise applications, and field hardware engineered for business.',
      repoLink: 'View repository specs →',
      prevAria: 'Previous portfolio item',
      nextAria: 'Next portfolio item',
      items: [
        {
          specId: 'infra-ha',
          img: '/images/visuals/catalog-infra.png',
          title: 'HA Server & Network Clusters',
          meta: 'Patroni PG, Cisco VLAN & Docker -87%'
        },
        {
          specId: 'fit-eoffice',
          img: '/images/visuals/catalog-platform.png',
          title: 'Enterprise Web, Mobile & SSO',
          meta: 'FIT E-Office (~12MB RAM) & OAuth 2.1'
        },
        {
          specId: 'iot-ocpp',
          img: '/images/visuals/catalog-iot.png',
          title: 'IoT PCB & OCPP Smart Charging',
          meta: 'KedaiCas IP, ESP32 & Local ID OCR'
        },
        {
          specId: 'pcb-multiplexer',
          img: '/images/pcb-loker-multiplexer.webp',
          title: 'Custom Multiplexer PCB & Sensors',
          meta: 'ESP32 C++, HX711 Load-Cell & WebSockets'
        },
        {
          specId: 'kedaicas-panel',
          img: '/images/spklu-panel.webp',
          title: 'EVSE Control Panel & KedaiCas',
          meta: 'Registered IP (HAKI RI) & OCPP 1.6J'
        }
      ]
    },

    howWeWork: {
      heading: 'How we work',
      subtitle:
        'We make systems engineering and integration simple, transparent, and measurable at every stage.',
      badgeText: 'Free\nArchitecture\nConsult',
      visualImg: '/images/visuals/how-we-work.png',
      visualAlt: 'Structured engineering workflow at PT PHI Integrasi Teknologi',
      steps: [
        {
          icon: '/icons/step-consult.svg',
          title: 'Free consultation & needs analysis',
          desc: 'Initial architecture discussion and operational mapping. At this stage we determine the right topology and stack.'
        },
        {
          icon: '/icons/step-design.svg',
          title: 'Topology audit & system design',
          desc: 'We define verified REST/WebSockets API contracts, HA database schemas, VLAN routing, or custom PCB schematics.'
        },
        {
          icon: '/icons/step-build.svg',
          title: 'Modular engineering & CI/CD',
          desc: 'Parallel development of backend services, web/mobile interfaces, IoT firmware, and isolated container pipelines.'
        },
        {
          icon: '/icons/step-verify.svg',
          title: 'UAT validation & security review',
          desc: 'Comprehensive parallel-run testing alongside existing systems to verify load stability, security, and telemetry.'
        },
        {
          icon: '/icons/step-launch.svg',
          title: 'Production launch & full handover',
          desc: 'We support production rollout, configure 24/7 observability, train your team, and hand over full source code.'
        }
      ]
    },

    contact: {
      eyebrow: 'ARCHITECTURE DISCUSSION & PROJECT COOPERATION',
      title: 'Ready to engineer your next infrastructure or application?',
      desc: 'Share an overview of your existing topology or product idea. Our architects will review your goals and propose measurable system options.',
      email: 'harrynurbudyana@gmail.com',
      whatsappDigits: '6285148443939',
      whatsappCta: 'Chat on WhatsApp',
      details: [
        { label: 'Primary Email', value: 'harrynurbudyana@gmail.com', type: 'email' },
        { label: 'Customer Desk', value: 'customer@hardtechsolution.com', type: 'email' },
        { label: 'Phone / WhatsApp', value: '+62 851-4844-3939', type: 'phone' },
        { label: 'Base Location', value: 'Bandung, West Java (On-Site & Remote)', type: 'text' }
      ],
      form: {
        nameLabel: 'Name & Organization',
        namePlaceholder: 'Alex Pratama (University / Enterprise)',
        emailLabel: 'Work Email',
        emailPlaceholder: 'name@organization.com',
        scopeLabel: 'Service Scope',
        scopeOptions: [
          'Web Development (Portals, Backend APIs & SSO)',
          'Network Infrastructure & HA Server Clusters',
          'Mobile Application (Android & iOS)',
          'IoT System Design, Custom PCB & OCPP',
          'Custom Cross-System Architecture'
        ],
        summaryLabel: 'Project Requirements Summary',
        summaryPlaceholder:
          'Describe the system you want to build, target capacity, or hardware to be integrated...',
        submitLabel: 'Send consultation request',
        validationError: 'Please fill in your name, work email, and project requirements summary.',
        successNote: 'Opening your email client with a structured consultation draft...'
      }
    },

    footer: {
      links: [
        { label: 'About Us', href: '#tentang' },
        { label: 'Our Services', href: '#layanan' },
        { label: 'Portfolio', href: '#portofolio' },
        { label: 'How We Work', href: '#cara-kerja' },
        { label: 'GitHub', href: 'https://github.com/phiintegrasi', external: true },
        { label: 'Contacts', href: '#kontak' }
      ],
      copyrightBy: 'PT PHI Integrasi Teknologi™.',
      copyrightMessage: 'All Rights Reserved  •  Registered IP - Ministry of Law RI',
      copyrightMessageMobile: 'All Rights Reserved.'
    },

    repoModal: {
      closeLabel: 'Close',
      selectHeading: 'Select Project Specification',
      challengeHeading: 'Operational Challenge',
      solutionHeading: 'Solution Architecture & Measured Impact',
      cta: 'Open GitHub repository',
      consultCta: 'Discuss a similar architecture',
      specs: [
        {
          id: 'fit-eoffice',
          shortTab: 'FIT E-Office (Rust + Svelte 5)',
          eyebrow: 'IMPLEMENTATION SPECIFICATION  •  SCHOOL OF APPLIED SCIENCE, TELKOM UNIVERSITY',
          title: 'FIT E-Office: Secretariat Service System (Svelte 5 + Rust Axum)',
          challengeBody:
            'Cross-department outgoing letter numbering and room booking approvals required a fast centralized platform with minimal VPS memory overhead and automated email notifications.',
          solutionBody:
            'A unified Rust backend (Axum + SQLx async SQLite pool) serving both REST APIs and Svelte 5 static assets in a single process (~12-18 MB RAM) with automated SMTP TLS notifications.',
          stack: 'Stack: Rust (Axum)  •  Svelte 5  •  SQLx SQLite  •  Tailwind CSS  •  SMTP TLS',
          repoUrl: 'https://github.com/harrynurbudyana/layanan-sekretariat-rust'
        },
        {
          id: 'infra-ha',
          shortTab: 'HA Server & Network Clusters',
          eyebrow: 'INFRASTRUCTURE SPECIFICATION  •  DUAL-NODE HA & DEVSECOPS',
          title: 'HA Database Clusters, Enterprise VLAN Routing & Container Optimization (-87%)',
          challengeBody:
            'Production workloads and ML inference pipelines demanded zero-downtime database failover, strict VLAN segmentation, and compact Docker images for rapid CI/CD rollouts.',
          solutionBody:
            'Automated Patroni PostgreSQL failover, Cisco VLAN/OSPF routing & perimeter firewalling, isolated GitLab Runner pipelines, and an 87% reduction in ML Docker image size (21 GB down to 2.65 GB) with 24/7 monitoring.',
          stack: 'Stack: Patroni PostgreSQL  •  Cisco VLAN/OSPF  •  Proxmox/K8s  •  GitLab CI  •  Uptime Kuma',
          repoUrl: 'https://github.com/harrynurbudyana/hardtech-web'
        },
        {
          id: 'iot-ocpp',
          shortTab: 'IoT OCPP & Local ID OCR',
          eyebrow: 'REGISTERED IP (HAKI RI)  •  IOT, OCPP & ON-PREMISE EDGE AI',
          title: 'OCPP Smart Charging Ecosystem (KedaiCas) & On-Premise ID Card OCR',
          challengeBody:
            'EV charging stations require reliable bidirectional session orchestration, while national ID card extraction must run strictly on internal servers for data privacy compliance.',
          solutionBody:
            'Real-time OCPP JSON WebSockets orchestration between field panels and Central System (sessions, reservations, balances), paired with local PaddleOCR-VL extraction and NIK cross-validation.',
          stack: 'Stack: OCPP 1.6J WebSockets  •  ESP32 C++  •  Local PaddleOCR-VL  •  NestJS & Prisma',
          repoUrl: 'https://github.com/ivantans/ktp-ocr-poc'
        },
        {
          id: 'pcb-multiplexer',
          shortTab: 'Custom Multiplexer PCB',
          eyebrow: 'EMBEDDED HARDWARE & TELEMETRY  •  CUSTOM PCB DESIGN',
          title: 'Smart Locker Multiplexer PCB & Industrial Sensor Acquisition',
          challengeBody:
            'Multi-channel load-cell (HX711) and pH sensor acquisition in electrically noisy environments suffers from signal drift when built on generic prototype boards.',
          solutionBody:
            'Custom noise-isolated PCB trace layout driven by ESP32 C++ firmware streaming calibrated real-time telemetry over WebSockets to monitoring dashboards.',
          stack: 'Stack: Custom PCB CAD  •  ESP32 C++  •  HX711 Load-Cell & pH  •  WebSockets Telemetry',
          repoUrl: 'https://github.com/phiintegrasi'
        },
        {
          id: 'kedaicas-panel',
          shortTab: 'OAuth 2.1 SSO & EVSE Panel',
          eyebrow: 'IDENTITY SECURITY & FIELD INTEGRATION  •  OAUTH 2.1 + OCPP',
          title: 'Field EVSE Control Panel Integration & OAuth 2.1 + PKCE SSO Server',
          challengeBody:
            'Multi-app enterprise ecosystems and field charging stations require unified identity policies (single-device login & refresh token rotation) plus hardware-free load simulation.',
          solutionBody:
            'NestJS & Passport JWT OAuth 2.1 + PKCE Authorization Server integrated with KedaiCas operator dashboards and automated OCPP 1.6J charge point simulators.',
          stack: 'Stack: NestJS  •  TypeScript  •  Prisma ORM  •  OAuth 2.1 + PKCE  •  OCPP Simulator',
          repoUrl: 'https://github.com/ivantans/authorization-api'
        }
      ]
    }
  }
};
