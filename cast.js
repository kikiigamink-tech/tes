// cast.js: kostum warga dari skill stickman-3d-video, digambar dengan gaya Animasi 2.5D. Mesin tidak diubah.
const GELAP = (c, k = 0.72) => mul(c, [k, k, k + 0.08]);
const SK = '#d99a6c';
/** kaos kutang putih berlis biru tua: cloth = warna kulit supaya lengannya telanjang */
HOOK.kutangW = (p, x, o) => { const q = [[x - 74, 500], [x - 44, 500], ...curve([x - 40, 540], [x, 612], [x + 40, 540], 10), [x + 44, 500], [x + 74, 500], ...curve([x + 72, 560], [x + 82, 610], [x + 150, 630], 8), [x + 160, 830], [x - 160, 830], ...curve([x - 150, 630], [x - 82, 610], [x - 72, 560], 8)];
  p.poly(q, '#f7f6f2', 9); p.stroke(curve([x - 40, 540], [x, 612], [x + 40, 540], 10), 9, '#1f2a55'); };
const krahV = (p, x, c) => { for (const s of [-1, 1]) p.poly([[x, 558], [x + s * 56, 522], [x + s * 50, 582]], c, 7); };
HOOK.kaosK = (p, x, o) => { p.stroke(curve([x - 44, 530], [x, 584], [x + 44, 530], 10), 12, GELAP(o.cloth)); };
HOOK.training = (p, x, o) => { for (const y of [654, 678]) p.stroke([[x - 130, y], [x + 130, y]], 10, '#f6f4ee'); if (o.back) return; p.stroke([[x, 530], [x, 760]], 11, '#f6f4ee'); p.stroke([[x - 40, 532], [x, 560], [x + 40, 532]], 15, GELAP(o.cloth)); };
HOOK.poloK = (p, x, o) => { if (o.back) return; p.stroke([[x, 558], [x, 650]], 6, GELAP(o.cloth, 0.6)); for (const y of [590, 626]) p.dot(x + 12, y, 6, '#8a8578'); krahV(p, x, '#ffffff'); };
HOOK.kemejaK = (p, x, o) => { if (o.back) return; p.stroke([[x, 556], [x, 750]], 6, GELAP(o.cloth, 0.6)); for (let i = 0; i < 4; i++) p.dot(x + 13, 590 + i * 38, 7, '#f3f0e8'); p.poly(rrect(x + 26, 606, x + 68, 650, 6), null, 6); krahV(p, x, mix(o.cloth, '#ffffff', 0.35)); };
HOOK.batikBulat = (p, x, o) => { for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) p.arc(x + i * 38 + (j % 2) * 19, 552 + j * 40, 12, 12, 0, 360, 6, '#f0b83c'); if (!o.back) krahV(p, x, '#9c5a2c'); };
HOOK.batikDaun = (p, x, o) => { for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) p.ell(x + i * 36 + (j % 2) * 18, 552 + j * 40, 9, 15, o.motif || '#e2b253', 0, 0, 360, 35); if (!o.back) krahV(p, x, GELAP(o.cloth)); };
HOOK.jaketK = (p, x, o) => { if (o.back) return; p.poly([[x - 42, 520], [x + 42, 520], [x + 18, 770], [x - 18, 770]], '#f0ede4', 8); krahV(p, x, GELAP(o.cloth)); };
HOOK.kokoK = (p, x, o) => { if (o.back) return; p.stroke([[x, 536], [x, 676]], 24, '#4f9a6a'); p.stroke([[x - 40, 540], [x + 40, 540]], 20, '#4f9a6a'); };
HOOK.garisK = (p, x, o) => { for (let i = 0; i < 6; i++) p.stroke([[x - 140, 566 + i * 38], [x + 140, 566 + i * 38]], 14, o.lis || '#fff6dc'); };
/** sarung diselempang (kostum ronda), di atas motif baju */
HOOK.selempang = (p, x, o) => { if (o.dasar) HOOK[o.dasar](p, x, o); const [a, b] = o.sarong; const A_ = [x - 95, 548], B_ = [x + 100, 728]; p.stroke([A_, B_], 66); p.stroke([A_, B_], 50, a); p.stroke([[A_[0] + 8, A_[1] - 8], [B_[0] + 8, B_[1] - 8]], 8, b); p.stroke([[A_[0] - 8, A_[1] + 8], [B_[0] - 8, B_[1] + 8]], 8, b); };

