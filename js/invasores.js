'use strict';
/* =====================================================================
   JEFE 8: REMOLINO, EL PULPO DE LAS CORRIENTES — estilo Space Invaders.
   Remolino está arriba, con 4 tentáculos agarrando a Tula. Suelta filas
   de burbujas que bajan de a poco. Cata, abajo sobre el caparazón, tira
   perlas hacia arriba (A o B). Cada fila que limpia deja ver un
   tentáculo: si le pega, le hace cosquillas y lo suelta.
   También lo usa el jefe final (fase de nubes), con id 'nubarron'.
   ===================================================================== */
(() => {
  const PISO = 162;
  let st, t, x, tiros, burbujas, malas, tentas, refugios, vidas, inv, dirB, vx, bajar, msg, msgT, modo, alTerminar, onda;
  const DIF = [{ filas: 2, vel: 12, baja: 6, tiro: 0.35 }, { filas: 3, vel: 16, baja: 7, tiro: 0.55 }, { filas: 3, vel: 20, baja: 8, tiro: 0.8 }];
  const D = () => DIF[SAVE.dif];
  function armarOnda() {
    burbujas = [];
    for (let f = 0; f < D().filas; f++) for (let c = 0; c < 7; c++) burbujas.push({ x: 50 + c * 32, y: 54 + f * 18, f: onda * 10 + f, vivo: true, ph: Math.random() * 6 });
    vx = D().vel * (1 + onda * 0.15); dirB = 1; onda++;
  }
  function filaLimpia(f) {
    const tt = tentas.find(q => q.est === 'escondido'); if (!tt) return;
    tt.est = 'visible'; tt.t = 0; msg = modo === 'nubarron' ? '¡Un hueco en las nubes! ¡Pegale!' : '¡Un tentáculo! ¡Hacele cosquillas!'; msgT = 2.4; SFX.sale();
  }
  SCENES.invasores = {
    enter(m) {
      const o = (m && typeof m === 'object') ? m : { modo: m };
      modo = o.modo || 'remolino'; alTerminar = o.hist ? () => { if (o.hecho) SAVE.hechos[o.hecho] = true; guardar(); go('historieta', o.hist); } : null;
      st = 'jugar'; t = 0; x = 160; tiros = []; malas = []; vidas = 3; inv = 0; onda = 0;
      tentas = [0, 1, 2, 3].map(i => ({ i, x: 64 + i * 64, est: 'escondido', t: 0 }));
      refugios = [70, 160, 250].map(rx => ({ x: rx, vida: [6, 5, 4][SAVE.dif] * 2 }));
      armarOnda();
      msg = modo === 'nubarron' ? '¡Reventá las nubes oscuras!' : 'A o B: tirar perlas para arriba'; msgT = 3.5;
      playSong('jefe');
    },
    update(dt) {
      t += dt; msgT -= dt; inv = Math.max(0, inv - dt);
      if (st === 'gana') { if (t > 3.5) { st = 'listo'; if (alTerminar) alTerminar(); else { SAVE.hechos['8-J'] = true; guardar(); go('historieta', 'fin-jefe-8'); } } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      if (inp.left) x = Math.max(12, x - 95 * dt);
      if (inp.right) x = Math.min(308, x + 95 * dt);
      if ((inp.p.a || inp.p.b) && tiros.length < 2) { tiros.push({ x, y: PISO - 22 }); SFX.tiro(); }
      for (const b of tiros) { b.y -= 230 * dt; if (b.y < 20) b.fin = true; }
      // las burbujas van y vienen y bajan
      const vivas = burbujas.filter(b => b.vivo);
      let toca = false; for (const b of vivas) { b.x += dirB * vx * dt; if (b.x < 14 || b.x > 306) toca = true; }
      if (toca) { dirB *= -1; for (const b of vivas) b.y += D().baja; }
      for (const b of vivas) {
        for (const q of tiros) if (!q.fin && Math.abs(q.x - b.x) < 9 && Math.abs(q.y - b.y) < 9) { q.fin = true; b.vivo = false; SFX.pisar(); if (!burbujas.some(o => o.vivo && o.f === b.f)) filaLimpia(b.f); }
        if (b.vivo && b.y > PISO - 18) { b.vivo = false; if (inv <= 0) { vidas--; inv = 1.4; SFX.dolor(); msg = '¡Ay! Llegó una abajo'; msgT = 1.6; } }
        if (b.vivo && Math.random() < dt * D().tiro / Math.max(4, vivas.length)) malas.push({ x: b.x, y: b.y + 6 });
      }
      for (const m of malas) {
        m.y += 60 * dt; if (m.y > PISO) m.fin = true;
        for (const r of refugios) if (r.vida > 0 && Math.abs(m.x - r.x) < 14 && m.y > PISO - 40 && m.y < PISO - 30) { r.vida--; m.fin = true; }
        if (!m.fin && inv <= 0 && Math.abs(m.x - x) < 8 && m.y > PISO - 22) { m.fin = true; vidas--; inv = 1.4; SFX.dolor(); msg = '¡Cuidado con las burbujas!'; msgT = 1.6; }
      }
      // tentáculos a la vista: pegarles
      for (const tt of tentas) {
        tt.t += dt;
        if (tt.est === 'visible') for (const q of tiros) if (!q.fin && Math.abs(q.x - tt.x) < 10 && q.y < 52) { q.fin = true; tt.est = 'suelto'; tt.t = 0; SFX.pelota(); msg = modo === 'nubarron' ? '¡Bien!' : '¡Jiji! ¡Soltó a Tula!'; msgT = 1.8; }
      }
      tiros = tiros.filter(b => !b.fin); malas = malas.filter(m => !m.fin);
      if (!burbujas.some(b => b.vivo)) armarOnda();
      if (vidas <= 0) { vidas = 3; inv = 2; malas = []; armarOnda(); msg = '¡Otra vez! Seguís desde donde estabas'; msgT = 2.5; }
      if (tentas.every(q => q.est === 'suelto')) { st = 'gana'; t = 0; stopSong(); SFX.victoria(); msg = modo === 'nubarron' ? '¡Se abrieron las nubes!' : '¡Remolino soltó a Tula!'; msgT = 3; burbujas = []; malas = []; }
    },
    draw() {
      const nub = modo === 'nubarron';
      const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, nub ? '#3a3a6a' : '#0a3a6a'); gr.addColorStop(1, nub ? '#8a8ab0' : '#2a7ab0');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      for (let k = 0; k < 6; k++) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; const xx = (k * 60 + T * 8) % 340 - 20; ctx.fillRect(xx, 0, 14, H); }
      // Remolino arriba
      if (!nub) ctx.drawImage(IMG.remolino, st === 'gana' ? 56 : 0, 0, 56, 40, 132, 2 + Math.round(Math.sin(T * 2) * 2), 56, 40);
      else { ctx.fillStyle = '#4a4a7a'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.arc(40 + k * 34, 18 + (k % 2) * 6, 22, 0, 7); ctx.fill(); } }
      for (const tt of tentas) {
        if (tt.est === 'suelto') { if (!nub) { ctx.fillStyle = '#9a5ac8'; for (let k = 0; k < 4; k++) ctx.fillRect(tt.x - 3 + Math.round(Math.sin(T * 6 + k) * 3), 30 + k * 4, 6, 4); } continue; }
        if (nub) { if (tt.est === 'visible') { ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(tt.x, 36, 8 + Math.sin(T * 6) * 2, 0, 7); ctx.fill(); } continue; }
        const visible = tt.est === 'visible';
        ctx.fillStyle = visible ? '#b070e0' : 'rgba(150,90,200,0.35)';
        for (let k = 0; k < 18; k++) ctx.fillRect(tt.x - 4 + Math.round(Math.sin(T * 3 + k * 0.6 + tt.i) * 4), 36 + k * 7, 8, 7);
        if (visible && Math.floor(T * 4) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, tt.x + 6, 40, 5, 5);
      }
      for (const b of burbujas) if (b.vivo) {
        const yy = Math.round(b.y + Math.sin(T * 3 + b.ph) * 1.5);
        if (nub) { ctx.fillStyle = '#3a3a5a'; ctx.beginPath(); ctx.arc(b.x - 4, yy, 6, 0, 7); ctx.arc(b.x + 4, yy, 6, 0, 7); ctx.arc(b.x, yy - 4, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillRect(b.x - 4, yy - 2, 2, 2); ctx.fillRect(b.x + 2, yy - 2, 2, 2); }
        else ctx.drawImage(IMG.burbuja_mala, Math.round(b.x - 7), yy - 7);
      }
      for (const m of malas) { ctx.fillStyle = nub ? '#6a6aa0' : '#b090e0'; ctx.fillRect(Math.round(m.x - 1), Math.round(m.y), 3, 5); }
      for (const q of tiros) ctx.drawImage(IMG[nub ? 'plumita' : 'perlita'], Math.round(q.x - 3), Math.round(q.y - 3));
      // refugios de coral (o de nube)
      for (const r of refugios) if (r.vida > 0) { ctx.globalAlpha = 0.4 + 0.6 * r.vida / ([6, 5, 4][SAVE.dif] * 2); ctx.fillStyle = nub ? '#e8eef8' : '#f08a8a'; ctx.fillRect(r.x - 14, PISO - 40, 28, 10); ctx.fillStyle = nub ? '#c8d0e0' : '#c86060'; ctx.fillRect(r.x - 14, PISO - 32, 28, 2); ctx.globalAlpha = 1; }
      // el caparazón de Tula (o una nube) y Cata
      ctx.fillStyle = nub ? '#f0f4ff' : '#6aa050'; ctx.fillRect(0, PISO, W, H - PISO); ctx.fillStyle = nub ? '#c8d0e8' : '#4a7a3a';
      for (let k = 0; k < W; k += 24) ctx.fillRect(k + 4, PISO + 4, 14, 2);
      if (!(inv > 0 && Math.floor(T * 16) % 2)) ctx.drawImage(IMG.cataChica, 0, 0, 16, 24, Math.round(x - 8), PISO - 24, 16, 24);
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, 12);
      for (let i = 0; i < 3; i++) heart(4 + i * 9, 3, i < vidas);
      drawText(nub ? 'Nubes' : 'Remolino', 40, 3, '#ffd23f');
      for (let i = 0; i < 4; i++) heart(110 + i * 9, 3, tentas[i].est !== 'suelto');
      const id = nub ? '10-J' : '8-J'; drawText(id, W - textWidth(id) - 4, 3, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 140, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  window.__invasores = { get st() { return st; }, get burbujas() { return burbujas; }, get tentas() { return tentas; }, get vidas() { return vidas; }, set x(v) { x = v; } };
})();
