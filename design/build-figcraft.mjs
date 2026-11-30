import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXPORT_DIR = 'C:\\Users\\ENS\\AppData\\Local\\Temp\\antigravity';
const PORT = Number(process.env.FIGCRAFT_PORT || 47910);

// ===========================================================================
// PT PHI INTEGRASI TEKNOLOGI — OFFICIAL LOGO COLOR PALETTE
// Derived strictly from public/brand/phi-lockup-light.svg & phi-lockup-dark.svg
// (#03045E Deep Navy, #023E8A Royal Blue, #0077B6 Brand Blue,
//  #00B4D8 Vivid Cyan, #90E0EF / #CAF0F8 Ice Cyan) on crisp cool canvas.
// ===========================================================================
const C = {
  boardBg: '#DCE6F2',
  canvas: '#F6F9FC',      // Minimalist cool architectural white-ice canvas
  surface: '#EAF2F9',     // Soft ice-slate surface tint
  iconBg: '#E6F4FB',      // Soft cyan-ice badge background
  white: '#FFFFFF',       // Pure white Flowbite cards
  ink: '#03045E',         // Official Logo Deep Navy (headings, circular step icons)
  royal: '#023E8A',       // Official Logo Royal Blue
  primary: '#0077B6',     // Official Logo Primary Blue (buttons, active accents)
  cyan: '#00B4D8',        // Official Logo Vivid Cyan (highlights, custom CTA)
  ice: '#90E0EF',         // Official Logo Soft Cyan
  iceLight: '#CAF0F8',    // Official Logo Pale Cyan
  muted: '#47586E',       // Cool slate body text (7.4:1 contrast on canvas/white)
  subtle: '#64748B',      // Secondary metadata
  line: '#D5E3F0',        // Crisp architectural hairline border
  lineSoft: '#E2EEF8',    // Soft card border
  darkBg: '#03045E',      // Deep Navy card/footer background
  darkCard: '#081A6B',    // Elevated navy surface
  darkLine: '#17368A',    // Deep navy border
  errBg: '#FEF2F2',
  errBorder: '#DC2626',
  errText: '#991B1B'
};

const FONT = 'Helvetica Neue';

const BRAND_H = 86.424;
const BRAND = {
  lockupLight: { file: 'public/brand/phi-lockup-light.svg', w: 232.973 },
  lockupDark: { file: 'public/brand/phi-lockup-dark.svg', w: 233.077 },
  markLight: { file: 'public/brand/phi-mark-light.svg', w: 68.276 },
  markDark: { file: 'public/brand/phi-mark-dark.svg', w: 68.484 }
};

class FigCraftClient {
  constructor(port) {
    this.port = port;
    this.nextId = 1;
    this.pending = new Map();
    this.buf = '';
    this.sentToken = false;
    const tokenFile = path.join(process.env.APPDATA || '', 'FigCraft', 'control', `${port}.token`);
    this.token = fs.existsSync(tokenFile) ? fs.readFileSync(tokenFile, 'utf8').trim() : null;
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.sock = net.createConnection({ host: '127.0.0.1', port: this.port }, () => resolve());
      this.sock.setEncoding('utf8');
      this.sock.on('data', (chunk) => {
        this.buf += chunk;
        let idx;
        while ((idx = this.buf.indexOf('\n')) !== -1) {
          const line = this.buf.slice(0, idx).trim();
          this.buf = this.buf.slice(idx + 1);
          if (!line) continue;
          const msg = JSON.parse(line);
          if (msg.id && this.pending.has(msg.id)) {
            const { resolve: res, reject: rej, label } = this.pending.get(msg.id);
            this.pending.delete(msg.id);
            if (msg.ok) res(msg.result);
            else rej(new Error(`RPC failed [${label}]: ${JSON.stringify(msg.error)}`));
          }
        }
      });
      this.sock.on('error', reject);
    });
  }

  rpc(method, params = {}) {
    const id = this.nextId++;
    const label =
      method === 'engine.execute'
        ? params.command === 'command.batch'
          ? `batch:${params.params?.label}`
          : params.command
        : method;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, label });
      const payload = { id, method, params };
      if (this.token && !this.sentToken) {
        payload.token = this.token;
        this.sentToken = true;
      }
      this.sock.write(JSON.stringify(payload) + '\n');
    });
  }

  cmd(command, params = {}) {
    return this.rpc('engine.execute', { command, params });
  }

  batch(label, commands) {
    return this.rpc('engine.execute', {
      command: 'command.batch',
      params: { label, commands }
    });
  }

  close() {
    this.sock.end();
  }
}

// ===========================================================================
// DECLARATIVE SCENE BUILDERS
// ===========================================================================
function cleanProps(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}

function frame({
  name,
  x,
  y,
  width,
  height,
  layout = 'vertical',
  gap = 0,
  crossGap,
  wrap,
  padding,
  fill = 'none',
  stroke,
  strokeWeight = 1,
  strokeSides,
  cornerRadius,
  sizingH = 'fill',
  sizingV = 'hug',
  mainAlign,
  crossAlign,
  clip = false,
  equalizeRow = false,
  ref = null,
  children = []
}) {
  const isAuto = layout === 'horizontal' || layout === 'vertical';
  return {
    kind: 'frame',
    name,
    x,
    y,
    width,
    height,
    ref,
    equalizeRow,
    props: cleanProps({
      layout: isAuto ? layout : undefined,
      gap: isAuto ? gap : undefined,
      crossGap: isAuto ? crossGap : undefined,
      wrap: isAuto ? wrap : undefined,
      padding: isAuto ? padding : undefined,
      fill,
      stroke,
      strokeWeight: stroke ? strokeWeight : undefined,
      strokeSides,
      cornerRadius,
      sizingH: isAuto ? sizingH : width ? 'fixed' : undefined,
      sizingV: isAuto ? sizingV : height ? 'fixed' : undefined,
      mainAlign: isAuto ? mainAlign : undefined,
      crossAlign: isAuto ? crossAlign : undefined,
      clip
    }),
    children
  };
}

function txt({
  name,
  text,
  size = 15,
  style = 'Regular',
  color = C.ink,
  lineHeight = '145%',
  letterSpacing = '0%',
  align = 'left',
  decoration,
  textCase,
  sizingH = 'fill',
  autoResize = 'height',
  width,
  ref = null
}) {
  return {
    kind: 'text',
    name: name || text.slice(0, 38),
    text,
    width,
    ref,
    props: cleanProps({
      fill: color,
      fontFamily: FONT,
      fontStyle: style,
      fontSize: size,
      lineHeight,
      letterSpacing,
      textAlign: align,
      textDecoration: decoration,
      textCase,
      textAutoResize: sizingH === 'hug' ? 'widthAndHeight' : autoResize,
      sizingH: width ? 'fixed' : sizingH,
      sizingV: 'hug'
    })
  };
}

function eyebrow(text, color = C.primary, sizingH = 'fill', align = 'left') {
  return txt({
    text,
    size: 12,
    style: 'Bold',
    color,
    letterSpacing: '5%',
    textCase: 'upper',
    lineHeight: '130%',
    sizingH,
    align
  });
}

function pillBtn({
  name,
  label,
  bg = C.white,
  fg = C.ink,
  border = null,
  height = 46,
  padX = 28,
  fontSize = 14.5,
  radius = 999,
  sizingH = 'hug',
  ref = null
}) {
  return frame({
    ref,
    name: name || `Button: ${label}`,
    height,
    layout: 'horizontal',
    padding: [0, padX, 0, padX],
    fill: bg,
    stroke: border,
    cornerRadius: radius,
    sizingH,
    sizingV: 'fixed',
    mainAlign: 'center',
    crossAlign: 'center',
    children: [
      txt({
        text: label,
        size: fontSize,
        style: 'Bold',
        color: fg,
        lineHeight: '115%',
        sizingH: 'hug',
        align: 'center'
      })
    ]
  });
}

function imgCard({ relPath, width, height, radius = 22, name, x, y, sizingH = 'fill' }) {
  return frame({
    name: `${name} Frame`,
    x,
    y,
    width,
    height,
    layout: 'vertical',
    cornerRadius: radius,
    sizingH: width && x !== undefined ? 'fixed' : sizingH,
    sizingV: 'fixed',
    clip: true,
    children: [
      {
        kind: 'image',
        relPath,
        width: width || 360,
        height,
        name
      }
    ]
  });
}

function logo({ variant, height, name }) {
  const b = BRAND[variant];
  return {
    kind: 'svg',
    file: b.file,
    srcWidth: b.w,
    targetWidth: +((b.w * height) / BRAND_H).toFixed(2),
    bgFill: 'none',
    name: name || `Logo PHI (${variant})`
  };
}

function svgIcon({ file, size = 24, srcWidth = 24, name = 'Flowbite Icon' }) {
  return {
    kind: 'svg',
    file,
    srcWidth,
    targetWidth: size,
    bgFill: 'none',
    name
  };
}

function flowbiteCardBtn({
  label,
  ref = null,
  bg = C.primary,
  fg = C.white,
  arrowFile = 'design/icons/arrow-right-white.svg',
  height = 38,
  padX = 16,
  fontSize = 12.5,
  iconSize = 14,
  radius = 999,
  sizingH = 'hug',
  name
}) {
  return frame({
    ref,
    name: name || `Flowbite Button: ${label}`,
    height,
    layout: 'horizontal',
    gap: 7,
    padding: [0, padX, 0, padX],
    fill: bg,
    cornerRadius: radius,
    sizingH,
    sizingV: 'fixed',
    mainAlign: 'center',
    crossAlign: 'center',
    children: [
      txt({
        text: label,
        size: fontSize,
        style: 'Bold',
        color: fg,
        lineHeight: '115%',
        sizingH: 'hug'
      }),
      svgIcon({
        file: arrowFile,
        size: iconSize,
        name: 'ArrowRightOutline'
      })
    ]
  });
}

function langSwitcher({ activeLang, ref = null, compact = false, dark = false }) {
  const pillH = compact ? 30 : 32;
  const padX = compact ? 10 : 12;
  const fs = compact ? 11.5 : 12;
  return frame({
    ref,
    name: `Language Switcher (${activeLang.toUpperCase()})`,
    height: pillH + 6,
    layout: 'horizontal',
    gap: 2,
    padding: [3, 3, 3, 3],
    fill: dark ? '#081A6B' : C.surface,
    stroke: dark ? '#24529E' : C.line,
    cornerRadius: 999,
    sizingH: 'hug',
    sizingV: 'fixed',
    crossAlign: 'center',
    children: ['id', 'en'].map((code) => {
      const isActive = activeLang === code;
      return frame({
        name: `Lang ${code.toUpperCase()}`,
        height: pillH,
        layout: 'horizontal',
        padding: [0, padX, 0, padX],
        fill: isActive ? (dark ? C.cyan : C.ink) : 'none',
        cornerRadius: 999,
        sizingH: 'hug',
        sizingV: 'fixed',
        mainAlign: 'center',
        crossAlign: 'center',
        children: [
          txt({
            text: code.toUpperCase(),
            size: fs,
            style: 'Bold',
            color: isActive ? (dark ? C.ink : C.white) : dark ? C.iceLight : C.muted,
            letterSpacing: '3%',
            lineHeight: '100%',
            sizingH: 'hug',
            align: 'center'
          })
        ]
      });
    })
  });
}

