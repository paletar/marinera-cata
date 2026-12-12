'use strict';
// ================= CAPÍTULO 3: LA ISLA ARCOÍRIS =================
// Monocromo, el pintor, mezcló todos los colores y la isla quedó gris. La caracola pinta:
// cangrejo = rojo, gaviota = amarillo, ballena = azul y (acá) delfín = blanco. Se mezclan en cualquier orden.
Object.assign(NOMBRES, { vecina: 'Doña Rita', panadero: 'Don Bollo', monocromo: 'Monocromo', camaleon: 'Camaleón' });
Object.assign(VOZ, { vecina: 760, panadero: 420, monocromo: 190, camaleon: 1600 });
Object.assign(NOMBRE_ESC, { apueblo: 'Pueblo', ario: 'Río', atorre: 'Torre', ainterior: 'Torre', acamarote: 'Barco', acubierta: 'Barco' });
Object.assign(ITEMS, {
  brujula3: { n: 'Tres fragmentos de brújula', d: 'Ya tengo tres. Faltan siete.', icono: ['brujula'] },
  mapa3:    { n: 'Mapa de la Isla Arcoíris', d: 'Caro lo dibujó con lápices de colores.', icono: ['mapa'] },
  sabana:   { n: 'Sábana gris', d: 'Una sábana grande y gris. ¿Para qué la querría?' },
  canasta:  { n: 'Canasta de mimbre', d: 'Una canasta de pan, vacía. Entro yo adentro.' },
  soga:     { n: 'Soga', d: 'Una soga larga y fuerte, del pozo.' },
});
Object.assign(ACCS, { pintura: { n: 'Manchita de pintura' }, arcoiris: { n: 'Bufanda arcoíris' }, boina: { n: 'Boina de pintor' } });
SPR.monocromo = { img: 'c3_monocromo', fw: 44, fh: 46, q: [0], tira: [1], feliz: [2], izq: true };
SPR.camaleon = { img: 'c3_camaleon', fw: 14, fh: 14, q: [0], verde: [1], violeta: [2], naranja: [3], izq: true };
ICON_IDX.push('sabana', 'canasta', 'soga');
// el camaleón toma el color que le toquen: verde, violeta y naranja tienen dibujo; los demás se tiñen
const camTenidos = {};
function camaleonDe(color) {
  if (!color) return 'camaleon';
  if (['verde', 'violeta', 'naranja'].includes(color)) return 'camaleon';
  const k = 'cam_' + color;
  if (!SPR[k] && IMG.c3_camaleon) {
    const c = document.createElement('canvas'); c.width = 14; c.height = 14; const x = c.getContext('2d');
    x.drawImage(IMG.c3_camaleon, 0, 0, 14, 14, 0, 0, 14, 14);
    x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.65; x.fillStyle = COLORES[color]; x.fillRect(0, 0, 14, 14);
    IMG[k] = c; SPR[k] = { img: k, fw: 14, fh: 14, q: [0], izq: true };
  }
  return SPR[k] ? k : 'camaleon';
}

