'use strict';
/* =====================================================================
   CAPÍTULO 1: LA ISLA DE CHOCOLATE (prólogo en Piport + la isla)
   ===================================================================== */

// ---------- Dibujitos de la escena ----------
function hierba(i, x, y, brilla) {
  if (brilla) { ctx.fillStyle = `rgba(255,255,200,${0.25 + Math.sin(T * 4) * 0.12})`; ctx.beginPath(); ctx.arc(x, y + 8, 10, 0, 7); ctx.fill(); }
  ctx.drawImage(IMG.hierbas, i * 14, 0, 14, 16, Math.round(x - 7), Math.round(y), 14, 16);
}
function montoncito(x, p) { ctx.drawImage(IMG.bombon, x - 11, p - 12); ctx.drawImage(IMG.bombon, x - 3, p - 12); ctx.drawImage(IMG.bombon, x - 7, p - 20); }
function galletaGigante(x, p) {
  ctx.fillStyle = '#5a3418'; ctx.beginPath(); ctx.ellipse(x, p - 7, 15, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c98a4a'; ctx.beginPath(); ctx.ellipse(x, p - 8, 14, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a3418'; [[-7, -9], [3, -11], [8, -7], [-2, -6], [-9, -6]].forEach(([a, b]) => ctx.fillRect(x + a, p + b, 2, 2));
}
function chupetin(x, p) {
  ctx.fillStyle = '#f4eee0'; ctx.fillRect(x - 1, p - 34, 3, 34);
  ctx.fillStyle = '#2a1610'; ctx.beginPath(); ctx.arc(x, p - 42, 11, 0, 7); ctx.fill();
  ['#e8463a', '#fff', '#ffd23f', '#fff'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, p - 42, 10 - i * 2.5, 0, 7); ctx.fill(); });
}
function bocaCueva(x, p) {
  ctx.fillStyle = '#4a2e1c'; ctx.beginPath(); ctx.ellipse(x, p - 2, 20, 26, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#120804'; ctx.beginPath(); ctx.ellipse(x, p - 2, 15, 21, 0, Math.PI, 0); ctx.fill();
}
function luciernagas(x, y, colores) {
  for (let i = 0; i < 7; i++) {
    const a = T * 1.3 + i * 0.9, px = x + Math.cos(a) * (14 + i * 2), py = y + Math.sin(a * 1.7) * 9;
    const on = Math.sin(T * 5 + i * 2) > 0;
    ctx.fillStyle = colores ? colores[i % colores.length] : (on ? '#fff59a' : '#a0a050');
    ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
    if (on) { ctx.fillStyle = 'rgba(255,250,150,0.3)'; ctx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 4, 4); }
  }
}
function bloqueGrande(x, p) { ctx.drawImage(IMG.bloque, x - 14, p - 20, 28, 20); }

// ---------- Bloques de chocolate duro (para el dique) ----------
function nBloques() { return E.f.bloques || 0; }
function bloque(i, x) {
  return { id: 'b' + i, n: 'Bloque de chocolate', x, w: 22, si: () => F('te') && !F('b' + i), dibujar: () => bloqueGrande(x, piso()),
    a: ['¡Pesa una tonelada! No lo puedo mover.', 'Es chocolate duro como una piedra. Necesito a alguien muy fuerte.'],
    llamar: { chip: function* () {
      yield LLAMA('chip');
      yield D('chip', 'riendo', '¡Una pesita! Lo llevo al río.');
      setF('b' + i); E.f.bloques = nBloques() + 1; guardarAv();
      ACT.chip.anim = 'levanta'; yield ESPERA(0.5); yield SEVA('chip');
      yield D('cata', 'riendo', nBloques() < 3 ? `¡Ya van ${nBloques()} de 3 bloques!` : '¡Ya están los 3 bloques en el río!');
    } } };
}

// ---------- Quién puede venir ----------
TRIPU_NO = id => {
  if (F('empacho') && !F('te') && (id === 'nico' || id === 'iony'))
    return id === 'nico' ? 'Nico está en la cama con dolor de panza. Lo visito en el camarote.' : 'Iony está en la cama con dolor de panza. Si le llevo piezas, inventa desde ahí.';
  return null;
};