// ===========================================================================
// BILINGUAL CONTENT DICTIONARY (ID & EN)
// ===========================================================================
const COPY = {
  id: {
    frameDesktop: 'Beranda Desktop - ID (1440px)',
    frameMobile: 'Beranda Mobile - ID (390px)',
    frameModal: 'Modal Katalog Repositori - ID (Overlay)',
    nav: [
      ['Tentang Kami', 'navAbout'],
      ['Layanan Kami', 'navServ'],
      ['Portofolio', 'navPort'],
      ['Cara Kerja', 'navWork'],
      ['Kontak', 'navContact']
    ],
    mobileMenuBtn: 'Menu',
    hero: {
      headline: 'Infrastruktur &\nAplikasi untuk Bisnis',
      headlineMobile: 'Infrastruktur & Aplikasi Bisnis',
      subtitle:
        'Perancangan jaringan enterprise ketersediaan tinggi, pengembangan aplikasi web & mobile, serta integrasi sistem IoT terpadu untuk operasional Anda.',
      subtitleMobile:
        'Jaringan enterprise HA, pengembangan web & mobile, serta integrasi sistem IoT terpadu.',
      cta: 'Mulai kerja sama'
    },
    about: {
      sectionName: 'Tentang Kami & Ekosistem',
      heading: 'Tentang Kami',
      body: 'PT PHI Integrasi Teknologi adalah mitra rekayasa sistem terpadu yang beroperasi dari Bandung untuk institusi pendidikan, layanan publik, hingga korporasi. Tim insinyur kami berpengalaman di jaringan enterprise (Compnet), arsitektur microservices (PuTI & Telkom University), klaster server ketersediaan tinggi, hingga perancangan perangkat keras IoT ber-HAKI terdaftar sampai serah terima penuh.',
      bodyMobile:
        'Mitra rekayasa sistem terpadu dari Bandung yang menangani jaringan enterprise, klaster server HA, pengembangan web/mobile, hingga perangkat keras IoT ber-HAKI terdaftar.',
      metrics: [
        ['8+', 'tahun kolaborasi rekayasa'],
        ['12+', 'sistem & repositori aktif'],
        ['3+', 'HAKI terdaftar Kemenkumham'],
        ['99.9%', 'target reliabilitas klaster HA']
      ],
      partners: [
        ['design/icons/eco-telu.svg', 'Telkom University'],
        ['design/icons/eco-kedaicas.svg', 'KedaiCas HAKI'],
        ['design/icons/eco-network.svg', 'Cisco & Fortinet'],
        ['design/icons/eco-cluster.svg', 'Proxmox & Patroni'],
        ['design/icons/eco-code.svg', 'Rust & Svelte 5'],
        ['design/icons/eco-edge.svg', 'ESP32 & Edge AI']
      ]
    },
    services: {
      sectionName: 'Layanan Kami (5 Centered Flowbite Cards)',
      eyebrow: 'Layanan Kami',
      title: 'Solusi rekayasa modular dari lapisan fisik hingga aplikasi',
      titleMobile: 'Layanan Kami',
      subtitle:
        'Pilih layanan spesifik sesuai kebutuhan organisasi Anda atau rancang arsitektur lintas sistem bersama tim kami.',
      cardCta: 'Pelajari lebih lanjut',
      modalClose: 'Tutup',
      modalConsultCta: 'Konsultasikan layanan ini',
      modalStackHeading: 'Teknologi & Standar Utama',
      cards: [
        {
          code: 'WEB',
          icon: 'design/icons/service-web.svg',
          iconName: 'Web Development Icon',
          title: 'Web Development',
          shortDesc: 'Portal enterprise, dashboard operasional, backend API cepat, dan autentikasi SSO terpusat.',
          detailTitle: 'Web Development: Portal Enterprise, Backend API & SSO Terpusat',
          desc: 'Pengembangan portal web modern (Svelte 5, Next.js), layanan backend berkinerja tinggi dengan Rust Axum (~12-18 MB RAM) serta NestJS + Prisma ORM, dan autentikasi SSO OAuth 2.1 + PKCE.',
          chips: ['Svelte 5 & Next.js', 'Rust Axum & NestJS', 'SSO OAuth 2.1 + RBAC', 'Tailwind CSS & Flowbite']
        },
        {
          code: 'NET',
          icon: 'design/icons/service-network.svg',
          iconName: 'Network Infrastructure Icon',
          title: 'Network Infrastructure',
          shortDesc: 'Topologi jaringan Cisco/Fortinet, virtualisasi server, klaster database HA, dan monitoring 24/7.',
          detailTitle: 'Network Infrastructure: Jaringan Enterprise, Klaster Server HA & DevSecOps',
          desc: 'Perancangan topologi jaringan (Cisco OSPF/BGP/VLAN, Fortinet Firewall), virtualisasi Proxmox/VMware, failover database Patroni PostgreSQL/MongoDB/Oracle DB, serta pemantauan 24/7 via Zabbix.',
          chips: ['Cisco OSPF/BGP/VLAN', 'Fortinet Firewall', 'Proxmox & Patroni HA', 'GitLab CI/CD & Zabbix 24/7']
        },
        {
          code: 'MOB',
          icon: 'design/icons/service-mobile.svg',
          iconName: 'Mobile Application Icon',
          title: 'Mobile Application',
          shortDesc: 'Aplikasi Android & iOS lintas platform yang terhubung real-time dengan sistem inti Anda.',
          detailTitle: 'Mobile Application: Aplikasi Android & iOS Terintegrasi Real-Time',
          desc: 'Pembangunan aplikasi mobile lintas platform berbasis Flutter yang terhubung langsung dengan REST API, WebSockets real-time, autentikasi terpusat, dan telemetri perangkat lapangan.',
          chips: ['Flutter (Android & iOS)', 'WebSockets Real-Time', 'Push Notification & JWT', 'Offline-First Sync']
        },
        {
          code: 'IOT',
          icon: 'design/icons/service-iot.svg',
          iconName: 'IoT System Design Icon',
          title: 'IoT System Design',
          shortDesc: 'Perancangan skematik PCB kustom, firmware ESP32, akuisisi sensor industri, dan OCPP.',
          detailTitle: 'IoT System Design: Skematik PCB, Firmware ESP32 & Protokol OCPP',
          desc: 'Perancangan papan sirkuit tercetak (PCB) bebas derau untuk akuisisi sensor industri (HX711, pH), firmware C++ ESP32, visi komputer lokal, hingga integrasi protokol stasiun lapangan (OCPP).',
          chips: ['PCB CAD & ESP32 C++', 'Sensor HX711 & pH', 'OCPP JSON WebSockets', 'Edge AI On-Premise']
        },
        {
          code: 'CUSTOM',
          isCustom: true,
          icon: 'design/icons/service-custom.svg',
          iconName: 'Custom Solution Icon',
          title: 'Ingin membuat yang lain? Kamu yang tentukan.',
          shortDesc: 'Punya kebutuhan arsitektur khusus lintas perangkat dan aplikasi? Tim kami siap merancangnya.',
          ctaLabel: 'Diskusikan sekarang'
        }
      ]
    },
    catalog: {
      sectionName: 'Katalog Portofolio (Pinterest Split Layout)',
      heading: 'Katalog\nPortofolio',
      headingMobile: 'Katalog Portofolio',
      subtitle: 'Pilihan implementasi infrastruktur, aplikasi enterprise, dan perangkat keras lapangan untuk bisnis Anda.',
      repoLink: 'Lihat detail repositori →',
      items: [
        {
          img: 'design/generated/catalog-infra.png',
          title: 'Klaster Server HA & Jaringan',
          meta: 'Patroni PG, Cisco VLAN & Docker -87%'
        },
        {
          img: 'design/generated/catalog-platform.png',
          title: 'Portal Enterprise, Web & Mobile',
          meta: 'FIT E-Office (~12MB RAM) & OAuth 2.1'
        },
        {
          img: 'design/generated/catalog-iot.png',
          title: 'Sistem IoT, PCB & SPKLU OCPP',
          meta: 'HAKI KedaiCas, ESP32 & KTP OCR Lokal'
        }
      ]
    },
    howWeWork: {
      sectionName: 'Cara Kami Bekerja (How We Work)',
      heading: 'Cara Kami Bekerja',
      subtitle: 'Kami membuat proses rekayasa dan integrasi sistem berjalan sederhana, transparan, dan terukur.',
      badgeText: 'Konsultasi\nArsitektur\nGratis',
      steps: [
        [
          'design/icons/step-consult.svg',
          'Konsultasi & analisis kebutuhan',
          'Diskusi awal dan pemetaan masalah operasional. Pada tahap ini kami menentukan arsitektur yang tepat bagi sistem Anda.'
        ],
        [
          'design/icons/step-design.svg',
          'Audit topologi & perancangan sistem',
          'Kami menyusun kontrak REST/WebSockets API, skema database HA, topologi VLAN, atau skematik PCB terverifikasi.'
        ],
        [
          'design/icons/step-build.svg',
          'Pengembangan modular & CI/CD',
          'Pembangunan layanan backend, antarmuka web/mobile, firmware IoT, serta pipeline kontainer otomatis yang terisolasi.'
        ],
        [
          'design/icons/step-verify.svg',
          'Uji terima (UAT) & verifikasi keamanan',
          'Pengujian menyeluruh berdampingan dengan sistem eksisting untuk menjamin kestabilan beban, keamanan, dan akurasi data.'
        ],
        [
          'design/icons/step-launch.svg',
          'Rilis produksi & serah terima penuh',
          'Pendampingan deployment produksi, konfigurasi pemantauan 24/7, dokumentasi teknis, dan penyerahan penuh kode sumber.'
        ]
      ]
    },
    contact: {
      sectionName: 'Konsultasi Arsitektur (CTA)',
      eyebrow: 'Diskusi Arsitektur & Kerja Sama Proyek',
      title: 'Siap membangun infrastruktur atau aplikasi berikutnya?',
      desc: 'Sampaikan gambaran singkat sistem eksisting atau ide produk yang ingin dibangun. Tim arsitek kami siap memberikan opsi solusi yang terukur.',
      details: [
        ['Email Utama', 'harrynurbudyana@gmail.com'],
        ['Layanan Pelanggan', 'customer@hardtechsolution.com'],
        ['Telepon / WhatsApp', '+62 851-4844-3939'],
        ['Basis Operasional', 'Bandung, Jawa Barat (On-Site & Remote)']
      ],
      formFields: [
        ['Nama & Organisasi', 'Budi Santoso (Institusi / Perusahaan)'],
        ['Email Kerja', 'nama@organisasi.co.id'],
        ['Cakupan Layanan', 'Web Development / Network / Mobile / IoT / Kustom']
      ],
      summaryLabel: 'Ringkasan Kebutuhan',
      summaryPlaceholder: 'Jelaskan sistem yang ingin dibangun, target kapasitas, atau perangkat yang akan diintegrasikan...',
      submitLabel: 'Kirim permintaan diskusi'
    },
    footer: {
      sectionName: 'Flowbite Footer with Logo (ID)',
      links: [
        ['Tentang Kami', 'secAbout'],
        ['Layanan Kami', 'secServ'],
        ['Portofolio', 'secPort'],
        ['Cara Kerja', 'secWork'],
        ['GitHub', null],
        ['Kontak', 'secContact']
      ],
      copyright: '© 2026 PT PHI Integrasi Teknologi™. Seluruh hak cipta dilindungi  •  HAKI Terdaftar Kemenkumham RI',
      copyrightMobile: '© 2026 PT PHI Integrasi Teknologi™. Seluruh hak cipta dilindungi.'
    },
    modal: {
      eyebrow: 'SPESIFIKASI IMPLEMENTASI  •  FAKULTAS ILMU TERAPAN, TELKOM UNIVERSITY',
      closeLabel: 'Tutup',
      title: 'FIT E-Office: Sistem Layanan Sekretariat (Svelte 5 + Rust Axum)',
      challengeHeading: 'Tantangan Operasional',
      challengeBody:
        'Proses penomoran surat keluar lintas unit kerja dan persetujuan peminjaman ruangan membutuhkan sistem terpusat yang cepat, hemat sumber daya VPS, dan terhubung dengan notifikasi email otomatis.',
      solutionHeading: 'Arsitektur Solusi & Capaian Terukur',
      solutionBody:
        'Backend tunggal berbasis Rust (Axum + SQLx async SQLite pool) yang menyajikan REST API sekaligus aset statis Svelte 5 dalam satu proses (~12-18 MB RAM), dilengkapi pengiriman email SMTP TLS otomatis.',
      stack: 'Stack: Rust (Axum)  •  Svelte 5  •  SQLx SQLite  •  Tailwind CSS  •  SMTP TLS',
      cta: 'Buka repositori GitHub'
    }
  },

  en: {
    frameDesktop: 'Home Desktop - EN (1440px)',
    frameMobile: 'Home Mobile - EN (390px)',
    frameModal: 'Repository Specification Modal - EN (Overlay)',
    nav: [
      ['About Us', 'navAbout'],
      ['Our Services', 'navServ'],
      ['Portfolio', 'navPort'],
      ['How We Work', 'navWork'],
      ['Contacts', 'navContact']
    ],
    mobileMenuBtn: 'Menu',
    hero: {
      headline: 'Infrastructure &\nApps for Business',
      headlineMobile: 'Infrastructure & Business Apps',
      subtitle:
        'High-availability enterprise networks, modern web & mobile engineering, and turnkey IoT system integration built for your operations.',
      subtitleMobile:
        'High-availability networks, modern web & mobile apps, and turnkey IoT system integration.',
      cta: 'Start cooperation'
    },
    about: {
      sectionName: 'About Us & Ecosystem',
      heading: 'About Us',
      body: 'PT PHI Integrasi Teknologi is an end-to-end systems engineering partner based in Bandung serving universities, public institutions, and growing enterprises. Our engineers bring proven field experience across enterprise networks (Compnet), microservices (PuTI & Telkom University), high-availability server clusters, and registered IP IoT hardware through full handover.',
      bodyMobile:
        'Bandung-based systems engineering partner delivering enterprise networks, HA server clusters, web/mobile apps, and registered IP IoT hardware.',
      metrics: [
        ['8+', 'years of engineering collaboration'],
        ['12+', 'active systems & repositories'],
        ['3+', 'registered IP rights (HAKI RI)'],
        ['99.9%', 'HA cluster reliability target']
      ],
      partners: [
        ['design/icons/eco-telu.svg', 'Telkom University'],
        ['design/icons/eco-kedaicas.svg', 'KedaiCas IP'],
        ['design/icons/eco-network.svg', 'Cisco & Fortinet'],
        ['design/icons/eco-cluster.svg', 'Proxmox & Patroni'],
        ['design/icons/eco-code.svg', 'Rust & Svelte 5'],
        ['design/icons/eco-edge.svg', 'ESP32 & Edge AI']
      ]
    },
    services: {
      sectionName: 'Our Services (5 Centered Flowbite Cards)',
      eyebrow: 'Our Services',
      title: 'Modular engineering from physical layers to production apps',
      titleMobile: 'Our Services',
      subtitle:
        'Select a dedicated engineering pillar for your stack or shape a custom cross-system solution with our team.',
      cardCta: 'Learn more',
      modalClose: 'Close',
      modalConsultCta: 'Consult this service',
      modalStackHeading: 'Core Technologies & Standards',
      cards: [
        {
          code: 'WEB',
          icon: 'design/icons/service-web.svg',
          iconName: 'Web Development Icon',
          title: 'Web Development',
          shortDesc: 'Enterprise portals, operational dashboards, fast backend APIs, and centralized SSO.',
          detailTitle: 'Web Development: Enterprise Portals, Backend APIs & Centralized SSO',
          desc: 'Modern web platforms (Svelte 5, Next.js), memory-efficient backend APIs built with Rust Axum (~12-18 MB RAM) and NestJS + Prisma ORM, and OAuth 2.1 + PKCE SSO authentication.',
          chips: ['Svelte 5 & Next.js', 'Rust Axum & NestJS', 'OAuth 2.1 SSO + RBAC', 'Tailwind CSS & Flowbite']
        },
        {
          code: 'NET',
          icon: 'design/icons/service-network.svg',
          iconName: 'Network Infrastructure Icon',
          title: 'Network Infrastructure',
          shortDesc: 'Cisco/Fortinet topologies, server virtualization, HA database clusters, and 24/7 monitoring.',
          detailTitle: 'Network Infrastructure: Enterprise Topologies, HA Clusters & DevSecOps',
          desc: 'Enterprise topology design (Cisco OSPF/BGP/VLAN, Fortinet Firewall), Proxmox/VMware virtualization, Patroni PostgreSQL/MongoDB/Oracle DB failover clusters, and 24/7 Zabbix observability.',
          chips: ['Cisco OSPF/BGP/VLAN', 'Fortinet Firewall', 'Proxmox & Patroni HA', 'GitLab CI/CD & Zabbix 24/7']
        },
        {
          code: 'MOB',
          icon: 'design/icons/service-mobile.svg',
          iconName: 'Mobile Application Icon',
          title: 'Mobile Application',
          shortDesc: 'Cross-platform Android & iOS applications connected in real time to your core systems.',
          detailTitle: 'Mobile Application: Real-Time Connected Android & iOS Apps',
          desc: 'Cross-platform Flutter mobile applications connected to REST APIs, real-time WebSockets, centralized identity providers, and live field hardware telemetry.',
          chips: ['Flutter (Android & iOS)', 'Real-Time WebSockets', 'Push Notifications & JWT', 'Offline-First Sync']
        },
        {
          code: 'IOT',
          icon: 'design/icons/service-iot.svg',
          iconName: 'IoT System Design Icon',
          title: 'IoT System Design',
          shortDesc: 'Custom noise-isolated PCB schematics, ESP32 firmware, industrial sensors, and OCPP.',
          detailTitle: 'IoT System Design: Custom PCB Schematics, ESP32 Firmware & OCPP',
          desc: 'Noise-isolated printed circuit board (PCB) design for industrial sensors (HX711, pH), ESP32 C++ firmware, local computer vision, and field station WebSockets integration (OCPP).',
          chips: ['PCB CAD & ESP32 C++', 'HX711 & pH Sensors', 'OCPP JSON WebSockets', 'On-Premise Edge AI']
        },
        {
          code: 'CUSTOM',
          isCustom: true,
          icon: 'design/icons/service-custom.svg',
          iconName: 'Custom Solution Icon',
          title: 'Want to build something else? You decide.',
          shortDesc: 'Need a bespoke architecture spanning custom hardware and software? We engineer it with you.',
          ctaLabel: 'Discuss your idea'
        }
      ]
    },
    catalog: {
      sectionName: 'Project Catalog (Pinterest Split Layout)',
      heading: 'Project\nCatalog',
      headingMobile: 'Project Catalog',
      subtitle: 'Selected infrastructure clusters, enterprise applications, and field hardware engineered for business.',
      repoLink: 'View repository specs →',
      items: [
        {
          img: 'design/generated/catalog-infra.png',
          title: 'HA Server & Network Clusters',
          meta: 'Patroni PG, Cisco VLAN & Docker -87%'
        },
        {
          img: 'design/generated/catalog-platform.png',
          title: 'Enterprise Web, Mobile & SSO',
          meta: 'FIT E-Office (~12MB RAM) & OAuth 2.1'
        },
        {
          img: 'design/generated/catalog-iot.png',
          title: 'IoT PCB & OCPP Smart Charging',
          meta: 'KedaiCas IP, ESP32 & Local ID OCR'
        }
      ]
    },
    howWeWork: {
      sectionName: 'How We Work',
      heading: 'How we work',
      subtitle: 'We make systems engineering and integration simple, transparent, and measurable at every stage.',
      badgeText: 'Free\nArchitecture\nConsult',
      steps: [
        [
          'design/icons/step-consult.svg',
          'Free consultation & needs analysis',
          'Initial architecture discussion and operational mapping. At this stage we determine the right topology and stack.'
        ],
        [
          'design/icons/step-design.svg',
          'Topology audit & system design',
          'We define verified REST/WebSockets API contracts, HA database schemas, VLAN routing, or custom PCB schematics.'
        ],
        [
          'design/icons/step-build.svg',
          'Modular engineering & CI/CD',
          'Parallel development of backend services, web/mobile interfaces, IoT firmware, and isolated container pipelines.'
        ],
        [
          'design/icons/step-verify.svg',
          'UAT validation & security review',
          'Comprehensive parallel-run testing alongside existing systems to verify load stability, security, and telemetry.'
        ],
        [
          'design/icons/step-launch.svg',
          'Production launch & full handover',
          'We support production rollout, configure 24/7 observability, train your team, and hand over full source code.'
        ]
      ]
    },
    contact: {
      sectionName: 'Architecture Consultation (CTA)',
      eyebrow: 'Architecture Discussion & Project Cooperation',
      title: 'Ready to engineer your next infrastructure or application?',
      desc: 'Share an overview of your existing topology or product idea. Our architects will review your goals and propose measurable system options.',
      details: [
        ['Primary Email', 'harrynurbudyana@gmail.com'],
        ['Customer Desk', 'customer@hardtechsolution.com'],
        ['Phone / WhatsApp', '+62 851-4844-3939'],
        ['Base Location', 'Bandung, West Java (On-Site & Remote)']
      ],
      formFields: [
        ['Name & Organization', 'Alex Pratama (University / Enterprise)'],
        ['Work Email', 'name@organization.com'],
        ['Service Scope', 'Web Development / Network / Mobile / IoT / Custom']
      ],
      summaryLabel: 'Project Requirements Summary',
      summaryPlaceholder: 'Describe the system you want to build, target capacity, or hardware to be integrated...',
      submitLabel: 'Send consultation request'
    },
    footer: {
      sectionName: 'Flowbite Footer with Logo (EN)',
      links: [
        ['About Us', 'secAbout'],
        ['Our Services', 'secServ'],
        ['Portfolio', 'secPort'],
        ['How We Work', 'secWork'],
        ['GitHub', null],
        ['Contacts', 'secContact']
      ],
      copyright: '© 2026 PT PHI Integrasi Teknologi™. All Rights Reserved  •  Registered IP - Ministry of Law RI',
      copyrightMobile: '© 2026 PT PHI Integrasi Teknologi™. All Rights Reserved.'
    },
    modal: {
      eyebrow: 'IMPLEMENTATION SPECIFICATION  •  SCHOOL OF APPLIED SCIENCE, TELKOM UNIVERSITY',
      closeLabel: 'Close',
      title: 'FIT E-Office: Secretariat Service System (Svelte 5 + Rust Axum)',
      challengeHeading: 'Operational Challenge',
      challengeBody:
        'Cross-department outgoing letter numbering and room booking approvals required a fast centralized platform with minimal VPS memory overhead and automated email notifications.',
      solutionHeading: 'Solution Architecture & Measured Impact',
      solutionBody:
        'A unified Rust backend (Axum + SQLx async SQLite pool) serving both REST APIs and Svelte 5 static assets in a single process (~12-18 MB RAM) with automated SMTP TLS notifications.',
      stack: 'Stack: Rust (Axum)  •  Svelte 5  •  SQLx SQLite  •  Tailwind CSS  •  SMTP TLS',
      cta: 'Open GitHub repository'
    }
  }
};

