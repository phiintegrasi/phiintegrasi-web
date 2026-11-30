import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CX = 540;
const CY = 360;

const paper = '#f7f5ee';
const ink = '#233c66';
const mint = '#00b4d8';

// Isometric projection matching original scene.jsx
const p = (x, y, z = 0) => [
  +(CX + x - y).toFixed(1),
  +(CY + (x + y) * 0.48 - z).toFixed(1)
];

const pts = (arr) => arr.map((v) => p(...v).join(',')).join(' ');

const dPath = (arr) =>
  arr
    .map((v, i) => {
      const [sx, sy] = p(...v);
      return `${i === 0 ? 'M' : 'L'}${sx} ${sy}`;
    })
    .join(' ');

function uvOrigin(uc, vc, w, d) {
  const xc = (uc + vc) / 2;
  const yc = (vc - uc) / 2;
  return [Math.round(xc - w / 2), Math.round(yc - d / 2)];
}

const poly = (arr, fill, extra = '') =>
  `<polygon points="${pts(arr)}" fill="${fill}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round"${extra}/>`;

const pline = (arr, stroke, width, extra = '') =>
  `<polyline points="${pts(arr)}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

function block(x, y, w, d, z, h, c = ['#e9edf1', '#c2c8ce', '#97a1a9']) {
  const a = [x, y, z + h];
  const b = [x + w, y, z + h];
  const e = [x + w, y + d, z + h];
  const f = [x, y + d, z + h];
  return (
    poly([f, e, [x + w, y + d, z], [x, y + d, z]], c[1]) +
    poly([b, e, [x + w, y + d, z], [x + w, y, z]], c[2]) +
    poly([a, b, e, f], c[0])
  );
}

function plinth(x, y, w, d, pad = 8) {
  return block(x - pad, y - pad, w + pad * 2, d + pad * 2, 0, 7, ['#e9edf1', '#c2c8ce', '#97a1a9']);
}

function roofVents(x, y, w, d, zTop, count = 7) {
  let out = '';
  const span = w - 18;
  const step = count > 1 ? span / (count - 1) : 0;
  for (let i = 0; i < count; i++) {
    const xi = x + 9 + i * step;
    out += pline(
      [
        [xi, y + 8, zTop],
        [xi, y + d - 8, zTop]
      ],
      '#838f98',
      1.35
    );
  }
  return out;
}

function rackBody(x, y, w, d, zBase, levels, ledOffset = 0, colors = ['#dfebed', '#3c4050', '#798497']) {
  const h = levels * 14 + 8;
  let out = block(x, y, w, d, zBase, h, colors);
  for (let i = 0; i < levels; i++) {
    const z = zBase + 8 + i * 14;
    const ledClass = (i + ledOffset) % 3 === 0 ? ' class="led-a"' : (i + ledOffset) % 3 === 1 ? ' class="led-b"' : '';
    const ledColor = (i + ledOffset) % 2 === 0 ? mint : '#0077b6';
    out += pline([[x + 5, y + d, z], [x + w - 5, y + d, z]], '#191b2f', 8.2);
    out += pline([[x + 8, y + d, z], [x + w * 0.48, y + d, z]], '#707986', 1.9);
    out += pline([[x + w - 13, y + d, z], [x + w - 8, y + d, z]], ledColor, 2.9, ledClass);
  }
  out += roofVents(x, y, w, d, zBase + h, Math.max(5, Math.floor((w - 12) / 5.5)));
  return out;
}

function makeNode(name, uc, vc, w, d, pad, maxH, builder) {
  const [x, y] = uvOrigin(uc, vc, w, d);
  const corners = [
    p(x - pad, y - pad, 0),
    p(x + w + pad, y - pad, 0),
    p(x + w + pad, y + d + pad, 0),
    p(x - pad, y + d + pad, 0),
    p(x, y, maxH),
    p(x + w, y, maxH),
    p(x + w, y + d, maxH),
    p(x, y + d, maxH)
  ];
  const xs = corners.map((c) => c[0]);
  const ys = corners.map((c) => c[1]);
  return {
    name,
    x,
    y,
    w,
    d,
    pad,
    cx: Math.round(x + w / 2),
    cy: Math.round(y + d / 2),
    depth: x + w / 2 + y + d / 2,
    bbox: {
      xMin: Math.min(...xs),
      xMax: Math.max(...xs),
      yMin: Math.min(...ys),
      yMax: Math.max(...ys)
    },
    svg: builder(x, y, w, d, pad)
  };
}

// 1. WAN Fiber & Core BGP Router (North-West Back)
const wanRouter = makeNode('wanRouter', -112, -390, 58, 52, 8, 92, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += rackBody(x, y, w, d, 7, 5, 1, ['#dce7eb', '#383c4d', '#737e91']);
  const zTop = 7 + 5 * 14 + 8;
  out += block(x + 8, y + 12, 16, 16, zTop, 8, ['#cfdbe2', '#4b5268', '#697388']);
  out += block(x + 32, y + 12, 16, 16, zTop, 8, ['#cfdbe2', '#4b5268', '#697388']);
  for (let i = 0; i < 4; i++) {
    const z = 18 + i * 14;
    out += pline([[x + w, y + 10, z], [x + w, y + d - 10, z]], mint, 1.8);
  }
  return out;
});

// 2. HA Database Cluster: Primary & Standby Replica Vaults (North-East Back)
const haDatabase = makeNode('haDatabase', 98, -380, 104, 52, 9, 72, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  const towers = [
    { tx: x + 4, ty: y + 4 },
    { tx: x + 58, ty: y + 4 }
  ];
  for (let t = 0; t < towers.length; t++) {
    const { tx, ty } = towers[t];
    for (let tier = 0; tier < 4; tier++) {
      const z = 7 + tier * 15;
      out += block(tx + 3, ty + 3, 36, 36, z, 4, ['#24273b', '#191b2f', '#2b2f45']);
      out += block(tx, ty, 42, 42, z + 3, 11, ['#d6e1e8', '#485168', '#6c778d']);
      const cls = (tier + t) % 2 === 0 ? ' class="led-a"' : ' class="led-b"';
      out += pline([[tx + 6, ty + 42, z + 8.5], [tx + 21, ty + 42, z + 8.5]], '#212438', 2.4);
      out += pline([[tx + 31, ty + 42, z + 8.5], [tx + 36, ty + 42, z + 8.5]], mint, 2.8, cls);
    }
    out += roofVents(tx, ty, 42, 42, 7 + 4 * 15, 5);
  }
  out += block(x + 44, y + 16, 16, 18, 42, 7, ['#e4ecef', '#353d59', '#58637d']);
  out += pline([[x + 46, y + 34, 45.5], [x + 58, y + 34, 34 ? 45.5 : 45.5]], mint, 2.8, ' class="led-a"');
  return out;
});

// 3. Identity, DNS & Certificate Authority Rack (Far West-North)
const authRack = makeNode('authRack', -312, -238, 54, 50, 8, 66, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += rackBody(x, y, w, d, 7, 4, 0, ['#dfebed', '#3f4456', '#798497']);
  return out;
});

// 4. Container & Microservices 2x2 Pod Matrix (Far East-North)
const computePods = makeNode('computePods', 302, -225, 86, 80, 8, 48, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x + 2, y + 2, w - 4, d - 4, 7, 6, ['#dce5e8', '#4d5468', '#6d778b']);
  const cells = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1]
  ];
  for (let idx = 0; idx < cells.length; idx++) {
    const [gx, gy] = cells[idx];
    const px = x + 6 + gx * 41;
    const py = y + 6 + gy * 37;
    const ph = idx === 1 || idx === 2 ? 31 : 25;
    out += block(px, py, 33, 31, 13, ph, ['#dfebed', '#3b4053', '#737e92']);
    out += pline([[px + 5, py + 31, 21], [px + 28, py + 31, 21]], '#1b1d31', 4.8);
    out += pline([[px + 21, py + 31, 21], [px + 26, py + 31, 21]], mint, 2.5, idx % 2 === 0 ? ' class="led-a"' : ' class="led-b"');
    out += pline([[px + 5, py + 31, 29], [px + 28, py + 31, 29]], '#1b1d31', 4.8);
    out += roofVents(px, py, 33, 31, 13 + ph, 4);
  }
  return out;
});

// 5. Virtualization & Hypervisor Vertical Blade Chassis (Mid-North-West)
const bladeChassis = makeNode('bladeChassis', -184, -148, 68, 54, 8, 74, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x, y, w, d, 7, 64, ['#dfebed', '#3c4050', '#798497']);
  out += poly(
    [
      [x + 5, y + d, 13],
      [x + w - 5, y + d, 13],
      [x + w - 5, y + d, 56],
      [x + 5, y + d, 56]
    ],
    '#191b2f'
  );
  for (let b = 0; b < 6; b++) {
    const bx = x + 9.5 + b * 8.8;
    out += pline([[bx, y + d, 17], [bx, y + d, 52]], '#5f697d', 4.2);
    const cls = b % 2 === 0 ? ' class="led-a"' : ' class="led-b"';
    out += pline([[bx, y + d, 47], [bx, y + d, 50.5]], b % 3 === 0 ? mint : '#48cae4', 2.6, cls);
  }
  out += pline([[x + 6, y + d, 63], [x + w - 6, y + d, 63]], '#191b2f', 5.5);
  out += pline([[x + w - 15, y + d, 63], [x + w - 9, y + d, 63]], mint, 2.6, ' class="led-a"');
  out += roofVents(x, y, w, d, 71, 8);
  return out;
});

// 6. Perimeter Firewall & IDS Security Gateway (Far West)
const firewallCluster = makeNode('firewallCluster', -404, -56, 66, 54, 8, 54, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  for (let i = 0; i < 2; i++) {
    const z = 7 + i * 16;
    out += block(x, y, w, d, z, 13, ['#d2dce3', '#42485d', '#677186']);
    out += pline([[x + 6, y + d, z + 6.5], [x + w - 6, y + d, z + 6.5]], '#1d2034', 5.5);
    out += pline([[x + 9, y + d, z + 6.5], [x + 25, y + d, z + 6.5]], '#48cae4', 2);
    out += pline([[x + w - 16, y + d, z + 6.5], [x + w - 10, y + d, z + 6.5]], mint, 2.8, i === 1 ? ' class="led-a"' : '');
    for (let pIdx = 0; pIdx < 4; pIdx++) {
      out += pline([[x + w, y + 11 + pIdx * 9, z + 6.5], [x + w, y + 14 + pIdx * 9, z + 6.5]], '#212438', 3.4);
    }
  }
  out += block(x + 8, y + 19, w - 16, 14, 39, 12, ['#e5ebec', '#333952', '#5d6881']);
  out += pline([[x + 14, y + 33, 45], [x + w - 14, y + 33, 45]], '#00b4d8', 2.4, ' class="led-b"');
  return out;
});

// 7. Message Broker & Event Stream Queue Stack (Mid-North-East)
const cacheBroker = makeNode('cacheBroker', 128, -190, 62, 50, 8, 56, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 14;
    out += block(x, y, w, d, z, 11, ['#cdd8e0', '#525d73', '#677389']);
    out += pline([[x + 6, y + d, z + 5.5], [x + 22, y + d, z + 5.5]], '#d7e5eb', 2.2);
    out += pline([[x + 28, y + d, z + 5.5], [x + w - 14, y + d, z + 5.5]], '#1d2034', 4.2);
    out += pline([[x + w - 10, y + d, z + 5.5], [x + w - 6, y + d, z + 5.5]], mint, 2.6, i % 2 === 0 ? ' class="led-a"' : ' class="led-b"');
  }
  out += roofVents(x, y, w, d, 50, 6);
  return out;
});

// 8. Central Core Data Center Hub: 9U Server Rack + Redundant UPS/PDU (Centerpiece)
const coreHub = makeNode('coreHub', -14, -6, 122, 80, 10, 141, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += rackBody(x, y, 82, d, 7, 9, 0, ['#dfebed', '#383c4d', '#788396']);
  const ux = x + 88, uy = y + 8, uw = 32, ud = 64;
  out += block(ux, uy, uw, ud, 7, 66, ['#d4dee4', '#464b61', '#697387']);
  for (let i = 0; i < 4; i++) {
    const z = 16 + i * 14;
    out += pline([[ux + 5, uy + ud, z], [ux + uw - 5, uy + ud, z]], '#1f2136', 5.8);
    out += pline([[ux + 8, uy + ud, z], [ux + 17, uy + ud, z]], mint, 2.3, i === 3 ? ' class="led-a"' : '');
  }
  out += block(x + 78, uy + 18, 14, 22, 60, 7, ['#e6ecee', '#4c5267', '#707a8e']);
  return out;
});

// 9. L3 Managed Switch & VLAN Patch Stack (South-West Mid)
const switchStack = makeNode('switchStack', -278, 126, 68, 54, 8, 60, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 13;
    out += block(x, y, w, d, z, 10, ['#c1ced7', '#5d6b81', '#4c586c']);
    out += pline([[x + 6, y + d, z + 5], [x + 24, y + d, z + 5]], '#d6e4ea', 2.2);
    out += pline([[x + 30, y + d, z + 5], [x + w - 15, y + d, z + 5]], '#202337', 4.2);
    out += pline([[x + w - 10, y + d, z + 5], [x + w - 6, y + d, z + 5]], mint, 2.6, i % 2 === 0 ? ' class="led-b"' : ' class="led-a"');
  }
  return out;
});

// 10. NVMe SAN High-Density Storage Array (East Mid)
const sanStorage = makeNode('sanStorage', 196, 26, 74, 58, 8, 83, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  const h = 76;
  out += block(x, y, w, d, 7, h, ['#dfebed', '#3c4050', '#798497']);
  for (let r = 0; r < 4; r++) {
    const z = 16 + r * 16;
    for (let c = 0; c < 3; c++) {
      const cx0 = x + 6 + c * 21;
      out += pline([[cx0, y + d, z], [cx0 + 16, y + d, z]], '#191b2f', 9.5);
      out += pline([[cx0 + 2, y + d, z + 2], [cx0 + 9, y + d, z + 2]], '#747d8c', 1.6);
      out += pline(
        [[cx0 + 12, y + d, z - 2], [cx0 + 14.5, y + d, z - 2]],
        (r + c) % 2 === 0 ? mint : '#0077b6',
        2.4,
        (r + c) % 3 === 0 ? ' class="led-a"' : ''
      );
    }
  }
  out += roofVents(x, y, w, d, 7 + h, 8);
  return out;
});

// 11. Load Balancer & Reverse Proxy API Gateway (Far East)
const apiGateway = makeNode('apiGateway', 402, -32, 64, 54, 8, 56, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x, y, w, d, 7, 22, ['#d4dee5', '#454c61', '#6a7489']);
  out += pline([[x + 6, y + d, 18], [x + w - 6, y + d, 18]], '#1c1e33', 6);
  out += pline([[x + 9, y + d, 18], [x + 28, y + d, 18]], mint, 2.5, ' class="led-a"');
  out += block(x + 6, y + 6, w - 12, d - 12, 29, 18, ['#e2eaed', '#3b4156', '#646e83']);
  out += pline([[x + 11, y + d - 6, 38], [x + w - 11, y + d - 6, 38]], '#1c1e33', 4.8);
  out += pline([[x + w - 20, y + d - 6, 38], [x + w - 13, y + d - 6, 38]], mint, 2.5, ' class="led-b"');
  out += roofVents(x + 6, y + 6, w - 12, d - 12, 47, 5);
  return out;
});

// 12. Edge IoT & Field Telemetry Gateway (South-West Foreground)
const edgeGateway = makeNode('edgeGateway', -134, 276, 78, 60, 8, 70, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x + 2, y + 4, 46, 46, 7, 25, ['#d2dde4', '#42485d', '#677287']);
  out += pline([[x + 8, y + 50, 19.5], [x + 42, y + 50, 19.5]], '#1c1e33', 6);
  out += pline([[x + 34, y + 50, 19.5], [x + 40, y + 50, 19.5]], mint, 2.6, ' class="led-a"');
  const a1 = p(x + 14, y + 16, 32);
  const a2 = p(x + 14, y + 16, 66);
  const b1 = p(x + 34, y + 16, 32);
  const b2 = p(x + 34, y + 16, 60);
  out += `<line x1="${a1[0]}" y1="${a1[1]}" x2="${a2[0]}" y2="${a2[1]}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
  out += `<line x1="${b1[0]}" y1="${b1[1]}" x2="${b2[0]}" y2="${b2[1]}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
  out += `<circle cx="${a2[0]}" cy="${a2[1]}" r="3" fill="#0077b6" stroke="${ink}" stroke-width="1"/>`;
  out += `<circle cx="${b2[0]}" cy="${b2[1]}" r="2.6" fill="${mint}" stroke="${ink}" stroke-width="1"/>`;
  out += `<ellipse cx="${a2[0]}" cy="${a2[1]}" rx="12" ry="6" fill="none" stroke="#0077b6" stroke-width="1.35" class="sig-1"/>`;
  out += `<ellipse cx="${a2[0]}" cy="${a2[1]}" rx="22" ry="11" fill="none" stroke="#0077b6" stroke-width="1.15" class="sig-2"/>`;
  out += block(x + 54, y + 12, 20, 38, 7, 16, ['#e2eaec', '#565e73', '#788296']);
  out += pline([[x + 58, y + 50, 15], [x + 70, y + 50, 15]], '#00b4d8', 2.5);
  return out;
});

// 13. NOC & DevSecOps Dual-Monitor Workstation (South Foreground)
const nocWorkstation = makeNode('nocWorkstation', 78, 278, 108, 80, 9, 72, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x + 12, y + 12, 82, 34, 7, 4);
  out += block(x + 16, y + 18, 12, 9, 11, 18);
  out += block(x + 6, y + 19, 36, 5, 26, 32, ['#e4e8ec', '#282d49', '#747c89']);
  out += poly([[x + 9, y + 24, 29], [x + 39, y + 24, 29], [x + 39, y + 24, 55], [x + 9, y + 24, 55]], '#21253c');
  const logWidths = [22, 15, 25, 18, 12];
  for (let i = 0; i < logWidths.length; i++) {
    const lz = 50 - i * 4.5;
    out += pline([[x + 12, y + 24, lz], [x + 12 + logWidths[i], y + 24, lz]], i === 0 ? mint : '#48cae4', 1.8, i === 2 ? ' class="led-a"' : '');
  }
  out += block(x + 62, y + 20, 14, 10, 11, 21);
  out += block(x + 44, y + 21, 56, 6, 28, 42, ['#e4e8ec', '#282d49', '#747c89']);
  out += poly([[x + 48, y + 27, 32], [x + 96, y + 27, 32], [x + 96, y + 27, 66], [x + 48, y + 27, 66]], '#aebdcd');
  const barHeights = [12, 19, 10, 23, 15, 26, 17];
  for (let i = 0; i < barHeights.length; i++) {
    const bx = x + 53 + i * 6.3;
    const cls = i % 2 === 0 ? ' class="bar-a"' : ' class="bar-b"';
    out += pline([[bx, y + 27, 36], [bx, y + 27, 36 + barHeights[i]]], '#384469', 3.1, cls);
  }
  out += block(x + 26, y + 51, 48, 18, 7, 3.5);
  out += block(x + 78, y + 53, 14, 15, 7, 3);
  return out;
});

// 14. Client Web & Mobile Application Platform (South-East Foreground)
const appPlatform = makeNode('appPlatform', 318, 200, 88, 70, 8, 74, (x, y, w, d, pad) => {
  let out = plinth(x, y, w, d, pad);
  out += block(x + 8, y + 10, 56, 36, 7, 6, ['#e5ebec', '#565d71', '#788294']);
  out += block(x + 29, y + 20, 14, 10, 13, 18);
  out += block(x + 4, y + 22, 66, 6, 28, 44, ['#e4e8ec', '#282d49', '#747c89']);
  out += poly([[x + 8, y + 28, 32], [x + 66, y + 28, 32], [x + 66, y + 28, 68], [x + 8, y + 28, 68]], '#d6e1e9');
  out += poly([[x + 10, y + 28, 61], [x + 64, y + 28, 61], [x + 64, y + 28, 66], [x + 10, y + 28, 66]], '#475477');
  out += poly([[x + 10, y + 28, 35], [x + 23, y + 28, 35], [x + 23, y + 28, 58], [x + 10, y + 28, 58]], '#9dacc2');
  out += poly([[x + 26, y + 28, 48], [x + 64, y + 28, 48], [x + 64, y + 28, 58], [x + 26, y + 28, 58]], '#b5c3d4');
  out += pline([[x + 29, y + 28, 53], [x + 54, y + 28, 53]], '#2f395e', 2.4, ' class="led-b"');
  out += poly([[x + 26, y + 28, 35], [x + 44, y + 28, 35], [x + 44, y + 28, 45], [x + 26, y + 28, 45]], '#b5c3d4');
  out += poly([[x + 47, y + 28, 35], [x + 64, y + 28, 35], [x + 64, y + 28, 45], [x + 47, y + 28, 45]], '#9dacc2');
  out += block(x + 64, y + 41, 18, 22, 7, 4, ['#d6d9db', '#8a949c', '#707d85']);
  out += block(x + 66, y + 45, 14, 4, 11, 22, ['#e4e8ec', '#282d49', '#747c89']);
  out += poly([[x + 68, y + 49, 14], [x + 78, y + 49, 14], [x + 78, y + 49, 30], [x + 68, y + 49, 30]], '#aebdcd');
  return out;
});

const allNodes = [
  wanRouter,
  haDatabase,
  authRack,
  computePods,
  bladeChassis,
  firewallCluster,
  cacheBroker,
  coreHub,
  switchStack,
  sanStorage,
  apiGateway,
  edgeGateway,
  nocWorkstation,
  appPlatform
];

const N = Object.fromEntries(allNodes.map((n) => [n.name, [n.cx, n.cy]]));

function orthoL([x1, y1], [x2, y2], xFirst = true) {
  return xFirst ? [[x1, y1], [x2, y1], [x2, y2]] : [[x1, y1], [x1, y2], [x2, y2]];
}

function orthoMidX([x1, y1], [x2, y2], mx) {
  return [[x1, y1], [mx, y1], [mx, y2], [x2, y2]];
}

function orthoMidY([x1, y1], [x2, y2], my) {
  return [[x1, y1], [x1, my], [x2, my], [x2, y2]];
}

const routes = [
  // External Fiber Backbone Ingress into WAN Router & Perimeter Firewall
  { pts: [[N.wanRouter[0] - 58, N.wanRouter[1]], N.wanRouter], dur: '3.0s', del: '-0.4s', dual: true },
  { pts: [[N.firewallCluster[0], N.firewallCluster[1] + 64], N.firewallCluster], dur: '3.2s', del: '-1.1s', dual: false },
  // North Backbone: WAN Router <-> Blade Chassis <-> Core Hub
  { pts: orthoL(N.wanRouter, N.bladeChassis, false), dur: '3.8s', del: '0s', dual: true },
  { pts: orthoL(N.bladeChassis, N.coreHub, true), dur: '4.1s', del: '-0.8s', dual: true },
  // Identity & Security Ring: WAN Router <-> Auth Rack <-> Firewall <-> Switch Stack
  { pts: orthoL(N.wanRouter, N.authRack, true), dur: '3.6s', del: '-1.3s', dual: false },
  { pts: orthoL(N.authRack, N.firewallCluster, false), dur: '3.9s', del: '-0.4s', dual: true },
  { pts: orthoL(N.firewallCluster, N.switchStack, false), dur: '4.3s', del: '-1.9s', dual: true },
  // West LAN Trunk: Auth Rack <-> Blade Chassis & Core Hub <-> Switch Stack <-> Edge Gateway
  { pts: orthoL(N.authRack, N.bladeChassis, true), dur: '3.4s', del: '-2.1s', dual: false },
  { pts: orthoMidX(N.coreHub, N.switchStack, -84), dur: '4.5s', del: '-0.6s', dual: true },
  { pts: orthoL(N.switchStack, N.edgeGateway, true), dur: '4.0s', del: '-1.5s', dual: true },
  // Database & Compute Fabric: WAN <-> HA DB <-> Core Hub & Compute Pods <-> Cache Broker
  { pts: orthoL(N.wanRouter, N.haDatabase, true), dur: '4.2s', del: '-2.4s', dual: false },
  { pts: orthoMidY(N.coreHub, N.haDatabase, -142), dur: '4.6s', del: '-0.3s', dual: true },
  { pts: orthoL(N.haDatabase, N.computePods, true), dur: '4.0s', del: '-1.7s', dual: true },
  { pts: orthoL(N.computePods, N.cacheBroker, false), dur: '3.5s', del: '-0.9s', dual: true },
  { pts: orthoL(N.coreHub, N.cacheBroker, true), dur: '3.7s', del: '-2.0s', dual: true },
  // Storage & API Delivery Tier: Cache Broker <-> SAN Storage <-> API Gateway <-> App Platform
  { pts: orthoL(N.cacheBroker, N.sanStorage, true), dur: '3.6s', del: '-1.1s', dual: true },
  { pts: orthoL(N.coreHub, N.sanStorage, true), dur: '4.2s', del: '-0.5s', dual: true },
  { pts: orthoL(N.computePods, N.apiGateway, true), dur: '4.4s', del: '-2.6s', dual: false },
  { pts: orthoL(N.sanStorage, N.apiGateway, true), dur: '3.8s', del: '-1.4s', dual: true },
  { pts: orthoL(N.apiGateway, N.appPlatform, false), dur: '4.1s', del: '-0.7s', dual: true },
  // South Operations & Observability Bus: Core Hub <-> NOC <-> Edge Gateway & App Platform
  { pts: orthoL(N.coreHub, N.nocWorkstation, true), dur: '4.0s', del: '-0.2s', dual: true },
  { pts: orthoL(N.edgeGateway, N.nocWorkstation, true), dur: '4.3s', del: '-1.8s', dual: false },
  { pts: orthoL(N.sanStorage, N.appPlatform, true), dur: '4.1s', del: '-2.2s', dual: false },
  { pts: orthoL(N.nocWorkstation, N.appPlatform, true), dur: '4.5s', del: '-1.0s', dual: true }
];

// Automatically place repeater junction pads ONLY on genuine exposed route elbow vertices
function isOutsideAllPlinths(jx, jy, margin = 15) {
  for (const n of allNodes) {
    if (
      jx >= n.x - n.pad - margin &&
      jx <= n.x + n.w + n.pad + margin &&
      jy >= n.y - n.pad - margin &&
      jy <= n.y + n.d + n.pad + margin
    ) {
      return false;
    }
  }
  return true;
}

function collectJunctions() {
  const seen = new Map();
  for (const r of routes) {
    for (let i = 1; i < r.pts.length - 1; i++) {
      const [jx, jy] = r.pts[i];
      if (!isOutsideAllPlinths(jx, jy, 15)) continue;
      // Deduplicate nearby elbows within 14 units
      let merged = false;
      for (const [kx, ky] of seen.values()) {
        if (Math.hypot(jx - kx, jy - ky) < 16) {
          merged = true;
          break;
        }
      }
      if (!merged) seen.set(`${jx},${jy}`, [jx, jy]);
    }
  }
  return [...seen.values()];
}

const junctions = collectJunctions();

function renderJunctions() {
  return junctions
    .map(([jx, jy]) => {
      let s = block(jx - 7, jy - 7, 14, 14, 0, 3.4, ['#e7ebef', '#9aa6b0', '#85919c']);
      const c = p(jx, jy, 3.8);
      s += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="3.8" ry="2" fill="#0077b6" stroke="${ink}" stroke-width="0.85"/>`;
      return s;
    })
    .join('');
}

