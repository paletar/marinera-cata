'use strict';
/* El álbum de figuritas: cada ALBUM_COSTO cosas juntadas en los niveles, una figurita nueva. */
(() => {
  const FIG = [
    ['cata_contento', 'Cata'], ['mia_contento', 'Mia'], ['nico_contento', 'Nico'], ['caro_contento', 'Caro'], ['iony_contento', 'Iony'], ['coco_riendo', 'Capitán Coco'],
    ['doncacao_contento', 'Don Cacao'], ['pinwi_contento', 'Pinwi'], ['glaciar_contento', 'Glaciar'], ['pinta_contento', 'Pinta'], ['monocromo_contento', 'Monocromo'], ['tilo_contento', 'Tilo'],
    ['roco_contento', 'Roco'], ['bombo_contento', 'Bombo'], ['inflon_contento', 'Inflón'], ['chispa_contento', 'Chispa'], ['nocturno_contento', 'Nocturno'], ['do_contento', 'Do'],
    ['desafino_contento', 'Desafino'], ['tula_contento', 'Tula'], ['remolino_contento', 'Remolino'], ['prisma_contento', 'Prisma'], ['esquirla_contento', 'Esquirla'], ['constructora_contento', 'Constructora'],
    ['nubarron_contento', 'Nubarrón'], ['papa_contento', 'Papá'], ['apuro_contento', 'Don Apuro'], ['cata_riendo', 'Cata feliz'], ['papa_riendo', 'Papá feliz'], ['coco_riendo', '¡Cra!']
  ];
  let sel = 0, t = 0;
  const tiene = () => Math.floor((SAVE.junto || 0) / ALBUM_COSTO);
  SCENES.album = {
    enter() { sel = 0; t = 0; playSong('historieta'); },
    update(dt) {
      t += dt;
      if (inp.p.right) { sel = (sel + 1) % FIG.length; SFX.move(); }
      if (inp.p.left) { sel = (sel + FIG.length - 1) % FIG.length; SFX.move(); }
      if (inp.p.down) { sel = (sel + 6) % FIG.length; SFX.move(); }
      if (inp.p.up) { sel = (sel + FIG.length - 6) % FIG.length; SFX.move(); }
      if ((inp.p.b || inp.p.start) && t > 0.3) { SFX.back(); go('titulo', 'menu'); }
    },
    draw() {
      ctx.fillStyle = '#2a4a7a'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e8d8b0'; ctx.fillRect(6, 16, W - 12, H - 30); ctx.fillStyle = '#c8b890'; ctx.fillRect(W / 2 - 1, 16, 2, H - 30);
      drawTextCenter('ÁLBUM DE FIGURITAS', 160, 4, '#ffd23f');
      const n = tiene();
      FIG.forEach(([img, nom], i) => {
        const cx = 14 + (i % 6) * 50, cy = 20 + Math.floor(i / 6) * 28, im = IMG['pj_' + img];
        ctx.fillStyle = i === sel ? '#ffd23f' : '#a89870'; ctx.fillRect(cx - 1, cy - 1, 46, 26);
        ctx.fillStyle = i < n ? '#ffffff' : '#7a6a5a'; ctx.fillRect(cx, cy, 44, 24);
        if (i < n && im) { const k = Math.min(40 / im.width, 22 / im.height); ctx.drawImage(im, cx + 22 - im.width * k / 2, cy + 1, im.width * k, im.height * k); }
        else drawTextCenter('?', cx + 22, cy + 8, '#e8d8b0');
      });
      const [, nom] = FIG[sel];
      drawTextCenter(sel < n ? nom : '¿Quién será?', 160, 162, '#ffffff', 1, '#28180f');
      const falta = ALBUM_COSTO - ((SAVE.junto || 0) % ALBUM_COSTO);
      drawText(`${Math.min(n, FIG.length)}/${FIG.length}`, 10, 172, '#ffd23f');
      { const tx = n >= FIG.length ? '¡Álbum completo!' : `Próxima: faltan ${falta}`; drawText(tx, W - textWidth(tx) - 10, 172, '#9dffa0'); }
      if (sel < n && FIG[sel][0]) { const im = IMG['pj_' + FIG[sel][0]]; if (im && Math.floor(t * 2) % 2 === 0) {} }
    }
  };
})();
