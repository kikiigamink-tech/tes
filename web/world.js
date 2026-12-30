// world.js: kampung tepi sungai dari skill stickman (alun-alun tanah, warung, pos ronda, gerobak, jembatan, sawah),
// dibangun ulang dengan alat dan tekstur Animasi 2.5D. Alun-alun di sekitar z -8, sungai z -19..-25.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { kendaraan, kelapa } from './world-sets.js';
export { muatTekstur };
export function bangun(scene) { const A = alat(scene); kendaraan(A); desa(A); rumahAndy(A); return A.selesai(); }
function rumahAndy(A) {
  const { THREE, S, G, add, bx, cy, sp, gab, papan, pl, semak, rumput, lantai, pohon, jendela, tiap } = A, X = 100;
  lantai(X - 30, X + 30, -40, 20, S('rumput', '#b8c49a', 1, { ns: 1.3 }), 2.6, -0.03);
  lantai(X - 3.2, X + 3.2, -9, -6.4, S('paving', '#f0e2d2', 0.8), 1.4, 0.004); lantai(X - 0.9, X + 0.9, -6.4, 4, S('tanah', '#f2d9ae', 1, { ns: 1.1 }), 2.4, 0.006);
  const g = G(X, 0, -8.15), wl = S('plester', '#a9d0c2', 0.92, { ns: 0.9 }), ky = S('kayu', '#b87a52', 0.75), putih = S('kayu', '#f0e0c8', 0.8), gt = S('genteng', '#ffffff', 0.9, { ns: 1.3 });
  // tembok depan, disisakan lubang pintu di x -1.15 .. -0.15
  add(bx(2.05, 2.9, 0.2, 2), wl, -2.175, 1.45, -0.1, g); add(bx(3.35, 2.9, 0.2, 2), wl, 1.525, 1.45, -0.1, g); add(bx(1.0, 0.7, 0.2, 1), wl, -0.65, 2.55, -0.1, g);
  add(bx(1.0, 2.2, 0.05, 1), new THREE.MeshStandardMaterial({ color: '#5a3a20', emissive: '#c98a40', emissiveIntensity: 0.45 }), -0.65, 1.1, -0.62, g);
  for (const s of [-1, 1]) add(bx(0.08, 2.24, 0.1, 1), putih, -0.65 + s * 0.54, 1.12, 0.02, g); add(bx(1.16, 0.09, 0.1, 1), putih, -0.65, 2.24, 0.02, g);
  jendela(g, 1.35, 1.45, 0.02, 1.25, 1.05);
  add(bx(6.9, 0.12, 2.3, 1.7), gt, 0, 3.0, 0.7, g, [0.2, 0, 0]); add(bx(6.9, 0.1, 2.4, 1.7), gt, 0, 3.55, -0.9, g, [0.45, 0, 0]);
  for (const s of [-1, 1]) add(bx(0.13, 2.75, 0.13, 1, 0.02), putih, s * 2.55, 1.37, 1.45, g);
  gab(g);
  add(pl(0.95, 0.27), papan('RUMAH ANDY', 640, 180, '#2f5f8a', '#fff3d6', 88), X - 0.65, 2.52, -8.03);
  const h = G(X - 1.15, 0, -8.1); add(bx(1.0, 2.18, 0.07, 1.2), ky, 0.5, 1.09, 0, h).userData.lepas = 1; for (const y of [0.6, 1.6]) add(bx(0.66, 0.66, 0.03, 1, 0.01), S('kayu', '#a87048', 0.75), 0.5, y, 0.05, h).userData.lepas = 1; add(sp(0.04, 12), S('', '#e8c050', 0.3, { m: 0.8 }), 0.86, 1.05, 0.09, h).userData.lepas = 1;
  tiap((s) => { h.rotation.y = s.pintuAndy || 0; });
  // semak halaman depan dan tanaman
  for (const [x, z, s, k] of [[2.75, -7.5, 0.85, 3], [1.15, -7.85, 0.6, 5], [3.3, -6.3, 0.9, 7], [-2.3, -7.6, 0.55, 4], [-3.1, -6.2, 0.8, 9], [1.3, -5.75, 0.75, 11], [2.6, -5.7, 0.95, 12], [2.0, -6.1, 0.9, 13], [3.1, -5.1, 0.8, 14]]) semak(X + x, z, s, k);
  { const L = []; for (let i = 0; i < 90; i++) L.push([X + (i % 2 ? 1 : -1) * (1.3 + (i % 13) * 0.22), -6.2 + (i % 17) * 0.45, 0.12 + (i % 5) * 0.04]); rumput(L); }
  for (const [x, z, s, k] of [[-5.5, -10, 1.2, 3], [5.6, -10.5, 1.3, 5], [-3.5, -13, 1.1, 2], [3.8, -13.5, 1.2, 8]]) pohon(X + x, z, s, k);
}
function desa(A) {
  const { THREE: T3, PI, rnd, W, S, G, add, bx, cy, sp, tor, prof, gab, papan, pl, pohon, semak, rumput, lantai, jendela, tiang, kabel, tiap } = A;
  const rmp = S('rumput', '#c8cfa6', 1, { ns: 1.3 }), tnh = S('tanah', '#f2d9ae', 1, { ns: 1.1 }), batu = S('beton', '#b4ada0', 0.95), ky = S('kayu', '#d8a878', 0.75), kyT = S('kayu', '#a87048', 0.75), lamp = new THREE.MeshStandardMaterial({ color: '#fff0d0', emissive: '#ffc06a', emissiveIntensity: 0 });
  lantai(-60, 60, -19, 25, rmp, 2.6, -0.03); lantai(-60, 60, -150, -25, rmp, 2.6, -0.03);
  lantai(-4.6, 4.6, -15, 2, tnh, 2.4, 0); lantai(-1.1, 1.1, -19, 20, tnh, 2.4, 0.004); lantai(-1.1, 1.1, -34, -25, tnh, 2.4, 0.004);
  { const g = G(); for (let i = 0; i < 160; i++) { const r = 0.025 + rnd(i) * 0.035; add(sp(r, 10), batu, (rnd(i, 2) - 0.5) * 9, r * 0.25, -15 + rnd(i, 3) * 19, g).scale.y = 0.4; } gab(g); }
  // sungai + batu tepi + jembatan kayu
  lantai(-60, 60, -25, -19, new THREE.MeshStandardMaterial({ color: '#2a8a90', roughness: 0.08, metalness: 0.35, envMapIntensity: 1.6 }), 3, -0.012);
  { const g = G(); for (const z of [-19, -25]) for (let x = -20; x < 20; x += 0.55) { if (Math.abs(x) < 1.4) continue; const r = 0.22 + rnd(x * 7 + z) * 0.16; add(sp(r, 16), batu, x, 0.02, z + (rnd(x, 2) - 0.5) * 0.3, g).scale.y = 0.6; } gab(g); }
  { const g = G(), Y = (u) => 0.1 + Math.sin(u * PI) * 0.45; for (let i = 0; i < 24; i++) add(bx(2.3, 0.09, 0.27, 1, 0.02), i % 2 ? ky : kyT, 0, Y(i / 23), -18.6 - i * 0.296, g);
    for (const s of [-1.12, 1.12]) for (let i = 0; i <= 6; i++) { const u = i / 6, z = -18.7 - u * 6.6; add(bx(0.1, 0.8, 0.1, 1, 0.02), kyT, s, Y(u) + 0.4, z, g); if (i < 6) { const v = (i + 1) / 6; add(bx(0.08, 0.08, 1.14, 1, 0.02), ky, s, (Y(u) + Y(v)) / 2 + 0.78, z - 0.55, g, [Math.atan2(Y(v) - Y(u), 1.1), 0, 0]); } } gab(g); }
  // rumah bergenteng di kiri, kanan, dan seberang sungai
  const CAT = ['#f0d9a8', '#9fd3c4', '#f2b29a', '#bcc8ee', '#f4e493', '#e9e4d6'];
  const rumah = (x, z, ry, i) => { const g = G(x, 0, z); g.rotation.y = ry; const w = 4.4, d = 3.8, h = 2.6, wl = S('plester', CAT[i % 6], 0.92, { ns: 0.9 }), gt = S('genteng', '#ffffff', 0.9, { ns: 1.3 });
    add(bx(w, h, d, 3), wl, 0, h / 2, -d / 2, g); add(bx(w + 0.04, 0.4, 0.05, 2), batu, 0, 0.2, 0.02, g); add(prof([[-d, h], [0, h], [-d / 2, h + 1]], w - 0.1, 0, [], 3), wl, 0, 0, 0, g);
    for (const s of [-1, 1]) add(bx(w + 0.8, 0.1, 2.45, 1.7), gt, 0, h + 0.46, -d / 2 + s * 1.05, g, [s * 0.44, 0, 0]); add(cy(0.09, 0.09, w + 0.8, 12), S('genteng', '#d08a6a', 0.9), 0, h + 1.01, -d / 2, g, [0, 0, PI / 2]);
    add(bx(0.95, 2.05, 0.08, 1.2), kyT, -w * 0.22, 1.02, 0.04, g); add(sp(0.035, 12), S('', '#e8c050', 0.3, { m: 0.8 }), -w * 0.22 + 0.32, 1.05, 0.11, g); jendela(g, w * 0.22, 1.45, 0.02, 1.2, 1.0); gab(g);
    const l = add(sp(0.09, 32), lamp, 0.2, 2.2, 0.25, g); l.castShadow = false; };
  [[-6.6, -3, PI / 2], [-6.6, -10, PI / 2], [6.8, -4, -PI / 2], [6.8, -11.5, -PI / 2], [-8.5, -30, 0.35], [-3.6, -34, 0.05], [3.8, -32, -0.1], [9, -30, -0.4], [-6.8, 5, PI / 2], [6.8, 5, -PI / 2]].forEach(([x, z, r], i) => rumah(x, z, r, i));
  // warung bu siti
  { const g = G(3.6, 0, -13.2); g.rotation.y = -0.6; const biru = S('kayu', '#4fa0a8', 0.8), krem = S('plester', '#d9c79a', 0.95);
    add(bx(2.4, 0.9, 0.8, 1.2, 0.02), biru, 0, 0.45, 0, g); add(bx(2.6, 0.09, 1, 1.2, 0.02), kyT, 0, 0.94, 0.05, g); add(bx(2.4, 2.1, 0.1, 2), krem, 0, 1.05, -0.9, g);
    for (const s of [-1.2, 1.2]) { add(bx(0.09, 2.3, 0.09, 1, 0.02), kyT, s, 1.15, 0.45, g); add(bx(0.1, 2.1, 1.3, 2), krem, s, 1.05, -0.25, g); }
    add(bx(2.9, 0.07, 1.9, 1.4), S('seng', '#b8c0c6', 0.5, { m: 0.5 }), 0, 2.36, -0.2, g, [0.14, 0, 0]); for (let i = 0; i < 9; i++) add(bx(0.29, 0.2, 0.04), S('', i % 2 ? '#e8483c' : '#f5efe2', 0.8), -1.16 + i * 0.29, 2.14, 0.74, g);
    const C = ['#e8483c', '#f2b52a', '#3fa35b', '#3a6fd0', '#f06a9b']; for (const y of [1.3, 1.72]) { add(bx(2.2, 0.05, 0.25, 1), kyT, 0, y, -0.72, g); for (let i = 0; i < 13; i++) add(cy(0.06, 0.06, 0.24, 16), S('', C[(i + (y > 1.5)) % 5], 0.35), -1 + i * 0.167, y + 0.15, -0.72, g); }
    for (let i = 0; i < 5; i++) { add(sp(0.09, 16), S('', C[i], 0.5), -0.9 + i * 0.45, 1.07, 0.15, g); add(cy(0.12, 0.12, 0.26, 24), S('', '#cfe6ee', 0.1, { tr: 0.45 }), -0.9 + i * 0.45, 1.12, 0.15, g); } gab(g);
    add(pl(1.9, 0.44), papan('WARUNG BU SITI', 640, 148, '#ffe39a', '#8a2318', 68), 0, 2.58, 0.78, g); }
  // pos ronda
  { const g = G(0, 0, -8.0); for (const a of [-0.9, 0.9]) for (const b of [-0.7, 0.7]) add(cy(0.055, 0.06, 2.25, 16), ky, a, 1.12, b, g); add(bx(2, 0.1, 1.6, 1.2, 0.02), ky, 0, 0.52, 0, g); for (const y of [0.85, 1.12]) add(bx(1.9, 0.12, 0.06, 1, 0.02), kyT, 0, y, -0.7, g);
    for (const s of [-1, 1]) add(bx(2.5, 0.07, 1.2, 1.4), S('genteng', '#ffffff', 0.9), 0, 2.45, s * 0.5, g, [s * 0.42, 0, 0]); add(cy(0.11, 0.11, 0.6, 20), kyT, 0.75, 1.5, 0.75, g); gab(g); add(pl(1.3, 0.3), papan('POS RONDA', 520, 120, '#1f6b46', '#ffffff', 72), 0, 2.05, 0.8, g); }
  // gerobak bakso dan es cendol
  const gerobak = (x, z, ry, nama, warna) => { const g = G(x, 0, z); g.rotation.y = ry; add(bx(1.5, 0.7, 0.75, 1.2, 0.03), S('kayu', warna, 0.7), 0, 0.75, 0, g); add(bx(1.6, 0.07, 0.85, 1, 0.02), S('', '#f1ead8', 0.6), 0, 1.13, 0, g); add(bx(0.75, 0.5, 0.6, 1, 0.02), S('', '#bfe4ee', 0.08, { tr: 0.4 }), -0.3, 1.43, 0, g);
    for (const s of [-0.7, 0.7]) for (const b of [-0.36, 0.36]) add(bx(0.05, 1, 0.05, 1, 0.01), kyT, s, 1.6, b, g); add(bx(1.75, 0.09, 1, 1, 0.03), S('', '#d8423a', 0.6), 0, 2.14, 0, g); add(cy(0.17, 0.14, 0.24, 32), S('', '#aab0b8', 0.3, { m: 0.85 }), 0.42, 1.28, 0, g); for (const s of [-0.5, 0.5]) add(tor(0.26, 0.045), S('', '#1b1820', 0.8), s, 0.3, 0.43, g); gab(g); add(pl(1.25, 0.34), papan(nama, 500, 136, '#fff1c4', '#a3231a', 80), 0, 0.8, 0.39, g); };
  gerobak(3.4, -7.2, -1.0, 'BAKSO', '#4fb08a'); gerobak(-3.6, -6.4, 1.0, 'ES CENDOL', '#5a9ad0');
  // bangku, jemuran, pot, pagar bambu
  { const g = G(); for (let k = 0; k < 3; k++) add(bx(0.42, 0.06, 1.5, 1.2, 0.02), ky, -3.9 + k * 0.001, 0.44, -9 + k * 0.001, g); for (const s of [-0.65, 0.65]) add(bx(0.36, 0.44, 0.08, 1), kyT, -3.9, 0.22, -9 + s, g);
    for (const s of [-1, 1]) add(cy(0.035, 0.045, 1.8, 12), kyT, -5 + s * 1.1, 0.9, -15.6, g); add(cy(0.006, 0.006, 2.2, 6), S('', '#e8e4d8'), -5, 1.72, -15.6, g, [0, 0, PI / 2]); ['#f4f2ec', '#e0503f', '#3f7fc4', '#f2b52a', '#4a9a62'].forEach((c, i) => add(pl(0.32, 0.45 + rnd(i) * 0.25), S('plester', c, 0.95, { ds: 1 }), -5.8 + i * 0.4, 1.42, -15.6, g));
    for (const s of [-4.2, 4.2]) for (let x = -1.6; x < 1.6; x += 0.16) add(cy(0.028, 0.028, 0.62, 10), S('kayu', '#e8c884'), s + x, 0.33, -17.4, g);
    for (let i = 0; i < 30; i++) add(cy(0.16, 0.11, 0.28, 18), S('plester', '#c96a44', 0.85), (i % 2 ? 1 : -1) * (4.8 + rnd(i) * 0.6), 0.14, -15 + rnd(i, 2) * 17, g); gab(g); }
  for (let i = 0; i < 30; i++) semak((i % 2 ? 1 : -1) * (4.8 + rnd(i) * 0.6), -15 + rnd(i, 2) * 17, 0.55, i + 2, W, { y: 0.22, bunga: i % 3 === 0 });
  // bendera merah putih melintang
  for (const [z, y] of [[-10, 4.1], [-29, 4.0]]) { const g = G(); for (let i = 1; i < 22; i++) { const u = i / 22, x = -6 + 12 * u, yy = y - Math.sin(u * PI) * 0.35; const f = add(pl(0.26, 0.24), S('', i % 2 ? '#d8312b' : '#f6f4ee', 0.8, { ds: 1 }), x, yy - 0.13, z, g); } gab(g); kabel([-6, y, z], [6, y, z], 0.35); }
  // sawah di kiri-kanan seberang sungai
  { const g = G(), air = new THREE.MeshStandardMaterial({ color: '#7fa58a', roughness: 0.12, metalness: 0.25 }); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const z = -42 - k * 9; add(bx(16, 0.02, 7.6, 3), air, s * 11, 0, z, g); add(bx(16.4, 0.16, 0.5, 1.4, 0.05), tnh, s * 11, 0.03, z + 4.2, g); } gab(g);
    const L = []; for (let i = 0; i < 500; i++) L.push([(i % 2 ? 1 : -1) * (3.5 + rnd(i) * 15), -68 + rnd(i, 2) * 29, 0.22 + rnd(i, 3) * 0.16]); rumput(L); }
  { const L = []; for (let i = 0; i < 260; i++) L.push([(i % 2 ? 1 : -1) * (4.7 + rnd(i, 5) * 7), -18 + rnd(i, 6) * 27, 0.14 + rnd(i, 7) * 0.22]); rumput(L); }
  for (const [x, z, s, k] of [[-8.6, -6, 1.2, 3], [8.8, -7.5, 1.1, 5], [-6, -17, 1.2, 7], [6.2, -17, 1.1, 2], [-9, -27, 1.3, 8], [2.6, -37, 1.4, 4], [-2.4, -40, 1.5, 6], [13, -24, 1.4, 1], [-13, -22, 1.4, 9]]) pohon(x, z, s, k);
  for (const [x, z, s, k] of [[9.5, -18, 1.3, 1], [-10, -13, 1.3, 2], [12, -36, 1.4, 3], [-12, -37, 1.4, 4], [6, -52, 1.3, 5], [-7, -58, 1.4, 6]]) kelapa(A, x, z, s, k);
  const gm = new THREE.MeshStandardMaterial({ color: '#5c8a78', roughness: 1, envMapIntensity: 0.3 }); for (const [x, z, r, h] of [[-30, -135, 62, 30], [42, -148, 74, 25], [-92, -145, 60, 20], [100, -145, 62, 19]]) { const c = add(new THREE.ConeGeometry(r, h, 256, 24), gm, x, h / 2 - 1, z); c.castShadow = false; }
  tiap((s) => { lamp.emissiveIntensity = (s.malam || 0) * 2.2; });
}
