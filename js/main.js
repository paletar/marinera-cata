'use strict';
/* Arranque: carga todas las imágenes y empieza en la pantalla principal. */
const S = 'assets/sprites/', HI = 'assets/hist/';
loadAll([
  ['fondo', 'assets/fondo_titulo.png'], ['cata', 'assets/cata_contento.png'], ['cataRisa', 'assets/cata_riendo.png'],
  ['fuente', 'assets/fuente.png'], ['mapa', 'assets/mapa.png'],
  ['cataChica', S + 'cata_chica.png'], ['cataGrande', S + 'cata_grande.png'], ['cangrejo', S + 'cangrejo.png'],
  ['bloques', S + 'bloques.png'], ['bombon', S + 'bombon.png'], ['pelota', S + 'pelota.png'], ['gorro', S + 'gorro.png'],
  ['destello', S + 'destello.png'], ['barquito', S + 'barquito.png'], ['candado', S + 'candado.png'],
  ['bandera', S + 'bandera.png'], ['banderaGris', S + 'bandera_gris.png'],
  ['bloquesCueva', S + 'bloques_cueva.png'], ['caracol', S + 'caracol.png'],
  ['bloquesHelado', S + 'bloques_helado.png'], ['bloquesMolino', S + 'bloques_molino.png'],
  ...['bocha_f', 'bocha_m', 'bocha_v', 'bocha_c', 'cucurucho', 'pinguinito', 'canal', 'palanca', 'palanca_on', 'bolita', 'guante', 'petardo', 'farol', 'gotita', 'avispa', 'muneco', 'glaciar'].map(n => [n, S + n + '.png']),
  ['bloquesArcoiris', S + 'bloques_arcoiris.png'],
  ['bloquesDino', S + 'bloques_dino.png'],
  ['bloquesGlobos', S + 'bloques_globos.png'],
  ['bloquesNoche', S + 'bloques_noche.png'],
  ...['estrellita', 'estrella_grande', 'estrellita_chica', 'polilla', 'flecha_grav', 'buho', 'zorrito', 'lechuza', 'varita', 'farol6', 'farol6_on', 'telescopio', 'nocturno', 'sombras'].map(n => [n, S + n + '.png']),
  ['bloquesMusica', S + 'bloques_musica.png'],
  ...['nota_r', 'nota_a', 'nota_y', 'notita', 'flautita', 'tronco_rio', 'grillo', 'carpintero', 'rana', 'desafino'].map(n => [n, S + n + '.png']),
  ...['do_contento', 'do_triste', 'do_riendo', 'desafino_enojado', 'desafino_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ['bloquesTortuga', S + 'bloques_tortuga.png'],
  ...['perla', 'perla_rosa', 'perlita', 'caracola', 'barril', 'ermitano', 'medusa', 'pezglobo', 'nutria', 'garza', 'piedra_ori', 'alga', 'remolino', 'burbuja_mala'].map(n => [n, S + n + '.png']),
  ...['tula_contento', 'tula_triste', 'tula_riendo', 'remolino_enojado', 'remolino_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ['bloquesCristal', S + 'bloques_cristal.png'],
  ...['gema_r', 'gema_a', 'gema_v', 'bolsita', 'cristalito', 'cangrejo_c', 'esquirla'].map(n => [n, S + n + '.png']),
  ...['prisma_contento', 'prisma_triste', 'prisma_riendo', 'esquirla_enojado', 'esquirla_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ['bloquesNubes', S + 'bloques_nubes.png'],
  ...['pluma_d', 'tornillo', 'plumita', 'pluma', 'nubecita', 'constructor', 'nubarron'].map(n => [n, S + n + '.png']),
  ...['nubarron_enojado', 'nubarron_contento', 'constructora_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ['papa', S + 'papa.png'], ['apuro', S + 'apuro.png'],
  ...['papa_contento', 'papa_triste', 'papa_riendo', 'apuro_enojado', 'apuro_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['chispa_contento', 'chispa_triste', 'chispa_riendo', 'nocturno_enojado', 'nocturno_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['gl_r', 'gl_a', 'gl_y', 'gl_v', 'gaviota', 'pajarito', 'trampolin', 'travieso', 'inflon', 'bombo', 'burbujero', 'burbuja', 'globo_final'].map(n => [n, S + n + '.png']),
  ...['bombo_contento', 'bombo_riendo', 'bombo_distraido', 'inflon_enojado', 'inflon_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['tilo', 'escarabajo', 'ptero', 'murcielago', 'saurio', 'roco', 'huevo', 'banana', 'uva', 'mango', 'fosil', 'semilla', 'cerbatana', 'valvula', 'valvula_on', 'bebe', 'nido'].map(n => [n, S + n + '.png']),
  ...['tilo_contento', 'tilo_triste', 'tilo_riendo', 'roco_enojado', 'roco_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['gp_r', 'gp_a', 'gp_y', 'gp_v', 'gp_m', 'borron', 'mariposa', 'pez', 'pincel', 'gomera', 'piedrita', 'llave', 'llave_g', 'cofre', 'cofre_ab', 'antorcha', 'vitral', 'vitral_c', 'piedra', 'ojo', 'ojo_on', 'frascos', 'monocromo'].map(n => [n, S + n + '.png']),
  ...['pinta_triste', 'pinta_contento', 'pinta_color', 'monocromo_enojado', 'monocromo_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['pinwi_contento', 'pinwi_triste', 'pinwi_riendo', 'glaciar_enojado', 'glaciar_contento'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ['h_manzanilla', S + 'h_manzanilla.png'], ['h_menta', S + 'h_menta.png'], ['h_peperina', S + 'h_peperina.png'], ['h_cedron', S + 'h_cedron.png'], ['h_especial', S + 'h_especial.png'],
  ['h_cubierta', HI + 'cubierta.png'],
  ['gota', S + 'gota.png'], ['doncacao', S + 'doncacao.png'], ['fragmento', S + 'fragmento.png'],
  ['pj_doncacao_enojado', HI + 'pj_doncacao_enojado.png'], ['pj_doncacao_contento', HI + 'pj_doncacao_contento.png'],
  ['h_piport', HI + 'piport.png'], ['h_pueblo', HI + 'pueblo.png'], ['h_isla', HI + 'isla.png'], ['h_catalejo', HI + 'catalejo.png'],
  ...['cata_contento', 'cata_sorprendido', 'cata_riendo', 'cata_triste', 'nico_triste', 'nico_contento', 'caro_triste',
      'iony_contento', 'iony_riendo', 'iony_triste', 'coco_riendo', 'mia_contento', 'mia_riendo', 'cata_enojado', 'nico_riendo', 'caro_contento', 'caro_riendo'].map(n => ['pj_' + n, HI + 'pj_' + n + '.png']),
  ...['isla', 'cueva', 'lago', 'corazon', 'helado', 'cucuruchos', 'montana', 'molino', 'arcoiris', 'bosque', 'rio', 'monocromo', 'selva', 'valle', 'caverna', 'crater', 'roco', 'puerto', 'jardines', 'cometas', 'torre5', 'inflon', 'playa6', 'bosque6', 'montana6', 'rio7', 'anfi7', 'desafino', 'pueblo8', 'colinas8', 'mar8', 'faro8', 'costa9', 'cueva9', 'lago9', 'cielo10', 'taller10', 'faro10', 'nubarron', 'apuro', 'faro6', 'torre3', 'puerta1', 'amanecer6', 'dk_cubierta', 'dk_bodega', 'frogger', 'estrellas', 'mazmorra', 'penales', 'playa4', 'nido4'].map(t => ['bg_' + t, 'assets/fondos/' + t + '.png']),
]).then(() => {
  IMG.h_cueva = window.fondoTema('cueva');
  IMG.h_lago = window.fondoTema('lago');
  IMG.h_corazon = window.fondoTema('corazon');
  IMG.h_puerta = fondoPuerta();
  IMG.h_fragmento = fondoFragmento();
  IMG.h_helado = window.fondoTema('helado'); IMG.h_cucuruchos = window.fondoTema('cucuruchos');
  IMG.h_montana = window.fondoTema('montana'); IMG.h_molino = window.fondoTema('molino');
  IMG.h_arcoiris = window.fondoTema('arcoiris'); IMG.h_bosque = window.fondoTema('bosque'); IMG.h_rio = window.fondoTema('rio');
  IMG.h_torre = fondoTorre(); IMG.h_monocromo = window.fondoTema('monocromo'); IMG.h_colores = fondoColores();
  IMG.h_fragmento3 = fondoFragmento('arcoiris');
  IMG.h_selva = window.fondoTema('selva'); IMG.h_valle = window.fondoTema('valle'); IMG.h_caverna = window.fondoTema('caverna');
  IMG.h_puerto = window.fondoTema('puerto'); IMG.h_jardines = window.fondoTema('jardines'); IMG.h_cometas = window.fondoTema('cometas');
  IMG.h_torre5 = window.fondoTema('torre5'); IMG.h_inflon = window.fondoTema('inflon'); IMG.h_fragmento5 = fondoFragmento('globos');
  IMG.h_playa6 = window.fondoTema('playa6'); IMG.h_bosque6 = window.fondoTema('bosque6'); IMG.h_montana6 = window.fondoTema('montana6'); IMG.h_fragmento6 = fondoFragmento('estrellas'); IMG.h_rio7 = window.fondoTema('rio7'); IMG.h_anfi7 = window.fondoTema('anfi7'); IMG.h_fragmento7 = fondoFragmento('musica'); IMG.h_pueblo8 = window.fondoTema('pueblo8'); IMG.h_colinas8 = window.fondoTema('colinas8'); IMG.h_mar8 = window.fondoTema('mar8'); IMG.h_faro8 = window.fondoTema('faro8'); IMG.h_fragmento8 = fondoFragmento('tortuga'); IMG.h_costa9 = window.fondoTema('costa9'); IMG.h_cueva9 = window.fondoTema('cueva9'); IMG.h_lago9 = window.fondoTema('lago9'); IMG.h_fragmento9 = fondoFragmento('cristal'); IMG.h_cielo10 = window.fondoTema('cielo10'); IMG.h_taller10 = window.fondoTema('taller10'); IMG.h_faro10 = window.fondoTema('faro10'); IMG.h_fragmento10 = fondoFragmento('nubes'); IMG.h_apuro = window.fondoApuro(); for (const n of ['cangrejo', 'gotita', 'borron', 'escarabajo', 'gaviota', 'grillo', 'rana', 'ermitano', 'cangrejo_c', 'nubecita', 'avispa', 'ptero', 'pajarito', 'polilla', 'carpintero', 'mariposa']) if (IMG[n]) IMG[n].mira = true; IMG.h_faro = fondoFaro(); IMG.h_amanecer = fondoAmanecer();
  IMG.h_crater = window.fondoTema('crater'); IMG.h_playa = fondoHuellas(); IMG.h_nido = fondoNido(); IMG.h_fragmento4 = fondoFragmento('dino'); IMG.mapita = mapita();
  IMG.h_molinos = fondoMolinos(); IMG.h_noche = fondoNoche(); IMG.h_fragmento2 = fondoFragmento(true);
  IMG.h_catalejo4 = catalejoDe('selva'); IMG.h_catalejo8 = catalejoDe('pueblo8');
  if (IMG.bg_molino) IMG.h_molinos = IMG.bg_molino;
  for (const [h, b] of [['h_faro', 'faro6'], ['h_torre', 'torre3'], ['h_puerta', 'puerta1'], ['h_amanecer', 'amanecer6'], ['h_playa', 'playa4'], ['h_nido', 'nido4']]) if (IMG['bg_' + b]) IMG[h] = IMG['bg_' + b];
  goNow('titulo');
});
// el catalejo mirando la isla que toca
function catalejoDe(t) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  x.drawImage(IMG.h_catalejo, 0, 0);
  const im = IMG['bg_' + t]; if (!im) return c;
  x.save(); x.beginPath(); x.arc(160, 90, 74, 0, 7); x.clip(); x.drawImage(im, 70, 0, 180, 180, 86, 16, 148, 148); x.restore();
  return c;
}

// la gran puerta del corazón de la isla
function fondoPuerta() {
  const c = window.fondoTema('isla'), x = c.getContext('2d');
  x.fillStyle = '#5a2f17'; x.beginPath(); x.moveTo(40, 180); x.lineTo(110, 30); x.lineTo(210, 20); x.lineTo(290, 180); x.closePath(); x.fill();
  x.fillStyle = '#6e3b1f'; x.beginPath(); x.moveTo(60, 180); x.lineTo(120, 44); x.lineTo(200, 36); x.lineTo(270, 180); x.closePath(); x.fill();
  // puerta con arco
  x.fillStyle = '#2a1408'; x.fillRect(122, 92, 76, 88); x.beginPath(); x.arc(160, 92, 38, Math.PI, 0); x.fill();
  x.fillStyle = '#8a4c24'; x.fillRect(128, 96, 64, 84); x.beginPath(); x.arc(160, 96, 32, Math.PI, 0); x.fill();
  x.fillStyle = '#6b3818'; for (let k = 0; k < 4; k++) x.fillRect(134 + k * 15, 70, 3, 110);
  x.fillStyle = '#ffd23f'; x.fillRect(176, 136, 5, 5); x.fillRect(139, 136, 5, 5);
  x.fillStyle = '#ffd23f'; x.beginPath(); x.moveTo(160, 66); x.lineTo(166, 78); x.lineTo(160, 90); x.lineTo(154, 78); x.closePath(); x.fill();
  return c;
}
// el fragmento brillando
function fondoFragmento(helado) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  x.fillStyle = helado === 'nubes' ? '#3a4a7a' : helado === 'cristal' ? '#1a1a3a' : helado === 'tortuga' ? '#0a2a4a' : helado === 'musica' ? '#2a1a3a' : helado === 'estrellas' ? '#0a0a24' : helado === 'globos' ? '#2a3a6a' : helado === 'dino' ? '#1a2a14' : helado === 'arcoiris' ? '#1e1430' : (helado ? '#0e1a30' : '#1e0f08'); x.fillRect(0, 0, 320, 180);
  if (helado === 'arcoiris') ['#ff5a6e', '#ffa040', '#ffe050', '#5ad070', '#50a0ff', '#a070ff'].forEach((c, i) => { x.strokeStyle = c; x.globalAlpha = 0.5; x.lineWidth = 6; x.beginPath(); x.arc(200, 190, 130 - i * 7, Math.PI, 2 * Math.PI); x.stroke(); x.globalAlpha = 1; });
  for (let r = 90; r > 0; r -= 10) { x.fillStyle = helado ? `rgba(160,${210 + r / 3 | 0},255,${0.06 + (90 - r) / 600})` : `rgba(255,${190 + r / 3 | 0},80,${0.06 + (90 - r) / 600})`; x.beginPath(); x.arc(200, 122, r, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = 'rgba(255,230,140,0.35)'; x.lineWidth = 2;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.beginPath(); x.moveTo(200 + Math.cos(a) * 30, 122 + Math.sin(a) * 30); x.lineTo(200 + Math.cos(a) * 110, 122 + Math.sin(a) * 110); x.stroke(); }
  x.imageSmoothingEnabled = false; x.drawImage(IMG.fragmento, 200 - 32, 122 - 30, 64, 48);
  return c;
}
// tres molinos en la nieve (para Glaciar)
function fondoMolinos() {
  const c = window.fondoTema('helado'), x = c.getContext('2d');
  for (const [cx, s] of [[60, 1], [160, 1.25], [260, 1]]) {
    const by = 150, w = 24 * s, h = 52 * s;
    x.fillStyle = '#2a1408'; x.fillRect(cx - w / 2 - 1, by - h - 1, w + 2, h + 1);
    x.fillStyle = '#f2e6d0'; x.fillRect(cx - w / 2, by - h, w, h); x.fillStyle = '#d9c8a8'; x.fillRect(cx + w / 6, by - h, w / 3, h);
    x.fillStyle = '#c84a3a'; x.beginPath(); x.moveTo(cx - w / 2 - 4, by - h); x.lineTo(cx, by - h - 16 * s); x.lineTo(cx + w / 2 + 4, by - h); x.fill();
    x.fillStyle = '#3a2214'; x.fillRect(cx - 6 * s, by - 18 * s, 12 * s, 18 * s);
    const hy = by - h + 8 * s;
    for (let k = 0; k < 4; k++) { const a = 0.4 + k * Math.PI / 2; x.strokeStyle = '#5a3418'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, hy); x.lineTo(cx + Math.cos(a) * 30 * s, hy + Math.sin(a) * 30 * s); x.stroke();
      x.fillStyle = '#fff6e6'; x.fillRect(cx + Math.cos(a) * 18 * s - 5, hy + Math.sin(a) * 18 * s - 5, 10, 10); }
  }
  return c;
}
// cubierta de noche con el fragmento brillando
function fondoNoche() {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  x.drawImage(IMG.h_cubierta, 0, 0);
  x.fillStyle = 'rgba(20,30,80,0.55)'; x.fillRect(0, 0, 320, 180);
  x.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) x.fillRect((i * 97) % 320, (i * 53) % 70, 1, 1);
  for (let r = 40; r > 0; r -= 6) { x.fillStyle = `rgba(160,230,255,${0.05 + (40 - r) / 300})`; x.beginPath(); x.arc(160, 60, r, 0, 7); x.fill(); }
  x.imageSmoothingEnabled = false; x.drawImage(IMG.fragmento, 160 - 16, 60 - 12, 32, 24);
  return c;
}
// la torre gris, de cerca
function fondoTorre() {
  const c = window.fondoTema('rio'), x = c.getContext('2d');
  x.fillStyle = '#6a6a76'; x.fillRect(110, 20, 100, 160); x.fillStyle = '#5a5a66'; x.fillRect(180, 20, 30, 160);
  x.fillStyle = '#4e4e5a'; x.beginPath(); x.moveTo(100, 22); x.lineTo(160, -10); x.lineTo(220, 22); x.fill();
  for (let i = 0; i < 4; i++) { x.fillStyle = '#9a9aa6'; x.fillRect(125 + (i % 2) * 50, 40 + i * 28, 14, 18); x.fillStyle = '#3e3e4a'; x.fillRect(127 + (i % 2) * 50, 42 + i * 28, 10, 14); }
  x.fillStyle = '#3e2a1e'; x.fillRect(146, 140, 28, 40); x.beginPath(); x.arc(160, 140, 14, Math.PI, 0); x.fill();
  return c;
}
// la isla con todos sus colores de vuelta
function fondoColores() {
  const c = window.fondoTema('arcoiris'), x = c.getContext('2d');
  x.globalCompositeOperation = 'color';
  const g = x.createLinearGradient(0, 0, 320, 0); ['#ff5a6e', '#ffa040', '#ffe050', '#5ad070', '#50a0ff', '#a070ff'].forEach((col, i) => g.addColorStop(i / 5, col));
  x.globalAlpha = 0.75; x.fillStyle = g; x.fillRect(0, 0, 320, 180); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  ['#ff5a6e', '#ffa040', '#ffe050', '#5ad070', '#50a0ff', '#a070ff'].forEach((col, i) => { x.strokeStyle = col; x.lineWidth = 5; x.beginPath(); x.arc(200, 174, 120 - i * 5, Math.PI, 2 * Math.PI); x.stroke(); });
  return c;
}
// playa con huellas gigantes
function fondoHuellas() {
  const c = window.fondoTema('selva'), x = c.getContext('2d');
  x.fillStyle = '#e8d8a8'; x.fillRect(0, 140, 320, 40); x.fillStyle = '#5aa0d0'; x.fillRect(0, 168, 320, 12); x.fillStyle = '#8ac8f0'; x.fillRect(0, 168, 320, 2);
  for (let i = 0; i < 5; i++) { const hx = 30 + i * 60, hy = 150 + (i % 2) * 8; x.fillStyle = '#c8b480'; x.beginPath(); x.ellipse(hx, hy, 12, 6, 0, 0, 7); x.fill(); for (let k = -1; k <= 1; k++) { x.beginPath(); x.ellipse(hx + 12, hy + k * 6, 4, 2.5, 0, 0, 7); x.fill(); } }
  return c;
}
// el nido en el cráter
function fondoNido() {
  const c = window.fondoTema('crater'), x = c.getContext('2d');
  x.fillStyle = '#7a5a2a'; x.beginPath(); x.ellipse(160, 150, 80, 22, 0, 0, 7); x.fill(); x.fillStyle = '#4a321a'; x.beginPath(); x.ellipse(160, 146, 62, 14, 0, 0, 7); x.fill();
  x.strokeStyle = '#c8a060'; x.lineWidth = 2; for (let i = 0; i < 18; i++) { x.beginPath(); x.moveTo(90 + i * 8, 138 + (i % 3) * 4); x.lineTo(100 + i * 8, 160 - (i % 2) * 6); x.stroke(); }
  return c;
}
// el faro, de noche, rodeado de plumas negras
function fondoFaro() {
  const c = window.fondoTema('playa6'), x = c.getContext('2d');
  x.fillStyle = '#2a2a50'; x.fillRect(140, 40, 40, 112); x.fillStyle = '#3a3a66'; x.fillRect(134, 30, 52, 12); x.fillStyle = '#4a4a70'; x.fillRect(144, 18, 32, 14);
  for (let i = 0; i < 4; i++) { x.fillStyle = '#1a1a3a'; x.fillRect(140, 52 + i * 26, 40, 6); }
  for (let i = 0; i < 9; i++) { const a = i * 0.7; x.fillStyle = '#0a0a18'; x.beginPath(); x.ellipse(160 + Math.cos(a) * 60, 140 + Math.sin(a) * 10, 9, 3, a, 0, 7); x.fill(); }
  return c;
}
// amanecer con el faro prendido
function fondoAmanecer() {
  const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 180); g.addColorStop(0, '#3a3a80'); g.addColorStop(0.6, '#f0a070'); g.addColorStop(1, '#ffd890'); x.fillStyle = g; x.fillRect(0, 0, 320, 180);
  x.fillStyle = '#2a2a50'; x.fillRect(140, 50, 36, 110); x.fillStyle = '#ffe080'; x.fillRect(146, 32, 24, 18);
  x.fillStyle = 'rgba(255,230,140,0.35)'; x.beginPath(); x.moveTo(158, 40); x.lineTo(0, 0); x.lineTo(0, 40); x.fill(); x.beginPath(); x.moveTo(158, 40); x.lineTo(320, 0); x.lineTo(320, 40); x.fill();
  x.fillStyle = '#1a2a50'; x.fillRect(0, 150, 320, 30);
  for (let i = 0; i < 12; i++) { x.fillStyle = '#ffe88a'; x.fillRect(20 + i * 26, 20 + (i * 37) % 60, 2, 2); }
  return c;
}
function mapita() {
  const c = document.createElement('canvas'); c.width = 12; c.height = 10; const x = c.getContext('2d');
  x.fillStyle = '#2a1408'; x.fillRect(0, 0, 12, 10); x.fillStyle = '#f2e6c8'; x.fillRect(1, 1, 10, 8);
  x.fillStyle = '#c84a3a'; x.fillRect(3, 3, 2, 2); x.fillStyle = '#5a8a4a'; x.fillRect(7, 5, 2, 2); x.fillStyle = '#8a7a5a'; x.fillRect(5, 4, 2, 1);
  return c;
}
requestAnimationFrame(frame);
window.__juego = { go, goNow, get escena() { return sceneName; } };