// ---------- kepala ----------
HOOK.lentik = (p, x, hc) => { for (const s of [-1, 1]) { p.stroke([[x + s * 56, hc + 14], [x + s * 74, hc + 2]], 7); p.stroke([[x + s * 60, hc + 26], [x + s * 80, hc + 21]], 6); } }; HOOK.lentik.atas = 2;
HOOK.kacaBulat = (p, x, hc) => { for (const s of [-1, 1]) p.arc(x + s * 35, hc + 26, 32, 32, 0, 360, 8, '#3a2a22'); p.stroke([[x - 4, hc + 22], [x + 4, hc + 22]], 8, '#3a2a22'); }; HOOK.kacaBulat.atas = 2;
/** ikat kepala / bandana di atas rambut */
HOOK.ikatK = (p, x, hc, o) => { HOOK.rambut(p, x, hc, o); const C = o.ikatC || '#d8312b', q = [...curve([x - 116, hc - 62], [x, hc - 112], [x + 116, hc - 62], 12), ...curve([x + 118, hc - 30], [x, hc - 76], [x - 118, hc - 30], 12)]; p.poly(q, C, 9); for (const d of [-60, 0, 60]) p.dot(x + d, hc - 76 + Math.abs(d) * 0.22, 6, '#fff'); p.poly([[x + 108, hc - 52], [x + 158, hc - 74], [x + 146, hc - 44], [x + 162, hc - 16]], C, 8); };
HOOK.caping = (p, x, hc) => { const q = [[x, hc - 190], [x + 185, hc - 48], ...curve([x + 185, hc - 48], [x, hc - 14], [x - 185, hc - 48], 14)]; p.gradFill(q, '#e8c982', '#a8813f', DEF_LIGHT); p.clip(q, () => { for (let i = -5; i <= 5; i++) p.stroke([[x, hc - 190], [x + i * 40, hc - 20]], 5, 'rgba(90,60,20,.45)'); }); p.poly(q, null, 12); };
HOOK.kupluk = (p, x, hc, o) => { const C = o.kuplukC || '#37405a', q = [...curve([x - 122, hc - 36], [x - 128, hc - 176], [x, hc - 172], 12), ...curve([x, hc - 172], [x + 128, hc - 176], [x + 122, hc - 36], 12), ...curve([x + 122, hc - 36], [x, hc - 72], [x - 122, hc - 36], 10)]; p.gradFill(q, C, GELAP(C), DEF_LIGHT); p.poly(q, null, 12); p.stroke(curve([x - 120, hc - 62], [x, hc - 102], [x + 120, hc - 62], 12), 8); for (const e of [-1, 1]) telinga(p, x, hc, e, o); };

