'use strict';
/* =====================================================================
   8-2 LOS ANDAMIOS DE TULA — estilo Donkey Kong.
   Tula camina y su caparazón se mueve: los barriles del depósito se
   sueltan y bajan rodando por las tablas. Cata sube por las escaleras,
   salta los barriles, agarra el martillo y rompe la puerta de arriba.
   Dos pantallas: la cubierta y la bodega.
   ===================================================================== */
(() => {
  const DIF = [
    { vel: 34, cada: 3.4, fuego: [0.10, 0.25], escalera: 0.15, martillo: 11, vidas: 5 },
    { vel: 44, cada: 2.8, fuego: [0.18, 0.32], escalera: 0.25, martillo: 9, vidas: 4 },
    { vel: 54, cada: 2.2, fuego: [0.25, 0.40], escalera: 0.35, martillo: 8, vidas: 3 }];
  const D = () => DIF[SAVE.dif];
  // pantallas: pisos (y, desde, hasta), escaleras (x, piso de abajo), martillos, botellas, puerta
  const CONF = {};
  const PANTALLAS_82 = [
    { nombre: 'La cubierta', pisos: [[168, 4, 316], [134, 24, 316], [100, 4, 296], [66, 24, 316], [32, 4, 296]],
      escaleras: [[250, 0], [120, 0], [70, 1], [210, 1], [260, 2], [150, 2], [60, 3], [180, 3]],
      martillos: [[40, 2], [120, 4]], botellas: [[300, 1], [36, 3]], puerta: 272, fondo: 'cubierta' },
    { nombre: 'La bodega', pisos: [[170, 4, 316], [143, 4, 296], [116, 24, 316], [89, 4, 296], [62, 24, 316], [35, 4, 296]],
      escaleras: [[260, 0], [90, 0], [60, 1], [200, 1], [250, 2], [130, 2], [70, 3], [220, 3], [270, 4], [140, 4]],
      martillos: [[280, 1], [40, 3]], botellas: [[290, 2]], puerta: 272, fondo: 'bodega' }];
  // 8-4: bajar por el barco encallado (la escotilla está abajo)
  const PANTALLAS_84 = [
    { nombre: 'La cubierta del barco', pisos: [[168, 4, 316], [134, 24, 316], [100, 4, 296], [66, 24, 316], [32, 4, 296]],
      escaleras: [[260, 0], [110, 0], [60, 1], [220, 1], [250, 2], [140, 2], [70, 3], [200, 3]],
      martillos: [[200, 1], [250, 3]], botellas: [[280, 2], [40, 1]], puerta: 272, fondo: 'barco' },
    { nombre: 'Los camarotes', pisos: [[170, 4, 316], [143, 4, 296], [116, 24, 316], [89, 4, 296], [62, 24, 316], [35, 4, 296]],
      escaleras: [[250, 0], [100, 0], [70, 1], [230, 1], [260, 2], [120, 2], [60, 3], [210, 3], [250, 4], [130, 4]],
      martillos: [[180, 1], [60, 4]], botellas: [[280, 3]], puerta: 272, fondo: 'camarote' }];
  CONF['8-2'] = { pantallas: PANTALLAS_82, baja: false };
  CONF['8-4'] = { pantallas: PANTALLAS_84, baja: true };
  let conf = CONF['8-2'], PANTALLAS = PANTALLAS_82;
  const pisoPuerta = () => conf.baja ? 0 : PANTALLAS[pan].pisos.length - 1;
  let st, t, pan, P, barriles, fogatas, piezas, martilloT, martillos, botellas, puertaVida, golpeT, vidas, saltos, msg, msgT, flash;
  let deposT, ola, olaT, olaDir, pisoT, pisoAnt, gaviota, pulpo, fondos = {}, barrilFuego = null, juntadas;
  const Y = f => PANTALLAS[pan].pisos[f][0];
  const piso = f => PANTALLAS[pan].pisos[f];
  function hacerFondo(tipo) {
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d');
    const im = IMG[(tipo === 'cubierta' || tipo === 'barco') ? 'bg_dk_cubierta' : 'bg_dk_bodega'];
    if (im) { g.drawImage(im, 0, 0, 320, 180); g.fillStyle = 'rgba(20,10,30,0.22)'; g.fillRect(0, 0, 320, 180); return c; }
    if (tipo === 'cubierta') {
      const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, '#7ec8f0'); gr.addColorStop(0.6, '#c8ecff'); gr.addColorStop(1, '#ffe8c0');
      g.fillStyle = gr; g.fillRect(0, 0, 320, 180);
      g.fillStyle = '#4a9ad0'; g.fillRect(0, 120, 320, 60); g.fillStyle = '#6ab4e0'; for (let k = 0; k < 320; k += 12) g.fillRect(k + (k % 24 ? 3 : 0), 124 + (k % 5) * 9, 6, 1);
      // el caparazón de Tula (lomas verdes a los costados)
      g.fillStyle = '#3e8a4a'; g.beginPath(); g.ellipse(160, 196, 230, 70, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#2e6a3a'; for (const [x, y] of [[60, 150], [130, 136], [200, 138], [270, 152]]) { g.beginPath(); g.ellipse(x, y, 26, 12, 0, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,0.8)'; for (const [x, y, s] of [[40, 20, 1], [200, 34, 1.3], [280, 14, 0.8]]) { g.fillRect(x, y, 30 * s, 6 * s); g.fillRect(x + 6, y - 4 * s, 16 * s, 5 * s); }
      // mástil
      g.fillStyle = '#6b3818'; g.fillRect(12, 0, 5, 30); g.fillStyle = '#f0e6d0'; g.fillRect(18, 2, 2, 2);
    } else if (tipo === 'barco') {
      const gr = g.createLinearGradient(0, 0, 0, 180); gr.addColorStop(0, '#f0a868'); gr.addColorStop(0.55, '#ffd8a0'); gr.addColorStop(1, '#6ab4e0');
      g.fillStyle = gr; g.fillRect(0, 0, 320, 180);
      g.fillStyle = '#5a3018'; g.beginPath(); g.moveTo(0, 30); g.lineTo(320, 20); g.lineTo(320, 180); g.lineTo(0, 180); g.fill();
      for (let y = 30; y < 180; y += 12) { g.fillStyle = y % 24 ? '#6b3a1c' : '#7a4422'; g.fillRect(0, y, 320, 10); }
      g.fillStyle = '#3a1e0e'; g.fillRect(150, 0, 8, 30); g.fillStyle = '#f0e6d0'; g.beginPath(); g.moveTo(158, 2); g.lineTo(200, 10); g.lineTo(160, 26); g.fill();
      for (const x of [60, 160, 260]) { g.fillStyle = '#2a180e'; g.beginPath(); g.arc(x, 50, 7, 0, 7); g.fill(); g.fillStyle = '#ffd8a0'; g.beginPath(); g.arc(x, 50, 4, 0, 7); g.fill(); }
    } else if (tipo === 'camarote') {
      g.fillStyle = '#2e1c12'; g.fillRect(0, 0, 320, 180);
      for (let y = 0; y < 180; y += 10) { g.fillStyle = y % 20 ? '#382216' : '#40281a'; g.fillRect(0, y, 320, 9); }
      for (const x of [50, 150, 250]) { g.fillStyle = '#5a3820'; g.fillRect(x, 20, 30, 40); g.fillStyle = '#2a180e'; g.fillRect(x + 3, 23, 24, 34); g.fillStyle = '#806040'; g.fillRect(x + 4, 40, 22, 3); }
      g.fillStyle = 'rgba(70,150,210,0.55)'; g.fillRect(0, 160, 320, 20); g.fillStyle = 'rgba(200,236,255,0.6)'; for (let k = 0; k < 320; k += 16) g.fillRect(k, 160, 8, 1);
      for (const x of [90, 200, 290]) { g.fillStyle = '#6ab4e0'; g.fillRect(x, 0, 1, 6); g.fillRect(x, 70, 1, 3); }
    } else {
      g.fillStyle = '#3a2214'; g.fillRect(0, 0, 320, 180);
      for (let y = 0; y < 180; y += 10) { g.fillStyle = y % 20 ? '#43281a' : '#4b2e1c'; g.fillRect(0, y, 320, 9); g.fillStyle = '#2a180e'; g.fillRect(0, y + 9, 320, 1); }
      for (let x = 30; x < 320; x += 70) { g.fillStyle = '#2a180e'; g.fillRect(x, 0, 6, 180); g.fillStyle = '#5a3820'; g.fillRect(x, 0, 2, 180); }
      // ojos de buey con mar
      for (const x of [70, 170, 270]) { g.fillStyle = '#b08040'; g.beginPath(); g.arc(x, 14, 9, 0, 7); g.fill(); g.fillStyle = '#4a9ad0'; g.beginPath(); g.arc(x, 14, 6, 0, 7); g.fill(); g.fillStyle = '#c8ecff'; g.fillRect(x - 3, 11, 2, 2); }
      // farolitos
      for (const x of [120, 220]) { g.fillStyle = 'rgba(255,200,90,0.12)'; g.beginPath(); g.arc(x, 40, 28, 0, 7); g.fill(); g.fillStyle = '#ffd23f'; g.fillRect(x - 2, 36, 4, 6); }
    }
    return c;
  }
  function hacerBarrilFuego() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 16; const g = c.getContext('2d');
    g.drawImage(IMG.barril, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,60,20,0.45)'; g.fillRect(0, 0, 64, 16); return c;
  }
  function armarPantalla(i) {
    pan = i; const p = PANTALLAS[i];
    const fi = conf.baja ? p.pisos.length - 1 : 0;
    P = { x: conf.baja ? 270 : 24, f: fi, y: Y(fi), vy: 0, aire: false, trepa: null, face: conf.baja ? -1 : 1, inv: 0, paso: 0 };
    barriles = []; fogatas = []; piezas = []; martilloT = 0; golpeT = 0; deposT = conf.baja ? 3.5 : 1.5; olaT = 7; ola = 0; olaDir = 1; pisoT = 0; pisoAnt = 0;
    martillos = p.martillos.map(([x, f]) => ({ x, f, ok: false }));
    botellas = p.botellas.map(([x, f]) => ({ x, f, ok: false }));
    puertaVida = 3; vidas = D().vidas; gaviota = null; pulpo = { y: 0, huye: 0, risa: 0 };
    msg = conf.baja ? (i === 0 ? '¡Bajá hasta la escotilla!' : '¡Más abajo! Ojo con el fuego') : (i === 0 ? '¡Saltá los barriles con A!' : '¡La bodega! Ojo con el fuego'); msgT = 3.5;
  }
  function velBarril(b) {
    let v = D().vel * (pan === 1 ? 1.12 : 1) * (b.fuego ? 0.75 : 1);
    if (ola > 0) v *= (b.dir === olaDir ? 1.6 : 0.7);
    return v;
  }
  function soltarBarril() {
    const fuego = Math.random() < D().fuego[pan];
    const top = PANTALLAS[pan].pisos.length - 1;
    barriles.push({ x: 46, f: top, y: Y(top), vy: 0, dir: 1, est: 'rueda', fuego, rot: 0, saltado: false });
    pulpo.risa = 0.8; tone(70, now(), 0.35, 'triangle', 0.16, null, 50);
  }
  function lastimar() {
    if (P.inv > 0) return;
    vidas--; P.inv = 1.6; flash = 0.3; SFX.dolor();
    if (vidas <= 0) { msg = '¡Uy! Probá otra vez'; msgT = 2; const b = botellas.map(x => x.ok); armarPantalla(pan); botellas.forEach((x, i) => x.ok = b[i]); }
  }
  SCENES.dk = {
    enter(id) {
      conf = CONF[id] || CONF['8-2']; PANTALLAS = conf.pantallas;
      for (const k of ['cubierta', 'bodega', 'barco', 'camarote']) if (!fondos[k]) fondos[k] = hacerFondo(k);
      if (!barrilFuego) barrilFuego = hacerBarrilFuego();
      st = 'jugar'; t = 0; saltos = 0; juntadas = 0; flash = 0; armarPantalla(0);
      playSong('tortuga');
    },
    update(dt) {
      t += dt; msgT -= dt; flash = Math.max(0, flash - dt);
      if (st === 'gana') { if (t > 3) { if (conf.baja) go('historieta', 'medio-8-4'); else { SAVE.hechos['8-2'] = true; guardar(); go('historieta', 'fin-8-2'); } st = 'listo'; } return; }
      if (st === 'pasa') { if (t > 2) { armarPantalla(1); st = 'jugar'; } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      const p = PANTALLAS[pan], top = p.pisos.length - 1, pp = pisoPuerta();
      // ---- Tula se mueve (ola) ----
      olaT -= dt; ola = Math.max(0, ola - dt);
      if (olaT <= 0) { olaT = 9 + Math.random() * 4; ola = 3; olaDir = Math.random() < 0.5 ? -1 : 1; msg = '¡Tula se mueve!'; msgT = 2; pulpo.risa = 2; tone(55, now(), 0.6, 'triangle', 0.2, null, 40); }
      // ---- depósito de barriles ----
      deposT -= dt * (ola > 0 ? 1.6 : 1);
      if (deposT <= 0 && pulpo.huye <= 0) { deposT = D().cada * (0.8 + Math.random() * 0.4); soltarBarril(); }
      // ---- Cata ----
      P.inv = Math.max(0, P.inv - dt);
      if (P.trepa) {
        const e = P.trepa, y0 = Y(e.f), y1 = Y(e.f + 1);
        if (inp.up) P.y -= 42 * dt; else if (inp.down) P.y += 42 * dt;
        P.paso += (inp.up || inp.down) ? dt * 8 : 0;
        if (P.y <= y1) { P.y = y1; P.f = e.f + 1; P.trepa = null; }
        else if (P.y >= y0) { P.y = y0; P.f = e.f; P.trepa = null; }
      } else {
        let vx = 0; if (inp.left) vx -= 70; if (inp.right) vx += 70;
        if (vx) { P.face = Math.sign(vx); P.paso += dt * 10; }
        P.x = Math.max(6, Math.min(314, P.x + vx * dt));
        if (!P.aire && inp.p.a) { P.aire = true; P.vy = -175; SFX.jump(); }
        if (P.aire || P.cae) {
          P.vy += 620 * dt; P.y += P.vy * dt;
          // aterriza en el piso de abajo más cercano
          for (let f = top; f >= 0; f--) { const [py, a, z] = piso(f); if (P.x >= a && P.x <= z && P.vy > 0 && P.y >= py && P.y - P.vy * dt <= py + 0.5) { P.y = py; P.f = f; P.aire = false; P.cae = false; P.vy = 0; break; } }
          if (P.y > 190) { P.y = Y(0); P.f = 0; P.aire = false; P.cae = false; P.vy = 0; }
        } else {
          const [, a, z] = piso(P.f);
          if (P.x < a || P.x > z) { P.cae = true; P.vy = 0; }
          // escaleras
          for (const [lx, lf] of p.escaleras) {
            if (Math.abs(P.x - lx) > 6) continue;
            if (inp.up && lf === P.f && P.f < top) { P.trepa = { x: lx, f: lf }; P.x = lx; break; }
            if (inp.down && lf + 1 === P.f) { P.trepa = { x: lx, f: lf }; P.x = lx; P.y += 1; break; }
          }
        }
      }
      // ---- martillo ----
      martilloT = Math.max(0, martilloT - dt); golpeT = Math.max(0, golpeT - dt);
      for (const m of martillos) if (!m.ok && !P.trepa && P.f === m.f && Math.abs(P.x - m.x) < 10 && Math.abs(P.y - Y(m.f)) < 14) { m.ok = true; martilloT = D().martillo; SFX.gorro(); msg = '¡Martillo! ¡Rompé todo!'; msgT = 2.5; }
      // ---- botellas con mensaje ----
      for (const b of botellas) if (!b.ok && P.f === b.f && Math.abs(P.x - b.x) < 9 && Math.abs(P.y - Y(b.f)) < 14) { b.ok = true; juntadas++; SFX.bombon(); msg = '¡Una botella con un mensaje!'; msgT = 2; }
      // ---- puerta ----
      if (P.f === pp && !P.trepa && P.x > p.puerta - 14) {
        P.x = p.puerta - 14;
        if (martilloT > 0) {
          if (golpeT <= 0) { golpeT = 0.45; puertaVida--; SFX.romper(); flash = 0.15; for (let i = 0; i < 6; i++) piezas.push({ x: p.puerta, y: Y(top) - 12, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, t: 0 }); }
          if (puertaVida <= 0) {
            stopSong(); SFX.victoria(); t = 0;
            if (pan === 0) { st = 'pasa'; msg = conf.baja ? '¡A los camarotes!' : '¡Bajando a la bodega!'; msgT = 2; } else { st = 'gana'; msg = conf.baja ? '¡Abajo está todo inundado!' : '¡Saliste de los andamios de Tula!'; msgT = 3; }
            return;
          }
        } else { if (msgT <= 0) { msg = '¡Necesitás el martillo!'; msgT = 2; } }
      }
      // el pulpo se escapa cuando Cata llega arriba
      if (P.f === pp && pulpo.huye <= 0) { pulpo.huye = 0.01; msg = '¡El pulpo se asustó y se fue!'; msgT = 2; SFX.sale(); }
      if (pulpo.huye > 0) pulpo.huye += dt;
      pulpo.risa = Math.max(0, pulpo.risa - dt);
      // ---- gaviota ayudante ----
      if (P.f !== pisoAnt) { pisoAnt = P.f; pisoT = 0; gaviota = null; } else pisoT += dt;
      if (pisoT > 12 && !gaviota && P.f !== pp) {
        const ls = p.escaleras.filter(e => conf.baja ? e[1] + 1 === P.f : e[1] === P.f).sort((a, b) => Math.abs(a[0] - P.x) - Math.abs(b[0] - P.x));
        if (ls.length) { gaviota = { x: P.x < 160 ? 340 : -20, y: 10, tx: ls[0][0], ty: Y(conf.baja ? P.f : P.f + 1) - 30 }; msg = '¡La gaviota te muestra la escalera!'; msgT = 2.5; }
      }
      if (gaviota) { gaviota.x += (gaviota.tx + Math.cos(T * 3) * 14 - gaviota.x) * dt * 2; gaviota.y += (gaviota.ty + Math.sin(T * 3) * 5 - gaviota.y) * dt * 2; }
      // ---- barriles ----
      for (const b of barriles) {
        b.rot += dt * 8 * b.dir;
        if (b.est === 'rueda') {
          b.x += b.dir * velBarril(b) * dt;
          const [, a, z] = piso(b.f);
          if (b.f === 0) {
            if (b.fuego && !b.prendio && Math.random() < dt * 0.5) { b.prendio = true; b.fin = true; fogatas.push({ x: b.x, t: 3.5 }); }
            if (b.x < -10 || b.x > 330) b.fin = true;
          } else if (b.x < a - 4 || b.x > z + 4) { b.est = 'cae'; b.vy = 0; }
          else if (!b.decidio) {
            for (const [lx, lf] of p.escaleras) if (lf === b.f - 1 && Math.abs(b.x - lx) < 2) { b.decidio = true; if (Math.random() < D().escalera) { b.est = 'escalera'; b.x = lx; } break; }
          }
          if (b.decidio && !p.escaleras.some(([lx, lf]) => lf === b.f - 1 && Math.abs(b.x - lx) < 6)) b.decidio = false;
        } else {
          b.vy += (b.est === 'cae' ? 500 : 0) * dt; b.y += (b.est === 'cae' ? b.vy : 45) * dt;
          if (b.y >= Y(b.f - 1)) { b.f--; b.y = Y(b.f); b.est = 'rueda'; b.dir = b.est === 'escalera' ? -b.dir : -b.dir; b.decidio = true; tone(90, now(), 0.15, 'triangle', 0.1, null, 60); }
        }
        if (b.est === 'rueda') b.y = Y(b.f);
        // choque con Cata
        const dx = Math.abs(b.x - P.x), cy = b.y - 7, pTop = P.y - 22;
        if (dx < 10 && cy + 6 > pTop && cy - 6 < P.y) {
          if (martilloT > 0) { b.fin = true; saltos++; SFX.romper(); for (let i = 0; i < 5; i++) piezas.push({ x: b.x, y: cy, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 80, t: 0 }); }
          else lastimar();
        } else if (!b.saltado && P.aire && dx < 8 && P.y < cy - 2 && Math.abs(P.f - b.f) <= 0 && b.est === 'rueda') { b.saltado = true; saltos++; SFX.pisar(); msg = '¡Salto!'; msgT = 0.7; }
      }
      barriles = barriles.filter(b => !b.fin);
      for (const f of fogatas) { f.t -= dt; if (Math.abs(f.x - P.x) < 9 && P.f === 0 && !P.trepa && P.y > Y(0) - 10) { if (martilloT > 0) f.t = 0; else lastimar(); } }
      fogatas = fogatas.filter(f => f.t > 0);
      for (const q of piezas) { q.t += dt; q.vy += 400 * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
      piezas = piezas.filter(q => q.t < 1);
    },
    draw() {
      const p = PANTALLAS[pan], top = p.pisos.length - 1;
      ctx.fillStyle = '#28180f'; ctx.fillRect(0, 0, W, H);
      ctx.save();
      if (ola > 0) { const a = Math.sin(Math.min(1, (3 - ola) * 2) * Math.PI / 2) * Math.min(1, ola) * 0.035 * olaDir; ctx.translate(160, 90); ctx.rotate(a); ctx.translate(-160, -90); }
      ctx.drawImage(fondos[p.fondo], 0, 0);
      // escaleras
      for (const [lx, lf] of p.escaleras) {
        const y0 = Y(lf), y1 = Y(lf + 1);
        ctx.fillStyle = '#c89048'; ctx.fillRect(lx - 6, y1, 2, y0 - y1); ctx.fillRect(lx + 4, y1, 2, y0 - y1);
        for (let y = y1 + 4; y < y0; y += 6) { ctx.fillStyle = '#e8b868'; ctx.fillRect(lx - 4, y, 8, 2); }
      }
      // tablas (pisos inclinaditos con remaches)
      for (let f = 0; f <= top; f++) {
        const [py, a, z] = p.pisos[f];
        ctx.fillStyle = '#8a4a20'; ctx.fillRect(a - 4, py, z - a + 8, 6);
        ctx.fillStyle = '#c8783a'; ctx.fillRect(a - 4, py, z - a + 8, 2);
        ctx.fillStyle = '#4a2410'; for (let x = a; x <= z; x += 16) { ctx.fillRect(x, py + 3, 2, 2); ctx.fillRect(x + 8, py, 1, 6); }
      }
      // depósito de barriles y pulpo arriba a la izquierda
      const ty = Y(top);
      for (let i = 0; i < 3; i++) ctx.drawImage(IMG.barril, 0, 0, 16, 16, 2 + (i % 2) * 8, ty - 15 - (i > 1 ? 12 : 0), 16, 16);
      if (pulpo.huye < 1.5) {
        const px = 30, py = ty - 9 - pulpo.huye * 60 + Math.sin(T * (pulpo.risa > 0 ? 18 : 3)) * (pulpo.risa > 0 ? 2 : 1);
        ctx.fillStyle = '#e06aa8'; ctx.beginPath(); ctx.ellipse(px, py, 8, 7, 0, 0, 7); ctx.fill();
        for (let k = -2; k <= 2; k++) { ctx.fillRect(px + k * 3 - 1, py + 4, 2, 6 + ((k + Math.floor(T * 6)) % 2)); }
        ctx.fillStyle = '#ffffff'; ctx.fillRect(px - 5, py - 3, 3, 3); ctx.fillRect(px + 2, py - 3, 3, 3);
        ctx.fillStyle = '#28180f'; ctx.fillRect(px - 4, py - 2, 2, 2); ctx.fillRect(px + 3, py - 2, 2, 2);
        if (pulpo.risa > 0) { ctx.fillRect(px - 2, py + 1, 4, 2); drawText('ja ja', px + 10, py - 12, '#ffffff', 1, '#28180f'); }
      }
      // puerta
      if (puertaVida > 0) {
        const dx = p.puerta, dy = Y(pisoPuerta()) - 26;
        ctx.fillStyle = '#5a3018'; ctx.fillRect(dx - 2, dy, 22, 26); ctx.fillStyle = '#a0602c'; ctx.fillRect(dx, dy + 2, 18, 24);
        ctx.fillStyle = '#5a3018'; for (let k = 0; k < 3; k++) ctx.fillRect(dx + 1 + k * 6, dy + 2, 1, 24);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(dx + 3, dy + 13, 2, 2);
        if (puertaVida < 3) { ctx.fillStyle = '#28180f'; ctx.fillRect(dx + 6, dy + 6, 2, 10); ctx.fillRect(dx + 8, dy + 12, 4, 2); }
        if (puertaVida < 2) { ctx.fillRect(dx + 11, dy + 4, 2, 14); ctx.fillRect(dx + 4, dy + 18, 8, 2); }
      }
      // martillos y botellas
      for (const m of martillos) if (!m.ok) {
        const mx = m.x, my = Y(m.f) - 14 + Math.sin(T * 3 + mx) * 1.5;
        ctx.fillStyle = '#8a5a2a'; ctx.fillRect(mx - 1, my, 2, 11); ctx.fillStyle = '#c8c8d8'; ctx.fillRect(mx - 5, my - 2, 10, 5); ctx.fillStyle = '#8888a0'; ctx.fillRect(mx - 5, my + 2, 10, 1);
      }
      for (const b of botellas) if (!b.ok) {
        const bx = b.x, by = Y(b.f) - 12 + Math.sin(T * 4 + bx) * 1.5;
        ctx.fillStyle = 'rgba(120,220,180,0.85)'; ctx.fillRect(bx - 3, by, 6, 10); ctx.fillRect(bx - 1, by - 3, 2, 3);
        ctx.fillStyle = '#f0e6d0'; ctx.fillRect(bx - 1, by + 3, 2, 5); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(bx - 1, by - 4, 2, 1);
      }
      // fogatas
      for (const f of fogatas) for (let k = 0; k < 4; k++) { ctx.fillStyle = ['#ff6b20', '#ffd23f', '#ff3b30', '#ffe890'][(k + Math.floor(T * 10)) % 4]; ctx.fillRect(f.x - 5 + k * 3, Y(0) - 4 - ((k * 3 + Math.floor(T * 12)) % 6), 3, 4); }
      // barriles
      for (const b of barriles) {
        const fr = ((Math.floor(b.rot) % 4) + 4) % 4, img = b.fuego ? barrilFuego : IMG.barril;
        ctx.drawImage(img, fr * 16, 0, 16, 16, Math.round(b.x - 8), Math.round(b.y - 15), 16, 16);
        if (b.fuego) for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#ff6b20', '#ffd23f', '#ff3b30'][(k + Math.floor(T * 12)) % 3]; ctx.fillRect(Math.round(b.x - 4 + k * 3), Math.round(b.y - 18 - ((k + Math.floor(T * 14)) % 3)), 2, 3); }
      }
      for (const q of piezas) { ctx.fillStyle = '#8a4a20'; ctx.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
      // Cata
      if (!(P.inv > 0 && Math.floor(T * 16) % 2)) {
        const fr = P.aire ? 3 : (P.trepa ? (Math.floor(P.paso) % 2 ? 1 : 2) : (inp.left || inp.right ? 1 + Math.floor(P.paso) % 2 : 0));
        const cx = Math.round(P.x - 8), cy = Math.round(P.y - 24);
        if (P.face < 0 && !P.trepa) { ctx.save(); ctx.translate(cx + 16, cy); ctx.scale(-1, 1); ctx.drawImage(IMG.cataChica, fr * 16, 0, 16, 24, 0, 0, 16, 24); ctx.restore(); }
        else ctx.drawImage(IMG.cataChica, fr * 16, 0, 16, 24, cx, cy, 16, 24);
        if (martilloT > 0) {
          const sw = Math.floor(T * 8) % 2, hx = P.x + P.face * (sw ? 10 : 4), hy = P.y - (sw ? 14 : 28);
          ctx.fillStyle = '#8a5a2a'; ctx.fillRect(Math.round(hx - 1), Math.round(hy), 2, 9); ctx.fillStyle = '#c8c8d8'; ctx.fillRect(Math.round(hx - 5), Math.round(hy - 3), 10, 5);
        }
      }
      if (gaviota) { const fr = Math.floor(T * 6) % 2; ctx.drawImage(IMG.gaviota, fr * 24, 0, 24, 14, Math.round(gaviota.x - 12), Math.round(gaviota.y), 24, 14); }
      ctx.restore();
      if (flash > 0) { ctx.globalAlpha = flash; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      // HUD
      ctx.fillStyle = 'rgba(40,24,15,0.75)'; ctx.fillRect(0, 0, W, 13);
      for (let i = 0; i < vidas; i++) { const hx = 4 + i * 10; ctx.fillStyle = '#ff3b5c'; ctx.fillRect(hx, 4, 3, 3); ctx.fillRect(hx + 4, 4, 3, 3); ctx.fillRect(hx, 6, 7, 2); ctx.fillRect(hx + 1, 8, 5, 1); ctx.fillRect(hx + 2, 9, 3, 1); }
      drawText('Botellas ' + juntadas + '/3', 64, 3, '#c8ffe8');
      if (martilloT > 0) drawText('Martillo ' + Math.ceil(martilloT), 168, 3, '#ffd23f');
      const nid = conf.baja ? '8-4' : '8-2'; drawText(nid, W - textWidth(nid) - 4, 3, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 172, '#ffffff', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  window.__dk = { get P() { return P; }, get barriles() { return barriles; }, get st() { return st; }, get pan() { return pan; }, set pan(v) { armarPantalla(v); }, martillo(s) { martilloT = s; } };
})();
