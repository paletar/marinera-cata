'use strict';
/* =====================================================================
   3-4 LA TORRE DESCOLORIDA — mazmorra estilo Zelda, vista desde arriba.
   Salas de 20x10 bloques. Se camina para todos lados con la palanca,
   B tira pintura (y piedritas cuando aparece la gomera).
   ===================================================================== */
(() => {
  const TS = 16, OX = 0, OY = 18, CW = 20, CH = 10;
  // # pared  . piso  w agua  = puente escondido  B bloque que se empuja  c cofre  C cofre grande
  // T antorcha  V vitral  O ojo (interruptor lejano)  b borrón  m mariposa
  const SALAS = {
    '1,3': { nombre: 'Entrada', puertas: { arriba: 'abierta' }, mapa: [
      '#########..#########', '#..................#', '#..................#', '#..................#', '#..................#',
      '#..................#', '#..................#', '#..................#', '#..................#', '####################'] },
    '1,2': { nombre: 'Salón', puertas: { abajo: 'abierta', izq: 'abierta', der: 'llave:ST' }, mapa: [
      '####################', '#..................#', '#..................#', '#..................#', '...................+',
      '...................+', '#..................#', '#.....b............#', '#..................#', '#########..#########'] },
    '0,2': { nombre: 'Sala del bloque', puertas: { der: 'abierta', arriba: 'abierta' }, cofreOculto: [9, 2, 'llave'], mapa: [
      '#########..#########', '#..................#', '#..................#', '#.......#..#.......#', '#........B..........',
      '#...................', '#.......#..#.......#', '#..................#', '#.....b............#', '####################'] },
    '0,1': { nombre: 'Vitral del sol', puertas: { abajo: 'abierta' }, cofres: { '16,2': 'mapa' }, mapa: [
      '#########V##########', '#..................#', '#...............c..#', '#..................#', '#.....m............#',
      '#..................#', '#..................#', '#..................#', '#..................#', '#########..#########'] },
    '2,2': { nombre: 'Sala de las antorchas', puertas: { izq: 'llave:ST', arriba: 'antorchas' }, mapa: [
      '#########++#########', '#..................#', '#..T...........T...#', '#..................#', '+..........m.......#',
      '+..................#', '#..................#', '#..T...........T...#', '#..................#', '####################'] },
    '2,1': { nombre: 'Vitral del mar', puertas: { abajo: 'abierta', izq: 'abierta' }, cofres: { '14,3': 'gomera' }, mapa: [
      '#########V##########', '#..................#', '#..................#', '#.............C....#', '...................#',
      '...................#', '#.....b............#', '#..................#', '#..................#', '#########..#########'] },
    '1,1': { nombre: 'El canal', puertas: { der: 'abierta', arriba: 'grande' }, cofres: { '3,7': 'llaveG' }, mapa: [
      '####V####++#########', '#...........ww.....#', 'O...........ww.....#', '#...........ww.....#', '#...........==......',
      '#...........==......', '#...........ww.....#', '#..c........ww.....#', '#...........ww.....#', '####################'] },
    '1,0': { nombre: 'Sala de Monocromo', puertas: {}, mapa: [
      '####################', '#..................#', '#..................#', '#..................#', '#..................#',
      '#..................#', '#..................#', '#..................#', '#..................#', '#########..#########'] }
  };
  const ITEM = { llave: ['llave', '¡Una llavecita!'], mapa: ['mapita', '¡El mapa de la torre!'], gomera: ['gomera', '¡La gomera! B: tirar piedritas'], llaveG: ['llave_g', '¡La llave grande!'] };
  let sala, sx, sy, g, P, enem, tiros, est, msg, msgT, levanta, inv, abiertas, visto, llaves, llaveG, gomera, mapa, vitrales, fin, chispas, entrada;

  function cargar(x, y, desde) {
    sx = x; sy = y; sala = SALAS[x + ',' + y]; visto[x + ',' + y] = true;
    if (!sala.g) { // la primera vez se copia la sala
      sala.g = sala.mapa.map(r => r.split(''));
      sala.cofresEst = {}; for (const k in (sala.cofres || {})) sala.cofresEst[k] = false;
      sala.antor = {}; sala.vit = {}; sala.ojo = false;
    }
    g = sala.g;
    enem = [];
    sala.g.forEach((r, ty) => r.forEach((ch, tx) => {
      if (ch === 'b' || ch === 'm') { if (!sala.limpia) enem.push({ tipo: ch, x: tx * TS + 2, y: ty * TS + 4, w: 12, h: 10, vx: 0, vy: 0, t: Math.random() * 2, vivo: true, ph: Math.random() * 6 }); }
    }));
    tiros = []; chispas = [];
    const pos = { abajo: [9.6 * TS, 8 * TS + 4], arriba: [9.6 * TS, 1 * TS + 4], izq: [1 * TS + 2, 4.6 * TS], der: [18 * TS + 2, 4.6 * TS] }[desde] || [9.6 * TS, 8 * TS];
    P.x = pos[0]; P.y = pos[1]; P.vx = 0; P.vy = 0;
    entrada = { x: P.x, y: P.y };
    if (x === 1 && y === 0) { est = 'final'; fin = 0; stopSong(); SFX.victoria(); }
  }
  const celda = (tx, ty) => (tx < 0 || ty < 0 || tx >= CW || ty >= CH) ? ' ' : g[ty][tx];
  function puertaCerrada(lado) {
    const p = (sala.puertas || {})[lado]; if (!p || p === 'abierta') return false;
    if (p.startsWith('llave')) return !abiertas[p];
    if (p === 'antorchas') return Object.keys(sala.antor).length < 4;
    if (p === 'grande') return !abiertas.grande;
    return false;
  }
  function solido(tx, ty, quien) {
    const c = celda(tx, ty);
    if (c === '+' || c === '.') {   // huecos de puertas: cerrados si la puerta está trabada
      if (ty === 0 && (tx === 9 || tx === 10)) return puertaCerrada('arriba');
      if (ty === CH - 1 && (tx === 9 || tx === 10)) return puertaCerrada('abajo');
      if (tx === 0 && (ty === 4 || ty === 5)) return puertaCerrada('izq');
      if (tx === CW - 1 && (ty === 4 || ty === 5)) return puertaCerrada('der');
      return c === '+';
    }
    if (c === '#' || c === 'B' || c === 'c' || c === 'C' || c === 'T' || c === 'V' || c === 'O' || c === 'w') return true;
    if (c === '=') return !sala.ojo;
    if (c === ' ') return quien !== P;
    return false;
  }
  function choca(e, x, y) {
    const x0 = Math.floor(x / TS), x1 = Math.floor((x + e.w - 0.01) / TS), y0 = Math.floor(y / TS), y1 = Math.floor((y + e.h - 0.01) / TS);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (solido(tx, ty, e)) return { tx, ty };
    return null;
  }
  function mover(e, dx, dy) {
    let hit = null;
    if (dx) { const h = choca(e, e.x + dx, e.y); if (h) hit = h; else e.x += dx; }
    if (dy) { const h = choca(e, e.x, e.y + dy); if (h) hit = hit || h; else e.y += dy; }
    return hit;
  }
  function mensaje(t, d) { msg = t; msgT = d || 2.4; }
  function tocar(tx, ty) {   // Cata toca algo de la sala
    const c = celda(tx, ty), k = tx + ',' + ty;
    if ((c === 'c' || c === 'C') && !sala.cofresEst[k]) {
      sala.cofresEst[k] = true; const it = sala.cofres[k];
      est = 'levanta'; levanta = { it, t: 0 }; stopSong(); SFX.gorro();
      if (it === 'llave') llaves++; if (it === 'mapa') mapa = true; if (it === 'gomera') gomera = true; if (it === 'llaveG') llaveG = true;
      mensaje(ITEM[it][1], 2.6);
    } else if (c === 'T' && !sala.antor[k]) {
      sala.antor[k] = true; SFX.control();
      const n = Object.keys(sala.antor).length;
      mensaje(n < 4 ? `Antorchas: ${n} de 4` : '¡Se abrió la puerta!');
      if (n === 4) SFX.sale();
    } else if (c === 'V' && !sala.vit[k]) {
      sala.vit[k] = true; vitrales++; SFX.pelota();
      for (let i = 0; i < 14; i++) chispas.push({ x: tx * TS + 8, y: ty * TS + 12 + OY, vx: (Math.random() - .5) * 120, vy: Math.random() * 90, t: 0 });
      mensaje(`¡Vitral pintado! ${vitrales} de 3`);
    }
  }
  function abrirPuerta(lado) {
    const p = (sala.puertas || {})[lado]; if (!p || !puertaCerrada(lado)) return;
    if (p.startsWith('llave')) { if (llaves > 0) { llaves--; abiertas[p] = true; SFX.sale(); mensaje('¡Puerta abierta!'); } else if (msgT <= 0) mensaje('Necesitás una llavecita'); }
    if (p === 'grande') {
      if (llaveG && vitrales >= 3) { abiertas.grande = true; SFX.sale(); mensaje('¡La sala de Monocromo!'); }
      else if (msgT <= 0) mensaje(!llaveG ? 'Necesitás la llave grande' : `Faltan vitrales: ${vitrales} de 3`);
    }
    if (p === 'antorchas' && msgT <= 0) mensaje('Prendé las 4 antorchas');
  }
  function empujar(tx, ty, dx, dy) {
    const nx = tx + dx, ny = ty + dy;
    if (celda(nx, ny) !== '.') return;
    g[ty][tx] = '.'; g[ny][nx] = 'B'; SFX.bump();
    if (sala.cofreOculto && !sala.ocultoListo) {
      const [cx, cy, it] = sala.cofreOculto; sala.ocultoListo = true; g[cy][cx] = 'c'; sala.cofres = sala.cofres || {}; sala.cofres[cx + ',' + cy] = it; sala.cofresEst[cx + ',' + cy] = false;
      setTimeout(() => { SFX.sale(); mensaje('¡Apareció un cofre!'); }, 300);
    }
  }

  SCENES.mazmorra = {
    enter(sal) {
      window.__salida_mazmorra = (sal && typeof sal === 'object') ? sal : null;
      for (const k in SALAS) delete SALAS[k].g, delete SALAS[k].limpia, delete SALAS[k].ocultoListo;
      P = { x: 0, y: 0, w: 10, h: 8, face: [0, -1], vidas: 3, inv: 0, walk: 0, knock: 0, kx: 0, ky: 0, empuje: 0 };
      abiertas = {}; visto = {}; llaves = 0; llaveG = false; gomera = false; mapa = false; vitrales = 0; msgT = 0; est = 'jugar';
      cargar(1, 3, 'abajo'); mensaje('La torre descolorida', 3);
      setTimeout(() => { if (est === 'jugar') mensaje('Pintá los 3 vitrales', 3); }, 3200);
      playSong('torre');
    },
    update(dt) {
      msgT -= dt;
      for (const c of chispas) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; }
      chispas = chispas.filter(c => c.t < 0.8);
      if (est === 'final') { fin += dt; if (fin > 2.5) { { const sl = window.__salida_mazmorra; if (sl) { if (sl.hecho) SAVE.hechos[sl.hecho] = true; guardar(); go('historieta', sl.hist); } else { SAVE.hechos['3-4'] = true; guardar(); go('historieta', 'fin-3-4'); } } est = 'listo'; } return; }
      if (est === 'listo') return;
      if (est === 'levanta') { levanta.t += dt; if (levanta.t > 2.2) { est = 'jugar'; playSong('torre'); } return; }
      if (est === 'pausa') {
        if (inp.p.start || inp.p.b || inp.p.a) { est = 'jugar'; SFX.back(); }
        if (inp.p.up || inp.p.down) { /* nada */ }
        return;
      }
      if (inp.p.start) { est = 'pausa'; SFX.ok(); return; }
      if (est === 'muere') { fin += dt; if (fin > 1.4) { est = 'jugar'; P.vidas = 3; P.x = entrada.x; P.y = entrada.y; P.inv = 1.5; } return; }
      // moverse
      P.inv = Math.max(0, P.inv - dt);
      let dx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), dy = (inp.down ? 1 : 0) - (inp.up ? 1 : 0);
      if (dx || dy) { P.face = Math.abs(dx) >= Math.abs(dy) && dx ? [dx, 0] : [0, dy || 0]; if (dx && !dy) P.face = [dx, 0]; P.walk += dt * 7; }
      const v = 72 * dt * (dx && dy ? 0.72 : 1);
      if (P.knock > 0) { P.knock -= dt; mover(P, P.kx * dt, P.ky * dt); }
      else {
        const h1 = dx ? mover(P, dx * v, 0) : null, h2 = dy ? mover(P, 0, dy * v) : null;
        const h = h1 || h2;
        if (h) {
          tocar(h.tx, h.ty);
          const c = celda(h.tx, h.ty);
          if (c === 'B') { P.empuje += dt; if (P.empuje > 0.3) { empujar(h.tx, h.ty, h1 ? dx : 0, h1 ? 0 : dy); P.empuje = 0; } } else P.empuje = 0;
          if (h.ty === 0 && (h.tx === 9 || h.tx === 10)) abrirPuerta('arriba');
          if (h.ty === CH - 1 && (h.tx === 9 || h.tx === 10)) abrirPuerta('abajo');
          if (h.tx === 0 && (h.ty === 4 || h.ty === 5)) abrirPuerta('izq');
          if (h.tx === CW - 1 && (h.ty === 4 || h.ty === 5)) abrirPuerta('der');
        } else P.empuje = 0;
      }
      // salir por una puerta
      if (P.y < -4) cargar(sx, sy - 1, 'abajo');
      else if (P.y > CH * TS - 4) cargar(sx, sy + 1, 'arriba');
      else if (P.x < -4) cargar(sx - 1, sy, 'der');
      else if (P.x > CW * TS - 6) cargar(sx + 1, sy, 'izq');
      // tirar (pintura o piedritas con la gomera)
      if (inp.p.b && tiros.length < 2) {
        const [fx, fy] = P.face;
        tiros.push({ x: P.x + 3 + fx * 6, y: P.y + fy * 6 - 4, w: 4, h: 4, vx: fx * 160, vy: fy * 160, t: 0, piedra: gomera, c: Math.floor(Math.random() * 5) });
        SFX.tiro();
      }
      for (const b of tiros) {
        b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt;
        const tx = Math.floor((b.x + 2) / TS), ty = Math.floor((b.y + 2) / TS), c = celda(tx, ty);
        if (c === 'O' && b.piedra && !sala.ojo) { sala.ojo = true; b.fin = true; SFX.pelota(); SFX.sale(); mensaje('¡Apareció un puente!'); continue; }
        if (c === 'O' && !b.piedra && msgT <= 0) mensaje('La pintura no llega... ¿con algo más fuerte?');
        if (c === 'V' && !sala.vit[tx + ',' + ty]) { tocar(tx, ty); b.fin = true; continue; }
        if (c === 'T') { tocar(tx, ty); b.fin = true; continue; }
        if ((c !== '.' && c !== 'w' && c !== '=' && c !== 'b' && c !== 'm' && c !== '+') || b.t > 1.5) { b.fin = true; continue; }
        for (const e of enem) if (e.vivo && overlap(b, e)) { e.vivo = false; b.fin = true; SFX.pisar(); for (let i = 0; i < 6; i++) chispas.push({ x: e.x + 6, y: e.y + OY + 4, vx: (Math.random() - .5) * 90, vy: (Math.random() - .5) * 90, t: 0 }); }
      }
      tiros = tiros.filter(b => !b.fin);
      if (enem.length && enem.every(e => !e.vivo)) sala.limpia = true;
      // enemigos
      const vel = [18, 26, 34][SAVE.dif];
      for (const e of enem) {
        if (!e.vivo) continue;
        e.t -= dt;
        if (e.tipo === 'b') {
          if (e.t <= 0) { e.t = 1 + Math.random() * 1.5; const d = [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]][Math.floor(Math.random() * 5)]; e.vx = d[0] * vel; e.vy = d[1] * vel; }
          if (mover(e, e.vx * dt, e.vy * dt)) { e.vx *= -1; e.vy *= -1; }
        } else {
          e.ph += dt; const tx = (P.x - e.x), ty = (P.y - e.y), d = Math.hypot(tx, ty) || 1;
          e.x += (tx / d * vel * 0.8 + Math.cos(e.ph * 3) * 30) * dt; e.y += (ty / d * vel * 0.8 + Math.sin(e.ph * 4) * 30) * dt;
        }
        if (P.inv <= 0 && overlap(P, e)) {
          P.vidas--; P.inv = 1.4; P.knock = 0.2; const d = Math.hypot(P.x - e.x, P.y - e.y) || 1; P.kx = (P.x - e.x) / d * 140; P.ky = (P.y - e.y) / d * 140; SFX.dolor();
          if (P.vidas <= 0) { est = 'muere'; fin = 0; mensaje('¡Otra vez! Vos podés'); }
        }
      }
    },
    draw() {
      ctx.fillStyle = '#1c1a22'; ctx.fillRect(0, 0, W, H);
      const tinte = vitrales / 3;
      for (let ty = 0; ty < CH; ty++) for (let tx = 0; tx < CW; tx++) {
        const c = g[ty][tx], x = OX + tx * TS, y = OY + ty * TS;
        const piso = () => {
          if (IMG.bg_mazmorra) ctx.drawImage(IMG.bg_mazmorra, x, y, TS, TS, x, y, TS, TS); else { ctx.fillStyle = (tx + ty) % 2 ? '#8a8a96' : '#94949f'; ctx.fillRect(x, y, TS, TS); }
          if (tinte > 0) { ctx.globalAlpha = 0.18 * tinte; ctx.fillStyle = ['#ff6b8a', '#ffd23f', '#6fb8ff', '#7ad08a'][(tx * 3 + ty * 5) % 4]; ctx.fillRect(x, y, TS, TS); ctx.globalAlpha = 1; }
          if (!IMG.bg_mazmorra) { ctx.fillStyle = '#7c7c88'; ctx.fillRect(x, y + 15, TS, 1); ctx.fillRect(x + 15, y, 1, TS); }
        };
        if (c === '#' || c === 'O' || c === 'V') {
          ctx.fillStyle = '#4a4a56'; ctx.fillRect(x, y, TS, TS);
          ctx.fillStyle = '#5c5c6a'; ctx.fillRect(x + 1, y + 1, 6, 6); ctx.fillRect(x + 9, y + 1, 6, 6); ctx.fillRect(x + 5, y + 9, 6, 6);
          if (c === 'O') ctx.drawImage(sala.ojo ? IMG.ojo_on : IMG.ojo, x + 4, y + 3);
          if (c === 'V') ctx.drawImage(sala.vit[tx + ',' + ty] ? IMG.vitral_c : IMG.vitral, x + 2, y + 2);
        } else if (c === 'w' || (c === '=' && !sala.ojo)) {
          ctx.fillStyle = '#3c5a78'; ctx.fillRect(x, y, TS, TS); ctx.fillStyle = '#5a7c9c'; ctx.fillRect(x + ((Math.floor(T * 2) + tx + ty) % 4) * 4, y + 6, 5, 1);
        } else {
          piso();
          if (c === '=') { ctx.fillStyle = '#b07a3a'; ctx.fillRect(x, y + 1, TS, TS - 2); ctx.fillStyle = '#7a4a24'; for (let k = 0; k < 4; k++) ctx.fillRect(x + k * 4, y + 1, 1, TS - 2); }
          if (c === 'B') { ctx.fillStyle = '#2a2a34'; ctx.fillRect(x, y, TS, TS); ctx.fillStyle = '#6a6a78'; ctx.fillRect(x + 1, y + 1, 14, 14); ctx.fillStyle = '#8a8a98'; ctx.fillRect(x + 2, y + 2, 12, 3); }
          if (c === 'c') ctx.drawImage(sala.cofresEst[tx + ',' + ty] ? IMG.cofre_ab : IMG.cofre, x + 1, y + 4);
          if (c === 'C') { const im = sala.cofresEst[tx + ',' + ty] ? IMG.cofre_ab : IMG.cofre; ctx.drawImage(im, 0, 0, 14, 9, x - 6, y - 2, 28, 18); }
          if (c === 'T') {
            ctx.drawImage(IMG.antorcha, x + 4, y + 6);
            if (sala.antor[tx + ',' + ty]) { const f = Math.floor(T * 10) % 2; ctx.fillStyle = ['#ff6b8a', '#ffd23f', '#6fb8ff', '#7ad08a'][(tx + ty) % 4]; ctx.fillRect(x + 6, y + 1 + f, 4, 5); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 7, y + 3 + f, 2, 2); }
          }
        }
      }
      // puertas cerradas
      const dibPuerta = (lado, x, y, w, h) => {
        if (!puertaCerrada(lado)) return;
        const p = sala.puertas[lado];
        ctx.fillStyle = '#5a3418'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
        if (p.startsWith('llave')) ctx.drawImage(IMG.llave, x + w / 2 - 5, y + h / 2 - 3);
        if (p === 'grande') ctx.drawImage(IMG.llave_g, x + w / 2 - 6, y + h / 2 - 3);
        if (p === 'antorchas') { ctx.fillStyle = '#2a1408'; ctx.fillRect(x + w / 2 - 6, y + h / 2 - 1, 12, 2); }
      };
      dibPuerta('arriba', OX + 9 * TS, OY, 32, 16); dibPuerta('abajo', OX + 9 * TS, OY + 9 * TS, 32, 16);
      dibPuerta('izq', OX, OY + 4 * TS, 16, 32); dibPuerta('der', OX + 19 * TS, OY + 4 * TS, 16, 32);
      // enemigos
      for (const e of enem) {
        if (!e.vivo) continue;
        if (e.tipo === 'b') ctx.drawImage(IMG.borron, (Math.floor(T * 4) % 2) * 16, 0, 16, 12, Math.round(e.x - 2), Math.round(e.y - 2 + OY), 16, 12);
        else ctx.drawImage(IMG.mariposa, (Math.floor(T * 12) % 2) * 16, 0, 16, 12, Math.round(e.x - 2), Math.round(e.y - 4 + OY), 16, 12);
      }
      // Cata
      if (!(P.inv > 0 && Math.floor(T * 16) % 2) && est !== 'muere') {
        const img = IMG.cataChica, quieto = !(inp.left || inp.right || inp.up || inp.down) || est !== 'jugar';
        const f = est === 'levanta' ? 3 : (quieto ? 0 : (Math.floor(P.walk) % 2 ? 1 : 2));
        const x = Math.round(P.x - 3), y = Math.round(P.y + P.h - 24 + OY);
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 3, y + 22, 10, 3);
        ctx.save();
        if (P.face[0] < 0) { ctx.translate(x + 16, y); ctx.scale(-1, 1); ctx.drawImage(img, f * 16, 0, 16, 24, 0, 0, 16, 24); }
        else ctx.drawImage(img, f * 16, 0, 16, 24, x, y, 16, 24);
        ctx.restore();
        if (est === 'levanta') { const im = IMG[ITEM[levanta.it][0]]; if (im) ctx.drawImage(im, x + 8 - im.width / 2, y - im.height - 2); for (let i = 0; i < 4; i++) { const a = T * 3 + i * 1.57; ctx.fillStyle = '#ffd23f'; ctx.fillRect(Math.round(x + 8 + Math.cos(a) * 14), Math.round(y - 6 + Math.sin(a) * 8), 2, 2); } }
      }
      for (const b of tiros) {
        if (b.piedra) ctx.drawImage(IMG.piedrita, Math.round(b.x), Math.round(b.y + OY));
        else { const im = IMG[['gp_r', 'gp_a', 'gp_y', 'gp_v', 'gp_m'][b.c]]; ctx.drawImage(im, Math.round(b.x + 2 - im.width / 2), Math.round(b.y + 2 - im.height / 2 + OY)); }
      }
      for (const c of chispas) { ctx.fillStyle = Math.floor(c.t * 20) % 2 ? '#fff6c0' : '#ffd23f'; ctx.fillRect(Math.round(c.x), Math.round(c.y), 2, 2); }
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, 16);
      for (let i = 0; i < 3; i++) heart(4 + i * 9, 4, i < P.vidas);
      ctx.drawImage(IMG.llave, 36, 4); drawText('x' + llaves, 48, 4, '#ffffff');
      if (llaveG) ctx.drawImage(IMG.llave_g, 70, 3);
      if (gomera) ctx.drawImage(IMG.gomera, 88, 3);
      ctx.drawImage(IMG.vitral, 0, 0, 12, 12, 104, 2, 11, 11); drawText(vitrales + '/3', 118, 4, '#ffd23f');
      drawText('3-4 La torre', W - textWidth('3-4 La torre') - 66, 4, '#ffd23f');
      // minimapa
      for (const k in SALAS) {
        const [x, y] = k.split(',').map(Number);
        if (!visto[k] && !mapa) continue;
        ctx.fillStyle = (x === sx && y === sy) ? '#ffd23f' : (visto[k] ? '#c8c8d4' : '#6a6a78');
        ctx.fillRect(W - 60 + x * 18, 2 + y * 3, 16, 2);
      }
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); const w = textWidth(msg) + 14; panel((W - w) / 2, H - 22, w, 16); drawTextCenter(msg, W / 2, H - 18, '#ffffff'); ctx.globalAlpha = 1; }
      if (est === 'pausa') {
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
        panel(70, 40, 180, 90); drawTextCenter('PAUSA', 160, 48, '#ffd23f');
        for (const k in SALAS) {
          const [x, y] = k.split(',').map(Number); if (!visto[k] && !mapa) continue;
          ctx.fillStyle = (x === sx && y === sy) ? '#ffd23f' : (visto[k] ? '#c8c8d4' : '#6a6a78'); ctx.fillRect(124 + x * 26, 62 + y * 14, 22, 11);
        }
        drawTextCenter('START: seguir', 160, 120, '#9dffa0');
      }
      if (est === 'final') { ctx.fillStyle = `rgba(255,255,255,${Math.min(0.8, fin / 2)})`; ctx.fillRect(0, 0, W, H); drawTextCenter(window.__salida_mazmorra ? '¡El mapa de la brújula!' : '¡La sala de Monocromo!', 160, 86, '#28180f'); }
    }
  };
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  window.__mazmorra = { get P() { return P; }, get sala() { return sala; }, get est() { return est; }, get pos() { return [sx, sy]; }, get datos() { return { llaves, llaveG, gomera, mapa, vitrales }; }, cargar: (x, y, d) => cargar(x, y, d) };
})();
