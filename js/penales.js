'use strict';
/* =====================================================================
   JEFE DEL MUNDO 2: GLACIAR — penales en primera persona.
   Tres molinos son los arcos. Como piedra, papel o tijera: Glaciar elige
   en secreto dónde tirarse y Cata dónde patear. Si coinciden, ataja.
   3 tiros, hay que meter 2. Si no, ¡revancha!
   En difícil Glaciar tiene una maña: si pateás dos veces al mismo lado,
   la tercera la tapa.
   ===================================================================== */
(() => {
  const MOL = [64, 160, 256];            // x de cada molino (izquierda, centro, derecha)
  const HOR = 96;                        // línea del horizonte
  let st, t, goles, tiros, necesita, apunta, lado, distraido, pelota, gl, msg, msgT, fin, fondo = null, res = [], pateo = [];
  const TIROS = 3, NEC = 2;

  function hacerFondo() {
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
    if (IMG.bg_penales) { x.drawImage(IMG.bg_penales, 0, 0, 320, 180); return c; }
    const gr = x.createLinearGradient(0, 0, 0, HOR); gr.addColorStop(0, '#8fd0f0'); gr.addColorStop(1, '#e8f6ff');
    x.fillStyle = gr; x.fillRect(0, 0, 320, HOR);
    for (let y = 0; y < HOR; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    // montañas de helado lejos
    const cols = ['#f7b8cc', '#bdeed2', '#fff1d6', '#c79a72'];
    for (let i = 0; i < 5; i++) { const px = i * 80 - 10, h = 30 + (i * 13) % 20; x.fillStyle = cols[i % 4]; x.beginPath(); x.moveTo(px - 50, HOR); x.lineTo(px, HOR - h); x.lineTo(px + 50, HOR); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(px - 12, HOR - h + 8); x.lineTo(px, HOR - h); x.lineTo(px + 12, HOR - h + 8); x.fill(); }
    // cancha nevada con líneas
    const g2 = x.createLinearGradient(0, HOR, 0, 180); g2.addColorStop(0, '#d8ecf8'); g2.addColorStop(1, '#ffffff');
    x.fillStyle = g2; x.fillRect(0, HOR, 320, 84);
    x.fillStyle = '#b8d8ee'; for (let k = 0; k < 6; k++) x.fillRect(0, HOR + 4 + k * k * 2.4, 320, 1);
    x.fillStyle = '#9cc4e4'; x.fillRect(0, HOR, 320, 2);
    // punto del penal
    x.fillStyle = '#9cc4e4'; x.fillRect(156, 166, 8, 3);
    return c;
  }
  function molino(i) {
    const cx = MOL[i], by = HOR + 2;
    ctx.fillStyle = '#2a1408'; ctx.fillRect(cx - 13, by - 44, 26, 44);
    ctx.fillStyle = '#f2e6d0'; ctx.fillRect(cx - 12, by - 43, 24, 43);
    ctx.fillStyle = '#d9c8a8'; ctx.fillRect(cx + 4, by - 43, 8, 43);
    ctx.fillStyle = '#c84a3a'; ctx.beginPath(); ctx.moveTo(cx - 16, by - 42); ctx.lineTo(cx, by - 56); ctx.lineTo(cx + 16, by - 42); ctx.closePath(); ctx.fill();
    // puerta = arco
    ctx.fillStyle = '#3a2214'; ctx.fillRect(cx - 7, by - 18, 14, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let k = 0; k < 4; k++) ctx.fillRect(cx - 7 + k * 4, by - 18, 1, 18);
    // aspas
    const a = T * (1.2 + i * 0.3), hx = cx, hy = by - 38;
    for (let k = 0; k < 4; k++) {
      const an = a + k * Math.PI / 2, ex = hx + Math.cos(an) * 22, ey = hy + Math.sin(an) * 22;
      ctx.strokeStyle = '#5a3418'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = '#fff6e6'; ctx.fillRect(Math.round((hx + ex) / 2 + Math.cos(an) * 4) - 3, Math.round((hy + ey) / 2 + Math.sin(an) * 4) - 3, 6, 6);
    }
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(hx - 2, hy - 2, 4, 4);
  }
  function nuevoTurno() {
    st = 'piensa'; t = 0; distraido = false; lado = 0; gl.objX = 0; gl.salto = 0;
  }
  // Glaciar decide recién cuando Cata patea (no hay forma de espiarlo)
  function eligeGlaciar() {
    const n = pateo.length;
    if (SAVE.dif >= 2 && n >= 2 && pateo[n - 1] === pateo[n - 2]) return pateo[n - 1];   // la maña
    return Math.floor(Math.random() * 3) - 1;
  }
  function nuevaRonda() { goles = 0; tiros = 0; res = []; pateo = []; nuevoTurno(); }
  SCENES.penales = {
    enter(sal) {
      window.__salida_penales = (sal && typeof sal === 'object') ? sal : null;
      if (!fondo) fondo = hacerFondo();
      necesita = NEC; apunta = 0; fin = 0;
      gl = { x: 0, objX: 0, pose: 0, salto: 0 };
      pelota = null; msg = '¡Elegí un molino! ¿Adivinará Glaciar?'; msgT = 3.5;
      nuevaRonda(); t = -1.2;
      playSong('penales');
    },
    update(dt) {
      t += dt; msgT -= dt;
      gl.x += (gl.objX - gl.x) * Math.min(1, dt * 8);
      if (st === 'fin') {
        fin += dt;
        if (fin > 3.4) { { const sl = window.__salida_penales; if (sl) { if (sl.hecho) SAVE.hechos[sl.hecho] = true; guardar(); go('historieta', sl.hist); } else { SAVE.hechos['2-J'] = true; guardar(); go('historieta', 'fin-jefe-2'); } } st = 'listo'; }
        return;
      }
      if (st === 'listo') return;
      if (inp.p.start) { SFX.back(); go('mapa'); return; }
      if (st === 'piensa' || st === 'listo2') {
        if (inp.p.left && apunta > -1) { apunta--; SFX.move(); }
        if (inp.p.right && apunta < 1) { apunta++; SFX.move(); }
        if (inp.p.a && t > 0.25) {
          st = 'vuela'; t = 0; tiros++; SFX.patada();
          lado = eligeGlaciar(); pateo.push(apunta);
          pelota = { a: apunta, t: 0 };
          gl.objX = lado * 92; gl.salto = 1;
        }
      } else if (st === 'vuela') {
        pelota.t += dt / 0.6;
        if (pelota.t >= 1) {
          pelota.t = 1;
          const ataja = lado === pelota.a;
          const maña = ataja && SAVE.dif >= 2 && pateo.length >= 3 && pateo[pateo.length - 2] === pelota.a && pateo[pateo.length - 3] === pelota.a;
          if (ataja) { SFX.atajo(); res.push('a'); msg = maña ? '¡Te adivinó! Cambiá de lado' : ['¡La atajó!', '¡Adivinó!', '¡Uy, por ahí no!'][tiros % 3]; msgT = 1.6; pelota.atajada = true; }
          else {
            goles++; res.push('g'); SFX.gol(); msg = goles >= necesita ? '¡GOOOL! ¡Ganaste!' : '¡GOOOL!'; msgT = 1.8;
            for (let i = 0; i < 16; i++) chispas.push({ x: MOL[pelota.a], y: HOR - 10, vx: (Math.random() - .5) * 160, vy: -60 - Math.random() * 120, t: 0 });
          }
          st = 'resultado'; t = 0;
          if (goles >= necesita) { st = 'fin'; fin = 0; stopSong(); setTimeout(() => SFX.victoria(), 500); }
          else if (goles + (TIROS - tiros) < necesita) { st = 'perdio'; }
        }
      } else if (st === 'resultado') {
        if (t > 1.6) { pelota = null; gl.salto = 0; nuevoTurno(); }
      } else if (st === 'perdio') {
        if (t > 1.6 && st !== 'revancha') { st = 'revancha'; t = 0; msg = '¡Revancha! Otra tanda'; msgT = 2.2; SFX.back(); }
      } else if (st === 'revancha') {
        if (t > 2.2) { pelota = null; nuevaRonda(); }
      }
      for (const c of chispas) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 300 * dt; }
      for (let i = chispas.length - 1; i >= 0; i--) if (chispas[i].t > 1.2) chispas.splice(i, 1);
    },
    draw() {
      ctx.drawImage(fondo, 0, 0);
      for (let i = 0; i < 3; i++) molino(i);
      // flecha para apuntar
      if (st === 'piensa') {
        const ax = MOL[apunta], b = Math.round(Math.abs(Math.sin(T * 5)) * 3);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(ax - 1, 22 + b, 3, 8); ctx.beginPath(); ctx.moveTo(ax - 5, 30 + b); ctx.lineTo(ax + 6, 30 + b); ctx.lineTo(ax + 0.5, 36 + b); ctx.fill();
        ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 1; ctx.strokeRect(ax - 15.5, HOR - 22.5, 31, 25);
      }
      // Glaciar
      let f = 0;
      if (st === 'fin') f = fin < 1.6 ? 4 : 5;
      else if (st === 'piensa' || st === 'revancha') f = 0;
      else f = lado === 0 ? 3 : (lado < 0 ? 1 : 2);
      if ((st === 'vuela' || st === 'resultado' || st === 'perdio') && lado !== 0) f = 3;
      const gx = Math.round(160 - 40 + gl.x), gy = 64 - (st === 'vuela' ? Math.round(Math.sin(Math.min(1, pelota ? pelota.t : 0) * Math.PI) * 10) : 0);
      ctx.fillStyle = 'rgba(80,120,160,0.25)'; ctx.fillRect(gx + 14, 148, 52, 5);
      ctx.drawImage(IMG.glaciar, f * 80, 0, 80, 88, gx, gy, 80, 88);
      if (st === 'piensa' && Math.floor(T * 2) % 2) { panel(gx + 58, gy - 6, 22, 16); drawText('?', gx + 66, gy - 2, '#ffd23f'); }
      // pelota de nieve
      if (pelota) {
        const p = pelota.t, tx = MOL[pelota.a], ty = HOR - 8;
        let x = 160 + (tx - 160) * p, y = 166 + (ty - 166) * p - Math.sin(p * Math.PI) * 30;
        if (pelota.atajada && (st === 'resultado' || st === 'perdio')) { x = 160 + gl.x; y = 90 + Math.min(t, 0.6) * 120; }
        const r = Math.max(3, Math.round(8 - 5 * p));
        ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.arc(Math.round(x), Math.round(y), r + 1, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(Math.round(x), Math.round(y), r, 0, 7); ctx.fill();
        ctx.fillStyle = '#c8e0f4'; ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, r >> 1), Math.max(1, r >> 1));
      } else {
        ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.arc(160, 160, 9, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(160, 160, 8, 0, 7); ctx.fill();
        ctx.fillStyle = '#c8e0f4'; ctx.fillRect(161, 161, 4, 4);
        // la bota de Cata
        ctx.fillStyle = '#8a2a1a'; ctx.fillRect(176, 166, 20, 10); ctx.fillStyle = '#c84a3a'; ctx.fillRect(176, 166, 20, 4); ctx.fillStyle = '#2a1408'; ctx.fillRect(176, 175, 22, 3);
      }
      for (const c of chispas) { ctx.fillStyle = Math.floor(c.t * 20) % 2 ? '#fff6c0' : '#ffd23f'; ctx.fillRect(Math.round(c.x), Math.round(c.y), 2, 2); }
      // marcador
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, 14);
      drawText('GLACIAR', 4, 4, '#ffd23f');
      drawText('Tiros:', 92, 4, '#ffffff');
      for (let i = 0; i < TIROS; i++) {   // verde = gol, rojo = atajado, gris = falta patear
        const x = 144 + i * 12, r = res[i];
        ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(x + 4, 7, 5, 0, 7); ctx.fill();
        ctx.fillStyle = r === 'g' ? '#6ee06e' : r === 'a' ? '#ff5a5a' : 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.arc(x + 4, 7, 4, 0, 7); ctx.fill();
      }
      drawText('Jefe del Mundo 2', W - textWidth('Jefe del Mundo 2') - 4, 4, '#ffd23f');
      if (st === 'piensa' && t < 0) drawTextCenter('Palanca: elegí molino   A: ¡patear!', 160, 20, '#ffffff', 1, '#28180f');
      if (st === 'piensa' && t >= 0 && tiros === 0) drawTextCenter('Meté 2 de 3', 160, 20, '#ffffff', 1, '#28180f');
      if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, 160, 112, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
    }
  };
  const chispas = [];
  window.__penales = { get st() { return st; }, get goles() { return goles; }, get tiros() { return tiros; }, get lado() { return lado; }, get res() { return res; }, set apunta(v) { apunta = v; } };
})();