// ===========================================================================
// CENTERED FLOWBITE SERVICE CARD BUILDER (5-ACROSS HORIZONTAL FLEX)
// ===========================================================================
function buildCenteredServiceCard(card, defaultCtaLabel, ctaRef) {
  const isCustom = !!card.isCustom;
  return frame({
    name: `Flowbite Card (Centered): ${card.title}`,
    layout: 'vertical',
    gap: 20,
    padding: [26, 20, 24, 20],
    fill: isCustom ? C.darkBg : C.white,
    stroke: isCustom ? C.darkLine : C.line,
    cornerRadius: 16,
    sizingH: 'fill',
    sizingV: 'hug',
    mainAlign: 'spaceBetween',
    crossAlign: 'center',
    clip: true,
    children: [
      frame({
        name: 'Centered Card Body (Icon + Title + Short Desc)',
        layout: 'vertical',
        gap: 12,
        sizingH: 'fill',
        sizingV: 'hug',
        crossAlign: 'center',
        children: [
          frame({
            name: `Centered Icon Badge: ${card.code}`,
            width: 52,
            height: 52,
            layout: 'horizontal',
            fill: isCustom ? C.darkCard : C.iconBg,
            stroke: isCustom ? C.darkLine : C.lineSoft,
            cornerRadius: 14,
            sizingH: 'fixed',
            sizingV: 'fixed',
            mainAlign: 'center',
            crossAlign: 'center',
            children: [
              svgIcon({
                file: card.icon,
                size: 25,
                name: card.iconName
              })
            ]
          }),
          txt({
            name: 'Judul Layanan (Center)',
            text: card.title,
            size: isCustom ? 17 : 18,
            style: 'Bold',
            color: isCustom ? C.white : C.ink,
            lineHeight: '126%',
            letterSpacing: '-0.6%',
            align: 'center'
          }),
          txt({
            name: 'Deskripsi Singkat (Center)',
            text: card.shortDesc,
            size: 13,
            color: isCustom ? C.iceLight : C.muted,
            lineHeight: '152%',
            align: 'center'
          })
        ]
      }),
      flowbiteCardBtn({
        ref: ctaRef,
        label: card.ctaLabel || defaultCtaLabel,
        bg: isCustom ? C.cyan : C.primary,
        fg: isCustom ? C.ink : C.white,
        arrowFile: isCustom ? 'design/icons/arrow-right-navy.svg' : 'design/icons/arrow-right-white.svg',
        height: 38,
        padX: 16,
        fontSize: 12.5,
        iconSize: 14,
        radius: 999,
        name: `CTA Card: ${card.code}`
      })
    ]
  });
}

