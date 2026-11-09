'use strict';
/* =====================================================================
   JEFE 9: ESQUIRLA, LA REINA DEL ECO — estilo Arkanoid.
   Cata mueve un escudo de cristal con la palanca y lanza la bola de luz
   con A. Arriba hay una pared de cristales y, detrás, Esquirla con sus
   copias. Hay que pegarle a la verdadera (la que tiene sombra).
   Cápsulas: multi-rayo, escudo largo, bola lenta, imán, láser, red.
   También lo usa el jefe final (fase de nubes) con modo 'nubarron'.
   ===================================================================== */
(() => {
  const PY = 164, COLS = ['#ff7a9a', '#ffb060', '#ffe070', '#80e0a0', '#80c0ff', '#c090ff'];
  const CAPS = [['M', 'multi', '#ff7a9a'], ['L', 'largo', '#80c0ff'], ['S', 'lenta', '#80e0a0'], ['I', 'iman', '#c090ff'], ['R', 'laser', '#ff6060'], ['N', 'red', '#ffe070']];
  let st, t, px, ancho, bolas, ladr, caps, rayos, vidas, golpes, necesita, figs, msg, msgT, red, lenta, iman, laser, vibraT, vibras, modo, alTerminar, pegada, largoT;
  const DIF = [{ vel: 105, nec: 3 }, { vel: 120, nec: 4 }, { vel: 135, nec: 5 }];
  const D = () => DIF[SAVE.dif];
  function armarPared() {
    ladr = [];
    for (let f = 0; f < 5; f++) for (let c = 0; c < 10; c++) {
      const oro = (f === 2 && (c === 2 || c === 7)) && SAVE.dif > 0;
      ladr.push({ x: 20 + c * 28, y: 52 + f * 11, w: 26, h: 9, vida: oro ? 99 : (f === 0 || (f === 3 && c % 3 === 0) ? 2 : 1), oro, c: COLS[f % COLS.length], vivo: true });
    }
  }
  function nuevaBola(pegadaA) { const b = { x: px, y: PY - 5, vx: 0, vy: 0, pegada: true }; bolas = [b]; if (SAVE.dif === 0) red = Math.max(red, 1); }
  function lanzar(b) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.8; const v = vel(); b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.pegada = false; }
  const vel = () => D().vel * (lenta > 0 ? 0.65 : 1);
  function rearmarFiguras() { const real = Math.floor(Math.random() * 3); figs = [0, 1, 2].map(i => ({ x: 70 + i * 90, real: i === real, rota: 0, ph: i * 2 })); }
  SCENES.arkanoid = {
    enter(m) {
      const o = (m && typeof m === 'object') ? m : { modo: m };
      modo = o.modo || 'esquirla'; alTerminar = o.hist ? () => { if (o.hecho) SAVE.hechos[o.hecho] = true; guardar(); go('historieta', o.hist); } : null;
      st = 'jugar'; t = 0; px = 160; ancho = 38; vidas = 3; golpes = 0; necesita = D().nec; red = 0; lenta = 0; iman = 0; laser = 0; vibraT = 16; vibras = 0; largoT = 0;
      caps = []; rayos = []; armarPared(); rearmarFiguras(); nuevaBola();
      msg = 'A: lanzar la bola de luz'; msgT = 3; playSong('jefe');
    },
    update(dt) {
      t += dt; msgT -= dt; lenta = Math.max(0, lenta - dt); iman = Math.max(0, iman - dt); laser = Math.max(0, laser - dt); largoT = Math.max(0, largoT - dt);
      ancho = largoT > 0 ? 58 : 38;
      if (st === 'gana') { if (t > 3.5) { st = 'listo'; if (alTerminar) alTerminar(); else { SAVE.hechos['9-J'] = true; guardar(); go('historieta', 'fin-jefe-9'); } } return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      if (inp.left) px = Math.max(ancho / 2 + 4, px - 170 * dt);
      if (inp.right) px = Math.min(W - ancho / 2 - 4, px + 170 * dt);
      for (const b of bolas) if (b.pegada) { b.x = px + (b.off || 0); b.y = PY - 5; }
      if (inp.p.a) { for (const b of bolas) if (b.pegada) lanzar(b); }
      if (laser > 0 && (inp.p.b || inp.p.a) && rayos.length < 4) { rayos.push({ x: px - ancho / 2 + 3, y: PY }, { x: px + ancho / 2 - 3, y: PY }); SFX.tiro(); }
      // la sala vibra: la pared baja un poquito
      vibraT -= dt;
      if (vibraT <= 0 && vibras < 3) { vibraT = 16; vibras++; for (const l of ladr) l.y += 4; msg = '¡La sala vibra!'; msgT = 1.5; SFX.boom(); }
      for (const r of rayos) { r.y -= 260 * dt; if (r.y < 0) r.fin = true; for (const l of ladr) if (!r.fin && l.vivo && r.x > l.x && r.x < l.x + l.w && r.y < l.y + l.h && r.y > l.y) { r.fin = true; pegarLadrillo(l); } }
      rayos = rayos.filter(r => !r.fin);
      for (const f of figs) { f.x += Math.sin(t * 0.7 + f.ph) * 20 * dt; f.rota = Math.max(0, f.rota - dt); }
      for (const b of bolas) {
        if (b.pegada) continue;
        const sp = Math.hypot(b.vx, b.vy) || 1, v = vel(); b.vx *= v / sp; b.vy *= v / sp;
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < 4) { b.x = 4; b.vx = Math.abs(b.vx); } if (b.x > W - 4) { b.x = W - 4; b.vx = -Math.abs(b.vx); }
        if (b.y < 16) { b.y = 16; b.vy = Math.abs(b.vy); }
        if (b.vy > 0 && b.y > PY - 4 && b.y < PY + 4 && Math.abs(b.x - px) < ancho / 2 + 3) {
          const k = (b.x - px) / (ancho / 2); let a = -Math.PI / 2 + k * 1.05 + (Math.random() - 0.5) * 0.2; if (Math.abs(a + Math.PI / 2) < 0.12) a += a < -Math.PI / 2 ? -0.12 : 0.12; b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; tone(520, now(), 0.05, 'square', 0.05);
          if (iman > 0) { b.pegada = true; b.off = b.x - px; }
        }
        if (b.y > PY + 10 && red > 0) { b.vy = -Math.abs(b.vy); red--; tone(880, now(), 0.1, 'triangle', 0.1); }
        if (b.y > H + 6) b.fin = true;
        for (const l of ladr) if (l.vivo && b.x > l.x - 3 && b.x < l.x + l.w + 3 && b.y > l.y - 3 && b.y < l.y + l.h + 3) {
          const dx = Math.min(Math.abs(b.x - l.x), Math.abs(b.x - l.x - l.w)), dy = Math.min(Math.abs(b.y - l.y), Math.abs(b.y - l.y - l.h));
          if (dx < dy) b.vx = -b.vx; else b.vy = -b.vy;
          if (l.oro) { b.vx += (Math.random() - 0.5) * 60; tone(1400, now(), 0.06, 'square', 0.04); } else pegarLadrillo(l);
          break;
        }
        for (const f of figs) if (f.rota <= 0 && Math.abs(b.x - f.x) < 15 && Math.abs(b.y - 30) < 17) {
          b.vy = Math.abs(b.vy); f.rota = 1.2;
          if (f.real) { golpes++; SFX.pelota(); msg = golpes >= necesita ? '¡Ganaste!' : `¡Le diste! Faltan ${necesita - golpes}`; msgT = 2; rearmarFiguras(); figs.forEach(q => q.rota = 1); }
          else { SFX.romper(); msg = '¡Era una copia!'; msgT = 1.4; }
          break;
        }
      }
      bolas = bolas.filter(b => !b.fin);
      if (!bolas.length) { vidas--; SFX.dolor(); if (vidas <= 0) { vidas = 3; msg = '¡Otra vez! Seguís desde donde estabas'; msgT = 2.5; } else { msg = '¡Se cayó la bola!'; msgT = 1.6; } nuevaBola(); }
      for (const c of caps) {
        c.y += 45 * dt;
        if (c.y > PY - 6 && c.y < PY + 6 && Math.abs(c.x - px) < ancho / 2 + 6) { c.fin = true; tomar(c.k); }
        if (c.y > H) c.fin = true;
      }
      caps = caps.filter(c => !c.fin);
      if (!ladr.some(l => l.vivo && !l.oro)) { armarPared(); msg = '¡La pared se volvió a armar!'; msgT = 2; }
      if (golpes >= necesita) { st = 'gana'; t = 0; stopSong(); SFX.victoria(); bolas = []; caps = []; }
    },
    draw() {
      const nub = modo === 'nubarron';
      const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, nub ? '#2a2a4a' : '#1a1430'); gr.addColorStop(1, nub ? '#6a6a9a' : '#3a2a5a'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      for (let k = 0; k < 20; k++) { ctx.fillStyle = 'rgba(200,220,255,0.15)'; ctx.fillRect((k * 53 + 7) % W, (k * 37 + 11) % 140, 2, 2); }
      // Esquirla y sus copias (o Nubarrón)
      for (const f of figs) {
        const x = Math.round(f.x), y = 16;
        if (nub) { ctx.globalAlpha = f.real ? 1 : 0.55; ctx.fillStyle = '#4a4a70'; ctx.beginPath(); ctx.arc(x, y + 14, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe08a'; ctx.fillRect(x - 6, y + 10, 3, 3); ctx.fillRect(x + 3, y + 10, 3, 3); ctx.globalAlpha = 1; }
        else ctx.drawImage(IMG.esquirla, (f.real ? 0 : 1) * 24, 0, 24, 30, x - 12, y, 24, 30);
        if (f.real) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(x, y + 33, 10, 2.5, 0, 0, 7); ctx.fill(); }
        if (f.rota > 0 && !f.real) for (let i = 0; i < 6; i++) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + Math.cos(i + T * 6) * 12 * (1.2 - f.rota), y + 14 + Math.sin(i + T * 6) * 12 * (1.2 - f.rota), 2, 2); }
      }
      for (const l of ladr) if (l.vivo) {
        if (nub) { ctx.fillStyle = l.oro ? '#9a9ab0' : l.vida > 1 ? '#f0f4ff' : '#c8d0e8'; ctx.beginPath(); ctx.ellipse(l.x + l.w / 2, l.y + l.h / 2, l.w / 2 + 1, l.h / 2 + 1, 0, 0, 7); ctx.fill(); continue; }
        ctx.fillStyle = '#28180f'; ctx.fillRect(l.x - 1, l.y - 1, l.w + 2, l.h + 2);
        ctx.fillStyle = l.oro ? '#e8c040' : l.c; ctx.globalAlpha = l.vida > 1 && !l.oro ? 1 : 0.8; ctx.fillRect(l.x, l.y, l.w, l.h); ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(l.x + 1, l.y + 1, l.w - 2, 2);
        if (l.vida > 1 && !l.oro && Math.floor(T * 3 + l.x) % 4 === 0) ctx.drawImage(IMG.destello, 0, 0, 5, 5, l.x + l.w - 6, l.y, 5, 5);
      }
      for (const c of caps) { ctx.fillStyle = '#28180f'; ctx.fillRect(c.x - 8, c.y - 4, 16, 8); ctx.fillStyle = c.col; ctx.fillRect(c.x - 7, c.y - 3, 14, 6); drawTextCenter(c.l, c.x, c.y - 3, '#28180f'); }
      for (const r of rayos) { ctx.fillStyle = '#ff6060'; ctx.fillRect(Math.round(r.x), Math.round(r.y), 2, 6); }
      if (red > 0) { ctx.fillStyle = 'rgba(255,240,120,0.6)'; ctx.fillRect(0, PY + 10, W, 2); }
      // escudo de Cata
      ctx.fillStyle = '#28180f'; ctx.fillRect(Math.round(px - ancho / 2 - 1), PY, ancho + 2, 7);
      ctx.fillStyle = iman > 0 ? '#c090ff' : laser > 0 ? '#ff8080' : '#c8e0ff'; ctx.fillRect(Math.round(px - ancho / 2), PY + 1, ancho, 5); ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(px - ancho / 2) + 2, PY + 1, ancho - 4, 1);
      ctx.drawImage(IMG.cataChica, 0, 0, 16, 18, Math.round(px - 8), PY + 6, 16, 12);
      for (const b of bolas) { ctx.fillStyle = '#fff8c0'; ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,248,192,0.3)'; ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, 7); ctx.fill(); }
      // HUD
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, 12);
      for (let i = 0; i < 3; i++) heart(4 + i * 9, 3, i < vidas);
      drawText(nub ? 'Nubarrón' : 'Esquirla', 40, 3, '#ffd23f');
      for (let i = 0; i < necesita; i++) heart(110 + i * 9, 3, i >= golpes);
      const id = nub ? '10-J' : '9-J'; drawText(id, W - textWidth(id) - 4, 3, '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 130, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  function pegarLadrillo(l) {
    l.vida--; tone(900 + Math.random() * 300, now(), 0.06, 'square', 0.05);
    if (l.vida <= 0) { l.vivo = false; SFX.romper(); if (Math.random() < 0.2) { const k = CAPS[Math.floor(Math.random() * CAPS.length)]; caps.push({ x: l.x + l.w / 2, y: l.y, k: k[1], l: k[0], col: k[2] }); } }
  }
  function tomar(k) {
    SFX.gorro();
    if (k === 'multi') { const b = bolas.find(q => !q.pegada) || bolas[0]; if (b) { for (const a of [-0.5, 0.5]) { const n = { x: b.x, y: b.y, vx: 0, vy: 0, pegada: false }; const an = Math.atan2(b.vy || -1, b.vx || 0) + a; n.vx = Math.cos(an) * vel(); n.vy = Math.sin(an) * vel(); if (n.vy > 0) n.vy = -n.vy; bolas.push(n); } } msg = '¡Multi-rayo!'; }
    if (k === 'largo') { largoT = 15; msg = '¡Escudo largo!'; }
    if (k === 'lenta') { lenta = 10; msg = '¡Bola lenta!'; }
    if (k === 'iman') { iman = 12; msg = '¡Imán! A para soltar'; }
    if (k === 'laser') { laser = 10; msg = '¡Láser! B para disparar'; }
    if (k === 'red') { red = Math.max(red, 1); msg = '¡Red de luz!'; }
    msgT = 1.8;
  }
  window.__arkanoid = { get st() { return st; }, get bolas() { return bolas; }, get figs() { return figs; }, get golpes() { return golpes; }, set px(v) { px = v; } };
})();