// ---------- PRÓLOGO: cubierta del barco en Piport ----------
function* zarpar() {
  fxGaviotas();
  yield ESPERA(1.2);
  yield D('coco', 'riendo', '¡Las gaviotas bailan! ¡Sos una música, Cata!');
  yield D('papa', 'riendo', '¡Buen viaje, marinera! ¡Traigan chocolate para la torta!');
  yield D('caro', 'riendo', '¡Todos a bordo! ¡Rumbo a la Isla de Chocolate!');
  setF('zarpo');
  yield CARTEL('El Estrella del Mar zarpa rumbo a la Isla de Chocolate...', 3);
  yield IR('playa', 40);
}
function* darMapa() {
  sacar('mapa'); setF('mapa');
  yield D('caro', 'riendo', '¡Mi mapa! ¡Gracias, Cata!');
  yield D('caro', 'contento', 'Mirá: la Isla de Chocolate está acá nomás. ¡Podemos zarpar hoy!');
  yield CAMINA('papa', cata.x + (cata.x < 150 ? 26 : -26), 50);
  ACT.papa.dir = cata.x < ACT.papa.x ? -1 : 1; cata.dir = -ACT.papa.dir;
  yield D('papa', 'contento', '¡Esperá, Cata! Antes de zarpar, tengo algo para vos.');
  ACT.papa.anim = 'da';
  yield D('papa', 'contento', 'Tomá, Cata. Esta caracola es mágica y te va a ayudar de muchas maneras. Cuando la toques, el mar te va a escuchar.');
  dar('caracola'); setF('caracola');
  yield PREMIO('caracola');
  ACT.papa.anim = 'q';
  yield D('cata', 'riendo', '¡Gracias, papá! ¿Y cómo se toca?');
  ACT.coco.y = 30; yield CAMINA('coco', cata.x + 14, 90);
  yield D('coco', 'riendo', '¡Cra! ¡Una caracola musical! ¡Yo sé tocarla! Mirá: gaviota, ballena, delfín, cangrejo.');
  yield MUESTRA(['g', 'b', 'd', 'c'], 160, 34, 0.6);
  yield D('coco', 'riendo', 'Cada dirección de la palanca es un animal del mar.');
  yield D('coco', 'riendo', 'Apretá Y y tocá: arriba, arriba, derecha. ¡Gaviota, gaviota, cangrejo!');
  setF('practica');
}
ESC.cubierta = {
  fondo: 'cubierta', piso: 170, inicio: 60, xmin: 8, xmax: 312,
  musica: () => F('fin') ? 'fiesta' : 'historieta',
  actores() {
    const L = [{ id: 'papa', x: 140, dir: -1 }, { id: 'mia', x: 168, dir: -1 }, { id: 'iony', x: 188, dir: -1 },
               { id: 'nico', x: 210, dir: -1 }, { id: 'caro', x: 232, dir: -1 }, { id: 'chip', x: 258, dir: -1 },
               { id: 'coco', x: 87, y: 23, dir: 1, capa: 1 }];
    if (F('fin')) { L[0].anim = 'fiesta'; L.push({ id: 'doncacao', x: 290, dir: -1, anim: 'feliz' }); }
    return L;
  },
  entrar: function* () {
    if (F('fin') && !F('fiesta')) {
      yield ESPERA(0.4);
      yield D('papa', 'riendo', '¡Volvieron! ¡Y con chocolate!');
      yield D('nico', 'riendo', '¡Ahora sí: torta de chocolate para los 100 años de Piport!');
      yield D('doncacao', 'contento', '¡Feliz cumpleaños, Piport! Yo traje más chocolate.');
      fxGaviotas();
      yield D('cata', 'riendo', '¡La mejor aventura de todas!');
      setF('fiesta');
      yield CARTEL('Fin del Capítulo 1', 3);
      yield CARTEL(`Ropa encontrada: ${E.acc.length} de 6. ¡Probátela en el espejo del camarote!`, 4);
      E.esc = 'camarote'; E.x = 150; guardarAv();
      go('avTitulo');
      return;
    }
    if (F('intro')) return;
    yield ESPERA(0.6);
    yield D('nico', 'triste', '¡Cata! ¡Nos quedamos sin chocolate para la torta!');
    yield D('nico', 'contento', 'Piport cumple 100 años y la torta tiene que ser de chocolate.');
    yield D('cata', 'sorprendido', '¡Yo conozco una isla con muchísimo chocolate!');
    yield D('caro', 'triste', 'Ay, ¿dónde dejé el mapa? Lo tenía en el puerto...');
    yield D('coco', 'riendo', '¡Mapa! ¡Mapa! ¡Cra! ¿Miraste en los barriles?');
    yield D('narrador', '', 'Caminá con la palanca. Cuando algo brilla, apretá A.');
    setF('intro');
  },
  cosas: [
    { id: 'barrilI', n: 'Barril', x: 16, y: 118, a: () => tiene('mapa') || F('mapa') ? 'Pescado salado. Ni loca lo abro otra vez.' : 'Solo hay pescado salado. ¡Puaj!' },
    { id: 'catalejo', n: 'Catalejo', x: 38, y: 116, a: function* () {
        if (!E.acc.includes('anteojos')) {
          yield D('cata', 'sorprendido', 'Miro por el catalejo... ¡No se ve nada!');
          yield D('cata', 'riendo', '¡Ah! Unos anteojos tapaban el vidrio.');
          ganarAcc('anteojos'); yield PREMIO('anteojos', true);
        } else yield D('cata', 'contento', F('mapa') ? 'A lo lejos se ve una isla marrón. ¡Mmm!' : 'Se ven gaviotas y mucho, mucho mar.');
      } },
    { id: 'coco', act: 'coco', n: 'Coco', y: 128, si: () => !F('caracola'), a: function* () { yield D('coco', 'riendo', '¡Cra! ¡Barriles! ¡Barriles! ¿Ya miraste todos?'); } },
    { id: 'mastil', n: 'Mástil', x: 118, y: 100, a: 'Mr. Chip sube hasta arriba en dos segundos. Yo tardo dos años.' },
    { id: 'papa', act: 'papa', n: 'Papá', y: 124, a: function* () {
        if (F('fin')) yield D('papa', 'riendo', '¡Estoy orgulloso de vos, marinera!');
        else if (F('caracola')) yield D('papa', 'contento', 'Probá la caracola, Cata. Apretá Y.');
        else yield D('papa', 'contento', 'Andá, marinera. Ayudá a Caro con el mapa.');
      } },
    { id: 'mia', act: 'mia', n: 'Mia', y: 134, a: function* () { yield D('mia', 'contento', '¡Hola, Cata! Los gatos del puerto dicen que hoy va a ser un gran día.'); } },
    { id: 'iony', act: 'iony', n: 'Iony', y: 134, a: function* () { yield D('iony', 'contento', 'Estoy inventando un sacacorchos para cocos. Va lento.'); } },
    { id: 'nico', act: 'nico', n: 'Nico', y: 134, a: function* () { yield D('nico', F('fin') ? 'riendo' : 'triste', F('fin') ? '¡Voy a hacer la torta más grande del mundo!' : '¡Sin chocolate no hay torta! ¡Es una emergencia!'); } },
    { id: 'caro', act: 'caro', n: 'Caro', y: 134, a: function* () {
        if (tiene('mapa')) yield* darMapa();
        else if (F('mapa')) yield D('caro', 'contento', 'Con el mapa no nos perdemos. ¡Casi nunca!');
        else yield D('caro', 'triste', 'Ay, ¿dónde dejé el mapa? Lo tenía en el puerto...');
      }, usar: { mapa: darMapa } },
    { id: 'chip', act: 'chip', n: 'Mr. Chip', y: 112, a: function* () {
        ACT.chip.anim = 'levanta'; yield D('chip', 'riendo', '¡Hola, Cata! ¿Querés que levante el barco?'); ACT.chip.anim = 'q';
        yield D('chip', 'riendo', '¡Era un chiste! ¡Ja!');
      } },
    { id: 'barrilD', n: 'Barril', x: 290, y: 116, a: function* () {
        if (!tiene('mapa') && !F('mapa')) {
          yield D('cata', 'riendo', '¡Acá está el mapa de Caro! Tiene olor a pescado.');
          dar('mapa'); yield PREMIO('mapa');
          yield D('cata', 'contento', 'Se lo llevo a Caro.');
        } else yield D('cata', 'contento', 'Más pescado salado. Mejor no.');
      } },
  ],
};