// ===========================================================================
// DESKTOP FRAME BUILDER (1440px) — PINTEREST SECTION STRUCTURE + LOGO PALETTE
// ===========================================================================
function buildDesktopFrame(lang, xPos) {
  const t = COPY[lang];
  const p = `${lang}_`;

  // 0. Minimalist Top Navigation Bar (matching Pinterest top bar)
  const headerBar = frame({
    ref: `${p}secHeader`,
    name: `Header Navigasi (${lang.toUpperCase()})`,
    height: 84,
    layout: 'horizontal',
    padding: [0, 56, 0, 56],
    fill: C.canvas,
    sizingV: 'fixed',
    mainAlign: 'spaceBetween',
    crossAlign: 'center',
    children: [
      logo({ variant: 'lockupLight', height: 48, name: `Logo Header PHI (${lang.toUpperCase()})` }),
      frame({
        name: 'Navigasi & Pemilih Bahasa',
        layout: 'horizontal',
        gap: 32,
        sizingH: 'hug',
        crossAlign: 'center',
        children: [
          ...t.nav.map(([label, navKey]) =>
            frame({
              ref: `${p}${navKey}`,
              name: `Nav: ${label}`,
              layout: 'horizontal',
              padding: [6, 2, 6, 2],
              sizingH: 'hug',
              crossAlign: 'center',
              children: [
                txt({
                  text: label,
                  size: 14.5,
                  style: 'Regular',
                  color: C.ink,
                  sizingH: 'hug'
                })
              ]
            })
          ),
          langSwitcher({ activeLang: lang, ref: `${p}langSwitchDesktop` })
        ]
      })
    ]
  });

  // 1. Inset Rounded Hero Banner (1328 x 510, cornerRadius: 24 — exact Pinterest Hero structure)
  const heroSection = frame({
    ref: `${p}secHero`,
    name: `Hero Banner Rounded (${lang.toUpperCase()})`,
    layout: 'vertical',
    padding: [4, 56, 28, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'Hero Rounded Card Container',
        width: 1328,
        height: 510,
        layout: 'none',
        cornerRadius: 24,
        clip: true,
        children: [
          imgCard({
            relPath: 'design/generated/hero-architecture.png',
            x: 0,
            y: 0,
            width: 1328,
            height: 510,
            radius: 24,
            name: `Hero Architecture Visual (${lang.toUpperCase()})`
          }),
          frame({
            name: 'Hero Text & Pill CTA Overlay',
            x: 72,
            y: 96,
            width: 610,
            layout: 'vertical',
            gap: 24,
            sizingH: 'fixed',
            sizingV: 'hug',
            children: [
              txt({
                text: t.hero.headline,
                size: 56,
                style: 'Bold',
                color: C.white,
                lineHeight: '108%',
                letterSpacing: '-2%'
              }),
              txt({
                text: t.hero.subtitle,
                size: 17,
                color: C.iceLight,
                lineHeight: '155%'
              }),
              pillBtn({
                ref: `${p}heroCta`,
                name: 'CTA Utama Hero (Pill)',
                label: t.hero.cta,
                bg: C.white,
                fg: C.ink,
                height: 48,
                padX: 34,
                fontSize: 14.5,
                radius: 999
              })
            ]
          })
        ]
      })
    ]
  });

  // 2. About Us + 2x2 Big Metrics + 6-Item Ecosystem Logo Strip (exact Pinterest About Us structure)
  const [m1, m2, m3, m4] = t.about.metrics;
  const metricCell = ([num, label]) =>
    frame({
      name: `Metrik ${num}`,
      width: 240,
      layout: 'vertical',
      gap: 6,
      sizingH: 'fixed',
      children: [
        txt({
          text: num,
          size: 46,
          style: 'Bold',
          color: C.ink,
          lineHeight: '105%',
          letterSpacing: '-2%'
        }),
        txt({
          text: label,
          size: 14,
          color: C.muted,
          lineHeight: '140%'
        })
      ]
    });

  const aboutSection = frame({
    ref: `${p}secAbout`,
    name: t.about.sectionName,
    layout: 'vertical',
    gap: 56,
    padding: [48, 56, 56, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'About Us Split Row',
        layout: 'horizontal',
        gap: 80,
        mainAlign: 'spaceBetween',
        crossAlign: 'min',
        children: [
          frame({
            name: 'Narasi Tentang Kami',
            width: 540,
            layout: 'vertical',
            gap: 18,
            sizingH: 'fixed',
            children: [
              txt({
                text: t.about.heading,
                size: 40,
                style: 'Bold',
                color: C.ink,
                lineHeight: '112%',
                letterSpacing: '-1.5%'
              }),
              txt({
                text: t.about.body,
                size: 15,
                color: C.muted,
                lineHeight: '164%'
              })
            ]
          }),
          frame({
            name: 'Grid Metrik 2x2',
            width: 540,
            layout: 'vertical',
            gap: 32,
            padding: [8, 0, 0, 0],
            sizingH: 'fixed',
            children: [
              frame({
                name: 'Baris Metrik 1',
                layout: 'horizontal',
                gap: 48,
                children: [metricCell(m1), metricCell(m2)]
              }),
              frame({
                name: 'Baris Metrik 2',
                layout: 'horizontal',
                gap: 48,
                children: [metricCell(m3), metricCell(m4)]
              })
            ]
          })
        ]
      }),
      frame({
        name: 'Strip Ekosistem & Teknologi (6 Items)',
        layout: 'horizontal',
        padding: [22, 12, 22, 12],
        stroke: C.line,
        strokeSides: [true, false, true, false],
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: t.about.partners.map(([iconPath, label]) =>
          frame({
            name: `Partner: ${label}`,
            layout: 'horizontal',
            gap: 10,
            sizingH: 'hug',
            crossAlign: 'center',
            children: [
              svgIcon({ file: iconPath, size: 24, name: label }),
              txt({
                text: label,
                size: 14.5,
                style: 'Bold',
                color: C.ink,
                sizingH: 'hug'
              })
            ]
          })
        )
      })
    ]
  });

  // 3. Layanan Kami / Our Services (5 Centered Flowbite Cards Horizontal Flex Row)
  const servicesSection = frame({
    ref: `${p}secServ`,
    name: t.services.sectionName,
    layout: 'vertical',
    gap: 36,
    padding: [36, 56, 64, 56],
    fill: C.canvas,
    crossAlign: 'center',
    children: [
      frame({
        name: 'Kepala Seksi Layanan (Centered)',
        width: 780,
        layout: 'vertical',
        gap: 10,
        sizingH: 'fixed',
        crossAlign: 'center',
        children: [
          eyebrow(t.services.eyebrow, C.primary, 'fill', 'center'),
          txt({
            text: t.services.title,
            size: 38,
            style: 'Bold',
            color: C.ink,
            lineHeight: '115%',
            letterSpacing: '-1.5%',
            align: 'center'
          }),
          txt({
            text: t.services.subtitle,
            size: 15.5,
            color: C.muted,
            lineHeight: '155%',
            align: 'center'
          })
        ]
      }),
      frame({
        name: 'Flowbite Horizontal Flex Row (5 Centered Cards)',
        layout: 'horizontal',
        gap: 16,
        sizingH: 'fill',
        equalizeRow: true,
        children: t.services.cards.map((card, idx) =>
          buildCenteredServiceCard(card, t.services.cardCta, `${p}servCta${idx}`)
        )
      })
    ]
  });

  // 4. Katalog Portofolio / Project Catalog (Exact Pinterest "Property Catalog" Split + 3 Tall Visual Cards + < > Nav)
  const catalogSection = frame({
    ref: `${p}secPort`,
    name: t.catalog.sectionName,
    layout: 'vertical',
    gap: 24,
    padding: [32, 56, 64, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'Catalog Asymmetric Split',
        layout: 'horizontal',
        gap: 44,
        crossAlign: 'min',
        children: [
          frame({
            name: 'Kolom Kiri Judul Katalog',
            width: 276,
            layout: 'vertical',
            gap: 18,
            sizingH: 'fixed',
            children: [
              txt({
                text: t.catalog.heading,
                size: 42,
                style: 'Bold',
                color: C.ink,
                lineHeight: '110%',
                letterSpacing: '-1.5%'
              }),
              txt({
                text: t.catalog.subtitle,
                size: 14.5,
                color: C.muted,
                lineHeight: '158%'
              }),
              frame({
                ref: `${p}openRepoModalBtn`,
                name: 'Link Spesifikasi Repositori',
                layout: 'horizontal',
                padding: [6, 0, 6, 0],
                sizingH: 'hug',
                children: [
                  txt({
                    text: t.catalog.repoLink,
                    size: 14,
                    style: 'Bold',
                    color: C.primary,
                    sizingH: 'hug'
                  })
                ]
              })
            ]
          }),
          frame({
            name: 'Deretan 3 Kartu Katalog Vertikal',
            layout: 'horizontal',
            gap: 20,
            sizingH: 'fill',
            children: t.catalog.items.map((item) =>
              frame({
                name: `Catalog Card: ${item.title}`,
                layout: 'vertical',
                gap: 14,
                sizingH: 'fill',
                children: [
                  imgCard({
                    relPath: item.img,
                    height: 390,
                    radius: 22,
                    name: item.title
                  }),
                  frame({
                    name: 'Catalog Caption',
                    layout: 'vertical',
                    gap: 4,
                    children: [
                      txt({
                        text: item.title,
                        size: 19,
                        style: 'Bold',
                        color: C.ink,
                        lineHeight: '125%'
                      }),
                      txt({
                        text: item.meta,
                        size: 13.5,
                        color: C.muted,
                        lineHeight: '140%'
                      })
                    ]
                  })
                ]
              })
            )
          })
        ]
      }),
      frame({
        name: 'Navigasi Carousel Katalog (< >)',
        layout: 'horizontal',
        gap: 12,
        mainAlign: 'max',
        crossAlign: 'center',
        children: [
          frame({
            name: 'Carousel Prev',
            width: 44,
            height: 44,
            layout: 'horizontal',
            fill: C.white,
            stroke: C.line,
            cornerRadius: 999,
            sizingH: 'fixed',
            sizingV: 'fixed',
            mainAlign: 'center',
            crossAlign: 'center',
            children: [svgIcon({ file: 'design/icons/chevron-left-navy.svg', size: 18, name: 'Prev' })]
          }),
          frame({
            name: 'Carousel Next',
            width: 44,
            height: 44,
            layout: 'horizontal',
            fill: C.ink,
            cornerRadius: 999,
            sizingH: 'fixed',
            sizingV: 'fixed',
            mainAlign: 'center',
            crossAlign: 'center',
            children: [svgIcon({ file: 'design/icons/chevron-right-white.svg', size: 18, name: 'Next' })]
          })
        ]
      })
    ]
  });

  // 5. Cara Kami Bekerja / How We Work (Exact Pinterest "How we work" Structure!)
  const howWeWorkSection = frame({
    ref: `${p}secWork`,
    name: t.howWeWork.sectionName,
    layout: 'vertical',
    gap: 28,
    padding: [32, 56, 76, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'Kepala Cara Kerja',
        width: 460,
        layout: 'vertical',
        gap: 12,
        sizingH: 'fixed',
        children: [
          txt({
            text: t.howWeWork.heading,
            size: 42,
            style: 'Bold',
            color: C.ink,
            lineHeight: '112%',
            letterSpacing: '-1.5%'
          }),
          txt({
            text: t.howWeWork.subtitle,
            size: 15,
            color: C.muted,
            lineHeight: '158%'
          })
        ]
      }),
      frame({
        name: 'How We Work 2-Column Content',
        layout: 'horizontal',
        gap: 64,
        crossAlign: 'min',
        children: [
          // Left tall rounded skyscraper image + overlapping circular badge on top-right
          frame({
            name: 'Visual Gedung + Badge Lingkaran Konsultasi',
            width: 520,
            height: 604,
            layout: 'none',
            children: [
              imgCard({
                relPath: 'design/generated/how-we-work.png',
                x: 0,
                y: 24,
                width: 448,
                height: 580,
                radius: 24,
                name: `How We Work Architecture (${lang.toUpperCase()})`
              }),
              frame({
                name: 'Overlapping Circular Badge',
                x: 356,
                y: 0,
                width: 158,
                height: 158,
                layout: 'vertical',
                fill: C.primary,
                cornerRadius: 999,
                sizingH: 'fixed',
                sizingV: 'fixed',
                mainAlign: 'center',
                crossAlign: 'center',
                children: [
                  txt({
                    text: t.howWeWork.badgeText,
                    size: 14,
                    style: 'Bold',
                    color: C.white,
                    lineHeight: '132%',
                    align: 'center',
                    sizingH: 'hug'
                  })
                ]
              })
            ]
          }),
          // Right 5 vertical steps with #03045E circular icons & bottom dividers
          frame({
            name: 'Daftar 5 Tahapan Kerja',
            layout: 'vertical',
            gap: 0,
            padding: [12, 0, 0, 0],
            sizingH: 'fill',
            children: t.howWeWork.steps.map(([iconPath, stepTitle, stepDesc]) =>
              frame({
                name: `Step: ${stepTitle}`,
                layout: 'horizontal',
                gap: 22,
                padding: [22, 0, 22, 0],
                stroke: C.line,
                strokeSides: [false, false, true, false],
                crossAlign: 'min',
                children: [
                  frame({
                    name: 'Circle Step Icon',
                    width: 52,
                    height: 52,
                    layout: 'horizontal',
                    fill: C.ink,
                    cornerRadius: 999,
                    sizingH: 'fixed',
                    sizingV: 'fixed',
                    mainAlign: 'center',
                    crossAlign: 'center',
                    children: [svgIcon({ file: iconPath, size: 22, name: stepTitle })]
                  }),
                  frame({
                    name: 'Step Copy',
                    layout: 'vertical',
                    gap: 6,
                    sizingH: 'fill',
                    children: [
                      txt({
                        text: stepTitle,
                        size: 19,
                        style: 'Bold',
                        color: C.ink,
                        lineHeight: '125%'
                      }),
                      txt({
                        text: stepDesc,
                        size: 14.5,
                        color: C.muted,
                        lineHeight: '155%'
                      })
                    ]
                  })
                ]
              })
            )
          })
        ]
      })
    ]
  });

  // 6. Inset Rounded Deep Navy Consultation Card (#03045E)
  const contactSection = frame({
    ref: `${p}secContact`,
    name: t.contact.sectionName,
    layout: 'vertical',
    gap: 0,
    padding: [8, 56, 28, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'Kartu Konsultasi Rounded (#03045E)',
        layout: 'horizontal',
        gap: 64,
        padding: [56, 60, 56, 60],
        fill: C.darkBg,
        cornerRadius: 24,
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          frame({
            name: 'Info Kontak & Alamat',
            width: 520,
            layout: 'vertical',
            gap: 20,
            sizingH: 'fixed',
            children: [
              eyebrow(t.contact.eyebrow, C.cyan),
              txt({
                text: t.contact.title,
                size: 36,
                style: 'Bold',
                color: C.white,
                lineHeight: '116%',
                letterSpacing: '-1.5%'
              }),
              txt({
                text: t.contact.desc,
                size: 15,
                color: C.iceLight,
                lineHeight: '160%'
              }),
              frame({
                name: 'Daftar Kontak',
                layout: 'vertical',
                gap: 10,
                padding: [8, 0, 0, 0],
                children: t.contact.details.map(([label, val]) =>
                  frame({
                    name: label,
                    layout: 'horizontal',
                    gap: 14,
                    children: [
                      txt({ text: label, size: 13.5, style: 'Bold', color: C.ice, width: 155, sizingH: 'fixed' }),
                      txt({ text: val, size: 14, color: C.white })
                    ]
                  })
                )
              })
            ]
          }),
          frame({
            name: 'Formulir Permintaan Diskusi',
            width: 560,
            layout: 'vertical',
            gap: 14,
            padding: [28, 30, 28, 30],
            fill: C.darkCard,
            stroke: C.darkLine,
            cornerRadius: 18,
            sizingH: 'fixed',
            children: [
              ...t.contact.formFields.map(([lbl, ph]) =>
                frame({
                  name: `Field ${lbl}`,
                  layout: 'vertical',
                  gap: 6,
                  children: [
                    txt({ text: lbl, size: 12.5, style: 'Bold', color: C.iceLight }),
                    frame({
                      name: `Input ${lbl}`,
                      height: 42,
                      layout: 'horizontal',
                      padding: [0, 14, 0, 14],
                      fill: C.darkBg,
                      stroke: C.darkLine,
                      cornerRadius: 10,
                      sizingV: 'fixed',
                      crossAlign: 'center',
                      children: [txt({ text: ph, size: 13.5, color: C.ice })]
                    })
                  ]
                })
              ),
              frame({
                name: `Field ${t.contact.summaryLabel}`,
                layout: 'vertical',
                gap: 6,
                children: [
                  txt({ text: t.contact.summaryLabel, size: 12.5, style: 'Bold', color: C.iceLight }),
                  frame({
                    name: 'Textarea Kebutuhan',
                    height: 78,
                    layout: 'vertical',
                    padding: [10, 14, 10, 14],
                    fill: C.darkBg,
                    stroke: C.darkLine,
                    cornerRadius: 10,
                    sizingV: 'fixed',
                    children: [txt({ text: t.contact.summaryPlaceholder, size: 13, color: C.ice, lineHeight: '145%' })]
                  })
                ]
              }),
              pillBtn({
                label: t.contact.submitLabel,
                bg: C.cyan,
                fg: C.ink,
                height: 46,
                fontSize: 14.5,
                radius: 999,
                sizingH: 'fill'
              })
            ]
          })
        ]
      })
    ]
  });

  // 7. Flowbite "Footer with logo" (<Footer footerType="logo"> — Standard White Card)
  const flowbiteFooterSection = frame({
    ref: `${p}secFooter`,
    name: t.footer.sectionName,
    layout: 'vertical',
    padding: [0, 56, 44, 56],
    fill: C.canvas,
    children: [
      frame({
        name: 'Flowbite Footer (footerType="logo")',
        layout: 'vertical',
        gap: 28,
        padding: [34, 44, 30, 44],
        fill: C.white,
        stroke: C.line,
        cornerRadius: 20,
        children: [
          // Top row: FooterBrand (left) + FooterLinkGroup (right)
          frame({
            name: 'FooterBrand + FooterLinkGroup',
            layout: 'horizontal',
            mainAlign: 'spaceBetween',
            crossAlign: 'center',
            children: [
              frame({
                ref: `${p}footerBrand`,
                name: 'FooterBrand (PHI Lockup Light)',
                layout: 'horizontal',
                sizingH: 'hug',
                crossAlign: 'center',
                children: [
                  logo({ variant: 'lockupLight', height: 48, name: `FooterBrand PHI (${lang.toUpperCase()})` })
                ]
              }),
              frame({
                name: 'FooterLinkGroup',
                layout: 'horizontal',
                gap: 28,
                sizingH: 'hug',
                crossAlign: 'center',
                children: t.footer.links.map(([label, targetKey], idx) =>
                  frame({
                    ref: targetKey ? `${p}footerLink${idx}` : null,
                    name: `FooterLink: ${label}`,
                    layout: 'horizontal',
                    padding: [4, 2, 4, 2],
                    sizingH: 'hug',
                    crossAlign: 'center',
                    children: [
                      txt({
                        text: label,
                        size: 14,
                        style: 'Bold',
                        color: C.muted,
                        sizingH: 'hug'
                      })
                    ]
                  })
                )
              })
            ]
          }),
          // Middle: <hr class="my-6 border-gray-200 sm:mx-auto lg:my-8" />
          frame({
            name: 'Footer Divider (<hr>)',
            height: 1,
            fill: C.line,
            sizingH: 'fill',
            sizingV: 'fixed'
          }),
          // Bottom: <FooterCopyright /> centered
          frame({
            name: 'FooterCopyright',
            layout: 'horizontal',
            mainAlign: 'center',
            crossAlign: 'center',
            children: [
              txt({
                text: t.footer.copyright,
                size: 13.5,
                color: C.muted,
                align: 'center',
                sizingH: 'hug'
              })
            ]
          })
        ]
      })
    ]
  });

  return frame({
    ref: `${p}desktop`,
    name: t.frameDesktop,
    x: xPos,
    y: 0,
    width: 1440,
    height: 100,
    layout: 'vertical',
    gap: 0,
    fill: C.canvas,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      headerBar,
      heroSection,
      aboutSection,
      servicesSection,
      catalogSection,
      howWeWorkSection,
      contactSection,
      flowbiteFooterSection
    ]
  });
}

