'use strict';
/* Mapa del Océano de Cata: las islas se desbloquean a medida que se completan. */
(() => {
  const ISLAS = [
    { n: 'Isla de Chocolate', x: 62, y: 52, runs: ['La llegada', 'La cueva de las hierbas', 'El agua dulce', 'Sin comer', 'Jefe: Don Cacao'] },
    { n: 'Isla de Helado', x: 143, y: 55, runs: ['La costa que se derrite', 'El bosque de cucuruchos', 'La montaña de sabores', 'El molino congelado', 'Jefe: Glaciar'] },
    { n: 'Isla Arcoíris', x: 213, y: 55, runs: ['El pueblo sin colores', 'El bosque de los tonos', 'El río transparente', 'La torre descolorida', 'Jefe: Monocromo'] },
    { n: 'Isla de los Dinosaurios', x: 50, y: 97, runs: ['La selva de las huellas', 'El valle de los saltos', 'Las cavernas de fósiles', 'El cráter tranquilo', 'Jefe: Roco'] },
    { n: 'Isla de los Globos', x: 193, y: 97, runs: ['El puerto suspendido', 'Los jardines flotantes', 'El barrio de las cometas', 'La torre de los amarres', 'Jefe: Inflón'] },
    { n: 'Isla de las Estrellas', x: 128, y: 103, runs: ['Lluvia de estrellas', 'El bosque en patineta', 'El observatorio dormido', 'La montaña del cielo', 'Jefe: Nocturno'] },
    { n: 'Isla Musical', x: 70, y: 147, runs: ['Las cuerdas gigantes', 'El bosque de percusión', 'El río de las melodías', 'El anfiteatro silencioso', 'Jefe: Desafino'] },
    { n: 'Isla Tortuga', x: 140, y: 150, runs: ['El pueblo que se mueve', 'Los andamios de Tula', 'Las corrientes profundas', 'El barco encallado', 'Jefe: Remolino'] },
    { n: 'Isla de Cristal', x: 273, y: 100, runs: ['La costa de los reflejos', 'Las cavernas transparentes', 'El lago de los espejos', 'La catedral de cristal', 'Jefe: Esquirla'] },
    { n: 'Isla de las Nubes', x: 222, y: 150, runs: ['El puerto del cielo', 'Los talleres del viento', 'El castillo suspendido', 'El faro de las diez puntas', 'Jefe: Nubarrón'] },
    { n: 'Isla de Papá', x: 292, y: 150, mision: true }
  ];
  const JUGABLES = { '1-1': true, '1-2': true, '1-3': true, '1-4': true, '1-J': true, '2-1': true, '2-2': true, '2-3': true, '2-4': true, '2-J': true, '3-1': true, '3-2': true, '3-3': true, '3-4': true, '3-J': true, '4-1': true, '4-2': true, '4-3': true, '4-4': true, '4-J': true, '5-1': true, '5-2': true, '5-3': true, '5-4': true, '5-J': true, '6-1': true, '6-2': true, '6-3': true, '6-4': true, '6-J': true, '7-1': true, '7-2': true, '7-3': true, '7-4': true, '7-J': true, '8-1': true, '8-2': true, '8-3': true, '8-4': true, '8-J': true, '9-1': true, '9-2': true, '9-3': true, '9-4': true, '9-J': true, '10-1': true, '10-2': true, '10-3': true, '10-4': true, '10-J': true };   // niveles ya construidos
  let sel = 0, st = 'mapa', runSel = 0, t = 0, boat = { x: ISLAS[0].x, y: ISLAS[0].y };
  // una isla se abre cuando se vence al jefe de la anterior
  const abierta = i => i === 0 || (ISLAS[i].mision ? (SAVE.todo || !!SAVE.hechos['10-J']) : (!!ISLAS[i].runs && (SAVE.todo || !!SAVE.hechos[i + '-J'])));
  const runId = r => (sel + 1) + '-' + (r === 4 ? 'J' : r + 1);
  const runAbierto = r => r === 0 || SAVE.todo || SAVE.hechos[(sel + 1) + '-' + r];

  SCENES.mapa = {
    enter() {
      st = 'mapa'; t = 0; playSong('titulo');
      // si recién se abrió la isla siguiente, el barquito va para allá
      if (sel + 1 < ISLAS.length && SAVE.hechos[(sel + 1) + '-J'] && abierta(sel + 1) && !SAVE.hechos[(sel + 2) + '-1']) sel++;
    },
    update(dt) {
      t += dt;
      const tgt = ISLAS[sel];
      boat.x += (tgt.x + 16 - boat.x) * Math.min(1, dt * 6); boat.y += (tgt.y - 4 - boat.y) * Math.min(1, dt * 6);
      if (st === 'mapa') {
        if (inp.p.right || inp.p.down) { sel = (sel + 1) % ISLAS.length; SFX.move(); }
        if (inp.p.left || inp.p.up) { sel = (sel + ISLAS.length - 1) % ISLAS.length; SFX.move(); }
        if ((inp.p.a || inp.p.start) && t > 0.3) {
          if (abierta(sel) && ISLAS[sel].mision) { SFX.ok(); go('historieta', 'intro-mision'); }
          else if (abierta(sel)) { SFX.ok(); st = 'runs'; runSel = 0; } else SFX.back();
        }
        if (inp.p.b) { SFX.back(); go('titulo', 'menu'); }
      } else if (st === 'runs') {
        if (inp.p.up) { runSel = (runSel + 4) % 5; SFX.move(); }
        if (inp.p.down) { runSel = (runSel + 1) % 5; SFX.move(); }
        if (inp.p.a || inp.p.start) {
          const id = runId(runSel);
          if (runAbierto(runSel) && JUGABLES[id]) { SFX.ok(); go('historieta', 'intro-' + id); }
          else SFX.back();
        }
        if (inp.p.b) { SFX.back(); st = 'mapa'; }
      }
    },
    draw() {
      ctx.drawImage(IMG.mapa, 0, 0);
      { const m = ISLAS[ISLAS.length - 1]; ctx.fillStyle = '#e8d8a0'; ctx.beginPath(); ctx.ellipse(m.x, m.y + 4, 16, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#6aa050'; ctx.beginPath(); ctx.ellipse(m.x, m.y + 1, 11, 4, 0, 0, 7); ctx.fill();
        ctx.save(); ctx.translate(m.x - 4, m.y - 12); heart(0, 0, true); ctx.restore(); if (SAVE.hechos.mision) drawText('¡OK!', m.x - 10, m.y + 10, '#9dffa0'); }
      ISLAS.forEach((is, i) => {
        if (!abierta(i)) {
          ctx.globalAlpha = 0.35; ctx.fillStyle = '#2a2030'; ctx.fillRect(is.x - 22, is.y - 18, 44, 34); ctx.globalAlpha = 1;
          ctx.drawImage(IMG.candado, is.x - 4, is.y - 4);
        }
      });
      // marcador de la isla elegida
      const is = ISLAS[sel];
      const pulse = Math.floor(T * 3) % 2;
      ctx.fillStyle = '#ffd23f';
      ctx.fillRect(is.x - 24 - pulse, is.y - 20 - pulse, 4, 1); ctx.fillRect(is.x - 24 - pulse, is.y - 20 - pulse, 1, 4);
      ctx.fillRect(is.x + 21 + pulse, is.y - 20 - pulse, 4, 1); ctx.fillRect(is.x + 24 + pulse, is.y - 20 - pulse, 1, 4);
      ctx.fillRect(is.x - 24 - pulse, is.y + 18 + pulse, 4, 1); ctx.fillRect(is.x - 24 - pulse, is.y + 15 + pulse, 1, 4);
      ctx.fillRect(is.x + 21 + pulse, is.y + 18 + pulse, 4, 1); ctx.fillRect(is.x + 24 + pulse, is.y + 15 + pulse, 1, 4);
      ctx.drawImage(IMG.barquito, Math.round(boat.x), Math.round(boat.y + Math.sin(T * 3) * 1.5));
      // cartel de abajo
      if (st === 'mapa') {
        panel(60, 154, 200, 25);
        drawTextCenter(is.n, 160, 158, '#ffd23f');
        drawTextCenter(abierta(sel) ? 'A: entrar' : (SAVE.hechos[sel + '-J'] ? '¡Muy pronto!' : 'Bloqueada'), 160, 169, abierta(sel) ? '#9dffa0' : '#ffb0b0');
      } else {
        panel(30, 32, 260, 116, 'rgba(15,30,70,0.92)');
        drawTextCenter(is.n, 160, 40, '#ffd23f');
        is.runs.forEach((r, i) => {
          const y = 56 + i * 15, ok = runAbierto(i), id = runId(i), jug = JUGABLES[id];
          if (i === runSel) drawText('>', 38 + (Math.floor(T * 4) % 2), y, '#ffd23f');
          drawText(i === 4 ? r : `${sel + 1}-${i + 1} ${r}`, 50, y, i === runSel ? '#ffd23f' : (ok ? '#ffffff' : '#8890a8'));
          if (!ok) ctx.drawImage(IMG.candado, 274, y);
          else if (!jug) drawText('pronto', 236, y + 1, '#9dd0ff');
          else if (SAVE.estrellas && SAVE.estrellas[id]) ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, 273, y - 2, 12, 12);
          else if (SAVE.hechos[id]) drawText('*', 276, y, '#ffd23f');
        });
        { const rid = runId(runSel), rec = SAVE.records && SAVE.records[rid];
          if (rec) drawTextCenter('Récord: ' + Math.floor(rec / 60) + ':' + String(Math.floor(rec % 60)).padStart(2, '0') + ((SAVE.estrellas || {})[rid] ? '  con estrella' : ''), 160, 126, '#9dffa0'); }
        drawTextCenter('A: jugar   B: volver', 160, 136, '#ffffff');
      }
    }
  };
})();
