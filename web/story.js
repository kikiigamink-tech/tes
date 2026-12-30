import { rig, cam, film, A, titikKartu } from './director.js';
import { MALAM, lampuMuka } from './lighting.js';
import D from './data.js';
import { ANDY, PAKRT } from './pemeran.js';
export const TOTAL = D.TOTAL;
const GILANG = { skin: '#c98a5e', shoe: '#1b1820', pant: '#3d4a2a', cloth: '#5f7d3c', bx: 'jaketK', h1: 'topiPet', hb: 'topiPetB', topi: '#3d4a2a', hat: 'none', hair: '#2a2230', expr: 'xSiap', L: 'down', R: 'down', seed: 3 };
const q = (v) => Math.round(v * 100) / 100;
const mulut = (k, f) => +D.MOUTH[k][Math.max(0, Math.min(D.TOTAL - 1, f))] / 4;
const orang = (s, f, tok, k, p, hadap, o = {}) => { const op = mulut(k, f), br = o.back; const pose = { expr: o.expr || tok.expr || 'ramah', ...(br ? {} : { facing: q(hadap * 1.5), look: q(hadap * 1.5) }), ...(op > 0.1 ? { open: op } : {}), headTilt: q(2 * Math.sin(s * 1.3 + p[0]) + (op > 0.5 ? 2 : 0)), ...o }; return rig(s, tok, pose, p, 1, { yaw: o.yaw ?? (br ? q(-hadap * 0.25) : q(hadap * 0.55)) }); };
const lampu = { ...MALAM, kx: 1.15, titik: [lampuMuka(0, -6, 2.4, 9), { c: '#ffc878', i: 5, p: [0, 2.0, -7.6], d: 7 }] };
const IN = 'L';
// ---------- gerak tangan (rig membuang L/R, jadi letak tangan ditulis sebagai tL/tR) ----------
const HORMAT = { tL: [352, 350, 1, 195, 505] };
const PEGANG_HP = (layar, o = {}) => ({ tR: [566, 596, 1, 168, 668], hr: 'hpW', layar, ...o });
const T = (f) => f / 30, ss = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const lerpP = (a, b, t) => a.map((v, i) => (i === 2 ? b[2] : Math.round((v + (b[i] - v) * t) * 10) / 10));
/** ketukan: tangan mundur lalu memukul tepat di waktu SFX (8.45, 9.00, 9.55) */
const KETUK = [8.45, 9.0, 9.55];
const tangKetuk = (s) => { let k = 0; for (const t of KETUK) { const d = s - t; if (d > -0.28 && d <= 0) k = d < -0.09 ? ss((d + 0.28) / 0.19) : ss(-d / 0.09); } return [Math.round(292 + 88 * k), 505, 1, 170, 615]; };
const KENA = (s) => KETUK.some((t) => s >= t && s < t + 0.16);
/** semak: goyang saat gemeresik (77.83) dan ranting patah (78.43) */
const goyang = (s) => { let g = 0; for (const [t, a, d] of [[77.83, 0.07, 0.55], [78.43, 0.12, 0.6], [79.6, 0.14, 0.7]]) if (s >= t && s < t + d) g += a * Math.sin((s - t) * 42) * (1 - (s - t) / d); return g; };
const E = { ngantuk: 'xNgantuk', bingung: 'xBingung', hormat: 'xSiap', curiga: 'xCuriga', santai: 'smile_closed', bentak: 'xBentak', marah: 'xMarah', kesal: 'stern', kaget: 'xKaget', malu: 'xMalu', panik: 'xKaget', bangga: 'grin', siap: 'xSiap', nyala: 'grin' };
const gantung = (s) => A('gantung', { on: s >= 147.12 || s < 100, colok: s >= 147.12 || s < 126 }, [0.1, 1.0, -8.0], { blob: false });
function adegan(kam, st, f, s, u) {
  const a = [-0.62, 0, -6], g = [0.62, 0, -6];
  const An = (p = a, h = 0.85, o = {}) => orang(s, f, ANDY, 'A', p, h, o);
  const Gi = (p = g, h = -0.85, o = {}) => orang(s, f, GILANG, 'G', p, h, o);
  const Rt = (p, h = -0.7, o = {}) => orang(s, f, PAKRT, 'R', p, h, o);
  const ex = E[st] ? { expr: E[st] } : {};
  const hormat = st === 'hormat' || st === 'siap' ? HORMAT : {};
  const gz = (p0, p1, look, fov = 40) => cam([p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u, p0[2] + (p1[2] - p0[2]) * u], look, fov);
  const semak = (x, z, sk = 1) => { const g = goyang(s); return A('semak', {}, [x + g, 0, z], { s: sk * (1 + Math.abs(g) * 0.5), roll: Math.round(g * 60) / 100, order: 5 }); };
  const RT_MUNCUL = 79.6, naik = ss((s - RT_MUNCUL) / 0.6), rtSemak = () => Rt([1.9, -1.15 * (1 - naik), -5.5], -0.85, { expr: 'xCuriga' });
  const meja = () => [gantung(s)];
  const sidang = (o = {}) => [An([-1.15, 0, -5.9], 0.8, { nd: 8, ...o.a }), Rt([-0.55, 0, -6.75], o.rh ?? -0.3, { nd: 6, ...o.r }), Gi([1.1, 0, -5.9], -0.8, { nd: 8, ...o.g }), ...meja(o.on)];
  switch (kam) {
    case 'BUKA1': return { cam: gz([2.4, 2.7, 2.2], [2.3, 2.3, 0.4], [-0.2, 1.4, -7.8], 43), act: [] };
    case 'BUKA2': return { cam: gz([2.3, 2.3, 0.4], [2.2, 1.9, -1.6], [-0.2, 1.25, -7.7], 42), act: [] };
    case 'LANGIT': return { cam: gz([0.5, 7, 9], [0.3, 4.2, 4], [-1, 1.2, -12], 46), act: [] };
    case 'ATAS': return { cam: gz([-2.6, 2.6, -2.6], [-1.6, 2.1, -3.6], [0.1, 1.1, -8], 40), act: [gantung(s)] };
    case 'WIDE3': { const j = ss(u / 0.9); return { cam: gz([2.2, 1.9, -1.6], [1.5, 1.7, -2.8], [-0.2, 1.1, -7.6], 42), act: [Gi([1.0 - 0.8 * j, 0, -4.6 - 3.0 * j], -0.9, j < 1 ? { step: q(s * 7) } : {}), semak(1.9, -5.15)] }; }
    case 'PINTU': { const kena = KENA(s), m = ss((s - 9.8) / 0.5); return { cam: gz([0.9, 1.55, -4.0], [0.65, 1.5, -4.0], [0.1, 1.15, -7.4], 42), act: [Gi([0.2 + 0.42 * m, 0, -7.75 + 1.75 * m], -0.9, { tL: s < 9.8 ? tangKetuk(s) : lerpP(tangKetuk(9.8), [396, 712, 0, 98, 640], ss((s - 9.8) / 0.3)), yaw: 0, ...(m > 0 && m < 1 ? { step: q(s * 7) } : {}) }), ...(kena ? [A('tokTok', {}, [-0.27, 0.67, -7.68], { atas: 1, blob: false, shadow: false, s: 1 })] : [])] }; }
    case 'WIDE': return { cam: gz([0.2, 1.5, -0.8], [0.2, 1.45, -1.6], [0, 1, -6], 38), act: [An(a, 0.9, ex), Gi(g, -0.9)] };
    case 'SAMPING': return { cam: gz([1.7, 1.45, -2.7], [1.35, 1.42, -2.9], [st === 'hp' ? 0.22 : 0, 1.05, -6], st === 'hp' ? 43 : 40), act: [An(a, 0.95, ex), Gi(g, -0.95, st === 'hp' ? PEGANG_HP('wa') : {})] };
    case 'OTS_A': return { cam: gz([0.1, 1.55, -2.6], [0.15, 1.52, -2.9], [0.28, 1.12, -6], 34), act: [An(a, 0.95), Gi(g, -0.95, st === 'hp' ? PEGANG_HP('wa') : hormat)] };
    case 'OTS_G': return { cam: gz([-0.1, 1.55, -2.6], [-0.15, 1.52, -2.9], [-0.28, 1.12, -6], 34), act: [An(a, 0.95, ex), Gi(g, -0.95)] };
    case 'OTS_RT': return { cam: gz([0.2, 1.6, -1.2], [0.3, 1.58, -1.5], [1.7, 1, -5.4], 34), act: [Rt([1.9, 0, -5.5], -0.8, { expr: 'xCuriga' }), semak(1.9, -5.15)] };
    case 'CU_A': return { cam: gz([0.55, 1.5, -3.7], [0.4, 1.5, -4], [-0.5, 1.28, -6], 30), act: [An(a, 0.9, { ...ex, ...(st === 'ngantuk' ? { nd: 8, headTilt: 7 } : {}) })] };
    case 'CU_G': return { cam: gz([-0.55, 1.5, -3.7], [-0.4, 1.5, -4], [0.5, 1.28, -6], 30), act: [Gi(g, -0.9, { ...hormat })] };
    case 'DEKAT_A': return { cam: gz([0.3, 1.35, -4.2], [0.15, 1.33, -4.5], [-0.6, 1.3, -6], 30), shake: u < 0.3 ? 0.012 : 0, act: [An(a, 0.85, { ...ex, tR: [640, 560, 1, 185, 650] })] };
    case 'DEKAT_G': return { cam: gz([-0.3, 1.35, -4.2], [-0.15, 1.33, -4.5], [0.6, 1.3, -6], 30), act: [Gi(g, -0.85, { ...ex }), ...(st === 'bentak' ? [An(a, 0.9, { expr: 'xKaget' })] : [])] };
    case 'KOSONG': return { cam: gz([0.4, 2.1, -2.4], [0.7, 1.9, -3], [0.9, 0.7, -6], 36), act: [An(a, 0.9, { ...ex, nd: 6 }), Gi(g, -0.9)] };
    case 'SEMAK': return { cam: gz([0.3, 1.5, -1.0], [1.1, 1.4, -2.2], [1.8, 0.95, -5.4], 34), act: st === 'rustle' ? [semak(1.9, -5.15)] : [rtSemak(), semak(1.9, -5.15)] };
    case 'SIDANG_W': return { cam: gz([1.1, 2.2, -0.3], [0.7, 2, -0.8], [0, 0.9, -6.5], 50), act: sidang({ on: st === 'nyala', r: st === 'hpRT' ? { tR: [640, 590, 1, 185, 660], expr: 'ramah' } : {}, g: st === 'hpRT' ? PEGANG_HP('wa') : {} }) };
    case 'SIDANG_B': return { cam: gz([-1.3, 2, -0.7], [-0.9, 1.9, -0.9], [0, 0.9, -6.5], 50), act: sidang({ on: st === 'nyala', rh: 0.5 }) };
    case 'CU_RT': return { cam: gz([-0.9, 1.45, -3.9], [-0.7, 1.45, -4.2], [-0.5, 1.18, -6.75], 30), act: sidang({ rh: -0.85, r: { expr: st === 'malu' ? 'jaim' : 'murka', nd: st === 'malu' ? 16 : 3 } }) };
    case 'CU_A2': return { cam: gz([0.6, 1.5, -3.8], [0.45, 1.48, -4.1], [-1.0, 1.2, -5.9], 30), act: sidang({ a: { ...ex, nd: st === 'pelan' ? 14 : 0 } }) };
    case 'CU_G2': if (st === 'siap') { const h = s >= 149.78 && s < 150.3 ? Math.sin((s - 149.78) / 0.52 * Math.PI) * 0.12 : 0; return { cam: gz([-0.6, 1.5, -3.8], [-0.45, 1.48, -4.1], [0.95, 1.28, -6], 32), act: sidang({ on: true, g: { expr: s >= 149.78 ? 'smile' : 'fokus', ...HORMAT } }).map((c, i) => (i === 2 ? { ...c, p: [c.p[0], h, c.p[2]] } : c)) }; }
      return { cam: gz([-0.6, 1.5, -3.8], [-0.45, 1.48, -4.1], [0.95, 1.2, -5.9], 30), act: sidang({ on: st === 'siap', g: { ...ex, ...hormat, ...(st === 'gagal' ? { ...PEGANG_HP(s < 135.79 ? 'ketik' : 'gagal', { huruf: Math.max(0, Math.min(5, Math.floor((s - 134.89) / 0.14) + 1)) }), expr: s < 135.79 ? 'fokus' : 'nervous', ...(s >= 134.89 && s < 135.6 ? { tL: [520, 610 + ((s - 134.89) % 0.14 < 0.07 ? 0 : 22), 1, 150, 675] } : { tL: [396, 712, 0, 98, 640] }) } : {}) } }) };
    case 'BISIK': { const d = ss((s - 119.9) / 0.35), tulis = s >= 121.43, w = tulis ? Math.sin(s * 30) : 0; return { cam: gz([0.3, 1.65, -0.8], [0.15, 1.6, -1.2], [-0.1, 1.0, -6.4], 44), act: [An([-1.15 + 0.14 * d, 0, -6.6], 0.95, { ba: q(9 * d), headTilt: q(10 * d), tR: lerpP([604, 712, 0, 98, 640], [612, 505, 1, 200, 615], d), expr: 'smile' }), Rt([-0.45, 0, -6.8], -0.9, { headTilt: q(-12 * d) }), Gi([0.3, 0, -5.8], 0.7, { expr: 'xCuriga', tR: [Math.round(600 + 25 * w), 610, 1, 185, 650], hr: 'pena' }), A('pengumuman', { n: Math.min(2, Math.max(0, Math.floor((s - 119.5) / 0.7))) }, [0.92, 0, -6.05], { s: 0.9 })] }; }
    case 'PAPAN': return { cam: gz([0.15, 1.45, -2.0], [0.1, 1.4, -2.4], [0.05, 0.95, -5.9], 42), act: [Gi([-0.55, 0, -5.85], 0.5, { expr: 'grin', tR: [650, 560, 1, 195, 640], hr: 'pena' }), A('pengumuman', { n: 3 }, [0.3, 0, -5.9]), gantung(s)] };
    case 'PAPAN2': return { cam: gz([0, 1.5, -2.0], [0, 1.45, -2.3], [0, 0.98, -5.9], 45), act: [An([-0.65, 0, -5.8], 0.9, { expr: 'xKaget' }), A('pengumuman', { n: 3 }, [0.35, 0, -6.05])] };
    case 'COLOK': { const nyolok = st === 'nyala', k = nyolok ? ss((s - 146.0) / 1.12) : 0, on = s >= 147.12, H = lerpP([290, 770, 1, 165, 720], [318, 713, 1, 165, 700], k); return { cam: gz([-0.35, 1.55, -4.7], [-0.25, 1.5, -5.0], [0.45, 1.25, -8], 36), act: [gantung(s), Rt([0.74, 0.57, -7.92], -1, { tL: H, ...(on ? {} : { hl: 'steker' }), expr: on ? 'smile' : 'jaim', yaw: 0 })] }; }
    case 'PULANG': return { cam: gz([0, 1.6, -2], [0, 1.6, -2.4], [-1.8, 1, -10], 40), act: [Rt([-2.2, 0, -7 - u * 4], 0, { back: true, yaw: 0, step: q(s * 6) }), gantung(s)] };
    case 'PATROLI': { const x = -0.65 + 0.7 * u; return { cam: gz([0.1, 1.6, -1.2], [0.3, 1.55, -1.6], [0.15, 1.0, -6.4], 42), act: [Gi([x, 0, -5.4], 0.9, { expr: 'xCuriga', tR: [612, 640, 1, 180, 665], hr: 'senter', step: q(s * 5) }), gantung(s)] }; }
    case 'MANDI': { const lepas = 172.68, jatuh = Math.max(0, Math.min(1, (s - lepas) / (173.02 - lepas))), pegang = s < lepas; return { cam: gz([1.6, 1.4, -3.0], [1.3, 1.3, -3.4], [-0.05, 0.75, -6], 42), act: [An([-0.4, 0, -6], 0.9, { expr: 'ramah', ...(pegang ? { tR: [640, 640, 1, 180, 660], hr: 'gayungT' } : { tR: [604, 712, 0, 98, 640] }), nd: u > 0.3 ? 14 : 4 }), ...(pegang ? [] : [A('gayung', {}, [-0.08, q(0.62 * (1 - jatuh * jatuh)), -5.8], { order: 6, roll: q(s >= 173.02 ? 0.12 * Math.sin((s - 173.02) * 30) * Math.exp(-(s - 173.02) * 7) : -0.5 * jatuh) })])] }; }
  }
}
const ST = D.SH.map((x) => [x[0], x[1]]), N = {};
const RUMAH = new Set(['s0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's17', 's18', 's19', 's20', 's21', 's22', 's23', 's24', 's25', 's26', 's27', 's28', 's29', 's30', 's53']);
const gx = (p) => [p[0] + 100, p[1], p[2]];
const lampuR = { ...lampu, titik: [lampuMuka(100, -6, 2.4, 9), { c: '#ffc878', i: 9, p: [99.4, 2.5, -7.4], d: 8 }] };
D.SH.forEach(([id, a, kam0, st], i) => { const kam = ({ s0: 'BUKA1', s1: 'BUKA2', s40: 'PAPAN', s41: 'PAPAN2' })[id] || kam0; const b = i + 1 < D.SH.length ? D.SH[i + 1][1] : D.TOTAL; N[id] = (f, l, s) => {
  const u = q(Math.max(0, Math.min(1, l / Math.max(1, b - a)))), d = adegan(kam, st, f, s, u), r = RUMAH.has(id);
  if (s >= 61.15 && s < 61.5) d.shake = 0.03 * (1 - (s - 61.15) / 0.35); // scratch
  const pintu = id === 's2' ? 0 : s < 9.8 ? 0 : 1.75 * ss((s - 9.8) / 0.45);
  const o = { foc: kam === 'ATAS' ? [-3.4, 1, -12] : [0, 1, -6], ap: /CU|DEKAT/.test(kam) ? 0.0009 : 0.0004, sh: [0, 0, -7], world: { malam: 1, pintuAndy: pintu }, light: lampu, hand: 0.5, ...d };
  if (!r) return o;
  return { ...o, foc: gx(o.foc), sh: gx(o.sh), light: lampuR, cam: { ...o.cam, pos: gx(o.cam.pos), look: gx(o.cam.look) }, act: o.act.map((c) => ({ ...c, p: gx(c.p) })) };
}; });
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR: {}, N, lain: { THUMB: () => N.s22(D.SH[22][1] + 20, 20, (D.SH[22][1] + 20) / 30) } });