// ---------- lo que se puede pintar en el pueblo ----------
const PUEBLO = {
  cielo:        { n: 'Cielo', color: 'celeste', x: 40, y: 20, pista: 'Doña Rita dice que el cielo era celeste, como el agua de la pileta.' },
  sol:          { n: 'Sol', color: 'amarillo', x: 105, y: 31, pista: 'Un sol gris. ¡Los soles son amarillos!' },
  pasto:        { n: 'Pasto', color: 'verde', x: 150, y: 128, pista: 'El pasto gris parece de cemento. Era verde.' },
  panaderia:    { n: 'Panadería', color: 'rosa', x: 108, y: 112, pista: 'Don Bollo dice que su panadería era rosa, como un caramelo.' },
  casaAmarilla: { n: 'Casa de Doña Rita', color: 'amarillo', x: 26, y: 112, pista: 'Doña Rita dice que su casa era amarilla como un pollito.' },
  casaVerde:    { n: 'Casita del fondo', color: 'verdeclaro', x: 66, y: 86, pista: 'Era verde clarito, como la menta. ¿Verde... con blanco?' },
  casaCrema:    { n: 'Casa de la colina', color: 'crema', x: 190, y: 98, pista: 'Era amarillo clarito, como la vainilla.' },
  casaLila:     { n: 'Casa lila', color: 'lila', x: 250, y: 104, pista: 'Le dicen "la casa lila". ¡Adiviná de qué color era!' },
  casaDurazno:  { n: 'Casa de la esquina', color: 'durazno', x: 294, y: 108, pista: 'Era color durazno. Naranja clarito.' },
  gato:         { n: 'Gato de Doña Rita', color: 'negro', x: 280, y: 152, pista: 'El gato de Doña Rita era negro. ¿Negro sale mezclando todo?' },
};
const pintado = id => !!(E.f.pint && E.f.pint[id]) || F('fin3');
const cuantosPintados = () => Object.keys(PUEBLO).filter(pintado).length;
let manchas = [];   // salpicones de color que se ven un ratito
function salpicar(x, y, color) { manchas.push({ x, y, color, t: 0 }); }
function dibujarManchas(dt) {
  for (const m of manchas) {
    m.t += 1 / 60; const k = Math.min(1, m.t * 4);
    ctx.globalAlpha = Math.max(0, 1 - m.t / 1.4); ctx.fillStyle = COLORES[m.color];
    for (let i = 0; i < 9; i++) { const a = i * 0.7, r = 4 + k * (8 + (i % 3) * 5); ctx.beginPath(); ctx.arc(m.x + Math.cos(a) * r, m.y + Math.sin(a) * r * 0.7, 3 + (i % 2) * 2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  manchas = manchas.filter(m => m.t < 1.4);
}
function dibujarGato(x, y) {   // gatito sentado (gris o negro)
  const neg = pintado('gato'), c = neg ? '#26222e' : '#8a8a90', o = neg ? '#ffd23f' : '#d8d8d8';
  ctx.fillStyle = c; ctx.fillRect(x, y - 9, 8, 9); ctx.fillRect(x + 1, y - 13, 6, 5); ctx.fillRect(x + 1, y - 15, 2, 2); ctx.fillRect(x + 5, y - 15, 2, 2);
  ctx.fillRect(x + 8, y - 4 - Math.round(Math.sin(T * 3)), 3, 2); ctx.fillRect(x + 10, y - 7 - Math.round(Math.sin(T * 3)), 2, 4);
  ctx.fillStyle = o; ctx.fillRect(x + 2, y - 11, 1, 1); ctx.fillRect(x + 5, y - 11, 1, 1);
}
function* pintarPueblo(id, color) {
  const p = PUEBLO[id];
  salpicar(p.x, p.y, color); noise(now(), 0.25, 0.08, 2000);
  if (color !== p.color) {
    yield ESPERA(0.6);
    const chistes = [`¿Un ${p.n.toLowerCase()} ${nombreColor(color)}? ¡Ja! Mmm... no era así.`, `¡${nombreColor(color)[0].toUpperCase() + nombreColor(color).slice(1)}! Lindo, pero no era ese color.`, `Se despintó solo. No era ${nombreColor(color)}.`];
    yield D(id === 'gato' ? 'vecina' : 'cata', id === 'gato' ? '' : 'contento', id === 'gato' ? `¡Mi gato ${nombreColor(color)}! ¡Parece un disfraz! No, no... era negro.` : chistes[Math.floor(Math.random() * chistes.length)]);
    return;
  }
  if (!E.f.pint) E.f.pint = {};
  E.f.pint[id] = true; guardarAv();
  [0, 4, 7, 12].forEach((st, i) => tone(NOTE('E5') * Math.pow(2, st / 12), now() + i * 0.08, 0.2, 'triangle', 0.06));
  yield ESPERA(0.8);
  const frases = { cielo: '¡El cielo celeste! ¡Así sí!', sol: '¡El sol amarillo! Ya calienta un poquito.', pasto: '¡Pasto verde! Dan ganas de rodar.',
    panaderia: '¡La panadería rosa! Huele a pan dulce.', casaAmarilla: '¡La casa de Doña Rita, amarilla!', casaVerde: '¡Verde clarito! Con 3 notas: azul, amarillo y blanco.',
    casaCrema: '¡Amarillo clarito como la vainilla!', casaLila: '¡La casa lila! Rojo, azul y blanco.', casaDurazno: '¡Color durazno!', gato: '¡El gato negro! Con los 3: rojo, amarillo y azul.' };
  yield D('cata', 'riendo', frases[id]);
  if (id === 'gato') yield D('vecina', '', '¡Mi Carbón! ¡Volvió a ser negro! ¡Miau!');
  if (id === 'panaderia') {
    yield D('panadero', '', '¡Mi panadería! ¡Gracias, marinera!');
    yield D('panadero', '', 'Un consejo: el río de acá al lado es tan transparente que nadie ve las piedras para cruzar...');
    yield D('panadero', '', 'Si tuviera color, como el cielo, se verían. ¡Digo yo!');
  }
  const n = cuantosPintados();
  if (n >= 5 && !E.acc.includes('pintura')) {
    yield D('cata', 'sorprendido', '¡Uy! Me salpiqué el cachete de pintura.');
    yield D('caro', 'riendo', '¡Te queda hermoso! Como a una pintora de verdad.');
    ganarAcc('pintura'); yield PREMIO('pintura', true);
  }
  if (n >= Object.keys(PUEBLO).length && !E.acc.includes('arcoiris')) {
    yield D('vecina', '', '¡Todo el pueblo con sus colores! Tomá, querida: te tejí una bufanda con todos.');
    ganarAcc('arcoiris'); yield PREMIO('arcoiris', true);
  }
}
const objPueblo = (id, n, x, y, txt) => ({ id, n, x, y, si: () => !tiene(id) && !F('globoListo'), a: function* () {
  yield D('cata', 'contento', txt); dar(id); yield PREMIO(id);
} });

// ---------- PRÓLOGO EN EL BARCO ----------
ESC.acubierta = {
  fondo: 'cubierta', piso: 170, inicio: 60, musica: 'historieta',
  actores: () => [{ id: 'nico', x: 150, dir: -1 }, { id: 'caro', x: 180, dir: -1 }, { id: 'chip', x: 215, dir: -1 },
                  { id: 'mia', x: 248, dir: -1 }, { id: 'iony', x: 272, dir: -1 }, { id: 'coco', x: 87, y: 23, capa: 1 }],
  entrar: function* () {
    if (F('intro3')) { yield IR('apueblo', 30); return; }
    yield ESPERA(0.5);
    yield D('caro', 'contento', '¡Miren el mapa! Los fragmentos de la brújula apuntan a la Isla Arcoíris.');
    yield D('mia', 'contento', 'Dicen que es la isla más colorida del océano. ¡Con flores de todos los colores!');
    yield D('cata', 'sorprendido', 'Pero... desde acá se ve toda gris. ¿Qué le pasó?');
    yield D('coco', 'riendo', '¡Cra! ¡Gris, gris! ¡Qué aburrido!');
    dar('mapa3'); yield PREMIO('mapa3');
    yield D('caro', 'contento', 'Ya la dibujé en el mapa. Y la libreta la tenés vos, como siempre.');
    if (!tiene('libreta')) { dar('libreta'); yield PREMIO('libreta'); }
    setF('intro3');
    yield CARTEL('El Estrella del Mar llega a la Isla Arcoíris...', 2.8);
    yield IR('apueblo', 30);
  },
};

// ---------- EL PUEBLO SIN COLORES ----------
ESC.apueblo = {
  fondo: 'pueblo_gris', piso: 166, inicio: 30, musica: () => cuantosPintados() >= 5 ? 'arcoiris' : 'historieta',
  salidas: { izq: { a: 'acamarote', x: 92, dir: 1 }, der: { a: 'ario', x: 16 } },
  entrar: function* () {
    if (F('pueblo')) return;
    setF('pueblo');
    yield ESPERA(0.4);
    yield D('cata', 'triste', 'Todo gris... las casas, las flores, el cielo. Hasta el sol está gris.');
    yield D('vecina', '', '(desde una ventana) ¡Ay, marinera! Monocromo, el pintor de la torre, se llevó todos los colores.');
    yield D('vecina', '', 'Dicen que una caracola mágica podía pintar el pueblo... pero eso es un cuento de abuelas.');
    yield D('cata', 'sorprendido', '¿Una caracola mágica? ¡Yo tengo una!');
    yield D('narrador', '', 'Acercate a algo gris y tocá la caracola (Y). Probá notas: cada una es un color, y se pueden mezclar.');
  },
  dibujarFondo() {
    const fin = F('fin3');
    if (fin && IMG.c3_pueblo) ctx.drawImage(IMG.c3_pueblo, 0, 0);
    else for (const id in PUEBLO) if (pintado(id) && IMG['c3_p_' + id]) ctx.drawImage(IMG['c3_p_' + id], 0, 0);
    if (!fin && F('pint_todo') && IMG.c3_p_arcoiris) ctx.drawImage(IMG.c3_p_arcoiris, 0, 0);
    dibujarGato(PUEBLO.gato.x - 4, 156);
    dibujarManchas();
  },
  cosas: [
    ...Object.keys(PUEBLO).map(id => ({ id: 'pt_' + id, n: PUEBLO[id].n, x: PUEBLO[id].x, y: PUEBLO[id].y, pinta: id,
      a: function* () { if (pintado(id)) yield D('cata', 'riendo', '¡Ya tiene su color! Qué lindo.'); else yield D('cata', 'contento', PUEBLO[id].pista); } })),
    objPueblo('sabana', 'Sábana', 170, 128, 'Una sábana gris colgada en el tendedero. Doña Rita dice que me la puedo llevar.'),
    objPueblo('canasta', 'Canasta', 137, 142, 'Una canasta de pan vacía. Don Bollo dice que es para mí.'),
    objPueblo('soga', 'Soga del pozo', 218, 128, 'La soga del pozo. Está vieja, pero es fuerte. ¡Me la llevo!'),
    { id: 'ventana', n: 'Ventana de Doña Rita', x: 14, y: 96, a: function* () {
        const falta = Object.keys(PUEBLO).filter(id => !pintado(id));
        if (!falta.length) { yield D('vecina', '', '¡Mi pueblo hermoso! Gracias, gracias, gracias.'); return; }
        yield D('vecina', '', PUEBLO[falta[Math.floor(Math.random() * falta.length)]].pista.replace('Doña Rita dice que', 'Te cuento:'));
      } },
  ],
};

// ---------- EL RÍO TRANSPARENTE ----------
let rioT = 0;
ESC.ario = {
  fondo: 'rio_gris', piso: 168, inicio: 20, musica: 'arcoiris',
  salidas: { izq: { a: 'apueblo', x: 304, dir: -1 }, der: { a: 'atorre', x: 16, si: () => F('rio'), no: ['No veo dónde pisar... ¡el agua es transparente!', 'Si pongo el pie, ¡splash!'],
    guion: function* () { if (!F('laberinto')) { yield* entrarBosque(); } } } },
  get xmax() { return F('rio') ? 314 : 112; },
  entrar: function* () {
    if (F('rioVisto')) return;
    setF('rioVisto'); yield ESPERA(0.3);
    yield D('cata', 'sorprendido', '¡Un río! Pero el agua es tan transparente que casi no se ve.');
    yield D('chip', 'sorprendido', '¿Hay piedras para cruzar? ¡Yo no veo ninguna!');
  },
  update(dt) { if (F('rio')) rioT = Math.min(1, rioT + dt / 2); else rioT = 0; },
  dibujarFondo() {
    if (IMG.c3_rio && (F('rio') || rioT > 0)) { ctx.globalAlpha = F('rio') ? Math.max(rioT, 0.02) : 0; ctx.drawImage(IMG.c3_rio, 0, 0); ctx.globalAlpha = 1; }
    dibujarManchas();
  },
  cosas: [
    { id: 'agua', n: 'Agua transparente', x: 168, y: 140, pinta: 'rio', si: () => !F('rio'), a: '¿Y si el agua tuviera color? Así se verían las piedras.' },
    { id: 'piedras', n: 'Piedras', x: 168, y: 150, si: () => F('rio'), a: '¡Ahora se ven las piedras! Puedo cruzar saltando.' },
  ],
};
function* pintarRio(color) {
  salpicar(168, 140, color); noise(now(), 0.3, 0.08, 1200); yield ESPERA(0.5);
  if (color !== 'celeste') {
    if (color === 'azul') yield D('cata', 'contento', 'Azul oscuro... tapa todo. ¡Necesito algo más clarito!');
    else yield D('cata', 'contento', `¿Un río ${nombreColor(color)}? Mmm... los ríos no son de ese color.`);
    return;
  }
  setF('rio'); rioT = 0;
  [0, 4, 7, 12].forEach((st, i) => tone(NOTE('D5') * Math.pow(2, st / 12), now() + i * 0.09, 0.25, 'triangle', 0.07));
  yield ESPERA(2);
  yield D('cata', 'riendo', '¡El río celeste! ¡Y ahora se ven las piedras para cruzar!');
  yield D('chip', 'riendo', '¡Vamos! ¡Yo salto de a dos!');
}

// ---------- ENTRADA AL BOSQUE: la niebla gris los separa ----------
function* entrarBosque() {
  yield D('mia', 'contento', 'Del otro lado hay un bosque. Y atrás... ¡la torre de Monocromo!');
  yield D('cata', 'sorprendido', '¿Qué es esa nube gris que viene?');
  if (!F('niebla')) {
    for (let i = 0; i < 3; i++) { noise(now(), 0.5, 0.06, 300); yield ESPERA(0.4); }
    yield D('narrador', '', 'Monocromo sopló una niebla gris. Cuando se despejó, Cata estaba sola en el bosque... con Coco.');
    setF('niebla');
  }
  yield D('coco', 'riendo', '¡Cra! ¡Se perdieron todos! Tocá la caracola (Y) y escuchá: te van a contestar.');
  go('laberinto'); yield ESPERA(1);
}

// ---------- LA TORRE: el camaleón y el portón ----------
ESC.atorre = {
  fondo: 'torre', piso: 168, inicio: 30, musica: 'torre',
  salidas: { izq: { a: 'ario', x: 300, dir: -1 } },
  actores: () => F('camaleonVisto') && !F('cerrojo') ? [{ id: 'camaleon', spr: camaleonDe(E.f.camColor), anim: ['verde', 'violeta', 'naranja'].includes(E.f.camColor) ? E.f.camColor : 'q', x: 206, dir: -1, y: 0 }] : [],
  entrar: function* () {
    if (!F('laberintoRecien')) return;
    setF('laberintoRecien', false);
    yield ESPERA(0.3);
    yield D('cata', 'riendo', '¡Estamos todos juntos otra vez! Y el bosque tiene sus colores.');
    yield D('caro', 'contento', 'Esta es la torre de Monocromo. ¡Qué alta!');
    yield D('chip', 'sorprendido', 'Y el portón está cerradísimo.');
  },
  cosas: [
    { id: 'porton', n: 'Portón', x: 159, y: 118, si: () => !F('porton'), a: function* () {
        if (!F('cerrojo')) yield D('cata', 'contento', 'Un portón gigante, cerrado con un cerrojo por dentro. Al costado hay una rendijita finita.');
        else yield D('cata', 'contento', 'El cerrojo está abierto... pero el portón pesa muchísimo. ¿Quién es el más fuerte?');
      } },
    { id: 'rendija', n: 'Rendija', x: 186, y: 128, si: () => !F('cerrojo'), a: function* () {
        yield D('cata', 'contento', 'Por acá no paso ni un dedo. Solo entraría un animalito muy chiquito.');
      } },
    { id: 'camaleon', act: 'camaleon', n: 'Camaleón', y: 140, pinta: 'camaleon', si: () => F('camaleonVisto') && !F('cerrojo'), a: function* () {
        if (!E.f.camColor) yield D('camaleon', '', '(suspira) Todo gris... no tengo ganas de nada.');
        else yield D('camaleon', '', '¡Mirá mi color! ¿Qué querés que haga?');
      } },
    { id: 'entrar', n: 'Entrar a la torre', x: 159, y: 118, si: () => F('porton'), a: function* () { yield IR('ainterior', 40); } },
  ],
};
function* pintarCamaleon(color) {
  salpicar(ACT.camaleon ? ACT.camaleon.x : 206, 160, color); yield ESPERA(0.5);
  E.f.camColor = color; guardarAv();
  if (ACT.camaleon) { ACT.camaleon.spr = camaleonDe(color); ACT.camaleon.anim = ['verde', 'violeta', 'naranja'].includes(color) ? color : 'q'; }
  yield D('camaleon', '', `¡Uy! ¡Soy ${nombreColor(color)}! ¡Hacía tanto que no tenía color!`);
  yield D('mia', 'riendo', 'Está contentísimo. Dice que nos ayuda: se mete por la rendija y abre el cerrojo.');
  if (ACT.camaleon) yield CAMINA('camaleon', 186, 30);
  if (ACT.camaleon) ACT.camaleon.vis = false;
  yield ESPERA(0.8); SFX.bump(); yield ESPERA(0.3); SFX.ok();
  setF('cerrojo');
  yield D('cata', 'riendo', '¡Clic! ¡Abrió el cerrojo desde adentro!');
  yield D('cata', 'contento', 'Pero el portón es enorme... alguien muy fuerte tiene que levantarlo.');
}

// ---------- ADENTRO DE LA TORRE: el globo de Iony y Nico ----------
const PIEZAS = ['sabana', 'canasta', 'soga'];
ESC.ainterior = {
  fondo: 'torre_adentro', piso: 168, inicio: 40, adentro: true, musica: 'torre',
  salidas: { izq: { a: 'atorre', x: 168, dir: -1 } },
  entrar: function* () {
    if (F('adentro')) return;
    setF('adentro'); yield ESPERA(0.3);
    yield D('cata', 'sorprendido', '¡La escalera está rota! Le faltan un montón de escalones.');
    yield D('coco', 'riendo', '¡Cra! Monocromo está arriba de todo. ¡Hay que subir volando!');
  },
  dibujarFondo() {
    if (!F('globoArmado')) return;
    const im = IMG.c3_globo, x = 262, base = 168, sube = F('subiendo') ? Math.max(0, (T - (E.f.tSube || T)) * 40) : 0;
    const inf = F('globoListo') ? 1 : 0.45;
    if (im) { const h = im.height * inf; ctx.drawImage(im, x - im.width / 2, base - h - sube, im.width, h); }
    else { ctx.fillStyle = '#9a9aa0'; ctx.beginPath(); ctx.ellipse(x, base - 40 * inf - 20 - sube, 22, 30 * inf, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b5803a'; ctx.fillRect(x - 9, base - 14 - sube, 18, 12); }
  },
  cosas: [
    { id: 'escalera', n: 'Escalera rota', x: 150, y: 96, a: ['Le faltan escalones. Ni saltando llego.', 'Para subir tendría que volar como Coco.'] },
    { id: 'globo', n: 'Globo', x: 262, y: 120, si: () => F('globoArmado'), a: function* () {
        if (!F('globoListo')) { yield D('iony', 'contento', 'El globo está armado, pero desinflado. Necesita aire caliente... ¿quién tiene algo que dé calor?'); return; }
        yield* subirGlobo();
      } },
  ],
};
function* armarGlobo() {
  yield LLAMA('iony');
  const falta = PIEZAS.filter(p => !tiene(p));
  if (falta.length) {
    const nom = { sabana: 'una tela grande', canasta: 'algo para ir adentro, como una canasta', soga: 'algo para atarla, como una soga' };
    yield D('iony', 'contento', '¡Ya sé! Puedo armar un globo para subir volando.');
    yield D('iony', 'contento', 'Pero me falta ' + falta.map(f => nom[f]).join(', y ') + '.');
    yield D('iony', 'contento', '¿No viste cosas así en el pueblo?');
    return;
  }
  yield D('iony', 'riendo', '¿Una sábana, una canasta y una soga? ¡Es todo lo que necesito para un globo!');
  for (let i = 0; i < 4; i++) { SFX.pisar(); yield ESPERA(0.3); }
  PIEZAS.forEach(sacar); setF('globoArmado');
  yield D('iony', 'riendo', '¡Listo! Ahora necesita aire caliente para inflarse.');
}
function* inflarGlobo() {
  yield LLAMA('nico');
  yield D('nico', 'riendo', '¿Aire caliente? ¡Para eso está mi hornito portátil de cocinero!');
  for (let i = 0; i < 3; i++) { noise(now(), 0.5, 0.05, 500); yield ESPERA(0.5); }
  setF('globoListo');
  yield D('cata', 'riendo', '¡Se infló! ¡Todos arriba del globo!');
  yield* subirGlobo();
}
function* subirGlobo() {
  E.f.tSube = T; setF('subiendo');
  yield D('chip', 'sorprendido', '¡Estoy volando! ¡No miren para abajo!');
  yield ESPERA(1.6);
  setF('subiendo', false);
  yield IR('aterraza', 60);
}

// ---------- LA TERRAZA: Monocromo y el arcoíris (desmezclar) ----------
const RONDAS = [
  { color: 'naranja', bandas: ['naranja'] }, { color: 'verde', bandas: ['verde'] }, { color: 'violeta', bandas: ['violeta'] },
  { color: 'celeste', bandas: ['celeste'] }, { color: 'verdeclaro', bandas: ['amarillo'] }, { color: 'lila', bandas: ['rojo', 'azul'] },
];
const BANDAS = ['rojo', 'naranja', 'amarillo', 'verde', 'celeste', 'azul', 'violeta'];
const rondaAct = () => E.f.ronda || 0;
ESC.aterraza = {
  fondo: 'terraza', piso: 170, inicio: 60, musica: () => F('fin3') ? 'fiesta' : 'jefe', sinSalida: true,
  actores: () => [{ id: 'monocromo', x: 250, dir: -1 }],
  entrar: function* () {
    if (F('fin3')) return;
    if (F('duelo3')) { yield* proximaRonda(); return; }
    yield ESPERA(0.4);
    yield D('monocromo', 'enojado', '¿Quién anda ahí? ¡Esta es mi torre y estos son MIS colores!');
    yield D('cata', 'enojado', '¡Los colores son de toda la isla! ¡El pueblo está triste!');
    yield D('monocromo', 'enojado', 'Yo los quería todos para mí. Los mezclé todos juntos... ¡y mirá cómo quedé! Gris oscuro.');
    yield D('coco', 'riendo', '¡Cra! ¡Hay que desmezclarlo! Él te tira un color, y vos tocás de qué colores está hecho.');
    setF('duelo3');
    yield* proximaRonda();
  },
  dibujarFondo() {
    const cx = 160, cy = 117, b = E.f.bandas || [];
    BANDAS.forEach((c, i) => {
      if (!b.includes(c) && !F('fin3')) return;
      ctx.strokeStyle = COLORES[c]; ctx.lineWidth = 5; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(cx, cy, 100 - i * 5, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
    });
    const m = ACT.monocromo, im = IMG.c3_monocromo;
    if (m && im) {
      m.vis = false;
      const x = Math.round(m.x - 22), y = 170 - 46, cl = F('fin3') ? 1 : 0.6 * rondaAct() / RONDAS.length;
      const fr = E.f.manchaAct && Math.floor(T * 1.5) % 3 === 0 ? 1 : 0;
      ctx.globalAlpha = 1 - cl; ctx.drawImage(im, fr * 44, 0, 44, 46, x, y, 44, 46);
      ctx.globalAlpha = cl; ctx.drawImage(im, 2 * 44, 0, 44, 46, x, y, 44, 46); ctx.globalAlpha = 1;
    }
    const r = E.f.manchaAct;
    if (r && !F('fin3')) { ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(200, 112, 13, 0, 7); ctx.fill(); ctx.fillStyle = COLORES[r]; ctx.beginPath(); ctx.arc(200, 112, 11 + Math.sin(T * 4), 0, 7); ctx.fill(); }
    dibujarManchas();
  },
  cosas: [
    { id: 'mono', act: 'monocromo', n: 'Monocromo', y: 120, a: function* () {
        if (F('fin3')) { yield D('monocromo', 'contento', '¡Los colores quedan más lindos uno al lado del otro!'); return; }
        const r = RONDAS[rondaAct()];
        if (r) yield D('coco', 'riendo', `¡Cra! Te tiró ${nombreColor(r.color)}. ¿De qué colores está hecho? Tocalos con la caracola (Y).`);
      } },
  ],
};
function* proximaRonda() {
  const r = RONDAS[rondaAct()];
  if (!r) return;
  E.f.manchaAct = r.color; E.f.fallos = 0; guardarAv();
  noise(now(), 0.3, 0.07, 800);
  const fr = ['¡A ver si sabés de qué está hecho este!', '¡Ja! ¡Este es más difícil!', '¡Tomá este!', '¡Uno más!', '¡Ahora uno de TRES colores!', '¡El último! ¡No vas a poder!'];
  yield D('monocromo', 'enojado', fr[rondaAct()] + ` (te tira una mancha ${nombreColor(r.color)})`);
}
function* desmezclar(color) {
  const r = RONDAS[rondaAct()];
  if (!r) return;
  if (color !== r.color) {
    E.f.fallos = (E.f.fallos || 0) + 1; guardarAv();
    salpicar(200, 112, color);
    yield D('monocromo', 'riendo', `¡Ja! Eso da ${nombreColor(color)}. ¡No es lo que te tiré!`);
    if (E.f.fallos >= 2) yield D('coco', 'riendo', `¡Cra! ${nombreColor(r.color)} se hace con: ${partesDe(r.color).join(', ')}.`);
    return;
  }
  E.f.bandas = (E.f.bandas || []).concat(r.bandas); E.f.ronda = rondaAct() + 1; E.f.manchaAct = null; guardarAv();
  [0, 4, 7, 12, 16].forEach((st, i) => tone(NOTE('C5') * Math.pow(2, st / 12), now() + i * 0.08, 0.25, 'triangle', 0.07));
  yield ESPERA(0.9);
  if (ACT.monocromo) ACT.monocromo.claro = rondaAct() / RONDAS.length;
  const bien = ['¡Lo desmezclé! ¡El naranja volvió al arcoíris!', '¡El verde volvió a su lugar!', '¡Violeta, a su franja!', '¡El celeste!', '¡Y salió el amarillo puro!', '¡El rojo y el azul! ¡Ya no le queda nada gris!'];
  yield D('cata', 'riendo', bien[rondaAct() - 1]);
  if (rondaAct() < RONDAS.length) { yield* proximaRonda(); return; }
  yield* finalCap3();
}
function* finalCap3() {
  setF('fin3'); fxLuz();
  if (ACT.monocromo) ACT.monocromo.claro = 1;
  yield ESPERA(1);
  yield D('monocromo', 'contento', '¡Mirá! ¡Estoy limpito! ¡Y el arcoíris tiene todos sus colores!');
  yield D('monocromo', 'contento', 'Ahora entiendo: los colores quedan más lindos uno al lado del otro, como en el arcoíris, que todos mezclados.');
  yield D('cata', 'riendo', '¡Y el pueblo también recuperó sus colores!');
  yield D('monocromo', 'contento', 'Desde hoy voy a ser el pintor del pueblo. Y lo voy a pintar con todos los colores.');
  yield D('monocromo', 'contento', 'Tomá, marinera: una boina de pintor. Y esto que encontré en mi atril...');
  ganarAcc('boina'); yield PREMIO('boina', true);
  sacar('brujula2'); dar('brujula3'); yield PREMIO('brujula3');
  yield D('nico', 'riendo', '¡Esto hay que festejarlo! Hice una torta arcoíris, con una capa de cada color.');
  yield D('chip', 'riendo', '¡Yo me como la capa violeta! ¡Y la verde! ¡Y...!');
  yield VIDEO('festejo');
  yield CARTEL('Fin del Capítulo 3', 3);
  yield CARTEL(`Ropa encontrada: ${E.acc.length} de ${TOTAL_ROPA}. ¡Probátela en el espejo del barco!`, 4);
  E.esc = 'acamarote'; E.x = 150; guardarAv();
  go('avMapa');
}

// ---------- CAMAROTE (vestidor) ----------
ESC.acamarote = {
  fondo: 'camarote', piso: 168, inicio: 92, xmin: 8, xmax: 312, adentro: true, musica: 'historieta',
  cosas: [
    { id: 'escalera', n: 'Escalera', x: 86, y: 108, a: function* () { yield IR('apueblo', 26); } },
    { id: 'baul', n: 'Baúl', x: 158, y: 134, a: ['Ropa, ropa y más ropa. Y una media sin par.'] },
    { id: 'espejo', n: 'Espejo', x: 302, y: 110, a: function* () { yield D('cata', 'riendo', '¡A ver qué me pongo hoy!'); go('vestidor'); yield ESPERA(1); } },
  ],
};

// ---------- Qué pasa cuando Cata pinta ----------
function blancoCercano() {   // ¿hay algo gris cerca para pintar?
  if (E.cap !== 3 || !esc) return null;
  if (E.esc === 'aterraza') return F('duelo3') && !F('fin3') ? { id: 'mono' } : null;
  let mejor = null, d = 60;
  for (const c of cosasVisibles()) {
    if (!c.pinta) continue;
    if (c.pinta !== 'rio' && c.pinta !== 'camaleon' && pintado(c.pinta)) continue;
    if (c.pinta === 'camaleon' && E.f.camColor) continue;
    const dd = Math.abs(xDe(c) - cata.x); if (dd < d) { d = dd; mejor = c; }
  }
  return mejor ? { id: mejor.pinta } : null;
}
const CAP3_PINTAR = (color, blanco) => {
  if (!blanco) return null;
  if (blanco.id === 'rio') return pintarRio(color);
  if (blanco.id === 'camaleon') return pintarCamaleon(color);
  if (blanco.id === 'mono') return desmezclar(color);
  if (PUEBLO[blanco.id]) return pintarPueblo(blanco.id, color);
  return null;
};
const CAP3_TOCAR = (m, real) => {
  if (E.esc === 'aterraza' && !F('fin3')) return dice('coco', 'riendo', '¡Cra! Acá no van melodías: ¡tocá los colores! Acercate a Monocromo.');
  return null;
};


// ---------- Pistas de Coco ----------
const CAP3_PISTA = () => {
  const P = [];
  if (!F('rio')) {
    if (!pintado('cielo')) P.push({ k: 'cielo', esc: 'apueblo', p: ['¡Cra! Acercate a algo gris y tocá la caracola (Y). Cada nota es un color.', 'El cielo era celeste. Celeste es azul... pero más clarito. ¿Con qué se aclara?', 'Celeste: ballena (azul) y delfín (blanco). Abajo e izquierda.'] });
    P.push({ k: 'rio', esc: 'ario', p: ['¡Cra! Si el agua tuviera color, se verían las piedras.', 'Pintá el río del color del cielo.', 'Celeste: ballena (abajo) y delfín (izquierda).'] });
  } else if (!F('laberinto')) P.push({ k: 'bosque', esc: 'ario', p: ['¡Cra! Crucemos el río por las piedras. ¡A la derecha!'] });
  else if (!F('cerrojo')) {
    if (!F('camaleonVisto')) P.push({ k: 'cam', esc: 'atorre', p: ['¡Cra! Por esa rendija solo entra un animalito. ¿Quién de la tripulación habla con animales?', 'Llamá a Mia desde la mochila (B).'] });
    else P.push({ k: 'cam2', esc: 'atorre', p: ['¡Cra! El camaleón está triste porque está gris. ¿Y si le das un color con la caracola?', 'Cualquier color le viene bien. ¡Elegí tu favorito!'] });
  } else if (!F('porton')) P.push({ k: 'porton', esc: 'atorre', p: ['¡Cra! El portón pesa mucho. ¿Quién es el más fuerte?', 'Llamá a Mr. Chip al lado del portón.'] });
  else if (!F('globoArmado')) {
    const falta = PIEZAS.filter(p => !tiene(p));
    if (falta.length) P.push({ k: 'piezas', esc: 'ainterior', p: ['¡Cra! Iony inventa cosas. Llamala adentro de la torre.', 'Para un globo hace falta una tela, una canasta y una soga.', 'En el pueblo: la sábana del tendedero, la canasta de la panadería y la soga del pozo.'] });
    else P.push({ k: 'iony', esc: 'ainterior', p: ['¡Cra! Ya tenés todo para el globo. Llamá a Iony adentro de la torre.'] });
  } else if (!F('globoListo')) P.push({ k: 'nico', esc: 'ainterior', p: ['¡Cra! El globo necesita aire caliente. ¿Quién cocina?', 'Llamá a Nico: tiene un hornito.'] });
  else if (!F('fin3')) P.push({ k: 'mono', esc: 'aterraza', p: ['¡Cra! Monocromo te tira un color. Tocá con la caracola (Y) los colores que lo forman.'] });
  return P.find(p => p.esc === E.esc) || P[0] || null;
};
const CAP3_LIBRETA = () => [
  [cuantosPintados() >= Object.keys(PUEBLO).length, `Pintar el pueblo (${cuantosPintados()}/${Object.keys(PUEBLO).length})`],
  [F('rio'), 'Cruzar el río transparente'],
  F('niebla') ? [F('laberinto'), 'Encontrar a la tripulación en el bosque'] : null,
  F('laberinto') ? [F('porton'), 'Abrir el portón de la torre'] : null,
  F('adentro') ? [F('globoListo'), 'Subir a lo alto de la torre'] : null,
  F('duelo3') ? [F('fin3'), `Desmezclar a Monocromo (${rondaAct()}/${RONDAS.length})`] : null,
];
const CAP3_LUGARES = [
  { esc: 'acamarote', n: 'Barco', x: 36, y: 128, xe: 92 }, { esc: 'apueblo', n: 'Pueblo', x: 88, y: 50, xe: 30 },
  { esc: 'ario', n: 'Río', x: 92, y: 112, xe: 30 }, { esc: 'atorre', n: 'Torre', x: 232, y: 62, xe: 40 },
  { esc: 'ainterior', n: 'Adentro', x: 262, y: 30, xe: 40 },
];

CAPS[3] = {
  PISTA: CAP3_PISTA, TOCAR: CAP3_TOCAR, TRIPU_NO: null, LIBRETA: CAP3_LIBRETA, LUGARES: CAP3_LUGARES,
  COLOR_MODO: blancoCercano, PINTAR: CAP3_PINTAR, MAPA: 'c3_mapa', TOTAL: 14,
  LLAMAR: {
    mia: () => {
      if (E.esc !== 'atorre' || F('camaleonVisto') || !F('laberinto')) return null;
      return (function* () {
        yield LLAMA('mia');
        yield D('mia', 'contento', 'Shh... ¿escuchan? Hay alguien escondido contra la pared.');
        setF('camaleonVisto'); ACT.camaleon = mkAct({ id: 'camaleon', x: 206, dir: -1 });
        yield D('mia', 'riendo', '¡Un camaleón! Está todo gris, camuflado con la piedra.');
        yield D('camaleon', '', '(suspira) Todo gris... no tengo ganas de nada.');
        yield D('mia', 'contento', 'Dice que desde que no hay colores está triste. Cuando un camaleón está triste, no ayuda a nadie.');
      })();
    },
    chip: () => {
      if (E.esc !== 'atorre' || F('porton')) return null;
      if (!F('cerrojo')) return (function* () { yield LLAMA('chip'); yield D('chip', 'enojado', '¡Está trabado de adentro! Ni yo puedo con un cerrojo.'); })();
      return (function* () {
        yield LLAMA('chip'); ACT.chip.anim = 'levanta';
        yield D('chip', 'riendo', '¡Uno... dos... y TRES!');
        for (let i = 0; i < 3; i++) { SFX.bump(); yield ESPERA(0.3); }
        setF('porton'); ACT.chip.anim = 'q';
        yield D('cata', 'riendo', '¡Abrió el portón! ¡Adentro!');
      })();
    },
    iony: () => E.esc === 'ainterior' && !F('globoArmado') ? armarGlobo() : null,
    nico: () => E.esc === 'ainterior' && F('globoArmado') && !F('globoListo') ? inflarGlobo() : null,
  },
};
