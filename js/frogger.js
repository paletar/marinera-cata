'use strict';
/* =====================================================================
   7-1 LAS CUERDAS GIGANTES — estilo Frogger, visto desde arriba.
   Cata cruza una guitarra gigante saltando de cuerda en cuerda.
   Arriba/abajo: salta a la cuerda de adelante o de atrás.
   Izquierda/derecha: camina por la cuerda.
   Si una vibración la alcanza, rebota a la fila de atrás (sin perder).
   ===================================================================== */
(() => {
  const FILAS = [160, 134, 110, 86, 62, 36];          // 0 = abajo (seguro), 1-4 cuerdas, 5 = arriba (meta)
  const GROSOR = [0, 3, 3, 2, 2, 0];
  const TONO = [0, 165, 220, 294, 392, 0];
  let st, t, fila, x, salto, tramo, notas, cuerdas, juntadas, msg, msgT, fondo = null, flash, rebote;
  const DIF = [{ tramos: 3, vel: [26, 34, 42], ondas: [1, 2, 2] }, { tramos: 3, vel: [32, 42, 52], ondas: [2, 2, 3] }, { tramos: 4, vel: [38, 50, 62], ondas: [2, 3, 3] }];
  const D = () => DIF[SAVE.dif];
  function hacerFondo() {
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const g = c.getContext('2d');
    if (IMG.bg_frogger) { g.drawImage(IMG.bg_frogger, 0, 0, 320, 180); g.fillStyle = '#28180f'; g.fillRect(0, 0, 320, 22); return c; }
    g.fillStyle = '#7a4a24'; g.fillRect(0, 0, 320, 180);
    for (let y = 0; y < 180; y += 3) { g.fillStyle = y % 9 ? 'rgba(0,0,0,0.05)' : 'rgba(255,220,160,0.06)'; g.fillRect(0, y, 320, 1); }
    g.fillStyle = '#4a2a14'; g.fillRect(0, 48, 320, 104);       // diapasón
    for (let k = 0; k < 320; k += 46) { g.fillStyle = '#c8c0b0'; g.fillRect(k + 20, 48, 3, 104); g.fillStyle = '#8a8070'; g.fillRect(k + 23, 48, 1, 104); }
    for (const k of [66, 158, 250]) { g.fillStyle = '#f0e6d0'; g.beginPath(); g.arc(k, 100, 3, 0, 7); g.fill(); }
    g.fillStyle = '#e8c890'; g.fillRect(0, 150, 320, 30); g.fillStyle = '#c8a070'; g.fillRect(0, 150, 320, 2);   // madera abajo
    g.fillStyle = '#e8c890'; g.fillRect(0, 22, 320, 26); g.fillStyle = '#c8a070'; g.fillRect(0, 46, 320, 2);
    g.fillStyle = '#28180f'; g.fillRect(0, 0, 320, 22);
    return c;
  }
  function armarTramo() {
    cuerdas = [];
    for (let i = 1; i <= 4; i++) {
      const dir = i % 2 ? 1 : -1, vel = D().vel[Math.min(2, tramo)] * (0.85 + i * 0.08), n = D().ondas[Math.min(2, tramo)] + (i === 3 && tramo > 0 ? 1 : 0);
      const ondas = []; for (let k = 0; k < n; k++) ondas.push({ x: (k / n) * 380 - 30 + Math.random() * 40 });
      cuerdas[i] = { dir, vel, ondas };
    }
    notas = []; for (let i = 1; i <= 4; i++) notas.push({ fila: i, x: 40 + Math.random() * 240, ok: false });
    fila = 0; x = 160; salto = 0;
  }
  SCENES.frogger = {
    enter() {
      if (!fondo) fondo = hacerFondo();
      st = 'jugar'; t = 0; tramo = 0; juntadas = 0; flash = 0; rebote = 0;
      armarTramo(); msg = '¡Arriba para saltar! Ojo con las ondas'; msgT = 4;
      playSong('musical');
    },
    update(dt) {
      t += dt; msgT -= dt; flash = Math.max(0, flash - dt); rebote = Math.max(0, rebote - dt);
      if (st === 'gana') { if (t > 3) { SAVE.hechos['7-1'] = true; guardar(); go('historieta', 'fin-7-1'); st = 'listo'; } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      for (let i = 1; i <= 4; i++) { const c = cuerdas[i]; for (const o of c.ondas) { o.x += c.dir * c.vel * dt; if (o.x > 350) o.x -= 380; if (o.x < -30) o.x += 380; } }
      salto = Math.max(0, salto - dt * 6);
      if (rebote <= 0) {
        if (inp.left) x = Math.max(12, x - 75 * dt);
        if (inp.right) x = Math.min(308, x + 75 * dt);
        if ((inp.p.up || inp.p.a) && fila < 5) { fila++; salto = 1; if (TONO[fila]) tone(TONO[fila], now(), 0.35, 'triangle', 0.15); else SFX.jump(); }
        else if (inp.p.down && fila > 0) { fila--; salto = 1; if (TONO[fila]) tone(TONO[fila], now(), 0.35, 'triangle', 0.15); }
      }
      // vibraciones
      if (fila >= 1 && fila <= 4 && rebote <= 0) {
        for (const o of cuerdas[fila].ondas) if (Math.abs(o.x - x) < 11) {
          fila--; rebote = 0.45; salto = 1; tone(110, now(), 0.3, 'sawtooth', 0.08, null, 70); msg = '¡Boing! Esperá que pase la onda'; msgT = 1.6; break;
        }
      }
      for (const n of notas) if (!n.ok && n.fila === fila && Math.abs(n.x - x) < 10) { n.ok = true; juntadas++; SFX.bombon(); }
      if (fila === 5) {
        tramo++; flash = 0.6;
        if (tramo >= D().tramos) { st = 'gana'; t = 0; stopSong(); SFX.victoria(); msg = '¡Cruzaste toda la guitarra!'; msgT = 3; return; }
        SFX.control(); msg = `¡Tramo ${tramo + 1}! Las ondas van más rápido`; msgT = 2.5; armarTramo();
      }
    },
    draw() {
      ctx.drawImage(fondo, 0, 0);
      for (let i = 1; i <= 4; i++) {
        const y = FILAS[i], c = cuerdas[i];
        ctx.fillStyle = '#28180f'; ctx.fillRect(0, y - 1, 320, GROSOR[i] + 2);
        for (let k = 0; k < 320; k += 2) {
          let dy = 0, brillo = false; for (const o of c.ondas) { const d = k - o.x; if (Math.abs(d) < 14) { dy = Math.sin(T * 40 + k) * 3 * Math.cos(d / 14 * Math.PI / 2); brillo = true; } }
          ctx.fillStyle = brillo ? '#fff6c0' : (i < 3 ? '#c8a060' : '#e8e0d0'); ctx.fillRect(k, Math.round(y + dy), 2, GROSOR[i]);
        }
        for (const o of c.ondas) { ctx.fillStyle = 'rgba(255,240,170,0.18)'; ctx.fillRect(Math.round(o.x - 14), y - 6, 28, 12); }
      }
      for (const n of notas) if (!n.ok) ctx.drawImage(IMG[['nota_r', 'nota_a', 'nota_y', 'nota_r'][n.fila - 1]], Math.round(n.x - 6), Math.round(FILAS[n.fila] - 14 + Math.sin(T * 3 + n.x) * 2));
      // la meta: el clavijero
      ctx.fillStyle = '#ffd23f'; for (let k = 20; k < 320; k += 40) { ctx.fillRect(k, 28, 6, 6); }
      drawTextCenter('META', 160, 26, '#28180f');
      // Cata
      const cy = FILAS[fila] - 22 - Math.round(Math.sin(salto * Math.PI) * 8);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(Math.round(x - 5), FILAS[fila] - 1, 10, 3);
      if (!(rebote > 0 && Math.floor(T * 16) % 2)) ctx.drawImage(IMG.cataChica, 0, 0, 16, 24, Math.round(x - 8), cy, 16, 24);
      if (flash > 0) { ctx.globalAlpha = flash; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      // HUD
      ctx.drawImage(IMG.nota_y, 4, 4); drawText('x' + juntadas, 18, 6, '#ffffff');
      drawText(`Tramo ${Math.min(tramo + 1, D().tramos)}/${D().tramos}`, 120, 6, '#ffd23f');
      drawText('7-1', W - textWidth('7-1') - 4, 6, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 168, '#ffffff', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  window.__frogger = { get fila() { return fila; }, get tramo() { return tramo; }, get st() { return st; }, set x(v) { x = v; } };
})();
