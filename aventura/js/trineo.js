'use strict';
// ---------- Capítulo 2: bajada en trineo desde los molinos hasta la playa (1 minuto) ----------
// Vista desde arriba: Cata baja, las cosas suben. Palanca a los costados para esquivar, A para saltar.
// Si choca no pierde: rebota, se ríe y sigue.
const TRAMOS = [
  { hasta: 15, vel: 62, cada: 1.7, copos: 0.9, pingus: 0, txt: '¡Esquivá con la palanca! A: saltar' },
  { hasta: 35, vel: 88, cada: 1.0, copos: 0.8, pingus: 0.45, txt: '¡Cuidado con los pingüinitos!' },
  { hasta: 58, vel: 118, cada: 0.72, copos: 0.7, pingus: 0.5, txt: '¡Más rápido! ¡Ya llega la meta!' },
];
const TRINEO_DUR = 60, BORDE_I = 46, BORDE_D = 274, CATA_Y = 52;
const SABORES = [['#f7a8c4', '#e07aa0'], ['#a8e8c8', '#6cc49c'], ['#fff2c8', '#e8d08a'], ['#8a5a3c', '#5e3a22']];
SCENES.trineo = {
  enter() {
    this.t = 0; this.x = 160; this.vx = 0; this.salto = 0; this.choque = 0; this.copos = 0; this.cosas = [];
    this.prox = 1.2; this.proxCopo = 0.6; this.scroll = 0; this.tramo = -1; this.cartel = null; this.rampa = null;
    this.fin = 0; this.vuelo = 0; this.risa = 0; this.chispas = [];
    playSong('globos');
  },
  vel() { return this.vuelo ? 60 : (TRAMOS[Math.max(0, this.tramo)] || TRAMOS[2]).vel * (this.choque > 0 ? 0.55 : 1); },
  update(dt) {
    this.t += dt;
    if (this.video) { if (updateVideo(dt)) { terminarVideo(); this.video = false; this.fin = 3; SFX.ok(); } return; }
    if (this.fin) {
      this.fin -= dt;
      if (this.fin <= 0) {
        E.esc = 'hplaya'; E.x = 220; E.dir = -1; E.f.trineos = (E.f.trineos || 0) + 1;
        E.f.coposRecord = Math.max(E.f.coposRecord || 0, this.copos); guardarAv(); go('aventura');
      }
      return;
    }
    // tramos
    const nt = TRAMOS.findIndex(tr => this.t < tr.hasta);
    if (nt !== this.tramo && nt >= 0) { this.tramo = nt; this.cartel = { txt: TRAMOS[nt].txt, t: 2.6 }; if (nt > 0) SFX.ok(); }
    if (this.cartel && (this.cartel.t -= dt) <= 0) this.cartel = null;
    const v = this.vel(); this.scroll += v * dt;
    // Cata: palanca a los costados (con un poquito de inercia, como en la nieve)
    const quiere = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    this.vx += (quiere * 120 - this.vx) * Math.min(1, dt * (this.vuelo ? 1 : 7));
    this.x = Math.max(BORDE_I + 8, Math.min(BORDE_D - 8, this.x + this.vx * dt));
    if (inp.p.a && this.salto <= 0 && !this.vuelo) { this.salto = 0.7; tone(520, now(), 0.12, 'triangle', 0.1, null, 880); }
    if (this.salto > 0) this.salto -= dt;
    if (this.choque > 0) this.choque -= dt;
    if (this.risa > 0) this.risa -= dt;
    // aparecen cosas desde abajo
    const tr = TRAMOS[Math.max(0, this.tramo)];
    if (this.t < 58) {
      if ((this.prox -= dt) <= 0) {
        this.prox = tr.cada * (0.75 + Math.random() * 0.5);
        const x = BORDE_I + 14 + Math.random() * (BORDE_D - BORDE_I - 28);
        if (Math.random() < tr.pingus) this.cosas.push({ k: 'pingu', x, y: H + 16, vx: (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 14) });
        else this.cosas.push({ k: 'bochon', x, y: H + 16, s: SABORES[Math.floor(Math.random() * SABORES.length)], r: 8 + Math.random() * 3 });
      }
      if ((this.proxCopo -= dt) <= 0) {
        this.proxCopo = tr.copos * (0.6 + Math.random() * 0.8);
        const x = BORDE_I + 12 + Math.random() * (BORDE_D - BORDE_I - 24);
        for (let i = 0; i < 3; i++) this.cosas.push({ k: 'copo', x: x + Math.sin(i) * 6, y: H + 12 + i * 16 });
      }
    } else if (!this.rampa) this.rampa = { y: H + 20 };
    // mover
    for (const c of this.cosas) {
      c.y -= v * dt;
      if (c.k === 'pingu') { c.x += c.vx * dt; if (c.x < BORDE_I + 8 || c.x > BORDE_D - 8) c.vx *= -1; }
    }
    if (this.rampa) {
      this.rampa.y -= v * dt;
      // pasa la línea de LLEGADA y arranca el video de la bajada
      if (this.rampa.y < CATA_Y + 8 && !this.vuelo) { this.vuelo = 1; SFX.gorro(); this.cartel = { txt: '¡LLEGADA!', t: 2 }; }
    }
    if (this.vuelo) { this.vuelo -= dt; if (this.vuelo <= 0) { this.vuelo = 0; this.video = true; empezarVideo('trineo'); } }
    // choques y copitos
    const alto = this.salto > 0 || this.vuelo > 0;
    for (const c of this.cosas) {
      if (c.fuera) continue;
      const dx = c.x - this.x, dy = c.y - (CATA_Y + 6);
      if (c.k === 'copo') {
        if (Math.abs(dx) < 11 && Math.abs(dy) < 12) { c.fuera = true; this.copos++; tone(1300 + (this.copos % 5) * 120, now(), 0.06, 'triangle', 0.06); this.chispas.push({ x: c.x, y: c.y, t: 0 }); }
      } else if (!alto && this.choque <= 0 && Math.abs(dx) < (c.k === 'pingu' ? 11 : c.r + 4) && Math.abs(dy) < 10) {
        c.fuera = true; this.choque = 0.9; this.risa = 1.2; this.vx = (dx > 0 ? -1 : 1) * 130;
        noise(now(), 0.18, 0.1, 900);
        [880, 1050, 1250].forEach((f, i) => tone(f, now() + 0.1 + i * 0.11, 0.08, 'square', 0.035));   // ¡ja, ja, ja!
        this.chispas.push({ x: c.x, y: c.y, t: 0, nieve: true });
      }
    }
    this.cosas = this.cosas.filter(c => c.y > -30 && !(c.fuera && c.k === 'copo'));
    this.chispas = this.chispas.filter(ch => (ch.t += dt) < 0.5);
  },
  draw() {
    const fin = this.fin > 0, prog = Math.min(1, this.t / TRINEO_DUR);
    // nieve; cerca del final se va viendo la playa abajo
    ctx.fillStyle = '#eef6ff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#dce9f8';
    for (let i = 0; i < 14; i++) { const y = ((i * 37 - this.scroll * 0.9) % 220 + 220) % 220 - 20; ctx.fillRect(BORDE_I + ((i * 53) % (BORDE_D - BORDE_I)), y, 18, 2); }
    // bordes: montoncitos de nieve con cucuruchos
    for (let lado = 0; lado < 2; lado++) {
      const x0 = lado ? BORDE_D : 0, w = lado ? W - BORDE_D : BORDE_I;
      ctx.fillStyle = '#cfe0f4'; ctx.fillRect(x0, 0, w, H);
      for (let i = 0; i < 6; i++) {
        const y = ((i * 41 - this.scroll) % 246 + 246) % 246 - 30, cx = x0 + w / 2 + (i % 2 ? 8 : -8);
        ctx.fillStyle = '#d89a52'; ctx.beginPath(); ctx.moveTo(cx - 6, y); ctx.lineTo(cx + 6, y); ctx.lineTo(cx, y + 16); ctx.fill();
        const s = SABORES[i % 3]; ctx.fillStyle = s[0]; ctx.beginPath(); ctx.arc(cx, y - 2, 7, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillRect(cx - 2, y - 6, 3, 2);
      }
    }
    if (this.rampa && !fin) {   // la línea de LLEGADA: dos palos con un cartel
      const y = Math.round(this.rampa.y);
      ctx.fillStyle = '#ffffff'; for (let x = BORDE_I; x < BORDE_D; x += 8) { ctx.fillRect(x, y + 10, 4, 3); ctx.fillStyle = ctx.fillStyle === '#ffffff' ? '#28180f' : '#ffffff'; }
      ctx.fillStyle = '#8a5a3c'; ctx.fillRect(BORDE_I + 2, y - 22, 4, 36); ctx.fillRect(BORDE_D - 6, y - 22, 4, 36);
      ctx.fillStyle = '#e8463a'; ctx.fillRect(BORDE_I + 4, y - 22, BORDE_D - BORDE_I - 8, 14);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(BORDE_I + 4, y - 22, BORDE_D - BORDE_I - 8, 2); ctx.fillRect(BORDE_I + 4, y - 10, BORDE_D - BORDE_I - 8, 2);
      drawTextCenter('LLEGADA', 160, y - 19, '#ffffff', 1, '#28180f');
    }
    if (fin) {   // en la playa
      ctx.fillStyle = '#f0dca0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#7cc8e8'; ctx.fillRect(0, 120, W, 60);
      ctx.fillStyle = '#fff'; for (let x = 8; x < W; x += 26) ctx.fillRect(x + Math.round(Math.sin(T * 2 + x) * 3), 120, 12, 2);
    }
    // cosas
    for (const c of this.cosas) {
      const x = Math.round(c.x), y = Math.round(c.y);
      if (c.k === 'copo') {
        ctx.fillStyle = '#7ab8f0'; const k = Math.floor(T * 4 + c.x) % 2;
        ctx.fillRect(x - 3, y, 7, 1); ctx.fillRect(x, y - 3, 1, 7); ctx.fillRect(x - 2 + k, y - 2, 1, 1); ctx.fillRect(x + 2 - k, y + 2, 1, 1);
        ctx.fillStyle = '#fff'; ctx.fillRect(x, y, 1, 1);
      } else if (c.k === 'bochon') {
        ctx.fillStyle = 'rgba(60,80,120,0.18)'; ctx.beginPath(); ctx.ellipse(x, y + c.r - 1, c.r + 2, 3, 0, 0, 7); ctx.fill();
        ctx.fillStyle = c.s[1]; ctx.beginPath(); ctx.arc(x, y, c.r, 0, 7); ctx.fill();
        ctx.fillStyle = c.s[0]; ctx.beginPath(); ctx.arc(x - 1, y - 1, c.r - 2, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillRect(x - 4, y - 5, 3, 2);
        ctx.fillStyle = '#e8463a'; ctx.fillRect(x - 1, y - c.r - 2, 3, 3);   // cerecita
      } else if (c.k === 'pingu') {
        ctx.save(); if (c.vx < 0) { ctx.translate(x * 2, 0); ctx.scale(-1, 1); }
        ctx.drawImage(IMG.pinguinito, 0, 0, 12, 13, x - 9, y - 13 + (Math.floor(T * 8) % 2), 18, 19); ctx.restore();
      }
    }
    // Cata en el trineo (sombra, trineo, Cata). Saltando o volando: más arriba.
    const alt = this.salto > 0 ? Math.sin((0.7 - this.salto) / 0.7 * Math.PI) * 12 : 0;
    const cx = Math.round(this.x), cy = Math.round(CATA_Y - alt);
    ctx.fillStyle = 'rgba(60,80,120,0.22)'; ctx.beginPath(); ctx.ellipse(cx, CATA_Y + 18, 11, 3, 0, 0, 7); ctx.fill();
    ctx.save();
    if (this.choque > 0) { ctx.translate(cx, cy + 10); ctx.rotate(Math.sin(this.choque * 18) * 0.25); ctx.translate(-cx, -(cy + 10)); }
    ctx.fillStyle = '#b5652e'; ctx.fillRect(cx - 9, cy + 10, 18, 6); ctx.fillStyle = '#7a3c18'; ctx.fillRect(cx - 9, cy + 15, 18, 2);
    ctx.fillStyle = '#c8ccd8'; ctx.fillRect(cx - 10, cy + 17, 20, 1); ctx.fillRect(cx + 9, cy + 13, 2, 4);
    const im = cataCuerpo(), fr = this.risa > 0 ? 0 : 0;
    ctx.drawImage(im, fr * 16, 0, 16, 18, cx - 8, cy - 6, 16, 18);
    ctx.restore();
    if (this.risa > 0) drawText('¡Ja, ja!', cx + 10, cy - 10, '#e8463a', 1, '#fff');
    for (const ch of this.chispas) {
      ctx.fillStyle = ch.nieve ? '#fff' : '#ffd23f';
      for (let i = 0; i < 6; i++) { const a = i * 1.05, r = ch.t * 40; ctx.fillRect(Math.round(ch.x + Math.cos(a) * r), Math.round(ch.y + Math.sin(a) * r), 2, 2); }
    }
    // HUD: copitos y camino hasta la playa
    panel(4, 4, 70, 16, 'rgba(20,40,80,0.75)', '#9dd0ff');
    ctx.fillStyle = '#9dd0ff'; ctx.fillRect(10, 11, 7, 1); ctx.fillRect(13, 8, 1, 7);
    drawText('x ' + this.copos, 22, 8, '#fff');
    panel(W - 84, 4, 80, 16, 'rgba(20,40,80,0.75)', '#9dd0ff');
    ctx.fillStyle = '#fff'; ctx.fillRect(W - 78, 11, 66, 2); ctx.fillStyle = '#f0dca0'; ctx.fillRect(W - 14, 9, 6, 6);
    ctx.fillStyle = '#e8463a'; ctx.fillRect(W - 78 + Math.round(prog * 62), 9, 4, 6);
    if (this.cartel && !fin) { panel(16, 150, 288, 18, 'rgba(20,40,80,0.85)', '#ffd23f'); drawTextCenter(this.cartel.txt, 160, 155, '#ffd23f'); }
    if (fin) {
      panel(70, 66, 180, 46, 'rgba(40,24,15,0.92)', '#ffd23f');
      drawTextCenter('¡Llegaste a la playa!', 160, 74, '#ffd23f');
      drawTextCenter('Copitos: ' + this.copos, 160, 90, '#fff');
      if (this.copos >= (E.f.coposRecord || 0) && this.copos > 0) drawTextCenter('¡Tu mejor bajada!', 160, 101, '#9dffa0');
    }
  }
};
