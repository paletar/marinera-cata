'use strict';
/* =====================================================================
   7-2 EL BOSQUE DE PERCUSIÓN — juego de ritmo, como el Taiko.
   Los dibujos de los tambores vienen hacia la línea; cuando llegan,
   Cata aprieta: A = tambor grande, arriba = semillas, abajo = piedra.
   Si se equivoca no pierde: ese golpe no suena y la canción sigue.
   Cada canción terminada arma un pedazo de puente.
   También se usa en el Mundo 10 (scene 'ritmo' con id '10-3').
   ===================================================================== */
(() => {
  const LX = 64, CARRIL = [118, 84, 150];     // 0 = tambor (A), 1 = semillas (arriba), 2 = piedra (abajo)
  const NOMBRE = ['A', '^', 'v'];
  // canciones: lista de [tiempo en pulsos, carril]
  const C1 = [0, 2, 4, 6, 8, 9, 10, 12, 14, 16, 17, 18, 20, 22, 24, 25, 26, 27, 28, 30].map(b => [b, 0]);
  const C2 = [[0, 0], [2, 1], [4, 0], [6, 1], [8, 0], [9, 0], [10, 1], [12, 0], [13, 1], [14, 1], [16, 0], [18, 1], [20, 0], [21, 0], [22, 1], [24, 1], [25, 1], [26, 0], [28, 0], [30, 1]];
  const C3 = [[0, 0], [2, 1], [4, 2], [6, 0], [8, 1], [9, 1], [10, 2], [12, 0], [14, 2], [15, 2], [16, 0], [18, 1], [19, 2], [20, 0], [22, 2], [24, 1], [25, 1], [26, 2], [27, 2], [28, 0], [30, 0]];
  const CANCIONES = [C1, C2, C3];
  let st, t, can, notas, aciertos, total, msg, msgT, golpe, fondo = null, idDe, puentes, salto, ultimoPulso, cuenta;
  const DIF = [{ bpm: 84, vel: 70, margen: 0.24 }, { bpm: 96, vel: 85, margen: 0.19 }, { bpm: 108, vel: 100, margen: 0.15 }];
  const D = () => DIF[SAVE.dif];
  const pulso = () => 60 / D().bpm;
  function sonido(c) {
    const n = now();
    if (c === 0) { tone(90, n, 0.25, 'triangle', 0.3, null, 50); noise(n, 0.12, 0.12, 200); }
    else if (c === 1) { noise(n, 0.09, 0.14, 4000); noise(n + 0.05, 0.06, 0.08, 5000); }
    else { tone(700, n, 0.05, 'square', 0.08, null, 400); noise(n, 0.05, 0.12, 1500); }
  }
  function empezarCancion() {
    notas = CANCIONES[can].map(([b, c]) => ({ t: 2.4 + b * pulso(), c, est: 'viene' }));
    t = 0; ultimoPulso = -1; cuenta = 0;
    msg = can === 0 ? 'A: tambor grande' : can === 1 ? 'Arriba: semillas' : 'Abajo: piedra'; msgT = 2.2;
  }
  function hacerFondo() {
    const c = window.fondoTema('rio7'), g = c.getContext('2d');
    g.fillStyle = 'rgba(20,40,20,0.35)'; g.fillRect(0, 0, 320, 180);
    return c;
  }
  SCENES.ritmo = {
    enter(id) {
      idDe = id || '7-2';
      if (!fondo) fondo = hacerFondo();
      st = 'jugar'; can = 0; aciertos = 0; total = 0; golpe = [0, 0, 0]; puentes = 0; salto = 0;
      empezarCancion(); stopSong();
    },
    update(dt) {
      t += dt; msgT -= dt; salto = Math.max(0, salto - dt * 4);
      for (let i = 0; i < 3; i++) golpe[i] = Math.max(0, golpe[i] - dt);
      if (st === 'gana') { if (t > 3) { SAVE.hechos[idDe] = true; guardar(); go('historieta', 'fin-' + idDe); st = 'listo'; } return; }
      if (st === 'listo') return;
      if (st === 'puente') { if (t > 2.4) { can++; st = 'jugar'; empezarCancion(); } return; }
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      // acompañamiento suave en cada pulso
      const pp = Math.floor((t - 2.4) / pulso());
      if (t > 2.4 - pulso() * 4 && pp !== ultimoPulso) { ultimoPulso = pp; const n = now(); tone(pp % 4 === 0 ? 1320 : 990, n, 0.03, 'square', 0.025); if (pp % 2 === 0) tone([131, 147, 165, 147][(((pp / 2) | 0) % 4 + 4) % 4], n, pulso() * 1.8, 'triangle', 0.07); }
      // botones
      const aprieta = [inp.p.a || inp.p.b, inp.p.up, inp.p.down];
      for (let c = 0; c < 3; c++) if (aprieta[c]) {
        const n = notas.filter(q => q.est === 'viene' && q.c === c && Math.abs(q.t - t) < D().margen).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0];
        golpe[c] = 0.15;
        if (n) { n.est = 'ok'; aciertos++; sonido(c); salto = 1; }
        else tone(160, now(), 0.06, 'square', 0.03);
      }
      for (const n of notas) if (n.est === 'viene' && t - n.t > D().margen) n.est = 'pasa';
      if (notas.every(n => n.est !== 'viene') && t > notas[notas.length - 1].t + 0.8) {
        total += notas.length; puentes++; SFX.control();
        if (can >= 2) { st = 'gana'; t = 0; SFX.victoria(); msg = '¡El bosque está despierto!'; msgT = 3; }
        else { st = 'puente'; t = 0; msg = '¡Apareció un pedazo de puente!'; msgT = 2.4; }
      }
    },
    draw() {
      ctx.drawImage(fondo, 0, 0);
      // el bosque baila
      const b = Math.round(salto * 3);
      if (b) { ctx.fillStyle = 'rgba(255,240,170,0.12)'; ctx.fillRect(0, 0, W, H); }
      // puente que se va armando
      for (let k = 0; k < 3; k++) { ctx.fillStyle = k < puentes ? '#c88c4c' : 'rgba(255,255,255,0.15)'; ctx.fillRect(200 + k * 36, 64, 34, 6); if (k < puentes) { ctx.fillStyle = '#8a5a2a'; ctx.fillRect(200 + k * 36, 70, 34, 2); } }
      // carriles
      const usados = can === 0 ? [0] : can === 1 ? [0, 1] : [0, 1, 2];
      for (const c of usados) {
        const y = CARRIL[c];
        ctx.fillStyle = 'rgba(20,10,5,0.55)'; ctx.fillRect(0, y - 13, 320, 26);
        ctx.fillStyle = golpe[c] > 0 ? '#ffffff' : '#ffd23f'; ctx.fillRect(LX - 1, y - 14, 3, 28);
        ctx.strokeStyle = golpe[c] > 0 ? '#ffffff' : 'rgba(255,210,63,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(LX, y, 11, 0, 7); ctx.stroke();
        drawText(NOMBRE[c], 8, y - 4, '#ffffff');
      }
      for (const n of notas) {
        if (n.est === 'pasa' || (n.est === 'ok' && t - n.t > 0.25)) continue;
        const x = LX + (n.t - t) * D().vel, y = CARRIL[n.c]; if (x > W + 16) continue;
        if (n.est === 'ok') { ctx.globalAlpha = 1 - (t - n.t) * 4; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(LX, y, 14, 0, 7); ctx.fill(); ctx.globalAlpha = 1; continue; }
        if (n.c === 0) { ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill(); ctx.fillStyle = '#d04040'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#f0e6d0'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
        else if (n.c === 1) { ctx.fillStyle = '#28180f'; ctx.fillRect(x - 6, y - 9, 12, 18); ctx.fillStyle = '#e8b040'; ctx.fillRect(x - 5, y - 8, 10, 16); ctx.fillStyle = '#8a5a2a'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 3 + (k % 2) * 4, y - 5 + k * 3, 2, 2); }
        else { ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.ellipse(x, y, 10, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#9a9aa8'; ctx.beginPath(); ctx.ellipse(x, y, 9, 6, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#c8c8d8'; ctx.fillRect(x - 4, y - 3, 4, 2); }
      }
      // Cata con los palillos
      ctx.drawImage(IMG.cataChica, salto > 0.5 ? 16 : 0, 0, 16, 24, 26, 150 - Math.round(salto * 4), 16, 24);
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, 14);
      drawText(`Canción ${Math.min(can + 1, 3)}/3`, 4, 4, '#ffffff');
      drawText('¡Bien! x' + aciertos, 110, 4, '#ffd23f');
      drawText(idDe, W - textWidth(idDe) - 4, 4, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 30, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
      if (st === 'jugar' && t < 2.4) { const k = Math.ceil((2.4 - t) / 0.8); drawTextCenter(k > 0 ? String(k) : '', 160, 52, '#ffffff', 2, '#28180f'); }
    }
  };
  window.__ritmo = { get st() { return st; }, get can() { return can; }, get notas() { return notas; }, get t() { return t; } };
})();
