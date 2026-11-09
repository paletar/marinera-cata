'use strict';
/* Pantalla principal: título, saludo de Cata (con lugar para su voz) y menú. */
(() => {
  const SALUDO = '¡Hola! Soy la Marinera Cata y quiero darles la bienvenida a mis aventuras.';
  const MENU = ['JUGAR', 'DIFICULTAD', 'PANTALLA COMPLETA', 'ABRIR TODO', 'ÁLBUM'];
  const voz = new Audio('assets/voz/bienvenida.mp3');
  let vozOk = false;
  voz.addEventListener('canplaythrough', () => { vozOk = true; });
  voz.addEventListener('error', () => { vozOk = false; });
  voz.load();

  let st = 'inicio', t = 0, typed = 0, acc = 0, sel = 0;
  const gulls = Array.from({ length: 3 }, (_, i) => ({ x: 60 + i * 110, y: 30 + i * 9, v: 6 + i * 2, ph: i }));
  const sparks = Array.from({ length: 22 }, () => ({ x: Math.random() * W, y: 122 + Math.random() * 56, t: Math.random() * 3 }));

  function drawGull(x, y, flap) {
    ctx.fillStyle = '#3b2a26'; const w = flap ? 1 : 0;
    ctx.fillRect(x - 3, y - w, 1, 1); ctx.fillRect(x - 2, y - 1 + w, 1, 1); ctx.fillRect(x - 1, y, 1, 1);
    ctx.fillRect(x, y, 1, 1); ctx.fillRect(x + 1, y - 1 + w, 1, 1); ctx.fillRect(x + 2, y - w, 1, 1);
  }
  function drawDock() {
    const y = 166;
    ctx.fillStyle = '#5a3418'; ctx.fillRect(228, y + 4, 92, 12);
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(226, y, 94, 6);
    ctx.fillStyle = '#a8713f'; for (let x = 226; x < 320; x += 12) ctx.fillRect(x, y, 11, 2);
    ctx.fillStyle = '#3e230f'; for (let x = 234; x < 320; x += 24) ctx.fillRect(x, y + 6, 4, 14);
  }

  SCENES.titulo = {
    enter(arg) {
      t = 0; st = arg === 'menu' ? 'menu' : 'inicio';
      if (st === 'menu') playSong('titulo');
    },
    update(dt) {
      t += dt;
      for (const g of gulls) { g.x -= g.v * dt; if (g.x < -10) { g.x = W + 10; g.y = 20 + Math.random() * 40; } }
      if (st === 'inicio') {
        if (inp.p.any && t > 0.4) {
          playSong('titulo'); SFX.ok(); st = 'saludo'; t = 0; typed = 0; acc = 0;
          if (vozOk) { try { musicGain.gain.value = 0.18; voz.currentTime = 0; voz.play(); } catch (e) {} }
        }
      } else if (st === 'saludo') {
        const speed = vozOk && voz.duration ? SALUDO.length / Math.max(1, voz.duration) : 26;
        if (typed < SALUDO.length) {
          acc += dt * speed;
          while (acc >= 1 && typed < SALUDO.length) { acc -= 1; typed++; if (!vozOk && typed % 2 === 0 && SALUDO[typed - 1] !== ' ') SFX.blip(); }
          if (inp.p.a || inp.p.start) typed = SALUDO.length;
        } else if ((inp.p.a || inp.p.start) && t > 0.3) {
          SFX.ok(); try { voz.pause(); } catch (e) {} if (musicGain) musicGain.gain.value = 0.5; st = 'menu'; t = 0;
        }
      } else if (st === 'menu') {
        if (inp.p.up) { sel = (sel + MENU.length - 1) % MENU.length; SFX.move(); }
        if (inp.p.down) { sel = (sel + 1) % MENU.length; SFX.move(); }
        if (sel === 1 && (inp.p.left || inp.p.right)) { SAVE.dif = (SAVE.dif + (inp.p.right ? 1 : 2)) % 3; guardar(); SFX.move(); }
        if ((inp.p.a || inp.p.start) && t > 0.2) {
          if (sel === 0) { SFX.ok(); go('mapa'); }
          else if (sel === 1) { SAVE.dif = (SAVE.dif + 1) % 3; guardar(); SFX.move(); }
          else if (sel === 3) { SAVE.todo = !SAVE.todo; guardar(); SFX.ok(); }
          else if (sel === 4) { SFX.ok(); go('album'); }
          else { SFX.ok(); try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); } catch (e) {} }
        }
        if (inp.p.b) { SFX.back(); st = 'saludo'; typed = SALUDO.length; t = 0; }
      }
    },
    draw() {
      ctx.drawImage(IMG.fondo, 0, 0);
      for (const s of sparks) { const v = (Math.sin(T * 3 + s.t * 7) + 1) / 2; if (v > 0.85) { ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1); } }
      for (const g of gulls) drawGull(Math.round(g.x), Math.round(g.y), Math.floor(T * 4 + g.ph) % 2);
      drawDock();
      const talking = st === 'saludo' && typed < SALUDO.length && SALUDO[typed - 1] !== ' ';
      const img = talking && Math.floor(T * 9) % 2 ? IMG.cataRisa : IMG.cata;
      ctx.drawImage(img, 252, 168 - img.height + (Math.floor(T * 2) % 2));
      if (st !== 'saludo') {
        const wob = Math.round(Math.sin(T * 2));
        drawText('LAS AVENTURAS DE LA', 10, 10 + wob, '#ffffff', 1, '#1f3c88');
        drawText('MARINERA', 10, 22 + wob, '#ffffff', 2, '#1f3c88', '#0d1a3d');
        drawText('CATA', 10, 42 + wob, '#ffd23f', 4, '#c8102e', '#5a0610');
      }
      if (st === 'inicio') {
        if (Math.floor(T * 2) % 2 === 0) drawTextCenter('Apretá cualquier botón', 128, 160, '#ffffff', 1, '#1f3c88');
        drawText(padOn ? 'Joystick: sí' : 'Joystick: no', 216, 4, padOn ? '#9dffa0' : '#ffd0d0', 1, '#000');
        if (ultimaTecla) drawText('Botón: ' + ultimaTecla.slice(0, 28), 4, 170, '#ffffff', 1, '#000');
      } else if (st === 'saludo') {
        const full = wrapLines(SALUDO, 23), lines = wrapLines(SALUDO.slice(0, typed), 23);
        while (lines.length < full.length) lines.push('');
        balloon(lines, 52, 66, 196, { x: 262, y: 104 });
        if (typed >= SALUDO.length && Math.floor(T * 3) % 2 === 0) drawText('v', 236, 66 + full.length * 11 + 1, '#28180f');
      } else if (st === 'menu') {
        const x = 24, y = 92;
        panel(x - 8, y - 8, 196, 84);
        MENU.forEach((m, i) => {
          const s = i === sel;
          let label = i === 1 ? 'DIFICULTAD: ' + (s ? '< ' : '') + DIFS[SAVE.dif] + (s ? ' >' : '') : (i === 3 ? 'ABRIR TODO: ' + (SAVE.todo ? 'SI' : 'NO') : m);
          if (s) drawText('>', x - 2 + (Math.floor(T * 4) % 2), y + i * 14, '#ffd23f');
          drawText(label, x + 10, y + i * 14, s ? '#ffd23f' : '#ffffff');
        });
        drawText('A: ELEGIR   B: VOLVER', 26, 170, '#ffffff', 1, '#1f3c88');
      }
    }
  };
})();