// ---------- PLAYA ----------
const CHOCOS = [64, 122, 168, 212, 276];
function nChocos() { return CHOCOS.filter((x, i) => F('ch' + i)).length; }
function* nocheDelChocolate() {
  yield D('cata', 'riendo', '¡Listo! ¡Chocolate para una torta gigante!');
  yield LLAMA('chip');
  yield D('chip', 'riendo', '¡Yo llevo las pesadas!');
  ACT.chip.anim = 'levanta'; yield ESPERA(0.4); yield SEVA('chip');
  yield D('cata', 'contento', 'Mañana a la mañana volvemos a Piport.');
  setF('noche'); setF('noche1');
  yield CARTEL('Esa noche, en el barco...', 2.6);
  yield IR('camarote', 140);
}
ESC.playa = {
  fondo: 'isla', piso: 150, inicio: 40, musica: 'nivel',
  salidas: { izq: { a: 'camarote', x: 92, dir: 1 }, der: { a: 'selva', x: 14, si: () => F('noche1'), no: 'Primero junto el chocolate para la torta.' } },
  entrar: function* () {
    if (F('llego')) return;
    yield ESPERA(0.4);
    yield D('cata', 'riendo', '¡Tierra a la vista! ¡A juntar chocolate para la torta!');
    yield D('narrador', '', 'Con B abrís la mochila: ahí están tus cosas y tu tripulación.');
    setF('llego');
  },
  cosas: [
    { id: 'barco', n: 'Barco', x: 12, y: 112, a: function* () { yield IR('camarote', 92); } },
    ...CHOCOS.map((x, i) => ({ id: 'ch' + i, n: 'Chocolate', x, y: 124, si: () => !F('ch' + i), dibujar: () => montoncito(x, 150),
      a: function* () {
        SFX.bombon(); setF('ch' + i);
        const n = nChocos();
        if (n < 5) yield D('cata', 'riendo', [`¡Chocolate! Van ${n} de 5.`, `¡Mmm! Ya tengo ${n} de 5.`, `¡${n} de 5! No me lo como... bueno, uno solo.`][n % 3]);
        else yield* nocheDelChocolate();
      } })),
    { id: 'galleta', n: 'Galleta gigante', x: 244, y: 130, si: () => !tiene('galleta') && !F('balsa'), dibujar: () => galletaGigante(244, 150),
      a: function* () { yield D('cata', 'sorprendido', '¡Una galleta gigante! Me la llevo, por las dudas.'); dar('galleta'); yield PREMIO('galleta'); } },
    { id: 'palmera1', n: 'Palmera', x: 98, y: 96, a: 'Los cocos son bombones. Esta isla me encanta.' },
    { id: 'palmera2', n: 'Palmera', x: 188, y: 96, a: function* () {
        if (!E.acc.includes('collar')) {
          yield D('cata', 'sorprendido', '¡Algo brilla entre las hojas!');
          ganarAcc('collar'); yield PREMIO('collar', true);
        } else yield D('cata', 'contento', 'Ya no hay más collares. Solo cocos-bombón.');
      } },
    bloque(1, 140),
  ],
};