// ===========================================================================
// MOBILE FRAME BUILDER (390px) — PINTEREST STRUCTURE + CENTERED CARDS (ID & EN)
// ===========================================================================
function buildMobileFrame(lang, xPos) {
  const t = COPY[lang];
  const p = `${lang}_`;

  return frame({
    ref: `${p}mobile`,
    name: t.frameMobile,
    x: xPos,
    y: 0,
    width: 390,
    height: 100,
    layout: 'vertical',
    gap: 0,
    fill: C.canvas,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      // Mobile Top Bar
      frame({
        name: `Header Mobile (${lang.toUpperCase()})`,
        height: 68,
        layout: 'horizontal',
        padding: [0, 18, 0, 18],
        fill: C.canvas,
        sizingV: 'fixed',
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          logo({ variant: 'lockupLight', height: 34, name: `Logo Mobile PHI (${lang.toUpperCase()})` }),
          frame({
            name: 'Kontrol Kanan Mobile',
            layout: 'horizontal',
            gap: 8,
            sizingH: 'hug',
            crossAlign: 'center',
            children: [
              langSwitcher({ activeLang: lang, ref: `${p}langSwitchMobile`, compact: true }),
              pillBtn({
                name: 'Tombol Menu Mobile',
                label: t.mobileMenuBtn,
                bg: C.white,
                fg: C.ink,
                border: C.line,
                height: 36,
                padX: 14,
                fontSize: 12.5,
                radius: 999
              })
            ]
          })
        ]
      }),
      // Mobile Rounded Hero Banner
      frame({
        name: 'Hero Mobile Rounded',
        layout: 'vertical',
        padding: [4, 18, 24, 18],
        children: [
          frame({
            name: 'Mobile Hero Card',
            width: 354,
            height: 410,
            layout: 'none',
            cornerRadius: 20,
            clip: true,
            children: [
              imgCard({
                relPath: 'design/generated/hero-mobile.png',
                x: 0,
                y: 0,
                width: 354,
                height: 410,
                radius: 20,
                name: `Mobile Hero Visual (${lang.toUpperCase()})`
              }),
              frame({
                name: 'Mobile Hero Copy',
                x: 24,
                y: 34,
                width: 306,
                layout: 'vertical',
                gap: 16,
                sizingH: 'fixed',
                sizingV: 'hug',
                children: [
                  txt({
                    text: t.hero.headlineMobile,
                    size: 32,
                    style: 'Bold',
                    color: C.white,
                    lineHeight: '112%',
                    letterSpacing: '-1.5%'
                  }),
                  txt({
                    text: t.hero.subtitleMobile,
                    size: 14,
                    color: C.iceLight,
                    lineHeight: '150%'
                  }),
                  pillBtn({
                    label: t.hero.cta,
                    bg: C.white,
                    fg: C.ink,
                    height: 42,
                    padX: 22,
                    fontSize: 13.5,
                    radius: 999
                  })
                ]
              })
            ]
          })
        ]
      }),
      // Mobile About + 2x2 Metrics
      frame({
        name: 'About Mobile + 2x2 Metrics',
        layout: 'vertical',
        gap: 18,
        padding: [12, 18, 28, 18],
        children: [
          txt({ text: t.about.heading, size: 26, style: 'Bold', color: C.ink }),
          txt({ text: t.about.bodyMobile, size: 13.5, color: C.muted, lineHeight: '155%' }),
          frame({
            name: 'Mobile Metrics Row 1',
            layout: 'horizontal',
            gap: 16,
            children: t.about.metrics.slice(0, 2).map(([num, lbl]) =>
              frame({
                name: `M ${num}`,
                layout: 'vertical',
                gap: 4,
                padding: [14, 14, 14, 14],
                fill: C.white,
                stroke: C.line,
                cornerRadius: 12,
                sizingH: 'fill',
                children: [
                  txt({ text: num, size: 26, style: 'Bold', color: C.ink }),
                  txt({ text: lbl, size: 11.5, color: C.muted, lineHeight: '135%' })
                ]
              })
            )
          }),
          frame({
            name: 'Mobile Metrics Row 2',
            layout: 'horizontal',
            gap: 16,
            children: t.about.metrics.slice(2, 4).map(([num, lbl]) =>
              frame({
                name: `M ${num}`,
                layout: 'vertical',
                gap: 4,
                padding: [14, 14, 14, 14],
                fill: C.white,
                stroke: C.line,
                cornerRadius: 12,
                sizingH: 'fill',
                children: [
                  txt({ text: num, size: 26, style: 'Bold', color: C.ink }),
                  txt({ text: lbl, size: 11.5, color: C.muted, lineHeight: '135%' })
                ]
              })
            )
          })
        ]
      }),
      // Mobile 5 Centered Flowbite Service Cards
      frame({
        name: `${t.services.eyebrow} Mobile (Centered Cards)`,
        layout: 'vertical',
        gap: 12,
        padding: [12, 18, 28, 18],
        crossAlign: 'center',
        children: [
          eyebrow(t.services.eyebrow, C.primary, 'fill', 'center'),
          txt({ text: t.services.titleMobile, size: 26, style: 'Bold', color: C.ink, align: 'center' }),
          ...t.services.cards.map((card) => {
            const isCustom = !!card.isCustom;
            return frame({
              name: `Mobile Centered Card: ${card.code}`,
              layout: 'vertical',
              gap: 12,
              padding: [20, 18, 20, 18],
              fill: isCustom ? C.darkBg : C.white,
              stroke: isCustom ? C.darkLine : C.line,
              cornerRadius: 14,
              crossAlign: 'center',
              clip: true,
              children: [
                frame({
                  name: `Mobile Icon Badge: ${card.code}`,
                  width: 46,
                  height: 46,
                  layout: 'horizontal',
                  fill: isCustom ? C.darkCard : C.iconBg,
                  stroke: isCustom ? C.darkLine : C.lineSoft,
                  cornerRadius: 12,
                  sizingH: 'fixed',
                  sizingV: 'fixed',
                  mainAlign: 'center',
                  crossAlign: 'center',
                  children: [svgIcon({ file: card.icon, size: 22, name: card.iconName })]
                }),
                txt({
                  text: card.title,
                  size: 17,
                  style: 'Bold',
                  color: isCustom ? C.white : C.ink,
                  lineHeight: '126%',
                  align: 'center'
                }),
                txt({
                  text: card.shortDesc,
                  size: 13,
                  color: isCustom ? C.iceLight : C.muted,
                  lineHeight: '150%',
                  align: 'center'
                }),
                flowbiteCardBtn({
                  label: card.ctaLabel || t.services.cardCta,
                  bg: isCustom ? C.cyan : C.primary,
                  fg: isCustom ? C.ink : C.white,
                  arrowFile: isCustom ? 'design/icons/arrow-right-navy.svg' : 'design/icons/arrow-right-white.svg',
                  height: 36,
                  padX: 16,
                  fontSize: 12.5,
                  iconSize: 13,
                  radius: 999
                })
              ]
            });
          })
        ]
      }),
      // Mobile Catalog Preview
      frame({
        name: 'Catalog Mobile',
        layout: 'vertical',
        gap: 14,
        padding: [12, 18, 28, 18],
        children: [
          txt({ text: t.catalog.headingMobile, size: 26, style: 'Bold', color: C.ink }),
          ...t.catalog.items.slice(0, 2).map((item) =>
            frame({
              name: `Mobile Catalog: ${item.title}`,
              layout: 'vertical',
              gap: 8,
              children: [
                imgCard({ relPath: item.img, height: 220, radius: 18, name: item.title }),
                txt({ text: item.title, size: 16.5, style: 'Bold', color: C.ink }),
                txt({ text: item.meta, size: 12.5, color: C.muted })
              ]
            })
          )
        ]
      }),
      // Mobile How We Work Compact List
      frame({
        name: 'How We Work Mobile',
        layout: 'vertical',
        gap: 10,
        padding: [12, 18, 28, 18],
        children: [
          txt({ text: t.howWeWork.heading, size: 26, style: 'Bold', color: C.ink }),
          ...t.howWeWork.steps.slice(0, 4).map(([iconPath, stTitle, stDesc]) =>
            frame({
              name: `Mobile Step: ${stTitle}`,
              layout: 'horizontal',
              gap: 14,
              padding: [12, 0, 12, 0],
              stroke: C.line,
              strokeSides: [false, false, true, false],
              crossAlign: 'min',
              children: [
                frame({
                  name: 'Icon',
                  width: 40,
                  height: 40,
                  layout: 'horizontal',
                  fill: C.ink,
                  cornerRadius: 999,
                  sizingH: 'fixed',
                  sizingV: 'fixed',
                  mainAlign: 'center',
                  crossAlign: 'center',
                  children: [svgIcon({ file: iconPath, size: 18, name: stTitle })]
                }),
                frame({
                  name: 'Text',
                  layout: 'vertical',
                  gap: 4,
                  sizingH: 'fill',
                  children: [
                    txt({ text: stTitle, size: 15, style: 'Bold', color: C.ink }),
                    txt({ text: stDesc, size: 12.5, color: C.muted, lineHeight: '145%' })
                  ]
                })
              ]
            })
          )
        ]
      }),
      // Mobile Rounded Navy Consultation CTA + Flowbite Footer with Logo
      frame({
        name: 'CTA & Flowbite Footer Mobile',
        layout: 'vertical',
        gap: 16,
        padding: [4, 18, 28, 18],
        children: [
          frame({
            name: 'Mobile Navy CTA Card',
            layout: 'vertical',
            gap: 12,
            padding: [24, 20, 24, 20],
            fill: C.darkBg,
            cornerRadius: 18,
            children: [
              eyebrow(t.contact.eyebrow, C.cyan),
              txt({ text: t.contact.title, size: 21, style: 'Bold', color: C.white, lineHeight: '122%' }),
              txt({ text: 'harrynurbudyana@gmail.com  •  +62 851-4844-3939', size: 12, color: C.iceLight }),
              pillBtn({
                label: t.contact.submitLabel,
                bg: C.cyan,
                fg: C.ink,
                height: 42,
                fontSize: 13.5,
                radius: 999,
                sizingH: 'fill'
              })
            ]
          }),
          frame({
            name: 'Flowbite Footer with Logo (Mobile)',
            layout: 'vertical',
            gap: 16,
            padding: [22, 20, 20, 20],
            fill: C.white,
            stroke: C.line,
            cornerRadius: 16,
            children: [
              logo({ variant: 'lockupLight', height: 36, name: `Mobile FooterBrand (${lang.toUpperCase()})` }),
              frame({
                name: 'Mobile FooterLinkGroup',
                layout: 'horizontal',
                wrap: true,
                gap: 14,
                crossGap: 8,
                children: t.footer.links.map(([label]) =>
                  txt({ text: label, size: 12.5, style: 'Bold', color: C.muted, sizingH: 'hug' })
                )
              }),
              frame({
                name: 'Mobile Footer Divider (<hr>)',
                height: 1,
                fill: C.line,
                sizingH: 'fill',
                sizingV: 'fixed'
              }),
              txt({
                text: t.footer.copyrightMobile,
                size: 11.5,
                color: C.muted,
                lineHeight: '145%',
                align: 'center'
              })
            ]
          })
        ]
      })
    ]
  });
}