/** pocong: kain krem bernoda, ikatan di ubun-ubun, wajah abu-abu, mata merah. o.mood: smile | scared */
export const pocongKu = (p, o = {}) => { const x = 500, K = '#f1ebdd', D = '#bfb29b', takut = o.mood === 'scared';
  const badan = [...curve([x - 60, 962], [x - 80, 900], [x - 62, 880], 6), ...curve([x - 62, 880], [x - 150, 700], [x - 135, 560], 10), [x - 90, 500], [x + 90, 500], ...curve([x + 135, 560], [x + 150, 700], [x + 62, 880], 10), ...curve([x + 62, 880], [x + 80, 900], [x + 60, 962], 6)];
  p.gradFill(badan, K, D, DEF_LIGHT); p.clip(badan, () => { for (const [a, b, r] of [[-70, 620, 30], [60, 700, 44], [-30, 800, 26], [80, 580, 18]]) p.ell(x + a, b, r, r * 0.7, 'rgba(150,135,105,.55)', 0); for (const s of [-1, 1]) p.stroke(curve([x + s * 135, 570], [x, 700], [x - s * 100, 790], 10), 7, D); }); p.poly(badan, null, 13);
  p.stroke(curve([x - 66, 884], [x, 896], [x + 66, 884], 8), 22, '#d8cfbc');
  const simpul = [[x, 280], ...curve([x - 40, 230], [x - 95, 130], [x - 20, 165], 8), [x, 120], ...curve([x + 30, 170], [x + 95, 135], [x + 38, 232], 8)]; p.gradFill(simpul, K, D, DEF_LIGHT); p.poly(simpul, null, 11); p.stroke([[x - 40, 268], [x + 40, 268]], 22, '#d8cfbc');
  const tudung = ellPts(x, 420, 150, 166, 0, 360); p.gradFill(tudung, K, D, DEF_LIGHT); p.poly(tudung, null, 13);
  p.ell(x, 432, 100, 122, '#b9bdbd', 11);
  for (const s of [-1, 1]) { p.ell(x + s * 42, 406, 31, 28, '#141015', 0); p.dot(x + s * 42, 406, takut ? 17 : 14, takut ? '#fff' : '#e21f26'); p.dot(x + s * 42, 406, 7, takut ? '#c81820' : '#8d0a10'); p.stroke([[x + s * 76, 368], [x + s * 16, takut ? 352 : 378]], 9); }
  p.poly(rrect(x - 18, 450, x + 18, 463, 3), '#f4f1e8', 5);
  const mulut = takut ? ellPts(x, 505, 26, 30, 0, 360) : [...curve([x - 46, 488], [x, 502], [x + 46, 486], 8), ...curve([x + 46, 486], [x, 548], [x - 46, 488], 10)]; p.poly(mulut, '#22080c', 8); p.clip(mulut, () => { for (let i = -3; i <= 3; i++) p.poly(rrect(x + i * 14 - 6, 480, x + i * 14 + 5, 503, 2), '#e9e0bd', 0); });
  p.ell(x, 281, 26, 12, '#d8cfbc', 8);
};

export const semak = (p) => { const b = [[300, 870, 130], [500, 800, 175], [700, 860, 140], [390, 780, 110], [610, 770, 105], [200, 915, 85], [810, 915, 90], [500, 900, 170]]; for (const [x, y, r] of b) p.ell(x, y, r, r * 0.85, '#2f6b3a', 11); for (const [x, y, r] of b) p.ell(x, y, r * 0.88, r * 0.72, '#35783f', 0); for (let i = 0; i < 46; i++) p.ell(220 + (i * 137) % 580, 740 + (i * 71) % 200, 22, 11, i % 2 ? '#58a057' : '#285c33', 0); };
export const meja = (p, o = {}) => { for (const x of [380, 620]) p.poly(rrect(x - 14, 800, x + 14, 975, 5), '#7a4a28', 10); p.poly(rrect(330, 770, 670, 815, 10), '#a87048', 11); for (const x of [450, 550]) p.stroke([[x, 700], [x + (x < 500 ? -26 : 26), 610]], 16, '#23202b'); p.poly(rrect(420, 690, 580, 770, 16), '#34313f', 11); p.dot(470, 732, 15, o.on ? '#3dff7a' : '#ff3b30'); for (const x of [510, 540]) p.dot(x, 732, 8, o.on ? '#3dff7a' : '#5a5666'); };
export const colok = (p, o = {}) => { p.stroke([[520, 930], [360, 960], [200, 900]], 20, '#1f1c26'); p.poly(rrect(500, 885, 700, 970, 16), '#f1ead8', 11); for (const x of [550, 640]) p.dot(x, 927, 16, '#35313f'); const d = o.on ? 0 : -110; p.poly(rrect(522, 830 + d, 578, 895 + d, 10), '#2b2833', 10); p.stroke([[550, 832 + d], [560, 760 + d], [470, 760]], 18, '#1f1c26'); };
export const hp = (p) => { p.poly(rrect(455, 850, 545, 975, 14), '#23202b', 10); p.poly(rrect(466, 864, 534, 955, 6), '#8fe0a0', 0); };
export const gayung = (p) => { p.poly([[420, 860], [580, 860], [555, 970], [445, 970]], '#e0503f', 12); p.ell(500, 860, 80, 24, '#ff7a66', 11); p.stroke([[578, 880], [720, 835]], 30, '#c43c2e'); };
for (const n of Object.keys(FACE)) if (!n.endsWith('_') && !FACE[n + '_']) FACE[n + '_'] = { ...FACE[n], mouth: '-' };