// ---------- CAMAROTE ----------
const TE = ['manzanilla', 'menta', 'peperina', 'cedron', 'agua', 'olla'];
const NOM_TE = { manzanilla: 'manzanilla', menta: 'menta', peperina: 'peperina', cedron: 'cedrón', agua: 'agua dulce', olla: 'la olla' };
const enfermos = () => F('empacho') && !F('te');
function* hablarNico() {
  const falta = TE.filter(k => !tiene(k));
  if (falta.length) {
    yield D('nico', 'triste', 'Ay, mi panza... Todavía falta: ' + falta.map(k => NOM_TE[k]).join(', ') + '.');
    if (falta.includes('cedron')) yield D('nico', 'triste', 'Acordate: el cedrón huele a limón.');
    return;
  }
  yield D('cata', 'riendo', '¡Traje todo, Nico!');
  yield D('nico', 'contento', 'Manzanilla, menta, peperina, cedrón, agua y mi olla. ¡Perfecto!');
  TE.forEach(sacar);
  yield CARTEL('Nico prepara el té... ¡Glu, glu, glu!', 2.2);
  setF('te');
  yield D('nico', 'riendo', '¡Ahhh! Se me pasó todo.');
  yield D('iony', 'riendo', '¡A mí también! Gracias, Cata.');
  yield D('caro', 'triste', 'Pero... con el chocolate que quedó no alcanza para la torta.');
  yield D('mia', 'contento', 'Y escuchen: ¡Bum! ¡Bum! Los pájaros dicen que viene de una puerta gigante.');
  yield D('mia', 'contento', 'Está pasando la vertiente, del otro lado del lago.');
  yield D('cata', 'contento', '¡Vamos a ver qué pasa!');
  delete ACT.nico; delete ACT.iony;
}
function* hablarIony() {
  if (tiene('galleta') && tiene('palito')) {
    yield D('iony', 'triste', 'Ay, mi panza... ¡pero inventar me distrae!');
    yield D('iony', 'contento', 'Con una galleta gigante y un palito de chupetín te armo una balsa.');
    for (let i = 0; i < 3; i++) { SFX.pisar(); yield ESPERA(0.35); }
    sacar('galleta'); sacar('palito'); dar('balsa'); setF('balsa');
    yield PREMIO('balsa');
    yield D('iony', 'riendo', '¡Lista! No te la comas, que es tu balsa.');
  } else if (tiene('galleta') || tiene('palito')) {
    yield D('iony', 'triste', 'Ay... Con eso solo no me alcanza. ' + (tiene('galleta') ? 'Me falta algo largo, como un palito.' : 'Me falta algo que flote, bien grande.'));
  } else yield D('iony', 'triste', 'Ay, mi panza... Si me traés piezas, te invento algo desde la cama.');
}
ESC.camarote = {
  fondo: 'camarote', piso: 168, inicio: 92, xmin: 8, xmax: 312, adentro: true,
  musica: () => F('noche') ? 'noche' : 'historieta',
  actores() { return enfermos() || F('noche') ? [{ id: 'nico', x: 34, anim: 'esp' }, { id: 'iony', x: 58, anim: 'esp' }] : []; },
  entrar: function* () {
    if (!F('noche') || F('empacho')) return;
    yield ESPERA(0.5);
    yield D('nico', 'triste', '¡Ay, me duele la panza!');
    yield D('iony', 'triste', 'A mí también... Comimos todo el chocolate.');
    yield D('cata', 'enojado', '¡Les dije que no coman tanto! Vamos a hacer un té de hierbas.');
    yield D('nico', 'triste', 'Hacen falta manzanilla, menta, peperina, cedrón, agua dulce y mi olla.');
    yield D('nico', 'triste', 'Ojo: el cedrón huele a limón. Hay uno trucho que huele feo.');
    yield D('mia', 'contento', 'Un murciélago me contó que las hierbas crecen en la cueva de la selva.');
    setF('empacho');
    yield CARTEL('A la mañana siguiente... ¡Nico e Iony siguen con dolor de panza!', 3.2);
    setF('noche', false); playSong('historieta');
  },
  dibujarFrente() {
    if (F('noche')) { ctx.fillStyle = 'rgba(10,20,70,0.45)'; ctx.fillRect(0, 0, W, H); }
  },
  cosas: [
    { id: 'nico', act: 'nico', n: 'Nico', y: 132, si: enfermos, a: hablarNico,
      usar: Object.fromEntries(TE.map(k => [k, hablarNico])) },
    { id: 'iony', act: 'iony', n: 'Iony', y: 132, si: enfermos, a: hablarIony, usar: { galleta: hablarIony, palito: hablarIony } },
    { id: 'escalera', n: 'Escalera', x: 86, y: 108, a: function* () { yield IR('playa', 26); } },
    { id: 'baul', n: 'Baúl', x: 158, y: 134, a: function* () {
        if (!E.acc.includes('remeras')) {
          yield D('cata', 'sorprendido', '¡Remeras rayadas de todos los colores!');
          ganarAcc('remeras'); yield PREMIO('remeras', true);
        } else yield D('cata', 'contento', 'Ropa, ropa y más ropa. Y una media sin par.');
      } },
    { id: 'olla', n: 'Olla', x: 226, y: 128, si: () => !tiene('olla') && !F('te'), dibujar: () => ctx.drawImage(IMG.iconos, 48, 0, 12, 12, 220, 138, 12, 12),
      a: function* () {
        if (!F('empacho')) { yield D('cata', 'contento', 'La olla de Nico. Mejor la dejo en su lugar.'); return; }
        yield D('cata', 'contento', 'La olla de Nico. ¡Para el té!'); dar('olla'); yield PREMIO('olla');
      } },
    { id: 'cant', n: 'Cantimplora', x: 250, y: 104, si: () => !tiene('cantimplora') && !tiene('agua') && !F('te'), dibujar: () => ctx.drawImage(IMG.iconos, 108, 0, 12, 12, 244, 112, 12, 12),
      a: function* () {
        if (!F('empacho')) { yield D('cata', 'contento', 'Una cantimplora. Por ahora no la necesito.'); return; }
        yield D('cata', 'contento', '¡Una cantimplora! Para llevar agua dulce.'); dar('cantimplora'); yield PREMIO('cantimplora');
      } },
    { id: 'espejo', n: 'Espejo', x: 302, y: 110, a: function* () { yield D('cata', 'riendo', '¡Hola, linda! A ver qué me pongo...'); go('vestidor'); yield ESPERA(1); } },
  ],
};