// ===========================================================================
// MODAL OVERLAYS & DESIGN SYSTEM DOCUMENTATION
// ===========================================================================
function buildModalFrame(lang, xPos, yPos) {
  const m = COPY[lang].modal;
  const p = `${lang}_`;

  return frame({
    ref: `${p}modalSpec`,
    name: COPY[lang].frameModal,
    x: xPos,
    y: yPos,
    width: 780,
    height: 100,
    layout: 'vertical',
    gap: 20,
    padding: [32, 36, 32, 36],
    fill: C.white,
    stroke: C.line,
    strokeWeight: 1.5,
    cornerRadius: 20,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      frame({
        name: 'Kepala Modal',
        layout: 'horizontal',
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          txt({
            text: m.eyebrow,
            size: 11.5,
            style: 'Bold',
            color: C.primary,
            letterSpacing: '3%',
            sizingH: 'hug'
          }),
          pillBtn({
            ref: `${p}modalCloseBtn`,
            name: 'Tombol Tutup Modal',
            label: m.closeLabel,
            bg: C.surface,
            fg: C.ink,
            border: C.line,
            height: 38,
            padX: 18,
            fontSize: 13,
            radius: 999
          })
        ]
      }),
      txt({ text: m.title, size: 24, style: 'Bold', color: C.ink, lineHeight: '122%' }),
      frame({
        name: 'Rincian Tantangan & Solusi',
        layout: 'vertical',
        gap: 12,
        padding: [20, 22, 20, 22],
        fill: C.canvas,
        stroke: C.line,
        cornerRadius: 14,
        children: [
          txt({ text: m.challengeHeading, size: 13.5, style: 'Bold', color: C.ink }),
          txt({ text: m.challengeBody, size: 14, color: C.muted, lineHeight: '155%' }),
          txt({ text: m.solutionHeading, size: 13.5, style: 'Bold', color: C.primary }),
          txt({ text: m.solutionBody, size: 14, color: C.ink, lineHeight: '155%' })
        ]
      }),
      frame({
        name: 'Kaki Modal',
        layout: 'horizontal',
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          txt({ text: m.stack, size: 13, style: 'Bold', color: C.muted, sizingH: 'hug' }),
          pillBtn({ label: m.cta, bg: C.primary, fg: C.white, height: 42, padX: 22, fontSize: 13.5, radius: 999 })
        ]
      })
    ]
  });
}

