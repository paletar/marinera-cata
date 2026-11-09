'use strict';
/* =====================================================================
   JEFE DEL MUNDO 6: NOCTURNO — laberinto estilo Pac-Man.
   Cata junta todas las estrellitas. Nocturno y sus sombras la persiguen.
   Las estrellas grandes de las esquinas iluminan todo y los encandilan.
   ===================================================================== */
(() => {
  const TS = 16, OY = 4;
  const MAPA = [
    '####################',
    '#o.......##.......o#',
    '#.##.###.##.###.##.#',
    '#..................#',
    '#.##.#.##..##.#.##.#',
    '#....#...GG...#....#',
    '#.##.#.######.#.##.#',
    '#..................#',
    '#.##.###.##.###.##.#',
    '#o.......##.......o#',
    '####################'];
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let g, puntos, total, C, fant, susto, vidas, st, t, msg, msgT, pausa;
  const libre = (tx, ty) => ty >= 0 && ty < MAPA.length && tx >= 0 && tx < 20 && MAPA[ty][tx] !== '#';
  const libreF = (tx, ty, f) => libre(tx, ty) && (f.casa || MAPA[ty][tx] !== 'G' || true);
  function ponerEnInicio() {
    C = { tx: 9, ty: 7, x: 9 * TS, y: 7 * TS, d: [0, 0], quiere: [0, 0], walk: 0, face: 1 };
    const cols = [null, 0, 1, 2], n = [1, 2, 3][SAVE.dif];
    fant = [];
    for (let i = 0; i <= n; i++) fant.push({ tipo: i, tx: 9 + (i % 2), ty: 5, x: (9 + (i % 2)) * TS, y: 5 * TS, d: [0, -1], espera: 1 + i * 2.2, col: cols[i] });
  }
  function avanzar(e, vel, dt, elegir) {
    // se mueve de centro en centro de cada casillero
    let resto = vel * dt;
    while (resto > 0) {
      const cx = e.tx * TS, cy = e.ty * TS;
      if (e.x === cx && e.y === cy) {
        const nd = elegir(e);
        e.d = nd || [0, 0];
        if (!nd) return;
        e.tx += e.d[0]; e.ty += e.d[1];
      }
      const ox = e.tx * TS - e.x, oy = e.ty * TS - e.y, dist = Math.abs(ox) + Math.abs(oy);
      const paso = Math.min(resto, dist);
      e.x += Math.sign(ox) * paso; e.y += Math.sign(oy) * paso; resto -= paso;
      if (paso === 0) break;
    }
  }
  SCENES.pacman = {
    enter(sal) {
      window.__salida_pacman = (sal && typeof sal === 'object') ? sal : null;
      g = MAPA.map(r => r.split('')); puntos = {}; total = 0;
      g.forEach((r, y) => r.forEach((c, x) => { if (c === '.' || c === 'o') { puntos[x + ',' + y] = c; total++; } }));
      delete puntos['9,7']; total--;
      vidas = 3; susto = 0; st = 'jugar'; t = 0; pausa = 1.5;
      ponerEnInicio();
      msg = '¡Juntá todas las estrellitas!'; msgT = 3;
      playSong('jefe');
    },
    update(dt) {
      t += dt; msgT -= dt;
      if (st === 'gana') { if (t > 4) { { const sl = window.__salida_pacman; if (sl) { if (sl.hecho) SAVE.hechos[sl.hecho] = true; guardar(); go('historieta', sl.hist); } else { SAVE.hechos['6-J'] = true; guardar(); go('historieta', 'fin-jefe-6'); } } st = 'listo'; } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      if (pausa > 0) { pausa -= dt; return; }
      susto = Math.max(0, susto - dt);
      // Cata: guarda la dirección que se pide y dobla apenas puede
      if (inp.right) C.quiere = [1, 0]; else if (inp.left) C.quiere = [-1, 0]; else if (inp.down) C.quiere = [0, 1]; else if (inp.up) C.quiere = [0, -1];
      const velC = 72;
      avanzar(C, velC, dt, e => {
        const k = e.tx + ',' + e.ty;
        if (puntos[k]) {
          if (puntos[k] === 'o') { susto = [9, 7, 5][SAVE.dif]; SFX.gorro(); msg = '¡Todo iluminado! Están encandilados'; msgT = 2; }
          else SFX.blip();
          delete puntos[k];
          if (Object.keys(puntos).length === 0) { st = 'gana'; t = 0; stopSong(); SFX.victoria(); msg = '¡Juntaste todas las estrellitas!'; msgT = 4; }
        }
        if (libre(e.tx + e.quiere[0], e.ty + e.quiere[1]) && MAPA[e.ty + e.quiere[1]][e.tx + e.quiere[0]] !== 'G') return e.quiere;
        if (libre(e.tx + e.d[0], e.ty + e.d[1]) && MAPA[e.ty + e.d[1]][e.tx + e.d[0]] !== 'G' && (e.d[0] || e.d[1])) return e.d;
        return null;
      });
      if (C.d[0]) C.face = C.d[0];
      if (C.d[0] || C.d[1]) C.walk += dt * 8;
      // Nocturno y las sombras
      const velF = [42, 52, 62][SAVE.dif];
      for (const f of fant) {
        if (f.espera > 0) { f.espera -= dt; continue; }
        const v = susto > 0 ? 32 : (f.casa ? 90 : velF);
        avanzar(f, v, dt, e => {
          const ops = DIRS.filter(([dx, dy]) => libre(e.tx + dx, e.ty + dy) && !(dx === -e.d[0] && dy === -e.d[1]));
          const lista = ops.length ? ops : DIRS.filter(([dx, dy]) => libre(e.tx + dx, e.ty + dy));
          if (e.casa) { if (e.tx === 9 && e.ty === 5) { e.casa = false; } const obj = [9, 5]; return lista.sort((a, b) => Math.hypot(e.tx + a[0] - obj[0], e.ty + a[1] - obj[1]) - Math.hypot(e.tx + b[0] - obj[0], e.ty + b[1] - obj[1]))[0]; }
          if (susto > 0 || (e.tipo > 0 && Math.random() < 0.35)) return lista[Math.floor(Math.random() * lista.length)];
          const obj = e.tipo === 0 ? [C.tx, C.ty] : [C.tx + C.d[0] * 3 * e.tipo, C.ty + C.d[1] * 3];
          return lista.sort((a, b) => Math.hypot(e.tx + a[0] - obj[0], e.ty + a[1] - obj[1]) - Math.hypot(e.tx + b[0] - obj[0], e.ty + b[1] - obj[1]))[0];
        });
        if (Math.abs(f.x - C.x) < 10 && Math.abs(f.y - C.y) < 10 && !f.casa) {
          if (susto > 0) { f.casa = true; SFX.pisar(); msg = '¡Volvé a tu casita!'; msgT = 1.2; }
          else {
            vidas--; SFX.dolor();
            if (vidas <= 0) { vidas = 3; msg = '¡Otra vez! Las estrellitas que juntaste quedan'; } else msg = '¡Te agarró! Volvés al centro';
            msgT = 2.5; pausa = 1.4; ponerEnInicio(); return;
          }
        }
      }
    },
    draw() {
      ctx.fillStyle = susto > 0 ? '#1a1a46' : '#06061a'; ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < MAPA.length; y++) for (let x = 0; x < 20; x++) {
        const c = MAPA[y][x], px = x * TS, py = y * TS + OY;
        if (c === '#') {
          ctx.fillStyle = '#2a2a6a'; ctx.fillRect(px, py, TS, TS);
          ctx.fillStyle = '#4a4aa0';
          if (!libre(x, y - 1) || y === 0) {} else ctx.fillRect(px, py, TS, 2);
          if (libre(x, y + 1)) ctx.fillRect(px, py + TS - 2, TS, 2);
          if (libre(x - 1, y)) ctx.fillRect(px, py, 2, TS);
          if (libre(x + 1, y)) ctx.fillRect(px + TS - 2, py, 2, TS);
        } else if (c === 'G') { ctx.fillStyle = '#4a3a6a'; ctx.fillRect(px, py + 7, TS, 2); }
        const p = puntos[x + ',' + y];
        if (p === '.') ctx.drawImage(IMG.estrellita_chica, px + 4, py + 4);
        else if (p === 'o') { const s = Math.floor(T * 4) % 2; ctx.drawImage(IMG.estrella_grande, px - s, py - s, 16 + s * 2, 16 + s * 2); }
      }
      // Cata
      const f = (C.d[0] || C.d[1]) ? (Math.floor(C.walk) % 2 ? 1 : 2) : 0;
      ctx.save();
      const cx = Math.round(C.x), cy = Math.round(C.y + OY - 8);
      if (C.face < 0) { ctx.translate(cx + 16, cy); ctx.scale(-1, 1); ctx.drawImage(IMG.cataChica, f * 16, 0, 16, 24, 0, 0, 16, 24); }
      else ctx.drawImage(IMG.cataChica, f * 16, 0, 16, 24, cx, cy, 16, 24);
      ctx.restore();
      // perseguidores
      for (const e of fant) {
        const px = Math.round(e.x), py = Math.round(e.y + OY), enc = susto > 0 && !(susto < 1.5 && Math.floor(T * 8) % 2);
        if (e.casa) { ctx.fillStyle = '#ffffff'; ctx.fillRect(px + 4, py + 6, 3, 3); ctx.fillRect(px + 9, py + 6, 3, 3); continue; }
        if (e.tipo === 0) ctx.drawImage(IMG.nocturno, (enc ? 2 : Math.floor(T * 4) % 2) * 16, 0, 16, 16, px, py, 16, 16);
        else ctx.drawImage(IMG.sombras, (e.col * 3 + (enc ? 2 : Math.floor(T * 4) % 2)) * 16, 0, 16, 16, px, py, 16, 16);
      }
      // oscuridad: solo se ve cerca de Cata (salvo cuando está todo iluminado)
      if (susto <= 0) {
        const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const x = c2.getContext('2d');
        x.fillStyle = 'rgba(4,4,20,0.55)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out';
        const gr = x.createRadialGradient(C.x + 8, C.y + OY + 8, 20, C.x + 8, C.y + OY + 8, 90); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gr; x.beginPath(); x.arc(C.x + 8, C.y + OY + 8, 90, 0, 7); x.fill();
        ctx.drawImage(c2, 0, 0);
      }
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, 13);
      for (let i = 0; i < 3; i++) heart(4 + i * 9, 3, i < vidas);
      ctx.drawImage(IMG.estrellita_chica, 36, 3); drawText(String(Object.keys(puntos).length), 47, 3, '#ffd23f');
      drawText('Nocturno', W - textWidth('Nocturno') - 4, 3, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); const w = textWidth(msg) + 14; panel((W - w) / 2, 84, w, 16); drawTextCenter(msg, W / 2, 88, '#ffffff'); ctx.globalAlpha = 1; }
    }
  };
  window.__pacman = { get puntos() { return puntos; }, get C() { return C; }, get st() { return st; }, get vidas() { return vidas; }, get fant() { return fant; } };
})();