function renderRoutes() {
  let baseLines = '';
  let animPackets = '';

  routes.forEach((r) => {
    const offsets = r.dual ? [-3.5, 3.5] : [0];
    offsets.forEach((off, k) => {
      const shifted = r.pts.map(([x, y]) => [x + off, y + off]);
      const d = dPath(shifted);
      baseLines += `<path d="${d}" fill="none" stroke="#8d9aab" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      const cls = k === 0 ? 'pkt-fwd' : 'pkt-rev';
      const stroke = k === 0 ? '#00b4d8' : '#0077b6';
      // 4 packets per pathLength=100 (5.5 + 19.5 = 25, 4 * 25 = 100 -> seamless loop!)
      animPackets += `<path d="${d}" pathLength="100" fill="none" stroke="${stroke}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5.5 19.5" class="${cls}" style="--dur:${r.dur};--del:${r.del}"/>`;
      animPackets += `<path d="${d}" pathLength="100" fill="none" stroke="#90e0ef" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5 22.5" class="${cls}" style="--dur:${r.dur};--del:${r.del}"/>`;
    });
  });

  return baseLines + animPackets;
}

function computeTightViewBox() {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const n of allNodes) {
    minX = Math.min(minX, n.bbox.xMin);
    maxX = Math.max(maxX, n.bbox.xMax);
    minY = Math.min(minY, n.bbox.yMin);
    maxY = Math.max(maxY, n.bbox.yMax);
  }
  for (const r of routes) {
    for (const [rx, ry] of r.pts) {
      const [sx, sy] = p(rx, ry, 0);
      minX = Math.min(minX, sx - 6);
      maxX = Math.max(maxX, sx + 6);
      minY = Math.min(minY, sy - 6);
      maxY = Math.max(maxY, sy + 6);
    }
  }
  const padX = 24;
  const padY = 22;
  const vx = Math.floor(minX - padX);
  const vy = Math.floor(minY - padY);
  const vw = Math.ceil(maxX - minX + padX * 2);
  const vh = Math.ceil(maxY - minY + padY * 2);
  return { vx, vy, vw, vh };
}