function buildServiceModalFrame(lang, xPos, yPos) {
  const s = COPY[lang].services;
  const netCard = s.cards[1];
  const p = `${lang}_`;

  return frame({
    ref: `${p}modalServ`,
    name: lang === 'id' ? 'Modal Detail Layanan - ID (Flowbite Modal)' : 'Service Detail Modal - EN (Flowbite Modal)',
    x: xPos,
    y: yPos,
    width: 780,
    height: 100,
    layout: 'vertical',
    gap: 0,
    fill: C.white,
    stroke: C.line,
    strokeWeight: 1.5,
    cornerRadius: 20,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      frame({
        name: 'Flowbite Modal Header',
        layout: 'horizontal',
        gap: 16,
        padding: [22, 28, 20, 28],
        fill: C.canvas,
        stroke: C.line,
        strokeSides: [false, false, true, false],
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          frame({
            name: 'Modal Icon + Title',
            layout: 'horizontal',
            gap: 14,
            sizingH: 'hug',
            crossAlign: 'center',
            children: [
              frame({
                name: 'Modal Service Icon',
                width: 46,
                height: 46,
                layout: 'horizontal',
                fill: C.iconBg,
                stroke: C.lineSoft,
                cornerRadius: 12,
                sizingH: 'fixed',
                sizingV: 'fixed',
                mainAlign: 'center',
                crossAlign: 'center',
                children: [svgIcon({ file: netCard.icon, size: 24, name: netCard.iconName })]
              }),
              frame({
                name: 'Modal Heading Text',
                width: 500,
                layout: 'vertical',
                gap: 3,
                sizingH: 'fixed',
                children: [
                  eyebrow(s.eyebrow),
                  txt({ text: netCard.title, size: 21, style: 'Bold', color: C.ink, lineHeight: '122%' })
                ]
              })
            ]
          }),
          pillBtn({
            ref: `${p}servModalCloseBtn`,
            name: 'Tombol Tutup Modal Layanan',
            label: s.modalClose,
            bg: C.surface,
            fg: C.ink,
            border: C.line,
            height: 38,
            padX: 18,
            fontSize: 13,
            radius: 999
          })
        ]
      }),
      frame({
        name: 'Flowbite Modal Body',
        layout: 'vertical',
        gap: 14,
        padding: [24, 28, 24, 28],
        fill: C.white,
        children: [
          txt({ text: netCard.detailTitle, size: 17, style: 'Bold', color: C.ink, lineHeight: '132%' }),
          txt({ text: netCard.desc, size: 14.5, color: C.muted, lineHeight: '158%' }),
          txt({ text: s.modalStackHeading, size: 12, style: 'Bold', color: C.primary, textCase: 'upper', letterSpacing: '4%' }),
          frame({
            name: 'Flowbite Badges Stack',
            layout: 'horizontal',
            wrap: true,
            gap: 8,
            crossGap: 8,
            children: netCard.chips.map((chip) =>
              frame({
                name: `Badge: ${chip}`,
                layout: 'horizontal',
                padding: [6, 12, 6, 12],
                fill: C.iconBg,
                stroke: C.lineSoft,
                cornerRadius: 999,
                sizingH: 'hug',
                children: [
                  txt({ text: chip, size: 12.5, style: 'Bold', color: C.primary, lineHeight: '120%', sizingH: 'hug' })
                ]
              })
            )
          })
        ]
      }),
      frame({
        name: 'Flowbite Modal Footer',
        layout: 'horizontal',
        padding: [16, 28, 16, 28],
        fill: C.canvas,
        stroke: C.line,
        strokeSides: [true, false, false, false],
        mainAlign: 'max',
        crossAlign: 'center',
        children: [
          flowbiteCardBtn({
            label: s.modalConsultCta,
            height: 40,
            padX: 20,
            fontSize: 13,
            radius: 999
          })
        ]
      })
    ]
  });
}

