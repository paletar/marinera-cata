'use strict';
/* =====================================================================
   MOTOR DE AVENTURA: escenas, caminar, brillitos, diálogos con caras,
   mochila, caracola, pistas de Coco, ropa de Cata y guardado.
   ===================================================================== */

// ---------- Estado y guardado ----------
const AVKEY = 'cata.aventura';
let E = null;
function nuevoEstado() {
  return { esc: 'cubierta', x: 60, dir: 1, items: [], f: {}, mel: [], acc: [], pistas: {}, tAv: 0,
           ropa: { pan: 0, rem: 0, anteojos: false, estrellita: false, cabeza: '', collar: false } };
}
function guardarAv() { try { localStorage.setItem(AVKEY, JSON.stringify(E)); } catch (e) {} }
function cargarAv() { try { return JSON.parse(localStorage.getItem(AVKEY) || 'null'); } catch (e) { return null; } }
const tiene = id => E.items.includes(id);
function dar(id) { if (!tiene(id)) E.items.push(id); E.tAv = 0; guardarAv(); }
function sacar(id) { E.items = E.items.filter(x => x !== id); guardarAv(); }
const F = k => E.f[k];
function setF(k, v = true) { E.f[k] = v; E.tAv = 0; guardarAv(); }

// ---------- Objetos de la mochila ----------
const ICON_IDX = ['mapa', 'caracola', 'galleta', 'palito', 'olla', 'manzanilla', 'menta', 'peperina', 'cedron', 'agua', 'plano', 'brujula', 'bloque'];
const ITEMS = {
  mapa:       { n: 'Mapa de Caro', d: 'Un mapa con una isla marrón. ¡Huele a chocolate!' },
  caracola:   { n: 'Caracola', d: 'Mi caracola mágica. Se toca con el botón Y.' },
  galleta:    { n: 'Galleta gigante', d: 'Es más grande que mi cabeza. Y flota.' },
  palito:     { n: 'Palito de chupetín', d: 'Largo y firme. Sirve de remo... o de mástil.' },
  balsa:      { n: 'Balsa de galleta', d: '¡La balsa que armó Iony! Para cruzar el lago.', icono: ['galleta', 'palito'] },
  olla:       { n: 'Olla de Nico', d: 'La olla favorita de Nico. Tiene una abolladura.' },
  manzanilla: { n: 'Manzanilla', d: 'Florcitas blancas que brillan de noche.' },
  menta:      { n: 'Menta', d: 'Huele fresquito, como pasta de dientes.' },
  peperina:   { n: 'Peperina', d: 'Hojitas con flores violetas.' },
  cedron:     { n: 'Cedrón', d: 'Huele a limón. ¡Este es el bueno!' },
  cantimplora:{ n: 'Cantimplora vacía', d: 'Está vacía. Necesito agua dulce.', icono: ['agua'] },
  agua:       { n: 'Agua dulce', d: 'La cantimplora llena de agua de la vertiente.' },
  plano:      { n: 'Plano del dique', d: 'Caro dibujó dónde van los bloques.' },
  brujula:    { n: 'Fragmento de brújula', d: 'El primer pedacito. Faltan nueve.' },
};
const ACCS = {
  anteojos:  { n: 'Anteojos redondos' }, collar: { n: 'Collar de bombones' }, estrellita: { n: 'Estrellita en el cachete' },
  mono: { n: 'Moño de bombón' }, gorrito: { n: 'Gorrito de chocolate blanco' }, remeras: { n: 'Remeras de colores' }
};
function dibujarIcono(id, x, y, k = 1) {
  const it = ITEMS[id] || {};
  for (const n of (it.icono || [id])) {
    const i = ICON_IDX.indexOf(n);
    if (i >= 0 && IMG.iconos) ctx.drawImage(IMG.iconos, i * 12, 0, 12, 12, x, y, 12 * k, 12 * k);
  }
}

// ---------- Notas y melodías ----------
const NOTAS = { g: { n: 'gaviota', i: 0, f: 'G5', c: '#ffd23f' }, b: { n: 'ballena', i: 1, f: 'A4', c: '#4a7be0' },
                d: { n: 'delfín', i: 2, f: 'E5', c: '#a86ee6' }, c: { n: 'cangrejo', i: 3, f: 'C5', c: '#e8463a' } };
const DIR_NOTA = { up: 'g', down: 'b', left: 'd', right: 'c' };
const MELODIAS = { gaviotas: { n: 'Gaviotas', s: ['g', 'g', 'c'] }, luz: { n: 'Luz', s: ['d', 'g', 'b'] }, derretir: { n: 'Derretir', s: ['c', 'b', 'c'] } };
function tocarNota(k, t0) {   // nota fuerte y clara (se tiene que oír en la tele)
  audioInit(); if (!AC) return; t0 = t0 || now() + 0.03;
  const f = NOTE(NOTAS[k].f);
  tone(f, t0, 0.42, 'square', 0.09); tone(f, t0, 0.42, 'triangle', 0.22); tone(f * 2, t0, 0.25, 'sine', 0.07);
}
function bajarMusica() { if (musicGain) musicGain.gain.value = 0.08; }
function subirMusica() { if (musicGain) musicGain.gain.value = 0.5; }
function dibujarNota(k, x, y, k2 = 1) { if (IMG.notas) ctx.drawImage(IMG.notas, NOTAS[k].i * 12, 0, 12, 12, x, y, 12 * k2, 12 * k2); }

