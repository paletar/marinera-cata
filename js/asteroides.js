'use strict';
/* =====================================================================
   6-3 EL OBSERVATORIO DORMIDO — estilo Asteroids.
   Cata está en el centro, junto al telescopio. Apunta con la palanca
   (para cualquier lado) y tira chispitas con A o B. Las manchas de
   polvo de sombra se acercan despacio; cada una que rompe destapa un
   pedazo de cielo y arma una pieza del telescopio.
   ===================================================================== */
(() => {
  const CX = 160, CY = 104;
  let st, t, ang, tiros, manchas, rotas, necesita, vidas, inv, spawnT, chis, msg, msgT, cielo = null, estrellas = [];
  const DIF = [{ n: 48, vel: 9, cada: 2.4, mira: 70 }, { n: 64, vel: 12, cada: 2.0, mira: 45 }, { n: 80, vel: 15, cada: 1.7, mira: 24 }];
  const D = () => DIF[SAVE.dif];
  function hacerCielo() {
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
    if (IMG.bg_estrellas) { x.drawImage(IMG.bg_estrellas, 0, 0, 320, 180); estrellas = []; for (let i = 0; i < 60; i++) estrellas.push({ x: 10 + Math.random() * 300, y: 6 + Math.random() * 130, ph: Math.random() * 6 }); return c; }
    const g = x.createRadialGradient(160, 90, 10, 160, 90, 200); g.addColorStop(0, '#1a1a46'); g.addColorStop(1, '#06061a');
    x.fillStyle = g; x.fillRect(0, 0, 320, 180);
    // cúpula del observatorio
    x.strokeStyle = '#3a3a6a'; x.lineWidth = 3; x.beginPath(); x.arc(160, 180, 170, Math.PI, 2 * Math.PI); x.stroke();
    for (let i = 1; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; x.beginPath(); x.moveTo(160, 180); x.lineTo(160 + Math.cos(a) * 170, 180 + Math.sin(a) * 170); x.stroke(); }
    x.fillStyle = '#20203e'; x.fillRect(0, 150, 320, 30); x.fillStyle = '#2c2c50'; x.fillRect(0, 150, 320, 3);
    estrellas = []; for (let i = 0; i < 60; i++) estrellas.push({ x: 10 + Math.random() * 300, y: 6 + Math.random() * 130, ph: Math.random() * 6 });
    return c;
  }
  function nuevaMancha(r) {
    const a = Math.random() * Math.PI * 2, d = 200;
    manchas.push({ x: CX + Math.cos(a) * d, y: CY + Math.sin(a) * d * 0.7, r: r || 12, vel: D().vel * (0.8 + Math.random() * 0.5), ph: Math.random() * 6 });
  }
  SCENES.asteroides = {
    enter(sal) {
      window.__salida_asteroides = (sal && typeof sal === 'object') ? sal : null;
      if (!cielo) cielo = hacerCielo();
      st = 'jugar'; t = 0; ang = -Math.PI / 2; tiros = []; manchas = []; chis = []; rotas = 0; necesita = window.__salida_asteroides ? [20, 26, 32][SAVE.dif] : D().n; vidas = 3; inv = 0; spawnT = 1;
      msg = '¡Apuntá bien! Sale una chispita por vez'; msgT = 4;
      for (let i = 0; i < 3; i++) nuevaMancha();
      playSong('noche');
    },
    update(dt) {
      t += dt; msgT -= dt; inv = Math.max(0, inv - dt);
      for (const c of chis) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; }
      chis = chis.filter(c => c.t < 0.6);
      if (st === 'gana') { if (t > 3.2) { { const sl = window.__salida_asteroides; if (sl) { if (sl.hecho) SAVE.hechos[sl.hecho] = true; guardar(); go('historieta', sl.hist); } else { SAVE.hechos['6-3'] = true; guardar(); go('historieta', 'fin-6-3'); } } st = 'listo'; } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      // apuntar: para donde se mueva la palanca
      const dx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), dy = (inp.down ? 1 : 0) - (inp.up ? 1 : 0);
      if (dx || dy) {
        const obj = Math.atan2(dy, dx); let d = obj - ang; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        ang += Math.sign(d) * Math.min(Math.abs(d), dt * 9);
      }
      if ((inp.p.a || inp.p.b) && tiros.length < 1) { tiros.push({ x: CX + Math.cos(ang) * 12, y: CY - 6 + Math.sin(ang) * 12, vx: Math.cos(ang) * 260, vy: Math.sin(ang) * 260, t: 0 }); SFX.tiro(); }
      for (const b of tiros) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 0.75 || b.x < -8 || b.x > W + 8 || b.y < -8 || b.y > H + 8) b.fin = true; }
      // manchas que se acercan
      spawnT -= dt;
      if (spawnT <= 0 && manchas.length < 7 && rotas + manchas.length < necesita + 3) { spawnT = D().cada; nuevaMancha(); }
      for (const m of manchas) {
        const ddx = CX - m.x, ddy = CY - 6 - m.y, d = Math.hypot(ddx, ddy) || 1;
        m.x += ddx / d * m.vel * dt; m.y += ddy / d * m.vel * dt; m.ph += dt;
        for (const b of tiros) if (!b.fin && Math.hypot(b.x - m.x, b.y - m.y) < m.r + 2) {
          b.fin = true; m.fin = true; SFX.pisar(); rotas++;
          for (let i = 0; i < 8; i++) chis.push({ x: m.x, y: m.y, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 120, t: 0 });
          if (m.r > 9) for (let i = 0; i < 2; i++) manchas.push({ x: m.x + (i ? 6 : -6), y: m.y, r: 7, vel: m.vel * 1.1, ph: 0, nueva: true });
          break;
        }
        if (!m.fin && d < m.r + 9) {
          m.fin = true;
          if (inv <= 0) { vidas--; inv = 1.5; SFX.dolor(); msg = vidas > 0 ? '¡Ay! Cuidado con las manchas' : '¡Otra vez! Vos podés'; msgT = 2; }
          if (vidas <= 0) { vidas = 3; inv = 2; manchas = []; tiros = []; spawnT = 1.5; for (let i = 0; i < 2; i++) nuevaMancha(); msg = '¡Otra vez! Seguís desde donde estabas'; msgT = 2.5; return; }
        }
      }
      manchas = manchas.filter(m => !m.fin); tiros = tiros.filter(b => !b.fin);
      if (rotas >= necesita) { st = 'gana'; t = 0; stopSong(); SFX.victoria(); msg = '¡El telescopio está armado!'; msgT = 3; manchas = []; }
    },
    draw() {
      ctx.drawImage(cielo, 0, 0);
      // el cielo se va destapando
      const k = Math.min(1, rotas / necesita);
      for (let i = 0; i < estrellas.length * k; i++) { const s = estrellas[i]; if ((Math.sin(T * 3 + s.ph) + 1) > 0.4) { ctx.fillStyle = i % 5 ? '#d8d8ff' : '#ffe88a'; ctx.fillRect(Math.round(s.x), Math.round(s.y), i % 7 ? 1 : 2, i % 7 ? 1 : 2); } }
      // manchas de polvo de sombra
      for (const m of manchas) {
        ctx.fillStyle = 'rgba(10,6,20,0.9)';
        for (let i = 0; i < 5; i++) { const a = m.ph * 0.7 + i * 1.26; ctx.beginPath(); ctx.arc(m.x + Math.cos(a) * m.r * 0.4, m.y + Math.sin(a) * m.r * 0.4, m.r * 0.75, 0, 7); ctx.fill(); }
        ctx.fillStyle = '#7a5aa0'; ctx.fillRect(Math.round(m.x - 3), Math.round(m.y - 2), 2, 2); ctx.fillRect(Math.round(m.x + 2), Math.round(m.y - 2), 2, 2);
      }
      // telescopio y Cata en el centro
      ctx.fillStyle = '#2c2c50'; ctx.beginPath(); ctx.arc(CX, CY + 18, 26, Math.PI, 0); ctx.fill();
      const piezas = Math.floor(k * 4);
      ctx.save(); ctx.translate(CX + 18, CY + 4); ctx.rotate(-0.6); ctx.fillStyle = '#8a8aa0'; ctx.fillRect(0, -3, 6 + piezas * 5, 6); ctx.fillStyle = '#c8c8d8'; ctx.fillRect(0, -3, 6 + piezas * 5, 2); ctx.restore();
      if (!(inv > 0 && Math.floor(T * 16) % 2)) ctx.drawImage(IMG.cataChica, 0, 0, 16, 24, CX - 8, CY - 18, 16, 24);
      // mira
      const mx = CX + Math.cos(ang) * 22, my = CY - 6 + Math.sin(ang) * 22;
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(Math.round(mx) - 1, Math.round(my) - 1, 3, 3);
      for (let d = 12; d < D().mira + 22; d += 5) { ctx.fillStyle = 'rgba(255,210,63,0.45)'; ctx.fillRect(Math.round(CX + Math.cos(ang) * d), Math.round(CY - 6 + Math.sin(ang) * d), 1, 1); }
      for (const b of tiros) ctx.drawImage(IMG.estrellita_chica, Math.round(b.x - 4), Math.round(b.y - 4));
      for (const c of chis) { ctx.fillStyle = Math.floor(c.t * 20) % 2 ? '#fff6c0' : '#ffd23f'; ctx.fillRect(Math.round(c.x), Math.round(c.y), 2, 2); }
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, 14);
      for (let i = 0; i < 3; i++) heart(4 + i * 9, 4, i < vidas);
      drawText('Telescopio', 36, 4, '#ffffff');
      ctx.fillStyle = '#28180f'; ctx.fillRect(118, 4, 82, 7); ctx.fillStyle = '#ffd23f'; ctx.fillRect(119, 5, Math.round(80 * k), 5);
      drawText('6-3', W - textWidth('6-3') - 4, 4, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 160, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  window.__asteroides = { get rotas() { return rotas; }, get vidas() { return vidas; }, get st() { return st; }, get manchas() { return manchas; } };
})();