// ---------- SELVA ----------
function* aprenderLuz() {
  fxLuz(); yield ESPERA(0.5);
  E.mel.push('luz'); setF('luz');
  yield D('cata', 'riendo', '¡Ahora mi caracola sabe hacer luz!');
  yield D('luci', '', '¡Bzz! ¡Tocás como nosotras! Tomá una estrellita para tu cachete.');
  ganarAcc('estrellita'); yield PREMIO('estrellita', true);
  yield D('cata', 'contento', 'Con esta melodía puedo alumbrar la cueva.');
}
ESC.selva = {
  fondo: 'selva', piso: 148, inicio: 14, musica: 'selva',
  salidas: { izq: { a: 'playa', x: 306, dir: -1 }, der: { a: 'lago', x: 14 } },
  cosas: [
    { id: 'luci', n: 'Luciérnagas', x: 100, y: 70, dibujar: () => luciernagas(100, 80),
      a: function* () {
        if (E.mel.includes('luz')) { yield D('cata', 'riendo', 'Las luciérnagas me guiñan. ¡Hola!'); return; }
        yield D('cata', 'sorprendido', 'Se prenden y se apagan en orden...');
        yield MUESTRA(['d', 'g', 'b'], 100, 40);
        yield D('cata', 'sorprendido', 'Violeta, amarillo, azul. ¡Parece una canción!');
        setF('vioLuci');
      },
      llamar: { mia: function* () {
        yield LLAMA('mia');
        if (E.mel.includes('luz')) { yield D('mia', 'riendo', 'Dicen que tocás muy lindo. ¡Bzz!'); return; }
        ACT.mia.anim = 'esp'; yield ESPERA(0.6); ACT.mia.anim = 'q';
        yield D('mia', 'contento', 'Las luciérnagas cantan con su luz. Escuchá el orden de los colores.');
        yield MUESTRA(['d', 'g', 'b'], 100, 40);
        yield D('mia', 'riendo', 'Dicen que si tocás lo mismo con la caracola, te regalan su canción.');
        setF('vioLuci');
      } } },
    { id: 'chupetin', n: 'Chupetín gigante', x: 250, y: 96, si: () => !tiene('palito') && !F('balsa'), dibujar: () => chupetin(250, 148),
      a: function* () {
        yield D('cata', 'riendo', '¡Un chupetín gigante! El caramelo ya se lo comieron las hormigas.');
        yield D('cata', 'contento', 'Me llevo el palito. Es largo y firme.');
        dar('palito'); yield PREMIO('palito');
      } },
    { id: 'cueva', n: 'Cueva', x: 194, y: 112, dibujar: () => bocaCueva(194, 148), a: function* () { yield IR('cueva', 22); } },
    bloque(2, 58),
  ],
};

// ---------- CUEVA ----------
const luzC = () => F('luzCueva');
const sinTe = () => !F('te');
ESC.cueva = {
  fondo: 'cueva', piso: 150, inicio: 22, musica: 'caverna', adentro: true,
  salidas: { izq: { a: 'selva', x: 194, dir: 1 } },
  nada: () => luzC() ? 'Mmm... nada por acá.' : 'Está tan oscuro que no veo nada.',
  entrar: function* () {
    if (F('cuevaVista')) return;
    setF('cuevaVista');
    yield ESPERA(0.4);
    yield D('cata', 'sorprendido', 'No veo nada... ¿Y si toco algo con la caracola?');
  },
  dibujarFrente() {
    if (luzC()) return;
    const cx = cata.x, cy = piso() - 12;
    const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, 46);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.94)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  },
  cosas: [
    { id: 'manz', n: 'Florcitas', x: 62, y: 124, si: () => luzC() && !tiene('manzanilla') && sinTe(), dibujar: () => hierba(0, 62, 134, true),
      a: function* () { yield D('cata', 'riendo', '¡Florcitas que brillan! Es manzanilla.'); dar('manzanilla'); yield PREMIO('manzanilla'); } },
    { id: 'sapo', n: 'Sapo de chocolate', x: 104, y: 132, si: () => luzC() && F('sapoMovido'), dibujar: () => ctx.drawImage(IMG.sapo, 0, 0, 18, 10, 95, 140, 18, 10),
      a: function* () { yield D('sapo', '', 'Zzz... croac... Zzz...'); } },
    { id: 'pepe', n: 'Peperina', x: 132, y: 118, si: () => luzC() && !tiene('peperina') && sinTe(),
      dibujar: () => { hierba(2, 132, 134); if (!F('sapoMovido')) ctx.drawImage(IMG.sapo, Math.floor(T) % 3 ? 0 : 18, 0, 18, 10, 123, 128, 18, 10); },
      a: function* () {
        if (!F('sapoMovido')) {
          yield D('sapo', '', 'Zzz... ¿Quién me despierta?');
          yield D('sapo', '', 'Zzz...');
          yield D('cata', 'sorprendido', 'Está dormido arriba de la peperina. ¿Quién sabe hablar con sapos?');
          return;
        }
        yield D('cata', 'contento', '¡Peperina! Gracias, señor sapo.'); dar('peperina'); yield PREMIO('peperina');
      },
      llamar: { mia: function* () {
        yield LLAMA('mia');
        if (F('sapoMovido')) { yield D('mia', 'riendo', 'El sapo dice que ya está todo bien. Y que roncó un poquito.'); return; }
        ACT.mia.anim = 'esp'; yield ESPERA(0.6);
        yield D('mia', 'contento', 'Señor sapo, ¿nos presta la peperina? Es para un té.');
        ACT.mia.anim = 'q';
        yield D('sapo', '', 'Croac... Bueno, pero no me despierten más.');
        setF('sapoMovido');
        yield D('sapo', '', 'Y tomá, nena: un moño de bombón que encontré.');
        ganarAcc('mono'); yield PREMIO('mono', true);
      } } },
    { id: 'ced1', n: 'Planta', x: 196, y: 118, si: () => luzC() && !tiene('cedron') && sinTe(), dibujar: () => hierba(3, 196, 134),
      a: function* () { yield D('cata', 'riendo', 'Huele a limón... ¡Este es el cedrón!'); dar('cedron'); yield PREMIO('cedron'); } },
    { id: 'ced2', n: 'Planta', x: 222, y: 118, si: () => luzC() && sinTe(), dibujar: () => hierba(4, 222, 134),
      a: ['¡Puaj! Huele a medias sucias.', '¡Puaj! Esta no. Huele a zapatilla de Mr. Chip.'] },
    { id: 'menta', n: 'Menta', x: 272, y: 54, si: () => luzC() && !tiene('menta') && sinTe(), dibujar: () => hierba(1, 272, 62, true),
      a: ['La menta está muy alto. No llego ni saltando.', 'Si tuviera brazos de mono, llegaría...'],
      llamar: { chip: function* () {
        yield LLAMA('chip');
        yield D('chip', 'riendo', '¡Trepar es lo mío!');
        yield CAMINA('chip', 272, 80);
        ACT.chip.anim = 'trepa'; yield SUBE('chip', 66, 60); yield ESPERA(0.3);
        dar('menta'); yield SUBE('chip', 0, 100); ACT.chip.anim = 'q';
        yield PREMIO('menta');
        yield D('chip', 'contento', '¡Tomá! Huele a pasta de dientes.');
      } } },
  ],
};