// ---------- Ropa de Cata (recolor en el momento) ----------
const PANUELOS = [['Rojo', null], ['Rosa', 0.92], ['Violeta', 0.78], ['Verde', 0.40], ['Amarillo', 0.13]];
const REMERAS = [['Celeste', null], ['Rosa', 0.92], ['Verde', 0.33], ['Amarillo', 0.14], ['Lila', 0.78]];
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
  if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h /= 6; if (h < 0) h += 1; }
  return [h, mx ? d / mx : 0, mx];
}
function hsv2rgb(h, s, v) {
  const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][((i % 6) + 6) % 6].map(x => Math.round(x * 255));
}
function recolorear(img, reglas, fw = 0) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x2 = c.getContext('2d'); x2.drawImage(img, 0, 0);
  if (!reglas.length) return c;
  let d; try { d = x2.getImageData(0, 0, c.width, c.height); } catch (e) { return c; }   // si el navegador no deja, queda con los colores de siempre
  const p = d.data;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
    const o = (y * c.width + x) * 4; if (!p[o + 3]) continue;
    const [h, s, v] = rgb2hsv(p[o], p[o + 1], p[o + 2]);
    const lx = fw ? x % fw : x;
    for (const r of reglas) if (r.t(h, s, v, lx, y)) {
      const [R, G, B] = hsv2rgb(r.h, Math.min(1, s * (r.s || 1)), Math.min(1, v * (r.v || 1)));
      p[o] = R; p[o + 1] = G; p[o + 2] = B; break;
    }
  }
  x2.putImageData(d, 0, 0); return c;
}
const esRojo = (h, s, v) => (h < 0.045 || h > 0.97) && s > 0.5;
function reglasRopa(busto) {
  const R = [], pan = PANUELOS[E.ropa.pan][1], rem = REMERAS[E.ropa.rem][1];
  const vPan = pan === 0.13 ? 1.2 : 1, sPan = pan === 0.92 ? 0.75 : 1;
  if (busto) {
    if (pan !== null) R.push({ h: pan, v: vPan, s: sPan, t: (h, s, v, x, y) => (h < 0.045 || h > 0.97) && s > 0.75 && v > 0.55 && !(x >= 30 && x <= 75 && y > 36 && y <= 74) && y < 72 });
    if (rem !== null) R.push({ h: rem, t: (h, s, v, x, y) => y > 80 && h > 0.5 && h < 0.6 && s < 0.45 && v > 0.65 });
  } else {
    if (pan !== null) R.push({ h: pan, v: vPan, s: sPan, t: (h, s, v, x, y) => esRojo(h, s, v) && v > 0.3 && y < 11 });
    if (rem !== null) R.push({ h: rem, t: (h, s, v, x, y) => h > 0.48 && h < 0.64 && s > 0.12 && v > 0.6 && y >= 10 && y < 20 });
  }
  return R;
}
// el moño cambia de tono si no contrasta con el pañuelo
function tonoMono() { return [0, 1, 2].includes(E.ropa.pan) ? 0.13 : null; }
const cacheRopa = {};
function claveRopa() { return JSON.stringify(E.ropa); }
function capasAcc(pref) {
  const r = E.ropa, L = [];
  if (r.collar) L.push(pref + 'collar');
  if (r.estrellita) L.push(pref + 'estrellita');
  if (r.anteojos) L.push(pref + 'anteojos');
  if (r.cabeza) L.push(pref + r.cabeza);
  return L;
}
function pegarAcc(c, nombre) {
  const im = IMG[nombre]; if (!im) return;
  const x2 = c.getContext('2d');
  if (/mono$/.test(nombre) && tonoMono() !== null) x2.drawImage(recolorear(im, [{ h: tonoMono(), v: 1.1, t: (h, s) => s > 0.25 }]), 0, 0);
  else x2.drawImage(im, 0, 0);
}
function cataBusto(cara) {
  const base = IMG['cara_cata_' + cara] || IMG.cara_cata_contento;
  const k = 'b' + cara + claveRopa();
  if (!cacheRopa[k]) { const c = recolorear(base, reglasRopa(true)); capasAcc('acc_b_').forEach(n => pegarAcc(c, n)); cacheRopa[k] = c; }
  return cacheRopa[k];
}
function cataCuerpo() {
  const k = 'c' + claveRopa();
  if (!cacheRopa[k]) { const c = recolorear(IMG.cata, reglasRopa(false), 16); capasAcc('acc_s_').forEach(n => pegarAcc(c, n)); cacheRopa[k] = c; }
  return cacheRopa[k];
}
function ganarAcc(id) {
  if (!E.acc.includes(id)) E.acc.push(id);
  const r = E.ropa;
  if (id === 'anteojos' || id === 'collar' || id === 'estrellita') r[id] = true;
  if (id === 'mono' || id === 'gorrito') r.cabeza = id;
  guardarAv();
}

// ---------- Sprites ----------
const SPR = {
  cata: { fw: 16, fh: 24, q: [0], c: [1, 0, 2, 0] },
  papa: { img: 'papa', fw: 22, fh: 36, q: [0], c: [1, 0, 2, 0], da: [4], chau: [5], fiesta: [3, 0] },
  doncacao: { img: 'doncacao', fw: 44, fh: 48, q: [3], enojado: [0, 1], feliz: [2, 3], c: [3, 2], izq: true },
  chip: { img: 'chip', fw: 21, fh: 49, q: [0], c: [1, 2, 3, 4], trepa: [5], levanta: [6] },
  nico: { img: 'nico', fw: 18, fh: 31, q: [0], c: [1, 0, 2, 0], habla: [3, 0], esp: [4] },
  caro: { img: 'caro', fw: 16, fh: 25, q: [0], c: [1, 0, 2, 0], habla: [3, 0], esp: [4] },
  mia: { img: 'mia', fw: 17, fh: 25, q: [0], c: [1, 0, 2, 0], habla: [3, 0], esp: [4] },
  iony: { img: 'iony', fw: 15, fh: 25, q: [0], c: [1, 0, 2, 0], habla: [3, 0], esp: [4] },
  coco: { img: 'coco', fw: 11, fh: 14, q: [0, 1], vel: 4 },
  sapo: { img: 'sapo', fw: 18, fh: 10, q: [0], despierto: [1] },
};
const NOMBRES = { cata: 'Cata', papa: 'Papá', nico: 'Nico', caro: 'Caro', mia: 'Mia', iony: 'Iony', chip: 'Mr. Chip', coco: 'Coco',
                  doncacao: 'Don Cacao', sapo: 'Sapo de chocolate', luci: 'Luciérnagas' };

