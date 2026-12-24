// Dibuja la portada y las ilustraciones 3D de las unidades (app/ilustraciones/). Uso: node herramientas/dibujos.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const destino = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../app/ilustraciones');
const r = n => Math.round(n * 10) / 10;
const P = (x, y, z = 0) => [160 + (x - y) * .866, 96 + (x + y) * .5 - z];
const pts = a => a.map(p => p.map(r).join(' ')).join('L');
const poli = (a, f, x = '') => `<path d="M${pts(a)}z" fill="${f}" ${x}/>`;
const linea = (a, c, g = 2, x = '') => `<path d="M${pts(a)}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
// Caja: [arriba, izquierda, derecha]
const caja = (x, y, z, w, d, h, [a, i, e], op = '') => `<g ${op}>` +
  poli([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], i) +
  poli([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], e) +
  poli([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], a) + '</g>';
const sombra = (x, y, R) => { const [a, b] = P(x, y, 0); return `<ellipse cx="${r(a)}" cy="${r(b)}" rx="${R}" ry="${R / 2}" fill="#050a24" opacity=".45"/>`; };
const C = { cel: ['#9fe2ff', '#2b9fe0', '#1a76b3'], vio: ['#d3bdff', '#8650e6', '#6433c0'], azu: ['#7fbcf5', '#1f74c4', '#14558f'], osc: ['#2f5673', '#1b3a52', '#122a3d'], cla: ['#f4faff', '#c2d6e6', '#9cb6ca'], ros: ['#ffb3c2', '#e2406a', '#b32349'], tur: ['#7fe8e0', '#17a2a0', '#0f7a7c'], amb: ['#ffe3a0', '#f0ac35', '#c4811a'], ver: ['#a5ebb4', '#36a853', '#25803c'], nar: ['#ffbf9f', '#ea6a33', '#bd4a19'] };
const base = caja(-70, -70, -12, 140, 140, 12, ['#24506e', '#163850', '#0f2a3e']) + linea([P(-60, -60), P(60, -60), P(60, 60), P(-60, 60), P(-60, -60)], '#5fd0ff', 1.2, 'opacity=".45"');
const degrade = '<radialGradient id="luz" cx=".4" cy=".35" r=".7"><stop stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffd960"/><stop offset="1" stop-color="#f0a52a"/></radialGradient>';
// Figura parada con espesor: puntos (u, v) en el plano x–z
const parada = (f, x, y, z, esp, [a, i, e]) => { let h = ''; const A = f.map(([u, v]) => P(x + u, y, z + v)), B = f.map(([u, v]) => P(x + u, y + esp, z + v)); f.forEach((_, k) => { const m = (k + 1) % f.length; h += poli([A[k], A[m], B[m], B[k]], f[m][0] > f[k][0] ? a : e); }); return h + poli(B, i); };

const cir = (x, y, z, R, f, m = '') => { const [a, b] = P(x, y, z); return `<ellipse cx="${r(a)}" cy="${r(b)}" rx="${R}" ry="${r(R * .58)}" fill="${f}" ${m}/>`; };
// Tapa de costado: polígono en la cara izquierda (plano x–z) de una caja
const cara = (x, y, z, w, h, f, m = '') => poli([P(x, y, z), P(x + w, y, z), P(x + w, y, z + h), P(x, y, z + h)], f, m);
const ventilador = (x, y, z, R) => { let h = cir(x, y, z, R, '#0d2a40') + cir(x, y, z, R * .86, '#1a4a6b'); for (let k = 0; k < 7; k++) { const t = k * 2 * Math.PI / 7, q = t + .55, a = R * .8 / 1.22; h += poli([P(x, y, z), P(x + a * Math.cos(t), y + a * Math.sin(t), z), P(x + a * Math.cos(q), y + a * Math.sin(q), z)], '#8fdcff', 'opacity=".9"'); } return h + cir(x, y, z, R * .26, '#eaf8ff'); };
const monitor = (x, y, w, h, c, p) => sombra(x + w / 2, y + 6, w * .6) + caja(x + w / 2 - 14, y - 6, 0, 28, 24, 4, C.osc) + caja(x + w / 2 - 4, y + 2, 4, 8, 6, 14, C.osc) + caja(x, y, 18, w, 7, h, c) + cara(x + 4, y + 7, 22, w - 8, h - 8, p);

const D = {
  1: () => { // Caja de herramientas
    let h = base + sombra(0, 4, 70) + caja(-56, -28, 0, 112, 56, 38, C.cel) + caja(-60, -32, 38, 120, 64, 7, C.azu);
    h += caja(-50, -22, 45, 100, 44, .1, C.osc);
    h += linea([P(-36, -8, 45), P(-36, -8, 78)], '#dff4ff', 5) + linea([P(-36, -8, 76), P(-36, -8, 104)], '#f0615a', 13);
    h += linea([P(-6, -6, 45), P(-6, -6, 84)], '#c5d9ea', 8) + linea([P(-13, -6, 98), P(-13, -6, 88), P(1, -6, 88), P(1, -6, 98)], '#c5d9ea', 7);
    h += caja(16, -12, 45, 26, 14, 40, C.amb) + cara(20, 2, 66, 18, 14, '#dff6d8') + (() => { const [a, b] = P(29, 2, 55); return `<circle cx="${r(a)}" cy="${r(b)}" r="6" fill="#5a3a06"/>`; })();
    return h + caja(-14, 28, 18, 28, 5, 18, C.cla) + linea([P(-24, 32, 45), P(-24, 32, 58), P(24, 32, 58), P(24, 32, 45)], '#dff4ff', 7);
  },
  2: () => { // PC de escritorio
    let h = base + monitor(-60, -34, 78, 60, C.osc, '#8fe3b0') + linea([P(-50, -27, 60), P(-22, -27, 60)], '#fff', 4) + linea([P(-50, -27, 48), P(-34, -27, 48)], '#fff', 4);
    h += caja(32, -44, 0, 30, 54, 86, C.ver) + cara(37, 10, 68, 20, 5, '#dcffe6') + cara(37, 10, 58, 20, 5, '#dcffe6') + (() => { const [a, b] = P(47, 10, 24); return `<circle cx="${r(a)}" cy="${r(b)}" r="6" fill="#dcffe6"/>`; })();
    return h + caja(-58, 26, 0, 74, 24, 5, C.cla) + [0, 1, 2].map(k => linea([P(-52, 32 + k * 6, 5), P(10, 32 + k * 6, 5)], '#7d95a8', 2.2, 'stroke-dasharray="4 4"')).join('') + caja(30, 34, 0, 14, 20, 6, C.cla);
  },
  3: () => { // Netbook desarmada en capas
    let h = base + sombra(0, 0, 70) + caja(-54, -40, 0, 108, 80, 8, C.osc) + caja(-46, 8, 8, 60, 26, 7, C.amb);
    const g = z => [[-54, 40], [54, 40], [54, -40]].map(([x, y]) => linea([P(x, y, z), P(x, y, z + 28)], '#ffd2bd', 1.6, 'stroke-dasharray="1 5"')).join('');
    h += g(8) + caja(-54, -40, 38, 108, 80, 5, C.ver) + ventilador(-26, -12, 43, 21) + caja(8, -30, 43, 24, 24, 5, C.cla) + caja(4, 8, 43, 40, 12, 4, C.cel) + caja(-46, 20, 43, 30, 12, 4, C.vio);
    h += g(43) + caja(-54, -40, 74, 108, 80, 5, C.nar);
    for (let k = 0; k < 4; k++) h += linea([P(-44, -26 + k * 11, 79), P(44, -26 + k * 11, 79)], '#fff1ea', 6, 'stroke-dasharray="4 8"');
    return h + caja(-16, 20, 79, 32, 14, .1, ['#ffd8c4', '#ffd8c4', '#ffd8c4']);
  },
  4: () => { // Notebook instalando y pendrive
    let h = base + sombra(-8, 0, 66) + caja(-60, -20, 0, 96, 62, 6, C.osc) + caja(-60, -26, 6, 96, 6, 66, C.vio) + cara(-55, -20, 11, 86, 56, '#f1eaff');
    h += cara(-44, -20, 26, 64, 9, '#cdb8f5') + cara(-44, -20, 26, 42, 9, '#6428c9') + linea([P(-44, -20, 54), P(-10, -20, 54)], '#6428c9', 5) + linea([P(-44, -20, 45), P(6, -20, 45)], '#b79be8', 4);
    for (let k = 0; k < 3; k++) h += linea([P(-52, -8 + k * 9, 6), P(28, -8 + k * 9, 6)], '#b9a3ea', 4.5, 'stroke-dasharray="4 6"');
    return h + caja(48, 6, 0, 16, 34, 9, C.cel) + caja(51, -8, 2, 10, 14, 5, C.cla);
  },
  5: () => { // Router y cable con sus ocho hilos
    let h = base + sombra(-14, -20, 54) + caja(-56, -46, 0, 92, 46, 15, C.tur) + [-46, -10, 24].map(x => linea([P(x, -40, 15), P(x, -40, 66)], '#d9fbff', 5)).join('');
    h += [0, 1, 2, 3].map(k => cara(-50 + k * 15, 0, 3, 10, 8, '#07343c')).join('') + [0, 1, 2].map(k => { const [a, b] = P(16 + k * 7, 0, 8); return `<circle cx="${r(a)}" cy="${r(b)}" r="2.6" fill="#c9ffd9"/>`; }).join('');
    h += linea([P(-30, 2, 6), P(-30, 22, 1), P(-30, 44, 1), P(-14, 44, 1)], '#5fc8d8', 9) + caja(-14, 28, 0, 40, 32, 12, C.cla);
    const col = ['#ffb27a', '#f97316', '#9be3b0', '#2f6fed', '#a9c6ff', '#1fa34a', '#d6b195', '#8a4a1c'];
    return h + col.map((c, k) => linea([P(-8, 31 + k * 3.6, 12.2), P(23, 31 + k * 3.6, 12.2)], c, 2.6)).join('');
  },
  6: () => { // Batería y rayo
    let h = base + sombra(-16, 0, 50) + caja(-54, -30, 0, 66, 60, 54, C.osc) + caja(-54, -30, 54, 66, 60, 16, C.amb) + cir(-36, 0, 71, 9, '#e8f3fb') + cir(-36, 0, 77, 9, '#c2d6e6') + cir(-4, 0, 71, 12, '#e8f3fb') + cir(-4, 0, 77, 12, '#b2c9db');
    h += linea([P(-46, 30, 28), P(-34, 30, 28)], '#ffd98a', 5) + linea([P(-8, 30, 28), P(6, 30, 28)], '#ffd98a', 5) + linea([P(-1, 30, 21), P(-1, 30, 35)], '#ffd98a', 5);
    return h + parada([[18, 84], [-8, 38], [8, 38], [-4, 0], [30, 50], [12, 50], [34, 84]], 34, 0, 4, 9, C.amb);
  },
  7: () => { // Circuito: pila, resistencia y lámpara
    const v = (a, c = '#ffb3c2') => linea(a.map(([x, y]) => P(x, y, 1)), c, 4); let h = base + v([[-48, 40], [-48, -44], [44, -44], [44, 40], [-48, 40]]);
    h += sombra(-2, -44, 24) + caja(-22, -52, 0, 40, 16, 16, C.amb) + [['#c8261f', -14], ['#7d42d8', -4], ['#7a3a12', 6]].map(([c, x]) => cara(x, -36, 0, 5, 16, c) + poli([P(x, -52, 16), P(x + 5, -52, 16), P(x + 5, -36, 16), P(x, -36, 16)], c)).join('');
    h += caja(-62, -16, 0, 26, 36, 20, C.osc) + caja(-62, 4, 0, 26, 16, 20.2, C.ros);
    h += sombra(22, 40, 26) + caja(8, 28, 0, 26, 24, 14, C.cla); const [a, b] = P(20, 40, 44);
    return h + `<circle cx="${r(a)}" cy="${r(b)}" r="36" fill="#ffe28a" opacity=".28"/><circle cx="${r(a)}" cy="${r(b)}" r="23" fill="url(#luz)"/><path d="M${r(a - 8)} ${r(b + 14)}v-12l5 5 4-7 4 7 5-5v12" fill="none" stroke="#a65b00" stroke-width="2.4" stroke-linejoin="round"/>`;
  },
  8: () => { // Placa Arduino y semáforo
    let h = base + sombra(-10, 8, 60) + caja(-60, -26, 2, 84, 64, 5, C.tur) + caja(-66, -18, 7, 22, 18, 13, C.cla) + caja(-62, 14, 7, 20, 14, 12, C.osc) + caja(-20, 10, 7, 36, 12, 6, C.osc) + caja(-28, -24, 7, 48, 5, 7, C.osc) + caja(-14, 30, 7, 34, 5, 7, C.osc);
    h += linea([P(-6, -22, 14), P(6, -50, 4), P(48, -50, 4)], '#f5a4e4', 3.4) + linea([P(12, -22, 14), P(24, -42, 4), P(48, -42, 4)], '#8fdcff', 3.4);
    h += caja(38, -56, 0, 26, 24, 96, C.osc); return h + [['#ff6b6b', 78], ['#ffd34d', 52], ['#5fe08a', 26]].map(([c, z]) => { const [a, b] = P(51, -32, z - 6); return `<circle cx="${r(a)}" cy="${r(b)}" r="13" fill="${c}" opacity=".3"/><circle cx="${r(a)}" cy="${r(b)}" r="9" fill="${c}"/>`; }).join('');
  }
};
// Portada: una computadora que se abre en capas, con flotación suave.
function portada() {
  const capa = (n, h) => `<g class="c${n}">${h}</g>`;
  const guia = (a, b) => [[-70, 70], [70, 70], [70, -70]].map(([x, y]) => linea([P(x, y, a), P(x, y, b)], '#58b9ef', 1.6, 'stroke-dasharray="1 7" opacity=".9"')).join('');
  let piso = `<ellipse cx="160" cy="112" rx="150" ry="74" fill="#58b9ef" opacity=".16"/>` + caja(-76, -76, -6, 152, 152, 12, C.osc) + linea([P(-66, -66, 6), P(66, -66, 6), P(66, 66, 6), P(-66, 66, 6), P(-66, -66, 6)], '#6fd3ff', 1.6, 'opacity=".7"');
  piso += caja(-60, 14, 6, 58, 46, 26, C.cla) + ventilador(-31, 37, 32, 18) + caja(16, -58, 6, 44, 56, 12, C.azu) + caja(22, -52, 18, 32, 44, .1, ['#bfe6ff', '#bfe6ff', '#bfe6ff']) + caja(18, 26, 6, 40, 30, 12, C.tur);
  let placa = caja(-76, -76, 0, 152, 152, 6, C.tur); const t = a => linea(a.map(([x, y]) => P(x, y, 6)), '#b5fff2', 1.8, 'opacity=".75"');
  placa += t([[-10, -40], [50, -40]]) + t([[-10, -30], [34, -30], [34, -6]]) + t([[-40, 4], [-40, 40], [-14, 40]]) + t([[-26, 4], [-26, 28], [2, 28]]) + t([[-66, -24], [-54, -24]]) + t([[60, 20], [60, 60], [30, 60]]) + t([[-60, 60], [-30, 60]]);
  placa += [36, 48, 60].map(x => caja(x, -66, 6, 6, 66, 24, C.cel)).join('') + caja(-60, -56, 6, 58, 58, 7, C.osc) + caja(-52, -48, 13, 42, 42, 7, C.cla) + caja(-6, 30, 6, 62, 10, 8, C.osc) + caja(-6, 48, 6, 62, 10, 8, C.azu) + cir(-46, 36, 8, 11, '#8fa6b8') + cir(-46, 36, 11, 11, '#f0f7fc');
  let vent = caja(-46, -46, 0, 78, 78, 14, C.azu) + ventilador(-7, -7, 14, 36); // disipador
  let tapa = caja(-76, -76, 0, 152, 152, 7, ['#d9f2ff', '#58b9ef', '#2d8fcf']) + poli([P(-62, -62, 7), P(62, -62, 7), P(62, 62, 7), P(-62, 62, 7)], '#0c3a5a') + linea([P(-46, -40, 7), P(10, -40, 7)], '#6fd3ff', 7) + linea([P(-46, -20, 7), P(36, -20, 7)], '#39c6b4', 7) + linea([P(-46, 0, 7), P(-6, 0, 7)], '#ffd074', 7);
  const [a, b] = P(34, 34, 7); tapa += `<g transform="translate(${r(a)} ${r(b)}) scale(1 .6)" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M0-24v20M-14-15a20 20 0 1 0 28 0"/></g>`;
  const T = (y, x) => `<g transform="translate(0 ${y})">${x}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -202 320 400"><style>@media (prefers-reduced-motion:no-preference){.c1,.c2,.c3{animation:f 5s ease-in-out infinite alternate}.c2{animation-duration:6s}.c3{animation-duration:7s}}@keyframes f{from{transform:translateY(5px)}to{transform:translateY(-7px)}}</style>`
    + piso + guia(8, 62) + capa(1, T(-62, placa)) + T(0, guia(70, 178)) + capa(2, T(-112, vent)) + capa(3, T(-182, tapa)) + '</svg>\n';
}
fs.mkdirSync(destino, { recursive: true });
for (const [n, f] of Object.entries(D)) fs.writeFileSync(path.join(destino, `unidad-${n}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 -36 272 232"><defs>${n === "7" ? degrade : ""}</defs>${f()}</svg>\n`);
fs.writeFileSync(path.join(destino, 'portada.svg'), portada());
console.log('✓ 8 ilustraciones y la portada');