// ---------- LAGO DE CHOCOLATE ----------
let enBalsa = false;
ESC.lago = {
  fondo: 'lago', piso: 124, inicio: 14, xmax: 236, musica: 'tortuga',
  salidas: { izq: { a: 'selva', x: 306, dir: -1 } },
  dibujarFondo() {
    if (enBalsa) { galletaGigante(cata.x, piso() + 6); ctx.fillStyle = '#f4eee0'; ctx.fillRect(cata.x + 8, piso() - 18, 2, 18); }
  },
  cosas: [
    { id: 'lago', n: 'Lago de chocolate', x: 250, w: 30, y: 108,
      a: function* () {
        if (!tiene('balsa')) { yield D('cata', 'contento', 'Es un lago de chocolate tibio. ¡No se puede cruzar nadando!'); return; }
        yield D('cata', 'riendo', '¡A navegar en galleta!');
        enBalsa = true; esc.xmax = 340; cata.y = -6;
        yield CAMINA('cata', 330, 45);
        enBalsa = false; esc.xmax = 236; cata.y = 0;
        yield IR('corazon', 22);
      },
      usar: { galleta: function* () { yield D('cata', 'contento', 'La galleta flota... pero sola no sirve. Alguien que invente cosas podría armar algo.'); },
              palito: function* () { yield D('cata', 'contento', 'Con un palito solo no cruzo. Necesito algo que flote.'); } } },
  ],
};

// ---------- VERTIENTE ----------
ESC.corazon = {
  fondo: 'corazon', piso: 152, inicio: 22, musica: 'cristal',
  salidas: { izq: { a: 'lago', x: 226, dir: -1 }, der: { a: 'puerta1', x: 14, si: () => F('te'), no: 'Primero hay que curar a Nico e Iony. ¡Les duele la panza!' } },
  cosas: [
    { id: 'vert', n: 'Vertiente', x: 204, y: 112, w: 24,
      a: function* () {
        if (tiene('cantimplora')) {
          yield D('cata', 'riendo', '¡Agua dulce y fresquita! Lleno la cantimplora.');
          sacar('cantimplora'); dar('agua'); yield PREMIO('agua');
        } else if (tiene('agua') || F('te')) yield D('cata', 'contento', 'Agua fresquita. ¡Glu, glu!');
        else yield D('cata', 'contento', 'Agua dulce y fresca. Necesito algo para llevarla.');
      },
      usar: { cantimplora: function* () { yield D('cata', 'riendo', '¡Lleno la cantimplora!'); sacar('cantimplora'); dar('agua'); yield PREMIO('agua'); } } },
    { id: 'hongos', n: 'Hongos', x: 292, y: 118, a: 'Hongos de chocolate blanco. Mejor no los como: ya vi lo que pasa.' },
  ],
};

// ---------- PUERTA GIGANTE ----------
function* abrirPuerta() {
  ACT.doncacao = mkAct({ id: 'doncacao', x: 165, dir: -1, anim: 'enojado' });
  SFX.boom(); yield ESPERA(0.6);
  yield D('doncacao', 'enojado', '¿Qué pasó? ¿El río se calmó?');
  ACT.doncacao.anim = 'feliz';
  yield D('doncacao', 'contento', 'Perdón. Tenía miedo de quedarme sin chocolate.');
  yield D('doncacao', 'contento', 'La Marea Revuelta desbordaba el río y se llevaba todo.');
  yield D('cata', 'contento', 'Solo queremos un poquito para la torta de Piport.');
  yield D('doncacao', 'contento', '¡Pasen, pasen! Les muestro mi fábrica.');
  setF('abierta');
  yield IR('fabrica', 40);
}
ESC.puerta1 = {
  fondo: 'puerta1', piso: 152, inicio: 14, xmax: 304, musica: 'torre',
  salidas: { izq: { a: 'corazon', x: 306, dir: -1 } },
  entrar: function* () {
    if (F('puertaVista')) return;
    setF('puertaVista');
    yield ESPERA(0.4); SFX.boom(); yield ESPERA(0.4); SFX.boom();
    yield D('doncacao', 'enojado', '¡Váyanse! ¡No queda chocolate para nadie!');
    yield D('cata', 'sorprendido', '¿Quién grita ahí adentro?');
    yield D('cata', 'contento', 'Y el río se desborda por todos lados... ¡Qué enchastre!');
  },
  dibujarFondo() {
    const p = piso();
    if (!F('dique')) {
      for (let x = 214; x < 320; x += 2) { const y = p - 4 + Math.sin(x * 0.2 + T * 5) * 2; ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x, y, 2, H - y); ctx.fillStyle = '#9a5a2a'; ctx.fillRect(x, y, 2, 1); }
      ctx.fillStyle = '#6a3a1a'; ctx.beginPath(); ctx.ellipse(170, p + 3, 34, 5, 0, 0, 7); ctx.fill();
      for (let i = 0; i < nBloques(); i++) bloqueGrande(234 + i * 6, p - i * 6 - 2);
    } else {
      for (let x = 250; x < 320; x += 2) { const y = p + 2 + Math.sin(x * 0.15 + T * 2); ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x, y, 2, H - y); }
      for (let i = 0; i < 3; i++) bloqueGrande(236 + (i % 2) * 8, p - i * 9 + 6);
    }
  },
  cosas: [
    { id: 'puerta', n: 'Puerta gigante', x: 166, y: 84, w: 40,
      a: function* () {
        if (F('dique')) { yield* abrirPuerta(); return; }
        SFX.bump(); yield D('doncacao', 'enojado', ['¡Váyanse! ¡No queda chocolate para nadie!', '¡Toc toc! ¿Quién es? ¡Nadie! ¡Váyanse!', '¡Bum! ¡Bum! ¡No abro!'][Math.floor(Math.random() * 3)]);
      },
      usar: {},
      llamar: { chip: function* () {
        yield LLAMA('chip'); ACT.chip.anim = 'levanta';
        yield D('chip', 'sorprendido', '¡Esta puerta está hecha para gigantes!');
        ACT.chip.anim = 'q'; yield D('chip', 'triste', 'No se mueve ni un poquito.');
      } } },
    { id: 'rio', n: 'Río desbordado', x: 262, y: 128, w: 30, si: () => !F('dique'),
      a: 'El río de chocolate se mete por debajo de la puerta. ¡Hay que frenarlo!',
      llamar: {
        caro: function* () {
          yield LLAMA('caro');
          if (tiene('plano')) { yield D('caro', 'contento', 'Ya tenés el plano. ¡Ahora faltan bloques y alguien que construya!'); return; }
          yield D('caro', 'contento', 'El río se mete por ahí. Si hacemos un dique, se calma. Te dibujo el plano.');
          ACT.caro.anim = 'esp'; yield ESPERA(1.2); ACT.caro.anim = 'q';
          dar('plano'); yield PREMIO('plano');
          yield D('caro', 'riendo', 'Hacen falta 3 bloques de chocolate duro. ¡Vi uno en la playa y otro en la selva!');
        },
        iony: function* () {
          yield LLAMA('iony');
          if (!tiene('plano')) { yield D('iony', 'contento', 'Puedo armar un dique, pero necesito un plano. Caro es la de los planos.'); return; }
          if (nBloques() < 3) { yield D('iony', 'contento', `Me faltan bloques de chocolate duro. Hay ${nBloques()} de 3.`); return; }
          yield D('iony', 'riendo', 'Plano, bloques... ¡Manos a la obra!');
          for (let i = 0; i < 4; i++) { SFX.pisar(); yield ESPERA(0.3); }
          sacar('plano'); setF('dique');
          yield D('cata', 'riendo', '¡El río se calmó!');
          yield* abrirPuerta();
        },
        chip: function* () { yield LLAMA('chip'); yield D('chip', 'contento', 'Si me decís dónde hay bloques, los traigo.'); },
      },
      usar: { plano: function* () { yield D('cata', 'contento', 'El plano dice dónde van los bloques. Pero yo sola no puedo construirlo.'); } } },
    bloque(3, 62),
  ],
};