// ---------- Escena actual ----------
const ESC = {};           // escenas del capítulo (las llena cap1.js)
let esc = null, ACT = {}, fx = [];
const cata = { id: 'cata', spr: 'cata', x: 60, y: 0, dir: 1, anim: 'q', t: 0, vis: true };
let modo = 'juego', cerca = null, tBrillo = 0;
function piso() { return esc.piso || 160; }
function mkAct(a) { return Object.assign({ y: 0, dir: 1, anim: 'q', t: 0, vis: true }, a, { spr: a.spr || a.id }); }
function actor(id) { return id === 'cata' ? cata : ACT[id]; }
function entrarEscena(nombre, x, dir) {
  E.esc = nombre; esc = ESC[nombre];
  cata.x = x != null ? x : (esc.inicio || 60); cata.dir = dir || 1; cata.y = 0; cata.anim = 'q'; cata.vis = true;
  ACT = {}; fx = [];
  for (const a of (esc.actores ? esc.actores() : [])) ACT[a.id] = mkAct(a);
  const m = typeof esc.musica === 'function' ? esc.musica() : esc.musica; if (m) playSong(m);
  E.x = cata.x; E.dir = cata.dir; guardarAv();
  if (esc.entrar) correr(esc.entrar);
}

// ---------- Guiones (generadores) ----------
let guion = null, cmd = null; const cola = [], temp = [];
function correr(g) { if (typeof g === 'function') g = g(); if (g && typeof g.next === 'function') cola.push(g); }
const ocupado = () => !!guion || cola.length > 0;
function avanzar(val) {
  for (;;) {
    const r = guion.next(val); val = undefined;
    if (r.done) { guion = null; cmd = null; for (const id of temp.splice(0)) delete ACT[id]; return; }
    if (r.value && r.value.update) { cmd = r.value; if (cmd.init) cmd.init(); return; }
  }
}
function pasoGuion(dt) {
  if (!guion) { if (!cola.length) return; guion = cola.shift(); cmd = null; avanzar(); if (!guion) return; }
  if (cmd && cmd.update(dt)) { const v = cmd.valor; cmd = null; avanzar(v); }
}

