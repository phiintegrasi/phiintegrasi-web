import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = 47910;

const C = {
  paper: '#F7F5EE',
  surface: '#EFECE2',
  white: '#FFFFFF',
  ink: '#03045E',
  muted: '#46546B',
  primary: '#0077B6',
  mint: '#00B4D8',
  mintSoft: '#D8EEF6',
  line: '#C9D6DF',
  lineSoft: '#DDE8EF',
  inputBorder: '#86A4B8',
  darkBg: '#0A1B52',
  darkCard: '#16337A',
  darkLine: '#2A4A8C',
  darkMuted: '#C7D4E8',
  darkAccent: '#90E0EF',
  errBg: '#FDF2F2',
  errBorder: '#C94A4A',
  errText: '#8A1F1F',
  boardBg: '#E4E2DA'
};

const FONT = 'Helvetica Neue';

class FigCraftClient {
  constructor(port) {
    this.port = port;
    this.seq = 1;
    this.buf = '';
    this.pending = new Map();
  }

  async connect() {
    this.sock = net.connect(this.port, '127.0.0.1');
    this.sock.on('data', (chunk) => {
      this.buf += chunk.toString();
      let nl;
      while ((nl = this.buf.indexOf('\n')) !== -1) {
        const line = this.buf.slice(0, nl).trim();
        this.buf = this.buf.slice(nl + 1);
        if (!line) continue;
        const msg = JSON.parse(line);
        const cb = this.pending.get(msg.id);
        if (cb) {
          this.pending.delete(msg.id);
          cb(msg);
        }
      }
    });
    await new Promise((res, rej) => {
      this.sock.once('connect', res);
      this.sock.once('error', rej);
    });
  }

  rpc(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.seq++;
      this.pending.set(id, (msg) => {
        if (!msg.ok) {
          reject(new Error(`RPC ${method} failed: ${msg.error}`));
        } else {
          resolve(msg.result);
        }
      });
      this.sock.write(JSON.stringify({ id, method, params }) + '\n');
    });
  }

  cmd(command, params = {}) {
    return this.rpc('engine.execute', { command, params });
  }

  batch(label, commands) {
    if (commands.length === 0) return Promise.resolve([]);
    return this.cmd('command.batch', { label, commands });
  }

  close() {
    this.sock.destroy();
  }
}

function frame({
  name,
  x,
  y,
  width,
  height,
  layout = 'vertical',
  gap = 0,
  padding = 0,
  fill = null,
  stroke = null,
  strokeWeight = 1,
  strokeSides = null,
  cornerRadius = 0,
  sizingH = 'fill',
  sizingV = 'hug',
  mainAlign = 'min',
  crossAlign = 'min',
  clip = false,
  ref = null,
  children = []
}) {
  const props = {
    fill: fill ?? 'none',
    clip,
    sizingH,
    sizingV
  };
  if (layout) {
    props.layout = layout;
    props.gap = gap;
    props.padding = padding;
    props.mainAlign = mainAlign;
    props.crossAlign = crossAlign;
  }
  if (cornerRadius) props.cornerRadius = cornerRadius;
  if (stroke) {
    props.stroke = stroke;
    props.strokeWeight = strokeWeight;
    props.strokeAlign = 'inside';
    if (strokeSides) props.strokeSides = strokeSides;
  }
  return {
    kind: 'frame',
    ref,
    name,
    x,
    y,
    width,
    height,
    props,
    children: children.filter(Boolean)
  };
}

function txt({
  name,
  text,
  size = 16,
  family = FONT,
  style = 'Regular',
  color = C.ink,
  lineHeight = '155%',
  letterSpacing = '0%',
  sizingH = 'fill',
  align = 'left',
  decoration = 'none',
  textCase = 'original',
  width
}) {
  const resolvedStyle = style === 'SemiBold' || style === 'Medium' ? 'Bold' : style;
  const autoResize = sizingH === 'hug' && !width ? 'widthAndHeight' : 'height';
  return {
    kind: 'text',
    name: name || text.slice(0, 36),
    text,
    width: width || 200,
    props: {
      fontFamily: family,
      fontStyle: resolvedStyle,
      fontSize: size,
      lineHeight,
      letterSpacing,
      fill: color,
      textAlign: align,
      textDecoration: decoration,
      textCase,
      textAutoResize: autoResize,
      sizingH: width ? 'fixed' : sizingH,
      sizingV: 'hug'
    }
  };
}

function eyebrow(text, color = C.primary) {
  return txt({
    text,
    size: 12.5,
    style: 'Bold',
    color,
    letterSpacing: '4%',
    textCase: 'upper',
    lineHeight: '135%'
  });
}

function btn({
  name,
  label,
  bg = C.primary,
  fg = C.white,
  border = null,
  height = 46,
  padX = 22,
  fontSize = 14.5,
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
    cornerRadius: 4,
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
        lineHeight: '120%',
        sizingH: 'hug',
        align: 'center'
      })
    ]
  });
}

function photo({ name, relPath, width, height }) {
  return {
    kind: 'image',
    name,
    relPath,
    width,
    height
  };
}

// Generic editable SVG import slot (scaled proportionally via transform.scale)
function svgTopology({ targetWidth, bgFill = C.paper }) {
  return {
    kind: 'svg',
    file: 'design/infra-hero/network.svg',
    srcWidth: 1005,
    targetWidth,
    bgFill,
    name: 'Ilustrasi Vektor Isometrik Infrastruktur TI'
  };
}

// Brand assets from public/brand (viewBox widths x 86.424 tall)
const BRAND = {
  lockupLight: { file: 'public/brand/phi-lockup-light.svg', w: 232.973 },
  lockupDark: { file: 'public/brand/phi-lockup-dark.svg', w: 233.077 },
  markLight: { file: 'public/brand/phi-mark-light.svg', w: 68.276 },
  markDark: { file: 'public/brand/phi-mark-dark.svg', w: 68.484 }
};
const BRAND_H = 86.424;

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