// ---------- FÁBRICA DE DON CACAO ----------
let cascadaT = 0;
function* cascada() {
  setF('cascada'); cascadaT = 0;
  yield ESPERA(2.4);
  yield D('cata', 'riendo', '¡La pared se derrite y llena los barriles!');
  yield D('doncacao', 'contento', '¡Bravo! Llévense todo el chocolate que quieran.');
  yield D('doncacao', 'contento', 'Y tomá esto: el primer fragmento de la brújula. Hay 9 más en otras islas.');
  dar('brujula'); yield PREMIO('brujula');
  yield D('doncacao', 'contento', 'Y un gorrito de chocolate blanco, para la mejor marinera.');
  ganarAcc('gorrito'); yield PREMIO('gorrito', true);
  yield D('cata', 'riendo', '¡Gracias, Don Cacao! ¡Volvemos a Piport!');
  setF('fin');
  yield CARTEL('De vuelta en Piport...', 2.6);
  yield IR('cubierta', 60);
}
ESC.fabrica = {
  fondo: 'fabrica', piso: 168, inicio: 40, musica: 'musical', adentro: true,
  actores: () => [{ id: 'doncacao', x: 130, dir: -1, anim: 'feliz' }],
  update(dt) { if (F('cascada')) cascadaT += dt; },
  entrar: function* () {
    if (F('derretir')) return;
    yield ESPERA(0.4);
    yield D('doncacao', 'contento', 'Esta es mi fábrica. Antes el río la llenaba de chocolate rico.');
    yield D('doncacao', 'contento', 'Te enseño una melodía: con ella el chocolate se derrite.');
    yield MUESTRA(['c', 'b', 'c'], 130, 40);
    yield D('doncacao', 'contento', 'Cangrejo, ballena, cangrejo. ¡Probala en esa pared de chocolate!');
    E.mel.push('derretir'); setF('derretir');
    yield D('cata', 'riendo', '¡Aprendí la melodía Derretir!');
  },
  dibujarFondo() {
    const lleno = F('cascada') ? Math.min(1, cascadaT / 2) : 0;
    if (F('cascada') && cascadaT < 3) {
      ctx.fillStyle = '#6a3a1a'; const w = 6 + Math.sin(T * 20) * 2;
      ctx.fillRect(272, 90, w, 70); ctx.fillRect(236, 156, 40, 4);
    }
    for (let i = 0; i < 3; i++) {
      const x = 222 + i * 16, y = 150;
      ctx.fillStyle = '#3a200e'; ctx.fillRect(x - 1, y - 1, 14, 20);
      ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x, y, 12, 18);
      ctx.fillStyle = '#c0a060'; ctx.fillRect(x, y + 4, 12, 1); ctx.fillRect(x, y + 13, 12, 1);
      if (lleno) { ctx.fillStyle = '#4a2410'; ctx.fillRect(x + 1, y + 1, 10, 3); }
    }
  },
  cosas: [
    { id: 'dc', act: 'doncacao', n: 'Don Cacao', y: 110, a: function* () {
        if (F('cascada')) yield D('doncacao', 'contento', '¡Vuelvan cuando quieran!');
        else yield D('doncacao', 'contento', 'Tocá Derretir cerca de la pared: cangrejo, ballena, cangrejo.');
      } },
    { id: 'barriles', n: 'Barriles', x: 238, y: 140, a: () => F('cascada') ? '¡Llenos de chocolate para la torta!' : 'Barriles vacíos. Ojalá se llenen de chocolate.' },
    { id: 'pared', n: 'Pared de chocolate', x: 294, y: 92, w: 30, a: () => F('cascada') ? 'Ya está derretida. ¡Huele riquísimo!' : 'Una pared de chocolate duro. ¡Si se derritiera...!' },
  ],
};

