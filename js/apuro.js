'use strict';
/* =====================================================================
   MISIÓN FINAL: RESCATAR A PAPÁ — Don Apuro, el reloj que nunca para.
   Esquivar y pegar: A salta, B rueda (no la tocan mientras rueda),
   abajo se cubre con el escudo. Cuando Don Apuro se cansa, se le abre
   la tapa: hay que saltarle encima.
   Fase 1 → rescate de Papá (3 candados) → Fase 2 y 3 con Papá ayudando.
   Si Cata se queda sin energía, Papá le tira un corazón y sigue.
   ===================================================================== */
(() => {
  const PISO = 150, GRAV = 900;
  let st, t, C, B, papa, jaula, cosas, msg, msgT, fondo = null, flash, fase, golpes, final, hearts, avisoT;
  const TOTAL = 12;
  const DIF = [{ dano: 10, aviso: 1.15, cansado: 3.8 }, { dano: 14, aviso: 0.95, cansado: 3.2 }, { dano: 18, aviso: 0.8, cansado: 2.7 }];
  const D = () => DIF[SAVE.dif];
  function hacerFondo() {
    if (IMG.bg_apuro) { const c = document.createElement('canvas'); c.width = 320; c.height = 180; c.getContext('2d').drawImage(IMG.bg_apuro, 0, 0, 320, 180); return c; }
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 180); g.addColorStop(0, '#ff9a6a'); g.addColorStop(0.6, '#ffd9a0'); g.addColorStop(1, '#ffe8c0'); x.fillStyle = g; x.fillRect(0, 0, 320, 180);
    x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.arc(250, 40, 16, 0, 7); x.fill();
    for (let i = 0; i < 6; i++) { const px = 10 + i * 56, h = 50 + (i % 3) * 18; x.fillStyle = '#c87a5a'; x.fillRect(px, PISO - h, 22, h); x.fillStyle = '#e8a070'; x.beginPath(); x.arc(px + 11, PISO - h, 11, Math.PI, 0); x.fill(); x.fillStyle = '#fff0d0'; x.beginPath(); x.arc(px + 11, PISO - h + 14, 6, 0, 7); x.fill(); x.strokeStyle = '#8a4a3a'; x.beginPath(); x.moveTo(px + 11, PISO - h + 14); x.lineTo(px + 11, PISO - h + 10); x.moveTo(px + 11, PISO - h + 14); x.lineTo(px + 14, PISO - h + 14); x.stroke(); }
    x.fillStyle = '#6aa050'; x.fillRect(0, PISO, 320, 30); x.fillStyle = '#4a7a3a'; x.fillRect(0, PISO, 320, 3);
    for (let k = 0; k < 320; k += 12) { x.fillStyle = '#5a8a44'; x.fillRect(k + 3, PISO + 8 + (k % 3) * 5, 4, 2); }
    return c;
  }
  const hayBox = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  function decir(m, s) { msg = m; msgT = s || 2.2; }
  SCENES.apuro = {
    enter() {
      if (!fondo) fondo = hacerFondo();
      st = 'pelea'; t = 0; flash = 0; fase = 1; golpes = 0; final = 0; hearts = 0; avisoT = 0;
      C = { x: 40, y: PISO - 22, w: 10, h: 22, vx: 0, vy: 0, face: 1, suelo: true, energia: 100, inv: 0, rueda: 0, ruedaCD: 0, escudo: false, walk: 0 };
      B = { x: 210, y: PISO - 80, w: 64, h: 80, est: 'quieto', t: 1.5, hechos: 0, ataque: null, golpeado: 0, sostenido: false };
      papa = { x: 46, y: 0, est: 'jaula', t: 6, pose: 0, walk: 0 };
      jaula = { y: 14, objetivo: 14, candados: [true, true, true] };
      cosas = [];
      decir('B: rodar     Abajo: escudo', 3.5);
      playSong('jefe');
    },
    update(dt) {
      t += dt; msgT -= dt; flash = Math.max(0, flash - dt);
      if (st === 'gana') { if (t > 4.5) { SAVE.hechos.mision = true; guardar(); go('historieta', 'fin-mision'); st = 'listo'; } moverPapa(dt); return; }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      moverCata(dt);
      moverJaula(dt);
      moverPapa(dt);
      if (st === 'pelea') moverJefe(dt);
      if (st === 'rescate') rescate(dt);
      if (st === 'juntos') { final += dt; if (final > 2.6) { st = 'gana'; t = 0; B.est = 'vencido'; golpes = TOTAL; stopSong(); SFX.victoria(); decir('¡Lo lograron juntos!', 4); } }
      moverCosas(dt);
      if (C.energia <= 0 && st !== 'gana' && st !== 'juntos') {
        C.energia = 0.01; cosas = cosas.filter(c => c.tipo === 'corazon');
        cosas.push({ tipo: 'corazon', grande: true, x: papa.x + 8, y: papa.est === 'jaula' ? jaula.y + 40 : PISO - 40, vx: (C.x - papa.x) * 0.9, vy: -200 });
        decir('¡Papá te manda un corazón gigante!', 2.6); if (B.ataque) B.ataque = null; B.est = 'quieto'; B.t = 3;
      }
    },
    draw() {
      ctx.drawImage(fondo, 0, 0);
      // la jaula de Papá
      if (jaula) {
        const jx = 26, jy = Math.round(jaula.y);
        ctx.strokeStyle = '#5a5a6a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(50, jy); ctx.stroke();
        if (papa.est === 'jaula') ctx.drawImage(IMG.papa, (Math.floor(t * 1.5) % 2 ? 5 : 0) * 22, 0, 22, 36, jx + 13, jy + 4, 22, 36);
        ctx.fillStyle = '#8a8a9a'; ctx.fillRect(jx, jy, 48, 3); ctx.fillRect(jx, jy + 41, 48, 3);
        if (papa.est === 'jaula') for (let k = 0; k <= 48; k += 6) ctx.fillRect(jx + k, jy, 2, 44);
        jaula.candados.forEach((c, i) => { if (!c) return; const cx = jx + 6 + i * 16, cy = jy + 46; ctx.drawImage(IMG.candado, cx, cy); if (st === 'rescate' && Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, cx + 8, cy - 2, 5, 5); });
      }
      // Don Apuro
      const f = B.est === 'vencido' ? 3 : (B.est === 'cansado' || B.est === 'golpeado') ? 2 : (B.est === 'avisa' ? 1 : 0);
      if (!(B.golpeado > 0 && Math.floor(T * 20) % 2)) ctx.drawImage(IMG.apuro, f * 64, 0, 64, 80, Math.round(B.x), Math.round(B.y + (f === 2 ? 4 : 0)), 64, 80);
      if (B.est === 'cansado') { if (Math.floor(T * 4) % 2) drawTextCenter('¡Riiing!', B.x + 32, B.y - 10, '#ffffff', 1, '#28180f'); ctx.fillStyle = 'rgba(255,240,120,0.5)'; ctx.beginPath(); ctx.arc(B.x + 32, B.y + 36, 12 + Math.sin(T * 8) * 2, 0, 7); ctx.fill(); }
      // avisos y ataques
      const a = B.ataque;
      if (a) {
        if (a.tipo === 'barrido') {
          if (B.est === 'avisa') { ctx.fillStyle = Math.floor(T * 10) % 2 ? 'rgba(255,60,60,0.5)' : 'rgba(255,200,60,0.4)'; ctx.fillRect(a.dir > 0 ? B.x + 32 : 0, PISO - 10, a.dir > 0 ? W - B.x - 32 : B.x + 32, 10); }
          else { const x0 = B.x + 32, x1 = a.x; ctx.strokeStyle = '#28180f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, PISO - 5); ctx.lineTo(x1, PISO - 5); ctx.stroke(); ctx.strokeStyle = '#c8a040'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, PISO - 5); ctx.lineTo(x1, PISO - 5); ctx.stroke(); ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.moveTo(x1, PISO - 11); ctx.lineTo(x1 + a.dir * 10, PISO - 5); ctx.lineTo(x1, PISO + 1); ctx.fill(); }
        }
        if (a.tipo === 'puno') {
          ctx.fillStyle = B.est === 'avisa' ? (Math.floor(T * 10) % 2 ? 'rgba(255,60,60,0.55)' : 'rgba(0,0,0,0.3)') : 'rgba(0,0,0,0.35)';
          ctx.beginPath(); ctx.ellipse(a.x, PISO, 16, 4, 0, 0, 7); ctx.fill();
          const py = B.est === 'avisa' ? -30 : a.y;
          ctx.fillStyle = '#28180f'; ctx.fillRect(a.x - 3, 0, 6, py); ctx.fillStyle = '#c8a040'; ctx.fillRect(a.x - 2, 0, 4, py);
          ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(a.x, py + 8, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#e8c060'; ctx.beginPath(); ctx.arc(a.x, py + 8, 11, 0, 7); ctx.fill();
        }
        if (a.tipo === 'engranajes') for (const e of a.lista) {
          ctx.fillStyle = B.est === 'avisa' ? (Math.floor(T * 10) % 2 ? 'rgba(255,60,60,0.5)' : 'rgba(0,0,0,0.3)') : 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(e.x, PISO, 9, 3, 0, 0, 7); ctx.fill();
          if (B.est !== 'avisa') engranaje(e.x, e.y, 8, t * 6);
        }
      }
      for (const c of cosas) {
        if (c.tipo === 'corazon') { const s = c.grande ? 2 : 1; ctx.save(); ctx.translate(Math.round(c.x), Math.round(c.y)); ctx.scale(s, s); heart(-4, -4, true); ctx.restore(); if (Math.floor(T * 6) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, Math.round(c.x + 4 * s), Math.round(c.y - 6 * s), 5, 5); }
        if (c.tipo === 'engranaje') engranaje(c.x, c.y, 8, t * 6);
      }
      // Papá libre
      if (papa.est !== 'jaula') {
        const fr = papa.pose ? papa.pose : (Math.abs(papa.vx || 0) > 5 ? 1 + Math.floor(papa.walk) % 2 : 0);
        ctx.save(); if (papa.face < 0) { ctx.translate(Math.round(papa.x) + 22, 0); ctx.scale(-1, 1); ctx.drawImage(IMG.papa, fr * 22, 0, 22, 36, 0, Math.round(papa.y), 22, 36); } else ctx.drawImage(IMG.papa, fr * 22, 0, 22, 36, Math.round(papa.x), Math.round(papa.y), 22, 36); ctx.restore();
      }
      // Cata
      if (!(C.inv > 0 && Math.floor(T * 16) % 2) || st === 'juntos' || st === 'gana') {
        const fr = !C.suelo ? 3 : (Math.abs(C.vx) > 5 ? 1 + Math.floor(C.walk) % 2 : 0);
        ctx.save(); ctx.translate(Math.round(C.x + 5), Math.round(C.y + 12));
        if (C.rueda > 0) ctx.rotate(C.face * (1 - C.rueda / 0.4) * Math.PI * 2);
        if (C.face < 0) ctx.scale(-1, 1);
        ctx.drawImage(IMG.cataChica, fr * 16, 0, 16, 24, -8, -12, 16, 24); ctx.restore();
        if (C.escudo) { ctx.strokeStyle = 'rgba(160,220,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C.x + 5, C.y + 11, 15, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(160,220,255,0.25)'; ctx.fill(); }
      }
      if (st === 'juntos' && final > 0.6 && final < 2.2) drawTextCenter('¡JUNTOS!', 160, 60, '#ffd23f', 2, '#28180f');
      if (flash > 0) { ctx.globalAlpha = flash; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      // barras de energía
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, 14);
      drawText('Cata', 4, 4, '#ffffff'); barra(42, 4, C.energia / 100, '#ff6b8a');
      drawText('Don Apuro', W - 84 - textWidth('Don Apuro'), 4, '#ffd23f'); barra(W - 81, 4, Math.max(0, 1 - golpes / TOTAL), '#ffd23f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 20, '#ffffff', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  function barra(x, y, k, c) { ctx.fillStyle = '#28180f'; ctx.fillRect(x - 1, y - 1, 80, 8); ctx.fillStyle = '#5a3a3a'; ctx.fillRect(x, y, 78, 6); ctx.fillStyle = c; ctx.fillRect(x, y, Math.round(78 * Math.max(0, Math.min(1, k))), 6); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(x, y, Math.round(78 * Math.max(0, Math.min(1, k))), 1); }
  function engranaje(x, y, r, a) {
    ctx.fillStyle = '#28180f'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const rr = i % 2 ? r : r + 3, aa = a + i * Math.PI / 8; ctx.lineTo(x + Math.cos(aa) * rr, y + Math.sin(aa) * rr); } ctx.fill();
    ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 7); ctx.fill(); ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  function moverCata(dt) {
    C.inv = Math.max(0, C.inv - dt); C.ruedaCD = Math.max(0, C.ruedaCD - dt);
    if (st === 'juntos' || st === 'gana') { // la levanta Papá y cae sobre Don Apuro
      if (st === 'juntos') { const k = Math.min(1, final / 2.2); C.x = papa.x + 6 + (B.x + 27 - papa.x - 6) * k; C.y = PISO - 60 - Math.sin(k * Math.PI) * 70 + k * 20; }
      return;
    }
    const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    C.escudo = inp.down && C.suelo && C.rueda <= 0;
    if (C.rueda > 0) { C.rueda -= dt; C.vx = C.face * 210; }
    else if (C.escudo) C.vx = 0;
    else { C.vx = dir * 95; if (dir) C.face = dir; }
    if (inp.p.b && C.rueda <= 0 && C.ruedaCD <= 0 && C.suelo) { C.rueda = 0.4; C.ruedaCD = 0.65; if (dir) C.face = dir; tone(300, now(), 0.15, 'triangle', 0.08, null, 600); }
    if (inp.p.a && C.suelo && !C.escudo) { C.vy = -340; C.suelo = false; SFX.jump(); }
    C.vy = Math.min(C.vy + GRAV * dt, 400); C.x += C.vx * dt; C.y += C.vy * dt;
    if (C.y + C.h >= PISO) { C.y = PISO - C.h; C.vy = 0; C.suelo = true; } else C.suelo = false;
    C.x = Math.max(2, Math.min(W - 12, C.x)); C.walk += Math.abs(C.vx) * dt * 0.08;
    // golpe desde abajo a los candados
    if (st === 'rescate' && C.vy < 0) jaula.candados.forEach((c, i) => {
      if (!c) return; const box = { x: 32 + i * 16, y: jaula.y + 46, w: 10, h: 12 };
      if (hayBox(C, box)) { jaula.candados[i] = false; C.vy = 60; SFX.romper(); SFX.pelota(); const q = jaula.candados.filter(Boolean).length; decir(q ? `¡Bien! Faltan ${q} candados` : '¡Papá está libre!'); }
    });
    // saltarle encima a Don Apuro cansado
    if (st === 'pelea' && B.est === 'cansado' && C.vy > 0) {
      const punto = { x: B.x + 12, y: B.y + 14, w: 40, h: 20 };
      if (hayBox(C, punto)) pegarle();
    }
    // chocar con Don Apuro de costado empuja (no lastima)
    if (B.est !== 'vencido' && C.rueda <= 0 && hayBox(C, { x: B.x + 12, y: B.y + 30, w: 40, h: 50 }) && !(B.est === 'cansado' && C.vy > 0)) C.x = C.x + 5 < B.x + 32 ? B.x + 12 - C.w : B.x + 52;
  }
  function lastimar(cant) {
    if (C.inv > 0 || C.rueda > 0 || st === 'juntos' || st === 'gana') return false;
    if (C.escudo) { tone(1200, now(), 0.08, 'square', 0.06); decir('¡Escudo!', 0.8); return false; }
    C.energia -= cant; C.inv = 1.2; SFX.dolor(); C.vy = -150; C.suelo = false; return true;
  }
  function pegarle() {
    golpes++; C.vy = -320; SFX.pisar(); SFX.pelota(); flash = 0.25; B.golpeado = 0.7; B.est = 'golpeado'; B.t = 0.8; papa.sostiene = false;
    if (golpes >= TOTAL - 1 && fase === 3) { // el golpe final: ¡juntos!
      golpes = TOTAL - 1; st = 'juntos'; final = 0; papa.pose = 1; papa.x = Math.max(10, B.x - 40); papa.face = 1; decir('¡Papá te levanta!', 2.6); return;
    }
    if (fase === 1 && golpes >= 4) { st = 'rescate'; jaula.objetivo = 52; B.est = 'quieto'; B.t = 1; B.ataque = null; decir('¡La jaula bajó! Rompé los candados desde abajo', 3); }
    else if (fase === 2 && golpes >= 8) { fase = 3; decir('¡Don Apuro se enoja! ¡Último esfuerzo!', 2.6); }
    else decir(['¡Bien!', '¡Toma!', '¡Así!', '¡Genial!'][golpes % 4], 1.2);
  }
  function moverJaula(dt) { jaula.y += (jaula.objetivo - jaula.y) * Math.min(1, dt * 2); }
  function rescate(dt) {
    // mientras tanto Don Apuro tira engranajes despacio
    B.t -= dt;
    if (B.t <= 0) { B.t = [2.6, 2.2, 1.9][SAVE.dif]; for (let i = 0; i < 2; i++) cosas.push({ tipo: 'engranaje', x: 80 + Math.random() * 220, y: -10 - i * 30, vy: 0 }); }
    if (!jaula.candados.some(Boolean)) {
      st = 'pelea'; fase = 2; papa.est = 'libre'; papa.x = 36; papa.y = jaula.y + 4; papa.vy = 0; papa.t = 4; jaula.objetivo = -60; SFX.victoria();
      decir('¡Papá: ahora peleamos juntos!', 3); B.est = 'quieto'; B.t = 2;
    }
  }
  function moverPapa(dt) {
    papa.t -= dt;
    if (papa.est === 'jaula') {
      if (papa.t <= 0 && st !== 'gana') { papa.t = [10, 12, 14][SAVE.dif]; cosas.push({ tipo: 'corazon', x: 50, y: jaula.y + 40, vx: (C.x - 50) * 0.8, vy: -160 }); }
      return;
    }
    papa.vy = Math.min((papa.vy || 0) + GRAV * dt, 400); papa.y += papa.vy * dt; if (papa.y + 36 >= PISO) { papa.y = PISO - 36; papa.vy = 0; }
    if (st === 'juntos' || st === 'gana') { if (st === 'gana') { papa.pose = 3; papa.x += (C.x - 14 - papa.x) * Math.min(1, dt * 2); } return; }
    // va a agarrar a Don Apuro cuando se cansa, si no se queda cerca de Cata
    let objetivo = C.x - 30 * C.face;
    if (B.est === 'cansado') { objetivo = B.x - 18; if (Math.abs(papa.x - objetivo) < 6) { papa.pose = 2; if (!papa.sostiene) { papa.sostiene = true; B.t += 2; decir('¡Papá lo agarra! ¡Saltale encima!', 2); } } }
    else { papa.pose = 0; papa.sostiene = false; }
    objetivo = Math.max(4, Math.min(W - 26, objetivo));
    papa.vx = Math.abs(objetivo - papa.x) > 4 ? Math.sign(objetivo - papa.x) * 110 : 0; papa.x += papa.vx * dt; if (papa.vx) papa.face = Math.sign(papa.vx); papa.walk += Math.abs(papa.vx) * dt * 0.08;
    if (papa.t <= 0) { papa.t = [7, 9, 11][SAVE.dif]; papa.pose = 3; cosas.push({ tipo: 'corazon', x: papa.x + 11, y: papa.y, vx: (C.x - papa.x) * 0.7, vy: -220 }); }
  }
  function moverCosas(dt) {
    for (const c of cosas) {
      c.vy = Math.min((c.vy || 0) + (c.tipo === 'corazon' ? 380 : 500) * dt, 260); c.x += (c.vx || 0) * dt; c.y += c.vy * dt;
      if (c.tipo === 'corazon') {
        if (c.y > PISO - 6) { c.y = PISO - 6; c.vx = 0; c.vy = 0; c.suelo = (c.suelo || 0) + dt; if (c.suelo > 6) c.fin = true; }
        if (hayBox(C, { x: c.x - 6, y: c.y - 6, w: 12, h: 12 })) { c.fin = true; C.energia = c.grande ? 100 : Math.min(100, C.energia + 20); SFX.gorro(); if (!c.grande) decir('¡Gracias, Papá!', 1.2); }
      }
      if (c.tipo === 'engranaje') {
        if (c.y > PISO - 8) { c.fin = true; SFX.bump(); }
        else if (hayBox(C, { x: c.x - 7, y: c.y - 7, w: 14, h: 14 })) { c.fin = true; lastimar(D().dano * 0.7); }
      }
    }
    cosas = cosas.filter(c => !c.fin);
  }
  function moverJefe(dt) {
    B.golpeado = Math.max(0, B.golpeado - dt);
    B.t -= dt;
    const vel = fase === 3 ? 0.85 : 1, aviso = D().aviso * vel;
    if (B.est === 'quieto' && B.t <= 0) {
      const opciones = fase === 1 ? ['barrido', 'puno'] : ['barrido', 'puno', 'engranajes'];
      const tipo = opciones[Math.floor(Math.random() * opciones.length)];
      const a = { tipo };
      if (tipo === 'barrido') { a.dir = C.x + 5 < B.x + 32 ? -1 : 1; a.x = B.x + 32; }
      if (tipo === 'puno') { a.x = C.x + 5; a.y = -30; }
      if (tipo === 'engranajes') { const n = fase === 3 ? 5 : 4; a.lista = []; for (let i = 0; i < n; i++) a.lista.push({ x: i === 0 ? C.x + 5 : 20 + Math.random() * 280, y: -12 - i * 18 }); }
      B.ataque = a; B.est = 'avisa'; B.t = aviso; tone(880, now(), 0.1, 'square', 0.05); tone(880, now() + 0.15, 0.1, 'square', 0.05);
    } else if (B.est === 'avisa' && B.t <= 0) { B.est = 'ataca'; B.t = 0; }
    else if (B.est === 'ataca') {
      const a = B.ataque; let termino = false;
      if (a.tipo === 'barrido') { a.x += a.dir * 170 * (fase === 3 ? 1.2 : 1) * dt; if (C.y + C.h > PISO - 10 && ((a.dir > 0 && C.x < a.x && C.x + C.w > B.x + 32) || (a.dir < 0 && C.x + C.w > a.x && C.x < B.x + 32))) lastimar(D().dano); if (a.x < -10 || a.x > W + 10) termino = true; }
      if (a.tipo === 'puno') { a.y += 420 * dt; if (a.y + 8 >= PISO - 12) { a.y = PISO - 20; if (!a.bum) { a.bum = true; SFX.boom(); if (Math.abs(C.x + 5 - a.x) < 18 && C.y + C.h > PISO - 30) lastimar(D().dano); } a.t = (a.t || 0) + dt; if (a.t > 0.5) termino = true; } }
      if (a.tipo === 'engranajes') { let quedan = 0; for (const e of a.lista) { if (e.fin) continue; e.y += 230 * dt; quedan++; if (hayBox(C, { x: e.x - 7, y: e.y - 7, w: 14, h: 14 })) { e.fin = true; lastimar(D().dano * 0.8); } if (e.y > PISO - 8) { e.fin = true; SFX.bump(); } } if (!quedan) termino = true; }
      if (termino) {
        B.ataque = null; B.hechos++;
        if (B.hechos >= (fase === 3 ? 3 : 2)) { B.hechos = 0; B.est = 'cansado'; B.t = D().cansado; decir('¡Se cansó! ¡Saltale encima!', 1.8); tone(1568, now(), 0.4, 'square', 0.05); tone(1568, now() + 0.15, 0.4, 'square', 0.05); }
        else { B.est = 'quieto'; B.t = 0.6; }
      }
    } else if (B.est === 'cansado' && B.t <= 0) { B.est = 'quieto'; B.t = 0.8; }
    else if (B.est === 'golpeado' && B.t <= 0) { B.est = 'quieto'; B.t = 1.2; B.x = B.x > 140 ? 40 + Math.random() * 40 : 190 + Math.random() * 50; if (papa.est === 'libre' && Math.abs(papa.x - B.x) < 40) papa.x = B.x > 140 ? 20 : 250; }
  }
  window.fondoApuro = hacerFondo;
  window.__apuro = { get st() { return st; }, get B() { return B; }, get C() { return C; }, get golpes() { return golpes; }, get fase() { return fase; }, get jaula() { return jaula; }, get papa() { return papa; } };
})();