// ---------- Comandos ----------
function D(quien, cara, texto) {
  const lado = quien === 'cata' ? 'izq' : 'der';
  const lineas = wrapLines(texto, quien === 'narrador' ? 34 : 25), pags = [];
  for (let i = 0; i < lineas.length; i += 4) pags.push(lineas.slice(i, i + 4));
  return { tipo: 'dlg', quien, cara, lado, pags, pag: 0, n: 0, t0: 0,
    init() {
      SFX.blip();
      const a = ACT[quien];
      if (a && SPR[a.spr] && SPR[a.spr].habla && a.anim === 'q') { a.anim = 'habla'; this.act = a; }
    },
    update(dt) {
      if (this.act && this.act.anim === 'habla' && this.pag >= this.pags.length - 1 && this.n >= this.pags[this.pag].join(' ').length) this.act.anim = 'q';
      this.t0 += dt; const total = this.pags[this.pag].join(' ').length;
      this.n = Math.min(total, this.n + dt * 45);
      if ((inp.p.a || inp.p.b) && this.t0 > 0.15) {
        if (this.n < total) this.n = total;
        else { this.pag++; this.n = 0; this.t0 = 0; if (this.pag >= this.pags.length) return true; SFX.blip(); }
      }
      return false;
    },
    draw() { dibujarDialogo(this); } };
}
function ESPERA(s) { return { t: 0, update(dt) { return (this.t += dt) >= s; } }; }
function CAMINA(id, x, vel = 60) {
  return { update(dt) {
    const a = actor(id); if (!a) return true;
    const d = x - a.x; if (Math.abs(d) < 1.5) { a.x = x; a.anim = 'q'; return true; }
    a.dir = Math.sign(d); a.anim = 'c'; a.x += Math.sign(d) * Math.min(Math.abs(d), vel * dt); return false;
  } };
}
function SUBE(id, dy, vel = 40) {
  return { update(dt) {
    const a = actor(id), d = dy - a.y; if (Math.abs(d) < 1) { a.y = dy; return true; }
    a.y += Math.sign(d) * Math.min(Math.abs(d), vel * dt); return false;
  } };
}
function MUESTRA(notas, x, y, paso = 0.7) {   // alguien muestra una melodía
  return { t: 0, i: -1, init() { bajarMusica(); }, update(dt) {
    this.t += dt; const i = Math.floor(this.t / paso);
    if (i !== this.i && i < notas.length) { this.i = i; tocarNota(notas[i]); }
    if (this.t >= notas.length * paso + 0.6) { subirMusica(); return true; }
    return false;
  }, draw() {
    for (let k = 0; k <= Math.min(this.i, notas.length - 1); k++) {
      const nx = x - notas.length * 13 + k * 26, ny = y - (k === this.i ? Math.sin(this.t * 10) * 2 : 0);
      ctx.fillStyle = NOTAS[notas[k]].c; ctx.beginPath(); ctx.arc(nx + 12, ny + 12, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff8'; ctx.beginPath(); ctx.arc(nx + 12, ny + 12, 11, 0, 7); ctx.fill();
      dibujarNota(notas[k], nx, ny, 2);
    }
  } };
}
function PREMIO(id, esAcc) {
  return { t: 0, init() { SFX.gorro(); }, update(dt) { this.t += dt; return this.t > 0.6 && (inp.p.a || inp.p.b); },
    draw() {
      const w = 200, x = 60, y = 50;
      panel(x, y, w, 64, 'rgba(40,20,10,0.92)', '#ffd23f');
      drawTextCenter('¡Conseguiste!', 160, y + 8, '#ffd23f');
      const nom = esAcc ? ACCS[id].n : ITEMS[id].n;
      if (esAcc) { ctx.drawImage(cataBusto('riendo'), 18, 16, 60, 60, 74, y + 22, 34, 34); }
      else dibujarIcono(id, 78, y + 24, 2);
      const L = wrapLines(nom, 16); L.forEach((l, i) => drawText(l, 114, y + 26 + i * 11, '#fff'));
      if (esAcc) drawTextCenter('Cambiala en el espejo', 160, y + 50, '#c8b090');
      if (Math.floor(this.t * 2) % 2) drawText('A', x + w - 12, y + 52, '#ffd23f');
    } };
}
function CARTEL(texto, s = 2.6) {
  return { t: 0, update(dt) { this.t += dt; return this.t > s || (this.t > 0.6 && inp.p.a); },
    draw() { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const L = wrapLines(texto, 34); L.forEach((l, i) => drawTextCenter(l, 160, 84 - L.length * 6 + i * 12, '#ffe6a0')); } };
}
function IR(nombre, x, dir) {
  return { t: 0, hecho: false, update(dt) {
    this.t += dt; fadeA = this.t < 0.35 ? this.t / 0.35 : Math.max(0, 1 - (this.t - 0.35) / 0.35);
    if (!this.hecho && this.t >= 0.35) { this.hecho = true; const e = esc.entrar; entrarEscenaSinGuion(nombre, x, dir); }
    if (this.t >= 0.7) { fadeA = 0; if (ESC[nombre].entrar) correr(ESC[nombre].entrar); return true; }
    return false;
  } };
}
function entrarEscenaSinGuion(nombre, x, dir) { const g = ESC[nombre].entrar; ESC[nombre].entrar = null; entrarEscena(nombre, x, dir); ESC[nombre].entrar = g; }
function LLAMA(id, lado) {   // alguien de la tripulación viene a ayudar
  const d = lado || (cata.x > 160 ? -1 : 1);
  const a = mkAct({ id, x: cata.x + d * 90, dir: -d }); ACT[id] = a; temp.push(id);
  return CAMINA(id, Math.max(12, Math.min(308, cata.x + d * 20)), 120);
}
function SEVA(id) { return { t: 0, update(dt) { const a = ACT[id]; if (!a) return true; a.dir = a.x > cata.x ? 1 : -1; a.anim = 'c'; a.x += a.dir * 120 * dt; if (a.x < -30 || a.x > 350) { delete ACT[id]; return true; } return false; } }; }
let fadeA = 0;

// ---------- Efectos ----------
function efecto(f) { fx.push(Object.assign({ t: 0 }, f)); }
function fxGaviotas() {
  efecto({ dur: 4, draw() {
    for (let i = 0; i < 6; i++) {
      const a = this.t * 2 + i * 1.05, x = 160 + Math.cos(a) * (80 + i * 6), y = 40 + Math.sin(a * 2) * 14 + i * 3;
      ctx.save(); ctx.translate(x, y); if (Math.cos(a) > 0) ctx.scale(-1, 1); dibujarNota('g', -6, -6); ctx.restore();
    }
  } });
}
function fxLuz() { efecto({ dur: 1.2, draw() { ctx.fillStyle = `rgba(255,250,200,${Math.max(0, 0.8 - this.t * 0.7)})`; ctx.fillRect(0, 0, W, H); } }); }

// ---------- Interacción ----------
function cosasVisibles() { return (esc.cosas || []).filter(c => !c.si || c.si()); }
function xDe(c) { return c.act && ACT[c.act] ? ACT[c.act].x : c.x; }
function buscarCerca() {
  let mejor = null, md = 1e9;
  for (const c of cosasVisibles()) { const d = Math.abs(xDe(c) - cata.x); if (d < (c.w || 16) / 2 + 8 && d < md) { md = d; mejor = c; } }
  return mejor;
}
function decir(r) {   // texto suelto → que lo diga Cata
  if (!r) return null;
  if (typeof r === 'string') return (function* () { yield D('cata', 'contento', r); })();
  if (Array.isArray(r)) return decir(r[Math.floor(Math.random() * r.length)]);
  return r;
}
function interactuar(c) {
  let r = c.a; if (typeof r === 'function') r = r.call(c);
  correr(decir(r));
}
const RESP_TRIPU = {
  mia: ['¡Hola! Acá no hay ningún animal para charlar.', 'Los animales de por acá están durmiendo la siesta.'],
  iony: ['Si me traés piezas, te invento algo.', 'Mmm, para inventar algo me faltan piezas.'],
  caro: ['Acá no hace falta ningún plano.', 'Ya lo dibujé en mi cabeza: es una isla. Fin.'],
  nico: ['¿Hay algo para cocinar? ¡No veo nada!', 'Sin ingredientes no hay receta, Cata.'],
  chip: ['¡Nada pesado para levantar! ¡Qué aburrido!', '¿Querés que levante la isla entera? Mejor no.'],
};
function usarCon(id) {
  const c = cerca, esTripu = !!RESP_TRIPU[id] || id === 'coco';
  if (id === 'coco') { correr(pistaCoco(true)); return; }
  if (id === 'caracola') { abrirCaracola(); return; }
  if (esTripu && c && c.llamar && c.llamar[id]) { correr(c.llamar[id].call(c)); return; }
  if (!esTripu && c && c.usar && c.usar[id]) { correr(c.usar[id].call(c)); return; }
  if (esTripu && esc.llamar && esc.llamar[id]) { correr(esc.llamar[id]()); return; }
  if (esTripu && TRIPU_NO && TRIPU_NO(id)) { correr(decir(TRIPU_NO(id))); return; }
  if (esTripu) {
    const frase = RESP_TRIPU[id][Math.floor(Math.random() * RESP_TRIPU[id].length)];
    correr(function* () { yield LLAMA(id); yield D(id, 'contento', frase); yield SEVA(id); });
    return;
  }
  if (c) correr(decir([`¿${ITEMS[id].n} con ${c.n.toLowerCase()}? No, no tiene sentido.`, `Eso no sirve con ${c.n.toLowerCase()}.`]));
  else correr(decir(ITEMS[id].d));
}
let TRIPU_NO = null;   // el capítulo dice si alguien no puede venir (ej: con dolor de panza)

// ---------- Pistas de Coco ----------
let PISTA = () => null;
function pistaCoco(pedida) {
  const p = PISTA(); if (!p) return (function* () { yield D('coco', 'riendo', '¡Cra! ¡Todo bien por ahora, capitana!'); })();
  const n = E.pistas[p.k] || 0; E.pistas[p.k] = n + 1; E.tAv = 0; guardarAv();
  const txt = p.p[Math.min(n, p.p.length - 1)];
  return (function* () {
    if (!pedida) SFX.ok();
    yield D('coco', 'riendo', '¡Cra! ' + txt);
  })();
}

// ---------- Caracola ----------
let car = null;
function abrirCaracola() {
  if (!F('caracola')) { correr(decir('Todavía no tengo nada para tocar.')); return; }
  car = { notas: [], t: 0, fin: 0 }; modo = 'caracola';
  bajarMusica();
}
function cerrarCaracola() { modo = 'juego'; car = null; subirMusica(); }
function melodiaDe(notas) {
  for (const k in MELODIAS) if (MELODIAS[k].s.join('') === notas.join('')) return k;
  return null;
}
function updateCaracola(dt) {
  car.t += dt;
  if (car.fin) { car.fin -= dt; if (car.fin <= 0) { const m = melodiaDe(car.notas); cerrarCaracola(); correr(tocarMelodia(m)); } return; }
  if (inp.p.b || inp.p.y) { cerrarCaracola(); return; }
  for (const d of ['up', 'down', 'left', 'right']) if (inp.p[d]) {
    const k = DIR_NOTA[d]; car.notas.push(k); car.ult = k; car.tn = 0.3; tocarNota(k);
    if (car.notas.length === 3) {
      car.fin = 0.7;
      if (melodiaDe(car.notas)) { car.fin = 1.6; car.notas.forEach((n, i) => tocarNota(n, now() + 0.55 + i * 0.28)); }   // melodía completa: se repite entera
    }
    break;
  }
  if (car.tn) car.tn = Math.max(0, car.tn - dt);
}
let TOCAR = null;   // el capítulo decide qué pasa con cada melodía
function tocarMelodia(m) {
  const sabe = m && (E.mel.includes(m) || m === 'gaviotas');
  const r = TOCAR && TOCAR(sabe ? m : null, m);
  if (r) return r;
  if (sabe && m === 'gaviotas') return (function* () { if (!esc.adentro) fxGaviotas(); yield D('cata', 'riendo', esc.adentro ? 'Acá adentro no hay gaviotas... ¡pero suena lindo!' : '¡Las gaviotas bailan!'); })();
  if (sabe && m === 'luz') return (function* () { fxLuz(); yield ESPERA(0.6); yield D('cata', 'riendo', 'Todo brilla un ratito. ¡Qué lindo!'); })();
  if (sabe && m === 'derretir') return (function* () { yield D('cata', 'contento', 'Mmm, acá no hay nada para derretir.'); })();
  return (function* () { yield D('cata', 'contento', ['Linda música... pero no pasó nada.', 'Tralalá. Nada.', 'Suena lindo. ¿Será una melodía mágica?'][Math.floor(Math.random() * 3)]); })();
}
function dibujarCaracola() {
  ctx.fillStyle = 'rgba(0,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
  const cx = 160, cy = 64;
  const pos = { g: [cx, cy - 34], b: [cx, cy + 34], d: [cx - 40, cy], c: [cx + 40, cy] };
  for (const k in pos) {
    const [x, y] = pos[k], on = car.ult === k && car.tn > 0;
    ctx.fillStyle = NOTAS[k].c; ctx.beginPath(); ctx.arc(x, y, on ? 17 : 14, 0, 7); ctx.fill();
    ctx.fillStyle = on ? '#fff' : '#fffc'; ctx.beginPath(); ctx.arc(x, y, on ? 15 : 12, 0, 7); ctx.fill();
    dibujarNota(k, x - 12, y - 12, 2);
  }
  ctx.drawImage(IMG.iconos, 12, 0, 12, 12, cx - 12, cy - 12, 24, 24);
  for (let i = 0; i < 3; i++) {
    const x = 122 + i * 28, y = 112;
    panel(x, y, 22, 22, 'rgba(20,30,60,0.9)', '#ffd23f');
    if (car.notas[i]) dibujarNota(car.notas[i], x - 1, y - 1, 2);
  }
  drawTextCenter('Tocá 3 notas · B para salir', 160, 142, '#cfe0ff');
  const sabidas = ['gaviotas', ...E.mel];
  sabidas.forEach((m, i) => {
    const x = 8 + i * 106, y = 158;
    drawText(MELODIAS[m].n, x, y + 3, '#ffe6a0');
    MELODIAS[m].s.forEach((k, j) => dibujarNota(k, x + textWidth(MELODIAS[m].n) + 4 + j * 13, y));
  });
}

// ---------- Mochila ----------
let moch = null;
function tripuDisponible() { return F('zarpo') ? ['coco', 'mia', 'iony', 'caro', 'nico', 'chip'] : (F('caracola') ? ['coco'] : []); }
function abrirMochila() {
  const T1 = tripuDisponible(), T2 = E.items.slice();
  if (!T1.length && !T2.length) { correr(decir('La mochila está vacía.')); return; }
  moch = { filas: [T1, T2].filter(f => f.length), f: 0, i: 0 }; modo = 'mochila'; SFX.move();
}
function updateMochila() {
  const m = moch, fila = m.filas[m.f];
  if (inp.p.left) { m.i = (m.i + fila.length - 1) % fila.length; SFX.move(); }
  if (inp.p.right) { m.i = (m.i + 1) % fila.length; SFX.move(); }
  if (inp.p.up || inp.p.down) { m.f = (m.f + 1) % m.filas.length; m.i = Math.min(m.i, m.filas[m.f].length - 1); SFX.move(); }
  if (inp.p.b) { modo = 'juego'; moch = null; SFX.back(); return; }
  if (inp.p.a) { const id = m.filas[m.f][m.i]; modo = 'juego'; moch = null; SFX.ok(); usarCon(id); }
}
function dibujarCaraChica(id, x, y, s = 22) {
  const im = id === 'cata' ? cataBusto('contento') : (IMG['cara_' + id + '_contento'] || IMG['cara_' + id + '_riendo']);
  if (im) ctx.drawImage(im, 16, 10, 64, 64, x, y, s, s);
}
function dibujarMochila() {
  const m = moch;
  panel(14, 18, 292, 112, 'rgba(50,28,14,0.95)', '#ffd23f');
  drawText('MOCHILA', 22, 24, '#ffd23f');
  let y = 38;
  m.filas.forEach((fila, f) => {
    const esTripu = fila === m.filas[0] && tripuDisponible().length && fila[0] === tripuDisponible()[0];
    drawText(esTripu ? 'Tripulación' : 'Cosas', 22, y, '#c8a070');
    fila.forEach((id, i) => {
      const x = 22 + i * 30, yy = y + 10, sel = f === m.f && i === m.i;
      ctx.fillStyle = sel ? '#ffd23f' : 'rgba(0,0,0,0.35)'; ctx.fillRect(x - 2, yy - 2, 28, 28);
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(x, yy, 24, 24);
      if (esTripu) dibujarCaraChica(id, x + 1, yy + 1); else dibujarIcono(id, x, yy, 2);
    });
    y += 42;
  });
  const id = m.filas[m.f][m.i], nom = NOMBRES[id] || (ITEMS[id] && ITEMS[id].n) || id;
  const que = cerca ? ` → ${cerca.n}` : '';
  drawText((nom + que).slice(0, 34), 22, 118, '#fff');
}

// ---------- Dibujo ----------
function dibujarActor(a) {
  if (!a.vis) return;
  const S = SPR[a.spr]; if (!S) return;
  const im = a.spr === 'cata' ? cataCuerpo() : IMG[S.img];
  if (!im) return;
  a.t += 1 / 60;
  const fr = S[a.anim] || S.q || [0];
  const f = fr[Math.floor(a.t * (a.anim === 'habla' ? 3 : (S.vel || 8))) % fr.length];
  const bob = (a.anim === 'c' && !S.c) ? Math.floor(a.t * 8) % 2 : 0;
  const x = Math.round(a.x - S.fw / 2), y = Math.round(piso() - S.fh - a.y - bob + (a.dy || 0));
  const flip = (a.dir < 0) !== !!S.izq;
  ctx.save();
  if (flip) { ctx.translate(x + S.fw, y); ctx.scale(-1, 1); ctx.drawImage(im, f * S.fw, 0, S.fw, S.fh, 0, 0, S.fw, S.fh); }
  else ctx.drawImage(im, f * S.fw, 0, S.fw, S.fh, x, y, S.fw, S.fh);
  ctx.restore();
}
function dibujarBrillo(x, y) {
  const k = Math.floor(tBrillo * 6) % 2;
  if (IMG.destello) ctx.drawImage(IMG.destello, k * 5, 0, 5, 5, x - 2, y - 2, 5, 5);
  ctx.fillStyle = '#fff'; const r = 3 + Math.sin(tBrillo * 6) * 1.5;
  ctx.fillRect(x - r, y, r * 2 + 1, 1); ctx.fillRect(x, y - r, 1, r * 2 + 1);
}
function dibujarDialogo(d) {
  const lineas = d.pags[d.pag]; let n = Math.floor(d.n);
  if (d.quien === 'narrador') {
    panel(20, 6, 280, lineas.length * 11 + 10, 'rgba(255,230,138,0.95)', '#28180f');
    lineas.forEach(l => { const s = l.slice(0, Math.max(0, n)); n -= l.length + 1; });
    let m = Math.floor(d.n); lineas.forEach((l, i) => { drawText(l.slice(0, Math.max(0, m)), 26, 12 + i * 11, '#28180f'); m -= l.length + 1; });
    return;
  }
  const izq = d.lado === 'izq';
  let busto = null;
  if (d.quien === 'cata') busto = cataBusto(d.cara);
  else busto = IMG['cara_' + d.quien + '_' + d.cara] || IMG['cara_' + d.quien + '_contento'] || IMG['cara_' + d.quien + '_riendo'];
  const bx = izq ? 0 : W - 96;
  const px = busto ? (izq ? 92 : 4) : 20, pw = busto ? 224 : 280;
  panel(px, 124, pw, 52, 'rgba(255,250,240,0.96)', '#28180f');
  if (busto) ctx.drawImage(busto, bx, H - 128);
  const nom = NOMBRES[d.quien] || d.quien;
  const nx = izq ? px + 6 : px + pw - textWidth(nom) - 14;
  panel(nx, 114, textWidth(nom) + 8, 12, '#28180f', '#ffd23f');
  drawText(nom, nx + 4, 116, '#ffd23f');
  let m = Math.floor(d.n);
  lineas.forEach((l, i) => { drawText(l.slice(0, Math.max(0, m)), px + 7, 130 + i * 11, '#28180f'); m -= l.length + 1; });
  if (d.n >= lineas.join(' ').length && Math.floor(T * 3) % 2) { ctx.fillStyle = '#c0392b'; ctx.fillRect(px + pw - 10, 168, 5, 3); ctx.fillRect(px + pw - 9, 171, 3, 1); }
}

// ---------- Escena principal de juego ----------
SCENES.aventura = {
  enter(arg) {
    modo = 'juego'; moch = null; car = null; guion = null; cmd = null; cola.length = 0;
    entrarEscena(E.esc, E.x, E.dir);
  },
  update(dt) {
    tBrillo += dt;
    for (const f of fx) f.t += dt; fx = fx.filter(f => f.t < f.dur);
    if (esc.update) esc.update(dt);
    if (ocupado()) { cerca = null; pasoGuion(dt); return; }
    if (modo === 'mochila') { updateMochila(); return; }
    if (modo === 'caracola') { updateCaracola(dt); return; }
    // caminar
    let mv = 0;
    if (inp.left) mv = -1; else if (inp.right) mv = 1;
    if (mv) {
      cata.dir = mv; cata.anim = 'c'; cata.x += mv * 62 * dt;
      const L = esc.xmin != null ? esc.xmin : 6, R = esc.xmax != null ? esc.xmax : 314;
      if (cata.x < L || cata.x > R) {
        const lado = cata.x < L ? 'izq' : 'der', s = esc.salidas && esc.salidas[lado];
        cata.x = Math.max(L, Math.min(R, cata.x)); cata.anim = 'q';
        if (s) {
          if (s.si && !s.si()) { cata.x += lado === 'izq' ? 10 : -10; correr(decir(s.no)); }
          else correr(function* () { if (s.guion) yield* s.guion(); yield IR(s.a, s.x, s.dir || (lado === 'izq' ? -1 : 1)); });
        }
      }
    } else cata.anim = 'q';
    E.x = cata.x; E.dir = cata.dir;
    cerca = buscarCerca();
    if (inp.p.a || (inp.p.up && cerca)) { if (cerca) { SFX.move(); interactuar(cerca); } else correr(decir(esc.nada || ['No hay nada acá cerca.', 'Mmm... nada por acá.'])); return; }
    if (inp.p.b) { abrirMochila(); return; }
    if (inp.p.y) { abrirCaracola(); return; }
    if (inp.p.start) { guardarAv(); go('avTitulo'); return; }
    // Coco avisa si pasa un rato sin avanzar
    E.tAv = (E.tAv || 0) + dt;
    if (F('intro') && E.tAv > 55) { E.tAv = 0; correr(pistaCoco(false)); }
  },
  draw() {
    const bg = typeof esc.fondo === 'function' ? esc.fondo() : esc.fondo;
    if (IMG['fondo_' + bg]) ctx.drawImage(IMG['fondo_' + bg], 0, 0);
    if (esc.dibujarFondo) esc.dibujarFondo();
    for (const c of cosasVisibles()) if (c.dibujar) c.dibujar(c);
    const lista = Object.values(ACT).concat([cata]).sort((a, b) => (a.capa || 0) - (b.capa || 0));
    for (const a of lista) dibujarActor(a);
    if (esc.dibujarFrente) esc.dibujarFrente();
    for (const f of fx) f.draw();
    if (!ocupado() && modo === 'juego') {
      for (const c of cosasVisibles()) if (Math.abs(xDe(c) - cata.x) < 70 && c !== cerca) {
        ctx.globalAlpha = 0.45; dibujarBrillo(xDe(c), c.y || piso() - 30); ctx.globalAlpha = 1;
      }
      if (cerca) {
        const x = xDe(cerca), y = cerca.y || piso() - 30;
        dibujarBrillo(x, y);
        const tw = textWidth(cerca.n);
        const lx = Math.max(2, Math.min(W - tw - 8, x - tw / 2 - 3));
        panel(lx, y - 17, tw + 6, 11, 'rgba(20,12,6,0.8)', '#ffd23f'); drawText(cerca.n, lx + 3, y - 15, '#fff');
      }
    }
    if (cmd && cmd.draw) cmd.draw();
    if (modo === 'mochila') dibujarMochila();
    if (modo === 'caracola') dibujarCaracola();
    if (fadeA > 0) { ctx.fillStyle = `rgba(0,0,0,${fadeA})`; ctx.fillRect(0, 0, W, H); }
  }
};

// ---------- Vestidor (espejo del camarote) ----------
SCENES.vestidor = {
  enter() { this.f = 0; this.t = 0; playSong('musical'); },
  filas() {
    const R = [{ k: 'pan', n: 'Pañuelo', ops: PANUELOS.map(p => p[0]) }];
    R.push({ k: 'rem', n: 'Remera', ops: E.acc.includes('remeras') ? REMERAS.map(p => p[0]) : ['Celeste'], nota: E.acc.includes('remeras') ? '' : 'Hay más en el baúl' });
    for (const a of ['anteojos', 'estrellita', 'collar']) if (E.acc.includes(a)) R.push({ k: a, n: ACCS[a].n.split(' ')[0], ops: ['No', 'Sí'] });
    const cab = ['mono', 'gorrito'].filter(a => E.acc.includes(a));
    if (cab.length) R.push({ k: 'cabeza', n: 'Cabeza', ops: ['Nada'].concat(cab.map(a => a === 'mono' ? 'Moño' : 'Gorrito')), vals: [''].concat(cab) });
    R.push({ k: 'listo', n: 'Listo', ops: [] });
    return R;
  },
  valor(r) {
    const v = E.ropa[r.k];
    if (r.k === 'pan' || r.k === 'rem') return v;
    if (r.k === 'cabeza') return Math.max(0, r.vals.indexOf(v));
    return v ? 1 : 0;
  },
  poner(r, i) {
    if (r.k === 'pan' || r.k === 'rem') E.ropa[r.k] = i;
    else if (r.k === 'cabeza') E.ropa.cabeza = r.vals[i];
    else E.ropa[r.k] = i === 1;
    guardarAv();
  },
  update(dt) {
    this.t += dt; const R = this.filas(); this.f = Math.min(this.f, R.length - 1);
    if (inp.p.up) { this.f = (this.f + R.length - 1) % R.length; SFX.move(); }
    if (inp.p.down) { this.f = (this.f + 1) % R.length; SFX.move(); }
    const r = R[this.f];
    if (r.ops.length > 1 && (inp.p.left || inp.p.right)) {
      const n = r.ops.length, i = (this.valor(r) + (inp.p.left ? n - 1 : 1)) % n; this.poner(r, i); SFX.bombon();
    }
    if (inp.p.b || (inp.p.a && r.k === 'listo')) { SFX.ok(); go('aventura'); }
  },
  draw() {
    if (IMG.fondo_camarote) ctx.drawImage(IMG.fondo_camarote, 0, 0);
    ctx.fillStyle = 'rgba(20,10,30,0.6)'; ctx.fillRect(0, 0, W, H);
    // espejo
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(10, 18, 112, 156); ctx.fillStyle = '#7a5a20'; ctx.fillRect(13, 21, 106, 150);
    ctx.fillStyle = '#bfe2f0'; ctx.fillRect(16, 24, 100, 144);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(20, 28, 6, 60);
    ctx.drawImage(cataBusto(Math.floor(this.t / 3) % 2 ? 'riendo' : 'contento'), 18, 40);
    drawText('VESTIDOR', 136, 8, '#ffd23f', 1, '#28180f');
    const R = this.filas();
    R.forEach((r, i) => {
      const y = 24 + i * 17, sel = i === this.f;
      if (sel) { ctx.fillStyle = 'rgba(255,210,63,0.25)'; ctx.fillRect(132, y - 3, 184, 14); }
      drawText(r.n, 136, y, sel ? '#ffd23f' : '#fff');
      if (r.ops.length) {
        const v = this.valor(r), txt = r.ops[v];
        if (r.k === 'pan' || r.k === 'rem') {
          const h = (r.k === 'pan' ? PANUELOS : REMERAS)[v][1];
          const col = h === null ? (r.k === 'pan' ? '#d8282f' : '#9fd0f0') : 'rgb(' + hsv2rgb(h, r.k === 'pan' ? 0.85 : 0.4, r.k === 'pan' ? 0.9 : 0.95).join(',') + ')';
          ctx.fillStyle = '#28180f'; ctx.fillRect(225, y - 1, 10, 10); ctx.fillStyle = col; ctx.fillRect(226, y, 8, 8);
        }
        drawText((r.ops.length > 1 && sel ? '<' : ' ') + txt + (r.ops.length > 1 && sel ? '>' : ''), 238, y, '#fff');
      }
      if (r.nota && sel) drawText(r.nota, 136, y + 9, '#c8a070');
    });
    // Cata chiquita con la ropa
    const cc = cataCuerpo(); ctx.drawImage(cc, (Math.floor(this.t * 4) % 2 + 1) * 16, 0, 16, 24, 290, 140, 16, 24);
    const tot = E.acc.length;
    drawText('Ropa: ' + tot + '/6', 136, 166, '#c8a070');
  }
};

// ---------- Título ----------
SCENES.avTitulo = {
  enter() { this.sel = cargarAv() ? 1 : 0; this.t = 0; playSong('titulo'); },
  ops() { return cargarAv() ? ['Nueva partida', 'Continuar'] : ['Nueva partida']; },
  update(dt) {
    this.t += dt; const o = this.ops();
    if (inp.p.up || inp.p.down) { this.sel = (this.sel + 1) % o.length; SFX.move(); }
    if (inp.p.a || inp.p.start) {
      audioInit(); SFX.ok();
      if (o[this.sel] === 'Continuar') { E = Object.assign(nuevoEstado(), cargarAv()); }
      else { E = nuevoEstado(); guardarAv(); }
      go('aventura');
    }
  },
  draw() {
    if (IMG.fondo_titulo) ctx.drawImage(IMG.fondo_titulo, 0, 0, W, H);
    drawTextCenter('La Marinera Cata 2', 160, 8, '#ffd23f', 2, '#28180f');
    drawText('v1.5', W - 36, H - 10, '#ffffff', 1, '#28180f');
    panel(70, 108, 180, 66, 'rgba(40,20,10,0.88)', '#ffd23f');
    drawTextCenter('Capítulo 1', 160, 113, '#ffd23f');
    drawTextCenter('La Isla de Chocolate', 160, 124, '#fff');
    this.ops().forEach((o, i) => drawTextCenter((i === this.sel ? '> ' : '  ') + o + (i === this.sel ? ' <' : '  '), 160, 142 + i * 12, i === this.sel ? '#ffd23f' : '#c8a070'));
  }
};