// ---------- Melodías especiales ----------
TOCAR = (m, real) => {
  const e = E.esc;
  if (e === 'cubierta' && F('practica') && !F('zarpo')) {
    if (m === 'gaviotas') return zarpar();
    return (function* () { yield D('coco', 'riendo', '¡Casi! Arriba, arriba, derecha: gaviota, gaviota, cangrejo.'); })();
  }
  if (e === 'selva' && real === 'luz' && !E.mel.includes('luz') && Math.abs(cata.x - 100) < 80) return aprenderLuz();
  if (e === 'cueva' && m === 'luz' && !F('luzCueva')) return (function* () {
    fxLuz(); setF('luzCueva'); yield ESPERA(0.6);
    yield D('cata', 'riendo', '¡Se hizo la luz! Y mirá cuántas plantas.');
    yield D('cata', 'sorprendido', 'Esas florcitas brillan... ¡y aquel sapo ronca!');
  })();
  if (e === 'fabrica' && m === 'derretir' && !F('cascada')) return cascada();
  if (e === 'puerta1' && m === 'derretir') return (function* () { yield D('cata', 'contento', 'La puerta es de madera. ¡No se derrite!'); })();
  return null;
};

// ---------- Pistas de Coco ----------
PISTA = () => {
  if (!F('intro')) return null;
  if (!F('mapa')) return tiene('mapa') ? { k: 'darMapa', p: ['¡Llevale el mapa a Caro!', 'Caro está a la derecha. Acercate y apretá A.'] }
                                     : { k: 'mapa', p: ['¿Miraste en los barriles? ¡Cra!', 'El mapa está en el barril de la derecha, al fondo.'] };
  if (!F('zarpo')) return { k: 'practica', p: ['Apretá Y para tocar la caracola.', 'Con la caracola abierta: arriba, arriba, derecha.'] };
  if (!F('noche1')) return { k: 'choco', p: ['¡Juntá los 5 montoncitos de chocolate de la playa!', 'Caminá por toda la playa: cada montoncito brilla.'] };
  if (!F('te')) {
    if (!E.mel.includes('luz')) return { k: 'luz', p: ['Las hierbas están en la cueva de la selva. ¡Pero está oscura!', 'Mirá las luciérnagas de la selva. Mia les entiende: llamala con B.', 'Tocá lo mismo que las luciérnagas: delfín, gaviota, ballena.'] };
    if (!F('luzCueva')) return { k: 'luzCueva', p: ['¡Tocá la melodía Luz adentro de la cueva!', 'En la cueva: izquierda, arriba, abajo.'] };
    if (!tiene('manzanilla')) return { k: 'manz', p: ['Las florcitas que brillan en la cueva son manzanilla.'] };
    if (!tiene('peperina')) return F('sapoMovido') ? { k: 'pepe2', p: ['¡Agarrá la peperina, que el sapo ya se corrió!'] }
                                                  : { k: 'sapo', p: ['Ese sapo duerme arriba de la peperina...', 'Mia habla con los animales. Llamala con B al lado del sapo.'] };
    if (!tiene('menta')) return { k: 'menta', p: ['La menta está muy arriba en la cueva.', 'Mr. Chip trepa lo que sea. Llamalo con B al lado de la menta.'] };
    if (!tiene('cedron')) return { k: 'cedron', p: ['Hay dos plantas iguales. ¡Olelas con A!', 'El cedrón de verdad huele a limón.'] };
    if (!tiene('olla')) return { k: 'olla', p: ['La olla de Nico está en el camarote, al lado de la estufa.'] };
    if (!tiene('agua')) {
      if (!tiene('cantimplora')) return { k: 'cant', p: ['Para llevar agua hace falta algo. ¿No había una cantimplora en el camarote?'] };
      if (!tiene('balsa')) {
        if (!(tiene('galleta') && tiene('palito'))) return { k: 'piezas', p: ['El agua dulce está del otro lado del lago. Hace falta una balsa.', 'Iony arma balsas con una galleta gigante y un palito.', 'La galleta está en la playa; el palito, en el chupetín gigante de la selva.'] };
        return { k: 'balsa', p: ['Llevale la galleta y el palito a Iony, en el camarote.'] };
      }
      return { k: 'agua', p: ['Cruzá el lago en la balsa y buscá la vertiente.', 'Al lado de la vertiente, apretá A para llenar la cantimplora.'] };
    }
    return { k: 'te', p: ['¡Ya tenés todo! Llevale las cosas a Nico.', 'Nico está en el camarote. Hablale con A.'] };
  }
  if (!F('dique')) {
    if (!F('puertaVista')) return { k: 'puerta', p: ['El ruido viene de la puerta gigante, pasando la vertiente.'] };
    if (!tiene('plano')) return { k: 'plano', p: ['El río se desborda. ¿Quién dibuja planos?', 'Llamá a Caro con B al lado del río.'] };
    if (nBloques() < 3) return { k: 'bloques', p: ['Hacen falta 3 bloques de chocolate duro: uno en la playa, uno en la selva y uno acá.', 'Mr. Chip levanta lo que sea. Llamalo con B al lado de cada bloque.'] };
    return { k: 'dique', p: ['Con el plano y los bloques, Iony arma el dique.', 'Llamá a Iony con B al lado del río.'] };
  }
  if (!F('cascada')) return { k: 'cascada', p: ['Tocá Derretir cerca de la pared de chocolate.', 'Cangrejo, ballena, cangrejo: derecha, abajo, derecha.'] };
  return null;
};