const { vx, vy, vw, vh } = computeTightViewBox();
console.log(`Tight viewBox: "${vx} ${vy} ${vw} ${vh}" | Junctions placed on real elbows: ${junctions.length}`);

function buildSvg() {
  const sorted = [...allNodes].sort((a, b) => a.depth - b.depth);
  const mcx = +(vx + vw / 2).toFixed(1);
  const mcy = +(vy + vh / 2).toFixed(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}" role="img" aria-labelledby="infra-title infra-desc">
  <title id="infra-title">Topologi Infrastruktur TI Terhubung</title>
  <desc id="infra-desc">Ilustrasi isometrik 14 komponen infrastruktur TI yang saling terhubung: router fiber WAN, direktori identitas, firewall perimeter, sasis server blade, klaster database HA, pod kontainer, message broker, klaster server inti dan UPS, switch L3, penyimpanan SAN NVMe, API gateway, gateway IoT edge, konsol NOC, dan aplikasi klien.</desc>
  <style>
    .pkt-fwd {
      animation: flowFwd var(--dur, 4.2s) linear infinite;
      animation-delay: var(--del, 0s);
    }
    .pkt-rev {
      animation: flowRev var(--dur, 4.6s) linear infinite;
      animation-delay: var(--del, 0s);
    }
    .led-a {
      animation: blinkLed 3.0s ease-in-out infinite;
    }
    .led-b {
      animation: blinkLed 4.2s ease-in-out infinite -1.6s;
    }
    .bar-a {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: barPulse 3.4s ease-in-out infinite;
    }
    .bar-b {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: barPulse 4.0s ease-in-out infinite -1.8s;
    }
    .sig-1 {
      transform-box: fill-box;
      transform-origin: center;
      animation: sigPing 3.2s ease-out infinite;
    }
    .sig-2 {
      transform-box: fill-box;
      transform-origin: center;
      animation: sigPing 3.2s ease-out infinite -1.6s;
    }
    @keyframes flowFwd {
      from { stroke-dashoffset: 100; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes flowRev {
      from { stroke-dashoffset: 0; }
      to { stroke-dashoffset: 100; }
    }
    @keyframes blinkLed {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
    @keyframes barPulse {
      0%, 100% { transform: scaleY(1); }
      50% { transform: scaleY(0.7); }
    }
    @keyframes sigPing {
      0% { opacity: 0.8; transform: scale(0.55); }
      100% { opacity: 0; transform: scale(1.3); }
    }
    @media (prefers-reduced-motion: reduce) {
      .pkt-fwd, .pkt-rev, .led-a, .led-b, .bar-a, .bar-b, .sig-1, .sig-2 {
        animation: none !important;
      }
      .sig-2 { opacity: 0.35; }
    }
  </style>
  <defs>
    <pattern id="dot" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="11" cy="11" r="0.95" fill="#b4b8ac"/>
    </pattern>
    <radialGradient id="fade">
      <stop offset="52%" stop-color="white"/>
      <stop offset="100%" stop-color="black"/>
    </radialGradient>
    <mask id="m">
      <ellipse cx="${mcx}" cy="${mcy}" rx="${Math.round(vw * 0.48)}" ry="${Math.round(vh * 0.48)}" fill="url(#fade)"/>
    </mask>
  </defs>
  <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${paper}"/>
  <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#dot)" mask="url(#m)"/>
  <g id="wiring-bus">${renderRoutes()}</g>
  <g id="wiring-junctions">${renderJunctions()}</g>
  <g id="infra-nodes">${sorted.map((n) => n.svg).join('')}</g>
</svg>`;
}

const svgContent = buildSvg();
const svgPath = path.join(__dirname, 'network.svg');
fs.writeFileSync(svgPath, svgContent + '\n', 'utf8');

const htmlContent = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>PT PHI Integrasi | Studi Hero Infrastruktur TI</title>
  <meta name="description" content="PT PHI Integrasi merancang jaringan, mengelola klaster server dan database HA, serta membangun aplikasi yang menghubungkan perangkat lapangan dengan sistem operasional.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #f7f5ee;
      color: #03045e;
      font: 17px/1.6 "IBM Plex Sans", system-ui, -apple-system, sans-serif;
      overflow-x: hidden;
    }
    header, main {
      max-width: 1440px;
      margin: auto;
      padding: 0 clamp(20px, 4.5vw, 68px);
    }
    header .bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 20px 0;
      border-bottom: 1px solid #c7d3dc;
    }
    header .brand {
      font-weight: 600;
      letter-spacing: -0.015em;
      font-size: 16px;
    }
    header nav {
      display: flex;
      gap: 24px;
      font-size: 14px;
      color: #4a5a75;
    }
    header nav a {
      color: inherit;
      text-decoration: none;
    }
    header nav a:hover {
      color: #03045e;
    }
    main {
      display: grid;
      grid-template-columns: minmax(0, 3.7fr) minmax(0, 6.3fr);
      align-items: center;
      gap: clamp(24px, 3vw, 48px);
      min-height: calc(100vh - 70px);
      padding-top: 28px;
      padding-bottom: 40px;
    }
    h1 {
      font-size: clamp(38px, 4.4vw, 68px);
      line-height: 1.04;
      letter-spacing: -0.035em;
      font-weight: 600;
      margin: 0;
      text-wrap: balance;
    }
    p.lead {
      max-width: 43ch;
      color: #4a5a75;
      margin: 22px 0 30px;
      text-wrap: pretty;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px 22px;
    }
    a.cta {
      display: inline-block;
      background: #0077b6;
      color: #ffffff;
      padding: 13px 22px;
      font-weight: 500;
      font-size: 15.5px;
      text-decoration: none;
      border-radius: 4px;
      transition: background-color 0.15s ease;
    }
    a.cta:hover {
      background: #023e8a;
    }
    a.secondary {
      color: #03045e;
      font-size: 15px;
      font-weight: 500;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: #8d9aab;
    }
    a.secondary:hover {
      text-decoration-color: #03045e;
    }
    figure {
      margin: 0;
      min-width: 0;
    }
    figure svg {
      display: block;
      width: 100%;
      height: auto;
    }
    figcaption {
      font: 13px/1.55 "IBM Plex Mono", ui-monospace, monospace;
      color: #4a5a75;
      border-top: 1px solid #c7d3dc;
      padding-top: 12px;
      margin-top: 8px;
    }
    @media (max-width: 920px) {
      main {
        grid-template-columns: 1fr;
        align-content: start;
        gap: 28px;
        min-height: auto;
        padding-top: 32px;
      }
      header nav {
        display: none;
      }
    }
  </style>
</head>
<body>
  <header>
    <div class="bar">
      <div class="brand">PT PHI Integrasi</div>
      <nav aria-label="Navigasi utama">
        <a href="#kapabilitas">Kapabilitas</a>
        <a href="#portofolio">Portofolio</a>
        <a href="#haki">HAKI &amp; Riset</a>
        <a href="mailto:harrynurbudyana@gmail.com">Kontak</a>
      </nav>
    </div>
  </header>
  <main>
    <section>
      <h1>Dari jaringan hingga aplikasi.</h1>
      <p class="lead">Kami merancang jaringan, mengelola klaster server dan database, serta membangun aplikasi yang menghubungkan perangkat lapangan dengan sistem operasional Anda.</p>
      <div class="actions">
        <a class="cta" href="mailto:harrynurbudyana@gmail.com">Diskusikan kebutuhan sistem</a>
        <a class="secondary" href="#portofolio">Lihat rekam jejak teknis</a>
      </div>
    </section>
    <figure>
      ${svgContent}
      <figcaption>Topologi terhubung: router fiber &amp; firewall perimeter, sasis blade &amp; klaster server inti, database HA &amp; penyimpanan SAN, pod kontainer &amp; API gateway, gateway IoT lapangan, hingga konsol NOC &amp; aplikasi klien.</figcaption>
    </figure>
  </main>
</body>
</html>
`;

const htmlPath = path.join(__dirname, 'index.html');
fs.writeFileSync(htmlPath, htmlContent, 'utf8');
console.log('Generated', svgPath, fs.statSync(svgPath).size, 'bytes & updated', htmlPath);