function buildDesignSystemFrame(xPos, yPos) {
  return frame({
    ref: 'ds',
    name: 'Sistem Desain PHI - Struktur Pinterest & Palet Logo Resmi',
    x: xPos,
    y: yPos,
    width: 780,
    height: 100,
    layout: 'vertical',
    gap: 24,
    padding: [40, 44, 40, 44],
    fill: C.canvas,
    stroke: C.line,
    cornerRadius: 20,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      eyebrow('PHI DESIGN SYSTEM  •  PINTEREST SECTION STRUCTURE + LOGO PALETTE'),
      txt({
        text: 'Palet Warna Resmi Logo PHI, 5 Centered Flowbite Cards & Sistem Multibahasa (ID/EN)',
        size: 26,
        style: 'Bold',
        color: C.ink,
        lineHeight: '120%'
      }),
      frame({
        name: 'Varian Logo Resmi PHI',
        layout: 'horizontal',
        gap: 16,
        children: [
          frame({
            name: 'Logo pada Latar Terang (#FFFFFF)',
            layout: 'vertical',
            gap: 12,
            padding: [20, 22, 18, 22],
            fill: C.white,
            stroke: C.line,
            cornerRadius: 14,
            sizingH: 'fill',
            children: [
              frame({
                name: 'Baris Lockup + Mark Terang',
                layout: 'horizontal',
                mainAlign: 'spaceBetween',
                crossAlign: 'center',
                children: [
                  logo({ variant: 'lockupLight', height: 50, name: 'Lockup Terang' }),
                  logo({ variant: 'markLight', height: 50, name: 'Mark Terang' })
                ]
              }),
              txt({ text: 'phi-lockup-light.svg  •  #03045E / #023E8A / #0077B6 / #00B4D8', size: 11.5, color: C.muted })
            ]
          }),
          frame({
            name: 'Logo pada Latar Navy (#03045E)',
            layout: 'vertical',
            gap: 12,
            padding: [20, 22, 18, 22],
            fill: C.darkBg,
            stroke: C.darkLine,
            cornerRadius: 14,
            sizingH: 'fill',
            children: [
              frame({
                name: 'Baris Lockup + Mark Gelap',
                layout: 'horizontal',
                mainAlign: 'spaceBetween',
                crossAlign: 'center',
                children: [
                  logo({ variant: 'lockupDark', height: 50, name: 'Lockup Gelap' }),
                  logo({ variant: 'markDark', height: 50, name: 'Mark Gelap' })
                ]
              }),
              txt({ text: 'phi-lockup-dark.svg  •  #FFFFFF / #00B4D8 / #48CAE4 / #CAF0F8', size: 11.5, color: C.iceLight })
            ]
          })
        ]
      }),
      frame({
        name: '6 Token Warna Utama Logo PHI',
        layout: 'horizontal',
        gap: 12,
        children: [
          ['Canvas Ice', C.canvas, 'Base'],
          ['Deep Navy', C.ink, 'Logo #1'],
          ['Royal Blue', C.royal, 'Logo #2'],
          ['Brand Blue', C.primary, 'Logo #3'],
          ['Vivid Cyan', C.cyan, 'Logo #4'],
          ['Ice Cyan', C.ice, 'Logo #5']
        ].map(([label, hex, role]) =>
          frame({
            name: `Swatch ${label}`,
            layout: 'vertical',
            gap: 6,
            padding: [10, 10, 10, 10],
            fill: C.white,
            stroke: C.line,
            cornerRadius: 12,
            sizingH: 'fill',
            children: [
              frame({ name: 'Chip', height: 38, fill: hex, stroke: C.line, cornerRadius: 8, sizingV: 'fixed' }),
              txt({ text: label, size: 12, style: 'Bold', color: C.ink }),
              txt({ text: hex, size: 11.5, color: C.muted }),
              txt({ text: role, size: 11.5, style: 'Bold', color: C.primary })
            ]
          })
        )
      }),
      frame({
        name: 'Spesifikasi Struktur Section & 5 Centered Flowbite Cards',
        layout: 'vertical',
        gap: 12,
        padding: [20, 22, 20, 22],
        fill: C.white,
        stroke: C.line,
        cornerRadius: 14,
        children: [
          txt({
            text: 'Urutan Section: Hero Rounded (1328x510) -> About + 2x2 Metrics + Strip -> 5 Centered Service Cards -> Catalog Split -> How We Work -> Navy CTA -> Flowbite Footer with Logo',
            size: 13.5,
            style: 'Bold',
            color: C.ink,
            lineHeight: '145%'
          }),
          txt({
            text: 'Seluruh 5 kartu layanan diorientasikan rata tengah (center icon + center heading + deskripsi singkat + pill button Flowbite) dan disejajarkan tingginya secara otomatis.',
            size: 13,
            color: C.muted,
            lineHeight: '150%'
          }),
          frame({
            name: 'Preview Komponen Bilingual & CTA',
            layout: 'horizontal',
            mainAlign: 'spaceBetween',
            crossAlign: 'center',
            children: [
              frame({
                name: 'Lang Switchers',
                layout: 'horizontal',
                gap: 10,
                sizingH: 'hug',
                children: [langSwitcher({ activeLang: 'id' }), langSwitcher({ activeLang: 'en' })]
              }),
              frame({
                name: 'Flowbite Pill Buttons',
                layout: 'horizontal',
                gap: 10,
                sizingH: 'hug',
                children: [
                  flowbiteCardBtn({ label: 'Pelajari lebih lanjut' }),
                  flowbiteCardBtn({ label: 'Learn more' })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

function buildDocumentTree() {
  return [
    buildDesktopFrame('id', 0),
    buildMobileFrame('id', 1520),
    buildDesktopFrame('en', 2000),
    buildMobileFrame('en', 3520),
    buildDesignSystemFrame(4010, 0),
    buildModalFrame('id', 4010, 820),
    buildModalFrame('en', 4010, 1340),
    buildServiceModalFrame('id', 4010, 1860),
    buildServiceModalFrame('en', 4010, 2340)
  ];
}

// ===========================================================================
// COMPILER TO FIGCRAFT SCENE GRAPH
// ===========================================================================
async function compileToFigCraft(fc, roots, refs) {
  let currentLevel = roots.map((node) => ({ node, parentId: undefined, childIndex: 0 }));
  const deferredSvgs = [];
  const deferredImageFixes = [];
  const equalizeRows = [];
  let depth = 0;

  while (currentLevel.length > 0) {
    const batchCmds = [];
    const batchTargets = [];

    for (const item of currentLevel) {
      const { node, parentId } = item;
      if (node.kind === 'svg') {
        deferredSvgs.push(item);
        continue;
      }
      if (node.kind === 'frame') {
        if (node.equalizeRow) equalizeRows.push(node);
        const params = {
          type: 'frame',
          name: node.name,
          props: node.props,
          select: false
        };
        if (parentId !== undefined) params.parent = parentId;
        if (node.x !== undefined) params.x = node.x;
        if (node.y !== undefined) params.y = node.y;
        if (node.width !== undefined) params.width = node.width;
        if (node.height !== undefined) params.height = node.height;
        batchCmds.push({ command: 'node.create', params });
        batchTargets.push(node);
      } else if (node.kind === 'text') {
        batchCmds.push({
          command: 'node.create',
          params: {
            type: 'text',
            name: node.name,
            parent: parentId,
            text: node.text,
            width: node.width,
            props: node.props,
            select: false
          }
        });
        batchTargets.push(node);
      } else if (node.kind === 'image') {
        batchCmds.push({
          command: 'image.place',
          params: {
            path: path.join(ROOT, node.relPath),
            parent: parentId,
            width: node.width,
            height: node.height,
            mode: 'fill',
            name: node.name
          }
        });
        batchTargets.push(node);
        deferredImageFixes.push(node);
      }
    }

    if (batchCmds.length > 0) {
      const t0 = Date.now();
      const results = await fc.batch(`Build depth ${depth}`, batchCmds);
      for (let i = 0; i < results.length; i++) {
        const id = results[i].id;
        batchTargets[i]._id = id;
        if (batchTargets[i].ref) {
          refs[batchTargets[i].ref] = id;
        }
      }
      console.log(`Depth ${depth}: created ${results.length} layers in ${Date.now() - t0}ms`);
    }

    const nextLevel = [];
    for (const { node } of currentLevel) {
      if (node.children && node._id !== undefined) {
        node.children.forEach((child, idx) => {
          nextLevel.push({ node: child, parentId: node._id, childIndex: idx });
        });
      }
    }
    currentLevel = nextLevel;
    depth++;
  }

  if (deferredImageFixes.length > 0) {
    await fc.batch(
      'Image auto-layout sizing',
      deferredImageFixes.map((img) => ({
        command: 'node.set',
        params: { ids: [img._id], sizingH: 'fill', sizingV: 'fixed', height: img.height }
      }))
    );
  }

  for (const { node, parentId, childIndex } of deferredSvgs) {
    const svgRes = await fc.cmd('file.import', {
      path: path.join(ROOT, node.file),
      x: 0,
      y: 0
    });
    const svgId = svgRes.id;
    const factor = +(node.targetWidth / node.srcWidth).toFixed(5);
    await fc.batch('Scale & slot SVG', [
      { command: 'transform.scale', params: { ids: [svgId], factor } },
      { command: 'node.reparent', params: { ids: [svgId], parent: parentId, index: childIndex } },
      {
        command: 'node.set',
        params: {
          ids: [svgId],
          name: node.name,
          fill: node.bgFill,
          sizingH: 'fixed',
          sizingV: 'fixed'
        }
      }
    ]);
    node._id = svgId;
    if (node.ref) refs[node.ref] = svgId;
  }

  if (equalizeRows.length > 0) {
    const doc = await fc.rpc('document.inspect', {});
    const byId = new Map();
    const walk = (n) => {
      if (!n || typeof n !== 'object') return;
      if (n.id !== undefined) byId.set(n.id, n);
      if (Array.isArray(n.children)) n.children.forEach(walk);
    };
    (doc.pages || []).forEach(walk);

    const eqCmds = [];
    for (const row of equalizeRows) {
      const liveRow = byId.get(row._id);
      if (!liveRow || !Array.isArray(liveRow.children) || liveRow.children.length === 0) continue;
      const maxH = Math.ceil(Math.max(...liveRow.children.map((c) => c.height || 0)));
      if (maxH > 0) {
        eqCmds.push({
          command: 'node.set',
          params: { ids: [row._id], sizingV: 'fixed', height: maxH }
        });
        eqCmds.push({
          command: 'node.set',
          params: { ids: liveRow.children.map((c) => c.id), sizingV: 'fill' }
        });
      }
    }
    if (eqCmds.length > 0) {
      await fc.batch('Equalize flex card row heights', eqCmds);
    }
  }
}

function buildLangInteractions(lang, refs) {
  const p = `${lang}_`;
  const other = lang === 'id' ? 'en_' : 'id_';

  const footerScrollPairs = COPY[lang].footer.links
    .map(([, targetKey], idx) =>
      targetKey ? [refs[`${p}footerLink${idx}`], refs[`${p}${targetKey}`]] : null
    )
    .filter(Boolean);

  const scrollPairs = [
    [refs[`${p}navAbout`], refs[`${p}secAbout`]],
    [refs[`${p}navServ`], refs[`${p}secServ`]],
    [refs[`${p}navPort`], refs[`${p}secPort`]],
    [refs[`${p}navWork`], refs[`${p}secWork`]],
    [refs[`${p}navContact`], refs[`${p}secContact`]],
    [refs[`${p}heroCta`], refs[`${p}secContact`]],
    [refs[`${p}servCta0`], refs[`${p}secContact`]],
    [refs[`${p}servCta2`], refs[`${p}secContact`]],
    [refs[`${p}servCta3`], refs[`${p}secContact`]],
    [refs[`${p}servCta4`], refs[`${p}secContact`]],
    [refs[`${p}footerBrand`], refs[`${p}secHeader`]],
    ...footerScrollPairs
  ];

  return [
    ...scrollPairs.map(([src, dest]) => ({
      command: 'proto.interaction.add',
      params: {
        id: src,
        trigger: { type: 'onClick' },
        action: { type: 'scrollTo', dest },
        transition: { type: 'smartAnimate' },
        durationMs: 350,
        easing: 'easeInOut'
      }
    })),
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}servCta1`],
        trigger: { type: 'onClick' },
        action: {
          type: 'openOverlay',
          dest: refs[`${p}modalServ`],
          close_on_outside: true,
          background: 'rgba(3, 4, 94, 0.55)'
        },
        transition: { type: 'dissolve' },
        durationMs: 200
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}servModalCloseBtn`],
        trigger: { type: 'onClick' },
        action: { type: 'closeOverlay' }
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}langSwitchDesktop`],
        trigger: { type: 'onClick' },
        action: { type: 'navigate', dest: refs[`${other}desktop`], preserveScroll: true },
        transition: { type: 'dissolve' },
        durationMs: 180,
        easing: 'easeOut'
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}langSwitchMobile`],
        trigger: { type: 'onClick' },
        action: { type: 'navigate', dest: refs[`${other}mobile`], preserveScroll: true },
        transition: { type: 'dissolve' },
        durationMs: 180,
        easing: 'easeOut'
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}openRepoModalBtn`],
        trigger: { type: 'onClick' },
        action: {
          type: 'openOverlay',
          dest: refs[`${p}modalSpec`],
          close_on_outside: true,
          background: 'rgba(3, 4, 94, 0.55)'
        },
        transition: { type: 'dissolve' },
        durationMs: 200
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs[`${p}modalCloseBtn`],
        trigger: { type: 'onClick' },
        action: { type: 'closeOverlay' }
      }
    }
  ];
}

async function main() {
  const tStart = Date.now();
  fs.mkdirSync(EXPORT_DIR, { recursive: true });

  const fc = new FigCraftClient(PORT);
  await fc.connect();

  const fontsDir = path.join(__dirname, 'fonts');
  if (fs.existsSync(fontsDir)) {
    for (const file of fs.readdirSync(fontsDir)) {
      if (file.endsWith('.otf') || file.endsWith('.ttf')) {
        await fc.cmd('text.loadFont', { path: path.join(fontsDir, file) });
      }
    }
  }
  await fc.cmd('text.rescanFonts', {});

  await fc.cmd('file.new', { name: 'PT PHI Integrasi - Pinterest Structure + Logo Palette (ID & EN)' });
  for (let k = 0; k < 5; k++) {
    const winList = await fc.rpc('window.list');
    const files = winList?.[0]?.files || [];
    if (files.length > 1) {
      await fc.cmd('file.close', { index: 0, force: true });
    } else {
      break;
    }
  }

  await fc.batch('Setup page & official logo design tokens', [
    { command: 'page.rename', params: { name: 'Beranda ID & EN (Struktur Pinterest + Palet Logo PHI)' } },
    { command: 'page.setBackground', params: { color: C.boardBg } },
    { command: 'variable.createCollection', params: { name: 'PHI Logo Palette Tokens', modes: ['Default'] } },
    ...[
      ['font/sans', 'string', FONT],
      ['bg/canvas', 'color', C.canvas],
      ['bg/surface', 'color', C.surface],
      ['bg/card', 'color', C.white],
      ['logo/deep-navy', 'color', C.ink],
      ['logo/royal-blue', 'color', C.royal],
      ['logo/brand-blue', 'color', C.primary],
      ['logo/vivid-cyan', 'color', C.cyan],
      ['logo/ice-cyan', 'color', C.ice],
      ['logo/pale-cyan', 'color', C.iceLight],
      ['text/muted', 'color', C.muted],
      ['border/hairline', 'color', C.line]
    ].map(([name, type, value]) => ({
      command: 'variable.create',
      params: { collection: 'PHI Logo Palette Tokens', name, type, value }
    })),
    { command: 'variable.createCollection', params: { name: 'PHI i18n Copy', modes: ['ID', 'EN'] } },
    ...[
      ['hero/headline', COPY.id.hero.headline, COPY.en.hero.headline],
      ['hero/cta', COPY.id.hero.cta, COPY.en.hero.cta],
      ['about/heading', COPY.id.about.heading, COPY.en.about.heading],
      ['services/eyebrow', COPY.id.services.eyebrow, COPY.en.services.eyebrow],
      ['services/title', COPY.id.services.title, COPY.en.services.title],
      ['services/cardCta', COPY.id.services.cardCta, COPY.en.services.cardCta],
      ['services/customTitle', COPY.id.services.cards[4].title, COPY.en.services.cards[4].title],
      ['services/customCta', COPY.id.services.cards[4].ctaLabel, COPY.en.services.cards[4].ctaLabel],
      ['catalog/heading', COPY.id.catalog.heading, COPY.en.catalog.heading],
      ['work/heading', COPY.id.howWeWork.heading, COPY.en.howWeWork.heading],
      ['work/badge', COPY.id.howWeWork.badgeText, COPY.en.howWeWork.badgeText]
    ].flatMap(([name, idVal, enVal]) => [
      {
        command: 'variable.create',
        params: { collection: 'PHI i18n Copy', name, type: 'string', value: idVal }
      },
      {
        command: 'variable.set',
        params: { variable: name, mode: 'EN', value: enVal }
      }
    ])
  ]);

  const refs = {};
  const roots = buildDocumentTree();
  await compileToFigCraft(fc, roots, refs);

  await fc.batch('Wire bilingual prototype flows & interactions', [
    { command: 'proto.flow.add', params: { start: refs.id_desktop, name: 'Beranda Interaktif (ID)' } },
    { command: 'proto.flow.add', params: { start: refs.en_desktop, name: 'Interactive Home (EN)' } },
    { command: 'proto.flow.add', params: { start: refs.id_mobile, name: 'Mobile Interaktif (ID / EN)' } },
    ...buildLangInteractions('id', refs),
    ...buildLangInteractions('en', refs),
    { command: 'select.none', params: {} },
    { command: 'view.zoomAt', params: { x: -60, y: -60, width: 4920, height: 3400 } }
  ]);

  await fc.rpc('window.focus', {}).catch(() => {});

  const outFigcraft = path.join(__dirname, 'phiintegrasi-web.figcraft');
  await fc.cmd('file.saveAs', { path: outFigcraft });
  await fc.cmd('file.save', { path: outFigcraft, overwrite: true });

  await fc.cmd('file.export', { ids: [refs.id_desktop], format: 'png', scale: 1, path: path.join(EXPORT_DIR, 'figcraft-desktop-id.png') });
  await fc.cmd('file.export', { ids: [refs.en_desktop], format: 'png', scale: 1, path: path.join(EXPORT_DIR, 'figcraft-desktop-en.png') });
  await fc.cmd('file.export', { ids: [refs.id_secHero], format: 'png', scale: 1.25, path: path.join(EXPORT_DIR, 'figcraft-hero-id.png') });
  await fc.cmd('file.export', { ids: [refs.id_secFooter], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-footer-id.png') });
  await fc.cmd('file.export', { ids: [refs.en_secFooter], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-footer-en.png') });
  await fc.cmd('file.export', { ids: [refs.id_secServ], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-services-id.png') });
  await fc.cmd('file.export', { ids: [refs.en_secServ], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-services-en.png') });
  await fc.cmd('file.export', { ids: [refs.id_secPort], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-catalog-id.png') });
  await fc.cmd('file.export', { ids: [refs.id_secWork], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-work-id.png') });
  await fc.cmd('file.export', { ids: [refs.id_mobile], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-mobile-id.png') });
  await fc.cmd('file.export', { ids: [refs.ds], format: 'png', scale: 1.5, path: path.join(EXPORT_DIR, 'figcraft-ds.png') });

  const missing = await fc.cmd('text.missingFonts', {});
  const fontReport = await fc.cmd('file.fontReport', {});
  const inspect = await fc.rpc('document.inspect', {});
  console.log(
    `Completed in ${Date.now() - tStart}ms | File: ${outFigcraft} (${fs.statSync(outFigcraft).size} bytes) | Fonts: ${fontReport.fonts.map((f) => `${f.family}(avail=${f.available})`).join(', ')} | Missing: ${(missing.families || []).length} | Unsaved dirty: ${inspect.dirty}`
  );

  fc.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