function buildDocumentTree() {
  // =========================================================================
  // DESKTOP LANDING PAGE (1440px)
  // =========================================================================
  const header = frame({
    name: 'Header Navigasi',
    layout: 'horizontal',
    padding: [18, 72, 18, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    mainAlign: 'spaceBetween',
    crossAlign: 'center',
    children: [
      logo({ variant: 'lockupLight', height: 46, name: 'Logo PHI Lockup (Light)' }),
      frame({
        name: 'Menu & Aksi Utama',
        layout: 'horizontal',
        gap: 8,
        sizingH: 'hug',
        crossAlign: 'center',
        children: [
          ...[
            ['Kapabilitas', 'navCap'],
            ['Portofolio', 'navPort'],
            ['Metodologi', 'navMeth'],
            ['HAKI & Tim', 'navProf'],
            ['Wawasan', 'navIns']
          ].map(([item, rKey]) =>
            frame({
              ref: rKey,
              name: `Nav: ${item}`,
              height: 44,
              layout: 'horizontal',
              padding: [0, 12, 0, 12],
              sizingH: 'hug',
              sizingV: 'fixed',
              mainAlign: 'center',
              crossAlign: 'center',
              children: [txt({ text: item, size: 14.5, style: 'Regular', color: C.ink, lineHeight: '120%', sizingH: 'hug' })]
            })
          ),
          btn({ ref: 'headerCta', name: 'CTA Header', label: 'Diskusikan sistem', height: 44, padX: 18, fontSize: 14 })
        ]
      })
    ]
  });

  const hero = frame({
    name: 'Hero Infrastruktur TI',
    layout: 'horizontal',
    gap: 48,
    padding: [56, 72, 64, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    crossAlign: 'center',
    children: [
      frame({
        name: 'Kolom Narasi Hero',
        width: 488,
        layout: 'vertical',
        gap: 22,
        sizingH: 'fixed',
        children: [
          eyebrow('Rekayasa Infrastruktur, Backend & Sistem Terintegrasi'),
          txt({
            name: 'Headline Utama',
            text: 'Dari jaringan hingga aplikasi.',
            size: 58,
            style: 'Bold',
            color: C.ink,
            lineHeight: '105%',
            letterSpacing: '-2.5%'
          }),
          txt({
            name: 'Deskripsi Hero',
            text: 'Kami merancang jaringan enterprise, mengelola klaster server dan database ketersediaan tinggi, serta membangun aplikasi lintas platform yang menghubungkan perangkat lapangan dengan sistem operasional Anda.',
            size: 17,
            color: C.muted,
            lineHeight: '160%'
          }),
          frame({
            name: 'Baris Aksi Hero',
            layout: 'horizontal',
            gap: 20,
            crossAlign: 'center',
            children: [
              btn({ ref: 'heroCta', name: 'CTA Utama Hero', label: 'Diskusikan kebutuhan sistem', height: 46, padX: 22, fontSize: 15 }),
              frame({
                name: 'Tautan Sekunder GitHub',
                height: 46,
                layout: 'horizontal',
                padding: [0, 8, 0, 8],
                sizingH: 'hug',
                sizingV: 'fixed',
                crossAlign: 'center',
                children: [
                  txt({ text: 'Lihat organisasi GitHub', size: 15, style: 'Bold', color: C.ink, decoration: 'underline', sizingH: 'hug' })
                ]
              })
            ]
          }),
          frame({
            name: 'Ringkasan Bukti Teknis',
            layout: 'horizontal',
            gap: 20,
            padding: [20, 0, 0, 0],
            stroke: C.line,
            strokeSides: [true, false, false, false],
            children: [
              ['Repositori Terbuka', 'github.com/phiintegrasi'],
              ['HAKI Terdaftar', 'Kemenkumham RI'],
              ['Rekam Jejak', 'Compnet, PuTI & Tel-U']
            ].map(([val, sub]) =>
              frame({
                name: `Bukti: ${val}`,
                layout: 'vertical',
                gap: 4,
                children: [
                  txt({ text: val, size: 15.5, style: 'Bold', color: C.ink, lineHeight: '125%' }),
                  txt({ text: sub, size: 13, color: C.muted, lineHeight: '140%' })
                ]
              })
            )
          })
        ]
      }),
      frame({
        name: 'Kolom Ilustrasi Topologi Isometrik',
        layout: 'vertical',
        gap: 10,
        children: [
          svgTopology({ targetWidth: 760, bgFill: C.paper }),
          frame({
            name: 'Keterangan Teknis Topologi',
            padding: [12, 0, 0, 0],
            stroke: C.line,
            strokeSides: [true, false, false, false],
            children: [
              txt({
                text: 'Topologi infrastruktur terpadu: router fiber WAN, direktori identitas, firewall perimeter, sasis server blade, klaster database HA, pod kontainer, message broker, server inti & UPS, switch L3, penyimpanan SAN NVMe, API gateway, gateway IoT lapangan, konsol NOC, dan aplikasi klien.',
                size: 13,
                color: C.muted,
                lineHeight: '155%'
              })
            ]
          })
        ]
      })
    ]
  });

  const capDomains = [
    [
      'Jaringan & Server HA',
      'Infrastruktur Jaringan Enterprise, Klaster Database & DevSecOps',
      'Perancangan topologi jaringan (Cisco OSPF/BGP/VLAN, Fortinet Firewall), virtualisasi Proxmox/VMware, failover database Patroni PostgreSQL/MongoDB/Oracle DB, serta pemantauan 24/7 via Zabbix dan Uptime Kuma.',
      'Cisco Routing/Switching  |  Patroni PostgreSQL  |  GitLab CI/CD Terisolasi  |  Optimasi Kontainer ML'
    ],
    [
      'Backend & Aplikasi',
      'Arsitektur Backend API, SSO Terpusat & Aplikasi Lintas Platform',
      'Pengembangan layanan backend hemat memori dengan Rust Axum (~12-18 MB RAM) dan NestJS + Prisma ORM, autentikasi SSO OAuth 2.1 + PKCE, portal web Svelte 5 / Next.js, aplikasi desktop Tauri (1.2-1.9 MB), serta mobile Flutter.',
      'Rust (Axum & Tauri)  |  Svelte 5 & Next.js  |  NestJS & Prisma ORM  |  SSO OAuth 2.1 + JWT RBAC'
    ],
    [
      'IoT & AI On-Premise',
      'Perangkat Keras IoT, Skematik PCB & Visi Komputer Lokal',
      'Perancangan papan sirkuit tercetak (PCB) bebas derau listrik untuk sensor industri, firmware C++ ESP32, ekstraksi dokumen KTP OCR lokal sesuai UU PDP menggunakan PaddleOCR-VL, serta deteksi objek YOLO.',
      'PCB CAD & ESP32 C++  |  Load-Cell HX711 & pH Sensor  |  PaddleOCR-VL Lokal  |  YOLO Computer Vision'
    ],
    [
      'Protokol Terbuka',
      'Integrasi Smart Mobility & Ekosistem OCPP WebSockets',
      'Implementasi komunikasi dua arah antara stasiun pengisian di lapangan dan Central System melalui WebSockets untuk manajemen sesi, reservasi, saldo, penagihan operator (KedaiCas), dan simulator beban tanpa alat fisik.',
      'OCPP JSON WebSockets  |  KedaiCas CPO Platform  |  Azure IoT Edge  |  Charge Point Simulator'
    ]
  ];

  const capSection = frame({
    ref: 'secCap',
    name: 'Kapabilitas Rekayasa',
    layout: 'horizontal',
    gap: 64,
    padding: [72, 72, 72, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    crossAlign: 'min',
    children: [
      frame({
        name: 'Pengantar Kapabilitas',
        width: 372,
        layout: 'vertical',
        gap: 16,
        sizingH: 'fixed',
        children: [
          eyebrow('Kapabilitas Rekayasa'),
          txt({
            text: 'Satu tim teknis dari lapisan fisik hingga aplikasi produksi.',
            size: 34,
            style: 'Bold',
            color: C.ink,
            lineHeight: '116%',
            letterSpacing: '-1.5%'
          }),
          txt({
            text: 'Berdasarkan implementasi nyata di jaringan enterprise, klaster server ketersediaan tinggi, arsitektur backend microservices, perangkat keras tertanam, dan protokol standar terbuka.',
            size: 16,
            color: C.muted,
            lineHeight: '158%'
          })
        ]
      }),
      frame({
        name: 'Daftar Spesifikasi Layanan',
        layout: 'vertical',
        gap: 0,
        children: capDomains.map(([domainTag, title, desc, specs], i) =>
          frame({
            name: `Domain: ${domainTag}`,
            layout: 'horizontal',
            gap: 28,
            padding: [24, 0, 24, 0],
            stroke: C.line,
            strokeSides: [true, false, i === capDomains.length - 1, false],
            crossAlign: 'min',
            children: [
              txt({ text: domainTag, size: 13.5, style: 'Bold', color: C.primary, width: 148, lineHeight: '140%' }),
              frame({
                name: 'Isi Domain',
                layout: 'vertical',
                gap: 8,
                children: [
                  txt({ text: title, size: 20, style: 'Bold', color: C.ink, lineHeight: '130%' }),
                  txt({ text: desc, size: 15.5, color: C.muted, lineHeight: '155%' }),
                  txt({ text: specs, size: 13, style: 'Bold', color: C.primary, lineHeight: '145%' })
                ]
              })
            ]
          })
        )
      })
    ]
  });

  const repoRows = [
    [
      'FIT E-Office: Sistem Layanan Sekretariat',
      'Fakultas Ilmu Terapan, Telkom University',
      'Rust (Axum), Svelte 5, SQLx SQLite, SMTP TLS',
      'Konsumsi RAM backend ~12-18 MB dengan single-process serving',
      'harrynurbudyana/layanan-sekretariat-rust'
    ],
    [
      'SSO OAuth 2.1 + PKCE Authorization API',
      'Arsitektur Keamanan & Layanan Akademik',
      'NestJS, TypeScript, Prisma ORM, Passport JWT',
      'Kebijakan single-device login, RBAC, dan rotasi refresh token',
      'ivantans/authorization-api'
    ],
    [
      'Klaster DB HA, CI/CD Terisolasi & Optimasi ML',
      'Infrastruktur Produksi & Dual-Node Cluster',
      'Kubernetes, GitLab CI, Patroni PG, Cisco, Uptime Kuma',
      'Ukuran Docker image ML turun 87% (21 GB ke 2.65 GB) & anti-downtime',
      'harrynurbudyana/hardtech-web'
    ],
    [
      'KTP OCR On-Premise & Validasi Silang NIK',
      'Riset Ekstraksi Dokumen Patuh UU PDP',
      'Python, PaddleOCR-VL, JSON Schema, Validasi NIK',
      'Inferensi lokal sepenuhnya tanpa mengirim foto KTP ke cloud luar',
      'ivantans/ktp-ocr-poc'
    ],
    [
      'Claude MD Viewer Desktop Lintas OS',
      'Open-Source Desktop Tool (macOS, Windows, Linux)',
      'Rust, Tauri, Native OS WebView, GitHub Actions',
      'Ukuran installer hanya 1.2-1.9 MB tanpa beban bundling Chromium',
      'ivantans/claude-md-viewer'
    ],
    [
      'Portal Akademik & Integrasi SIMLAB FIT',
      'Laboratorium Fakultas Ilmu Terapan, Tel-U',
      'Next.js, React, TypeScript, Tailwind CSS, Node.js',
      'Penyatuan akses modul inventaris perangkat keras & praktikum aktif',
      'harrynurbudyana/labfit-portal'
    ]
  ];

  const portSection = frame({
    ref: 'secPort',
    name: 'Portofolio & Bukti Lapangan',
    layout: 'vertical',
    gap: 32,
    padding: [72, 72, 72, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    children: [
      frame({
        name: 'Kepala Seksi Portofolio',
        layout: 'horizontal',
        gap: 32,
        mainAlign: 'spaceBetween',
        crossAlign: 'max',
        children: [
          frame({
            name: 'Judul Portofolio',
            width: 580,
            layout: 'vertical',
            gap: 10,
            sizingH: 'fixed',
            children: [
              eyebrow('Portofolio & Bukti Implementasi'),
              txt({
                text: 'Dokumentasi perangkat lapangan dan katalog repositori aktif.',
                size: 34,
                style: 'Bold',
                color: C.ink,
                lineHeight: '116%',
                letterSpacing: '-1.5%'
              })
            ]
          }),
          frame({
            name: 'Filter & Pencarian Proyek',
            layout: 'horizontal',
            gap: 8,
            sizingH: 'hug',
            crossAlign: 'center',
            children: [
              btn({ label: 'Semua Proyek', bg: C.primary, fg: C.white, height: 44, padX: 14, fontSize: 13.5 }),
              btn({ label: 'Infrastruktur & API', bg: C.white, fg: C.ink, border: C.line, height: 44, padX: 14, fontSize: 13.5 }),
              btn({ label: 'Web & Desktop', bg: C.white, fg: C.ink, border: C.line, height: 44, padX: 14, fontSize: 13.5 }),
              frame({
                name: 'Input Pencarian Proyek',
                width: 220,
                height: 44,
                layout: 'horizontal',
                padding: [0, 14, 0, 14],
                fill: C.white,
                stroke: C.inputBorder,
                cornerRadius: 4,
                sizingH: 'fixed',
                sizingV: 'fixed',
                crossAlign: 'center',
                children: [txt({ text: 'Cari proyek atau stack...', size: 13.5, color: C.muted, sizingH: 'hug' })]
              })
            ]
          })
        ]
      }),
      frame({
        name: 'Dokumentasi Perangkat Keras & Integrasi Lapangan',
        layout: 'horizontal',
        gap: 28,
        children: [
          frame({
            name: 'Bukti Fisik: PCB Multiplexer & Sensor',
            layout: 'vertical',
            gap: 0,
            fill: C.surface,
            stroke: C.line,
            cornerRadius: 6,
            clip: true,
            children: [
              photo({ name: 'Foto PCB Multiplexer Loker & Sensor', relPath: 'public/images/pcb-loker-multiplexer.webp', width: 634, height: 230 }),
              frame({
                name: 'Keterangan PCB',
                layout: 'vertical',
                gap: 8,
                padding: [20, 24, 22, 24],
                children: [
                  eyebrow('Embedded Hardware & Telemetry'),
                  txt({
                    text: 'Perancangan PCB Kustom Multiplexer Loker Pintar & Akuisisi Sensor Industri',
                    size: 18,
                    style: 'Bold',
                    color: C.ink,
                    lineHeight: '132%'
                  }),
                  txt({
                    text: 'Desain skematik PCB berisolasi derau untuk pembacaan load-cell HX711 dan pH-meter real-time menggunakan C++ ESP32 dengan streaming WebSockets ke server pemantauan.',
                    size: 14.5,
                    color: C.muted,
                    lineHeight: '155%'
                  })
                ]
              })
            ]
          }),
          frame({
            name: 'Bukti Fisik: Panel Kendali & OCPP',
            layout: 'vertical',
            gap: 0,
            fill: C.surface,
            stroke: C.line,
            cornerRadius: 6,
            clip: true,
            children: [
              photo({ name: 'Foto Integrasi Panel Lapangan & Telemetri', relPath: 'public/images/spklu-panel.webp', width: 634, height: 230 }),
              frame({
                name: 'Keterangan Panel Lapangan',
                layout: 'vertical',
                gap: 8,
                padding: [20, 24, 22, 24],
                children: [
                  eyebrow('HAKI Terdaftar Kemenkumham RI'),
                  txt({
                    text: 'Integrasi Panel Kendali Lapangan & Central System OCPP (KedaiCas)',
                    size: 18,
                    style: 'Bold',
                    color: C.ink,
                    lineHeight: '132%'
                  }),
                  txt({
                    text: 'Salah satu portofolio integrasi perangkat lapangan dengan backend WebSockets, manajemen sesi, saldo, dan dashboard operator hasil kolaborasi CoE Smart EV & FIT Telkom University.',
                    size: 14.5,
                    color: C.muted,
                    lineHeight: '155%'
                  })
                ]
              })
            ]
          })
        ]
      }),
      frame({
        name: 'Tabel Spesifikasi Repositori Proyek',
        layout: 'vertical',
        gap: 0,
        fill: C.white,
        stroke: C.line,
        cornerRadius: 6,
        clip: true,
        children: [
          frame({
            name: 'Kepala Tabel Proyek',
            layout: 'horizontal',
            gap: 20,
            padding: [14, 24, 14, 24],
            fill: C.surface,
            stroke: C.line,
            strokeSides: [false, false, true, false],
            children: [
              txt({ text: 'Proyek & Instansi', size: 12.5, style: 'Bold', color: C.ink, textCase: 'upper', letterSpacing: '3%', width: 340 }),
              txt({ text: 'Arsitektur & Stack', size: 12.5, style: 'Bold', color: C.ink, textCase: 'upper', letterSpacing: '3%', width: 280 }),
              txt({ text: 'Capaian Teknis Terukur', size: 12.5, style: 'Bold', color: C.ink, textCase: 'upper', letterSpacing: '3%', width: 370 }),
              txt({ text: 'Repositori Sumber', size: 12.5, style: 'Bold', color: C.ink, textCase: 'upper', letterSpacing: '3%' })
            ]
          }),
          ...repoRows.map(([pName, client, stack, impact, repo], i) =>
            frame({
              ref: i === 0 ? 'firstRepoRow' : null,
              name: `Baris Proyek: ${pName}`,
              layout: 'horizontal',
              gap: 20,
              padding: [16, 24, 16, 24],
              fill: C.white,
              stroke: i < repoRows.length - 1 ? C.lineSoft : null,
              strokeSides: [false, false, true, false],
              crossAlign: 'center',
              children: [
                frame({
                  name: 'Kolom Proyek',
                  width: 340,
                  layout: 'vertical',
                  gap: 3,
                  sizingH: 'fixed',
                  children: [
                    txt({ text: pName, size: 15, style: 'Bold', color: C.ink, lineHeight: '130%' }),
                    txt({ text: client, size: 13.5, color: C.muted, lineHeight: '135%' })
                  ]
                }),
                txt({ text: stack, size: 13.5, color: C.muted, width: 280, lineHeight: '145%' }),
                txt({ text: impact, size: 14, color: C.ink, width: 370, lineHeight: '145%' }),
                txt({ text: repo, size: 13, style: 'Bold', color: C.primary, decoration: 'underline', lineHeight: '140%' })
              ]
            })
          )
        ]
      })
    ]
  });

  const methSection = frame({
    ref: 'secMeth',
    name: 'Metodologi Implementasi',
    layout: 'vertical',
    gap: 36,
    padding: [72, 72, 72, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    children: [
      frame({
        name: 'Kepala Metodologi',
        width: 680,
        layout: 'vertical',
        gap: 10,
        sizingH: 'fixed',
        children: [
          eyebrow('Metodologi Implementasi'),
          txt({
            text: 'Tahapan terukur dari pemetaan topologi hingga serah terima kode.',
            size: 34,
            style: 'Bold',
            color: C.ink,
            lineHeight: '116%',
            letterSpacing: '-1.5%'
          })
        ]
      }),
      frame({
        name: 'Matriks Tahapan Implementasi',
        layout: 'horizontal',
        gap: 20,
        crossAlign: 'min',
        children: [
          ['Pemetaan  |  1-2 Minggu', 'Audit Jaringan & Arsitektur Awal', 'Inventarisasi VLAN/routing, kebutuhan API, protokol perangkat lapangan, dan kapasitas server.', 'Output: Dokumen spesifikasi & diagram topologi awal'],
          ['Perancangan  |  2-3 Minggu', 'Kontrak API, Skema DB & Skematik PCB', 'Penyepakatan payload REST/WebSockets, tabel Prisma/SQLx, alur OAuth 2.1, atau skematik PCB.', 'Output: Kontrak API, skema DB & rencana pengujian'],
          ['Pengembangan  |  4-12 Minggu', 'Implementasi Modular & CI/CD Terisolasi', 'Pembangunan layanan Rust/NestJS, antarmuka Svelte 5/Tauri, dan simulasi beban otomatis.', 'Output: Rilis staging & kontainer Docker ramping'],
          ['Validasi  |  2-4 Minggu', 'Uji Terima Pengguna (UAT) & Parallel Run', 'Pengujian berdampingan dengan sistem eksisting untuk memvalidasi akurasi telemetri dan kestabilan.', 'Output: Berita acara UAT & skrip rekonsiliasi'],
          ['Operasional  |  Sesuai SLA', 'Rilis Produksi & Serah Terima Kode', 'Deployment ke klaster produksi, konfigurasi Zabbix/Uptime Kuma, pelatihan, dan penyerahan penuh IP.', 'Output: Repositori penuh & buku panduan insiden']
        ].map(([stage, name, desc, out]) =>
          frame({
            name: stage,
            layout: 'vertical',
            gap: 10,
            padding: [18, 0, 0, 0],
            stroke: C.primary,
            strokeWeight: 2,
            strokeSides: [true, false, false, false],
            children: [
              eyebrow(stage),
              txt({ text: name, size: 16.5, style: 'Bold', color: C.ink, lineHeight: '132%' }),
              txt({ text: desc, size: 14, color: C.muted, lineHeight: '152%' }),
              txt({ text: out, size: 12.5, style: 'Bold', color: C.ink, lineHeight: '145%' })
            ]
          })
        )
      })
    ]
  });

  const profSection = frame({
    ref: 'secProf',
    name: 'Profil, HAKI & Kepemimpinan Teknis',
    layout: 'horizontal',
    gap: 56,
    padding: [72, 72, 72, 72],
    fill: C.paper,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    crossAlign: 'min',
    children: [
      frame({
        name: 'Kolom HAKI & Riset',
        width: 600,
        layout: 'vertical',
        gap: 20,
        sizingH: 'fixed',
        children: [
          eyebrow('HAKI & Rekam Jejak Riset'),
          txt({
            text: 'Berakar pada riset terapan dan hak kekayaan intelektual terdaftar.',
            size: 32,
            style: 'Bold',
            color: C.ink,
            lineHeight: '118%',
            letterSpacing: '-1.5%'
          }),
          txt({
            text: 'PHI Integrasi dipimpin oleh kolaborasi insinyur sistem, arsitek microservices, dan spesialis jaringan berpengalaman di PT Nusantara Compnet Integrator, Direktorat PuTI, serta Fakultas Ilmu Terapan Telkom University.',
            size: 15.5,
            color: C.muted,
            lineHeight: '158%'
          }),
          ...[
            ['HAKI Terdaftar Kemenkumham RI', 'KedaiCas: Aplikasi Layanan Pengisian Daya Kendaraan Listrik (SPKLU)', 'Kolaborasi Riset & Rekayasa Backend OCPP | Telkom University'],
            ['HAKI Terdaftar Kemenkumham RI', 'Simulator Operasional Konversi Sepeda Motor Listrik', 'Inventor / Pemegang Hak Cipta | Fakultas Ilmu Terapan, Telkom University'],
            ['Publikasi Ilmiah & Riset Blockchain', 'Desain Purwarupa Smart Contract Rantai Pasok Teh Putih', 'Tim Peneliti & Pengembang Smart Contract | Telkom University & LPPM']
          ].map(([badge, title, meta]) =>
            frame({
              name: `HAKI: ${title.slice(0, 26)}`,
              layout: 'vertical',
              gap: 5,
              padding: [14, 18, 14, 18],
              fill: C.surface,
              stroke: C.primary,
              strokeWeight: 3,
              strokeSides: [false, false, false, true],
              children: [
                eyebrow(badge),
                txt({ text: title, size: 16, style: 'Bold', color: C.ink, lineHeight: '132%' }),
                txt({ text: meta, size: 13.5, color: C.muted, lineHeight: '145%' })
              ]
            })
          )
        ]
      }),
      frame({
        name: 'Kolom Tim Inti',
        layout: 'vertical',
        gap: 16,
        children: [
          eyebrow('Kepemimpinan Teknis & Divisi Rekayasa', C.ink),
          ...[
            [
              'NHN',
              'Nanda Harry Nurbudyana, S.T.',
              'Principal Systems Architect | Full-Stack, IoT & Network Engineer',
              'Spesialis sistem tertanam (IoT), pengembang full-stack (Svelte 5, TypeScript, Rust), serta Network & Server Engineer berpengalaman di PT Nusantara Compnet Integrator dan FIT Telkom University.'
            ],
            [
              'ITS',
              'Ivan Tanjaya Sutrisna',
              'Lead Backend & Microservices Architect | AI & Self-Hosted Infra',
              'Backend Developer di Direktorat PuTI Telkom University dan eks CoE Smart EV. Fokus pada arsitektur NestJS, Prisma, Rust Tauri, SSO OAuth 2.1, KTP OCR lokal, dan klaster server mandiri.'
            ],
            [
              'OPS',
              'Divisi DevSecOps, Database HA & Embedded Hardware',
              'Infrastructure Reliability, Failover DB & Custom PCB',
              'Mengelola klaster Patroni PostgreSQL/MongoDB/Oracle DB, isolasi pipeline GitLab Runner, optimasi kontainer ML, serta desain PCB berisolasi derau dan firmware ESP32/C++.'
            ]
          ].map(([init, name, role, bio]) =>
            frame({
              name: `Tim: ${name}`,
              layout: 'horizontal',
              gap: 16,
              padding: [20, 22, 20, 22],
              fill: C.white,
              stroke: C.line,
              cornerRadius: 6,
              crossAlign: 'min',
              children: [
                frame({
                  name: `Inisial ${init}`,
                  width: 44,
                  height: 44,
                  layout: 'horizontal',
                  fill: C.mintSoft,
                  cornerRadius: 4,
                  sizingH: 'fixed',
                  sizingV: 'fixed',
                  mainAlign: 'center',
                  crossAlign: 'center',
                  children: [txt({ text: init, size: 13, style: 'Bold', color: C.primary, letterSpacing: '3%', sizingH: 'hug' })]
                }),
                frame({
                  name: 'Profil Anggota',
                  layout: 'vertical',
                  gap: 4,
                  children: [
                    txt({ text: name, size: 17, style: 'Bold', color: C.ink, lineHeight: '130%' }),
                    txt({ text: role, size: 13, style: 'Bold', color: C.primary, lineHeight: '140%' }),
                    txt({ text: bio, size: 14, color: C.muted, lineHeight: '152%' })
                  ]
                })
              ]
            })
          )
        ]
      })
    ]
  });

  const insSection = frame({
    ref: 'secIns',
    name: 'Wawasan Teknis',
    layout: 'horizontal',
    gap: 48,
    padding: [64, 72, 64, 72],
    fill: C.surface,
    stroke: C.line,
    strokeSides: [false, false, true, false],
    crossAlign: 'min',
    children: [
      frame({
        name: 'Catatan Utama: KTP OCR On-Premise',
        width: 610,
        layout: 'vertical',
        gap: 14,
        padding: [28, 30, 28, 30],
        fill: C.white,
        stroke: C.line,
        cornerRadius: 6,
        sizingH: 'fixed',
        children: [
          eyebrow('Wawasan Teknis  |  Keamanan Data & AI Lokal'),
          txt({
            text: 'Kepatuhan UU Perlindungan Data Pribadi melalui Ekstraksi KTP OCR On-Premise dengan PaddleOCR-VL',
            size: 24,
            style: 'Bold',
            color: C.ink,
            lineHeight: '126%'
          }),
          txt({
            text: 'Menjalankan ekstraksi struktur KTP langsung di server internal organisasi tanpa mengirim foto identitas warga ke API cloud pihak ketiga, dilengkapi validasi silang kode wilayah dan tanggal lahir pada NIK.',
            size: 15,
            color: C.muted,
            lineHeight: '158%'
          }),
          txt({
            text: 'Baca dokumentasi & kode di github.com/ivantans/ktp-ocr-poc',
            size: 13.5,
            style: 'Bold',
            color: C.primary,
            decoration: 'underline'
          })
        ]
      }),
      frame({
        name: 'Daftar Catatan Arsitektur',
        layout: 'vertical',
        gap: 20,
        children: [
          [
            'Efisiensi Backend  |  Rust Axum + Svelte 5',
            'Arsitektur Layanan Sekretariat dengan Konsumsi Memori ~12-18 MB RAM pada Single-Process Binary',
            'github.com/harrynurbudyana/layanan-sekretariat-rust'
          ],
          [
            'Pengujian Protokol  |  OCPP JSON & IoT Edge',
            'Simulasi Transaksi dan Pengujian Beban Central System Tanpa Ketergantungan Unit Fisik di Lapangan',
            'github.com/ivantans/ocpp16-charge-point-simulator'
          ]
        ].map(([meta, title, repo]) =>
          frame({
            name: title.slice(0, 32),
            layout: 'vertical',
            gap: 8,
            padding: [20, 24, 20, 24],
            fill: C.paper,
            stroke: C.line,
            cornerRadius: 6,
            children: [
              eyebrow(meta),
              txt({ text: title, size: 17.5, style: 'Bold', color: C.ink, lineHeight: '132%' }),
              txt({ text: repo, size: 13, style: 'Bold', color: C.muted, decoration: 'underline' })
            ]
          })
        )
      })
    ]
  });

  const footer = frame({
    ref: 'secContact',
    name: 'Konsultasi Arsitektur & Footer',
    layout: 'vertical',
    gap: 48,
    padding: [72, 72, 44, 72],
    fill: C.darkBg,
    children: [
      frame({
        name: 'Kontak & Formulir Konsultasi',
        layout: 'horizontal',
        gap: 64,
        crossAlign: 'min',
        children: [
          frame({
            name: 'Informasi Kontak Teknis',
            width: 510,
            layout: 'vertical',
            gap: 18,
            sizingH: 'fixed',
            children: [
              eyebrow('Diskusi Arsitektur & Konsultasi Proyek', C.darkAccent),
              txt({
                text: 'Petakan kebutuhan jaringan, klaster server, atau aplikasi Anda bersama arsitek kami.',
                size: 32,
                style: 'Bold',
                color: C.paper,
                lineHeight: '118%',
                letterSpacing: '-1%'
              }),
              txt({
                text: 'Sampaikan gambaran topologi eksisting atau integrasi perangkat yang direncanakan. Tim teknis kami akan meninjau spesifikasi dan menyiapkan opsi arsitektur yang terukur.',
                size: 15.5,
                color: C.darkMuted,
                lineHeight: '158%'
              }),
              frame({
                name: 'Rincian Kontak Langsung',
                layout: 'vertical',
                gap: 8,
                padding: [12, 0, 0, 0],
                children: [
                  ['Email Utama', 'harrynurbudyana@gmail.com'],
                  ['Email Layanan', 'customer@hardtechsolution.com'],
                  ['Telepon / WhatsApp', '+62 851-4844-3939'],
                  ['Lokasi Kerja', 'Bandung, Jawa Barat (On-Site & Remote)'],
                  ['Jam Operasional', 'Senin s.d. Jumat, 09.00 s.d. 17.30 WIB']
                ].map(([k, v]) =>
                  frame({
                    name: `Kontak: ${k}`,
                    layout: 'horizontal',
                    gap: 12,
                    children: [
                      txt({ text: k, size: 13.5, style: 'Bold', color: C.darkAccent, width: 145 }),
                      txt({ text: v, size: 13.5, color: C.paper })
                    ]
                  })
                )
              })
            ]
          }),
          frame({
            name: 'Formulir Diskusi Kebutuhan Sistem',
            layout: 'vertical',
            gap: 16,
            padding: [28, 32, 30, 32],
            fill: C.darkCard,
            stroke: C.darkLine,
            cornerRadius: 6,
            children: [
              frame({
                name: 'Baris Nama & Email',
                layout: 'horizontal',
                gap: 16,
                children: [
                  ['Nama & Institusi', 'Budi Santoso (RS / Kampus / PT)'],
                  ['Email Kerja', 'nama@institusi.co.id']
                ].map(([lbl, ph]) =>
                  frame({
                    name: `Field ${lbl}`,
                    layout: 'vertical',
                    gap: 6,
                    children: [
                      txt({ text: lbl, size: 13.5, style: 'Bold', color: C.paper }),
                      frame({
                        name: `Input ${lbl}`,
                        height: 46,
                        layout: 'horizontal',
                        padding: [0, 14, 0, 14],
                        fill: C.darkBg,
                        stroke: C.darkLine,
                        cornerRadius: 4,
                        sizingV: 'fixed',
                        crossAlign: 'center',
                        children: [txt({ text: ph, size: 13, color: C.darkMuted, sizingH: 'hug' })]
                      })
                    ]
                  })
                )
              }),
              frame({
                name: 'Field Cakupan',
                layout: 'vertical',
                gap: 6,
                children: [
                  txt({ text: 'Cakupan Infrastruktur / Sistem', size: 13.5, style: 'Bold', color: C.paper }),
                  frame({
                    name: 'Pilihan Cakupan',
                    height: 46,
                    layout: 'horizontal',
                    padding: [0, 14, 0, 14],
                    fill: C.darkBg,
                    stroke: C.darkLine,
                    cornerRadius: 4,
                    sizingV: 'fixed',
                    mainAlign: 'spaceBetween',
                    crossAlign: 'center',
                    children: [
                      txt({ text: 'Jaringan Enterprise, Klaster Server HA & Aplikasi Backend', size: 13.5, color: C.paper, sizingH: 'hug' }),
                      txt({ text: 'v', size: 13, style: 'Bold', color: C.darkAccent, sizingH: 'hug' })
                    ]
                  })
                ]
              }),
              frame({
                name: 'Field Ringkasan',
                layout: 'vertical',
                gap: 6,
                children: [
                  txt({ text: 'Ringkasan Kebutuhan Teknis', size: 13.5, style: 'Bold', color: C.paper }),
                  frame({
                    name: 'Textarea Ringkasan',
                    height: 88,
                    layout: 'vertical',
                    padding: [12, 14, 12, 14],
                    fill: C.darkBg,
                    stroke: C.darkLine,
                    cornerRadius: 4,
                    sizingV: 'fixed',
                    children: [
                      txt({
                        text: 'Jelaskan sistem yang sedang berjalan, target kapasitas pengguna, atau perangkat keras yang akan diintegrasikan...',
                        size: 13.5,
                        color: C.darkMuted
                      })
                    ]
                  })
                ]
              }),
              btn({
                name: 'Tombol Kirim Konsultasi',
                label: 'Kirim rincian kebutuhan teknis',
                bg: C.mint,
                fg: C.darkBg,
                height: 46,
                padX: 22,
                fontSize: 14.5,
                sizingH: 'fill'
              })
            ]
          })
        ]
      }),
      frame({
        name: 'Baris Hak Cipta & GitHub',
        layout: 'horizontal',
        padding: [24, 0, 0, 0],
        stroke: C.darkLine,
        strokeSides: [true, false, false, false],
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          frame({
            name: 'Logo & Hak Cipta',
            layout: 'horizontal',
            gap: 20,
            sizingH: 'hug',
            crossAlign: 'center',
            children: [
              logo({ variant: 'lockupDark', height: 44, name: 'Logo PHI Lockup (Dark)' }),
              txt({ text: '2026 PT PHI Integrasi Teknologi  |  Bandung, Jawa Barat, Indonesia', size: 13.5, color: C.darkMuted, sizingH: 'hug' })
            ]
          }),
          txt({ text: 'github.com/phiintegrasi  |  HAKI Terdaftar Kemenkumham RI', size: 13, style: 'Bold', color: C.darkAccent, sizingH: 'hug' })
        ]
      })
    ]
  });

  const desktopFrame = frame({
    ref: 'desktop',
    name: 'Beranda Desktop (1440px)',
    x: 0,
    y: 0,
    width: 1440,
    height: 100,
    layout: 'vertical',
    gap: 0,
    fill: C.paper,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [header, hero, capSection, portSection, methSection, profSection, insSection, footer]
  });

  // =========================================================================
  // MOBILE LANDING PAGE (390px)
  // =========================================================================
  const mobileFrame = frame({
    ref: 'mobile',
    name: 'Beranda Mobile (390px)',
    x: 1540,
    y: 0,
    width: 390,
    height: 100,
    layout: 'vertical',
    gap: 0,
    fill: C.paper,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      frame({
        name: 'Header Mobile',
        layout: 'horizontal',
        padding: [12, 20, 12, 20],
        fill: C.paper,
        stroke: C.line,
        strokeSides: [false, false, true, false],
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          logo({ variant: 'lockupLight', height: 38, name: 'Logo PHI Lockup Mobile (Light)' }),
          btn({ name: 'Tombol Menu Mobile (44px)', label: 'Menu', bg: C.surface, fg: C.ink, border: C.line, height: 44, padX: 16, fontSize: 13.5 })
        ]
      }),
      frame({
        name: 'Hero Mobile',
        layout: 'vertical',
        gap: 18,
        padding: [28, 20, 32, 20],
        stroke: C.line,
        strokeSides: [false, false, true, false],
        children: [
          eyebrow('Infrastruktur, Backend & Integrasi'),
          txt({ text: 'Dari jaringan hingga aplikasi.', size: 38, style: 'Bold', color: C.ink, lineHeight: '108%', letterSpacing: '-2%' }),
          txt({
            text: 'Kami merancang jaringan enterprise, mengelola klaster server dan database HA, serta membangun aplikasi yang menghubungkan perangkat lapangan dengan operasional Anda.',
            size: 15.5,
            color: C.muted,
            lineHeight: '155%'
          }),
          btn({ label: 'Diskusikan kebutuhan sistem', height: 46, fontSize: 14.5, sizingH: 'fill' }),
          svgTopology({ targetWidth: 350, bgFill: C.paper }),
          txt({
            text: 'Topologi terpadu: router WAN, firewall, blade server, DB HA, kontainer, SAN, gateway IoT, konsol NOC, hingga aplikasi klien.',
            size: 12.5,
            color: C.muted,
            lineHeight: '150%'
          })
        ]
      }),
      frame({
        name: 'Kapabilitas Mobile',
        layout: 'vertical',
        gap: 14,
        padding: [28, 20, 32, 20],
        stroke: C.line,
        strokeSides: [false, false, true, false],
        children: [
          eyebrow('Kapabilitas Rekayasa'),
          txt({ text: 'Layanan Rekayasa Terpadu', size: 24, style: 'Bold', color: C.ink, lineHeight: '120%' }),
          ...[
            ['Jaringan Enterprise, Server HA & DevSecOps', 'Cisco, Fortinet, Patroni PostgreSQL, GitLab CI, Zabbix'],
            ['Backend API, SSO & Aplikasi Lintas Platform', 'Rust Axum (~12-18 MB RAM), Svelte 5, NestJS, Tauri (1.2-1.9 MB)'],
            ['Perangkat Keras PCB IoT & KTP OCR Lokal', 'ESP32 C++, Load-Cell HX711, PaddleOCR-VL (UU PDP), YOLO'],
            ['Integrasi Protokol OCPP & Simulator Beban', 'Central System WebSockets, KedaiCas CPO, Azure IoT Edge']
          ].map(([title, spec]) =>
            frame({
              name: `Mobile: ${title.slice(0, 24)}`,
              layout: 'vertical',
              gap: 6,
              padding: [16, 16, 16, 16],
              fill: C.surface,
              stroke: C.line,
              cornerRadius: 6,
              children: [
                txt({ text: title, size: 15, style: 'Bold', color: C.ink, lineHeight: '132%' }),
                txt({ text: spec, size: 13, color: C.muted, lineHeight: '145%' })
              ]
            })
          )
        ]
      }),
      frame({
        name: 'Kontak Mobile',
        layout: 'vertical',
        gap: 16,
        padding: [28, 20, 32, 20],
        fill: C.darkBg,
        children: [
          logo({ variant: 'markDark', height: 40, name: 'Logo PHI Mark Mobile (Dark)' }),
          eyebrow('Kontak & Konsultasi', C.darkAccent),
          txt({ text: 'Siap mendiskusikan arsitektur sistem Anda.', size: 22, style: 'Bold', color: C.paper, lineHeight: '124%' }),
          txt({ text: 'harrynurbudyana@gmail.com  |  +62 851-4844-3939', size: 13, color: C.darkMuted }),
          btn({ label: 'Hubungi tim arsitek', bg: C.mint, fg: C.darkBg, height: 46, sizingH: 'fill' })
        ]
      })
    ]
  });

  // =========================================================================
  // DESIGN SYSTEM & INTERACTIVE DATA STATES (780px, Helvetica Neue)
  // =========================================================================
  const dsFrame = frame({
    ref: 'ds',
    name: 'Sistem Desain & Status Komponen',
    x: 2030,
    y: 0,
    width: 780,
    height: 100,
    layout: 'vertical',
    gap: 26,
    padding: [40, 40, 44, 40],
    fill: C.paper,
    sizingH: 'fixed',
    sizingV: 'hug',
    clip: true,
    children: [
      eyebrow('PHI Design System  |  Helvetica Neue & WCAG AA'),
      txt({ text: 'Palet Kertas Arsitektural, Tipografi Helvetica Neue & Status Data', size: 26, style: 'Bold', color: C.ink, lineHeight: '120%' }),
      txt({ text: 'Identitas Logo PT PHI Integrasi Teknologi', size: 18, style: 'Bold', color: C.ink }),
      frame({
        name: 'Panel Varian Logo',
        layout: 'horizontal',
        gap: 12,
        children: [
          frame({
            name: 'Logo di Permukaan Terang',
            layout: 'vertical',
            gap: 18,
            padding: [24, 24, 20, 24],
            fill: C.white,
            stroke: C.line,
            cornerRadius: 6,
            children: [
              frame({
                name: 'Baris Logo Terang',
                layout: 'horizontal',
                gap: 24,
                crossAlign: 'center',
                children: [
                  logo({ variant: 'lockupLight', height: 56, name: 'Lockup Light' }),
                  logo({ variant: 'markLight', height: 56, name: 'Mark Light' })
                ]
              }),
              txt({ text: 'phi-lockup-light.svg  |  phi-mark-light.svg', size: 12, color: C.muted })
            ]
          }),
          frame({
            name: 'Logo di Permukaan Gelap',
            layout: 'vertical',
            gap: 18,
            padding: [24, 24, 20, 24],
            fill: C.darkBg,
            cornerRadius: 6,
            children: [
              frame({
                name: 'Baris Logo Gelap',
                layout: 'horizontal',
                gap: 24,
                crossAlign: 'center',
                children: [
                  logo({ variant: 'lockupDark', height: 56, name: 'Lockup Dark' }),
                  logo({ variant: 'markDark', height: 56, name: 'Mark Dark' })
                ]
              }),
              txt({ text: 'phi-lockup-dark.svg  |  phi-mark-dark.svg', size: 12, color: C.darkMuted })
            ]
          })
        ]
      }),
      frame({
        name: 'Baris Token Warna',
        layout: 'horizontal',
        gap: 12,
        children: [
          ['Paper BG', C.paper, 'Base'],
          ['Surface', C.surface, 'Inset'],
          ['Navy Ink', C.ink, '16.3:1'],
          ['Muted Copy', C.muted, '7.0:1'],
          ['Brand Blue (CTA)', C.primary, '4.9:1'],
          ['Dark Footer', C.darkBg, '16.3:1']
        ].map(([label, hex, ratio]) =>
          frame({
            name: `Swatch ${label}`,
            layout: 'vertical',
            gap: 6,
            padding: [10, 10, 10, 10],
            fill: C.white,
            stroke: C.line,
            cornerRadius: 6,
            children: [
              frame({ name: 'Chip', height: 40, fill: hex, stroke: C.line, cornerRadius: 4, sizingV: 'fixed' }),
              txt({ text: label, size: 12.5, style: 'Bold', color: C.ink }),
              txt({ text: hex, size: 12, color: C.muted }),
              txt({ text: ratio, size: 12, style: 'Bold', color: C.primary })
            ]
          })
        )
      }),
      txt({ text: 'Status Data Interaktif & Validasi Formulir', size: 18, style: 'Bold', color: C.ink }),
      frame({
        name: 'State: Loading Katalog Proyek',
        layout: 'vertical',
        gap: 10,
        padding: [18, 20, 18, 20],
        fill: C.white,
        stroke: C.line,
        cornerRadius: 6,
        children: [
          eyebrow('Memuat Data Repositori (Loading State)'),
          frame({ name: 'Skeleton Bar Utama', height: 16, fill: C.surface, cornerRadius: 3, sizingV: 'fixed' }),
          frame({ name: 'Skeleton Bar Sekunder', width: 420, height: 14, fill: C.surface, cornerRadius: 3, sizingH: 'fixed', sizingV: 'fixed' })
        ]
      }),
      frame({
        name: 'State: Pencarian Kosong (Empty State)',
        layout: 'horizontal',
        gap: 20,
        padding: [18, 20, 18, 20],
        fill: C.surface,
        stroke: C.line,
        cornerRadius: 6,
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          frame({
            name: 'Pesan Kosong',
            layout: 'vertical',
            gap: 4,
            children: [
              txt({ text: 'Tidak ada proyek yang cocok dengan kata kunci tersebut.', size: 15, style: 'Bold', color: C.ink }),
              txt({ text: 'Coba kata kunci teknologi lain seperti Rust, NestJS, OCPP, atau PCB.', size: 13.5, color: C.muted })
            ]
          }),
          btn({ label: 'Atur ulang filter', bg: C.white, fg: C.ink, border: C.line, height: 44, padX: 16, fontSize: 13.5 })
        ]
      }),
      frame({
        name: 'State: Galat Validasi Formulir (Error State)',
        layout: 'vertical',
        gap: 6,
        padding: [16, 20, 16, 20],
        fill: C.errBg,
        stroke: C.errBorder,
        strokeWeight: 1.5,
        cornerRadius: 6,
        children: [
          txt({ text: 'Validasi Gagal: Periksa kembali isian formulir Anda', size: 14.5, style: 'Bold', color: C.errText }),
          txt({
            text: 'Alamat email kerja belum lengkap dan ringkasan kebutuhan minimal memuat 20 karakter.',
            size: 13.5,
            color: C.errText
          })
        ]
      })
    ]
  });

  // =========================================================================
  // INTERACTIVE OVERLAY MODAL: Detail Spesifikasi Proyek (780px)
  // =========================================================================
  const modalFrame = frame({
    ref: 'modalSpec',
    name: 'Modal Spesifikasi Proyek (Overlay)',
    x: 2030,
    y: 1060,
    width: 780,
    height: 100,
    layout: 'vertical',
    gap: 22,
    padding: [32, 36, 32, 36],
    fill: C.paper,
    stroke: C.line,
    strokeWeight: 1.5,
    cornerRadius: 8,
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
            text: 'SISTEM INFORMASI AKADEMIK  |  FAKULTAS ILMU TERAPAN, TELKOM UNIVERSITY',
            size: 12.5,
            style: 'Bold',
            color: C.primary,
            letterSpacing: '3%',
            sizingH: 'hug'
          }),
          btn({ ref: 'modalCloseBtn', name: 'Tombol Tutup Modal', label: 'Tutup', bg: C.surface, fg: C.ink, border: C.line, height: 44, padX: 16, fontSize: 13.5 })
        ]
      }),
      txt({
        text: 'FIT E-Office: Sistem Layanan Sekretariat (Svelte 5 + Rust Axum)',
        size: 24,
        style: 'Bold',
        color: C.ink,
        lineHeight: '124%'
      }),
      frame({
        name: 'Ringkasan Tantangan & Solusi',
        layout: 'vertical',
        gap: 14,
        padding: [20, 22, 20, 22],
        fill: C.white,
        stroke: C.line,
        cornerRadius: 6,
        children: [
          txt({ text: 'Tantangan Operasional', size: 14.5, style: 'Bold', color: C.ink }),
          txt({
            text: 'Proses penomoran surat keluar lintas unit kerja dan persetujuan peminjaman ruangan membutuhkan sistem terpusat yang cepat, hemat sumber daya VPS, dan terhubung dengan notifikasi email otomatis.',
            size: 14.5,
            color: C.muted,
            lineHeight: '155%'
          }),
          txt({ text: 'Arsitektur Solusi & Capaian Terukur', size: 14.5, style: 'Bold', color: C.ink }),
          txt({
            text: 'Backend tunggal berbasis Rust (Axum + SQLx async SQLite pool) yang menyajikan REST API sekaligus aset statis Svelte 5 dalam satu proses (~12-18 MB RAM), dilengkapi pengiriman email SMTP TLS otomatis.',
            size: 14.5,
            color: C.muted,
            lineHeight: '155%'
          })
        ]
      }),
      frame({
        name: 'Aksi Modal',
        layout: 'horizontal',
        gap: 16,
        mainAlign: 'spaceBetween',
        crossAlign: 'center',
        children: [
          txt({ text: 'Stack: Rust (Axum)  |  Svelte 5  |  SQLx SQLite  |  Tailwind CSS  |  SMTP TLS', size: 13, color: C.muted, sizingH: 'hug' }),
          btn({ label: 'Buka repositori GitHub', bg: C.primary, fg: C.white, height: 44, padX: 18, fontSize: 14 })
        ]
      })
    ]
  });

  return [desktopFrame, mobileFrame, dsFrame, modalFrame];
}

async function compileToFigCraft(fc, roots, refs) {
  let currentLevel = roots.map((node) => ({ node, parentId: undefined, childIndex: 0 }));
  const deferredSvgs = [];
  const deferredImageFixes = [];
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
    console.log(`Imported editable SVG ${node.file} (${node.targetWidth}px) -> id ${svgId}`);
  }
}

async function main() {
  const tStart = Date.now();
  const fc = new FigCraftClient(PORT);
  await fc.connect();

  await fc.cmd('text.rescanFonts', {});
  await fc.cmd('file.new', { name: 'PT PHI Integrasi - UI Redesign' });
  for (let k = 0; k < 5; k++) {
    const winList = await fc.rpc('window.list');
    const files = winList?.[0]?.files || [];
    if (files.length > 1) {
      await fc.cmd('file.close', { index: 0, force: true });
    } else {
      break;
    }
  }

  await fc.batch('Setup page & variables', [
    { command: 'page.rename', params: { name: 'Beranda, Mobile & Sistem Desain' } },
    { command: 'page.setBackground', params: { color: C.boardBg } },
    { command: 'variable.createCollection', params: { name: 'PHI Design Tokens', modes: ['Default'] } },
    ...[
      ['font/sans', 'string', FONT],
      ['bg/paper', 'color', C.paper],
      ['bg/surface', 'color', C.surface],
      ['bg/footer', 'color', C.darkBg],
      ['text/primary', 'color', C.ink],
      ['text/secondary', 'color', C.muted],
      ['brand/blue', 'color', C.primary],
      ['brand/cyan', 'color', C.mint],
      ['brand/light', 'color', '#90E0EF'],
      ['brand/navy', 'color', '#023E8A'],
      ['border/hairline', 'color', C.line],
      ['status/error', 'color', C.errText],
      ['logo/navy', 'color', '#023E8A'],
      ['logo/blue', 'color', '#0077B6'],
      ['logo/cyan', 'color', '#00B4D8']
    ].map(([name, type, value]) => ({
      command: 'variable.create',
      params: { collection: 'PHI Design Tokens', name, type, value }
    }))
  ]);

  const refs = {};
  const roots = buildDocumentTree();
  await compileToFigCraft(fc, roots, refs);

  // Place the modal 80px below the (now taller) design system frame
  const dsNode = await fc.rpc('node.get', { id: refs.ds });
  await fc.cmd('node.set', { ids: [refs.modalSpec], y: Math.ceil(dsNode.height + 80) });

  // Wire prototype interactions (dest inside action!)
  await fc.batch('Finalize layout & prototype interactions', [
    { command: 'text.refit', params: {} },
    { command: 'proto.settings', params: { device: 'Custom size', width: 1440, height: 900, background: C.darkBg } },
    { command: 'proto.flow.add', params: { start: refs.desktop, name: 'PT PHI Integrasi : Beranda Interaktif' } },
    ...[
      [refs.navCap, refs.secCap],
      [refs.navPort, refs.secPort],
      [refs.navMeth, refs.secMeth],
      [refs.navProf, refs.secProf],
      [refs.navIns, refs.secIns],
      [refs.headerCta, refs.secContact],
      [refs.heroCta, refs.secContact]
    ].map(([src, dest]) => ({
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
        id: refs.firstRepoRow,
        trigger: { type: 'onClick' },
        action: { type: 'openOverlay', dest: refs.modalSpec, close_on_outside: true, background: 'rgba(19, 41, 38, 0.55)' },
        transition: { type: 'dissolve' },
        durationMs: 200
      }
    },
    {
      command: 'proto.interaction.add',
      params: {
        id: refs.modalCloseBtn,
        trigger: { type: 'onClick' },
        action: { type: 'closeOverlay' }
      }
    },
    { command: 'select.none', params: {} },
    { command: 'view.zoomAt', params: { x: -40, y: -40, width: 2920, height: 1860 } }
  ]);

  await fc.rpc('window.focus', {}).catch(() => {});

  const outFigcraft = path.join(__dirname, 'phiintegrasi-web.figcraft');
  await fc.cmd('file.saveAs', { path: outFigcraft });
  await fc.cmd('file.save', { path: outFigcraft, overwrite: true });

  await fc.cmd('file.export', { ids: [refs.desktop], format: 'png', scale: 1, path: '/tmp/antigravity/figcraft-desktop.png' });
  await fc.cmd('file.export', { ids: [refs.mobile], format: 'png', scale: 1, path: '/tmp/antigravity/figcraft-mobile.png' });
  await fc.cmd('file.export', { ids: [refs.ds], format: 'png', scale: 1, path: '/tmp/antigravity/figcraft-ds.png' });
  await fc.cmd('file.export', { ids: [refs.modalSpec], format: 'png', scale: 1, path: '/tmp/antigravity/figcraft-modal.png' });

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
