'use strict';
/* =====================================================================
   NIVEL DE PLATAFORMAS
   Bloques de 16x16. Filas 0 a 10; el piso ocupa las filas 9 y 10.
   ===================================================================== */
(() => {
  const TS = 16, ROWS = 11, OY0 = 4;
  let OY = 4, PISO = 9 * 16, camY = 0;
  const GRAV = 900, JUMP = 370, RUN = 92, MAXFALL = 320;
  const DIF = [ // baja, normal, alta
    { cangrejo: 14, gorro: 7, inv: 2.0 },
    { cangrejo: 20, gorro: 4.5, inv: 1.6 },
    { cangrejo: 27, gorro: 3, inv: 1.3 }
  ];
  // códigos de bloque: 1 suelo, 2 tableta (se rompe), 3 caja con algo, 4 caja vacía, 5 bloque duro
  const perPas = () => [5, 4, 3.4][SAVE.dif];
  // cuánto le queda prendida a una pasarela (0 = apagada)
  const pasarela = k => { const p = perPas(), t = T % p, h = p / 2; return k === 0 ? (t < h ? h - t : 0) : (t >= h ? p - t : 0); };
  const SOLID = v => v >= 1 && v !== 18 && v !== 23 && v !== 26 && (v < 11 || v > 16 || (v <= 13 ? L.color[v - 11] > 0 : (v === 14 ? true : pasarela(v - 15) > 0)));

  // ------------------------------------------------------------------
  //  NIVELES  (para editar: cada función agrega cosas en una columna)
  // ------------------------------------------------------------------
  const NIVELES = {
    '1-1': { nombre: 'La llegada', ancho: 172, armar(b) {
      b.suelo(0, 40);
      b.pista(1, 'Mové la palanca  >');
      b.pista(7, 'Botón A: ¡saltar!');
      b.bombones(6, 7, 4);
      b.pista(11, 'Golpeá la caja desde abajo');
      b.caja(13, 5, 'bombon');
      b.tableta(17, 5); b.caja(18, 5, 'gorro'); b.tableta(19, 5); b.caja(20, 5, 'bombon'); b.tableta(21, 5);
      b.caja(19, 1, 'bombon');
      b.pista(16, 'Agarrá el gorro de capitana');
      b.pista(23, 'Con el gorro rompés las tabletas');
      b.pista(26, '¡Caele encima al cangrejo!');
      b.cangrejo(30);
      b.duro(34, 8); b.duro(34, 7); b.duro(35, 8); b.duro(35, 7);
      b.bombones(34, 5, 2);
      // primer hueco
      b.bombones(41, 6, 2);
      b.suelo(43, 75);
      b.cangrejo(50); b.cangrejo(57);
      b.tableta(60, 5); b.tableta(61, 5); b.caja(62, 5, 'pelota'); b.tableta(63, 5); b.tableta(64, 5);
      b.bombones(60, 3, 5);
      b.control(68);
      // escalera de ida y vuelta, con un hueco en el medio
      b.escalera(71, 4, 1);
      b.bombones(75, 3, 2);
      b.suelo(77, 108);
      b.escalera(77, 4, -1);
      b.caja(86, 5, 'gorro');
      b.cangrejo(92); b.cangrejo(99);
      b.tableta(101, 5); b.tableta(102, 5); b.tableta(103, 5); b.caja(104, 5, 'bombon'); b.tableta(105, 5);
      b.bombones(101, 3, 5);
      // hueco de 3, con bombones para guiar el salto
      b.bombones(108, 6, 3);
      b.suelo(111, 171);
      b.control(114);
      b.cangrejo(120); b.cangrejo(127);
      b.duro(131, 6); b.duro(132, 6); b.duro(133, 6); b.duro(134, 6);
      b.bombones(131, 4, 4);
      b.pelota(132, 2);
      b.cangrejo(138);
      // escalera final y bandera
      b.escalera(143, 5, 1);
      b.meta(156);
    }},
    '1-2': { nombre: 'La cueva', tema: 'cueva', ancho: 160, armar(b) {
      b.techo(0, 159);
      b.suelo(0, 25);
      b.pista(1, 'Juntá las hierbas para el té');
      b.bombones(4, 7, 4);
      b.pista(9, '¡Caele encima al caracol!');
      b.caracol(15);
      b.pista(17, 'Tocá la casita y sale rodando');
      b.caja(20, 5, 'bombon'); b.tableta(21, 5); b.caja(22, 5, 'gorro'); b.tableta(23, 5);
      b.pista(24, '¡Saltá los charcos!');
      b.charco(26, 27); b.bombones(26, 6, 2);
      b.suelo(28, 60);
      b.cangrejo(34); b.cangrejo(41);
      b.duro(44, 5); b.duro(45, 5); b.duro(46, 5); b.duro(47, 5);
      b.especial(46, 3);
      b.pista(43, 'Buscá las 3 hierbas especiales');
      b.caracol(53);
      b.charco(61, 63); b.bombones(61, 6, 3);
      b.suelo(64, 100);
      b.control(66);
      b.tableta(65, 5); b.tableta(66, 5); b.caja(67, 5, 'gorro'); b.tableta(68, 5); b.tableta(69, 5);
      b.bombones(65, 3, 5);
      b.caracol(77); b.cangrejo(85);
      b.escalera(92, 3, 1); b.especial(94, 4);
      b.bombones(96, 7, 3);
      b.charco(101, 102);
      b.suelo(103, 159);
      b.control(105);
      b.caracol(112); b.cangrejo(119); b.cangrejo(126);
      b.duro(128, 6); b.duro(129, 6);
      b.duro(131, 4); b.duro(132, 4); b.duro(133, 4);
      b.especial(132, 2);
      b.bombones(136, 7, 4);
      b.escalera(141, 4, 1);
      b.meta(152);
    }}
  };
  Object.assign(NIVELES, {
    '1-3': { nombre: 'El agua dulce', tema: 'lago', ancho: 150, armar(b) {
      b.suelo(0, 14);
      b.pista(1, 'Juntá las gotas de agua');
      b.bombones(4, 7, 4);
      b.pista(10, 'Saltá a la liana: te agarrás sola');
      b.lago(15, 18); b.liana(16, 6);
      b.pista(14, 'Botón A para soltarte');
      b.suelo(19, 31);
      b.cangrejo(26);
      b.bombones(22, 6, 3);
      b.lago(32, 41); b.liana(34, 6); b.liana(39, 6);
      b.bombones(36, 3, 2);
      b.suelo(42, 59);
      b.control(44);
      b.tableta(47, 5); b.caja(48, 5, 'gorro'); b.tableta(49, 5); b.caja(50, 5, 'bombon');
      b.bombones(47, 3, 4);
      b.cangrejo(55);
      b.lago(60, 73); b.liana(62, 6); b.liana(66, 6); b.liana(70, 6);
      b.bombones(64, 3, 1); b.bombones(68, 3, 1);
      b.suelo(74, 96);
      b.control(76);
      b.caracol(84); b.cangrejo(91);
      b.bombones(80, 7, 3);
      b.lago(97, 105); b.liana(99, 6); b.liana(103, 6);
      b.suelo(106, 149);
      b.control(108);
      b.cangrejo(115); b.cangrejo(122);
      b.bombones(112, 7, 4);
      b.escalera(128, 4, 1);
      b.meta(140);
    }},
    '1-4': { nombre: 'Sin comer', tema: 'isla', ancho: 176, armar(b) {
      b.suelo(0, 22);
      b.pista(1, 'Juntá bombones... ¡sin comer!');
      b.bombones(4, 7, 4);
      b.caja(9, 5, 'gorro'); b.tableta(10, 5); b.caja(11, 5, 'bombon'); b.tableta(12, 5);
      b.cangrejo(17); b.cangrejo(21);
      b.charco(23, 24);
      b.suelo(25, 44);
      b.caracol(32);
      b.duro(38, 8); b.duro(38, 7); b.duro(39, 8); b.duro(39, 7);
      b.bombones(38, 5, 2);
      b.lago(45, 54); b.liana(47, 6); b.liana(52, 6);
      b.duro(49, 9); b.duro(50, 9);                      // piedritas para descansar
      b.suelo(55, 82);
      b.control(57);
      b.tableta(60, 5); b.tableta(61, 5); b.caja(62, 5, 'pelota'); b.tableta(63, 5); b.tableta(64, 5);
      b.bombones(60, 3, 5);
      b.cangrejo(68); b.caracol(74); b.cangrejo(79);
      b.charco(83, 85); b.bombones(83, 6, 3);
      b.suelo(86, 110);
      b.escalera(90, 4, 1);
      b.bombones(95, 3, 3);
      b.suelo(94, 110);
      b.caja(100, 5, 'gorro');
      b.cangrejo(104); b.cangrejo(108);
      b.lago(111, 124); b.liana(113, 6); b.liana(117, 6); b.liana(121, 6);
      b.duro(115, 9); b.duro(119, 9);
      b.pista(110, 'Descansá en las piedritas');
      b.suelo(125, 175);
      b.control(127);
      b.caracol(134); b.cangrejo(140); b.cangrejo(146);
      b.duro(150, 6); b.duro(151, 6); b.duro(152, 6);
      b.pelota(151, 4);
      b.escalera(156, 5, 1);
      b.meta(168);
    }},
    '1-J': { nombre: 'Don Cacao', tema: 'corazon', ancho: 20, jefe: true, armar(b) {
      b.suelo(0, 19);
      for (let y = 1; y <= 8; y++) { b.duro(0, y); b.duro(19, y); }
      b.duro(3, 5); b.duro(4, 5); b.duro(15, 5); b.duro(16, 5);
      b.caja(9, 4, 'gorro'); b.caja(10, 4, 'bombon');
    }}
  });

  // ------------------------------------------------------------------
  //  MUNDO 2: ISLA DE HELADO
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '2-1': { nombre: 'La costa que se derrite', tema: 'helado', ancho: 168, armar(b) {
      b.suelo(0, 22);
      b.pista(1, '¡Isla de Helado! El piso resbala');
      b.resbala(6, 14);
      b.bombones(7, 7, 4);
      b.caja(10, 5, 'gorro'); b.tableta(11, 5); b.caja(12, 5, 'bombon');
      b.pista(15, 'Rescatá 3 pingüinitos');
      b.duro(18, 7); b.duro(19, 7); b.duro(20, 7); b.especial(19, 6);
      b.cangrejo(16);
      b.pista(21, 'Las bochas se derriten: ¡rápido!');
      b.derrite(24, 7, 2); b.bombones(24, 5, 2);
      b.suelo(28, 50);
      b.cangrejo(33); b.cangrejo(40);
      b.charco(44, 45); b.bombones(44, 6, 2);
      b.suelo(46, 80);
      b.control(48);
      b.derrite(54, 7, 2); b.derrite(58, 5, 2); b.derrite(62, 3, 2); b.especial(63, 2);
      b.bombones(54, 5, 2); b.bombones(58, 3, 2);
      b.resbala(66, 76); b.caja(68, 5, 'gorro'); b.cangrejo(71); b.cangrejo(75);
      b.bombones(70, 7, 4);
      b.derrite(82, 8, 2); b.derrite(85, 7, 2); b.bombones(82, 6, 2); b.bombones(85, 5, 2);
      b.suelo(88, 125);
      b.control(90);
      b.cangrejo(96); b.cangrejo(102);
      b.tableta(100, 5); b.tableta(101, 5); b.caja(102, 5, 'pelota'); b.tableta(103, 5); b.tableta(104, 5);
      b.derrite(110, 5, 4); b.especial(112, 4); b.bombones(110, 7, 4);
      b.charco(126, 128); b.bombones(126, 6, 3);
      b.suelo(129, 167);
      b.cangrejo(135); b.cangrejo(140);
      b.resbala(142, 148);
      b.escalera(150, 5, 1);
      b.meta(160);
    }},
    '2-2': { nombre: 'El bosque de cucuruchos', tema: 'cucuruchos', ancho: 170, armar(b) {
      b.suelo(0, 30);
      b.pista(1, 'El bosque de cucuruchos');
      b.pista(4, 'Golpeá la caja: ¡guante de nieve!');
      b.caja(6, 5, 'guante'); b.tableta(7, 5); b.caja(8, 5, 'bombon');
      b.pista(10, 'Botón B: tirá bolitas de nieve');
      b.cangrejo(15); b.avispa(18, 7.4, 3);
      b.pista(20, '¡Cuidado con el viento!');
      b.viento(22, 29, -45); b.bombones(23, 7, 5);
      b.bombones(31, 6, 3);
      b.suelo(34, 60);
      b.avispa(40, 7.4, 3); b.cangrejo(46);
      b.tableta(44, 5); b.tableta(45, 5); b.caja(46, 5, 'gorro'); b.tableta(47, 5); b.bombones(44, 3, 4);
      b.control(52);
      b.pista(56, 'Saltá cuando sopla el viento');
      b.viento(55, 68, 75); b.bombones(61, 5, 5);
      b.suelo(66, 100);
      b.avispa(72, 7.4, 4); b.cangrejo(78); b.cangrejo(84);
      b.caja(88, 5, 'guante');
      b.control(90);
      b.charco(101, 103); b.bombones(101, 6, 3);
      b.suelo(104, 130);
      b.viento(106, 118, -50); b.cangrejo(110); b.cangrejo(116);
      b.avispa(113, 7.4, 3); b.avispa(123, 6.6, 3);
      b.duro(125, 5); b.duro(126, 5); b.duro(127, 5); b.pelota(126, 3);
      b.bombones(131, 6, 3);
      b.suelo(134, 169);
      b.cangrejo(140); b.avispa(145, 7.4, 3);
      b.escalera(150, 5, 1);
      b.meta(162);
    }},
    '2-3': { nombre: 'La montaña de sabores', tema: 'montana', ancho: 25, filas: 30, petardos: true, armar(b) {
      b.mapa([
        "........................D",
        "........................D",
        "......*.*.*.*...........D",
        "....................M...D",
        "....####################D",
        "........................D",
        "............H...........D",
        "...D..e....HPH..........D",
        "####################....D",
        "........................D",
        "........................D",
        "........***..m......D...D",
        "....####================D",
        ".....***................D",
        "........................D",
        ".D.......C.......K......D",
        "####################....D",
        "........................D",
        "........*****...........D",
        "..............e.....D...D",
        "....####################D",
        "......H...P.............D",
        "......H...H.....***.....D",
        "...DK.H...H....m........D",
        "####################....D",
        ".............H..........D",
        ".....*****...H...P......D",
        "..S.......e..H......D...D",
        "########################D",
        "########################D"
      ]);
      b.pista(1, 'Abajo + B: ¡petardo!', 28);
      b.pista(8, 'Abrí los 3 canales de agua', 28);
      b.pista(11, 'Empujá el cubo para subir', 16);
      b.pista(5, '¡Ya casi llegás arriba!', 8);
    }},
    '2-4': { nombre: 'El molino congelado', tema: 'molino', ancho: 150, armar(b) {
      b.techo(0, 149);
      b.suelo(0, 41);
      b.pista(1, 'El molino congelado');
      b.pista(4, 'Saltá y tocá los faroles');
      b.farol(6, 5); b.farol(9, 5);
      b.pista(10, 'Arriba: ¡subí la escalera!');
      b.escaleraD(12, null, 4, 1);
      b.piso(16, 30, 5);
      b.pista(17, 'Bajá las 3 palancas');
      b.especial(24, 4); b.bombones(18, 3, 4);
      b.farol(28, 2);
      b.escaleraD(34, null, 4, -1);
      b.cangrejo(20); b.cangrejo(27); b.bombones(19, 7, 6);
      b.control(38);
      b.hueco(42, 52);
      b.pista(40, 'Subite a los engranajes');
      b.plataforma(43, 6, 3, 0, 4); b.plataforma(48, 6, 0, -2, 3);
      b.bombones(45, 4, 2); b.bombones(49, 2, 2);
      b.suelo(53, 85);
      b.control(55);
      b.escaleraD(58, null, 5, 1);
      b.piso(63, 72, 4);
      b.especial(70, 3); b.farol(66, 1);
      b.escaleraD(77, null, 5, -1);
      b.cangrejo(64); b.cangrejo(70); b.muneco(81);
      b.bombones(64, 7, 4);
      b.hueco(86, 96);
      b.plataforma(87, 7, 3, 0, 4); b.plataforma(92, 6, 2, 0, 3);
      b.bombones(89, 4, 2); b.bombones(94, 3, 2);
      b.suelo(97, 149);
      b.control(99);
      b.farol(104, 5); b.caja(107, 5, 'gorro'); b.especial(110, 8); b.farol(116, 5);
      b.cangrejo(120); b.muneco(126);
      b.bombones(120, 6, 4);
      b.escalera(135, 5, 1);
      b.meta(145);
    }}
  });

  // ------------------------------------------------------------------
  //  MUNDO 3: ISLA ARCOÍRIS
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '3-J': { nombre: 'Monocromo', tema: 'monocromo', ancho: 20, jefe: 'monocromo', armar(b) {
      b.suelo(0, 19);
      for (let y = 1; y <= 8; y++) { b.duro(0, y); b.duro(19, y); }
      b.piso(2, 5, 3, 5);                       // estante del frasco rojo
      b.brote(6, 6);                            // enredadera para subir al estante
      b.caja(4, 6, 'gorro');
      b.piso(8, 11, 4, 5);                      // repisa de la piedra (frasco verde)
      b.boton(14, 1); b.color(13, 7, 1); b.color(12, 6, 1);
      b.tableta(15, 6); b.tableta(16, 6); b.duro(15, 5); b.duro(16, 5); b.duro(15, 4); b.duro(16, 4);   // torre del frasco amarillo
      b.pista(1, 'B: apuntá con la gomera');
    }},
    '3-1': { nombre: 'El pueblo sin colores', tema: 'arcoiris', ancho: 170, armar(b) {
      b.suelo(0, 40);
      b.pista(1, 'Juntá gotas de pintura');
      b.bombones(4, 7, 4);
      b.caja(9, 5, 'gorro'); b.tableta(10, 5); b.caja(11, 5, 'bombon');
      b.cangrejo(14);
      b.pista(16, 'Pisá el botón rojo');
      b.boton(19, 0);
      for (let y = 4; y <= 8; y++) { b.duro(26, y); b.duro(27, y); }
      b.color(22, 7, 0); b.color(23, 6, 0); b.color(24, 5, 0);
      b.bombones(26, 2, 2);
      b.cangrejo(33);
      b.pista(34, '¡Rápido, antes de que se borre!');
      b.boton(37, 0);
      b.color(41, 9, 0, 5); b.bombones(41, 7, 5);
      b.suelo(46, 125);
      b.control(48);
      b.cangrejo(52); b.cangrejo(60);
      b.boton(56, 1); b.color(58, 6, 1, 3); b.color(62, 4, 1, 3); b.pelota(63, 2);
      b.tableta(68, 5); b.caja(69, 5, 'gorro'); b.tableta(70, 5);
      b.cangrejo(66); b.cangrejo(75);
      b.boton(80, 2); b.color(83, 7, 2); b.color(84, 6, 2); b.color(85, 5, 2); b.color(86, 5, 2); b.bombones(84, 3, 3);
      b.pista(88, 'Botón azul: ¡subí la pared!');
      b.boton(90, 1);
      for (let y = 4; y <= 8; y++) { b.duro(96, y); b.duro(97, y); }
      b.color(92, 7, 1); b.color(93, 6, 1); b.color(94, 5, 1);
      b.control(100);
      b.cangrejo(105); b.cangrejo(112); b.cangrejo(118);
      b.tableta(108, 5); b.tableta(109, 5); b.caja(110, 5, 'pelota'); b.tableta(111, 5);
      b.bombones(114, 7, 4);
      b.charco(126, 128); b.bombones(126, 6, 3);
      b.suelo(129, 169);
      b.cangrejo(136); b.cangrejo(142);
      b.escalera(150, 5, 1);
      b.meta(160);
    }},
    '3-2': { nombre: 'El bosque de los tonos', tema: 'bosque', ancho: 172, armar(b) {
      b.suelo(0, 60);
      b.pista(1, 'El bosque de los tonos');
      b.pista(4, 'Golpeá la caja: ¡pincel mágico!');
      b.caja(6, 5, 'pincel'); b.tableta(7, 5); b.caja(8, 5, 'bombon');
      b.pista(10, 'B: tirá pintura');
      b.cangrejo(12);
      b.pista(14, 'Tocá el brote: ¡crece!');
      b.brote(18, 6);
      for (let y = 3; y <= 8; y++) b.duro(20, y);
      b.piso(21, 34, 3);
      b.grieta(20, 8, 2);                                  // pasadizo secreto debajo de la repisa
      b.pelota(27, 7); b.bombones(23, 8, 1); b.bombones(31, 8, 2);
      b.bombones(23, 1, 6);
      b.avispa(30, 1.2, 3);
      b.pista(22, 'Arriba: ¡saltá a la repisa!', 3);
      b.control(38);
      b.avispa(44, 6.6, 3); b.cangrejo(48);
      b.tableta(46, 5); b.caja(47, 5, 'gorro'); b.tableta(48, 5);
      b.pista(50, '¿Esa pared tiene una grieta?');
      for (let y = 6; y <= 8; y++) { b.duro(53, y); b.duro(57, y); } b.piso(53, 57, 5, 5); b.grieta(53, 8, 2);
      b.pelota(55, 8); b.bombones(54, 3, 3);
      b.charco(61, 63); b.bombones(61, 6, 3);
      b.suelo(64, 110);
      b.brote(68, 5); b.piso(70, 80, 4); b.bombones(71, 2, 8); b.avispa(76, 1.5, 3);
      b.cangrejo(74); b.cangrejo(82);
      b.control(86);
      b.avispa(90, 6.8, 3); b.avispa(98, 6.4, 3);
      b.brote(102, 6); b.piso(103, 106, 3); b.caja(105, 0, 'pelota');
      b.hueco(111, 114); b.bombones(111, 6, 4);
      b.suelo(115, 171);
      b.cangrejo(120); b.avispa(126, 6.6, 3); b.cangrejo(132);
      b.caja(129, 5, 'pincel'); b.pista(134, '¡Pintá la pared con grieta!');
      for (let y = 5; y <= 8; y++) b.grieta(138, y, 1);
      b.duro(139, 4); b.duro(137, 4); b.duro(138, 4);
      b.bombones(140, 7, 3);
      b.escalera(150, 5, 1);
      b.meta(162);
    }},
    '3-3': { nombre: 'El río transparente', tema: 'rio', ancho: 168, armar(b) {
      b.suelo(0, 14);
      b.pista(1, 'El río transparente');
      b.caja(6, 5, 'pincel'); b.bombones(4, 7, 4);
      b.pista(9, 'Ojo: las pasarelas titilan');
      b.charco(15, 26);
      b.pasarelas(16, 18, 8, 0); b.pasarelas(20, 22, 8, 1); b.pasarelas(24, 25, 8, 0);
      b.bombones(17, 6, 1); b.bombones(21, 6, 1);
      b.pez(19); b.pez(23);
      b.suelo(27, 52);
      b.control(29);
      b.cangrejo(36); b.cangrejo(44);
      b.tableta(38, 5); b.caja(39, 5, 'gorro'); b.tableta(40, 5);
      b.avispa(47, 6.6, 3);
      b.charco(53, 70);
      b.pasarelas(54, 56, 8, 1); b.pasarelas(58, 59, 7, 0); b.duro(61, 9); b.duro(62, 9); b.pasarelas(64, 66, 7, 1); b.pasarelas(68, 69, 8, 0);
      b.pez(57); b.pez(60); b.pez(67);
      b.bombones(61, 7, 2);
      b.suelo(71, 104);
      b.control(73);
      b.cangrejo(80); b.avispa(86, 6.6, 3); b.cangrejo(92);
      b.boton(95, 0); b.color(98, 7, 0, 3); b.pelota(99, 5);
      b.charco(105, 124);
      b.pasarelas(106, 108, 8, 0); b.pasarelas(110, 111, 7, 1); b.pasarelas(113, 114, 6, 0); b.pasarelas(116, 117, 7, 1); b.pasarelas(119, 121, 8, 0); b.pasarelas(123, 124, 8, 1);
      b.pez(109); b.pez(115); b.pez(118); b.pez(122);
      b.bombones(113, 4, 2);
      b.suelo(125, 167);
      b.control(127);
      b.cangrejo(134); b.cangrejo(140);
      b.escalera(150, 5, 1);
      b.meta(160);
    }}
  });

  // ------------------------------------------------------------------
  //  MUNDO 4: ISLA DE LOS DINOSAURIOS AMABLES
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '4-1': { nombre: 'La selva de las huellas', tema: 'selva', ancho: 170, armar(b) {
      b.suelo(0, 50);
      b.pista(1, 'Juntá frutas de la selva');
      b.bombones(4, 7, 4);
      b.caja(9, 5, 'gorro'); b.tableta(10, 5); b.caja(11, 5, 'bombon');
      b.cangrejo(14);
      b.pista(16, '¡Es Tilo! Tocalo para subirte');
      b.tilo(19);
      b.pista(22, 'Con Tilo saltás más alto');
      for (let y = 4; y <= 8; y++) { b.duro(26, y); b.duro(27, y); }
      b.bombones(26, 2, 2);
      b.pista(30, 'Tilo aplasta las espinas');
      b.espinas(32, 36); b.bombones(32, 6, 5);
      b.pista(38, 'Pisá fuerte los troncos');
      b.tronco(42, null, 5); b.bombones(44, 7, 3);
      b.control(48);
      b.hueco(51, 54); b.bombones(51, 6, 4);
      b.suelo(55, 100);
      b.cangrejo(60); b.pista(61, 'Golpeá la caja: ¡cerbatana!');
      b.tableta(62, 5); b.caja(63, 5, 'cerbatana'); b.tableta(64, 5);
      b.cangrejo(68);
      b.espinas(72, 80); b.bombones(72, 5, 9);
      b.control(84);
      b.tronco(90, null, 5); b.bombones(91, 3, 3);
      b.cangrejo(95);
      b.hueco(101, 103); b.bombones(101, 6, 3);
      b.suelo(104, 169);
      b.cangrejo(110); b.cangrejo(118);
      b.tableta(114, 5); b.caja(115, 5, 'pelota'); b.tableta(116, 5);
      b.cangrejo(126); b.espinas(130, 133);
      b.tronco(140, null, 3);
      b.escalera(146, 4, 1);
      b.meta(160);
    }},
    '4-2': { nombre: 'El valle de los saltos', tema: 'valle', ancho: 172, armar(b) {
      b.suelo(0, 30);
      b.pista(1, 'El valle de los saltos');
      b.tilo(5);
      b.caja(8, 5, 'cerbatana'); b.bombones(7, 7, 3);
      b.pista(10, '¡El géiser te lanza arriba!');
      b.geiser(13);
      b.piso(15, 30, 3); b.bombones(16, 1, 8);
      for (let y = 4; y <= 8; y++) b.duro(24, y);
      b.cangrejo(19);
      b.suelo(31, 40);
      b.control(33);
      b.pista(36, 'Saltá cuando cierran la boca');
      b.charco(41, 52);
      b.saurio(42); b.saurio(46); b.saurio(50);
      b.bombones(44, 6, 1); b.bombones(48, 6, 1);
      b.suelo(53, 84);
      b.control(55);
      b.cangrejo(60); b.ptero(70, 6.4); b.cangrejo(66);
      b.pista(71, 'Con Tilo, tocá la palanca');
      b.palanca(74, 'a'); b.compuerta(78, 4, 5, 'a');
      b.bombones(80, 7, 3);
      b.charco(85, 96);
      b.liana(87, 6); b.duro(90, 9); b.duro(91, 9); b.liana(94, 6);
      b.suelo(97, 120);
      b.control(99);
      b.geiser(104); b.bombones(104, 3, 1); b.bombones(103, 4, 3);
      b.ptero(108, 6.2); b.cangrejo(112); b.ptero(118, 5.8);
      b.charco(121, 133);
      b.saurio(122); b.saurio(126); b.saurio(130);
      b.suelo(134, 171);
      b.cangrejo(140); b.cangrejo(148);
      b.tableta(144, 5); b.caja(145, 5, 'gorro'); b.tableta(146, 5);
      b.meta(162);
    }},
    '4-3': { nombre: 'Las cavernas de fósiles', tema: 'caverna', ancho: 150, petardos: true, armar(b) {
      b.techo(0, 149);
      b.suelo(0, 149);
      b.pista(1, 'Caminá contra la tierra: ¡cavás!');
      b.blanda(7, 12, 5, 8); b.bombones(8, 7, 4);
      b.pista(13, 'Si cavás abajo de una roca, ¡se cae!');
      b.blanda(15, 19, 4, 8); b.roca(17, 6); b.bombones(15, 8, 2); b.bombones(18, 8, 2);
      b.cangrejo(23);
      b.pista(25, 'Abajo + B: ¡petardo!');
      for (let y = 4; y <= 8; y++) b.rocaDura(30, y);
      b.duro(30, 1); b.duro(30, 2); b.duro(30, 3);
      b.murci(36, 1); b.murci(44, 1);
      b.control(40);
      b.blanda(48, 56, 3, 8); b.roca(51, 5); b.roca(54, 4); b.bombones(48, 8, 9); b.pelota(52, 7);
      b.cangrejo(62); b.cangrejo(70);
      b.murci(66, 1);
      b.blanda(76, 86, 4, 8); b.roca(79, 6); b.roca(83, 5); b.bombones(77, 7, 9);
      b.control(92);
      for (let y = 4; y <= 8; y++) b.rocaDura(100, y);
      b.duro(100, 1); b.duro(100, 2); b.duro(100, 3);
      b.murci(106, 1); b.murci(114, 1);
      b.blanda(110, 116, 5, 8); b.bombones(111, 8, 5);
      b.cangrejo(122); b.cangrejo(128);
      b.meta(140);
    }},
    '4-4': { nombre: 'El cráter tranquilo', tema: 'crater', ancho: 172, armar(b) {
      b.suelo(0, 20);
      b.pista(1, 'El barro caliente es como el agua');
      b.tilo(4);
      b.caja(8, 5, 'cerbatana'); b.bombones(10, 7, 3);
      b.cangrejo(14);
      b.charco(21, 23); b.bombones(21, 6, 3);
      b.suelo(24, 51);
      b.pista(26, 'Abrí la válvula: el vapor te sube');
      b.valvula(28, 'v1'); b.vapor(31, 6, 'v1');
      b.piso(32, 42, 3); b.bombones(33, 1, 8);
      for (let y = 4; y <= 8; y++) b.duro(35, y);
      b.control(44);
      b.geiser(48); b.bombones(48, 3, 1);
      b.charco(52, 62);
      b.saurio(53); b.saurio(57); b.saurio(61);
      b.suelo(63, 90);
      b.control(65);
      b.blanda(70, 76, 5, 8); b.roca(73, 6); b.bombones(71, 7, 5);
      b.ptero(80, 6.3); b.cangrejo(84);
      b.charco(91, 102);
      b.liana(93, 6); b.duro(96, 9); b.liana(99, 6);
      b.suelo(103, 171);
      b.control(105);
      b.espinas(110, 114); b.bombones(110, 5, 5);
      b.tronco(120, null, 4);
      b.geiser(128); b.piso(130, 136, 3); b.bombones(130, 1, 6);
      b.cangrejo(140); b.ptero(146, 6.2); b.cangrejo(150);
      b.meta(162);
    }},
    '4-J': { nombre: 'Roco', tema: 'roco', ancho: 150, jefe: 'roco', montada: true, roca: 140, armar(b) {
      b.suelo(0, 149);
      b.tilo(2);
      for (let y = 1; y <= 8; y++) b.duro(149, y);
      b.pista(3, '¡Corré con Tilo! ¡Que no te alcance!');
      b.hueco(28, 30); b.bombones(28, 6, 3);
      b.espinas(40, 43);
      b.tronco(52, null, 2);
      b.geiser(60); b.piso(62, 66, 4); b.bombones(62, 2, 5);
      b.hueco(69, 71);
      b.control(76);
      b.espinas(86, 88);
      b.hueco(96, 98); b.bombones(96, 6, 3);
      b.tronco(108, null, 2);
      b.hueco(116, 118);
      b.espinas(124, 126);
      b.duro(140, 8); b.duro(141, 8); b.duro(140, 7); b.duro(141, 7);
    }}
  });

  // ------------------------------------------------------------------
  //  MUNDO 5: ISLA DE LOS GLOBOS
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '5-1': { nombre: 'El puerto suspendido', tema: 'puerto', ancho: 170, armar(b) {
      b.suelo(0, 40);
      b.pista(1, 'Juntá globitos de colores');
      b.bombones(4, 7, 4);
      b.caja(9, 5, 'gorro'); b.tableta(10, 5); b.caja(11, 5, 'bombon');
      b.cangrejo(14);
      b.pista(16, '¡Saltá en el trampolín!');
      b.trampolin(19);
      b.piso(21, 30, 3); b.bombones(22, 1, 6);
      for (let y = 4; y <= 8; y++) b.duro(26, y);
      b.pista(21, 'A justo al rebotar: ¡más alto!', 3);
      b.cangrejo(34);
      b.pista(37, 'Subite a las casitas');
      b.hueco(41, 56);
      b.casita(42, 6, 2, 5); b.casita(47, 5, 3, 6); b.casita(52, 6, 2, 5);
      b.bombones(45, 3, 1); b.bombones(50, 2, 1);
      b.suelo(57, 88);
      b.control(59);
      b.cangrejo(64);
      b.pista(66, 'Golpeá la caja: ¡burbujero!');
      b.tableta(68, 5); b.caja(69, 5, 'burbujero'); b.tableta(70, 5);
      b.cangrejo(74); b.cangrejo(80);
      b.trampolin(84); b.piso(82, 87, 2); b.pelota(85, 0);
      b.hueco(89, 104);
      b.casita(90, 5, 3, 6); b.casita(95, 6, 2, 5); b.casita(100, 4, 3, 6);
      b.bombones(93, 3, 1); b.bombones(98, 2, 1);
      b.suelo(105, 169);
      b.control(107);
      b.cangrejo(114); b.avispa(120, 6.5, 3); b.cangrejo(126);
      b.trampolin(132); b.piso(134, 140, 3); b.bombones(134, 1, 7);
      b.cangrejo(146);
      b.meta(160);
    }},
    '5-2': { nombre: 'Los jardines flotantes', tema: 'jardines', ancho: 182, armar(b) {
      b.suelo(0, 12);
      b.pista(1, 'Los jardines flotantes');
      b.bombo(9, 5);
      b.pista(6, 'A: subir con Bombo. Soltá: bajás');
      b.bombones(4, 7, 3);
      b.pista(14, '¡Cuidado con los pinches!');
      b.piso(18, 22, 7); b.pinches(20, 6, 1);
      b.bombones(16, 4, 4);
      b.columna(26, 3, 7);
      b.bombones(26, 5, 1);
      b.piso(30, 35, 5); b.control(31, 5); b.avispa(33, 2.5, 3);
      b.columna(40, 4, 7);
      b.bombones(40, 5, 1); b.bombones(40, 6, 1);
      b.avispa(46, 5, 4);
      b.columna(52, 6, 12); b.bombones(52, 8, 1);
      b.piso(56, 62, 8); b.pinches(59, 7, 1); b.bombones(56, 6, 2); b.bombones(61, 6, 2);
      b.columna(66, -2, 3); b.bombones(66, 2, 1);
      b.piso(70, 76, 6); b.control(72, 6); b.caja(74, 2, 'gorro');
      b.avispa(80, 3, 3); b.avispa(86, 7, 3);
      b.columna(84, 3, 6);
      b.bombones(84, 4, 1); b.bombones(84, 5, 1);
      b.columna(92, 5, 7);
      b.bombones(92, 6, 1);
      b.piso(96, 102, 4); b.pelota(99, 2); b.pinches(101, 3, 1);
      b.columna(106, -2, 4); b.bombones(106, 2, 1);
      b.piso(110, 116, 7); b.control(112, 7);
      b.avispa(120, 4, 3);
      b.columna(124, 4, 6);
      b.columna(130, 2, 5);
      b.columna(136, 5, 7);
      b.bombones(124, 5, 1); b.bombones(130, 3, 1); b.bombones(136, 6, 1);
      b.piso(140, 146, 5); b.control(142, 5);
      b.avispa(150, 4, 4); b.avispa(158, 6.5, 3);
      b.columna(154, 4, 12);
      b.suelo(166, 181);
      b.meta(175);
    }},
    '5-3': { nombre: 'El barrio de las cometas', tema: 'cometas', ancho: 176, armar(b) {
      b.suelo(0, 20);
      b.pista(1, 'Mirá los banderines: ¡el viento cambia!');
      b.vientoC(6, 20, 45);
      b.bombones(8, 7, 5);
      b.caja(12, 5, 'burbujero');
      b.cangrejo(17);
      b.pista(19, 'Subite a las cometas');
      b.hueco(21, 34);
      b.cometa(22, 6, 3, 6); b.cometa(28, 5, 3, 5);
      b.bombones(25, 3, 1); b.bombones(31, 2, 1);
      b.suelo(35, 70);
      b.control(37);
      b.pista(39, 'Arriba en la cuerda: ¡trepá!');
      b.cuerda(42, 2, 9); b.piso(43, 54, 2); b.bombones(44, 0, 9);
      b.cangrejo(48); b.avispa(58, 6.5, 3); b.cangrejo(64);
      b.hueco(71, 86); b.vientoC(71, 86, 35);
      b.cometa(72, 6, 2, 5); b.cometa(77, 5, 2, 6); b.cometa(82, 6, 2, 5);
      b.bombones(76, 3, 1); b.bombones(81, 2, 1);
      b.suelo(87, 130);
      b.control(89);
      b.vientoC(95, 112, 55); b.cangrejo(100); b.avispa(106, 6.4, 3);
      b.trampolin(114); b.piso(116, 122, 3); b.bombones(116, 1, 7);
      b.cuerda(125, 3, 9); b.piso(126, 129, 3); b.caja(128, 0, 'pelota');
      b.hueco(131, 142);
      b.cometa(132, 6, 2, 5); b.cometa(137, 5, 2, 6);
      b.suelo(143, 175);
      b.cangrejo(150); b.cangrejo(156);
      b.meta(166);
    }},
    '5-4': { nombre: 'La torre de los amarres', tema: 'torre5', ancho: 22, filas: 44, sube: [7, 10, 13], armar(b) {
      b.mapa([
        ".....................D",
        ".....................D",
        ".....................D",
        ".....................D",
        "........*.*.*........D",
        "...............M.....D",
        "#################....D",
        ".....................D",
        ".....................D",
        ".........P........t..D",
        "....#################D",
        ".....................D",
        ".....................D",
        "..D.......e......K...D",
        "#################....D",
        ".....................D",
        ".....................D",
        "..............P......D",
        "....#################D",
        ".....................D",
        ".....................D",
        "..t..K......e........D",
        "#################....D",
        ".....................D",
        "......*.*.*..........D",
        "..................D..D",
        "....#################D",
        ".....................D",
        ".....................D",
        "........e............D",
        "#################....D",
        ".....................D",
        ".....................D",
        "............P....K...D",
        "....#################D",
        ".....................D",
        ".....................D",
        "..t.......e..........D",
        "#################....D",
        ".....................D",
        "......*****..........D",
        "..S...............D..D",
        "#####################D",
        "#####################D"
      ]);
      b.pista(1, '¡La torre sube! No te quedes atrás', 42);
      b.pista(1, 'Atá los 3 amarres', 38);
      b.cuerda(19, 30, 34);
      b.casita(0, 26, 4, 6);
      b.cuerda(19, 14, 18);
      b.vientoC(4, 16, 30, 22);
      b.avispa(10, 31.5, 4); b.avispa(8, 11.5, 4);
    }},
    '5-J': { nombre: 'Inflón', tema: 'inflon', ancho: 20, jefe: 'inflon', armar(b) {
      b.suelo(0, 19);
      for (let y = 1; y <= 8; y++) { b.duro(0, y); b.duro(19, y); }
      b.piso(2, 7, 6); b.piso(12, 17, 6); b.piso(6, 13, 3);
    }}
  });

  // ------------------------------------------------------------------
  //  MUNDO 10: ISLA DE LAS NUBES (repaso de todo)
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '10-1': { nombre: 'El puerto del cielo', tema: 'cielo10', ancho: 236, armar(b) {
      b.suelo(0, 151);
      b.pista(1, '¿Te acordás? ¡Como en la primera isla!');
      b.caja(6, 5, 'pluma'); b.caja(8, 5); b.tableta(9, 5); b.caja(10, 5, 'gorro'); b.bombones(13, 6, 3);
      b.cangrejo(18); b.hueco(22, 24); b.piso(27, 31, 5); b.bombones(27, 3, 5); b.cangrejo(34); b.hueco(38, 40); b.cangrejo(44);
      b.control(48);
      b.pista(50, '¿Te acordás? ¡Barriles como en Tula!');
      b.piso(54, 66, 6); b.barriles(66, -1, 6); b.bombones(55, 4, 5); b.barriles(80, -1); b.piso(70, 74, 4); b.bombones(70, 2, 4); b.barriles(96, -1);
      b.control(100);
      b.pista(102, '¿Te acordás? Lianas sobre el vacío');
      b.hueco(106, 124); b.liana(109, 5); b.liana(114, 5); b.liana(119, 5); b.bombones(110, 3, 3);
      b.pista(126, '...y nubes con boca para saltar');
      b.hueco(128, 146); b.saurio(130, 7); b.saurio(135, 7); b.saurio(140, 7); b.bombones(131, 4, 3);
      b.control(149);
      b.pista(150, '¿Te acordás? ¡Volá con Bombo!');
      b.bombo(152, 6); b.bombones(156, 4, 3);
      b.columna(160, 3, 7); b.bombones(160, 5, 1); b.vientoC(164, 172, 50); b.columna(170, 4, 8); b.bombones(170, 6, 1);
      b.avispa(176, 4, 4); b.columna(182, 5, 7); b.bombones(182, 6, 1); b.columna(192, 2, 6); b.bombones(192, 4, 1);
      b.avispa(198, 6, 3); b.columna(206, 4, 8); b.bombones(206, 6, 1);
      b.suelo(214, 235); b.meta(224);
    }},
    '10-2': { nombre: 'Los talleres del viento', tema: 'taller10', ancho: 222, petardos: true, armar(b) {
      b.suelo(0, 221);
      b.pista(1, '¿Te acordás? Cables que vibran');
      b.caja(5, 5, 'pluma'); b.hueco(10, 33);
      b.cuerda(10, 7, 5, 1, 2.6); b.cuerda(16, 6, 5, -1, 2.8); b.cuerda(22, 7, 5, 1, 2.4); b.cuerda(28, 6, 5, -1, 2.7); b.bombones(16, 4, 3);
      b.control(36);
      b.pista(38, '¿Te acordás? Abajo + B: ¡petardo!');
      for (let y = 4; y <= 8; y++) { b.hielo(44, y); b.hielo(45, y); } b.animal(48, 7, 'constructor');
      b.pista(52, 'Caminá contra la nube blanda para cavar');
      b.blanda(56, 66, 6, 8); b.bombones(58, 7, 6); for (let y = 1; y <= 5; y++) b.duro(56, y); for (let y = 1; y <= 5; y++) b.duro(66, y);
      b.control(70); b.cangrejo(74);
      for (let y = 5; y <= 8; y++) b.hielo(80, y); b.blanda(82, 86, 7, 8); b.animal(88, 7, 'constructor');
      b.control(94);
      b.pista(96, '¿Te acordás? Escaleras y faroles');
      b.escaleraD(100, 9, 5, 1); b.piso(105, 116, 4); b.farol(108, 2); b.farol(113, 2); b.escaleraD(121, null, 5, -1);
      b.cangrejo(110, 4); b.hueco(103, 120); b.bombones(106, 2, 3);
      b.control(124); b.avispa(130, 3, 4);
      b.escaleraD(134, 9, 4, 1); b.piso(138, 146, 5); b.animal(144, 4, 'constructor'); b.farol(141, 3); b.escaleraD(150, null, 4, -1);
      b.hueco(137, 149);
      b.cangrejo(156); b.bombones(160, 6, 4); for (let y = 5; y <= 8; y++) b.hielo(166, y); b.cangrejo(172);
      b.meta(190);
    }},
    '10-4': { nombre: 'El faro de las diez puntas', tema: 'faro10', ancho: 40, filas: 100, baja: [10, 13, 16], corrMax: 86, armar(b) {
      b.suelo(0, 39);
      for (let y = 0; y < 98; y++) { b.duro(0, y); b.duro(39, y); }
      for (let y = 0; y < 89; y++) b.duro(21, y);
      for (let x = 22; x < 39; x++) b.duro(x, 88);
      for (let k = 0; k < 22; k++) {
        const r = 3 + k * 4;
        if (k % 2 === 0) b.piso(1, 14, r); else b.piso(7, 20, r);
        if (k % 3 === 1) b.bombones(k % 2 ? 9 : 4, r - 2, 4);
        if (k === 4 || k === 9 || k === 14 || k === 19) b.control(k % 2 ? 18 : 3, r);
        if (k % 4 === 2 || (k > 11 && k % 4 === 0)) b.cangrejo(10, r);
      }
      b.inicio(2, 3);
      b.pista(1, '¡Bajá rápido! La corriente oscura te sigue', 3);
      b.pista(2, 'La corriente no llega acá. ¡Escuchá!', 97);
      b.simon('f', [[4, 94, 0], [7, 94, 1], [10, 94, 2], [13, 94, 3]], [3, 4, 4], 'pared', 16);
      for (let y = 89; y <= 97; y++) b.duro(16, y);
      b.bombones(17, 96, 2);
      b.simon('g', [[20, 94, 0], [23, 94, 1], [26, 94, 2], [29, 94, 3]], [4, 5, 5], 'pared', 32);
      for (let y = 89; y <= 97; y++) b.duro(32, y);
      b.pista(33, '¡La brújula está cerca!', 97);
      b.meta(36);
    }},
    '10-J': { nombre: 'Nubarrón', tema: 'nubarron', ancho: 20, jefe: 'nubarron', armar(b) {
      b.suelo(0, 19);
      for (let y = 1; y <= 8; y++) { b.duro(0, y); b.duro(19, y); }
      b.piso(3, 6, 6); b.piso(13, 16, 6);
    }}
  });
  // ------------------------------------------------------------------
  //  MUNDO 9: ISLA DE CRISTAL
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '9-1': { nombre: 'La costa de los reflejos', tema: 'costa9', ancho: 180, armar(b) {
      b.suelo(0, 179);
      b.pista(1, 'Las de verdad tienen sombra abajo');
      b.caja(6, 5, 'bolsita'); b.bombones(9, 6, 3);
      b.piso(13, 15, 6, 2); b.falsa(18, 20, 6); b.bombones(18, 4, 3); b.piso(23, 25, 5, 2); b.bombones(23, 3, 3);
      b.cangrejo(30); b.falsa(34, 36, 5); b.piso(38, 40, 5, 2);
      b.pista(42, 'Al pisar un cangrejo, ¡se parte en dos!');
      b.cangrejo(46); b.caja(50, 5, 'gorro');
      b.hueco(55, 64); b.piso(55, 57, 7, 2); b.falsa(59, 60, 6); b.piso(59, 60, 5, 2); b.piso(62, 64, 7, 2); b.bombones(59, 3, 2);
      b.control(68); b.cangrejo(74);
      b.hueco(80, 92); b.falsa(80, 82, 7); b.piso(81, 83, 5, 2); b.piso(86, 88, 6, 2); b.falsa(86, 88, 4); b.piso(90, 92, 7, 2); b.bombones(86, 4, 3);
      b.cangrejo(98); b.cangrejo(104);
      b.control(110);
      b.hueco(114, 130); b.piso(114, 116, 7, 2); b.falsa(118, 120, 7); b.piso(118, 120, 5, 2); b.falsa(122, 124, 5); b.piso(122, 124, 7, 2); b.piso(126, 128, 6, 2); b.falsa(126, 128, 4);
      b.bombones(122, 5, 3); b.cangrejo(136); b.cangrejo(142); b.bombones(146, 6, 4);
      b.meta(160);
    }},
    '9-2': { nombre: 'Las cavernas transparentes', tema: 'cueva9', ancho: 224, armar(b) {
      b.suelo(0, 223); b.techo(0, 223);
      b.pista(1, 'Golpeá el espejo para girarlo');
      b.fuente(10, 5, 1, 0); b.espejo(16, 5, 1); b.receptor(16, 1, 'abre', 26);
      for (let y = 1; y <= 8; y++) b.duro(26, y);
      b.bombones(19, 7, 3);
      b.hueco(28, 31); b.derrite(28, 9, 4);
      b.pista(32, 'Ahora dos espejos');
      b.fuente(34, 2, 1, 0); b.espejo(40, 2, 0); b.espejo(40, 6, 0); b.receptor(48, 6, 'abre', 54);
      for (let y = 1; y <= 8; y++) b.duro(54, y);
      b.bombones(43, 8, 3);
      b.hueco(56, 60); b.derrite(56, 9, 5);
      b.pista(62, '¡Tres espejos! Pensá el camino');
      b.fuente(63, 2, 1, 0); b.espejo(69, 2, 0); b.espejo(69, 6, 0); b.espejo(78, 6, 1); b.receptor(78, 1, 'abre', 84);
      for (let y = 1; y <= 8; y++) b.duro(84, y);
      b.bombones(72, 8, 4);
      b.hueco(86, 92); b.derrite(86, 9, 7);
      b.pista(94, '¡La luz arma el puente!');
      b.fuente(95, 2, 1, 0); b.espejo(100, 2, 0); b.espejo(100, 6, 1); b.receptor(108, 6, 'puente', [[110, 9], [111, 9], [112, 9], [113, 9], [114, 9], [115, 9], [116, 9]]);
      b.hueco(110, 116); b.bombones(111, 7, 5);
      b.hueco(119, 123); b.derrite(119, 7, 2); b.derrite(122, 6, 2);
      b.pista(125, 'La luz da toda la vuelta');
      b.fuente(127, 6, 1, 0); b.espejo(132, 6, 1); b.espejo(132, 2, 1); b.espejo(140, 2, 0); b.receptor(140, 7, 'abre', 144);
      b.duro(137, 6); b.duro(138, 6);
      for (let y = 1; y <= 8; y++) b.duro(144, y);
      b.bombones(133, 8, 3);
      b.hueco(146, 152); b.derrite(146, 8, 2); b.derrite(149, 7, 2); b.derrite(152, 8, 1);
      b.pista(154, 'Otro puente de luz');
      b.fuente(155, 2, 1, 0); b.espejo(160, 2, 0); b.espejo(160, 6, 0); b.espejo(166, 6, 1); b.receptor(166, 1, 'puente', [[170, 9], [171, 9], [172, 9], [173, 9], [174, 9], [175, 9], [176, 9], [177, 9], [178, 9]]);
      b.hueco(170, 178); b.bombones(172, 6, 5);
      b.pista(181, '¡Dos luces, dos puertas!');
      b.fuente(183, 6, 1, 0); b.espejo(188, 6, 1); b.receptor(188, 1, 'abre', 192);
      for (let y = 1; y <= 8; y++) b.duro(192, y);
      b.fuente(194, 2, 1, 0); b.espejo(200, 2, 0); b.espejo(200, 6, 0); b.receptor(206, 6, 'abre', 210);
      for (let y = 1; y <= 8; y++) b.duro(210, y);
      b.bombones(212, 8, 4);
      b.meta(217);
    }},
    '9-3': { nombre: 'El lago de los espejos', tema: 'lago9', ancho: 170, armar(b) {
      b.suelo(0, 169);
      b.pista(1, 'B: tirá una piedrita al lago');
      b.caja(5, 5, 'bolsita'); b.bombones(8, 6, 3);
      b.charco(14, 30); b.piedras(16, 1); b.falsa(18, 18, 9); b.piedras(20, 1); b.piedras(23, 1); b.falsa(25, 25, 9); b.piedras(26, 1); b.piedras(28, 1); b.pez(22); b.pez(27);
      b.pista(12, 'Las ondas muestran las piedras de verdad');
      b.cangrejo(35); b.bombones(36, 6, 3);
      b.charco(42, 62); b.piedras(44, 1); b.falsa(46, 46, 9); b.piedras(47, 1); b.piedras(50, 1); b.falsa(52, 53, 9); b.piedras(53, 1); b.piedras(56, 1); b.falsa(58, 58, 9); b.piedras(59, 1); b.pez(48); b.pez(55);
      b.falsa(49, 51, 6); b.piso(55, 57, 6, 2); b.bombones(55, 4, 3);
      b.control(66); b.caja(70, 5, 'gorro');
      b.charco(76, 100); b.piedras(78, 2); b.falsa(81, 81, 9); b.piedras(83, 1); b.piedras(86, 1); b.falsa(88, 89, 9); b.piedras(90, 1); b.piedras(93, 1); b.falsa(95, 95, 9); b.piedras(96, 1); b.piedras(98, 1); b.pez(85); b.pez(92);
      b.control(104); b.cangrejo(110);
      b.charco(116, 140); b.piedras(118, 1); b.piedras(121, 1); b.falsa(123, 124, 9); b.piedras(125, 1); b.piedras(128, 1); b.falsa(130, 130, 9); b.piedras(131, 1); b.piedras(134, 1); b.piedras(137, 1); b.pez(124); b.pez(133);
      b.bombones(144, 6, 4);
      b.meta(156);
    }},
    '9-4': { nombre: 'La catedral de cristal', tema: 'cueva9', ancho: 200, armar(b) {
      b.suelo(0, 199); b.techo(0, 199);
      b.pista(1, '¡Mirá las sombras y no te quedes quieta!');
      b.caja(5, 5, 'bolsita');
      b.hueco(12, 40);
      b.derrite(12, 9, 3); b.piso(16, 18, 7, 2); b.falsa(20, 22, 7); b.derrite(20, 9, 3); b.piso(24, 26, 6, 2); b.falsa(28, 30, 6); b.derrite(28, 8, 3); b.piso(32, 34, 7, 2); b.derrite(36, 9, 5);
      b.bombones(24, 4, 3);
      b.control(44); b.cangrejo(48);
      b.pista(52, 'La fuente: tirá piedritas al agua');
      b.charco(56, 78); b.piedras(58, 1); b.falsa(60, 60, 9); b.piedras(61, 1); b.piedras(64, 1); b.falsa(66, 67, 9); b.piedras(68, 1); b.piedras(71, 1); b.falsa(73, 73, 9); b.piedras(74, 1); b.piedras(76, 1);
      b.control(82);
      b.pista(84, 'La torre: la luz arma los escalones');
      b.fuente(86, 3, 1, 0); b.espejo(91, 3, 0); b.receptor(91, 7, 'puente', [[96, 8], [97, 7], [98, 6], [99, 5]]);
      b.piso(100, 102, 5, 5); for (let y = 4; y <= 8; y++) { b.duro(103, y); b.duro(104, y); }
      b.bombones(100, 3, 3);
      b.fuente(105, 5, 1, 0); b.espejo(107, 5, 0); b.receptor(107, 8, 'puente', [[108, 9], [109, 9], [110, 9], [111, 9], [112, 9], [113, 9], [114, 9], [115, 9], [116, 9]]);
      b.hueco(108, 116); b.bombones(110, 7, 5);
      b.control(116); b.cangrejo(122); b.cangrejo(128);
      b.especial(140, 6);
      b.meta(150);
    }}
  });
  // ------------------------------------------------------------------
  //  MUNDO 8: ISLA TORTUGA
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '8-1': { nombre: 'El pueblo que se mueve', tema: 'pueblo8', ancho: 180, armar(b) {
      b.suelo(0, 179);
      b.pista(1, '¡Ojo! Tula se inclina y ruedan barriles');
      b.caja(6, 5, 'caracola'); b.bombones(9, 6, 3);
      b.cangrejo(16); b.barriles(30, -1);
      b.piso(22, 26, 6); b.bombones(22, 4, 5);
      b.cangrejo(36); b.caja(40, 5, 'gorro'); b.tableta(41, 5); b.caja(42, 5);
      b.hueco(47, 49); b.bombones(47, 6, 3);
      b.piso(54, 62, 5); b.barriles(62, -1, 5); b.bombones(55, 3, 4);
      b.control(66); b.cangrejo(72);
      b.barriles(92, -1); b.piso(78, 82, 6); b.piso(85, 89, 4); b.bombones(85, 2, 5);
      b.hueco(96, 99); b.cangrejo(104); b.barriles(118, -1);
      b.control(122);
      b.piso(126, 140, 5); b.barriles(140, -1, 5); b.bombones(127, 3, 6); b.cangrejo(132);
      b.hueco(145, 148); b.barriles(162, -1); b.cangrejo(155);
      b.meta(170);
    }},
    '8-2': { nombre: 'El caparazón de colinas', tema: 'colinas8', ancho: 200, armar(b) {
      b.suelo(0, 199);
      b.pista(1, 'En las bajadas: ¡abajo para el tobogán!');
      b.caja(5, 5, 'caracola');
      b.escalera(10, 4, 1); b.escalera(14, 4, -1); b.tobogan(14, 22, 1); b.cangrejo(21); b.cangrejo(24);
      b.animal(30, 7, 'nutria'); b.bombones(28, 6, 3);
      b.avispa(36, 3, 4);
      b.escalera(42, 5, 1); b.piso(47, 50, 4); b.escalera(51, 5, -1); b.tobogan(51, 60, 1); b.cangrejo(58); b.cangrejo(62);
      b.control(66); b.caja(70, 5, 'gorro');
      b.hueco(74, 76); b.animal(84, 7, 'pinguinito'); b.cangrejo(88);
      b.escalera(94, 3, 1); b.escalera(97, 3, -1); b.tobogan(97, 104, 1); b.cangrejo(103);
      b.escalera(108, 5, 1); b.escalera(113, 5, -1); b.tobogan(113, 124, 1); b.cangrejo(120); b.cangrejo(124);
      b.control(130); b.avispa(136, 3, 4); b.hueco(140, 143); b.bombones(140, 6, 4);
      b.escalera(150, 4, 1); b.escalera(154, 4, -1); b.tobogan(154, 164, 1); b.cangrejo(162); b.animal(170, 7, 'garza');
      b.meta(188);
    }},
    '8-3': { nombre: 'Las corrientes profundas', tema: 'mar8', ancho: 175, nado: true, armar(b) {
      b.suelo(0, 174);
      b.pista(1, 'A: ¡brazada! Si no apretás, te hundís');
      b.caja(5, 6, 'caracola'); b.bombones(8, 4, 4);
      for (let y = 1; y <= 5; y++) b.duro(16, y); b.bombones(16, 7, 1);
      b.medusa(22, 5, 2); b.bombones(24, 2, 3);
      for (let y = 4; y <= 8; y++) b.duro(28, y); b.especial(28, 2);
      b.pista(32, 'Las burbujas te empujan'); b.viento(34, 46, 70); b.bombones(36, 3, 8);
      b.pezglobo(52, 4, 4); b.medusa(58, 6, 2);
      for (let y = 1; y <= 4; y++) b.duro(62, y); for (let y = 7; y <= 8; y++) b.duro(62, y); b.especial(62, 5);
      b.control(66);
      b.viento(72, 84, -45); b.medusa(78, 3, 2); b.medusa(82, 6, 2); b.bombones(74, 5, 8);
      b.pezglobo(92, 6, 5);
      for (let x = 98; x <= 112; x++) { b.duro(x, 1); if (x % 4 === 0) b.duro(x, 2); }
      for (let x = 100; x <= 110; x += 5) b.duro(x, 8);
      b.especial(105, 7);
      b.control(116);
      b.viento(122, 140, 60); b.medusa(128, 4, 3); b.pezglobo(136, 2, 4); b.bombones(124, 6, 10);
      b.medusa(150, 5, 2);
      b.meta(162);
    }},
    '8-4': { nombre: 'El barco hundido', tema: 'mar8', ancho: 176, nado: true, armar(b) {
      b.suelo(0, 175); b.techo(0, 175);
      b.pista(1, '¡La bodega inundada! A: brazada');
      b.caja(5, 6, 'caracola'); b.bombones(8, 4, 4);
      for (let y = 1; y <= 5; y++) b.duro(16, y); b.bombones(16, 7, 1);
      b.medusa(22, 5, 2); b.especial(24, 2);
      for (let y = 4; y <= 8; y++) b.duro(30, y); b.bombones(30, 2, 1);
      b.pista(33, 'La corriente te lleva'); b.viento(34, 48, 65); b.bombones(36, 3, 8);
      b.pezglobo(52, 4, 4);
      for (let x = 56; x <= 60; x++) b.duro(x, 8); b.duro(58, 7); b.bombones(56, 5, 5);
      b.control(64);
      b.pista(67, 'Pasillo de los camarotes');
      for (let y = 1; y <= 4; y++) b.duro(70, y); for (let y = 5; y <= 8; y++) b.duro(75, y); for (let y = 1; y <= 4; y++) b.duro(80, y); for (let y = 5; y <= 8; y++) b.duro(85, y);
      b.bombones(72, 6, 2); b.bombones(77, 3, 2); b.bombones(82, 6, 2);
      b.medusa(90, 3, 2); b.medusa(94, 6, 2);
      b.viento(98, 112, -40); b.bombones(99, 6, 8); b.pezglobo(108, 3, 4);
      b.especial(113, 7);
      b.control(117);
      b.pista(119, 'La sala del tesoro');
      for (let x = 121; x <= 135; x++) b.duro(x, 1); for (let x = 123; x <= 133; x += 5) b.duro(x, 8);
      b.medusa(127, 4, 3); b.bombones(122, 5, 10);
      b.viento(139, 153, 70); b.pezglobo(147, 5, 4);
      b.especial(151, 2);
      b.pista(158, '¡Ahí está la caracola de Tula!');
      b.meta(166);
    }}
  });
  // ------------------------------------------------------------------
  //  MUNDO 7: ISLA MUSICAL
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '7-3': { nombre: 'El río de las melodías', tema: 'rio7', ancho: 170, armar(b) {
      b.suelo(0, 169);
      b.pista(1, '¡Escuchá y golpeá los bloques igual!');
      b.caja(6, 5, 'flautita'); b.bombones(9, 6, 3);
      b.simon('a', [[13, 5, 0], [15, 5, 1], [17, 5, 2]], [3, 3, 4], 'pared', 21);
      for (let y = 1; y <= 8; y++) b.duro(21, y);
      b.bombones(24, 7, 3); b.cangrejo(30); b.caja(33, 5, 'gorro'); b.cangrejo(38);
      b.pista(42, 'Esta melodía despierta el puente');
      b.simon('b', [[44, 5, 1], [46, 5, 3], [48, 5, 2]], [3, 4, 4], 'puente', [53, 63]);
      b.charco(53, 63); b.bombones(55, 6, 6);
      b.control(67); b.cangrejo(72); b.bombones(74, 6, 3);
      b.pista(77, '¡A la balsa! Saltá los troncos');
      b.charco(80, 130); b.balsa(80, 131); b.troncos(84, 124);
      for (let x = 86; x < 124; x += 9) b.bombones(x, 6, 2);
      b.control(134);
      b.simon('c', [[139, 5, 0], [141, 5, 1], [143, 5, 2], [145, 5, 3]], [4, 4, 5], 'pared', 149);
      for (let y = 1; y <= 8; y++) b.duro(149, y);
      b.bombones(152, 7, 3); b.cangrejo(155);
      b.meta(160);
    }},
    '7-4': { nombre: 'El anfiteatro silencioso', tema: 'anfi7', ancho: 196, armar(b) {
      b.suelo(0, 195);
      b.pista(1, 'Ojo: las cuerdas te empujan');
      b.caja(5, 5, 'flautita');
      b.hueco(10, 41);
      b.cuerda(10, 7, 6, 1, 2.6); b.bombones(12, 5, 2);
      b.cuerda(17, 5, 6, -1, 2.9); b.bombones(19, 3, 2);
      b.cuerda(24, 7, 6, 1, 2.4); b.bombones(26, 5, 2);
      b.cuerda(31, 6, 6, -1, 2.7); b.cuerda(37, 7, 4, 1, 3.0);
      b.control(44); b.cangrejo(47);
      b.pista(49, '¡Las plataformas bailan!');
      b.hueco(52, 77);
      b.compas(52, 7, -2, 0); b.compas(56, 7, -2, 1); b.compas(60, 6, -2, 0); b.compas(64, 7, -2, 1); b.compas(68, 6, -2, 0); b.compas(72, 7, -2, 1);
      b.bombones(57, 3, 2); b.bombones(65, 3, 2);
      b.control(80); b.avispa(84, 3, 4);
      b.pista(82, 'Tocá el ritmo para abrir');
      b.simon('t', [[85, 5, 0], [87, 5, 1], [89, 5, 2]], [3, 3, 4], 'pared', 93);
      for (let y = 1; y <= 8; y++) b.duro(93, y);
      b.caja(97, 5, 'gorro'); b.cangrejo(101);
      b.control(105);
      b.pista(107, 'La puerta de la melodía: ¡4 notas!');
      b.simon('p', [[110, 5, 0], [112, 5, 1], [114, 5, 2], [116, 5, 3]], [4, 4, 5], 'pared', 120);
      for (let y = 1; y <= 8; y++) b.duro(120, y);
      b.especial(124, 7); b.bombones(126, 7, 3);
      b.control(130); b.cangrejo(133);
      b.pista(136, '¡A la balsa hasta el árbol!');
      b.charco(139, 180); b.balsa(139, 181); b.troncos(143, 174);
      for (let x = 145; x < 174; x += 8) b.bombones(x, 6, 2);
      b.meta(186);
    }},
    '7-J': { nombre: 'Desafino', tema: 'desafino', ancho: 20, jefe: 'desafino', armar(b) {
      b.suelo(0, 19);
      for (let y = 1; y <= 8; y++) { b.duro(0, y); b.duro(19, y); }
      b.simon('jefe', [[4, 5, 0], [7, 5, 1], [12, 5, 2], [15, 5, 3]], [2, 2, 3], 'jefe');
    }}
  });
  // ------------------------------------------------------------------
  //  MUNDO 6: ISLA DE LAS ESTRELLAS CAÍDAS (siempre de noche)
  // ------------------------------------------------------------------
  Object.assign(NIVELES, {
    '6-1': { nombre: 'Lluvia de estrellas', tema: 'playa6', ancho: 140, lluvia: [5, 3, 1], armar(b) {
      b.suelo(0, 139);
      b.pista(1, 'Ponete abajo de las estrellas que caen');
      b.pista(8, 'Les sale un globo. ¡Juntalas!');
      b.caja(12, 5, 'varita'); b.tableta(13, 5); b.caja(14, 5, 'gorro');
      b.pista(16, 'Las que tocan el piso queman: saltalas');
      b.duro(24, 8); b.duro(25, 8);
      b.cangrejo(30);
      b.hueco(38, 40); b.bombones(38, 6, 3);
      b.control(44);
      b.duro(52, 8); b.duro(52, 7); b.cangrejo(58);
      b.tableta(64, 5); b.caja(65, 5, 'pelota'); b.tableta(66, 5);
      b.hueco(72, 74); b.bombones(72, 6, 3);
      b.control(80);
      b.cangrejo(88); b.duro(95, 8); b.duro(96, 8); b.duro(96, 7);
      b.hueco(104, 106);
      b.control(110);
      b.cangrejo(118);
      b.meta(130);
    }},
    '6-2': { nombre: 'El bosque en patineta', tema: 'bosque6', ancho: 700, patineta: [100, 110, 120], armar(b) {
      b.suelo(0, 699);
      b.pista(1, '¡En patineta! Juntá las estrellas');
      b.pista(8, 'A: ¡turbo!');
      for (let x = 14; x < 685; x += 16) b.luciernagas(x + (x % 3) * 3, 3 + (x % 4));
      b.meta(688);
    }},
    '6-4': { nombre: 'La montaña del cielo', tema: 'montana6', ancho: 300, armar(b) {
      b.suelo(0, 299); b.techo(0, 299);
      b.pista(1, 'Tocá la flecha: ¡caminás por el techo!');
      b.flecha(8, 7, true); b.bombones(10, 1, 4); b.flecha(16, 2, false);
      b.pista(18, 'Abajo del techo no hay huecos. ¡Probá!');
      b.flecha(22, 7, true);
      b.hueco(26, 32); b.especial(29, 1); b.bombones(26, 2, 2);
      b.flecha(34, 2, false);
      b.control(37);
      b.pista(39, 'Si el techo tiene huecos, ¡quedate abajo!');
      b.sinTecho(41, 46); b.cangrejo(44);
      b.farol6(48, 'x');
      b.flecha(50, 7, true); b.hueco(53, 58); b.flecha(60, 2, false);
      b.sinTecho(62, 66); b.bombones(62, 7, 4);
      b.flecha(68, 7, true); b.hueco(71, 77); b.especial(74, 1); b.flecha(79, 2, false);
      b.control(82);
      for (let y = 3; y <= 8; y++) b.duro(90, y);
      b.flecha(86, 7, true); b.flecha(94, 2, false);
      b.hueco(98, 99); b.especial(104, 8); b.cangrejo(108);
      b.farol6(112, 'y');
      b.sinTecho(116, 120); b.hueco(124, 128); b.flecha(121, 7, true); b.flecha(130, 2, false);
      // ---- segunda mitad: huecos arriba y abajo ----
      b.control(140);
      b.pista(142, '¡Ahora hay huecos arriba Y abajo!');
      b.flecha(145, 7, true); b.hueco(148, 153); b.bombones(148, 1, 3);
      b.flecha(155, 2, false); b.sinTecho(156, 161); b.bombones(157, 8, 3);
      b.flecha(161, 7, true); b.hueco(164, 169); b.bombones(165, 1, 3);
      b.flecha(171, 2, false);
      b.pista(172, 'Saltá y tocá la flecha en el aire');
      b.sinTecho(173, 176); b.hueco(176, 187); b.flecha(178, 4, true); b.bombones(180, 1, 3);
      b.sinTecho(186, 193); b.flecha(188, 5, false); b.bombones(191, 8, 2);
      b.control(196);
      b.flecha(202, 7, true); b.hueco(204, 209);
      b.flecha(210, 2, false); b.sinTecho(212, 217); b.bombones(212, 8, 3);
      b.hueco(220, 229); b.flecha(222, 4, true); b.bombones(223, 1, 3);
      b.sinTecho(228, 235); b.flecha(230, 5, false);
      b.control(240);
      b.pista(242, '¡Rapidito: arriba, abajo, arriba, abajo!');
      b.flecha(246, 7, true); b.hueco(248, 251);
      b.flecha(252, 2, false); b.sinTecho(254, 257);
      b.flecha(258, 7, true); b.hueco(260, 263);
      b.flecha(264, 2, false); b.sinTecho(266, 269); b.bombones(270, 8, 4);
      b.meta(285);
    }}
  });
  const TEMAS = {
    isla:  { bloques: 'bloques', cosas: ['bombon'], hud: 'bombon', cosa: 'Bombones', musica: 'nivel' },
    lago:  { bloques: 'bloques', cosas: ['gota'], hud: 'gota', cosa: 'Gotas', musica: 'nivel' },
    corazon: { bloques: 'bloques', cosas: ['bombon'], hud: 'bombon', cosa: 'Bombones', musica: 'jefe' },
    cueva: { bloques: 'bloquesCueva', cosas: ['h_manzanilla', 'h_menta', 'h_peperina', 'h_cedron'], hud: 'h_menta', cosa: 'Hierbas', musica: 'cueva' },
    helado: { bloques: 'bloquesHelado', cosas: ['bocha_f', 'bocha_m', 'bocha_v', 'bocha_c'], hud: 'bocha_f', cosa: 'Bochas', musica: 'helado', enemigo: 'gotita', esp: ['pinguinito', '¡Pingüinito rescatado!', 'Pingüinitos'] },
    cucuruchos: { bloques: 'bloquesHelado', cosas: ['cucurucho', 'bocha_m', 'bocha_f'], hud: 'cucurucho', cosa: 'Helados', musica: 'helado', enemigo: 'gotita' },
    montana: { bloques: 'bloquesHelado', cosas: ['bocha_v', 'bocha_c', 'bocha_m', 'bocha_f'], hud: 'bocha_c', cosa: 'Bochas', musica: 'helado', enemigo: 'gotita', esp: ['canal', '¡Canal abierto!', 'Canales'] },
    molino: { bloques: 'bloquesMolino', cosas: ['bocha_c', 'bocha_v'], hud: 'bocha_c', cosa: 'Bochas', musica: 'molino', enemigo: 'gotita', esp: ['palanca', '¡Palanca!', 'Palancas'] }
  };
  const PINTURA = ['gp_r', 'gp_a', 'gp_y', 'gp_v', 'gp_m'], PINCEL = ['pincel', 'pintura', '¡Pincel mágico! B: tirar pintura'];
  Object.assign(TEMAS, {
    arcoiris: { bloques: 'bloquesArcoiris', cosas: PINTURA, hud: 'gp_r', cosa: 'Pinturas', musica: 'arcoiris', enemigo: 'borron', volador: 'mariposa', arma: PINCEL },
    bosque: { bloques: 'bloquesArcoiris', cosas: PINTURA, hud: 'gp_v', cosa: 'Pinturas', musica: 'arcoiris', enemigo: 'borron', volador: 'mariposa', arma: PINCEL },
    rio: { bloques: 'bloquesArcoiris', cosas: PINTURA, hud: 'gp_a', cosa: 'Pinturas', musica: 'arcoiris', enemigo: 'borron', volador: 'mariposa', arma: PINCEL },
    monocromo: { bloques: 'bloquesArcoiris', cosas: PINTURA, hud: 'gp_r', cosa: 'Pinturas', musica: 'jefe', enemigo: 'borron', volador: 'mariposa', arma: PINCEL }
  });
  const FRUTAS = ['banana', 'uva', 'mango'], CERB = ['cerbatana', 'semilla', '¡Cerbatana de Iony! B: tirar semillas'];
  Object.assign(TEMAS, {
    selva: { bloques: 'bloquesDino', cosas: FRUTAS, hud: 'banana', cosa: 'Frutas', musica: 'selva', enemigo: 'escarabajo', volador: 'ptero', arma: CERB, final: 'nido' },
    valle: { bloques: 'bloquesDino', cosas: FRUTAS, hud: 'mango', cosa: 'Frutas', musica: 'selva', enemigo: 'escarabajo', volador: 'ptero', arma: CERB, final: 'nido' },
    caverna: { bloques: 'bloquesDino', cosas: ['fosil'], hud: 'fosil', cosa: 'Fósiles', musica: 'caverna', enemigo: 'escarabajo', volador: 'ptero', arma: CERB, final: 'nido' },
    crater: { bloques: 'bloquesDino', cosas: FRUTAS, hud: 'uva', cosa: 'Frutas', musica: 'selva', enemigo: 'escarabajo', volador: 'ptero', arma: CERB, final: 'nido', agua: ['#8a3a1a', '#c8642a', '#ffb070'] },
    roco: { bloques: 'bloquesDino', cosas: FRUTAS, hud: 'uva', cosa: 'Frutas', musica: 'jefe', enemigo: 'escarabajo', volador: 'ptero', arma: CERB, agua: ['#8a3a1a', '#c8642a', '#ffb070'] }
  });
  const GLOBITOS = ['gl_r', 'gl_a', 'gl_y', 'gl_v'], BURB = ['burbujero', 'burbuja', '¡Burbujero! B: tirar burbujas'];
  for (const k of ['puerto', 'jardines', 'cometas', 'torre5', 'inflon'])
    TEMAS[k] = { bloques: 'bloquesGlobos', cosas: GLOBITOS, hud: 'gl_r', cosa: 'Globitos', musica: k === 'inflon' ? 'jefe' : 'globos', enemigo: 'gaviota', volador: 'pajarito', arma: BURB, final: 'globo', saltan: true };
  TEMAS.torre5.esp = ['palanca', '¡Amarre atado!', 'Amarres'];
  const VARITA = ['varita', 'estrellita_chica', '¡Varita de Chispa! B: tirar chispitas'];
  for (const k of ['playa6', 'bosque6', 'montana6'])
    TEMAS[k] = { bloques: 'bloquesNoche', cosas: ['estrellita_chica'], hud: 'estrellita_chica', cosa: 'Estrellitas', musica: 'noche', enemigo: k === 'playa6' ? 'cangrejo' : 'escarabajo', volador: 'polilla', arma: VARITA, final: 'telescopio', noche: 0.62 };
  TEMAS.bosque6.esp = ['buho', '¡Animalito rescatado!', 'Animalitos'];
  TEMAS.montana6.esp = ['estrella_grande', '¡Estrella en su lugar!', 'Estrellas'];
  const FLAUTA = ['flautita', 'notita', '¡Flautita de Do! B: tirar notas'];
  for (const k of ['rio7', 'anfi7', 'desafino'])
    TEMAS[k] = { bloques: 'bloquesMusica', cosas: ['nota_r', 'nota_a', 'nota_y'], hud: 'nota_y', cosa: 'Notas', musica: k === 'desafino' ? 'jefe' : 'musical', enemigo: k === 'rio7' ? 'rana' : 'grillo', volador: 'carpintero', arma: FLAUTA, final: 'tambor', saltan: k === 'rio7' };
  TEMAS.anfi7.esp = ['nota_y', '¡La nota perdida!', 'Nota perdida'];
  const CARACOLA = ['caracola', 'perlita', '¡Caracola! B: tirar perlas'];
  for (const k of ['pueblo8', 'colinas8', 'mar8', 'faro8'])
    TEMAS[k] = { bloques: 'bloquesTortuga', cosas: ['perla', 'perla_rosa'], hud: 'perla', cosa: 'Perlas', musica: 'tortuga', enemigo: 'ermitano', volador: 'gaviota', arma: CARACOLA, final: 'caracola' };
  TEMAS.colinas8.esp = ['nutria', '¡Animalito a salvo!', 'Animalitos'];
  TEMAS.mar8.esp = ['piedra_ori', '¡Piedra de orientación!', 'Piedras'];
  TEMAS.faro8.esp = ['alga', '¡Alga limpia!', 'Algas'];
  const BOLSITA = ['bolsita', 'cristalito', '¡Bolsita de Prisma! B: tirar piedritas'];
  for (const k of ['costa9', 'cueva9', 'lago9'])
    TEMAS[k] = { bloques: 'bloquesCristal', cosas: ['gema_r', 'gema_a', 'gema_v'], hud: 'gema_a', cosa: 'Gemitas', musica: 'cristal', enemigo: 'cangrejo_c', volador: 'pajarito', arma: BOLSITA, final: 'prisma', sombras: true, parte: true };
  TEMAS.cueva9.esp = ['gema_r', '¡La campana!', 'Campana'];
  const PLUMA = ['pluma', 'plumita', '¡Pluma de Coco! B: tirar plumitas'];
  for (const k of ['cielo10', 'taller10', 'faro10', 'nubarron'])
    TEMAS[k] = { bloques: 'bloquesNubes', cosas: k === 'taller10' ? ['pluma_d', 'tornillo'] : ['pluma_d'], hud: 'pluma_d', cosa: 'Plumitas', musica: k === 'nubarron' ? 'jefe' : 'nubes', enemigo: 'nubecita', volador: 'gaviota', arma: PLUMA, final: 'brujula', noche: k === 'faro10' ? 0.4 : 0 };
  TEMAS.taller10.esp = ['constructor', '¡Constructor rescatado!', 'Constructores'];
  for (const k of ['isla', 'lago', 'cueva']) TEMAS[k].final = 'cofre';
  TEMAS.roco.final = 'nido';
  for (const k of ['helado', 'cucuruchos', 'montana', 'molino']) TEMAS[k].final = 'cucurucho';
  for (const k of ['arcoiris', 'bosque', 'rio']) TEMAS[k].final = 'pintura';
  for (const k in TEMAS) { if (!TEMAS[k].esp) TEMAS[k].esp = ['h_especial', '¡Hierba especial!', 'Especiales']; if (!TEMAS[k].arma) TEMAS[k].arma = ['guante', 'bolita', '¡Guante de nieve! B: tirar']; }
  const tema = () => TEMAS[L.def.tema || 'isla'];
  const TPETARDO = () => [2.4, 2.1, 1.8][SAVE.dif];
  const ESPEJO = im => !!(im && im.mira);   // los dibujos nuevos miran a la derecha: se dan vuelta al ir a la izquierda
  const RECTO = () => ['estrellita_chica', 'perlita', 'plumita'].includes(tema().arma[1]);

  function construir(id) {
    const def = NIVELES[id], w = def.ancho, rows = def.filas || ROWS, base = rows - 2;
    PISO = base * TS;
    const g = Array.from({ length: rows }, () => new Array(w).fill(0));
    const L = { id, def, w, g, rows, base, cajas: {}, bombones: [], cangrejos: [], caracoles: [], especiales: [], agua: [], lagos: [], lianas: [], controles: [], pistas: [], meta: null, items: [], bumps: [], piezas: [],
      derrite: {}, color: [0, 0, 0], compuertas: {}, caen: [], faroles6: [], ocultas: {}, luciernagas: [], flechas: [], trampos: [], bombo: null, palancas: [], rocas: [], geiseres: [], pteros: [], murcis: [], vapores: [], valvulas: [], tilo: null, botones: [], brotes: [], peces: [], vientos: [], avispas: [], munecos: [], balas: [], tiros: [], petardos: [], cubos: [], escaleras: [], faroles: [], plats: [], simones: {}, troncosR: [], zonasT: [], barSpawn: [], barriles: [], tobos: [], zonasNado: [], bichos: [], burbus: [], espejos: {}, fuentes: [], receptores: {}, ondas: [], rayos: [] };
    let nCosa = 0;
    const F = y => (y == null ? base : y);
    const b = {
      suelo(a, z, y) { for (let x = a; x <= z; x++) for (let yy = F(y); yy < (y == null ? rows : F(y) + 2); yy++) g[yy][x] = 1; },
      piso(a, z, y, v) { for (let x = a; x <= z; x++) g[y][x] = v || 1; },     // una fila de bloques (plataformas)
      tableta(x, y) { g[y][x] = 2; },
      caja(x, y, c) { g[y][x] = 3; L.cajas[x + ',' + y] = c || 'bombon'; },
      duro(x, y) { g[y][x] = 5; },
      resbala(a, z, y) { for (let x = a; x <= z; x++) { g[F(y)][x] = 7; if (y == null) g[base + 1][x] = 1; } },
      hielo(x, y) { g[y][x] = 8; },                 // hielo duro: solo lo rompe un petardo
      derrite(x, y, n) { for (let i = 0; i < (n || 1); i++) g[y][x + i] = 9; },
      cubo(x, y) { g[F(y) - (y == null ? 1 : 0)][x] = 10; },
      escalera(x, alto, dir) { for (let i = 0; i < alto; i++) { const h = dir > 0 ? i + 1 : alto - i; for (let k = 0; k < h; k++) g[base - 1 - k][x + i] = 5; } },
      bombones(x, y, n) { for (let i = 0; i < n; i++) L.bombones.push({ x: (x + i) * TS + 8, y: y * TS + 8, ok: false, v: 1, ph: Math.random() * 6, ic: nCosa++ }); },
      techo(a, z) { for (let x = a; x <= z; x++) g[0][x] = 6; },
      charco(a, z) { for (let x = a; x <= z; x++) for (let y = base; y < rows; y++) g[y][x] = 0; L.agua.push([a, z]); },
      lago(a, z) { for (let x = a; x <= z; x++) for (let y = base; y < rows; y++) g[y][x] = 0; L.lagos.push([a, z]); },
      hueco(a, z) { for (let x = a; x <= z; x++) for (let y = base; y < rows; y++) g[y][x] = 0; },
      liana(x, largo) { L.lianas.push({ ax: x * TS + 8, ay: 14, len: largo * TS + 8, ph: x * 0.7, amp: 0.55, w: 1.9 * [0.72, 1, 1.1][SAVE.dif] }); },
      especial(x, y) { L.especiales.push({ x: x * TS + 8, y: y * TS + 8, ok: false }); },
      caracol(x, y) { L.caracoles.push({ x: x * TS + 1, y: F(y) * TS - 10, w: 14, h: 10, vx: 0, vy: 0, dir: -1, est: 'camina', t: 0, gracia: 0, vivo: true, anim: 0 }); },
      pelota(x, y) { L.bombones.push({ x: x * TS + 8, y: y * TS + 8, ok: false, v: 5, ph: 0, pelota: true }); },
      cangrejo(x, y) { L.cangrejos.push({ x: x * TS + 1, y: F(y) * TS - 11, w: 14, h: 11, vx: 0, vy: 0, dir: -1, vivo: true, aplastado: 0, volteado: false, anim: Math.random() * 3 }); },
      avispa(x, y, ancho) { L.avispas.push({ x0: x * TS, y0: y * TS, x: x * TS, y: y * TS, w: 12, h: 10, ancho: (ancho || 3) * TS, t: Math.random() * 6, vivo: true, cae: 0 }); },
      muneco(x, y) { L.munecos.push({ x: x * TS + 1, y: F(y) * TS - 18, w: 14, h: 18, t: 1 + Math.random(), vivo: true, tira: 0 }); },
      farol6(x, id, y) { L.faroles6.push({ x: x * TS + 8, y: F(y) * TS, id, on: false }); },
      oculta(a, z, y, id) { L.ocultas[id] = L.ocultas[id] || []; for (let x = a; x <= z; x++) { g[y][x] = 23; L.ocultas[id].push([x, y]); } },
      luciernagas(x, y) { L.luciernagas.push({ x0: x * TS + 8, y0: y * TS, x: 0, y: 0, ph: x * 0.7 }); },
      flecha(x, y, arriba) { L.flechas.push({ x: x * TS + 8, y: y * TS + 8, arriba }); },
      animal(x, y, im) { L.especiales.push({ x: x * TS + 8, y: y * TS + 8, ok: false, img: im }); },
      sinTecho(a, z) { for (let x = a; x <= z; x++) g[0][x] = 0; },
      trampolin(x, y) { L.trampos.push({ x: x * TS, y: F(y) * TS, t: 0 }); },
      casita(x, y, dy, per) { L.plats.push({ casa: true, bx: x * TS, by: y * TS, x: x * TS, y: y * TS, w: 32, h: 8, dx: 0, dy: (dy || 0) * TS, per: per || 5, ph: x * 0.37 }); },
      cometa(x, y, dx, per) { L.plats.push({ cometa: true, onda: true, bx: x * TS, by: y * TS, x: x * TS, y: y * TS, w: 32, h: 8, dx: (dx || 0) * TS, dy: 0, per: per || 6, ph: x * 0.29 }); },
      bombo(x, y) { L.bombo = { x: x * TS, y: y * TS, y0: y * TS, est: 'espera' }; },
      cuerda(x, ytop, ybot) { L.brotes.push({ x: x * TS + 8, yb: ybot * TS, alto: (ybot - ytop) * TS, h: (ybot - ytop) * TS, crece: true, cuerda: true }); },
      vientoC(a, z, f, y) { L.vientos.push({ a: a * TS, z: (z + 1) * TS, f, cambia: true, yb: F(y) * TS }); },
      columna(x, a, z) { const e = [2, 1, 0][SAVE.dif]; a -= e; z += e; for (let y = 0; y < rows; y++) if (y < a || y > z) g[y][x] = 18; },
      pinches(x, y, n) { for (let i = 0; i < (n || 1); i++) g[y][x + i] = 18; },
      tilo(x, y) { L.tilo = { x: x * TS, y: F(y) * TS - 16, w: 14, h: 16, vx: 0, vy: 0, est: 'espera', t: 0, dir: 1, x0: x * TS }; },
      tronco(x, y, n) { for (let i = 0; i < (n || 1); i++) g[F(y) - 1 - i][x] = 17; },
      espinas(a, z, y) { for (let x = a; x <= z; x++) g[F(y) - 1][x] = 18; },
      compuerta(x, y, alto, id) { L.compuertas[id] = L.compuertas[id] || []; for (let j = 0; j < alto; j++) { g[y + j][x] = 19; L.compuertas[id].push([x, y + j]); } },
      palanca(x, id, y) { L.palancas.push({ x: x * TS + 8, y: F(y) * TS, id, ok: false }); },
      blanda(a, z, y0, y1) { for (let x = a; x <= z; x++) for (let y = y0; y <= y1; y++) g[y][x] = 20; },
      roca(x, y) { g[y][x] = 21; L.rocas.push({ tx: x, ty: y, est: 'quieta', t: 0 }); },
      rocaDura(x, y) { g[y][x] = 8; },
      geiser(x, y) { L.geiseres.push({ x: x * TS + 8, yb: F(y) * TS, ph: x * 0.53, fase: 'nada' }); },
      saurio(x, y) { L.plats.push({ saurio: true, bx: x * TS, by: F(y) * TS - 4, x: x * TS, y: F(y) * TS - 4, w: 30, h: 8, dx: 0, dy: 0, per: 4, ph: x * 0.41, mx: 0, my: 0, activo: true }); },
      ptero(x, y) { L.pteros.push({ x0: x * TS, x: x * TS, y0: y * TS, y: y * TS, w: 14, h: 8, vivo: true, act: false, cae: 0 }); },
      murci(x, y) { L.murcis.push({ x: x * TS + 2, y: y * TS, y0: y * TS, w: 12, h: 8, vivo: true, est: 'duerme', t: 0, cae: 0 }); },
      vapor(x, alto, id, on, y) { L.vapores.push({ x: x * TS + 8, yb: F(y) * TS, alto: alto * TS, id, on: !!on }); },
      valvula(x, id, y) { L.valvulas.push({ x: x * TS + 8, y: F(y) * TS, id, on: false }); },
      boton(x, c, y) { L.botones.push({ x: x * TS, y: F(y) * TS, c, ap: 0 }); },
      color(x, y, c, n, alto) { for (let i = 0; i < (n || 1); i++) for (let j = 0; j < (alto || 1); j++) g[y + j][x + i] = 11 + c; },
      grieta(x, y, alto) { for (let j = 0; j < (alto || 1); j++) g[y - j][x] = 14; },
      pasarelas(a, z, y, k) { for (let x = a; x <= z; x++) g[y][x] = 15 + k; },
      brote(x, alto, y) { L.brotes.push({ x: x * TS + 8, yb: F(y) * TS, alto: alto * TS, h: 0, crece: false }); },
      pez(x, y) { L.peces.push({ x0: x * TS, x: x * TS, y: 0, yb: F(y) * TS + 6, w: 12, h: 10, t: x * 0.37, dir: x % 2 ? 1 : -1, vivo: true, muerto: 0, vy: 0 }); },
      viento(a, z, f) { L.vientos.push({ a: a * TS, z: (z + 1) * TS, f }); },
      escaleraD(x, y, n, dir) { L.escaleras.push({ x0: x * TS + (dir > 0 ? 0 : 16), y0: F(y) * TS, n, dir }); },   // escalera diagonal (Castlevania)
      farol(x, y) { L.faroles.push({ x: x * TS + 8, y: y * TS + 2, ok: false }); },
      simon(id, bl, largo, abre, extra) { L.simones[id] = { id, bl: bl.map(([x, y, c]) => ({ tx: x, ty: y, c, luz: 0 })), largo: largo[SAVE.dif], abre, extra, seq: [], i: 0, est: 'dormido', t: 0, k: -1 }; for (const [x, y] of bl) g[y][x] = 25; },
      inicio(x, y) { L.inicio = { x: x * TS, y: y * TS }; },
      falsa(a, z, y) { for (let x = a; x <= z; x++) g[F(y)][x] = 26; },
      piedras(x, n, y) { for (let i = 0; i < (n || 1); i++) g[F(y)][x + i] = 31; },
      espejo(x, y, o) { g[y][x] = 28; L.espejos[x + ',' + y] = o || 0; },
      fuente(x, y, dx, dy) { g[y][x] = 29; L.fuentes.push({ tx: x, ty: y, dir: [dx, dy] }); },
      receptor(x, y, accion, extra) { g[y][x] = 30; L.receptores[x + ',' + y] = { accion, extra, ok: false }; },
      barriles(x, dir, y) { L.barSpawn.push({ x: x * TS, y: F(y) * TS, dir: dir || -1, t: 0.5 }); },
      tobogan(a, z, dir) { L.tobos.push({ a: a * TS, z: (z + 1) * TS, dir: dir || 1 }); },
      zonaNado(a, z, top) { L.zonasNado.push({ a: a * TS, z: (z + 1) * TS, top: top * TS }); },
      medusa(x, y, amp) { L.bichos.push({ tipo: 'medusa', x: x * TS, y: y * TS, y0: y * TS, amp: amp || 2, t: Math.random() * 6, vivo: true }); },
      pezglobo(x, y, ancho) { L.bichos.push({ tipo: 'pez', x: x * TS, y: y * TS, x0: x * TS, ancho: ancho || 3, dir: -1, t: Math.random() * 4, vivo: true }); },
      balsa(x0, x1) { L.plats.push({ balsa: true, bx: x0 * TS, by: PISO - 2, x: x0 * TS, y: PISO - 2, w: 40, h: 8, dx: 0, dy: 0, per: 1, ph: 0, fin: x1 * TS - 40, mx: 0, my: 0, va: false }); },
      troncos(a, z) { L.zonasT.push({ a: a * TS, z: z * TS }); },
      cuerda(x, y, largo, dir, cada) { L.plats.push({ cuerda: true, bx: x * TS, by: y * TS + 4, x: x * TS, y: y * TS + 4, w: largo * TS, h: 4, dx: 0, dy: 0, per: 1, ph: 0, mx: 0, my: 0, dir, cada: cada * [1.15, 1, 0.85][SAVE.dif], vt: 0.6 + Math.random(), vibs: [] }); },
      compas(x, y, dy, fase) { L.plats.push({ compas: true, bx: x * TS, by: y * TS, x: x * TS, y: y * TS, w: 32, h: 8, dx: 0, dy: dy * TS, per: [2.2, 1.9, 1.6][SAVE.dif], ph: fase * Math.PI }); },
      plataforma(x, y, dx, dy, per) { L.plats.push({ bx: x * TS, by: y * TS, x: x * TS, y: y * TS, w: 32, h: 8, dx: (dx || 0) * TS, dy: (dy || 0) * TS, per: per || 4, ph: x * 0.37 }); },
      control(x, y) { L.controles.push({ x: x * TS + 8, y: F(y) * TS, ok: false }); },
      pista(x, t, y) { L.pistas.push({ x: x * TS, t, ok: false, y: y == null ? null : y * TS }); },
      mapa(lineas) {
        lineas.forEach((fila, y) => [...fila].forEach((ch, x) => {
          const v = { '#': 1, '=': 7, 'H': 8, 'o': 9, 'C': 10, 'T': 2, 'D': 5 }[ch];
          if (v) g[y][x] = v;
          else if (ch === '?') b.caja(x, y, 'bombon'); else if (ch === 'g') b.caja(x, y, 'gorro'); else if (ch === 'u') b.caja(x, y, 'guante');
          else if (ch === '*') b.bombones(x, y, 1); else if (ch === 'P') b.especial(x, y);
          else if (ch === 'e') b.cangrejo(x, y + 1); else if (ch === 'm') b.muneco(x, y + 1); else if (ch === 'a') b.avispa(x, y, 3);
          else if (ch === 'K') b.control(x, y + 1); else if (ch === 'M') b.meta(x, y + 1); else if (ch === 'f') b.farol(x, y);
          else if (ch === 't') b.trampolin(x, y + 1); else if (ch === 'S') L.inicio = { x: x * TS, y: (y + 1) * TS };
        }));
      },
      meta(x, y) { const f = F(y); L.meta = { x: x * TS + 7, piso: f * TS, top: (f - 8) * TS, flagY: (f - 8) * TS + 2 }; }
    };
    def.armar(b);
    L.total = L.bombones.reduce((s, o) => s + o.v, 0) + Object.values(L.cajas).filter(c => c === 'bombon').length;
    return L;
  }

  // ------------------------------------------------------------------
  //  FONDO de la Isla de Chocolate (dibujado una vez)
  // ------------------------------------------------------------------
  const capasTema = {}; let capas = null;
  function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function capa(fn) { const c = document.createElement('canvas'); c.width = 320; c.height = 176; const x = c.getContext('2d'); fn(x); return c; }
  function hacerFondo() {
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, '#8fd0f0'); gr.addColorStop(0.75, '#ffe4c4'); gr.addColorStop(1, '#ffd2a8');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      // degradé en franjas, más "de consola"
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    });
    const lejos = capa(x => {
      const r = rnd(7);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 4; i++) {
          const px = off + i * 80 + 40, h = 60 + Math.floor(r() * 35), base = 150;
          x.fillStyle = '#6e3b1f';
          x.beginPath(); x.moveTo(px - 62, base); x.lineTo(px - 6, base - h); x.lineTo(px + 6, base - h); x.lineTo(px + 62, base); x.closePath(); x.fill();
          x.fillStyle = '#5a2f17';
          x.beginPath(); x.moveTo(px + 6, base - h); x.lineTo(px + 62, base); x.lineTo(px + 20, base); x.closePath(); x.fill();
          // chocolate blanco en la punta, chorreando
          const ch = Math.floor(h * 0.32);
          x.fillStyle = '#fff1dc';
          x.beginPath(); x.moveTo(px - 6 - ch * 0.95, base - h + ch); x.lineTo(px - 6, base - h); x.lineTo(px + 6, base - h); x.lineTo(px + 6 + ch * 0.95, base - h + ch); x.closePath(); x.fill();
          for (let k = -2; k <= 2; k++) { const dl = 3 + Math.floor(r() * 7); x.fillRect(px + k * 6 - 1, base - h + ch - 1, 3, dl); }
        }
      }
      x.fillStyle = '#7e4626'; x.fillRect(0, 150, 320, 26);
    });
    const cerca = capa(x => {
      const r = rnd(42);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 5; i++) {
          const cx = off + i * 70 + 20, rad = 34 + Math.floor(r() * 16);
          x.fillStyle = '#9a5a32'; x.beginPath(); x.arc(cx, 176 + 6, rad + 10, Math.PI, 2 * Math.PI); x.fill();
          x.fillStyle = '#b8743f'; x.beginPath(); x.arc(cx, 176 + 6, rad + 10, Math.PI * 1.15, Math.PI * 1.45); x.lineTo(cx, 182); x.fill();
        }
        // palmeras de chocolate
        for (let i = 0; i < 3; i++) {
          const px = off + 40 + i * 110, py = 150;
          for (let k = 0; k < 9; k++) { x.fillStyle = k % 2 ? '#5a3418' : '#7a4a24'; x.fillRect(px + Math.round(k * 0.6), py - k * 5, 5, 5); }
          const tx = px + 6, ty = py - 45;
          x.fillStyle = '#3f8a57';
          for (const [dx, dy] of [[-14, 4], [14, 4], [-10, -4], [10, -4], [0, -8]]) {
            x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + dx * 0.6, ty + dy - 8, tx + dx, ty + dy + 6); x.lineTo(tx + dx * 0.8, ty + dy + 8); x.closePath(); x.fill();
          }
          x.fillStyle = '#5a3418'; x.fillRect(tx - 3, ty + 2, 4, 4); x.fillRect(tx + 1, ty + 3, 4, 4);
        }
      }
    });
    return { cielo, lejos, cerca };
  }
  function hacerFondoCueva(c) {
    c = c || { a: '#120e1c', b: '#241c34', c: '#2e2440', est: '#2f2742', col: '#2a2238', colL: '#332a45', mit: '#3a3150', mitL: '#4a4064', cris: ['#2f4a52', '#3b3358', '#30473a'] };
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, c.a); gr.addColorStop(0.6, c.b); gr.addColorStop(1, c.c);
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    });
    const lejos = capa(x => {
      const r = rnd(11);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 9; i++) { // estalactitas lejanas
          const px = off + i * 36 + Math.floor(r() * 20), h = 20 + Math.floor(r() * 40);
          x.fillStyle = c.est; x.beginPath(); x.moveTo(px - 10, 0); x.lineTo(px, h); x.lineTo(px + 10, 0); x.closePath(); x.fill();
        }
        for (let i = 0; i < 7; i++) { // columnas de piedra
          const px = off + i * 48 + Math.floor(r() * 16), w = 14 + Math.floor(r() * 10);
          x.fillStyle = c.col; x.fillRect(px, 0, w, 176);
          x.fillStyle = c.colL; x.fillRect(px, 0, 3, 176);
        }
        for (let i = 0; i < 10; i++) { // cristales que brillan
          const px = off + Math.floor(r() * 320), py = 60 + Math.floor(r() * 90);
          x.fillStyle = c.cris[i % 3];
          x.beginPath(); x.moveTo(px, py - 6); x.lineTo(px + 3, py); x.lineTo(px, py + 3); x.lineTo(px - 3, py); x.closePath(); x.fill();
        }
      }
    });
    const cerca = capa(x => {
      const r = rnd(5);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 6; i++) { // estalagmitas
          const px = off + i * 56 + Math.floor(r() * 20), h = 30 + Math.floor(r() * 40);
          x.fillStyle = c.mit; x.beginPath(); x.moveTo(px - 14, 176); x.lineTo(px - 2, 176 - h); x.lineTo(px + 2, 176 - h); x.lineTo(px + 14, 176); x.closePath(); x.fill();
          x.fillStyle = c.mitL; x.beginPath(); x.moveTo(px - 2, 176 - h); x.lineTo(px - 14, 176); x.lineTo(px - 8, 176); x.closePath(); x.fill();
        }
        for (let i = 0; i < 6; i++) { // plantas y hongos que brillan
          const px = off + 20 + i * 54 + Math.floor(r() * 10), py = 150;
          x.fillStyle = '#2c5a3c'; for (let k = 0; k < 4; k++) x.fillRect(px + k * 3, py - 6 - (k % 2) * 4, 2, 10 + (k % 2) * 4);
          x.fillStyle = '#3d6a64'; x.fillRect(px + 14, py - 4, 6, 3); x.fillStyle = '#4f7a72'; x.fillRect(px + 16, py - 1, 2, 5);
        }
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla de Helado ----
  function hacerFondoHelado(v) {
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176);
      if (v === 'molino') { gr.addColorStop(0, '#2a1a12'); gr.addColorStop(1, '#4a3020'); }
      else { gr.addColorStop(0, '#9fdcf5'); gr.addColorStop(0.7, '#e8f6ff'); gr.addColorStop(1, '#fde6f0'); }
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      if (v === 'molino') { // ventanas con luna
        for (const wx of [40, 200]) {
          x.fillStyle = '#1a1030'; x.fillRect(wx, 30, 60, 70); x.fillStyle = '#2a2050'; x.fillRect(wx + 4, 34, 52, 62);
          x.fillStyle = '#fff6d0'; x.beginPath(); x.arc(wx + 38, 52, 8, 0, 7); x.fill();
          x.fillStyle = '#5a3418'; x.fillRect(wx + 28, 30, 4, 70); x.fillRect(wx, 62, 60, 4);
        }
      }
    });
    const lejos = capa(x => {
      const r = rnd(v === 'montana' ? 21 : 13);
      if (v === 'molino') { // vigas y engranajes grandes del molino
        x.fillStyle = '#3a2214'; for (let i = 0; i < 5; i++) x.fillRect(i * 70 + 10, 0, 12, 176);
        x.fillStyle = '#4a2c18'; x.fillRect(0, 20, 320, 8); x.fillRect(0, 110, 320, 8);
        for (const [gx, gy, rr] of [[120, 70, 34], [270, 130, 26]]) {
          x.fillStyle = '#5a4030'; x.beginPath(); x.arc(gx, gy, rr, 0, 7); x.fill();
          for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; x.fillRect(gx + Math.cos(a) * rr - 4, gy + Math.sin(a) * rr - 4, 8, 8); }
          x.fillStyle = '#3a2214'; x.beginPath(); x.arc(gx, gy, rr * 0.45, 0, 7); x.fill();
        }
        return;
      }
      const cols = [['#f7b8cc', '#e88fae'], ['#bdeed2', '#8fd6b0'], ['#fff1d6', '#efd8aa'], ['#c79a72', '#a87850']];
      for (const off of [-320, 0, 320]) {
        const n = v === 'montana' ? 2 : 4;
        for (let i = 0; i < n; i++) {
          const px = off + i * (320 / n) + 40, h = (v === 'montana' ? 110 : 55) + Math.floor(r() * 30), base = 152, wd = v === 'montana' ? 110 : 60;
          const c = cols[(i + (off / 320 | 0) + 4) % 4];
          x.fillStyle = c[1]; x.beginPath(); x.moveTo(px - wd, base); x.lineTo(px, base - h); x.lineTo(px + wd, base); x.closePath(); x.fill();
          x.fillStyle = c[0]; x.beginPath(); x.moveTo(px - wd, base); x.lineTo(px, base - h); x.lineTo(px + 10, base); x.closePath(); x.fill();
          // nieve que chorrea
          const ch = Math.floor(h * 0.3); x.fillStyle = '#ffffff';
          x.beginPath(); x.moveTo(px - ch * wd / h, base - h + ch); x.lineTo(px, base - h); x.lineTo(px + ch * wd / h, base - h + ch); x.closePath(); x.fill();
          for (let k = -2; k <= 2; k++) x.fillRect(px + k * 6 - 1, base - h + ch - 1, 3, 3 + Math.floor(r() * 6));
        }
      }
      x.fillStyle = '#f2f8ff'; x.fillRect(0, 150, 320, 26);
    });
    const cerca = capa(x => {
      const r = rnd(9);
      if (v === 'molino') { x.fillStyle = '#2e1a0e'; for (let i = 0; i < 4; i++) x.fillRect(i * 90 + 50, 0, 6, 176); return; }
      for (const off of [-320, 0, 320]) {
        if (v === 'cucuruchos') { // árboles-cucurucho
          for (let i = 0; i < 5; i++) {
            const px = off + i * 66 + 20, py = 150, h = 40 + Math.floor(r() * 20);
            x.fillStyle = '#d6a05a'; x.beginPath(); x.moveTo(px - 9, py - h); x.lineTo(px + 9, py - h); x.lineTo(px, py + 10); x.closePath(); x.fill();
            x.fillStyle = '#aa7032'; for (let k = 0; k < 4; k++) x.fillRect(px - 7 + k * 4, py - h + 2, 1, h - 10);
            const c = ['#f7a8c0', '#a8e8c8', '#fff0d0', '#c08860'][i % 4];
            x.fillStyle = c; x.beginPath(); x.arc(px, py - h - 6, 13, 0, 7); x.fill();
            x.fillStyle = '#ffffff'; x.fillRect(px - 6, py - h - 13, 4, 3);
          }
        } else {
          for (let i = 0; i < 6; i++) { // montoncitos de nieve y bochas
            const cx = off + i * 56 + 20, rad = 22 + Math.floor(r() * 14);
            x.fillStyle = '#e4f1fb'; x.beginPath(); x.arc(cx, 186, rad + 10, Math.PI, 2 * Math.PI); x.fill();
            x.fillStyle = '#ffffff'; x.beginPath(); x.arc(cx - 6, 186, rad + 6, Math.PI * 1.1, Math.PI * 1.4); x.lineTo(cx, 186); x.fill();
          }
          for (let i = 0; i < 4; i++) { // pinitos helados
            const px = off + 30 + i * 84, py = 158;
            x.fillStyle = '#8fd6b0'; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(px - 12 + k * 3, py - k * 10); x.lineTo(px, py - 16 - k * 10); x.lineTo(px + 12 - k * 3, py - k * 10); x.closePath(); x.fill(); }
            x.fillStyle = '#ffffff'; x.fillRect(px - 2, py - 34, 4, 3);
          }
        }
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla Arcoíris: todo gris, con algunos rincones de color ----
  function hacerFondoArcoiris(v) {
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, '#b8bcc8'); gr.addColorStop(1, '#e4e4ea');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      // el arcoíris gris, con una sola franja que todavía tiene color
      const cols = ['#9a9aa6', '#a8a8b2', '#b4b4be', v === 'rio' ? '#7ac0f0' : '#a0a0aa', v === 'bosque' ? '#7ad08a' : '#acacb6', v === 'arcoiris' ? '#f07a8a' : '#9c9ca8'];
      cols.forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.arc(200, 170, 120 - i * 5, Math.PI, 2 * Math.PI); x.stroke(); });
    });
    const lejos = capa(x => {
      const r = rnd(v === 'bosque' ? 31 : 17);
      for (const off of [-320, 0, 320]) {
        if (v === 'arcoiris') { // casitas grises
          for (let i = 0; i < 6; i++) {
            const px = off + i * 56 + 6, w = 34 + Math.floor(r() * 12), h = 30 + Math.floor(r() * 26), base = 152;
            x.fillStyle = '#8c8c98'; x.fillRect(px, base - h, w, h);
            x.fillStyle = '#74747e'; x.beginPath(); x.moveTo(px - 4, base - h); x.lineTo(px + w / 2, base - h - 16); x.lineTo(px + w + 4, base - h); x.fill();
            x.fillStyle = i === 2 ? '#ffd86a' : '#a6a6b0'; x.fillRect(px + 6, base - h + 8, 8, 8); x.fillRect(px + w - 14, base - h + 8, 8, 8);
            x.fillStyle = i === 4 ? '#e86a7a' : '#6a6a74'; x.fillRect(px + w / 2 - 5, base - 16, 10, 16);
          }
        } else if (v === 'bosque') { // árboles grises
          for (let i = 0; i < 7; i++) {
            const px = off + i * 48 + 10, h = 60 + Math.floor(r() * 30), base = 156;
            x.fillStyle = '#6e6e78'; x.fillRect(px + 8, base - h + 20, 6, h - 20);
            x.fillStyle = i === 3 ? '#6fc07a' : '#9a9aa4'; x.beginPath(); x.arc(px + 11, base - h + 18, 20, 0, 7); x.fill();
            x.fillStyle = i === 3 ? '#8fe09a' : '#b0b0ba'; x.beginPath(); x.arc(px + 5, base - h + 12, 9, 0, 7); x.fill();
          }
        } else { // colinas y la torre gris a lo lejos
          for (let i = 0; i < 4; i++) { const cx = off + i * 90 + 30; x.fillStyle = '#a4a4ae'; x.beginPath(); x.arc(cx, 176, 70, Math.PI, 2 * Math.PI); x.fill(); }
          if (off === 0) { x.fillStyle = '#7a7a86'; x.fillRect(240, 40, 26, 112); x.fillStyle = '#6a6a74'; x.beginPath(); x.moveTo(234, 40); x.lineTo(253, 16); x.lineTo(272, 40); x.fill(); x.fillStyle = '#c8c8d0'; x.fillRect(250, 60, 6, 10); }
        }
      }
      x.fillStyle = '#9696a2'; x.fillRect(0, 152, 320, 24);
    });
    const cerca = capa(x => {
      const r = rnd(5);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 5; i++) { // matas y flores (algunas con color)
          const px = off + i * 66 + 14, py = 160;
          x.fillStyle = '#7e7e88'; x.beginPath(); x.arc(px, py + 8, 16, Math.PI, 2 * Math.PI); x.fill();
          const c = (i + (off / 320 | 0) + 3) % 5 === 0 ? ['#ff6b8a', '#ffd23f', '#6fb8ff'][i % 3] : '#c4c4cc';
          for (let k = 0; k < 3; k++) { x.fillStyle = '#5e5e68'; x.fillRect(px - 8 + k * 8, py - 10 - (k % 2) * 4, 1, 10); x.fillStyle = c; x.fillRect(px - 10 + k * 8, py - 13 - (k % 2) * 4, 4, 4); }
        }
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla de los Dinosaurios ----
  function hacerFondoDino(v) {
    const cueva = v === 'caverna';
    if (cueva) return hacerFondoCueva({ a: '#1a120c', b: '#2e2014', c: '#3a2a1a', est: '#3e2c1c', col: '#33241a', colL: '#4a3624', mit: '#4a3826', mitL: '#5e4834', cris: ['#6a5a40', '#5a4a3a', '#7a6a50'] });
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176);
      if (v === 'crater' || v === 'roco') { gr.addColorStop(0, '#5a3a4a'); gr.addColorStop(0.6, '#c06a4a'); gr.addColorStop(1, '#f0a060'); }
      else { gr.addColorStop(0, '#7ac8e8'); gr.addColorStop(1, '#e8f4c8'); }
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    });
    const lejos = capa(x => {
      const r = rnd(v === 'valle' ? 51 : 23);
      for (const off of [-320, 0, 320]) {
        if (v === 'crater' || v === 'roco') {
          x.fillStyle = '#6a3a2a'; x.beginPath(); x.moveTo(off - 20, 150); x.lineTo(off + 80, 40); x.lineTo(off + 140, 40); x.lineTo(off + 240, 150); x.fill();
          x.fillStyle = '#ff8a3a'; x.fillRect(off + 84, 36, 52, 6);
          for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(200,200,200,0.4)'; x.beginPath(); x.arc(off + 100 + i * 12, 26 - i * 8, 10 + i * 3, 0, 7); x.fill(); }
        } else {
          for (let i = 0; i < 4; i++) { const px = off + i * 80 + 40, h = 50 + Math.floor(r() * 40); x.fillStyle = v === 'valle' ? '#8a9a6a' : '#5a8a5a'; x.beginPath(); x.moveTo(px - 60, 150); x.lineTo(px, 150 - h); x.lineTo(px + 60, 150); x.fill(); }
          if (v === 'valle') for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(off + 50 + i * 100, 80, 4, 70); }
        }
      }
      x.fillStyle = (v === 'crater' || v === 'roco') ? '#5a2e1e' : '#4a7a4a'; x.fillRect(0, 150, 320, 26);
    });
    const cerca = capa(x => {
      const r = rnd(8);
      for (const off of [-320, 0, 320]) {
        if (v === 'crater' || v === 'roco') { for (let i = 0; i < 6; i++) { const px = off + i * 56; x.fillStyle = '#4a2a1a'; x.beginPath(); x.moveTo(px, 176); x.lineTo(px + 14, 150 - (i % 3) * 8); x.lineTo(px + 30, 176); x.fill(); } continue; }
        for (let i = 0; i < 4; i++) { // helechos gigantes y palmeras
          const px = off + i * 84 + 20, py = 160;
          x.fillStyle = '#5a3a1a'; x.fillRect(px, py - 50, 6, 50);
          x.fillStyle = '#2e7a3a';
          for (const [dx, dy] of [[-22, 6], [22, 6], [-16, -6], [16, -6], [0, -12]]) { x.beginPath(); x.moveTo(px + 3, py - 50); x.quadraticCurveTo(px + 3 + dx * 0.6, py - 58 + dy, px + 3 + dx, py - 44 + dy); x.lineTo(px + 3 + dx * 0.8, py - 42 + dy); x.closePath(); x.fill(); }
        }
        for (let i = 0; i < 6; i++) { const px = off + i * 56 + 10; x.fillStyle = '#3e8a46'; x.beginPath(); x.arc(px, 178, 18, Math.PI, 2 * Math.PI); x.fill(); }
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla de los Globos ----
  function hacerFondoGlobos(v) {
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176);
      if (v === 'inflon') { gr.addColorStop(0, '#5a6ab0'); gr.addColorStop(1, '#a0b8f0'); }
      else { gr.addColorStop(0, '#6ab8f8'); gr.addColorStop(1, '#d8eeff'); }
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    });
    const lejos = capa(x => {
      const r = rnd(v === 'cometas' ? 71 : 33), cols = ['#ff7a8a', '#ffd25a', '#6ab0ff', '#7ad08a', '#c08aff'];
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 5; i++) { // casitas colgando de globos, a lo lejos
          const px = off + i * 64 + 10 + Math.floor(r() * 14), py = 60 + Math.floor(r() * 60), c = cols[i % 5];
          x.globalAlpha = 0.55;
          x.strokeStyle = '#8a7a6a'; x.beginPath(); x.moveTo(px + 10, py); x.lineTo(px + 10, py - 26); x.stroke();
          x.fillStyle = c; x.beginPath(); x.arc(px + 10, py - 34, 10, 0, 7); x.fill();
          x.fillStyle = '#e8d8c0'; x.fillRect(px, py, 20, 14); x.fillStyle = c; x.beginPath(); x.moveTo(px - 3, py); x.lineTo(px + 10, py - 8); x.lineTo(px + 23, py); x.fill();
          x.globalAlpha = 1;
          if (v === 'cometas') { x.fillStyle = cols[(i + 2) % 5]; x.beginPath(); x.moveTo(px + 40, py - 20); x.lineTo(px + 46, py - 12); x.lineTo(px + 40, py - 4); x.lineTo(px + 34, py - 12); x.fill(); }
        }
      }
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 4; i++) { // nubes grandes abajo
        const cx = off + i * 90 + 30; x.fillStyle = '#ffffff'; x.beginPath(); x.arc(cx, 178, 34, Math.PI, 2 * Math.PI); x.fill(); x.beginPath(); x.arc(cx + 30, 182, 26, Math.PI, 2 * Math.PI); x.fill();
        x.fillStyle = '#e6f0ff'; x.fillRect(cx - 34, 172, 92, 4);
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla de las Nubes: arriba de todo ----
  function hacerFondoNubes(v) {
    const osc = v === 'faro10' || v === 'nubarron';
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, osc ? '#2a2a50' : '#5a9ae8'); gr.addColorStop(1, osc ? '#6a6a9a' : '#d8ecff');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
    });
    const lejos = capa(x => {
      const r = rnd(v.length * 11);
      for (const off of [-320, 0, 320]) for (let i = 0; i < 6; i++) {
        const px = off + i * 58 + Math.floor(r() * 20), py = 60 + Math.floor(r() * 70), c = osc ? '#4a4a7a' : '#ffffff';
        x.fillStyle = c; x.globalAlpha = 0.8; x.beginPath(); x.arc(px, py, 16, 0, 7); x.arc(px + 16, py - 6, 20, 0, 7); x.arc(px + 34, py, 15, 0, 7); x.fill(); x.globalAlpha = 1;
        if (v === 'taller10' && i % 2) { x.strokeStyle = '#8a6a4a'; x.lineWidth = 2; x.beginPath(); x.moveTo(px + 16, py - 26); x.lineTo(px + 16, py - 46); x.stroke(); x.fillStyle = '#e0c060'; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + T0 * 0; x.fillRect(px + 16 + Math.cos(a) * 6 - 2, py - 46 + Math.sin(a) * 6 - 2, 4, 4); } }
        if (v === 'cielo10' && i === 2 && off === 0) { x.fillStyle = '#e8d8c0'; x.fillRect(px + 6, py - 34, 20, 14); x.fillStyle = '#e86a6a'; x.beginPath(); x.moveTo(px + 3, py - 34); x.lineTo(px + 16, py - 44); x.lineTo(px + 29, py - 34); x.fill(); }
      }
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 7; i++) { const px = off + i * 48 + 10; x.fillStyle = osc ? '#3a3a60' : '#f0f6ff'; x.beginPath(); x.arc(px, 184, 22, Math.PI, 2 * Math.PI); x.fill(); }
    });
    return { cielo, lejos, cerca };
  }
  const T0 = 0;
  // ---- Isla de Cristal: todo brilla y refleja ----
  function hacerFondoCristal(v) {
    const cueva = v === 'cueva9';
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, cueva ? '#1a1430' : '#a8c8ff'); gr.addColorStop(1, cueva ? '#3a2a5a' : '#f0e8ff');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      const r = rnd(5); for (let i = 0; i < 40; i++) { x.fillStyle = cueva ? '#a080ff' : '#ffffff'; x.fillRect(Math.floor(r() * 320), Math.floor(r() * 120), 1, 1); }
    });
    const lejos = capa(x => {
      const r = rnd(v.length * 7 + 3);
      for (const off of [-320, 0, 320]) {
        for (let i = 0; i < 7; i++) {
          const px = off + i * 48 + Math.floor(r() * 18), h = 40 + Math.floor(r() * 60), c = cueva ? ['#4a3a7a', '#5a4a9a', '#3a2a6a'][i % 3] : ['#c8d8ff', '#e0d0ff', '#b8e8f8'][i % 3];
          x.fillStyle = c; x.beginPath(); x.moveTo(px, 160); x.lineTo(px + 10, 160 - h); x.lineTo(px + 20, 160); x.fill();
          x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.moveTo(px + 6, 158); x.lineTo(px + 10, 160 - h + 6); x.lineTo(px + 11, 158); x.fill();
        }
        if (v === 'lago9') { x.fillStyle = 'rgba(180,210,255,0.8)'; x.fillRect(off, 150, 320, 26); }
        if (cueva) for (let i = 0; i < 8; i++) { const px = off + i * 40 + 10; x.fillStyle = '#5a4a8a'; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + 8, 20 + (i % 3) * 10); x.lineTo(px + 16, 0); x.fill(); }
      }
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 6; i++) { const px = off + i * 56 + 20; x.fillStyle = cueva ? '#2a1a4a' : '#d8e0f8'; x.beginPath(); x.moveTo(px - 12, 176); x.lineTo(px, 150); x.lineTo(px + 12, 176); x.fill(); }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla Tortuga: todo arriba de un caparazón ----
  function hacerFondoTortuga(v) {
    const mar = v === 'mar8', tarde = v === 'faro8';
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176);
      gr.addColorStop(0, mar ? '#0a3a6a' : tarde ? '#ff9a6a' : '#7ac8f0'); gr.addColorStop(1, mar ? '#062040' : tarde ? '#ffe0a0' : '#d0f0ff');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      if (!mar) { x.fillStyle = tarde ? '#fff0c0' : '#fff8d0'; x.beginPath(); x.arc(tarde ? 230 : 60, tarde ? 110 : 34, 14, 0, 7); x.fill(); }
    });
    const lejos = capa(x => {
      const r = rnd(v.length * 13);
      for (const off of [-320, 0, 320]) {
        if (mar) {
          for (let i = 0; i < 6; i++) { const px = off + i * 58 + Math.floor(r() * 20); x.fillStyle = '#0e4a6a'; x.beginPath(); x.arc(px, 176, 26 + (i % 3) * 8, Math.PI, 2 * Math.PI); x.fill(); x.fillStyle = '#e07090'; x.fillRect(px - 8, 150, 3, 14); x.fillRect(px - 12, 154, 10, 3); }
          continue;
        }
        x.fillStyle = tarde ? '#d08060' : '#4a9ad0'; x.fillRect(off, 140, 320, 36);
        x.fillStyle = v === 'colinas8' ? '#6aa850' : '#7a9a50'; x.beginPath(); x.ellipse(off + 160, 150, 190, 46, 0, Math.PI, 2 * Math.PI); x.fill();
        if (v === 'pueblo8') for (let i = 0; i < 6; i++) { const px = off + 40 + i * 42, py = 124 + Math.abs(i - 2.5) * 6, c = ['#e86a6a', '#f0c050', '#6ab0e8', '#e8e0d0', '#a0d070', '#e890c0'][i];
          x.fillStyle = '#e8e0d0'; x.fillRect(px, py, 18, 14); x.fillStyle = c; x.beginPath(); x.moveTo(px - 3, py); x.lineTo(px + 9, py - 9); x.lineTo(px + 21, py); x.fill(); x.fillStyle = '#5a3a2a'; x.fillRect(px + 7, py + 6, 5, 8); }
        if (v === 'colinas8') for (let i = 0; i < 4; i++) { x.fillStyle = '#5aa8e0'; x.beginPath(); x.ellipse(off + 50 + i * 80, 142, 18, 4, 0, 0, 7); x.fill(); }
        if (tarde && off === 0) { x.fillStyle = '#e8e0d0'; x.fillRect(150, 56, 20, 80); x.fillStyle = '#d04040'; for (let k = 0; k < 4; k++) x.fillRect(150, 64 + k * 18, 20, 7); x.fillStyle = '#ffe080'; x.fillRect(152, 44, 16, 12); x.fillStyle = '#5a3a2a'; x.fillRect(146, 40, 28, 4); }
      }
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 7; i++) {
        const px = off + i * 48 + 10;
        if (mar) { x.strokeStyle = '#2a8a5a'; x.lineWidth = 3; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(px + Math.sin(k) * 4, 176 - k * 9); x.stroke(); }
        else { x.fillStyle = v === 'faro8' ? '#8a6040' : '#5a9a40'; x.beginPath(); x.arc(px, 182, 16, Math.PI, 2 * Math.PI); x.fill(); }
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla Musical: árboles con forma de instrumentos ----
  function hacerFondoMusical(v) {
    const tarde = v === 'anfi7' || v === 'desafino';
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, tarde ? '#5a3a8a' : '#6ec0f0'); gr.addColorStop(1, tarde ? '#ffb070' : '#d8f0ff');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      x.fillStyle = tarde ? '#ffe0a0' : '#fff8d0'; x.beginPath(); x.arc(250, 40, 14, 0, 7); x.fill();
    });
    const lejos = capa(x => {
      const r = rnd(v === 'rio7' ? 7 : 71);
      for (const off of [-320, 0, 320]) {
        x.fillStyle = tarde ? '#7a4a7a' : '#7ac08a'; x.beginPath(); x.moveTo(off, 150); for (let k = 0; k <= 320; k += 40) x.lineTo(off + k, 118 + Math.sin(k * 0.04 + 1) * 12); x.lineTo(off + 320, 176); x.lineTo(off, 176); x.fill();
        for (let i = 0; i < 5; i++) { // árboles-guitarra
          const px = off + i * 66 + 20 + Math.floor(r() * 16), py = 112 + Math.floor(r() * 10), c = tarde ? '#5a3050' : '#4a9a5a';
          x.fillStyle = '#6a4a2a'; x.fillRect(px + 9, py - 44, 3, 30);
          x.fillStyle = c; x.beginPath(); x.ellipse(px + 10, py - 4, 13, 11, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(px + 10, py - 20, 9, 8, 0, 0, 7); x.fill();
          x.fillStyle = 'rgba(0,0,0,0.25)'; x.beginPath(); x.arc(px + 10, py - 8, 3, 0, 7); x.fill();
          x.fillStyle = '#3a2a1a'; x.fillRect(px + 7, py - 48, 9, 5);
        }
      }
      if (v === 'rio7') { x.fillStyle = '#5aa0e0'; x.fillRect(0, 150, 320, 26); x.fillStyle = '#9ad0ff'; for (let k = 0; k < 320; k += 18) x.fillRect(k, 156 + (k % 3) * 5, 8, 1); }
      if (tarde) { x.fillStyle = 'rgba(60,30,60,0.6)'; for (let k = 0; k < 7; k++) x.fillRect(20 + k * 44, 130 - (k % 2) * 6, 30, 46); }
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 6; i++) {
        const px = off + i * 56 + 16; x.fillStyle = tarde ? '#4a2a4a' : '#3a8a4a'; x.beginPath(); x.arc(px, 180, 20, Math.PI, 2 * Math.PI); x.fill();
        x.fillStyle = '#28180f'; x.fillRect(px + 2, 166 - (i % 2) * 4, 3, 3); x.fillRect(px + 4, 158 - (i % 2) * 4, 1, 9);
      }
    });
    return { cielo, lejos, cerca };
  }
  // ---- Isla de las Estrellas: siempre de noche ----
  function hacerFondoNoche(v) {
    const cielo = capa(x => {
      const gr = x.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, '#0a0a24'); gr.addColorStop(1, '#2a2a5a');
      x.fillStyle = gr; x.fillRect(0, 0, 320, 176);
      for (let y = 0; y < 176; y += 4) { const d = x.getImageData(0, y, 1, 1).data; x.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; x.fillRect(0, y, 320, 4); }
      const r = rnd(99); for (let i = 0; i < 70; i++) { x.fillStyle = i % 7 ? '#c8c8ff' : '#ffffff'; x.fillRect(Math.floor(r() * 320), Math.floor(r() * 120), 1, 1); }
      x.fillStyle = '#fff8d8'; x.beginPath(); x.arc(260, 30, 12, 0, 7); x.fill(); x.fillStyle = '#0e0e2c'; x.beginPath(); x.arc(266, 26, 11, 0, 7); x.fill();
    });
    const lejos = capa(x => {
      const r = rnd(v === 'bosque6' ? 61 : 19);
      for (const off of [-320, 0, 320]) {
        if (v === 'bosque6') for (let i = 0; i < 8; i++) { const px = off + i * 42 + Math.floor(r() * 10), h = 70 + Math.floor(r() * 30); x.fillStyle = '#16183a'; x.fillRect(px + 8, 152 - h + 20, 5, h - 20); x.beginPath(); x.arc(px + 10, 152 - h + 16, 16, 0, 7); x.fill(); }
        else if (v === 'montana6') { x.fillStyle = '#1a1a40'; x.beginPath(); x.moveTo(off - 20, 160); x.lineTo(off + 120, 20); x.lineTo(off + 260, 160); x.fill(); }
        else { // mar y faro apagado a lo lejos
          x.fillStyle = '#141a40'; x.fillRect(off, 130, 320, 46);
          if (off === 0) { x.fillStyle = '#2a2a50'; x.fillRect(250, 70, 14, 62); x.fillStyle = '#3a3a60'; x.fillRect(247, 62, 20, 10); x.fillStyle = '#5a5a7a'; x.fillRect(252, 64, 10, 6); }
        }
      }
      x.fillStyle = '#12123a'; x.fillRect(0, 152, 320, 24);
    });
    const cerca = capa(x => {
      for (const off of [-320, 0, 320]) for (let i = 0; i < 6; i++) { const px = off + i * 56 + 10; x.fillStyle = '#0c0c26'; x.beginPath(); x.arc(px, 180, 22, Math.PI, 2 * Math.PI); x.fill(); }
    });
    return { cielo, lejos, cerca };
  }
  function prepararFondo(t) {
    if (!capasTema[t]) {
      if (t === 'cueva') capasTema[t] = hacerFondoCueva();
      else if (t === 'corazon') capasTema[t] = hacerFondoCueva({ a: '#1e0f08', b: '#3a1d0e', c: '#4a2614', est: '#4f2a14', col: '#3e2010', colL: '#5a3018', mit: '#5e3418', mitL: '#7a4524', cris: ['#6e3b1f', '#7e4626', '#5a2f17'] });
      else if (['helado', 'cucuruchos', 'montana', 'molino'].includes(t)) capasTema[t] = hacerFondoHelado(t);
      else if (['arcoiris', 'bosque', 'rio', 'monocromo'].includes(t)) capasTema[t] = hacerFondoArcoiris(t);
      else if (['selva', 'valle', 'caverna', 'crater', 'roco'].includes(t)) capasTema[t] = hacerFondoDino(t);
      else if (['puerto', 'jardines', 'cometas', 'torre5', 'inflon'].includes(t)) capasTema[t] = hacerFondoGlobos(t);
      else if (['playa6', 'bosque6', 'montana6'].includes(t)) capasTema[t] = hacerFondoNoche(t);
      else if (['rio7', 'anfi7', 'desafino', 'cuerdas7', 'tambores7'].includes(t)) capasTema[t] = hacerFondoMusical(t);
      else if (['pueblo8', 'colinas8', 'mar8', 'faro8'].includes(t)) capasTema[t] = hacerFondoTortuga(t);
      else if (['costa9', 'cueva9', 'lago9'].includes(t)) capasTema[t] = hacerFondoCristal(t);
      else if (['cielo10', 'taller10', 'faro10', 'nubarron'].includes(t)) capasTema[t] = hacerFondoNubes(t);
      else capasTema[t] = capasTema.isla || (capasTema.isla = hacerFondo());
    }
    capas = capasTema[t]; temaAct = t;
  }
  let temaAct = 'isla';
  const bgEspejo = {};
  function bgImg(t) {
    const im = IMG['bg_' + t]; if (!im) return null;
    if (!bgEspejo[t]) {
      const c = document.createElement('canvas'); c.width = 640; c.height = 180; const x = c.getContext('2d');
      x.drawImage(im, 0, 0, 320, 180); x.save(); x.translate(640, 0); x.scale(-1, 1); x.drawImage(im, 0, 0, 320, 180); x.restore();
      bgEspejo[t] = c;
    }
    return bgEspejo[t];
  }
  // fondo armado para usar en las historietas
  window.fondoTema = (t) => {
    prepararFondo(t);
    const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
    if (IMG['bg_' + t]) { x.drawImage(IMG['bg_' + t], 0, 0, 320, 180); return c; }
    x.drawImage(capas.cielo, 0, 4); x.drawImage(capas.cielo, 0, 0, 320, 4, 0, 0, 320, 4); x.drawImage(capas.lejos, 0, 4); x.drawImage(capas.cerca, 0, 4);
    if (t === 'lago') {
      x.fillStyle = '#6b3818'; x.fillRect(0, 138, 320, 42); x.fillStyle = '#8a4c24'; x.fillRect(0, 138, 320, 3);
      x.fillStyle = '#a5683c'; for (let k = 0; k < 320; k += 14) x.fillRect(k + (k % 28 ? 4 : 0), 146 + (k % 3) * 8, 7, 2);
    }
    return c;
  };
  const nubes = Array.from({ length: 5 }, (_, i) => ({ x: i * 90, y: 14 + (i * 23) % 50, s: 0.6 + (i % 3) * 0.25 }));
  function dibujarFondo(camX) {
    const bg = bgImg(temaAct);
    if (bg) { const o = Math.floor(camX * 0.3) % 640; ctx.drawImage(bg, -o, OY0); ctx.drawImage(bg, 640 - o, OY0); return; }
    ctx.drawImage(capas.cielo, 0, OY0);
    if (['isla', 'lago', 'helado', 'cucuruchos', 'montana', 'arcoiris', 'bosque', 'rio', 'selva', 'valle', 'puerto', 'jardines', 'cometas', 'torre5'].includes(L.def.tema || 'isla')) for (const n of nubes) {
      const x = ((n.x - camX * 0.08 - T * 4) % 420 + 420) % 420 - 50;
      ctx.fillStyle = '#fff6e6';
      ctx.fillRect(x, n.y + 4, 36 * n.s, 8 * n.s); ctx.fillRect(x + 6 * n.s, n.y, 20 * n.s, 6 * n.s); ctx.fillRect(x + 18 * n.s, n.y - 3, 12 * n.s, 6 * n.s);
    }
    const o1 = Math.floor(camX * 0.25) % 320, o2 = Math.floor(camX * 0.5) % 320;
    ctx.drawImage(capas.lejos, -o1, OY0); ctx.drawImage(capas.lejos, 320 - o1, OY0);
    ctx.drawImage(capas.cerca, -o2, OY0); ctx.drawImage(capas.cerca, 320 - o2, OY0);
  }

  // ------------------------------------------------------------------
  //  ESTADO
  // ------------------------------------------------------------------
  let L = null, P = null, camX = 0, st = 'jugar', stT = 0, pista = null, pistaT = 0, pausaSel = 0, cuenta = 0, pelotas = 0, especiales = 0, msg = null, msgT = 0;
  let respawn = null, B = null, intentos = 3;
  const D = () => DIF[SAVE.dif];
  // modo difícil: reloj por nivel (no en jefes ni en niveles que suben solos)
  const tiempoDe = L => Math.max(150, Math.min(360, Math.round((40 + L.w * 0.8 + Math.max(0, L.rows - 12) * 2.2) / 10) * 10));
  const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function nuevaCata(x, y, grande) {
    const h = grande ? 30 : 22;
    return { x, y: y - h, w: 10, h, vx: 0, vy: 0, face: 1, grande, suelo: false, coyote: 0, buf: 0, inv: 0, knock: 0, walk: 0, muerta: 0, vidas: 3, prevBottom: 0, liana: null, cool: 0, orilla: x, pegote: 0 };
  }

  function tile(tx, ty) { if (tx < 0) return 5; if (tx >= L.w || ty < 0 || ty >= L.rows) return 0; return L.g[ty][tx]; }
  function mover(e, dt, onHead) {
    e.choque = false;
    e.x += e.vx * dt;
    let y0 = Math.floor(e.y / TS), y1 = Math.floor((e.y + e.h - 0.01) / TS);
    if (e.vx > 0) { const tx = Math.floor((e.x + e.w - 0.01) / TS); for (let ty = y0; ty <= y1; ty++) if (SOLID(tile(tx, ty))) { e.x = tx * TS - e.w; e.vx = 0; e.choque = true; break; } }
    else if (e.vx < 0) { const tx = Math.floor(e.x / TS); for (let ty = y0; ty <= y1; ty++) if (SOLID(tile(tx, ty))) { e.x = (tx + 1) * TS; e.vx = 0; e.choque = true; break; } }
    e.y += e.vy * dt; e.suelo = false;
    const x0 = Math.floor(e.x / TS), x1 = Math.floor((e.x + e.w - 0.01) / TS);
    if (e.vy > 0) { const ty = Math.floor((e.y + e.h - 0.01) / TS); for (let tx = x0; tx <= x1; tx++) if (SOLID(tile(tx, ty))) { e.y = ty * TS - e.h; e.vy = 0; if (!e.alrev) e.suelo = true; break; } }
    else if (e.vy < 0) {
      const ty = Math.floor(e.y / TS);
      let hit = null;
      for (let tx = x0; tx <= x1; tx++) if (SOLID(tile(tx, ty))) {
        const cx = e.x + e.w / 2, d = Math.abs(tx * TS + 8 - cx);
        if (!hit || d < hit.d) hit = { tx, ty, d };
      }
      if (hit) { e.y = (hit.ty + 1) * TS; e.vy = 0; if (e.alrev) e.suelo = true; else if (onHead) onHead(hit.tx, hit.ty); }
    }
  }
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  // ------------------------------------------------------------------
  //  BLOQUES: golpe desde abajo
  // ------------------------------------------------------------------
  function golpe(tx, ty) {
    const v = L.g[ty][tx];
    if (v === 3) {
      const c = L.cajas[tx + ',' + ty];
      L.g[ty][tx] = 4; L.bumps.push({ tx, ty, t: 0 });
      if (c === 'bombon') { cuenta++; SFX.bombon(); L.items.push({ tipo: 'salta', x: tx * TS + 8, y: ty * TS - 4, vy: -180, t: 0 }); }
      else if (c === 'gorro') { SFX.sale(); L.items.push({ tipo: 'gorro', x: tx * TS + 2, y: ty * TS, w: 12, h: 5, vx: 0, vy: 0, t: 0, baseY: ty * TS }); }
      else if (['guante', 'pincel', 'cerbatana', 'burbujero', 'varita', 'flautita', 'caracola', 'bolsita', 'pluma'].includes(c)) { SFX.sale(); L.items.push({ tipo: 'guante', x: tx * TS + 2, y: ty * TS, w: 12, h: 10, vx: 0, vy: 0, t: 0, baseY: ty * TS }); }
      else if (c === 'pelota') { SFX.sale(); L.items.push({ tipo: 'pelota', x: tx * TS + 1, y: ty * TS, w: 14, h: 11, vx: 0, vy: 0, t: 0, baseY: ty * TS }); }
    } else if (v === 25) { golpeSimon(tx, ty); return;
    } else if (v === 28) { girarEspejo(tx, ty); return;
    } else if (v === 2) {
      if (P.grande) {
        L.g[ty][tx] = 0; SFX.romper(); if (L.alRomper) L.alRomper(tx, ty);
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 0], [1, 0]]) L.piezas.push({ x: tx * TS + 8, y: ty * TS + 8, vx: dx * 50, vy: -160 + dy * 60, t: 0 });
      } else { SFX.bump(); L.bumps.push({ tx, ty, t: 0 }); }
    } else SFX.bump();
    // un cangrejo parado arriba del bloque sale volando
    for (const c of L.cangrejos) if (c.vivo && !c.volteado && Math.abs(c.x + 7 - (tx * TS + 8)) < 14 && Math.abs(c.y + c.h - ty * TS) < 3) { c.volteado = true; c.vy = -200; SFX.pisar(); }
  }

  // ------------------------------------------------------------------
  //  CATA
  // ------------------------------------------------------------------
  function crecer() {
    if (P.grande) return;
    P.grande = true; P.y -= 8; P.h = altoCata(); SFX.gorro(); mensaje('¡Capitana Cata!');
  }
  function lastimar(srcX) {
    if (P.inv > 0 || P.muerta > 0 || st !== 'jugar') return;
    L.tocado = true;
    if (P.esc) P.esc = null;
    if (P.trepa) P.trepa = null;
    if (P.monta && L.tilo) { bajarDeTilo(srcX); P.inv = D().inv; SFX.pierdeGorro(); mensaje('¡Tilo se asustó! Alcanzalo'); return; }
    if (P.grande) {
      P.grande = false; P.y += 8; P.h = 22; P.inv = D().inv; SFX.pierdeGorro();
      L.items.push({ tipo: 'gorroVuela', x: P.x, y: P.y - 6, w: 12, h: 5, vx: (P.x + 5 < srcX ? -60 : 60), vy: -230, t: 0, vida: D().gorro });
      mensaje('¡Agarrá el gorro!');
    } else {
      P.vidas--; SFX.dolor(); P.inv = D().inv; P.knock = 0.25; P.vx = (P.x + 5 < srcX ? -110 : 110); P.vy = -200;
      if (P.vidas <= 0) { P.muerta = 1.2; mensaje('¡Otra vez! Vos podés'); }
    }
  }
  function perderVida() {
    L.tocado = true;
    if (SAVE.dif >= 2) {
      intentos--;
      if (intentos <= 0) { st = 'gameover'; stT = 0; stopSong(); window.tempoMul = 1; const t = now(); [523, 392, 330, 262].forEach((f, i) => tone(f, t + i * 0.22, 0.25, 'square', 0.07)); return; }
      L.reloj = 0;
    }
    revivir();
    if (SAVE.dif >= 2) mensaje(intentos === 1 ? '¡Última vida!' : 'Te quedan ' + intentos + ' vidas');
  }
  function registrarFin() {
    if (L.registrado) return; L.registrado = true;
    SAVE.estrellas = SAVE.estrellas || {}; SAVE.records = SAVE.records || {};
    L.estrella = !L.tocado; if (L.estrella) SAVE.estrellas[L.id] = true;
    const tt = Math.round(L.cron * 10) / 10, ant = SAVE.records[L.id];
    L.nuevoRecord = !ant || tt < ant; if (L.nuevoRecord) SAVE.records[L.id] = tt;
    L.tiempoFin = tt; window.tempoMul = 1;
    guardar();
  }
  function revivir() {
    const r = respawn;
    const vidas = P.vidas <= 0 ? 3 : P.vidas, grande = P.grande;
    const arma = P.guante;
    P = nuevaCata(r.x, r.y, grande); P.vidas = vidas; P.inv = 1.2; P.guante = arma;   // lo que dispara no se pierde nunca
    if (L.tilo && (L.tilo.conocido || L.def.montada)) { const ti = L.tilo; ti.x = r.x; ti.y = r.y - ti.h; ti.vx = 0; ti.vy = 0; ti.est = 'espera'; if (L.def.montada) montar(ti); }
    if (B && B.roco) B.x = P.x - 170;
    camY = Math.max(0, Math.min(P.y - 90, L.rows * TS - 176));
    camX = Math.max(0, Math.min(P.x - 120, L.w * TS - W));
    if (L.def.sube) { L.autoY = Math.max(0, Math.min(L.rows * TS - 176, P.y - 60)); L.autoEspera = 2.5; }
    if (L.def.baja) { L.corrY = P.y - 140; L.corrEspera = 2.5; }
    if (L.bombo && L.bombo.est === 'lleva') P.vuela = true;
  }
  function mensaje(t) { msg = t; msgT = 2.2; }

  // ------------------------------------------------------------------
  //  MUNDO 4: Tilo, troncos, tierra blanda, rocas que caen, etc.
  // ------------------------------------------------------------------
  const altoCata = () => (P.grande ? 30 : 22) + (P.monta ? 14 : 0);
  function montar(ti) {
    P.monta = true; const h = altoCata(); P.y -= h - P.h; P.h = h; ti.est = 'monta'; ti.conocido = true; SFX.gorro(); mensaje('¡Arriba de Tilo!');
  }
  function bajarDeTilo(srcX) {
    const ti = L.tilo; P.monta = false; const h = altoCata(); P.y += P.h - h; P.h = h;
    ti.est = 'huye'; ti.t = 2.2; ti.x = P.x - 3; ti.y = P.y + P.h - ti.h; ti.vx = (P.x + P.w / 2 < srcX ? -1 : 1) * 110; ti.vy = -150; ti.dir = Math.sign(ti.vx);
  }
  function romperTronco(tx, ty) {
    const pila = [[tx, ty]]; let n = 0;
    while (pila.length) { const [x, y] = pila.pop(); if (tile(x, y) !== 17) continue; L.g[y][x] = 0; n++;
      for (let i = 0; i < 3; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 140, vy: -140 - Math.random() * 80, t: 0, color: '#966438' });
      pila.push([x + 1, y], [x - 1, y], [x, y - 1], [x, y + 1]); }
    if (n) { SFX.romper(); if (P.monta) mensaje('¡Tilo pisó fuerte!'); }
  }
  function cavar(tx, ty) {
    if (tile(tx, ty) !== 20) return;
    L.g[ty][tx] = 0; SFX.bump();
    for (let i = 0; i < 4; i++) L.piezas.push({ x: tx * TS + 8, y: ty * TS + 8, vx: (Math.random() - .5) * 100, vy: -60 - Math.random() * 60, t: 0, color: '#dcb478' });
  }
  const pies = () => tile(Math.floor((P.x + P.w / 2) / TS), Math.floor((P.y + P.h + 1) / TS));
  function actualizarCata(dt) {
    if (P.muerta > 0) { P.muerta -= dt; if (P.muerta <= 0) perderVida(); return; }
    P.inv = Math.max(0, P.inv - dt); P.cool = Math.max(0, P.cool - dt); P.tiroT = Math.max(0, (P.tiroT || 0) - dt);
    if (L.frascos && gomera(dt)) { P.vx = 0; return; }
    // pegoteada en el lago de chocolate: vuelve a la orilla
    if (P.pegote > 0) {
      P.pegote -= dt; P.y = Math.min(P.y + 6 * dt, PISO + 4);
      if (P.pegote <= 0) { P.x = P.orilla; P.y = PISO - P.h; P.vx = 0; P.vy = 0; P.inv = 1; camX = Math.max(0, Math.min(P.x - 120, L.w * TS - W)); }
      return;
    }
    // en una escalera diagonal (como en Castlevania)
    if (P.esc) {
      const e = P.esc.e, largo = e.n * TS;
      const sube = (e.dir > 0 ? inp.right : inp.left) || inp.up, baja = (e.dir > 0 ? inp.left : inp.right) || inp.down;
      const v = 52 * dt;
      if (sube) P.esc.t += v; else if (baja) P.esc.t -= v;
      if (sube || baja) { P.walk += dt * 6; P.face = (sube ? e.dir : -e.dir); }
      const t = Math.max(0, Math.min(largo, P.esc.t));
      P.x = e.x0 + e.dir * t - P.w / 2; P.y = e.y0 - t - P.h; P.vx = 0; P.vy = 0; P.suelo = true;
      if (P.esc.t <= 0 || P.esc.t >= largo) { P.esc = null; P.cool = 0.25; }
      else if (inp.p.a) { P.esc = null; P.vy = -260; P.suelo = false; P.cool = 0.3; SFX.jump(); }
      return;
    }
    if (P.cool <= 0 && P.suelo && (inp.up || inp.down)) {
      const cx = P.x + P.w / 2, fy = P.y + P.h;
      for (const e of L.escaleras) {
        const tx = e.x0 + e.dir * e.n * TS, ty = e.y0 - e.n * TS;
        if (inp.up && Math.abs(cx - e.x0) < 9 && Math.abs(fy - e.y0) < 3) { P.esc = { e, t: 1 }; break; }
        if (inp.down && Math.abs(cx - tx) < 9 && Math.abs(fy - ty) < 3) { P.esc = { e, t: e.n * TS - 1 }; break; }
      }
      if (P.esc) return;
    }
    // trepada a una enredadera
    if (P.trepa) {
      const v = P.trepa, top = v.yb - v.h;
      if (inp.up) P.y -= 62 * dt; if (inp.down) P.y += 62 * dt;
      if (inp.up || inp.down) P.walk += dt * 6;
      P.x = v.x - P.w / 2; P.vx = 0; P.vy = 0; P.suelo = false;
      if (P.y < top - P.h + 6) P.y = top - P.h + 6;
      const dirT = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
      if (P.y + P.h >= v.yb) { P.y = v.yb - P.h; P.trepa = null; P.cool = 0.25; }
      else if (inp.p.a || (dirT && P.y + P.h <= top + 10)) { P.trepa = null; P.cool = 0.3; P.vy = inp.p.a ? -270 : -200; P.vx = dirT * 110; if (dirT) P.face = dirT; SFX.jump(); }
      return;
    }
    if (P.cool <= 0 && (inp.up || (inp.down && !P.suelo))) {
      for (const v of L.brotes) if (v.h > 12 && Math.abs(P.x + P.w / 2 - v.x) < 11 && P.y + P.h > v.yb - v.h + 4 && P.y < v.yb) { P.trepa = v; P.liana = null; SFX.move(); return; }
    }
    // colgada de una liana
    if (P.liana) {
      const li = P.liana.l, th = li.amp * Math.sin(li.w * T + li.ph);
      const px = li.ax + Math.sin(th) * P.liana.s, py = li.ay + Math.cos(th) * P.liana.s;
      P.x = px - P.w / 2; P.y = py - 6; P.vx = 0; P.vy = 0; P.suelo = false;
      const dth = li.amp * li.w * Math.cos(li.w * T + li.ph); if (Math.abs(dth) > 0.05) P.face = dth > 0 ? 1 : -1;
      if (inp.p.a) {
        const d = inp.left ? -1 : (inp.right ? 1 : 1);
        P.liana = null; P.cool = 0.35; P.vx = d * 140; P.vy = -270; P.face = d; P.knock = 0.25; SFX.jump();
      }
      return;
    }
    if (!P.suelo && P.cool <= 0) {
      const cx = P.x + P.w / 2, cy = P.y + 8;
      for (const li of L.lianas) {
        const th = li.amp * Math.sin(li.w * T + li.ph);
        for (let f = 0.3; f <= 1.0001; f += 0.05) {
          const px = li.ax + Math.sin(th) * li.len * f, py = li.ay + Math.cos(th) * li.len * f;
          if (Math.abs(cx - px) < 10 && Math.abs(cy - py) < 13) { P.liana = { l: li, s: li.len * f }; SFX.move(); break; }
        }
        if (P.liana) return;
      }
    }
    const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    const resbala = P.suelo && pies() === 7;
    if (P.knock > 0) P.knock -= dt;
    else {
      let a = dir ? (P.suelo ? 520 : 380) : (P.suelo ? 700 : 200);
      if (resbala) a = dir ? 170 : 55;          // en el hielo cuesta frenar
      if (L.def.patineta) a = dir ? 260 : 120;   // la patineta rueda y frena despacito
      const target = dir * RUN * (P.monta ? 1.12 : 1) * (P.nada ? 0.72 : 1) * (L.def.patineta ? (inp.a ? 2.2 : 1.35) : 1);
      P.vx = P.vx < target ? Math.min(P.vx + a * dt, target) : Math.max(P.vx - a * dt, target);
      if (dir) P.face = dir;
    }
    if (inp.p.a) P.buf = 0.15; else P.buf -= dt;
    P.coyote = P.suelo ? 0.1 : P.coyote - dt;
    P.nada = enNado();
    if (P.vuela || L.def.patineta || P.nada) P.buf = 0;
    if (P.nada && inp.p.a && P.muerta <= 0) { P.vy = -[150, 150, 140][SAVE.dif]; P.suelo = false; P.plat = null; tone(500, now(), 0.12, 'sine', 0.08, null, 900); }
    if (P.buf > 0 && P.coyote > 0) { P.vy = -JUMP * (P.monta ? 1.17 : 1) * (P.alrev ? -1 : 1); P.buf = 0; P.coyote = 0; P.suelo = false; P.plat = null; SFX.jump(); }
    if (P.alrev) P.vy = Math.max(P.vy - GRAV * dt, -MAXFALL);
    else if (P.nada) { P.vy = Math.min(P.vy + 260 * dt, 50); if (L.def.nado && P.y < 2) { P.y = 2; P.vy = Math.max(0, P.vy); } }
    else if (!P.vuela && !(P.desinfla > 0)) P.vy = Math.min(P.vy + GRAV * dt, MAXFALL);
    // ---- volar con Bombo (como Balloon Fight) ----
    if (P.vuela) {
      if (inp.a) P.vy = Math.max(P.vy - 1150 * dt, -125); else P.vy = Math.min(P.vy + 320 * dt, 55);
      if (P.y < 2) { P.y = 2; P.vy = Math.max(0, P.vy); }
      // pinches: si Bombo o Cata tocan pinches, Bombo se desinfla y vuelven al punto de control
      if (!(P.desinfla > 0)) {
        let pin = false;
        const arriba = [12, 18, 26][SAVE.dif], m = SAVE.dif < 2 ? 2 : 0;
        for (let ty = Math.floor((P.y - arriba) / TS); ty <= Math.floor((P.y + P.h - 3) / TS); ty++) for (let tx = Math.floor((P.x + m) / TS); tx <= Math.floor((P.x + P.w - 1 - m) / TS); tx++) if (tile(tx, ty) === 18) pin = true;
        if (pin) { P.desinfla = 1.4; SFX.pierdeGorro(); mensaje('¡Pssss! Bombo se desinfló'); }
      }
    }
    // viento: empuja a Cata (más en el aire)
    for (const v of L.vientos) if (P.x + P.w > v.a && P.x < v.z && soplando(v)) P.x += vientoF(v) * (P.suelo ? 0.55 : 1) * dt;
    // la llevan las plataformas que se mueven
    if (P.plat) { P.x += P.plat.mx; P.y += P.plat.my; }
    P.prevBottom = P.y + P.h;
    P.vyAntes = P.vy;
    mover(P, dt, golpe);
    pararEnPlataformas();
    // ---- Mundo 4: después de moverse ----
    const vyAntes = P.vyAntes || 0;
    // Tilo pisa fuerte: rompe troncos al caer encima
    if (P.monta && P.suelo && vyAntes > 160 && pies() === 17) romperTronco(Math.floor((P.x + P.w / 2) / TS), Math.floor((P.y + P.h + 1) / TS));
    // con el gorro, Cata rompe troncos empujándolos
    if (P.grande && P.choque) { const fx = Math.floor((P.face > 0 ? P.x + P.w + 1 : P.x - 1) / TS); for (let ty = Math.floor(P.y / TS); ty <= Math.floor((P.y + P.h - 1) / TS); ty++) if (tile(fx, ty) === 17) romperTronco(fx, ty); }
    // espinas: duelen, salvo arriba de Tilo, que las aplasta
    for (let ty = Math.floor((P.y + P.h - 6) / TS); ty <= Math.floor((P.y + P.h - 1) / TS); ty++)
      for (let tx = Math.floor(P.x / TS); tx <= Math.floor((P.x + P.w - 1) / TS); tx++) if (tile(tx, ty) === 18) {
        if (P.monta) { L.g[ty][tx] = 0; SFX.pisar(); for (let i = 0; i < 4; i++) L.piezas.push({ x: tx * TS + 8, y: ty * TS + 10, vx: (Math.random() - .5) * 80, vy: -80, t: 0, color: '#3c963c' }); }
        else lastimar(tx * TS + 8);
      }
    // cavar la tierra blanda caminando contra ella (o con abajo, para cavar hacia abajo)
    const dirC = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    let cava = null;
    if (dirC && P.choque) { const fx = Math.floor((dirC > 0 ? P.x + P.w + 1 : P.x - 1) / TS); for (let ty = Math.floor(P.y / TS); ty <= Math.floor((P.y + P.h - 1) / TS); ty++) if (tile(fx, ty) === 20) { cava = [fx, ty]; break; } }
    if (!cava && inp.down && P.suelo && pies() === 20) cava = [Math.floor((P.x + P.w / 2) / TS), Math.floor((P.y + P.h + 1) / TS)];
    if (cava) { P.cavaT = (P.cavaT || 0) + dt; if (P.cavaT > 0.14) { P.cavaT = 0; cavar(cava[0], cava[1]); } } else P.cavaT = 0;

    if (P.suelo && Math.abs(P.vx) > 8) P.walk += dt * Math.abs(P.vx) / 9; else if (P.suelo) P.walk = 0;
    if (P.x < camX) { P.x = camX; P.vx = Math.max(0, P.vx); }
    // empujar cubos de hielo
    const frente = Math.floor((dir > 0 ? P.x + P.w + 1 : P.x - 1) / TS), fila = Math.floor((P.y + P.h - 2) / TS);
    if (P.suelo && dir && tile(frente, fila) === 10 && Math.abs(P.vx) < 1) {
      P.empuje = (P.empuje || 0) + dt;
      if (P.empuje > 0.25 && tile(frente + dir, fila) === 0) { empujarCubo(frente, fila, dir); P.empuje = 0; }
    } else P.empuje = 0;
    // bloques de helado que se derriten cuando Cata se para arriba
    if (P.suelo) {
      const ty = Math.floor((P.y + P.h + 1) / TS);
      for (const tx of [Math.floor(P.x / TS), Math.floor((P.x + P.w - 0.01) / TS)]) if (tile(tx, ty) === 9) { const k = tx + ',' + ty; if (!L.derrite[k]) L.derrite[k] = { tx, ty, t: 0, fuera: 0 }; }
    }
    // disparo (B) y petardo (abajo + B)
    if (inp.p.b) {
      if (inp.down && L.def.petardos && P.suelo && !L.petardos.length) {
        L.petardos.push({ x: P.x + P.w / 2, y: P.y + P.h, t: 0 }); SFX.move();
      } else if (P.guante && L.tiros.length < 2 && P.tiroT <= 0) {
        const bu = tema().arma[1] === 'burbuja';
        L.tiros.push({ x: P.x + P.w / 2 + P.face * 6 - (bu ? 5 : 3), y: P.y + (bu ? 4 : 8), w: bu ? 10 : 6, h: bu ? 10 : 6, vx: P.face * (bu ? 190 : 170) * (RECTO() ? 1.4 : 1), vy: bu || RECTO() ? 0 : -40, t: 0, c: (L.nTiro = (L.nTiro || 0) + 1) % 5 }); P.tiroT = 0.22; SFX.tiro();
      }
    }
    const debajo = (x) => SOLID(tile(Math.floor(x / TS), Math.floor((P.y + P.h + 1) / TS)));
    if (P.suelo && !P.plat && debajo(P.x + 1) && debajo(P.x + P.w - 1)) P.orilla = P.x;
    const enLago = L.lagos.some(([a, z]) => P.x + P.w / 2 >= a * TS && P.x + P.w / 2 < (z + 1) * TS) && P.y + P.h > PISO + 10;
    if (enLago) {
      SFX.caer(); P.pegote = 1.2; P.vx = 0; P.vy = 0;
      for (let i = 0; i < 8; i++) L.piezas.push({ x: P.x + 5, y: PISO + 6, vx: (Math.random() - .5) * 100, vy: -100 - Math.random() * 60, t: 0 });
      mensaje('¡Pegoteada de chocolate!'); return;
    }
    // se cayó en un charco
    const enAgua = L.agua.some(([a, z]) => P.x + P.w / 2 >= a * TS && P.x + P.w / 2 < (z + 1) * TS) && P.y + P.h > PISO + 10;
    if (enAgua) {
      SFX.caer(); for (let i = 0; i < 10; i++) L.piezas.push({ x: P.x + 5, y: PISO + 6, vx: (Math.random() - .5) * 120, vy: -120 - Math.random() * 80, t: 0, gota: true });
      P.muerta = 1.0; P.y = 9999; mensaje('¡Splash! Probá otra vez'); return;
    }
    // se cayó en un hueco
    if (P.alrev && P.y + P.h < -12) { SFX.caer(); P.muerta = 1.0; P.alrev = false; P.y = 9999; mensaje('¡Uy! Probá otra vez'); }
    if (P.y > L.rows * TS + 10) { SFX.caer(); P.muerta = 1.0; P.y = 9999; mensaje('¡Uy! Probá otra vez'); }
  }
  function revelar(tx, ty) {
    const pila = [[tx, ty]]; let n = 0;
    while (pila.length) { const [x, y] = pila.pop(); if (tile(x, y) !== 14) continue; L.g[y][x] = 0; n++;
      for (let i = 0; i < 3; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 80, vy: -60 - Math.random() * 60, t: 0, chispa: true });
      pila.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
    if (n) { SFX.pelota(); mensaje('¡Pasadizo secreto!'); }
  }
  const soplando = v => v.cambia ? true : (T % 5) < 3;
  const vientoF = v => v.cambia ? v.f * (Math.floor(T / 4) % 2 ? -1 : 1) : v.f;      // ráfagas: 3 segundos sopla, 2 descansa
  function pararEnPlataformas() {
    P.plat = null;
    if (P.vy < 0) return;
    for (const p of L.plats) {
      if (p.activo === false) continue;
      if (P.x + P.w > p.x + 1 && P.x < p.x + p.w - 1 && P.prevBottom <= p.y + 3 && P.y + P.h >= p.y) {
        P.y = p.y - P.h; P.vy = 0; P.suelo = true; P.plat = p; return;
      }
    }
  }
  function empujarCubo(tx, ty, dir) {
    L.g[ty][tx] = 0; SFX.bump();
    L.cubos.push({ x: tx * TS, y: ty * TS, tx: tx + dir, ty, dir, t: 0 });
  }
  function explotar(pe) {
    if (P.muerta <= 0 && Math.abs(P.x + P.w / 2 - pe.x) < 30 && Math.abs(P.y + P.h / 2 - (pe.y - 8)) < 30) lastimar(pe.x);   // si te agarra la explosión, duele
    const cx = Math.floor(pe.x / TS), cy = Math.floor((pe.y - 4) / TS);
    SFX.romper(); SFX.boom();
    L.piezas.push({ x: pe.x, y: pe.y - 8, t: 0, boom: true, vx: 0, vy: 0 });
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, -1], [0, 1], [2, 0], [-2, 0], [0, -2], [0, 2], [1, -1], [-1, -1], [1, 1], [-1, 1]]) {
      const tx = cx + dx, ty = cy + dy, v = tile(tx, ty);
      L.piezas.push({ x: tx * TS + 8, y: ty * TS + 8, t: 0, boom: true, vx: 0, vy: 0 });
      if (v === 8 || v === 2) {
        L.g[ty][tx] = 0;
        for (const [ex, ey] of [[-1, -1], [1, -1], [-1, 0], [1, 0]]) L.piezas.push({ x: tx * TS + 8, y: ty * TS + 8, vx: ex * 60, vy: -150 + ey * 60, t: 0, hielo: true });
      }
      const caja = { x: tx * TS, y: ty * TS, w: TS, h: TS };
      for (const c of L.cangrejos) if (c.vivo && !c.volteado && overlap(c, caja)) { c.volteado = true; c.vy = -200; }
      for (const m of L.munecos) if (m.vivo && overlap(m, caja)) derretirMuneco(m);
    }
  }
  function derretirMuneco(m) {
    m.vivo = false; SFX.pisar();
    for (let i = 0; i < 8; i++) L.piezas.push({ x: m.x + 7, y: m.y + 8, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, t: 0, nieve: true });
  }

  // ------------------------------------------------------------------
  function actualizarCosas(dt) {
    // bombones
    for (const b of L.bombones) {
      if (b.ok || P.muerta > 0) continue;
      const r = b.pelota ? 7 : 6;
      const cx = Math.max(P.x, Math.min(b.x, P.x + P.w)), cy = Math.max(P.y, Math.min(b.y, P.y + P.h));
      if ((cx - b.x) ** 2 + (cy - b.y) ** 2 < r * r) {
        b.ok = true; if (b.pelota) { pelotas++; cuenta += 5; SFX.pelota(); mensaje('¡Pelota de chocolate! +5'); } else { cuenta++; SFX.bombon(); }
        for (let i = 0; i < 5; i++) L.piezas.push({ x: b.x, y: b.y, vx: (Math.random() - .5) * 80, vy: -60 - Math.random() * 60, t: 0, chispa: true });
      }
    }
    // cosas que salen de las cajas
    for (const it of L.items) {
      it.t += dt;
      if (it.tipo === 'salta') { it.y += it.vy * dt; it.vy += 500 * dt; if (it.t > 0.45) it.fin = true; continue; }
      if (it.tipo === 'gorro' || it.tipo === 'pelota' || it.tipo === 'guante') {
        if (it.t < 0.5) { it.y = it.baseY - (it.h) * (it.t / 0.5); continue; }
        if (it.vx === 0 && !it.mov) { it.mov = true; it.vx = it.tipo === 'pelota' ? 30 : (it.tipo === 'guante' ? 0.001 : 24); }
        it.vy = Math.min(it.vy + GRAV * dt, MAXFALL);
        const vx0 = it.vx; mover(it, dt);
        if (it.choque) it.vx = -vx0;
      }
      if (it.tipo === 'gorroVuela') {
        it.vy = Math.min(it.vy + GRAV * 0.8 * dt, MAXFALL);
        const vx0 = it.vx; mover(it, dt);
        if (it.choque) it.vx = -vx0;
        if (it.suelo) { it.vy = -Math.max(0, Math.abs(it.vyPrev || 0) * 0.5); it.vx *= 0.92; }
        it.vyPrev = it.vy;
        if (it.t > it.vida) { it.fin = true; mensaje('Se fue el gorro... ¡buscá otra caja!'); }
      }
      if (it.y > L.rows * TS + 20) it.fin = true;
      if (!it.fin && P.muerta <= 0 && (it.tipo === 'gorro' || it.tipo === 'gorroVuela' || it.tipo === 'pelota' || it.tipo === 'guante') && it.t > 0.3 && overlap(P, it)) {
        it.fin = true;
        if (it.tipo === 'guante') { P.guante = true; SFX.gorro(); mensaje(tema().arma[2]); }
        else if (it.tipo === 'pelota') { pelotas++; cuenta += 5; SFX.pelota(); mensaje('¡Pelota de chocolate! +5'); }
        else if (P.grande) { cuenta += 1; SFX.bombon(); }
        else crecer();
      }
    }
    L.items = L.items.filter(i => !i.fin);
    for (const b of L.bumps) b.t += dt;
    L.bumps = L.bumps.filter(b => b.t < 0.18);
    for (const p of L.piezas) { p.t += dt; if (p.boom || p.nieve) continue; if (p.nota) { p.y -= 40 * dt; p.x += p.vx * dt * 0.5; continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; }
    L.piezas = L.piezas.filter(p => p.t < (p.chispa || p.gota || p.boom || p.nieve ? 0.5 : 1.2));

    // cangrejos
    for (const c of L.cangrejos) {
      if (!c.vivo) { c.aplastado -= dt; continue; }
      if (c.volteado) { c.vy += GRAV * dt; c.y += c.vy * dt; if (c.y > 220) c.vivo = false; continue; }
      if (c.x > camX + W + 32 || c.x < camX - 64) continue;
      c.anim += dt * 6;
      c.vx = c.dir * D().cangrejo * (c.chico ? 0.5 : 1);
      c.vy = Math.min(c.vy + GRAV * dt, MAXFALL);
      mover(c, dt);
      if (c.choque) c.dir *= -1;
      if (tema().saltan && c.suelo && Math.random() < dt * 0.6) c.vy = -230;
      if (c.y > L.rows * TS + 20) { c.vivo = false; continue; }
      if (P.muerta <= 0 && overlap(P, c)) {
        if (P.vy > 0 && P.prevBottom <= c.y + 6) {
          c.vivo = false; c.aplastado = 0.6; P.vy = -230; SFX.pisar();
          if (tema().parte && !c.chico) for (const d of [-1, 1]) L.cangrejos.push({ x: c.x + 2 + d * 4, y: c.y + 4, w: 10, h: 8, vx: 0, vy: -150, dir: d, vivo: true, aplastado: 0, volteado: false, anim: 0, chico: true });
          for (let i = 0; i < 6; i++) L.piezas.push({ x: c.x + 7, y: c.y + 6, vx: (Math.random() - .5) * 90, vy: -80 - Math.random() * 60, t: 0, chispa: true });
        } else lastimar(c.x + 7);
      }
    }
    // plataformas que se derriten
    const tDer = [1.5, 1.0, 0.8][SAVE.dif];
    for (const k in L.derrite) {
      const d = L.derrite[k];
      if (L.g[d.ty][d.tx] === 9) { d.t += dt; if (d.t > tDer) { L.g[d.ty][d.tx] = 0; d.fuera = 4; SFX.caer(); for (let i = 0; i < 4; i++) L.piezas.push({ x: d.tx * TS + 8, y: d.ty * TS + 4, vx: (Math.random() - .5) * 40, vy: -20, t: 0, rosa: true }); } }
      else { d.fuera -= dt; const caja = { x: d.tx * TS, y: d.ty * TS, w: TS, h: TS }; if (d.fuera <= 0 && !overlap(P, caja)) { L.g[d.ty][d.tx] = 9; delete L.derrite[k]; } }
    }
    // cubos de hielo empujados
    for (const c of L.cubos) {
      c.t += dt;
      if (c.cae) { c.vy = (c.vy || 0) + GRAV * dt; c.y += c.vy * dt; const ty = Math.floor((c.y + TS) / TS); if (ty >= L.rows) { c.fin = true; continue; } if (tile(c.tx, ty) !== 0 || ty >= L.rows) { c.y = (ty - 1) * TS; L.g[ty - 1][c.tx] = 10; c.fin = true; SFX.bump(); } continue; }
      c.x += c.dir * 130 * dt;
      if ((c.dir > 0 && c.x >= c.tx * TS) || (c.dir < 0 && c.x <= c.tx * TS)) {
        c.x = c.tx * TS;
        if (c.ty + 1 < L.rows && tile(c.tx, c.ty + 1) === 0) { c.cae = true; c.vy = 0; } else { L.g[c.ty][c.tx] = 10; c.fin = true; }
      }
    }
    L.cubos = L.cubos.filter(c => !c.fin);
    // petardos
    for (const pe of L.petardos) { pe.t += dt; if (pe.t > TPETARDO()) { pe.fin = true; explotar(pe); } }
    L.petardos = L.petardos.filter(p => !p.fin);
    // bolitas de nieve de Cata
    for (const b of L.tiros) {
      const burb = tema().arma[1] === 'burbuja', recto = RECTO();
      if (recto) { b.t += dt; b.x += b.vx * dt; if (b.t > 0.9 || SOLID(tile(Math.floor((b.x + 3) / TS), Math.floor((b.y + 3) / TS)))) { b.fin = true; L.piezas.push({ x: b.x + 3, y: b.y + 3, t: 0, vx: 0, vy: 0, chispa: true }); continue; } }
      if (burb) { b.t += dt; b.vx *= Math.pow(0.25, dt); b.vy = b.t > 0.3 ? -22 : 0; b.x += b.vx * dt; b.y += b.vy * dt; b.choque = false;
        if (P.muerta <= 0 && P.vy > 0 && P.prevBottom <= b.y + 3 && overlap(P, b)) { P.vy = -330; b.fin = true; SFX.pisar(); }
        if (b.t > 3.2 || b.y < camY - 10 || SOLID(tile(Math.floor((b.x + 5) / TS), Math.floor((b.y + 5) / TS)))) { b.fin = true; }
        if (b.fin) { L.piezas.push({ x: b.x + 5, y: b.y + 5, t: 0, vx: 0, vy: 0, nieve: true }); continue; } }
      if (!burb && !recto) b.t += dt;
      if (!burb && !recto) b.vy = Math.min(b.vy + 700 * dt, 300);
      const vx0 = b.vx; if (!burb && !recto) mover(b, dt);
      if (b.suelo) b.vy = -150;
      if (b.choque) { const tx = Math.floor((b.x + (vx0 > 0 ? b.w + 1 : -1)) / TS), ty = Math.floor((b.y + 3) / TS); if (tile(tx, ty) === 14) revelar(tx, ty); if (tile(tx, ty) === 28) girarEspejo(tx, ty); }
      if (b.choque || b.t > 1.6) { b.fin = true; L.piezas.push({ x: b.x + 3, y: b.y + 3, t: 0, vx: 0, vy: 0, nieve: true }); continue; }
      b.vx = vx0;
      for (const c of L.cangrejos) if (c.vivo && !c.volteado && overlap(b, c)) { c.volteado = true; c.vy = -200; b.fin = true; SFX.pisar(); }
      for (const c of L.caracoles) if (c.vivo && overlap(b, c)) { c.vivo = false; b.fin = true; SFX.pisar(); }
      for (const a of L.avispas) if (a.vivo && !a.cae && overlap(b, a)) { a.cae = 0.01; b.fin = true; SFX.pisar(); }
      for (const m of L.munecos) if (m.vivo && overlap(b, m)) { derretirMuneco(m); b.fin = true; }
      for (const f of L.peces) if (f.vivo && f.fuera && overlap(b, f)) { f.vivo = false; f.muerto = 3; b.fin = true; SFX.pisar(); }
      for (const v of L.brotes) if (!v.crece && Math.abs(b.x + 3 - v.x) < 8 && Math.abs(b.y + 3 - v.yb) < 14) { v.crece = true; SFX.sale(); b.fin = true; }
      for (const f of L.faroles) if (!f.ok && Math.abs(b.x + 3 - f.x) < 8 && Math.abs(b.y + 3 - f.y - 6) < 9) { prenderFarol(f); b.fin = true; }
    }
    L.tiros = L.tiros.filter(b => !b.fin);
    // avispitas de caramelo: vuelan de un lado a otro
    const vAv = [0.7, 1, 1.25][SAVE.dif];
    for (const a of L.avispas) {
      if (!a.vivo) continue;
      if (a.cae) { a.cae += dt; a.y += 140 * dt; if (a.cae > 1.5) a.vivo = false; continue; }
      if (a.x0 > camX + W + 64 || a.x0 < camX - 120) continue;
      a.t += dt * vAv;
      a.x = a.x0 + Math.sin(a.t * 0.9) * a.ancho / 2; a.y = a.y0 + Math.sin(a.t * 3) * 6; a.face = Math.cos(a.t * 0.9) > 0 ? 1 : -1;
      if (P.muerta <= 0 && overlap(P, a)) {
        if (P.vy > 0 && P.prevBottom <= a.y + 6) { a.cae = 0.01; P.vy = -230; SFX.pisar(); }
        else lastimar(a.x + 6);
      }
    }
    // muñecos de nieve: avisan y tiran una bolita en arco
    const cad = [3.4, 2.8, 2.3][SAVE.dif];
    for (const m of L.munecos) {
      if (!m.vivo) continue;
      if (m.x > camX + W + 16 || m.x < camX - 40) continue;
      m.t -= dt; m.tira = Math.max(0, m.tira - dt); m.face = P.x < m.x ? -1 : 1;
      if (m.t <= 0.6 && !m.avisa) m.avisa = true;
      if (m.t <= 0) {
        m.t = cad; m.avisa = false; m.tira = 0.3;
        const dx = (P.x + P.w / 2) - (m.x + 7), tv = 0.9;
        L.balas.push({ x: m.x + 5, y: m.y + 4, w: 6, h: 6, vx: Math.max(-110, Math.min(110, dx / tv)), vy: -240, t: 0 }); SFX.tiro();
      }
      if (P.muerta <= 0 && overlap(P, m)) {
        if (P.vy > 0 && P.prevBottom <= m.y + 6) { derretirMuneco(m); P.vy = -230; }
        else lastimar(m.x + 7);
      }
    }
    for (const b of L.balas) {
      b.t += dt; b.vy += 500 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (SOLID(tile(Math.floor((b.x + 3) / TS), Math.floor((b.y + 3) / TS))) || b.t > 3) { b.fin = true; L.piezas.push({ x: b.x + 3, y: b.y + 3, t: 0, vx: 0, vy: 0, nieve: true }); continue; }
      if (P.muerta <= 0 && overlap(P, b)) { b.fin = true; lastimar(b.x); }
    }
    L.balas = L.balas.filter(b => !b.fin);
    // faroles del molino: se prenden al tocarlos y largan bochas
    for (const f of L.faroles) if (!f.ok && P.muerta <= 0 && Math.abs(P.x + P.w / 2 - f.x) < 10 && f.y + 6 > P.y - 4 && f.y < P.y + P.h) prenderFarol(f);
    // especiales (hierbas, pingüinitos, canales, palancas)
    for (const e of L.especiales) {
      if (e.ok || P.muerta > 0) continue;
      if (Math.abs(P.x + P.w / 2 - e.x) < 11 && e.y > P.y - 6 && e.y < P.y + P.h + 6) {
        e.ok = true; especiales++; SFX.pelota(); mensaje(`${tema().esp[1]} ${especiales} de ${L.especiales.length}`);
        for (let i = 0; i < 10; i++) L.piezas.push({ x: e.x, y: e.y, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, t: 0, chispa: true });
      }
    }
    // caracoles
    const vel = [80, 95, 110][SAVE.dif];
    for (const c of L.caracoles) {
      if (!c.vivo) continue;
      if (c.x > camX + W + 48 || c.x < camX - 120) continue;
      c.anim += dt * 4; c.t += dt; c.gracia = Math.max(0, c.gracia - dt);
      if (c.est === 'camina') c.vx = c.dir * D().cangrejo * 0.7;
      else if (c.est === 'casita') { c.vx = 0; if (c.t > 7) { c.est = 'camina'; c.t = 0; } }
      else if (c.est === 'patina') c.vx = c.dir * vel;
      c.vy = Math.min(c.vy + GRAV * dt, MAXFALL);
      mover(c, dt);
      if (c.choque) { c.dir *= -1; if (c.est === 'patina') SFX.bump(); }
      if (c.y > L.rows * TS + 20) { c.vivo = false; continue; }
      // la casita rodando voltea a los otros enemigos
      if (c.est === 'patina') {
        for (const o of L.cangrejos) if (o.vivo && !o.volteado && overlap(c, o)) { o.volteado = true; o.vy = -200; SFX.pisar(); }
        for (const o of L.caracoles) if (o !== c && o.vivo && overlap(c, o)) { o.vivo = false; SFX.pisar(); }
      }
      if (P.muerta <= 0 && overlap(P, c)) {
        const arriba = P.vy > 0 && P.prevBottom <= c.y + 6;
        if (c.est === 'camina' || c.est === 'patina') {
          if (arriba) { c.est = 'casita'; c.t = 0; c.gracia = 0.25; P.vy = -230; SFX.pisar(); }
          else if (c.gracia <= 0) lastimar(c.x + 7);
        } else if (c.est === 'casita' && c.gracia <= 0) {
          c.est = 'patina'; c.t = 0; c.gracia = 0.35;
          c.dir = (P.x + P.w / 2 < c.x + c.w / 2) ? 1 : -1; SFX.pisar();
          if (arriba) P.vy = -200;
        }
      }
    }
    // interruptores de color: al pisarlos aparecen los bloques de ese color por un rato
    for (let i = 0; i < 3; i++) if (L.color[i] > 0) { L.color[i] -= dt; if (L.color[i] <= 0) SFX.pierdeGorro(); }
    for (const bt of L.botones) {
      bt.ap = Math.max(0, bt.ap - dt);
      if (P.muerta <= 0 && P.x + P.w > bt.x + 2 && P.x < bt.x + 14 && Math.abs(P.y + P.h - bt.y) < 4) {
        if (L.color[bt.c] <= 0.3) { SFX.control(); mensaje(['¡Bloques rojos!', '¡Bloques azules!', '¡Bloques amarillos!'][bt.c]); }
        L.color[bt.c] = [9, 7, 6][SAVE.dif]; bt.ap = 0.2;
      }
    }
    // brotes que crecen como enredaderas cuando Cata los toca
    for (const v of L.brotes) {
      if (!v.crece && P.muerta <= 0 && Math.abs(P.x + P.w / 2 - v.x) < 12 && Math.abs(P.y + P.h - v.yb) < 6) { v.crece = true; SFX.sale(); }
      if (v.crece && v.h < v.alto) v.h = Math.min(v.alto, v.h + dt * 70);
    }
    // peces que saltan del río, siempre por el mismo lugar
    const perPez = [3.4, 2.8, 2.3][SAVE.dif];
    for (const f of L.peces) {
      if (!f.vivo) { f.muerto -= dt; if (f.muerto <= 0) { f.vivo = true; f.t = 0; } continue; }
      f.t += dt;
      const ciclo = f.t % perPez, sal = ciclo < 1.08;
      if (sal) { const tt = ciclo; f.x = f.x0 + f.dir * 30 * tt; f.y = f.yb - (260 * tt - 240 * tt * tt); f.vy = 260 - 480 * tt; f.fuera = f.y < f.yb; }
      else { f.fuera = false; f.y = f.yb + 20; if (ciclo > perPez - 0.05) f.dir *= -1; }
      if (f.fuera && P.muerta <= 0 && SAVE.dif >= 2 && overlap(P, f)) {   // en baja y normal los peces saltan pero no lastiman
        if (P.vy > 0 && P.prevBottom <= f.y + 5) { f.vivo = false; f.muerto = 3; P.vy = -230; SFX.pisar(); }
        else lastimar(f.x + 6);
      }
    }
    // ---- Mundo 6 ----
    // lluvia de estrellas: si Cata se pone debajo, la estrella recibe un globo y baja flotando
    const agarrarPatin = s => {
      if (P.muerta > 0 || Math.abs(s.x - (P.x + P.w / 2)) >= 13 || s.y <= P.y - 10 || s.y >= P.y + P.h + 4) return false;
      s.fin = true; L.junta = (L.junta || 0) + 1; SFX.pelota();
      const falta = L.def.patineta[SAVE.dif] - L.junta; if (falta === 0) mensaje('¡Ya tenés todas! ¡A la meta!'); else if (falta > 0 && falta <= 3) mensaje(`¡Faltan ${falta}!`);
      for (let i = 0; i < 6; i++) L.piezas.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 80, t: 0, chispa: true });
      return true; };
    if (L.reinicio != null) { L.reinicio -= dt; if (L.reinicio <= 0) { goNow('nivel', L.id); return; } }
    const caeAlPiso = () => { if (L.reinicio != null) return; L.cayeron = (L.cayeron || 0) + 1; const lim = L.def.lluvia[SAVE.dif];
      if (L.cayeron > lim) { L.reinicio = 2.5; SFX.dolor(); mensaje('¡Se cayeron muchas! Otra vez'); msgT = 2.5; }
      else { const q = lim - L.cayeron; mensaje(q > 0 ? `¡Se cayó una! Quedan ${q}` : '¡Ojo! Si cae otra, empezás de nuevo'); } };
    if (L.def.patineta && P.muerta <= 0 && (!L.meta || P.x < L.meta.x - 12 * TS || (L.junta || 0) < L.def.patineta[SAVE.dif])) {
      L.lluviaT = (L.lluviaT == null ? 0.5 : L.lluviaT) - dt;
      if (L.lluviaT <= 0) { L.lluviaT = 0.4 + Math.random() * 0.35; const vy = [70, 85, 100][SAVE.dif], tc = (PISO - camY + 12) / vy; L.caen.push({ x: Math.min(camX + 300, Math.max(camX + 20, P.x + P.vx * tc + Math.random() * 160 - 70)), y: camY - 12, est: 'cae', t: 0, w: 12, h: 12, vy }); }
    }
    if (L.def.lluvia && P.muerta <= 0 && L.reinicio == null) {
      L.lluviaT = (L.lluviaT == null ? 1 : L.lluviaT) - dt;
      if (L.lluviaT <= 0 && (!L.meta || P.x < L.meta.x - 4 * TS)) { L.lluviaT = [2.2, 1.9, 1.6][SAVE.dif]; L.caen.push({ x: P.x + P.w / 2 + (Math.random() * 170 - 30), y: camY - 12, est: 'cae', t: 0, w: 12, h: 12 }); }
    }
    for (const s of L.caen) {
      s.t += dt;
      if (s.est === 'cae') {
        s.y += (s.vy || [38, 52, 66][SAVE.dif]) * dt;
        if (L.def.patineta) {
          if (!agarrarPatin(s) && s.y + 6 >= PISO) { s.est = 'brilla'; s.y = PISO - 6; s.t = 0; }
          continue;
        }
        if (P.muerta <= 0 && Math.abs(s.x - (P.x + P.w / 2)) < 16 && s.y < P.y) { s.est = 'globo'; SFX.sale(); }
        const tx = Math.floor(s.x / TS), ty = Math.floor((s.y + 6) / TS);
        if (SOLID(tile(tx, ty))) { s.est = 'piso'; s.y = ty * TS - 6; s.t = 0; SFX.bump(); if (ty * TS >= PISO - 2) caeAlPiso(); }
        if (s.y > L.rows * TS) s.fin = true;
      } else if (s.est === 'globo') {
        s.y += 16 * dt; s.x += Math.sin(s.t * 2) * 6 * dt;
        const tx = Math.floor(s.x / TS), ty = Math.floor((s.y + 6) / TS); if (SOLID(tile(tx, ty))) s.y = ty * TS - 6;
        if (P.muerta <= 0 && Math.abs(s.x - (P.x + P.w / 2)) < 12 && s.y > P.y - 16 && s.y < P.y + P.h + 4) {
          s.fin = true; L.junta = (L.junta || 0) + 1; SFX.pelota();
          mensaje('¡Atrapada!');
          for (let i = 0; i < 8; i++) L.piezas.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 80, t: 0, chispa: true });
        }
      } else if (s.est === 'brilla') { if (!agarrarPatin(s) && s.t > 5) { s.est = 'apaga'; s.t = 0; }
      } else if (s.est === 'apaga') { if (s.t > 0.7) s.fin = true;
      } else if (s.est === 'piso') { // queda ardiendo un rato y tapa el paso
        if (s.t > 7) s.fin = true;
        if (P.muerta <= 0 && Math.abs(s.x - (P.x + P.w / 2)) < 9 && Math.abs(s.y - (P.y + P.h - 4)) < 9) lastimar(s.x);
      }
    }
    L.caen = L.caen.filter(s => !s.fin);
    // faroles: se prenden, muestran plataformas escondidas y guardan el punto de control
    for (const f of L.faroles6) {
      if (f.on || P.muerta > 0) continue;
      if (Math.abs(P.x + P.w / 2 - f.x) < 12 && Math.abs(P.y + P.h - f.y) < 20) {
        f.on = true; SFX.control(); respawn = { x: f.x - 4, y: f.y };
        let n = 0; for (const [x, y] of (L.ocultas[f.id] || [])) { if (L.g[y][x] === 23) { L.g[y][x] = 24; n++; } }
        mensaje(n ? '¡Se prendió! Aparecieron plataformas' : '¡Farol prendido!');
      }
    }
    // flechas-estrella: dan vuelta la gravedad
    for (const fl of L.flechas) {
      const toca = P.muerta <= 0 && Math.abs(P.x + P.w / 2 - fl.x) < 10 && P.y < fl.y + 8 && P.y + P.h > fl.y - 8;
      if (!toca) fl.dentro = false;
      if (toca && !fl.dentro) {
        fl.dentro = true;
        if (P.alrev !== fl.arriba) { P.alrev = fl.arriba; P.vy = 0; P.suelo = false; SFX.sale(); mensaje(fl.arriba ? '¡Caminás por el techo!' : '¡De vuelta al piso!'); }
      }
    }
    // ---- Mundo 5 ----
    // trampolines: rebote alto (más alto si aprieta A justo)
    for (const tr of L.trampos) {
      tr.t = Math.max(0, tr.t - dt);
      if (P.muerta <= 0 && P.vy >= 0 && P.x + P.w > tr.x + 2 && P.x < tr.x + 14 && P.y + P.h >= tr.y - 6 && P.y + P.h <= tr.y + 2) {
        P.y = tr.y - 6 - P.h; P.vy = -(inp.a ? 640 : 480); P.suelo = false; P.plat = null; tr.t = 0.2; SFX.sale(); if (inp.a) mensaje('¡Súper rebote!');
      }
    }
    // Bombo: espera, lleva a Cata, o se desinfla
    const bo = L.bombo;
    if (bo) {
      if (bo.est === 'espera') { bo.y = bo.y0 + Math.sin(T * 2) * 3; if (P.muerta <= 0 && !P.vuela && overlap(P, { x: bo.x, y: bo.y, w: 18, h: 30 })) { P.vuela = true; bo.est = 'lleva'; SFX.gorro(); mensaje('¡Agarrada de Bombo! A: subir'); } }
      else if (bo.est === 'lleva') { bo.x = P.x + P.w / 2 - 12; bo.y = P.y - 30; }
    }
    if (P.desinfla > 0) {
      P.desinfla -= dt; P.vy = 30; P.vx *= 0.9;
      if (P.desinfla <= 0) { P.x = respawn.x; P.y = respawn.y - P.h - 40; P.vy = 0; P.inv = 1.2; camX = Math.max(0, Math.min(P.x - 120, L.w * TS - W)); }
    }
    // cometas y casitas: las mueve moverPlats
    // ---- Mundo 4 ----
    // Tilo
    const ti = L.tilo;
    if (ti) {
      if (ti.est === 'monta') { ti.x = P.x - 3; ti.y = P.y + P.h - ti.h; ti.dir = P.face; }
      else {
        if (ti.est === 'huye') { ti.t -= dt; if (ti.t <= 0) { ti.est = 'espera'; ti.vx = 0; } }
        ti.vy = Math.min(ti.vy + GRAV * dt, MAXFALL);
        const vx0 = ti.vx; mover(ti, dt); if (ti.choque) { ti.vx = -vx0; ti.dir *= -1; } else ti.vx = vx0;
        if (ti.y > L.rows * TS + 20) { ti.x = respawn.x + 20; ti.y = respawn.y - ti.h - 2; ti.vx = 0; ti.vy = 0; ti.est = 'espera'; }
        ti.anim = (ti.anim || 0) + dt * (ti.est === 'huye' ? 10 : 2);
        if (ti.est === 'espera' && P.muerta <= 0 && P.inv <= 0.6 && !P.monta && !P.trepa && !P.liana && overlap(P, ti)) montar(ti);
      }
    }
    // géiseres: burbujean, y después sale el chorro que lanza bien alto
    for (const ge of L.geiseres) {
      const c = (T + ge.ph) % 4; ge.fase = c < 1.3 ? 'burbuja' : (c < 2.1 ? 'chorro' : 'nada');
      if (ge.fase === 'chorro' && P.muerta <= 0 && Math.abs(P.x + P.w / 2 - ge.x) < 11 && P.y + P.h > ge.yb - 90 && P.y + P.h <= ge.yb + 2) {
        P.vy = -560; P.suelo = false; P.plat = null; if (!ge.sono) { SFX.sale(); ge.sono = true; }
      }
      if (ge.fase !== 'chorro') ge.sono = false;
    }
    // palancas: Tilo las mueve con la cola y se abren las compuertas
    for (const pa of L.palancas) {
      if (pa.ok || P.muerta > 0) continue;
      if (Math.abs(P.x + P.w / 2 - pa.x) < 12 && Math.abs(P.y + P.h - pa.y) < 10) {
        if (P.monta) { pa.ok = true; SFX.sale(); mensaje('¡Tilo movió la palanca!'); for (const [x, y] of (L.compuertas[pa.id] || [])) { L.g[y][x] = 0; for (let i = 0; i < 2; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 60, vy: -40, t: 0, chispa: true }); } }
        else if (msgT <= 0) { mensaje('Tilo la mueve con la cola'); const ti = L.tilo; if (ti && ti.est === 'espera' && Math.abs(ti.x - P.x) > 100) { ti.x = P.x - 40; ti.y = P.y + P.h - ti.h - 40; ti.vy = 0; mensaje('¡Tilo viene corriendo!'); } }
      }
    }
    // pterodáctilos que planean en línea recta
    const vPt = [42, 58, 72][SAVE.dif];
    for (const pt of L.pteros) {
      if (!pt.vivo) continue;
      if (pt.cae) { pt.cae += dt; pt.y += 150 * dt; if (pt.cae > 1.5) pt.vivo = false; continue; }
      if (!pt.act && pt.x - camX < W + 10) pt.act = true;
      if (!pt.act) continue;
      pt.x -= vPt * dt; pt.y = pt.y0 + Math.sin(T * 2 + pt.x0) * 3;
      if (pt.x < camX - 40) pt.vivo = false;
      if (P.muerta <= 0 && overlap(P, pt)) { if (P.vy > 0 && P.prevBottom <= pt.y + 6) { pt.cae = 0.01; P.vy = -240; SFX.pisar(); } else lastimar(pt.x + 7); }
    }
    // murciélagos: duermen colgados y vuelan cuando Cata se acerca
    for (const mu of L.murcis) {
      if (!mu.vivo) continue;
      if (mu.cae) { mu.cae += dt; mu.y += 150 * dt; if (mu.cae > 1.5) mu.vivo = false; continue; }
      if (mu.est === 'duerme') { if (Math.abs(P.x - mu.x) < 60 && P.y > mu.y) { mu.est = 'vuela'; mu.t = 0; SFX.move(); } continue; }
      mu.t += dt; const dx = P.x + P.w / 2 - (mu.x + 6);
      mu.x += Math.sign(dx) * [26, 36, 46][SAVE.dif] * dt; mu.y = mu.y0 + 18 + Math.sin(mu.t * 4) * 14;
      if (P.muerta <= 0 && overlap(P, mu)) { if (P.vy > 0 && P.prevBottom <= mu.y + 6) { mu.cae = 0.01; P.vy = -240; SFX.pisar(); } else lastimar(mu.x + 6); }
    }
    // rocas sueltas: si se cava debajo, tiemblan y se caen
    for (const ro of L.rocas) {
      if (ro.est === 'quieta') { if (tile(ro.tx, ro.ty) !== 21) { ro.est = 'fin'; continue; } if (tile(ro.tx, ro.ty + 1) === 0) { ro.est = 'tiembla'; ro.t = 0; } }
      else if (ro.est === 'tiembla') { ro.t += dt; if (ro.t > 0.6) { L.g[ro.ty][ro.tx] = 0; ro.est = 'cae'; ro.x = ro.tx * TS; ro.y = ro.ty * TS; ro.vy = 0; SFX.caer(); } }
      else if (ro.est === 'cae') {
        ro.vy = Math.min(ro.vy + GRAV * dt, MAXFALL); ro.y += ro.vy * dt;
        const ty = Math.floor((ro.y + TS) / TS);
        if (ty >= L.rows) { ro.est = 'fin'; continue; }
        if (tile(ro.tx, ty) !== 0 && tile(ro.tx, ty) !== 18) { ro.ty = ty - 1; L.g[ro.ty][ro.tx] = 21; ro.est = 'quieta'; SFX.bump(); }
        if (P.muerta <= 0 && overlap(P, { x: ro.x + 2, y: ro.y, w: 12, h: 16 })) lastimar(ro.x + 8);
      }
    }
    // válvulas: abren o cierran los chorros de vapor que suben a Cata
    for (const va of L.valvulas) {
      const toca = P.muerta <= 0 && Math.abs(P.x + P.w / 2 - va.x) < 10 && Math.abs(P.y + P.h - va.y) < 10;
      if (!toca) va.dentro = false;
      if (toca && !va.dentro) {
        va.dentro = true; for (const v of L.vapores) if (v.id === va.id) v.on = !v.on; va.on = !va.on; SFX.control();
        mensaje(va.on ? '¡Salió el vapor!' : 'Se cerró el vapor');
      }
    }
    for (const v of L.vapores) {
      if (v.on && P.muerta <= 0 && Math.abs(P.x + P.w / 2 - v.x) < 12 && P.y + P.h > v.yb - v.alto && P.y < v.yb) {
        P.vy = Math.max(P.vy - 2000 * dt, -230); P.suelo = false; P.plat = null; P.coyote = 0.1;
      }
    }
    // banderas de control
    for (const k of L.controles) if (!k.ok && P.x > k.x && Math.abs(P.y + P.h - k.y) < 48) { k.ok = true; respawn = { x: k.x - 4, y: k.y }; SFX.control(); mensaje('¡Boya encendida!'); }
    // pistas
    for (const p of L.pistas) if (!p.ok && P.x + P.w > p.x && (p.y == null || Math.abs(P.y + P.h - p.y) < 40)) { p.ok = true; pista = p.t; pistaT = 3.5; }
    if (pistaT > 0) pistaT -= dt;
    if (L.def.patineta && L.meta && (L.junta || 0) < L.def.patineta[SAVE.dif] && P.x + P.w >= L.meta.x - 2) { P.x = L.meta.x - P.w - 3; P.vx = 0; if (msgT <= 0) mensaje(`Faltan ${L.def.patineta[SAVE.dif] - (L.junta || 0)} estrellas`); }
    if (msgT > 0) msgT -= dt;
    // meta
    else if (st === 'jugar' && L.meta && P.muerta <= 0 && P.x + P.w >= L.meta.x - 2 && P.y + P.h > L.meta.top && P.y + P.h <= L.meta.piso + 2) {
      st = 'meta'; stT = 0; stopSong(); SFX.bajar(); if (P.alrev) { P.alrev = false; P.y = L.meta.piso - P.h; }
      P.x = L.meta.x - P.w + 1; P.vx = 0; P.vy = 0;
    }
  }

  function prenderFarol(f) {
    f.ok = true; SFX.sale();
    for (let i = 0; i < 3; i++) { cuenta++; L.items.push({ tipo: 'salta', x: f.x + (i - 1) * 8, y: f.y, vy: -160 - i * 30, t: 0 }); }
  }
  function moverPlats(dt) {
    for (const p of L.plats) {
      if (p.balsa || p.cuerda) { moverEspecial(p, dt); continue; }
      const a = Math.sin(T * 2 * Math.PI / p.per + p.ph);
      if (p.saurio) { const per = [4.2, 3.6, 3.1][SAVE.dif], c = (T + p.ph) % per; p.fase = c < per - 1.4 ? 0 : (c < per - 0.8 ? 1 : 2); p.activo = p.fase < 2; p.mx = 0; p.my = 0; continue; }
      const nx = p.bx + p.dx * (a + 1) / 2, ny = p.onda ? p.by + Math.sin((T * 2 * Math.PI / p.per + p.ph) * 2) * 10 : p.by + p.dy * (a + 1) / 2;
      p.mx = nx - p.x; p.my = ny - p.y; p.x = nx; p.y = ny;
    }
  }

  function actualizarMeta(dt) {
    stT += dt;
    const piso = L.meta.piso;
    if (tema().final === 'telescopio') {   // Mundo 6: mira por el telescopio y se prende una constelación
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.6 && !P.festejo) { P.festejo = true; SFX.victoria(); }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (['cofre', 'cucurucho', 'pintura'].includes(tema().final)) {   // Mundos 1, 2 y 3
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.6 && !L.meta.listo) { L.meta.listo = true; SFX.victoria(); }
      if (stT > 1.2) { P.festejo = true; P.walk += dt * 4; }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'brujula') {   // Mundo 10: Cata levanta un pedacito de brújula
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.5 && !P.festejo) { P.festejo = true; SFX.victoria(); }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'prisma') {   // Mundo 9: Cata toca el cristal y sale un arcoíris
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.6 && !P.festejo) { P.festejo = true; SFX.victoria(); }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'caracola') {   // Mundo 8: Cata sopla la caracola gigante y Tula se orienta
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.6 && !L.meta.sopla) { L.meta.sopla = true; const t0 = now(); tone(196, t0, 1.4, 'sawtooth', 0.05, null, 262); tone(98, t0, 1.4, 'triangle', 0.15); }
      if (stT > 2 && !P.festejo) { P.festejo = true; SFX.victoria(); }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'tambor') {   // Mundo 7: Cata rebota en el tambor gigante y salen notas
      const top = piso - 18; P.face = 1; P.x = L.meta.x + 4;
      if (!L.meta.toca) { P.y = Math.min(top - P.h, P.y + 140 * dt); if (P.y >= top - P.h) { L.meta.toca = true; SFX.victoria(); } }
      else { P.y = top - P.h - Math.abs(Math.sin(stT * 5)) * 22; P.festejo = true; if (Math.floor(stT * 5 / Math.PI) !== L.meta.bum) { L.meta.bum = Math.floor(stT * 5 / Math.PI); tone(98, now(), 0.2, 'triangle', 0.25, null, 60); L.piezas.push({ x: L.meta.x + 12 + (Math.random() - .5) * 20, y: top, vx: (Math.random() - .5) * 60, vy: -110, t: 0, nota: true }); } }
      if (stT > 3.8) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'globo') {   // Mundo 5: Cata se sube al globo y sale volando
      P.face = 1; P.suelo = true;
      if (P.y + P.h < piso && !L.meta.sube) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      if (stT > 0.6 && !L.meta.sube) { L.meta.sube = true; SFX.victoria(); }
      if (L.meta.sube) { L.meta.alto = (L.meta.alto || 0) + dt * 40; P.y = piso - P.h - 8 - L.meta.alto; P.festejo = true; }
      if (stT > 3.6) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (tema().final === 'nido') {   // Mundo 4: el huevito del nido se rompe y nace un dinosaurito
      if (P.y + P.h < piso) P.y = Math.min(piso - P.h, P.y + 120 * dt);
      P.face = 1; P.suelo = true;
      if (stT > 0.7 && !L.meta.roto) { L.meta.roto = true; SFX.romper(); }
      if (stT > 1.0 && !P.festejo) { P.festejo = true; SFX.victoria(); }
      if (P.festejo) P.walk += dt * 4;
      if (stT > 3.6) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
      return;
    }
    if (L.meta.flagY < piso - 20) L.meta.flagY += 90 * dt;
    if (P.y + P.h < piso) { P.y = Math.min(piso - P.h, P.y + 80 * dt); }
    else if (stT > 1.2) {
      if (!P.festejo) { P.festejo = true; SFX.victoria(); }
      P.face = 1; P.x += 40 * dt; P.walk += dt * 5; P.suelo = true;
      if (stT > 3.4) { st = 'completo'; stT = 0; SAVE.hechos[L.id] = true; guardar(); }
    }
  }

  // ------------------------------------------------------------------
  //  JEFE: Don Cacao rebota por la sala. Hay que caerle encima.
  // ------------------------------------------------------------------
  // ------------------------------------------------------------------
  //  JEFE DEL MUNDO 3: Monocromo y sus 4 frascos de colores
  // ------------------------------------------------------------------
  const COLF = ['#e63c46', '#3c82e6', '#f5d23c', '#5ac86e'], NOMF = ['¡Rojo!', '¡Azul!', '¡Amarillo!', '¡Verde!'];
  function nuevoMono() {
    const fr = (c, x, y, est) => ({ c, x, y, x0: x, y0: y, w: 12, h: 12, vx: 0, vy: 0, est, t: 0 });
    L.frascos = [fr(0, 2 * TS + 2, 3 * TS - 12, 'estante'), fr(1, 0, 0, 'cabeza'), fr(2, 15 * TS + 10, 4 * TS - 12, 'torre'), fr(3, 3 * TS + 2, PISO - 12, 'piso')];
    L.piedra = { x: 9 * TS + 1, y: 4 * TS - 14, x0: 9 * TS + 1, y0: 4 * TS - 14, w: 14, h: 14, vx: 0, vy: 0, est: 'quieta', t: 0 };
    L.manchas = []; L.apunta = null; L.piedritas = [];
    L.alRomper = (tx, ty) => {   // la torre amarilla se derrumba si se rompe su base
      if (ty === 6 && (tx === 15 || tx === 16)) {
        for (let y = 4; y <= 5; y++) for (const x of [15, 16]) if (L.g[y][x]) { L.g[y][x] = 0; for (let i = 0; i < 3; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 140, vy: -120 - Math.random() * 80, t: 0 }); }
        L.g[6][15] = 0; L.g[6][16] = 0;
        const f = L.frascos[2]; if (f.est === 'torre') { f.est = 'cae'; f.vy = -60; }
        SFX.romper();
      }
    };
    return { mono: true, x: 12 * TS, y: PISO - 40, w: 22, h: 40, dir: -1, t: 0, inv: 0, rotos: 0, est: 'pasea', mancha: 3, mareo: 0 };
  }
  function romperFrasco(f) {
    if (f.est === 'roto') return;
    f.est = 'roto'; B.rotos++; SFX.romper(); SFX.pelota(); mensaje(NOMF[f.c] + (B.rotos < 4 ? ` Faltan ${4 - B.rotos}` : ''));
    for (let i = 0; i < 18; i++) L.piezas.push({ x: f.x + 6, y: f.y + 6, vx: (Math.random() - .5) * 200, vy: -60 - Math.random() * 160, t: 0, color: COLF[f.c] });
    L.manchas.push({ c: f.c });
    if (B.rotos >= 4) { B.est = 'vencido'; B.t = 0; stopSong(); setTimeout(() => SFX.victoria(), 400); }
  }
  function actualizarMono(dt) {
    B.t += dt; B.inv = Math.max(0, B.inv - dt); B.mareo = Math.max(0, B.mareo - dt);
    if (B.est === 'vencido') { if (B.t > 4 && st === 'jugar') { st = 'jefeFin'; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-3'); } return; }
    // Monocromo pasea de una punta a la otra
    const vel = [20, 30, 40][SAVE.dif];
    if (B.mareo <= 0) { B.x += B.dir * vel * dt; if (B.x < 1 * TS + 2) { B.x = TS + 2; B.dir = 1; } if (B.x > 18 * TS - B.w - 2) { B.x = 18 * TS - B.w - 2; B.dir = -1; } }
    // en normal y alta tira manchas grises que caminan
    if (SAVE.dif > 0) { B.mancha -= dt; if (B.mancha <= 0) { B.mancha = [0, 7, 4.5][SAVE.dif]; if (L.cangrejos.filter(c => c.vivo).length < 2) { L.cangrejos.push({ x: B.x + 4, y: PISO - 11, w: 14, h: 11, vx: 0, vy: -150, dir: B.dir, vivo: true, aplastado: 0, volteado: false, anim: 0 }); SFX.sale(); } } }
    // tocarlo duele; si le caen encima, se marea un ratito
    if (P.muerta <= 0 && overlap(P, B)) {
      if (P.vy > 0 && P.prevBottom <= B.y + 8) { P.vy = -280; B.mareo = 1.2; SFX.bump(); }
      else lastimar(B.x + B.w / 2);
    }
    // frascos
    for (const f of L.frascos) {
      if (f.est === 'roto') continue;
      f.t += dt;
      if (f.est === 'cabeza') { f.x = B.x + B.w / 2 - 6; f.y = B.y - 13 + (B.mareo > 0 ? Math.round(Math.sin(T * 20)) : 0); continue; }
      if (f.est === 'estante' || f.est === 'piso') {
        // Cata lo empuja caminando contra él (el rojo, desde el estante)
        if (f.est === 'estante' && P.suelo && overlap(P, { x: f.x - 4, y: f.y - 4, w: f.w + 8, h: f.h + 4 })) { f.est = 'empujado'; f.vx = -80; SFX.move(); }
        if (f.est === 'estante' && !B.avisoRojo && P.suelo && P.y + P.h <= 3 * TS + 2 && P.x < 6 * TS) { B.avisoRojo = true; mensaje('Empujalo cuando pase por abajo'); }
        continue;
      }
      if (f.est === 'empujado' || f.est === 'cae') {
        f.vy = Math.min(f.vy + GRAV * dt, MAXFALL);
        const vx0 = f.vx; mover(f, dt); if (f.choque) f.vx = 0; else f.vx = vx0;
        if (f.suelo && f.est === 'cae') { if (f.c === 2) romperFrasco(f); else { f.est = 'falla'; f.t = 0; SFX.bump(); mensaje('¡Casi! Esperá que pase por abajo'); } }
        if (!f.suelo && f.est === 'empujado' && f.vy > 20) f.est = 'cae';
        if (f.est === 'cae' && f.c === 0 && overlap(f, { x: B.x - 10, y: B.y - 6, w: B.w + 20, h: B.h + 6 })) romperFrasco(f);
      }
      if (f.est === 'falla' && f.t > 1.2) { f.est = 'estante'; f.x = f.x0; f.y = f.y0; f.vx = 0; f.vy = 0; }
    }
    // si Cata no tiene el gorro y ya se usó la caja, al ratito la caja se vuelve a llenar
    if (!P.grande && L.frascos[2].est === 'torre' && tile(4, 6) === 4 && !L.items.some(i => i.tipo === 'gorro' || i.tipo === 'gorroVuela')) {
      B.cajaT = (B.cajaT || 0) + dt;
      if (B.cajaT > 2.5) { B.cajaT = 0; L.g[6][4] = 3; L.cajas['4,6'] = 'gorro'; SFX.sale(); mensaje('¡La caja tiene otro gorro!'); }
    } else B.cajaT = 0;
    // la piedra: se empuja y baja rodando
    const pi = L.piedra;
    if (pi.est === 'quieta' && P.muerta <= 0 && Math.abs(P.y + P.h - (pi.y + pi.h)) < 4 && overlap(P, { x: pi.x - 2, y: pi.y, w: pi.w + 4, h: pi.h })) {
      pi.est = 'rueda'; pi.vx = -95; SFX.bump();
    }
    if (pi.est === 'rueda') {
      // recorrido fijo: rueda por la repisa, cae derecho al piso y rueda hasta el frasco verde
      pi.t += dt;
      const fv = L.frascos[3], borde = 7 * TS + 1, piso = PISO - pi.h;
      if (pi.y < piso && pi.x > borde) pi.x -= 95 * dt;
      else if (pi.y < piso) { pi.vy = Math.min(pi.vy + GRAV * dt, MAXFALL); pi.y = Math.min(piso, pi.y + pi.vy * dt); pi.x -= 40 * dt; if (pi.y >= piso) SFX.bump(); }
      else { pi.y = piso; pi.x -= 110 * dt; }
      if (fv.est !== 'roto' && pi.y >= piso - 2 && pi.x <= fv.x + fv.w) romperFrasco(fv);
      if (pi.x < TS + 2 || pi.t > 5) { pi.est = 'vuelve'; pi.t = 0; }
    }
    if (pi.est === 'vuelve' && (pi.t += dt) > 1.5) { Object.assign(pi, { x: pi.x0, y: pi.y0, vx: 0, vy: 0, est: 'quieta', t: 0 }); if (L.frascos[3].est !== 'roto') mensaje('La piedra volvió arriba'); }
    // piedritas de la gomera
    for (const s of L.piedritas) {
      s.t += dt; s.vy += 500 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const fa = L.frascos[1];
      if (fa.est === 'cabeza' && Math.abs(s.x - (fa.x + 6)) < 8 && Math.abs(s.y - (fa.y + 6)) < 8) { s.fin = true; fa.est = 'cae'; fa.vy = -100; romperFrasco(fa); }
      if (SOLID(tile(Math.floor(s.x / TS), Math.floor(s.y / TS))) || s.t > 3) s.fin = true;
    }
    L.piedritas = L.piedritas.filter(s => !s.fin);
  }
  // apuntar con la gomera (B): la palanca sube y baja la puntería
  function gomera(dt) {
    if (!L.apunta) {
      if (inp.p.b && P.suelo && !P.trepa) { L.apunta = { ang: 0.8 }; SFX.move(); return true; }
      return false;
    }
    if (inp.up) L.apunta.ang = Math.min(1.35, L.apunta.ang + dt * 1.2);
    if (inp.down) L.apunta.ang = Math.max(0.15, L.apunta.ang - dt * 1.2);
    if (inp.p.left) P.face = -1; if (inp.p.right) P.face = 1;
    P.vx = 0;
    if (inp.p.b || inp.p.a) {
      const a = L.apunta.ang, v = 270;
      L.piedritas.push({ x: P.x + P.w / 2, y: P.y + 6, vx: Math.cos(a) * v * P.face, vy: -Math.sin(a) * v, t: 0 }); SFX.tiro(); L.apunta = null;
    }
    return true;
  }
  function dibujarMono() {
    // manchas de color en la sala: cada frasco roto pinta un pedazo
    for (const m of L.manchas) {
      ctx.globalAlpha = 0.45; ctx.fillStyle = COLF[m.c];
      const zx = [20, 220, 230, 30][m.c], zy = [20, 20, 70, 80][m.c];
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(zx + ((i * 37) % 70) - camX, zy + ((i * 23) % 50) + OY, 14 + (i % 3) * 6, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // la torre de bloques del frasco amarillo y el estante se dibujan con los bloques
    const pi = L.piedra; ctx.drawImage(IMG.piedra, 0, 0, 16, 16, Math.round(pi.x - 1 - camX), Math.round(pi.y - 2 + OY), 16, 16);
    for (const f of L.frascos) if (f.est !== 'roto' && f.est !== 'falla') ctx.drawImage(IMG.frascos, f.c * 12, 0, 12, 12, Math.round(f.x - camX), Math.round(f.y + OY), 12, 12);
    // Monocromo
    if (B) {
      const fr = B.est === 'vencido' ? 3 : (B.mareo > 0 ? 0 : Math.floor(T * 5) % 3);
      const x = Math.round(B.x - 5 - camX), y = Math.round(B.y + B.h - 44 + OY);
      ctx.save(); if (B.dir > 0) { ctx.translate(x + 32, y); ctx.scale(-1, 1); ctx.drawImage(IMG.monocromo, fr * 32, 0, 32, 44, 0, 0, 32, 44); } else ctx.drawImage(IMG.monocromo, fr * 32, 0, 32, 44, x, y, 32, 44); ctx.restore();
      if (B.mareo > 0) for (let i = 0; i < 3; i++) { const a = T * 6 + i * 2.1; ctx.fillStyle = '#ffd23f'; ctx.fillRect(Math.round(B.x + B.w / 2 + Math.cos(a) * 10 - camX), Math.round(B.y - 18 + Math.sin(a) * 3 + OY), 2, 2); }
    }
    for (const s of L.piedritas) ctx.drawImage(IMG.piedrita, Math.round(s.x - 2 - camX), Math.round(s.y - 2 + OY));
    // puntería: línea de puntitos (más larga en dificultad baja)
    if (L.apunta) {
      const a = L.apunta.ang, v = 270; let x = P.x + P.w / 2, y = P.y + 6, vx = Math.cos(a) * v * P.face, vy = -Math.sin(a) * v;
      const n = [40, 24, 13][SAVE.dif];
      for (let i = 0; i < n; i++) { for (let k = 0; k < 4; k++) { vy += 500 / 120; x += vx / 120; y += vy / 120; } ctx.fillStyle = i % 2 ? '#ffffff' : '#28180f'; ctx.fillRect(Math.round(x - camX), Math.round(y + OY), 2, 2); }
      ctx.drawImage(IMG.gomera, Math.round(P.x + P.w / 2 - 4 + P.face * 8 - camX), Math.round(P.y + 2 + OY));
    }
  }
  // ------------------------------------------------------------------
  //  JEFE DEL MUNDO 4: Roco corre detrás de Cata por todo el cráter
  // ------------------------------------------------------------------
  function nuevoRoco() { return { roco: true, x: -60, y: PISO - 34, w: 44, h: 34, est: 'corre', t: 0, muroT: 3, pend: [] }; }
  function actualizarRoco(dt) {
    B.t += dt;
    if (B.est === 'choca') { if (B.t > 4 && st === 'jugar') { st = 'jefeFin'; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-4'); } return; }
    const d = P.x - B.x, base = [66, 76, 86][SAVE.dif];
    if (P.muerta <= 0) B.x += (base + (d > 230 ? 60 : 0)) * dt;
    // levanta muros con la cola, un poco más adelante de Cata
    B.muroT -= dt;
    if (B.muroT <= 0 && d < 240 && P.x < (L.def.roca - 10) * TS) {
      B.muroT = [5.5, 4.2, 3.3][SAVE.dif];
      const col = Math.floor((P.x + 8 * TS) / TS);
      if (tile(col, L.base) !== 0 && tile(col, L.base - 1) === 0 && tile(col, L.base - 2) === 0) { B.pend.push({ col, t: 0.9 }); SFX.move(); }
    }
    for (const m of B.pend) {
      m.t -= dt;
      if (m.t <= 0 && !m.ok) {
        m.ok = true; L.g[L.base - 1][m.col] = 5; if (SAVE.dif > 0) L.g[L.base - 2][m.col] = 5; SFX.romper();
        for (let i = 0; i < 6; i++) L.piezas.push({ x: m.col * TS + 8, y: PISO - 8, vx: (Math.random() - .5) * 120, vy: -120 - Math.random() * 60, t: 0, color: '#8a5a3a' });
      }
    }
    B.pend = B.pend.filter(m => !m.ok);
    // al final choca contra la roca gigante
    if (B.x + B.w >= L.def.roca * TS) { B.x = L.def.roca * TS - B.w; B.est = 'choca'; B.t = 0; stopSong(); SFX.boom(); setTimeout(() => SFX.victoria(), 700); mensaje('¡Roco chocó contra la roca!'); return; }
    if (P.muerta <= 0 && overlap(P, B)) { SFX.dolor(); P.muerta = 1.0; mensaje('¡Te alcanzó Roco! Otra vez'); }
  }
  function dibujarRoco() {
    for (const m of B.pend) { const x = Math.round(m.col * TS + 8 - camX); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#c8a070'; ctx.fillRect(x - 8 + ((Math.floor(T * 20) + i * 5) % 16), PISO - 3 - i * 2 + OY, 3, 3); } }
    const f = B.est === 'choca' ? (B.t < 1.8 ? 2 : 3) : Math.floor(T * 8) % 2;
    const x = Math.round(B.x - 10 - camX), y = Math.round(B.y + B.h - 40 + (B.est === 'corre' ? (Math.floor(T * 8) % 2) : 0) + OY);
    ctx.drawImage(IMG.roco, f * 64, 0, 64, 40, x, y, 64, 40);
    if (B.est === 'choca' && B.t < 1.8) for (let i = 0; i < 3; i++) { const a = T * 5 + i * 2.1; ctx.fillStyle = '#ffd23f'; ctx.fillRect(Math.round(B.x + B.w - 4 + Math.cos(a) * 12 - camX), Math.round(B.y - 4 + Math.sin(a) * 4 + OY), 2, 2); }
    // la roca gigante del final
    const rx = Math.round(L.def.roca * TS - camX);
    if (rx < W + 40) { ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(rx + 16, PISO + OY, 30, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#7a6a5a'; ctx.beginPath(); ctx.arc(rx + 16, PISO + OY, 28, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#9a8a7a'; ctx.beginPath(); ctx.arc(rx + 8, PISO - 14 + OY, 8, 0, 7); ctx.fill(); }
  }
  // ------------------------------------------------------------------
  //  JEFE DEL MUNDO 5: Inflón (como Bubble Bobble)
  // ------------------------------------------------------------------
  function nuevoInflon() { const b = { inflon: true, x: 160 - 24, y: 30, w: 48, h: 40, rondas: 0, necesita: [3, 4, 6][SAVE.dif], est: 'calma', t: 3, pausa: 2, globos: [], ataque: [10, 7, 5][SAVE.dif] }; P.guante = true; return b; }
  function soltarGlobos() {
    const n = 3 + (SAVE.dif > 1 ? 1 : 0);
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.9; const v = [55, 70, 85][SAVE.dif];
      B.globos.push({ x: B.x + 18, y: B.y + 30, w: 12, h: 12, vx: Math.cos(a + Math.PI) * v * (i % 2 ? 1 : -1), vy: Math.abs(Math.sin(a)) * v, atrapado: 0, vivo: true }); }
    SFX.sale(); mensaje('¡Atrapalos con burbujas y reventalos!');
  }
  function actualizarInflon(dt) {
    if (B.est === 'vencido') { B.t += dt; if (B.t > 4 && st === 'jugar') { st = 'jefeFin'; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-5'); } return; }
    B.y = 30 + Math.sin(T * 1.5) * 6;
    // rondas
    if (!B.globos.some(g => g.vivo)) {
      B.pausa -= dt;
      if (B.pausa <= 0) { soltarGlobos(); B.pausa = 2.5; }
    }
    // ataque: avisa inflando los cachetes, aspira y después sopla
    B.t -= dt;
    if (B.est === 'calma' && B.t <= 0) { B.est = 'cachetes'; B.t = 1.3; SFX.move(); }
    else if (B.est === 'cachetes' && B.t <= 0) { B.est = 'aspira'; B.t = 1.4; }
    else if (B.est === 'aspira') { const d = Math.sign(B.x + 24 - (P.x + P.w / 2)); if (P.muerta <= 0) P.x += d * [22, 34, 46][SAVE.dif] * dt; if (B.t <= 0) { B.est = 'sopla'; B.t = 1; SFX.boom(); } }
    else if (B.est === 'sopla') { const d = -Math.sign(B.x + 24 - (P.x + P.w / 2)); if (P.muerta <= 0) P.x += d * [50, 70, 90][SAVE.dif] * dt; if (B.t <= 0) { B.est = 'calma'; B.t = B.ataque; } }
    // globitos traviesos que rebotan
    for (const g of B.globos) {
      if (!g.vivo) continue;
      if (g.atrapado > 0) {
        g.atrapado -= dt; g.y = Math.max(20, g.y - 14 * dt); g.x += Math.sin(T * 2 + g.y) * 6 * dt;
        if (g.atrapado <= 0) { g.vx = (Math.random() < 0.5 ? -1 : 1) * 60; g.vy = 50; mensaje('¡Se escapó!'); }
        if (P.muerta <= 0 && overlap(P, { x: g.x - 3, y: g.y - 3, w: 18, h: 18 })) {
          g.vivo = false; SFX.pelota(); if (P.vy > 0) P.vy = -260;
          for (let i = 0; i < 10; i++) L.piezas.push({ x: g.x + 6, y: g.y + 6, vx: (Math.random() - .5) * 140, vy: (Math.random() - .5) * 140, t: 0, chispa: true });
          if (!B.globos.some(o => o.vivo)) {
            B.rondas++;
            if (B.rondas >= B.necesita) { B.est = 'vencido'; B.t = 0; stopSong(); setTimeout(() => SFX.victoria(), 400); mensaje('¡Inflón se desinfló!'); }
            else mensaje(`¡Bien! Falta${B.necesita - B.rondas > 1 ? 'n' : ''} ${B.necesita - B.rondas}`);
          }
        }
        continue;
      }
      const vx0 = g.vx, vy0 = g.vy; g.vy = vy0; mover(g, dt);
      if (g.choque) g.vx = -vx0; else g.vx = vx0;
      if (g.suelo) g.vy = -Math.abs(vy0) || -60; else if (g.vy === 0) g.vy = Math.abs(vy0) || 60;
      if (g.y < 18) { g.y = 18; g.vy = Math.abs(g.vy); }
      for (const b of L.tiros) if (!b.fin && overlap(b, g)) { b.fin = true; g.atrapado = [8, 6.5, 5][SAVE.dif]; SFX.move(); }
      if (P.muerta <= 0 && overlap(P, g)) lastimar(g.x + 6);
    }
  }
  function dibujarInflon() {
    const sc = 1 - 0.13 * B.rondas, s = Math.round(48 * sc);
    const f = B.est === 'vencido' ? 4 : ({ calma: 0, cachetes: 1, aspira: 2, sopla: 3 })[B.est];
    const x = Math.round(B.x + 24 - s / 2 - camX + (B.est === 'cachetes' ? (Math.floor(T * 20) % 2) : 0)), y = Math.round(B.y + 24 - s / 2 + OY);
    ctx.drawImage(IMG.inflon, f * 48, 0, 48, 48, x, y, s, s);
    if (B.est === 'aspira' || B.est === 'sopla') { ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 8; i++) { const k = ((T * (B.est === 'aspira' ? -2 : 2) + i / 8) % 1 + 1) % 1, dir = i % 2 ? 1 : -1; ctx.fillRect(Math.round(B.x + 24 + dir * (20 + k * 120) - camX), Math.round(B.y + 30 + (i % 4) * 10 - 15 + OY), 8, 1); } }
    for (const g of B.globos) {
      if (!g.vivo) continue;
      const x = Math.round(g.x - camX), y = Math.round(g.y + OY);
      ctx.drawImage(IMG.travieso, (Math.floor(T * 6) % 2) * 12, 0, 12, 14, x, y - 1, 12, 14);
      if (g.atrapado > 0) { if (!(g.atrapado < 1.5 && Math.floor(T * 10) % 2)) ctx.drawImage(IMG.burbuja, 0, 0, 10, 10, x - 4, y - 4, 20, 20); }
    }
  }
  function nuevoJefe() {
    return { x: 13 * TS, y: PISO - 40, w: 34, h: 40, vx: 0, vy: 0, est: 'espera', t: 2.2, inv: 0, golpes: 0, necesita: [3, 4, 6][SAVE.dif], face: -1, suelo: true };
  }
  function actualizarJefe(dt) {
    if (!B) return;
    if (B.mono) return actualizarMono(dt);
    if (B.roco) return actualizarRoco(dt);
    if (B.inflon) return actualizarInflon(dt);
    if (B.desafino) return actualizarDesafino(dt);
    if (B.nubarron) return;
    B.inv = Math.max(0, B.inv - dt); B.t -= dt;
    const vel = [0.85, 1, 1.15][SAVE.dif];
    if (B.est === 'vencido') {
      B.vx = 0; B.vy = Math.min(B.vy + GRAV * dt, MAXFALL); mover(B, dt);
      if (B.t <= -3.2) { st = 'jefeFin'; stT = 0; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-1'); }
      return;
    }
    if (B.est === 'espera' && B.t <= 0) {
      B.face = (P.x + P.w / 2 < B.x + B.w / 2) ? -1 : 1;
      B.vx = B.face * (55 + B.golpes * 18) * vel; B.vy = -(330 + B.golpes * 15); B.est = 'salta'; SFX.jump();
    }
    if (B.est === 'golpe' && B.t <= 0) { B.est = 'espera'; B.t = 0.6; }
    if (B.est === 'salta' || B.est === 'espera' || B.est === 'golpe') {
      if (B.est !== 'salta') B.vx = 0;
      B.vy = Math.min(B.vy + GRAV * dt, MAXFALL);
      const vx0 = B.vx; mover(B, dt);
      if (B.choque) B.vx = -vx0;
      if (B.est === 'salta' && B.suelo) {
        B.est = 'espera'; B.t = Math.max(0.45, 1.35 - B.golpes * 0.2 - SAVE.dif * 0.1); SFX.romper();
        for (let i = 0; i < 8; i++) L.piezas.push({ x: B.x + B.w / 2 + (Math.random() - .5) * 30, y: B.y + B.h, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 60, t: 0, chispa: false });
      }
    }
    if (P.muerta <= 0 && P.pegote <= 0 && B.inv <= 0 && overlap(P, B)) {
      if (P.vy > 0 && P.prevBottom <= B.y + 12) {
        B.golpes++; B.inv = 1.4; P.vy = -320; SFX.pisar(); SFX.bump();
        for (let i = 0; i < 10; i++) L.piezas.push({ x: B.x + B.w / 2, y: B.y, vx: (Math.random() - .5) * 140, vy: -100 - Math.random() * 80, t: 0, chispa: true });
        if (B.golpes >= B.necesita) { B.est = 'vencido'; B.t = 0; stopSong(); SFX.victoria(); mensaje('¡Don Cacao se calmó!'); }
        else { B.est = 'golpe'; B.t = 0.8; mensaje(`¡Bien! Falta${B.necesita - B.golpes > 1 ? 'n' : ''} ${B.necesita - B.golpes}`); }
      } else lastimar(B.x + B.w / 2);
    }
  }
  function dibujarJefe() {
    if (!B) return;
    if (B.mono) return dibujarMono();
    if (B.roco) return dibujarRoco();
    if (B.inflon) return dibujarInflon();
    if (B.desafino || B.nubarron) return;
    if (B.inv > 0 && B.est !== 'vencido' && Math.floor(T * 14) % 2) return;
    let f = 0;
    if (B.est === 'golpe') f = 1; else if (B.est === 'vencido') f = B.t > -1.6 ? 2 : 3;
    const x = Math.round(B.x - 5 - camX), y = Math.round(B.y + B.h - 48 + OY);
    const squash = B.est === 'espera' && B.t > 0.2 ? 0 : 0;
    ctx.save();
    if (B.face > 0) { ctx.translate(x + 44, y); ctx.scale(-1, 1); ctx.drawImage(IMG.doncacao, f * 44, 0, 44, 48, 0, squash, 44, 48 - squash); }
    else ctx.drawImage(IMG.doncacao, f * 44, 0, 44, 48, x, y + squash, 44, 48 - squash);
    ctx.restore();
    if (B.est === 'vencido' && B.t > -1.6) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; ctx.fillStyle = '#ffd23f'; ctx.fillRect(Math.round(B.x + B.w / 2 + Math.cos(a) * 14 - camX), Math.round(B.y - 4 + Math.sin(a) * 4 + OY), 2, 2); }
  }

  // ------------------------------------------------------------------
  //  MUNDO 10: la corriente oscura que persigue hacia abajo y Nubarrón
  // ------------------------------------------------------------------
  function actualizarW10(dt) {
    if (L.def.baja) {
      if (L.corrY == null) { L.corrY = P.y - 140; L.corrEspera = 3; }
      L.corrEspera -= dt;
      if (P.muerta <= 0 && L.corrEspera <= 0) L.corrY += L.def.baja[SAVE.dif] * dt * (P.y - L.corrY > 200 ? 2.5 : 1);
      if (L.def.corrMax) L.corrY = Math.min(L.corrY, (L.def.corrMax - 2) * TS);
      if (P.muerta <= 0 && P.y < L.corrY) { SFX.caer(); P.muerta = 1.0; mensaje('¡La corriente te alcanzó! Otra vez'); }
    }
    if (B && B.nubarron) {
      if (B.est === 'vencido') { B.t += dt; if (B.t > 4 && st === 'jugar') { st = 'jefeFin'; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-10'); } return; }
      if (P.muerta <= 0 && overlap(P, B) && P.vy > 0 && P.prevBottom <= B.y + 8) {
        B.est = 'vencido'; B.t = 0; P.vy = -300; SFX.pisar(); SFX.pelota(); stopSong(); setTimeout(() => SFX.victoria(), 500); mensaje('¡Lo lograste!');
        for (let i = 0; i < 16; i++) L.piezas.push({ x: B.x + 24, y: B.y + 10, vx: (Math.random() - .5) * 200, vy: -60 - Math.random() * 140, t: 0, chispa: true });
      }
    }
  }
  function dibujarW10() {
    if (L.def.baja && L.corrY != null) {
      const y = Math.round(L.corrY + OY);
      if (y > 0) { ctx.fillStyle = 'rgba(20,16,40,0.85)'; ctx.fillRect(0, 0, W, y); for (let k = 0; k < W; k += 8) { ctx.fillStyle = 'rgba(20,16,40,0.85)'; ctx.beginPath(); ctx.arc(k + 4, y, 6 + Math.sin(T * 4 + k) * 2, 0, Math.PI); ctx.fill(); } }
      if (y > -20 && y < 30 && Math.floor(T * 3) % 2) drawTextCenter('¡Rápido!', 160, Math.max(20, y + 10), '#ff9a9a', 1, '#28180f');
    }
    if (B && B.nubarron) {
      const f = B.est === 'vencido' ? 2 : 1, x = Math.round(B.x - camX), y = Math.round(B.y + OY + (B.est === 'vencido' ? 0 : Math.sin(T * 2) * 1));
      ctx.drawImage(IMG.nubarron, f * 48, 0, 48, 40, x, y, 48, 40);
      if (B.est !== 'vencido' && Math.floor(T * 2) % 2) drawTextCenter('¡Saltale encima!', x + 24, y - 12, '#ffffff', 1, '#28180f');
    }
  }
  // ------------------------------------------------------------------
  //  MUNDO 9: reflejos falsos, espejos y rayos de luz, ondas en el lago
  // ------------------------------------------------------------------
  const DIRS = [[1, 0], [0, -1], [-1, 0], [0, 1]];   // derecha, arriba, izquierda, abajo
  function reflejar(d, o) {   // o = 0 '/', 1 '\'
    const [dx, dy] = d;
    return o === 0 ? [-dy, -dx] : [dy, dx];
  }
  function girarEspejo(tx, ty) {
    const k = tx + ',' + ty; L.espejos[k] = 1 - (L.espejos[k] || 0); L.bumps.push({ tx, ty, t: 0 });
    tone(1200, now(), 0.12, 'triangle', 0.1); tone(1800, now() + 0.05, 0.12, 'triangle', 0.06);
  }
  function trazarRayos() {
    L.rayos = [];
    for (const f of L.fuentes) {
      let x = f.tx, y = f.ty, d = f.dir, seg = [[x * TS + 8, y * TS + 8]];
      for (let n = 0; n < 90; n++) {
        x += d[0]; y += d[1];
        if (x < 0 || x >= L.w || y < 0 || y >= L.rows) { seg.push([x * TS + 8, y * TS + 8]); break; }
        const v = L.g[y][x];
        if (v === 28) { seg.push([x * TS + 8, y * TS + 8]); d = reflejar(d, L.espejos[x + ',' + y] || 0); continue; }
        if (v === 30) { seg.push([x * TS + 8, y * TS + 8]); const r = L.receptores[x + ',' + y]; if (r && !r.ok) activarReceptor(r); break; }
        if (v && SOLID(v)) { seg.push([x * TS + 8 - d[0] * 8, y * TS + 8 - d[1] * 8]); break; }
      }
      L.rayos.push(seg);
    }
  }
  function activarReceptor(r) {
    r.ok = true; SFX.pelota(); mensaje(r.accion === 'abre' ? '¡La luz abrió la puerta!' : '¡La luz armó el camino!');
    const puff = (x, y) => { for (let i = 0; i < 4; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, t: 0, chispa: true }); };
    if (r.accion === 'abre') { for (let y = 0; y < L.base; y++) if (L.g[y][r.extra] === 5) { L.g[y][r.extra] = 0; puff(r.extra, y); } }
    else for (const [x, y] of r.extra) { L.g[y][x] = 2; puff(x, y); }
  }
  function actualizarW9(dt) {
    if (L.fuentes.length) trazarRayos();
    // piedritas que caen al lago: hacen ondas que muestran las piedras de verdad
    for (const b of L.tiros) {
      if (b.fin) continue;
      const cx = b.x + 3;
      if (b.y + 3 > PISO + 2 && L.agua.some(([a, z]) => cx >= a * TS && cx < (z + 1) * TS)) { b.fin = true; L.ondas.push({ x: cx, t: 0 }); SFX.caer(); }
    }
    for (const o of L.ondas) o.t += dt;
    L.ondas = L.ondas.filter(o => o.t < [6, 5, 4][SAVE.dif]);
  }
  function visibleOculta(x) {
    let k = 0; for (const o of L.ondas) { const d = Math.abs(o.x - x); if (d < 90) k = Math.max(k, Math.min(1, (1 - o.t / [6, 5, 4][SAVE.dif]) * 1.6) * (1 - d / 110)); }
    return k;
  }
  function dibujarW9() {
    for (const seg of L.rayos || []) {
      for (const [w, c] of [[5, 'rgba(255,250,200,0.25)'], [2, '#fff8c0']]) {
        ctx.strokeStyle = c; ctx.lineWidth = w + (w > 2 ? Math.sin(T * 10) : 0); ctx.beginPath();
        seg.forEach(([x, y], i) => { const px = Math.round(x - camX) + 0.5, py = Math.round(y + OY) + 0.5; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke();
      }
    }
    for (const o of L.ondas) { const x = Math.round(o.x - camX); for (let k = 0; k < 3; k++) { const r = (o.t * 30 + k * 10) % 50; ctx.strokeStyle = `rgba(220,240,255,${0.8 - r / 60})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x, PISO + 4 + OY, r, r / 4, 0, 0, 7); ctx.stroke(); } }
  }
  function dibujarTileW9(v, tx, ty, x, y) {
    if (v === 26) { ctx.globalAlpha = 0.85; ctx.drawImage(IMG[tema().bloques], 2 * 16, 0, 16, 16, x, y, 16, 16); ctx.globalAlpha = 1; return true; }
    if (v === 31) { const k = visibleOculta(tx * TS + 8); if (k > 0) { ctx.globalAlpha = k; ctx.drawImage(IMG[tema().bloques], 5 * 16, 0, 16, 16, x, y, 16, 16); ctx.globalAlpha = 1; } return true; }
    if (v === 28) {
      const o = L.espejos[tx + ',' + ty] || 0;
      ctx.fillStyle = '#28180f'; ctx.fillRect(x, y, 16, 16); ctx.fillStyle = '#8aa0c8'; ctx.fillRect(x + 1, y + 1, 14, 14); ctx.fillStyle = '#c8d8f0'; ctx.fillRect(x + 2, y + 2, 12, 12);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); if (o === 0) { ctx.moveTo(x + 3, y + 13); ctx.lineTo(x + 13, y + 3); } else { ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + 13, y + 13); } ctx.stroke();
      ctx.strokeStyle = '#5a7ab0'; ctx.lineWidth = 1; ctx.beginPath(); if (o === 0) { ctx.moveTo(x + 4, y + 14); ctx.lineTo(x + 14, y + 4); } else { ctx.moveTo(x + 4, y + 2); ctx.lineTo(x + 14, y + 12); } ctx.stroke();
      return true;
    }
    if (v === 29) { ctx.fillStyle = '#28180f'; ctx.fillRect(x, y, 16, 16); ctx.fillStyle = '#ffd23f'; ctx.fillRect(x + 1, y + 1, 14, 14); ctx.fillStyle = '#fff8c0'; ctx.beginPath(); ctx.arc(x + 8, y + 8, 4 + Math.sin(T * 6), 0, 7); ctx.fill(); return true; }
    if (v === 30) {
      const r = L.receptores[tx + ',' + ty], on = r && r.ok;
      ctx.fillStyle = '#28180f'; ctx.fillRect(x, y, 16, 16); ctx.fillStyle = on ? '#9dffa0' : '#5a5a7a'; ctx.fillRect(x + 1, y + 1, 14, 14);
      ctx.fillStyle = on ? '#ffffff' : '#8a8aa8'; ctx.beginPath(); ctx.moveTo(x + 8, y + 3); ctx.lineTo(x + 13, y + 8); ctx.lineTo(x + 8, y + 13); ctx.lineTo(x + 3, y + 8); ctx.fill();
      return true;
    }
    return false;
  }
  function sombraTile(v, tx, ty, x, y) {
    if (!tema().sombras || (v !== 2 && v !== 5) || ty >= L.base) return;
    const below = tile(tx, ty + 1); if (below && SOLID(below)) return;
    ctx.fillStyle = 'rgba(40,30,80,0.35)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 19, 8, 2.5, 0, 0, 7); ctx.fill();
  }
  // ------------------------------------------------------------------
  //  MUNDO 8: barriles, tobogán, nadar, medusas y peces globo
  // ------------------------------------------------------------------
  function enNado() {
    if (L.def.nado) return true;
    const cx = P.x + P.w / 2;
    return L.zonasNado.some(z => cx >= z.a && cx < z.z && P.y + P.h > z.top + 4);
  }
  function actualizarW8(dt) {
    // barriles que ruedan cuando Tula se inclina
    for (const s of L.barSpawn) {
      s.t -= dt;
      const d = s.x - P.x;
      if (s.t <= 0 && P.muerta <= 0 && d * -s.dir > 40 && Math.abs(d) < 280 && s.x - camX < W + 8 && s.x - camX > -8) {
        s.t = [4.2, 3.4, 2.8][SAVE.dif]; L.sacude = 0.5;
        L.barriles.push({ x: s.x, y: s.y - 15, w: 14, h: 14, vx: s.dir * [55, 66, 78][SAVE.dif], vy: 0, rot: 0, vivo: true });
        tone(70, now(), 0.4, 'triangle', 0.18, null, 50);
      }
    }
    L.sacude = Math.max(0, (L.sacude || 0) - dt);
    for (const br of L.barriles) {
      const vx = br.vx; br.vy = Math.min(br.vy + GRAV * dt, MAXFALL); mover(br, dt); br.rot += vx * dt * 0.08;
      if (br.choque) { br.vivo = false; romperBarril(br); continue; }
      br.vx = vx;
      if (br.y > L.rows * TS || br.x < camX - 60 || br.x > camX + W + 400) { br.vivo = false; continue; }
      if (P.muerta > 0) continue;
      if (P.tobo > 0 && overlap(P, br)) { br.vivo = false; romperBarril(br); continue; }
      if (overlap(P, br)) {
        if (P.vy > 0 && P.prevBottom <= br.y + 4) { br.vivo = false; romperBarril(br); P.vy = -260; SFX.pisar(); }
        else lastimar(br.x + 7);
      }
    }
    for (const b of L.tiros) for (const br of L.barriles) if (br.vivo && !b.fin && overlap(b, br)) { br.vivo = false; b.fin = true; romperBarril(br); }
    L.barriles = L.barriles.filter(b => b.vivo);
    // tobogán: en la bajada, abajo = deslizarse rapidísimo y voltear lo que encuentre
    P.tobo = Math.max(0, (P.tobo || 0) - dt);
    const cx = P.x + P.w / 2, tz = L.tobos.find(z => cx >= z.a && cx < z.z);
    if (tz && inp.down && P.muerta <= 0) { P.tobo = 0.25; P.vx = tz.dir * [190, 210, 230][SAVE.dif]; P.face = tz.dir; if (!L.toboSon || T - L.toboSon > 0.5) { L.toboSon = T; noise(now(), 0.4, 0.05, 2500); } }
    if (P.tobo > 0) {
      for (const c of L.cangrejos) if (c.vivo && !c.volteado && overlap(P, c)) { c.volteado = true; c.vy = -220; SFX.pisar(); cuenta++; }
    }
    // medusas y peces globo
    for (const m of L.bichos) {
      if (!m.vivo) { m.muerto = (m.muerto || 0) + dt; continue; }
      m.t += dt;
      if (m.tipo === 'medusa') m.y = m.y0 + Math.sin(m.t * 1.4) * m.amp * TS;
      if (m.tipo === 'pez') {
        m.x += m.dir * [18, 24, 30][SAVE.dif] * dt; if (m.x < m.x0 - m.ancho * TS || m.x > m.x0 + m.ancho * TS) m.dir *= -1;
        m.inflado = (m.t % 4) > 2.6; const r = m.inflado ? 8 : 5; m.hx = m.x + 8 - r; m.hy = m.y + 8 - r; m.hw = r * 2; m.hh = r * 2;
      } else { m.hx = m.x + 2; m.hy = m.y + 1; m.hw = 12; m.hh = 13; }
      const hb = { x: m.hx, y: m.hy, w: m.hw, h: m.hh };
      if (P.muerta <= 0 && overlap(P, hb)) lastimar(m.x + 8);
      for (const b of L.tiros) if (!b.fin && overlap(b, hb)) { b.fin = true; m.vivo = false; SFX.pisar(); for (let i = 0; i < 6; i++) L.piezas.push({ x: m.x + 8, y: m.y + 8, vx: (Math.random() - .5) * 90, vy: -40 - Math.random() * 60, t: 0, gota: true }); }
    }
    // burbujitas que suben cuando Cata nada
    if (P.nada && Math.random() < dt * 3) L.burbus.push({ x: P.x + P.w / 2 + P.face * 4, y: P.y + 4, t: 0 });
    for (const q of L.burbus) { q.t += dt; q.y -= 30 * dt; q.x += Math.sin(q.t * 8) * 0.3; }
    L.burbus = L.burbus.filter(q => q.t < 1.6);
  }
  function romperBarril(br) {
    SFX.romper();
    for (let i = 0; i < 6; i++) L.piezas.push({ x: br.x + 7, y: br.y + 7, vx: (Math.random() - .5) * 140, vy: -100 - Math.random() * 100, t: 0, color: i % 2 ? '#aa6e3c' : '#5a5a64' });
  }
  function dibujarW8() {
    for (const z of L.tobos) {
      const x = Math.round(z.a - camX); if (x > W || z.z - camX < 0) continue;
      if (Math.floor(T * 2) % 2) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x + 4, PISO - 34 + OY, 10, 2); ctx.fillRect(x + 12, PISO - 36 + OY, 2, 6); }
    }
    for (const br of L.barriles) { const f = ((Math.floor(br.rot * 2) % 4) + 4) % 4; ctx.drawImage(IMG.barril, f * 16, 0, 16, 16, Math.round(br.x - 1 - camX), Math.round(br.y - 2 + OY), 16, 16); }
    for (const s of L.barSpawn) {   // la pila de barriles
      const x = Math.round(s.x - camX); if (x < -40 || x > W + 20) continue;
      for (const [dx, dy] of [[0, 0], [14, 0], [7, -13]]) ctx.drawImage(IMG.barril, 0, 0, 16, 16, x + dx - 7, s.y - 16 + dy + OY, 16, 16);
    }
    for (const m of L.bichos) {
      if (!m.vivo) continue;
      const x = Math.round(m.x - camX), y = Math.round(m.y + OY); if (x < -20 || x > W + 20) continue;
      if (m.tipo === 'medusa') ctx.drawImage(IMG.medusa, (Math.floor(m.t * 3) % 2) * 16, 0, 16, 16, x, y, 16, 16);
      else { if (m.dir > 0) { ctx.save(); ctx.translate(x + 16, y); ctx.scale(-1, 1); ctx.drawImage(IMG.pezglobo, m.inflado ? 16 : 0, 0, 16, 16, 0, 0, 16, 16); ctx.restore(); } else ctx.drawImage(IMG.pezglobo, m.inflado ? 16 : 0, 0, 16, 16, x, y, 16, 16); }
    }
  }
  function dibujarAgua8() {
    const zs = L.def.nado ? [{ a: 0, z: L.w * TS, top: 0 }] : L.zonasNado;
    for (const z of zs) {
      const x0 = Math.max(0, Math.round(z.a - camX)), x1 = Math.min(W, Math.round(z.z - camX)); if (x1 <= x0) continue;
      const y0 = Math.round(z.top + OY);
      ctx.fillStyle = 'rgba(40,120,200,0.28)'; ctx.fillRect(x0, y0, x1 - x0, H - y0);
      if (!L.def.nado) { ctx.fillStyle = 'rgba(200,240,255,0.7)'; for (let k = x0; k < x1; k += 6) ctx.fillRect(k, y0 + Math.round(Math.sin(T * 3 + k * 0.2)), 4, 1); }
    }
    if (L.def.nado) for (let k = 0; k < 5; k++) { ctx.fillStyle = 'rgba(255,255,255,0.06)'; const x = ((k * 77 - camX * 0.3 + T * 6) % 360 + 360) % 360 - 20; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 20, 0); ctx.lineTo(x + 50, H); ctx.lineTo(x + 30, H); ctx.fill(); }
    for (const q of L.burbus) { ctx.strokeStyle = 'rgba(220,245,255,0.8)'; ctx.beginPath(); ctx.arc(Math.round(q.x - camX), Math.round(q.y + OY), 1.5, 0, 7); ctx.stroke(); }
  }
  // ------------------------------------------------------------------
  //  MUNDO 7: bloques que cantan (Simón), balsa, troncos y cuerdas
  // ------------------------------------------------------------------
  const COLS = ['#e63c46', '#3c82e6', '#f5d23c', '#5ac86e'], TONOS = [262, 330, 392, 523];
  const notaSimon = c => { const t = now(); tone(TONOS[c], t, 0.32, 'triangle', 0.16); tone(TONOS[c] * 2, t, 0.18, 'square', 0.03); };
  function simonDe(tx, ty) { for (const k in L.simones) { const s = L.simones[k]; const bl = s.bl.find(q => q.tx === tx && q.ty === ty); if (bl) return [s, bl]; } return [null, null]; }
  function nuevaSecuencia(s) {
    const cs = [...new Set(s.bl.map(q => q.c))]; s.seq = [];
    while (s.seq.length < s.largo) { const c = cs[Math.floor(Math.random() * cs.length)]; if (s.seq.length && c === s.seq[s.seq.length - 1] && cs.length > 2) continue; s.seq.push(c); }
  }
  function mostrarSimon(s, espera) { s.est = 'muestra'; s.t = -(espera || 0.6); s.k = -1; s.i = 0; }
  function golpeSimon(tx, ty) {
    const [s, bl] = simonDe(tx, ty); L.bumps.push({ tx, ty, t: 0 });
    if (!s) return;
    bl.luz = 0.35; notaSimon(bl.c);
    if (s.est !== 'espera') return;
    if (bl.c === s.seq[s.i]) {
      s.i++;
      if (s.i >= s.seq.length) simonResuelto(s);
    } else {
      tone(140, now(), 0.35, 'sawtooth', 0.08, null, 90);
      if (s.abre === 'jefe') { lastimar(B ? B.x + 16 : P.x); mensaje('¡Uy! Escuchá otra vez'); }
      else mensaje('¡Casi! Escuchá otra vez');
      mostrarSimon(s, 1.2);
    }
  }
  function simonResuelto(s) {
    s.est = 'ok'; SFX.pelota();
    if (s.abre === 'jefe') { B.rondas++; if (B.rondas >= B.necesita) { B.est = 'vencido'; B.t = 0; stopSong(); setTimeout(() => SFX.victoria(), 500); mensaje('¡Lo lograste!'); } else { if (B.rondas % 2 === 0) s.largo++; if (B.rondas === Math.floor(B.necesita / 2)) { const cs = s.bl.map(q => q.c); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * i); [cs[i], cs[j]] = [cs[j], cs[i]]; } s.bl.forEach((q, i) => q.c = cs[i]); mensaje('¡Desafino cambió los colores de lugar!'); } else mensaje(`¡Bien! Ronda ${B.rondas + 1}`); setTimeout(() => { if (s.est === 'ok') { nuevaSecuencia(s); mostrarSimon(s, 1.2); } }, 1300); } return; }
    mensaje('¡Bien! ¡Sonó la melodía!');
    const puff = (x, y) => { for (let i = 0; i < 4; i++) L.piezas.push({ x: x * TS + 8, y: y * TS + 8, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, t: 0, chispa: true }); };
    if (s.abre === 'pared') { for (let y = 0; y < L.base; y++) if (L.g[y][s.extra] === 5) { L.g[y][s.extra] = 0; puff(s.extra, y); } }
    if (s.abre === 'puente') { for (let x = s.extra[0]; x <= s.extra[1]; x++) { L.g[L.base][x] = 1; puff(x, L.base); } }
  }
  function dibujarSimon(tx, ty, x, y) {
    const [s, bl] = simonDe(tx, ty); if (!bl) return;
    const c = COLS[bl.c], on = bl.luz > 0;
    ctx.fillStyle = '#28180f'; ctx.fillRect(x, y, 16, 16);
    ctx.fillStyle = c; ctx.globalAlpha = on ? 1 : 0.62; ctx.fillRect(x + 1, y + 1, 14, 14); ctx.globalAlpha = 1;
    if (on) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(x + 1, y + 1, 14, 14); ctx.fillStyle = c; ctx.globalAlpha = 0.5; ctx.fillRect(x - 3, y - 3, 22, 22); ctx.globalAlpha = 1; }
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 2, y + 2, 4, 1);
    ctx.fillStyle = '#28180f'; ctx.fillRect(x + 5, y + 9, 4, 3); ctx.fillRect(x + 8, y + 3, 1, 7); ctx.fillRect(x + 9, y + 3, 3, 1);
  }
  function moverEspecial(p, dt) {
    if (p.balsa) {
      if (P.muerta > 0) { p.x = p.bx; p.va = false; p.mx = 0; p.my = 0; L.troncosR = []; return; }
      if (P.plat === p) p.va = true;
      const vx = p.va && p.x < p.fin ? [42, 50, 58][SAVE.dif] : 0;
      const ny = p.by + Math.sin(T * 3) * 1.5;
      p.mx = vx * dt; p.my = ny - p.y; p.x += p.mx; p.y = ny;
      // si salta desde la balsa, la balsa la acompaña (no se queda atrás)
      if (vx && P.plat !== p && P.x + P.w > p.x - 10 && P.x < p.x + p.w + 10 && P.y + P.h <= p.y + 2) P.x += p.mx;
      return;
    }
    // cuerda: vibraciones que viajan de punta a punta
    p.mx = 0; p.my = 0; p.vt -= dt;
    if (p.vt <= 0) { p.vt = p.cada; p.vibs.push({ s: p.dir > 0 ? 0 : p.w }); }
    for (const v of p.vibs) { v.s += p.dir * [55, 68, 80][SAVE.dif] * dt; if (v.s < -4 || v.s > p.w + 4) v.fin = true;
      if (P.plat === p && P.muerta <= 0 && Math.abs(p.x + v.s - (P.x + P.w / 2)) < 7) {
        P.vy = -240; P.vx = -[40, 55, 70][SAVE.dif]; P.knock = 0.35; P.suelo = false; P.plat = null; tone(196 + Math.random() * 60, now(), 0.25, 'triangle', 0.14, null, 98);
      } }
    p.vibs = p.vibs.filter(v => !v.fin);
  }
  function actualizarW7(dt) {
    for (const k in L.simones) {
      const s = L.simones[k];
      for (const q of s.bl) q.luz = Math.max(0, q.luz - dt);
      if (s.est === 'dormido') {
        const x0 = Math.min(...s.bl.map(q => q.tx)) * TS - 56, x1 = Math.max(...s.bl.map(q => q.tx)) * TS + 72;
        const yb = Math.max(...s.bl.map(q => q.ty)) * TS;
        if (P.muerta <= 0 && P.x > x0 && P.x < x1 && Math.abs(P.y - yb) < 110) { nuevaSecuencia(s); mostrarSimon(s, 0.5); mensaje(s.abre === 'jefe' ? '¡Escuchá a Desafino y repetí!' : '¡Escuchá!'); }
      } else if (s.est === 'muestra') {
        s.t += dt; const paso = [0.85, 0.7, 0.55][SAVE.dif], k2 = Math.floor(s.t / paso);
        if (s.t >= 0 && k2 !== s.k && k2 < s.seq.length) { s.k = k2; const q = s.bl.find(q => q.c === s.seq[k2]); q.luz = paso * 0.75; notaSimon(q.c); if (B && B.desafino) B.batuta = 0.3; }
        if (s.t > s.seq.length * paso + 0.1) { s.est = 'espera'; s.i = 0; if (s.abre !== 'jefe') mensaje('¡Ahora vos! Golpealos desde abajo'); }
      }
    }
    // troncos que bajan por el río hacia la balsa
    const balsa = L.plats.find(p => p.balsa && p.va && p.x < p.fin);
    if (balsa && P.muerta <= 0 && L.zonasT.some(z => balsa.x > z.a - 40 && balsa.x < z.z)) {
      L.tronT = (L.tronT == null ? 1.5 : L.tronT) - dt;
      if (L.tronT <= 0) { L.tronT = [3.0, 2.4, 1.9][SAVE.dif] + Math.random() * 0.8; L.troncosR.push({ x: camX + W + 10, y: balsa.y - 10, w: 22, h: 9, vx: -[38, 46, 54][SAVE.dif] }); }
    }
    for (const t of L.troncosR) {
      t.x += t.vx * dt; const bal = L.plats.find(p => p.balsa); if (bal) t.y = bal.y - 10 + Math.sin(T * 5 + t.x * 0.05) * 1;
      if (t.x < camX - 40) t.fin = true;
      if (P.muerta <= 0 && P.inv <= 0 && overlap(P, { x: t.x + 2, y: t.y + 2, w: t.w - 4, h: t.h - 2 })) { lastimar(t.x + 11); P.vx = 0; P.knock = 0; P.vy = Math.min(P.vy, -120); }
    }
    L.troncosR = L.troncosR.filter(t => !t.fin);
  }
  function dibujarW7() {
    for (const p of L.plats) {
      const x = Math.round(p.x - camX), y = Math.round(p.y + OY); if (x < -p.w - 10 || x > W + 10) continue;
      if (p.balsa) {
        ctx.fillStyle = '#28180f'; ctx.fillRect(x - 1, y - 1, 42, 10);
        for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#b07a40' : '#c88c4c'; ctx.fillRect(x + k * 8, y, 7, 8); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x + k * 8, y + 6, 7, 2); }
        ctx.fillStyle = '#e8d8b0'; ctx.fillRect(x + 4, y + 3, 32, 1);
        ctx.fillStyle = '#ffffff'; if (p.va && p.x < p.fin) for (let k = 0; k < 3; k++) ctx.fillRect(x - 4 - k * 5, y + 7 + (Math.floor(T * 8 + k) % 2), 3, 1);
      } else if (p.cuerda) {
        ctx.fillStyle = '#6a3a1a'; ctx.fillRect(x - 3, y - 4, 4, 10); ctx.fillRect(x + p.w - 1, y - 4, 4, 10);
        ctx.fillStyle = '#ffe9a0';
        for (let k = 0; k < p.w; k += 2) { let dy = 0; for (const v of p.vibs) { const d = k - v.s; if (Math.abs(d) < 10) dy -= Math.cos(d / 10 * Math.PI / 2) * 4 * Math.sin(T * 30 + k); } ctx.fillRect(x + k, Math.round(y + dy), 2, 2); }
        ctx.fillStyle = 'rgba(255,233,160,0.35)'; ctx.fillRect(x, y + 2, p.w, 1);
      } else if (p.compas) {
        ctx.fillStyle = '#28180f'; ctx.fillRect(x - 1, y - 1, 34, 10); ctx.fillStyle = '#d04040'; ctx.fillRect(x, y + 2, 32, 6); ctx.fillStyle = '#f0e6d0'; ctx.fillRect(x, y, 32, 3);
        ctx.fillStyle = '#ffd23f'; for (let k = 3; k < 32; k += 6) ctx.fillRect(x + k, y + 4, 2, 3);
      }
    }
    for (const t of L.troncosR) ctx.drawImage(IMG.tronco_rio, Math.round(t.x - camX), Math.round(t.y + OY));
    // Desafino arriba, dirigiendo
    if (B && B.desafino) {
      const f = B.est === 'vencido' ? 2 : (B.batuta > 0 ? 1 : 0);
      ctx.drawImage(IMG.desafino, f * 32, 0, 32, 40, Math.round(B.x - camX), Math.round(B.y + Math.sin(T * 2) * 2 + OY), 32, 40);
      if (B.est === 'vencido') for (let i = 0; i < 4; i++) { const a = T * 3 + i * 1.6; ctx.drawImage(IMG[['nota_r', 'nota_a', 'nota_y', 'nota_r'][i]], Math.round(B.x + 10 + Math.cos(a) * 26 - camX), Math.round(B.y + 10 + Math.sin(a) * 10 + OY)); }
    }
  }
  function nuevoDesafino() { return { desafino: true, x: 9.5 * TS - 16 + 8, y: 8, w: 32, h: 40, rondas: 0, necesita: [5, 6, 8][SAVE.dif], est: 'dirige', t: 0, batuta: 0 }; }
  function actualizarDesafino(dt) {
    B.batuta = Math.max(0, B.batuta - dt);
    if (B.est === 'vencido') { B.t += dt; if (B.t > 4 && st === 'jugar') { st = 'jefeFin'; SAVE.hechos[L.id] = true; guardar(); go('historieta', 'fin-jefe-7'); } }
  }

  // ------------------------------------------------------------------
  //  DIBUJO
  // ------------------------------------------------------------------
  function dibujarTile(v, tx, ty, ox, oy) {
    const x = tx * TS + ox, y = ty * TS + oy;
    let i = 0;
    if (v === 1) i = tile(tx, ty - 1) === 1 ? 1 : 0;
    else i = v;
    if (v === 23) { ctx.fillStyle = 'rgba(160,220,255,0.18)'; for (let k = 0; k < 16; k += 4) ctx.fillRect(x + k, y, 2, 1); return; }
    if (v === 24) i = 23;
    if (v === 25) { dibujarSimon(tx, ty, x, y); return; }
    if (v >= 26 && v <= 31 && dibujarTileW9(v, tx, ty, x, y)) return;
    sombraTile(v, tx, ty, x, y);
    if (v >= 11 && v <= 13 || v === 15 || v === 16) {
      const resta = v <= 13 ? L.color[v - 11] : pasarela(v - 15), col = ['#e63c46', '#3c82e6', '#f5d23c', 0, '#ff96b4', '#78c8ff'][v - 11];
      if (resta <= 0) { // apagado: solo el contorno punteado
        ctx.fillStyle = col; const h = v <= 13 ? 16 : 5;
        for (let k = 0; k < 16; k += 4) { ctx.fillRect(x + k, y, 2, 1); ctx.fillRect(x + k, y + h - 1, 2, 1); }
        for (let k = 0; k < h; k += 4) { ctx.fillRect(x, y + k, 1, 2); ctx.fillRect(x + 15, y + k, 1, 2); }
        return;
      }
      if (resta < 1.2 && Math.floor(T * 10) % 2) { ctx.globalAlpha = 0.35; ctx.drawImage(IMG[tema().bloques], i * 16, 0, 16, 16, x, y, 16, 16); ctx.globalAlpha = 1; return; }
    }
    ctx.drawImage(IMG[tema().bloques], i * 16, 0, 16, 16, x, y, 16, 16);
  }
  function dibujarCata() {
    if (P.muerta > 0 && P.vidas > 0) return;
    if (P.pegote > 0) { const img = P.grande ? IMG.cataGrande : IMG.cataChica; const fh = img.height; const vis = Math.max(6, Math.round(fh * (P.pegote / 1.2)));
      ctx.drawImage(img, 3 * 16, 0, 16, vis, Math.round(P.x - 3 - camX), PISO + 6 + OY - vis, 16, vis);
      ctx.fillStyle = '#6b3818'; ctx.fillRect(Math.round(P.x - 5 - camX), PISO + 4 + OY, 20, 3); return; }
    if (P.inv > 0 && Math.floor(T * 16) % 2) return;
    const img = P.grande ? IMG.cataGrande : IMG.cataChica;
    const fh = img.height;
    let f = 0;
    if (P.esc || P.trepa) f = Math.floor(P.walk) % 2 ? 1 : 2;
    else if ((!P.suelo || P.liana) && st === 'jugar') f = 3;
    else if (Math.abs(P.vx) > 8 || (st === 'meta' && P.festejo)) f = Math.floor(P.walk) % 2 ? 1 : 2;
    if (st === 'meta' && !P.festejo) f = 3;
    let x = Math.round(P.x - 3 - camX), y = Math.round(P.y + P.h - fh + OY);
    if (P.vuela) {
      const k = P.desinfla > 0 ? Math.max(0.4, P.desinfla / 1.4) : 1, bw = Math.round(24 * k), bh = Math.round(32 * k);
      ctx.drawImage(IMG.bombo, 0, 0, 24, 32, Math.round(P.x + P.w / 2 - bw / 2 - camX), Math.round(P.y - bh + 4 + OY), bw, bh);
      if (!P.suelo) f = 3;
    }
    if (P.monta) {
      const tx = Math.round(P.x - 7 - camX), ty = Math.round(P.y + P.h - 18 + OY), tf = P.suelo && Math.abs(P.vx) > 8 ? Math.floor(P.walk) % 2 : 0;
      ctx.save(); if (P.face < 0) { ctx.translate(tx + 24, ty); ctx.scale(-1, 1); ctx.drawImage(IMG.tilo, tf * 24, 0, 24, 18, 0, 0, 24, 18); } else ctx.drawImage(IMG.tilo, tf * 24, 0, 24, 18, tx, ty, 24, 18); ctx.restore();
      y = Math.round(P.y + P.h - 12 - fh + OY); f = 3;
    }
    if (L.def.patineta) {
      y -= 4; if (st === 'jugar') f = 0;
      const bx = Math.round(P.x + P.w / 2 - 10 - camX), by = Math.round(P.y + P.h - 4 + OY);
      ctx.fillStyle = '#d0402a'; ctx.fillRect(bx + 1, by, 18, 2); ctx.fillRect(bx, by - 1, 2, 2); ctx.fillRect(bx + 18, by - 1, 2, 2);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(bx + 4, by + 1, 12, 1);
      ctx.fillStyle = '#2a2a3a'; ctx.fillRect(bx + 3, by + 2, 3, 2); ctx.fillRect(bx + 14, by + 2, 3, 2);
      if (inp.a && Math.abs(P.vx) > 60 && st === 'jugar') { ctx.fillStyle = Math.floor(T * 20) % 2 ? '#ffd23f' : '#ff8a3a'; const d = P.face > 0 ? -1 : 1; ctx.fillRect(bx + (d > 0 ? 21 : -4), by, 3, 2); ctx.fillRect(bx + (d > 0 ? 24 : -7), by + 1, 2, 1); }
    }
    ctx.save();
    if (P.tobo > 0) { ctx.translate(0, y + fh); ctx.scale(1, 0.68); ctx.translate(0, -(y + fh)); ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let k = 0; k < 3; k++) ctx.fillRect(Math.round(P.x - camX - P.face * (8 + k * 6)), y + 8 + k * 5, 5, 1); }
    if (P.alrev) { y = Math.round(P.y + OY); ctx.translate(0, y * 2 + fh); ctx.scale(1, -1); }
    if (P.face < 0) { ctx.translate(x + 16, y); ctx.scale(-1, 1); ctx.drawImage(img, f * 16, 0, 16, fh, 0, 0, 16, fh); }
    else ctx.drawImage(img, f * 16, 0, 16, fh, x, y, 16, fh);
    ctx.restore();
  }
  // punto de control: una boya con la brújula de Cata que se enciende
  function dibujarBoya(x, y, ok) {
    x = Math.round(x); const b = Math.round(Math.sin(T * 2 + x) * 1);
    ctx.fillStyle = '#28180f'; ctx.fillRect(x - 1, y - 30 + b, 3, 30 - b);
    ctx.fillStyle = ok ? '#e8e0d0' : '#a8a0a0'; ctx.fillRect(x, y - 30 + b, 1, 30 - b);
    ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 5, y - 8); ctx.lineTo(x + 6, y - 8); ctx.lineTo(x + 8, y); ctx.fill();
    ctx.fillStyle = ok ? '#e63c46' : '#8a8090'; ctx.beginPath(); ctx.moveTo(x - 6, y - 1); ctx.lineTo(x - 4, y - 7); ctx.lineTo(x + 5, y - 7); ctx.lineTo(x + 7, y - 1); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 4, y - 5, 10, 2);
    const cy = y - 36 + b;
    if (ok) { ctx.globalAlpha = 0.35 + 0.2 * Math.sin(T * 5); ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(x + 0.5, cy, 11, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.arc(x + 0.5, cy, 7, 0, 7); ctx.fill();
    ctx.fillStyle = ok ? '#ffd23f' : '#9a9aa8'; ctx.beginPath(); ctx.arc(x + 0.5, cy, 6, 0, 7); ctx.fill();
    ctx.fillStyle = ok ? '#fff8d8' : '#c8c8d0'; ctx.beginPath(); ctx.arc(x + 0.5, cy, 4, 0, 7); ctx.fill();
    const a = ok ? T * 4 : -0.6;   // la aguja gira cuando está encendida
    ctx.strokeStyle = '#e63c46'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 0.5, cy); ctx.lineTo(x + 0.5 + Math.cos(a) * 4, cy + Math.sin(a) * 4); ctx.stroke();
    ctx.strokeStyle = '#28180f'; ctx.beginPath(); ctx.moveTo(x + 0.5, cy); ctx.lineTo(x + 0.5 - Math.cos(a) * 3, cy - Math.sin(a) * 3); ctx.stroke();
  }
  function dibujarMundo() {
    dibujarFondo(camX);
    const c0 = Math.max(0, Math.floor(camX / TS)), c1 = Math.min(L.w - 1, c0 + 21);
    // bandera de meta
    if (L.meta && tema().final === 'telescopio') {
      const mx = Math.round(L.meta.x - 4 - camX), py = L.meta.piso + OY;
      ctx.drawImage(IMG.telescopio, mx, py - 15);
      if (st === 'meta' && stT > 0.6) { // la constelación de la estrella
        const pts = [[60, 30], [90, 22], [118, 34], [104, 56], [74, 52]], k = Math.min(1, (stT - 0.6) / 1.5);
        ctx.strokeStyle = 'rgba(255,240,160,0.8)'; ctx.lineWidth = 1; ctx.beginPath();
        pts.forEach((p, i) => { const q = pts[(i + 2) % 5]; if (i / 5 < k) { ctx.moveTo(p[0] + 140, p[1] + 10); ctx.lineTo(q[0] + 140, q[1] + 10); } }); ctx.stroke();
        pts.forEach(p => ctx.drawImage(IMG.estrellita_chica, p[0] + 136, p[1] + 6));
      }
    } else if (L.meta && tema().final === 'cofre') {
      const mx = Math.round(L.meta.x + 8 - camX), py = L.meta.piso + OY, ab = st === 'meta' && L.meta.listo;
      ctx.save(); ctx.translate(mx, py - 22); ctx.scale(2, 2); ctx.drawImage(ab ? IMG.cofre_ab : IMG.cofre, 0, 0); ctx.restore();
      if (!ab && Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, mx + 22, py - 26, 5, 5);
      if (ab) { ctx.globalAlpha = 0.5 + 0.3 * Math.sin(T * 8); ctx.fillStyle = '#ffe08a'; ctx.fillRect(mx + 4, py - 30, 18, 8); ctx.globalAlpha = 1; }
    } else if (L.meta && tema().final === 'cucurucho') {
      const mx = Math.round(L.meta.x + 8 - camX), py = L.meta.piso + OY;
      ctx.save(); ctx.translate(mx, py - 34); ctx.scale(2, 2); ctx.drawImage(IMG.cucurucho, 0, 0); ctx.restore();
      const n = st === 'meta' ? Math.min(3, Math.floor(stT / 0.5)) : 0, bs = ['bocha_f', 'bocha_m', 'bocha_v'];
      for (let i = 0; i < n; i++) ctx.drawImage(IMG[bs[i]], mx + 4, py - 42 - i * 9);
      if (n >= 3) { ctx.fillStyle = '#e63c46'; ctx.beginPath(); ctx.arc(mx + 10, py - 68, 3, 0, 7); ctx.fill(); ctx.fillStyle = '#5a8a3a'; ctx.fillRect(mx + 10, py - 74, 1, 4); }
      if (st !== 'meta' && Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, mx + 20, py - 36, 5, 5);
    } else if (L.meta && tema().final === 'pintura') {
      const mx = Math.round(L.meta.x + 4 - camX), py = L.meta.piso + OY;
      ctx.fillStyle = '#8a5a2a'; ctx.fillRect(mx + 2, py - 30, 2, 30); ctx.fillRect(mx + 22, py - 30, 2, 30); ctx.fillRect(mx + 12, py - 34, 2, 34);
      ctx.fillStyle = '#28180f'; ctx.fillRect(mx - 1, py - 34, 28, 22); ctx.fillStyle = '#ffffff'; ctx.fillRect(mx, py - 33, 26, 20);
      if (st === 'meta' && L.meta.listo) { const cols = ['#e63c46', '#ffa040', '#f5d23c', '#5ac86e', '#3c82e6', '#a070ff'], k = Math.min(6, Math.floor((stT - 0.6) * 4)); for (let i = 0; i < k; i++) { ctx.fillStyle = cols[i]; ctx.fillRect(mx + 2, py - 31 + i * 3, 22, 3); } }
      else if (Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, mx + 20, py - 38, 5, 5);
    } else if (L.meta && tema().final === 'brujula') {
      const mx = Math.round(L.meta.x + 4 - camX), py = L.meta.piso + OY, sube = st === 'meta' ? Math.min(30, stT * 30) : 0;
      ctx.fillStyle = '#e8eef8'; ctx.beginPath(); ctx.ellipse(mx + 8, py - 3, 16, 5, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = 0.4 + 0.3 * Math.sin(T * 4); ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(mx + 8, py - 16 - sube, 11, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      ctx.drawImage(IMG.fragmento, mx, py - 24 - sube);
    } else if (L.meta && tema().final === 'prisma') {
      const mx = Math.round(L.meta.x + 10 - camX), py = L.meta.piso + OY;
      if (st === 'meta' && stT > 0.6) { const k = Math.min(1, (stT - 0.6) / 0.8); ['#ff5a6e', '#ffa040', '#ffe050', '#5ad070', '#50a0ff', '#a070ff'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx + 8, py - 20); ctx.lineTo(mx + 8 + Math.cos(-0.3 - i * 0.18) * 200 * k, py - 20 + Math.sin(-0.3 - i * 0.18) * 200 * k); ctx.stroke(); }); }
      ctx.fillStyle = '#28180f'; ctx.beginPath(); ctx.moveTo(mx + 8, py - 36); ctx.lineTo(mx + 18, py - 18); ctx.lineTo(mx + 13, py); ctx.lineTo(mx + 3, py); ctx.lineTo(mx - 2, py - 18); ctx.fill();
      ctx.fillStyle = '#c8e0ff'; ctx.beginPath(); ctx.moveTo(mx + 8, py - 34); ctx.lineTo(mx + 16, py - 18); ctx.lineTo(mx + 12, py - 1); ctx.lineTo(mx + 4, py - 1); ctx.lineTo(mx, py - 18); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(mx + 4, py - 24, 2, 8); if (Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, mx + 12, py - 34, 5, 5);
    } else if (L.meta && tema().final === 'caracola') {
      const mx = Math.round(L.meta.x + 6 - camX), py = L.meta.piso + OY;
      ctx.save(); ctx.translate(mx, py - 14); ctx.scale(2, 2); ctx.drawImage(IMG.caracola, 0, -5); ctx.restore();
      if (st === 'meta' && L.meta.sopla) for (let k = 0; k < 3; k++) { const r = ((stT * 40 + k * 18) % 54); ctx.strokeStyle = `rgba(255,255,255,${1 - r / 54})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx + 28, py - 14, r, -0.8, 0.8); ctx.stroke(); }
    } else if (L.meta && tema().final === 'tambor') {
      const mx = Math.round(L.meta.x - 4 - camX), py = L.meta.piso + OY, sq = st === 'meta' && L.meta.toca && Math.abs(Math.sin(stT * 5)) < 0.25 ? 2 : 0;
      ctx.fillStyle = '#28180f'; ctx.fillRect(mx - 1, py - 19 + sq, 34, 19 - sq); ctx.fillStyle = '#d04040'; ctx.fillRect(mx, py - 15 + sq, 32, 15 - sq);
      ctx.fillStyle = '#ffd23f'; for (let k = 0; k < 32; k += 6) { ctx.fillRect(mx + k, py - 14 + sq, 2, 13 - sq); }
      ctx.fillStyle = '#f0e6d0'; ctx.fillRect(mx, py - 18 + sq, 32, 4); ctx.fillStyle = '#ffffff'; ctx.fillRect(mx + 3, py - 18 + sq, 10, 1);
      if (st !== 'meta' && Math.floor(T * 2) % 2) ctx.drawImage(IMG.nota_y, mx + 10, py - 34 + Math.round(Math.sin(T * 3) * 2));
    } else if (L.meta && tema().final === 'globo') {
      const mx = Math.round(L.meta.x - 10 - camX), py = L.meta.piso + OY - (L.meta.alto || 0);
      ctx.drawImage(IMG.globo_final, mx, Math.round(py - 56 + Math.sin(T * 2) * 1.5));
    } else if (L.meta && tema().final === 'nido') {
      const mx = Math.round(L.meta.x + 6 - camX), py = L.meta.piso + OY;
      ctx.drawImage(IMG.nido, mx - 8, py - 14);
      if (!L.meta.roto) { const sh = Math.floor(T * 3) % 4 === 0 ? 1 : 0; ctx.drawImage(IMG.huevo, 0, 0, 16, 18, mx + 4 + sh, py - 26, 16, 18); if (Math.floor(T * 2) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, mx + 18, py - 28, 5, 5); }
      else {
        ctx.drawImage(IMG.huevo, 16, 0, 16, 18, mx + 4, py - 22, 16, 18);
        const salto = Math.abs(Math.sin(stT * 6)) * 14;
        ctx.drawImage(IMG.bebe, mx + 6, Math.round(py - 22 - salto));
        if (stT > 1.2) for (let i = 0; i < 3; i++) { const a = T * 4 + i * 2.1; ctx.fillStyle = ['#ff6b8a', '#ffd23f', '#9dffa0'][i]; ctx.fillRect(Math.round(mx + 12 + Math.cos(a) * 16), Math.round(py - 36 - salto / 2 + Math.sin(a) * 6), 3, 3); }
      }
    } else if (L.meta) {
      const mx = L.meta.x - camX;
      ctx.fillStyle = '#e8e0d0'; ctx.fillRect(mx, L.meta.top + OY, 2, L.meta.piso - L.meta.top);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(mx - 2, L.meta.top + OY - 4, 6, 5);
      ctx.drawImage(IMG.bandera, mx - 12, Math.round(L.meta.flagY + OY));
      ctx.drawImage(IMG[tema().bloques], 5 * 16, 0, 16, 16, mx - 7, L.meta.piso - TS + OY, 16, 16);
    }
    for (const k of L.controles) {
      const kx = k.x - camX; if (kx < -20 || kx > W + 20) continue;
      dibujarBoya(kx, k.y + OY, k.ok);
    }
    // charcos
    for (const [a, z] of L.agua) {
      const x0 = a * TS - camX, w = (z - a + 1) * TS; if (x0 > W || x0 + w < 0) continue;
      const ag = tema().agua || ['#2e6fb0', '#5ea8e0', '#bfe4ff'];
      ctx.fillStyle = ag[0]; ctx.fillRect(x0, PISO + 6 + OY, w, 40);
      ctx.fillStyle = ag[1]; ctx.fillRect(x0, PISO + 6 + OY, w, 2);
      ctx.fillStyle = ag[2]; for (let k = 0; k < w; k += 8) if ((Math.floor(T * 3) + k / 8) % 3 === 0) ctx.fillRect(x0 + k + 2, PISO + 7 + OY, 3, 1);
    }
    // lagos de chocolate
    for (const [a, z] of L.lagos) {
      const x0 = a * TS - camX, w = (z - a + 1) * TS; if (x0 > W || x0 + w < 0) continue;
      ctx.fillStyle = '#6b3818'; ctx.fillRect(x0, PISO + 5 + OY, w, 40);
      ctx.fillStyle = '#8a4c24'; ctx.fillRect(x0, PISO + 5 + OY, w, 2);
      ctx.fillStyle = '#a5683c'; for (let k = 0; k < w; k += 10) { const yy = Math.round(Math.sin(T * 2 + k * 0.3) * 1.5); ctx.fillRect(x0 + k + 2, PISO + 9 + OY + yy, 4, 1); }
    }
    for (let ty = Math.max(0, Math.floor(camY / TS)); ty < Math.min(L.rows, Math.floor(camY / TS) + 13); ty++) for (let tx = c0; tx <= c1; tx++) {
      const v = L.g[ty][tx]; if (!v) continue;
      const b = L.bumps.find(b => b.tx === tx && b.ty === ty);
      const oy = b ? -Math.round(Math.sin(b.t / 0.18 * Math.PI) * 5) : 0;
      const dr = v === 9 && L.derrite[tx + ',' + ty]; const ox = dr ? (Math.floor(T * 24) % 2 ? 1 : -1) : 0;
      dibujarTile(v, tx, ty, -camX + ox, OY + oy + (dr ? Math.round(dr.t * 3) : 0));
    }
    for (const li of L.lianas) {
      const th = li.amp * Math.sin(li.w * T + li.ph);
      if (li.ax - camX < -120 || li.ax - camX > W + 120) continue;
      for (let s2 = 0; s2 <= li.len; s2 += 2) {
        const x = Math.round(li.ax + Math.sin(th) * s2 - camX), y = Math.round(li.ay + Math.cos(th) * s2 + OY);
        ctx.fillStyle = (Math.floor(s2 / 6) % 2) ? '#3f7a3a' : '#5a9a48'; ctx.fillRect(x - 1, y, 3, 2);
        if (s2 % 18 === 0 && s2 > 0) { ctx.fillStyle = '#6fbf58'; ctx.fillRect(x + 2, y, 3, 2); }
      }
      const ex = Math.round(li.ax + Math.sin(th) * li.len - camX), ey = Math.round(li.ay + Math.cos(th) * li.len + OY);
      ctx.fillStyle = '#6fbf58'; ctx.fillRect(ex - 3, ey, 6, 3);
      ctx.fillStyle = '#5a3418'; ctx.fillRect(li.ax - camX - 6, li.ay + OY - 4, 12, 4);
    }
    for (const e of L.especiales) {
      const esp = tema().esp[0], palanca = esp === 'palanca';
      if (e.ok && !palanca) continue;
      const x = e.x - camX; if (x < -16 || x > W + 16) continue;
      const im = IMG[e.img || (palanca && e.ok ? 'palanca_on' : esp)];
      if (palanca) { ctx.drawImage(im, Math.round(x - im.width / 2), Math.round(e.y + 8 - im.height + OY)); if (!e.ok && Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 5, 0, 5, 5, Math.round(x + 4), Math.round(e.y - 6 + OY), 5, 5); continue; }
      const bob = esp === 'pinguinito' ? -Math.abs(Math.round(Math.sin(T * 6) * 3)) : Math.round(Math.sin(T * 2.5) * 2);
      ctx.globalAlpha = 0.35 + 0.25 * Math.sin(T * 5); ctx.fillStyle = '#fff3a0'; ctx.fillRect(Math.round(x - 9), Math.round(e.y - 9 + bob + OY), 18, 18); ctx.globalAlpha = 1;
      ctx.drawImage(im, Math.round(x - im.width / 2), Math.round(e.y - im.height / 2 + bob + OY));
      if (esp === 'pinguinito' && Math.floor(T * 1.5) % 3 === 0) drawText('¡Ayuda!', Math.round(x - 24), Math.round(e.y - 20 + OY), '#ffffff', 1, '#28180f');
      if (Math.floor(T * 4) % 2) ctx.drawImage(IMG.destello, 5, 0, 5, 5, Math.round(x + 5), Math.round(e.y - 11 + bob + OY), 5, 5);
    }
    // enredaderas
    for (const v of L.brotes) {
      const x = Math.round(v.x - camX); if (x < -20 || x > W + 20) continue;
      const yb = v.yb + OY;
      if (v.cuerda) { for (let s2 = 0; s2 < v.h; s2 += 3) { ctx.fillStyle = (s2 / 3) % 2 ? '#c8a060' : '#a07840'; ctx.fillRect(x - 1, Math.round(yb - s2 - 3), 3, 3); } ctx.fillStyle = '#5a3418'; ctx.fillRect(x - 4, Math.round(yb - v.h - 2), 8, 3); continue; }
      if (v.h < 2) { ctx.fillStyle = '#3c9a4a'; ctx.fillRect(x - 1, yb - 6, 2, 6); ctx.fillStyle = '#6fd07a'; ctx.fillRect(x - 4, yb - 7, 3, 2); ctx.fillRect(x + 1, yb - 5, 3, 2);
        if (Math.floor(T * 3) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, x + 3, yb - 12, 5, 5); continue; }
      for (let s = 0; s < v.h; s += 2) {
        const yy = Math.round(yb - s), sx = Math.round(Math.sin(s * 0.25) * 1.5);
        ctx.fillStyle = '#2c7a3a'; ctx.fillRect(x - 1 + sx, yy - 2, 3, 2);
        if (s % 10 === 0) { ctx.fillStyle = '#6fd07a'; ctx.fillRect(x + 2 + sx, yy - 3, 4, 2); ctx.fillRect(x - 5 + sx, yy - 7, 4, 2); }
        if (s % 30 === 14) { ctx.fillStyle = ['#ff6b8a', '#ffd23f', '#9b7bff'][(s / 30 | 0) % 3]; ctx.fillRect(x - 2 + sx, yy - 4, 3, 3); }
      }
    }
    // interruptores
    for (const bt of L.botones) {
      const x = Math.round(bt.x - camX), y = bt.y + OY; if (x < -20 || x > W + 20) continue;
      const col = ['#e63c46', '#3c82e6', '#f5d23c'][bt.c], osc = ['#a01e2d', '#1e50aa', '#c89614'][bt.c];
      const on = L.color[bt.c] > 0;
      ctx.fillStyle = '#2a1408'; ctx.fillRect(x + 1, y - 3, 14, 3);
      ctx.fillStyle = osc; ctx.fillRect(x + 3, y - (on ? 4 : 6), 10, on ? 2 : 4);
      ctx.fillStyle = col; ctx.fillRect(x + 3, y - (on ? 5 : 7), 10, 2);
      if (on) { const k = L.color[bt.c] / [9, 7, 6][SAVE.dif]; ctx.fillStyle = col; ctx.fillRect(x, y + 1, Math.round(16 * k), 2); }
    }
    // peces
    for (const f of L.peces) {
      if (!f.vivo || !f.fuera) continue;
      const x = Math.round(f.x - camX), y = Math.round(f.y + OY);
      ctx.save(); if (f.dir > 0) { ctx.translate(x + 16, y); ctx.scale(-1, 1); ctx.drawImage(IMG.pez, f.vy < 0 ? 0 : 16, 0, 16, 12, 0, 0, 16, 12); }
      else ctx.drawImage(IMG.pez, f.vy < 0 ? 0 : 16, 0, 16, 12, x, y, 16, 12);
      ctx.restore();
    }
    // ---- Mundo 6 ----
    for (const s of L.caen) {
      const x = Math.round(s.x - camX), y = Math.round(s.y + OY); if (x < -20 || x > W + 20) continue;
      if (s.est === 'globo') { ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(x + 0.5, y - 6); ctx.lineTo(x + 0.5, y - 14); ctx.stroke(); ctx.drawImage(IMG.gl_r, x - 4, y - 26); }
      if (s.est === 'piso') { ctx.fillStyle = Math.floor(T * 12) % 2 ? '#ffb040' : '#ff6a3a'; ctx.fillRect(x - 5 + (Math.floor(T * 20) % 3), y - 9, 3, 4); ctx.fillRect(x + 2, y - 8 - (Math.floor(T * 15) % 2), 2, 3); }
      if (s.est === 'apaga') ctx.globalAlpha = Math.max(0, 1 - s.t / 0.7);
      if (s.est === 'brilla') { if (Math.floor(T * (s.t > 3.5 ? 12 : 5)) % 2) ctx.globalAlpha = 0.45; ctx.fillStyle = 'rgba(255,230,120,0.35)'; ctx.fillRect(x - 8, y + 5, 16, 1); }
      ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, x - 6, y - 6, 12, 12); ctx.globalAlpha = 1;
      if (s.est === 'cae') { ctx.fillStyle = 'rgba(255,230,120,0.5)'; ctx.fillRect(x - 1, y - 16, 2, 9); }
    }
    for (const f of L.faroles6) { const x = Math.round(f.x - 5 - camX); if (x < -20 || x > W + 8) continue; ctx.drawImage(f.on ? IMG.farol6_on : IMG.farol6, x, Math.round(f.y - 18 + OY)); }
    for (const l of L.luciernagas) {
      l.x = l.x0 + Math.sin(T * 0.8 + l.ph) * 14; l.y = l.y0 + Math.cos(T * 1.1 + l.ph) * 8;
      const x = Math.round(l.x - camX), y = Math.round(l.y + OY); if (x < -20 || x > W + 20) continue;
      for (let i = 0; i < 5; i++) { const a = T * 2 + i * 1.3 + l.ph; if ((Math.floor(T * 4) + i) % 3) { ctx.fillStyle = '#e8ff8a'; ctx.fillRect(Math.round(x + Math.cos(a) * 8), Math.round(y + Math.sin(a * 1.3) * 6), 2, 2); } }
    }
    for (const fl of L.flechas) { const x = Math.round(fl.x - 8 - camX), y = Math.round(fl.y - 8 + OY + Math.sin(T * 3) * 2); if (x < -20 || x > W + 4) continue; ctx.drawImage(IMG.flecha_grav, fl.arriba ? 0 : 16, 0, 16, 16, x, y, 16, 16); }
    // ---- Mundo 5 ----
    for (const tr of L.trampos) { const x = Math.round(tr.x - camX); if (x < -20 || x > W + 4) continue; ctx.drawImage(IMG.trampolin, tr.t > 0 ? 16 : 0, 0, 16, 8, x, tr.y - 8 + OY, 16, 8); }
    for (const v of L.vientos) {
      if (!v.cambia || v.z < camX || v.a > camX + W) continue;
      const f = vientoF(v);
      for (let px = v.a; px < v.z; px += 8 * TS) {
        const x = Math.round(px - camX), y = (v.yb || PISO) + OY;
        ctx.fillStyle = '#5a3418'; ctx.fillRect(x, y - 30, 2, 30);
        const fl = Math.floor(T * 8) % 2;
        ctx.fillStyle = f > 0 ? '#ff5a6e' : '#5aa0ff';
        if (f > 0) { ctx.fillRect(x + 2, y - 30, 10 + fl, 4); ctx.fillRect(x + 2, y - 26, 7, 3); }
        else { ctx.fillRect(x - 10 - fl, y - 30, 10 + fl, 4); ctx.fillRect(x - 7, y - 26, 7, 3); }
      }
    }
    if (L.bombo && L.bombo.est === 'espera') {
      const bo = L.bombo, x = Math.round(bo.x - camX), y = Math.round(bo.y + OY);
      ctx.drawImage(IMG.bombo, (Math.floor(T * 1.5) % 4 === 0 ? 24 : 0), 0, 24, 32, x - 3, y, 24, 32);
      if (Math.floor(T * 2) % 2) drawText('¡Agarrate!', x - 18, y - 10, '#ffffff', 1, '#28180f');
    }
    // ---- Mundo 4 ----
    for (const ge of L.geiseres) {
      const x = Math.round(ge.x - camX), yb = ge.yb + OY; if (x < -20 || x > W + 20) continue;
      ctx.fillStyle = '#5a4a3a'; ctx.fillRect(x - 9, yb - 4, 18, 4); ctx.fillStyle = '#2a1a10'; ctx.fillRect(x - 5, yb - 4, 10, 2);
      if (ge.fase === 'burbuja') for (let i = 0; i < 3; i++) { const by = yb - 6 - ((T * 30 + i * 7) % 16); ctx.fillStyle = '#bfe4ff'; ctx.fillRect(x - 4 + i * 4, Math.round(by), 2, 2); }
      if (ge.fase === 'chorro') { const h = 88; ctx.fillStyle = 'rgba(190,228,255,0.85)'; ctx.fillRect(x - 6, yb - h, 12, h); ctx.fillStyle = '#ffffff'; for (let k = 0; k < h; k += 8) ctx.fillRect(x - 4 + ((k / 8 + Math.floor(T * 20)) % 3) * 3, yb - h + k, 2, 4); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(x - 9, yb - h - 4, 18, 6); }
    }
    for (const v of L.vapores) {
      const x = Math.round(v.x - camX), yb = v.yb + OY; if (x < -20 || x > W + 20) continue;
      ctx.fillStyle = '#6a6a74'; ctx.fillRect(x - 8, yb - 3, 16, 3);
      if (v.on) { ctx.globalAlpha = 0.55; ctx.fillStyle = '#f0f0f4'; for (let k = 0; k < 10; k++) { const yy = yb - ((T * 60 + k * v.alto / 10) % v.alto); ctx.beginPath(); ctx.arc(x + Math.sin(yy * 0.2) * 3, yy, 5 + (k % 3), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    }
    for (const va of L.valvulas) { const x = Math.round(va.x - 5 - camX); if (x < -20 || x > W + 8) continue; ctx.drawImage(va.on ? IMG.valvula_on : IMG.valvula, x, Math.round(va.y - 11 + OY)); }
    for (const pa of L.palancas) { const x = Math.round(pa.x - 6 - camX); if (x < -20 || x > W + 8) continue; ctx.drawImage(pa.ok ? IMG.palanca_on : IMG.palanca, x, Math.round(pa.y - 10 + OY)); }
    for (const ro of L.rocas) {
      if (ro.est === 'cae') ctx.drawImage(IMG[tema().bloques], 21 * 16, 0, 16, 16, Math.round(ro.x - camX), Math.round(ro.y + OY), 16, 16);
    }
    for (const pt of L.pteros) {
      if (!pt.vivo || !pt.act) continue;
      const x = Math.round(pt.x - camX), y = Math.round(pt.y + OY);
      if (pt.cae) { ctx.save(); ctx.translate(x + 8, y + 6); ctx.scale(1, -1); ctx.drawImage(IMG.ptero, 0, 0, 16, 12, -8, -6, 16, 12); ctx.restore(); }
      else ctx.drawImage(IMG.ptero, (Math.floor(T * 3) % 2) * 16, 0, 16, 12, x, y, 16, 12);
    }
    for (const mu of L.murcis) {
      if (!mu.vivo) continue;
      const x = Math.round(mu.x - 2 - camX), y = Math.round(mu.y + OY), f = mu.est === 'duerme' ? 0 : 1 + Math.floor(T * 10) % 2;
      if (mu.cae) { ctx.save(); ctx.translate(x + 8, y + 6); ctx.scale(1, -1); ctx.drawImage(IMG.murcielago, 16, 0, 16, 12, -8, -6, 16, 12); ctx.restore(); }
      else ctx.drawImage(IMG.murcielago, f * 16, 0, 16, 12, x, y, 16, 12);
      if (mu.est === 'duerme' && Math.floor(T * 1.5) % 2) drawText('z', x + 12, y - 6, '#ffffff');
    }
    if (L.tilo && L.tilo.est !== 'monta') {
      const ti = L.tilo, x = Math.round(ti.x - 7 - camX), y = Math.round(ti.y + ti.h - 18 + OY), f = Math.floor(ti.anim || 0) % 2;
      if (!(ti.est === 'huye' && Math.floor(T * 10) % 2)) {
        ctx.save(); if (ti.dir < 0) { ctx.translate(x + 24, y); ctx.scale(-1, 1); ctx.drawImage(IMG.tilo, f * 24, 0, 24, 18, 0, 0, 24, 18); } else ctx.drawImage(IMG.tilo, f * 24, 0, 24, 18, x, y, 24, 18); ctx.restore();
      }
      if (ti.est === 'espera' && !ti.conocido && Math.floor(T * 2) % 2) drawText('¡Subite!', x - 10, y - 10, '#ffffff', 1, '#28180f');
      if (ti.est === 'huye') drawText('!', x + 14, y - 8, '#ffd23f');
    }
    // escaleras diagonales
    for (const e of L.escaleras) {
      for (let i = 0; i < e.n * 2; i++) {
        const sx = Math.round(e.x0 + e.dir * i * 8 - (e.dir < 0 ? 8 : 0) - camX), sy = e.y0 - (i + 1) * 8 + OY;
        if (sx < -16 || sx > W + 16) continue;
        ctx.fillStyle = '#5a3418'; ctx.fillRect(sx, sy, 8, 8);
        ctx.fillStyle = '#d6a05a'; ctx.fillRect(sx, sy, 8, 3); ctx.fillStyle = '#aa7032'; ctx.fillRect(sx, sy + 3, 8, 1);
      }
    }
    // plataformas-engranaje
    for (const p of L.plats) {
      const x = Math.round(p.x - camX), y = Math.round(p.y + OY); if (x < -40 || x > W + 8) continue;
      if (p.casa) {
        const cols = ['#ff7a8a', '#ffd25a', '#6ab0ff', '#7ad08a'], c = cols[Math.floor(p.bx / 16) % 4];
        ctx.strokeStyle = '#6a5a4a'; ctx.beginPath(); ctx.moveTo(x + 16.5, y - 14); ctx.lineTo(x + 16.5, y - 30); ctx.stroke();
        ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.arc(x + 16, y - 40, 11, 0, 7); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 16, y - 40, 10, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 11, y - 46, 3, 3);
        ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.moveTo(x - 2, y + 1); ctx.lineTo(x + 16, y - 14); ctx.lineTo(x + 34, y + 1); ctx.fill();
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y - 12); ctx.lineTo(x + 32, y); ctx.fill();
        ctx.fillStyle = '#e8d8c0'; ctx.fillRect(x + 3, y, 26, 12); ctx.fillStyle = '#2a1408'; ctx.fillRect(x + 3, y + 11, 26, 1); ctx.fillStyle = '#6ab0ff'; ctx.fillRect(x + 7, y + 3, 6, 5); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x + 19, y + 4, 6, 8);
        continue;
      }
      if (p.cometa) {
        const cols = ['#ff5a6e', '#ffd25a', '#5aa0ff', '#7ad08a'], c = cols[Math.floor(p.bx / 16) % 4];
        ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.moveTo(x - 1, y + 2); ctx.lineTo(x + 16, y - 6); ctx.lineTo(x + 33, y + 2); ctx.lineTo(x + 16, y + 10); ctx.fill();
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + 1, y + 2); ctx.lineTo(x + 16, y - 5); ctx.lineTo(x + 31, y + 2); ctx.lineTo(x + 16, y + 9); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 15, y - 4, 2, 12); ctx.fillRect(x + 2, y + 1, 28, 2);
        for (let k = 0; k < 5; k++) { ctx.fillStyle = cols[(k + 1) % 4]; ctx.fillRect(Math.round(x + 14 - k * 4), Math.round(y + 12 + k * 3 + Math.sin(T * 6 + k) * 2), 3, 2); }
        continue;
      }
      if (p.saurio) { const f = p.fase === 1 && Math.floor(T * 12) % 2 ? 1 : p.fase; ctx.drawImage(IMG.saurio, f * 32, 0, 32, 16, x - 1, y - 6, 32, 16); continue; }
      ctx.fillStyle = '#2a1408'; ctx.fillRect(x, y, p.w, p.h);
      ctx.fillStyle = '#b07a3a'; ctx.fillRect(x + 1, y + 1, p.w - 2, p.h - 3);
      ctx.fillStyle = '#d6a05a'; ctx.fillRect(x + 1, y + 1, p.w - 2, 2);
      const a = T * 3; ctx.fillStyle = '#7a7a88';
      for (let k = 0; k < 6; k++) { const ang = a + k * Math.PI / 3; ctx.fillRect(Math.round(x + p.w / 2 + Math.cos(ang) * 5) - 1, Math.round(y + 4 + Math.sin(ang) * 5) - 1, 3, 3); }
      ctx.fillStyle = '#5a5a66'; ctx.fillRect(x + p.w / 2 - 2, y + 2, 4, 4);
    }
    // faroles
    for (const f of L.faroles) {
      const x = Math.round(f.x - 6 - camX), y = Math.round(f.y + OY); if (x < -20 || x > W + 8) continue;
      if (f.ok) { ctx.globalAlpha = 0.25 + 0.1 * Math.sin(T * 6); ctx.fillStyle = '#ffe080'; ctx.beginPath(); ctx.arc(x + 6, y + 7, 13, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.drawImage(IMG.farol, x, y); }
      else { ctx.globalAlpha = 0.55; ctx.drawImage(IMG.farol, x, y); ctx.globalAlpha = 1; }
    }
    // cubos que se están moviendo
    for (const c of L.cubos) ctx.drawImage(IMG[tema().bloques], 10 * 16, 0, 16, 16, Math.round(c.x - camX), Math.round(c.y + OY), 16, 16);
    // viento: rayitas que avisan la ráfaga
    for (const v of L.vientos) {
      if (v.z < camX || v.a > camX + W) continue;
      ctx.fillStyle = soplando(v) ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.18)';
      const ln = v.z - v.a;
      for (let k = 0; k < 12; k++) {
        const px = v.a + ((k * 53 + T * vientoF(v) * 2.2) % ln + ln) % ln, py = 30 + (k * 37) % 120;
        ctx.fillRect(Math.round(px - camX), Math.round(py + OY + camY), 10, 1);
      }
    }
    for (const c of L.caracoles) {
      if (!c.vivo) continue;
      const x = Math.round(c.x - 1 - camX), y = Math.round(c.y + c.h - 13 + OY);
      if (x < -20 || x > W + 20) continue;
      if (c.est === 'camina') {
        const f = Math.floor(c.anim) % 2;
        ctx.save(); if (c.dir > 0) { ctx.translate(x + 16, y); ctx.scale(-1, 1); ctx.drawImage(IMG.caracol, f * 16, 0, 16, 13, 0, 0, 16, 13); } else ctx.drawImage(IMG.caracol, f * 16, 0, 16, 13, x, y, 16, 13); ctx.restore();
      } else {
        const sale = c.est === 'casita' && c.t > 5.5 && Math.floor(T * 8) % 2;
        ctx.drawImage(IMG.caracol, 32, 0, 16, 13, x + (sale ? 1 : 0), y, 16, 13);
      }
    }
    // bombones con brillo
    for (const b of L.bombones) {
      if (b.ok) continue;
      const x = b.x - camX; if (x < -16 || x > W + 16) continue;
      const bob = Math.round(Math.sin(T * 3 + b.ph) * 1.5);
      const cs = tema().cosas, im = b.pelota ? IMG.pelota : IMG[cs[(b.ic || 0) % cs.length]];
      ctx.drawImage(im, Math.round(x - im.width / 2), Math.round(b.y - im.height / 2 + bob + OY));
      if (Math.floor(T * 2 + b.ph) % 4 === 0) ctx.drawImage(IMG.destello, (Math.floor(T * 8) % 2) * 5, 0, 5, 5, Math.round(x + 2), Math.round(b.y - 8 + bob + OY), 5, 5);
    }
    for (const it of L.items) {
      const x = Math.round(it.x - camX), y = Math.round(it.y + OY);
      if (it.tipo === 'salta') { const im = IMG[tema().cosas[0]]; ctx.drawImage(im, x - Math.floor(im.width / 2), y - 6); }
      else if (it.tipo === 'gorro' || it.tipo === 'gorroVuela') {
        if (it.tipo === 'gorroVuela' && it.vida - it.t < 1.5 && Math.floor(T * 10) % 2) continue;
        ctx.drawImage(IMG.gorro, x, y);
        if (Math.floor(T * 4) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, x + 9, y - 5, 5, 5);
      }
      else if (it.tipo === 'pelota') ctx.drawImage(IMG.pelota, x, y);
      else if (it.tipo === 'guante') { ctx.drawImage(IMG[tema().arma[0]], x, y); if (Math.floor(T * 4) % 2) ctx.drawImage(IMG.destello, 0, 0, 5, 5, x + 9, y - 5, 5, 5); }
    }
    for (const c of L.cangrejos) {
      const x = Math.round(c.x - 1 - camX), y = Math.round(c.y - 1 + OY);
      if (x < -20 || x > W + 20) continue;
      const ei = IMG[tema().enemigo || 'cangrejo'], eh = ei.height;
      if (c.volteado) { ctx.save(); ctx.translate(x + 16, y + 12); ctx.scale(1, -1); ctx.drawImage(ei, 0, 0, 16, eh, -16, 12 - eh, 16, eh); ctx.restore(); continue; }
      if (!c.vivo) { if (c.aplastado > 0) ctx.drawImage(ei, 32, 0, 16, eh, x, y + 12 - eh, 16, eh); continue; }
      const ef = (Math.floor(c.anim) % 2) * 16, gira = c.dir < 0 && ESPEJO(ei);
      ctx.save(); if (gira) { ctx.translate(x * 2 + (c.chico ? 10 : 16), 0); ctx.scale(-1, 1); }
      if (c.chico) ctx.drawImage(ei, ef, 0, 16, eh, x - 1, y + 8 - Math.round(eh * 0.75), 12, Math.round(eh * 0.75));
      else ctx.drawImage(ei, ef, 0, 16, eh, x, y + 12 - eh, 16, eh);
      ctx.restore();
    }
    for (const a of L.avispas) {
      if (!a.vivo) continue;
      const x = Math.round(a.x - 2 - camX), y = Math.round(a.y - 1 + OY); if (x < -20 || x > W + 20) continue;
      const f = a.cae ? 0 : Math.floor(T * 14) % 2;
      ctx.save();
      const vi = IMG[tema().volador || 'avispa'], vh = vi.height, vy = y + 6 - vh / 2;
      if (a.cae) { ctx.translate(x + 8, y + 6); ctx.scale(1, -1); ctx.drawImage(vi, 0, 0, 16, vh, -8, -vh / 2, 16, vh); }
      else if (ESPEJO(vi) ? a.face < 0 : a.face > 0) { ctx.translate(x + 16, vy); ctx.scale(-1, 1); ctx.drawImage(vi, f * 16, 0, 16, vh, 0, 0, 16, vh); }
      else ctx.drawImage(vi, f * 16, 0, 16, vh, x, vy, 16, vh);
      ctx.restore();
    }
    for (const m of L.munecos) {
      if (!m.vivo) continue;
      const x = Math.round(m.x - 1 - camX), y = Math.round(m.y + OY); if (x < -20 || x > W + 20) continue;
      const f = (m.avisa || m.tira > 0) ? 1 : 0, sh = m.avisa ? (Math.floor(T * 20) % 2) : 0;
      ctx.save();
      if (m.face < 0) { ctx.translate(x + 16 + sh, y); ctx.scale(-1, 1); ctx.drawImage(IMG.muneco, f * 16, 0, 16, 18, 0, 0, 16, 18); }
      else ctx.drawImage(IMG.muneco, f * 16, 0, 16, 18, x + sh, y, 16, 18);
      ctx.restore();
    }
    for (const b of L.balas) ctx.drawImage(IMG.bolita, Math.round(b.x - camX), Math.round(b.y + OY));
    for (const b of L.tiros) { const im = IMG[tema().arma[1] === 'pintura' ? ['gp_r', 'gp_a', 'gp_y', 'gp_v', 'gp_m'][b.c || 0] : tema().arma[1]]; ctx.drawImage(im, Math.round(b.x + 3 - im.width / 2 - camX), Math.round(b.y + 3 - im.height / 2 + OY)); }
    for (const pe of L.petardos) {
      const x = Math.round(pe.x - 4 - camX), y = Math.round(pe.y - 10 + OY);
      if (pe.t < TPETARDO() - 0.9 || Math.floor(T * (pe.t > TPETARDO() - 0.5 ? 20 : 10)) % 2) ctx.drawImage(IMG.petardo, x, y);
      ctx.fillStyle = Math.floor(T * 20) % 2 ? '#ffd23f' : '#ff7a2a'; ctx.fillRect(x + 3 + Math.floor(T * 30) % 3, y - 2, 2, 2);
    }

    dibujarW7();
    dibujarW8();
    dibujarW9();
    dibujarW10();
    dibujarJefe();
    dibujarCata();
    for (const p of L.piezas) {
      const x = Math.round(p.x - camX), y = Math.round(p.y + OY);
      if (p.nota) { ctx.globalAlpha = Math.max(0, 1 - p.t / 1.2); ctx.drawImage(IMG.nota_r, x - 6, y - 6); ctx.globalAlpha = 1; }
      else if (p.chispa) { ctx.fillStyle = Math.floor(p.t * 20) % 2 ? '#fff6c0' : '#ffd23f'; ctx.fillRect(x, y, 2, 2); }
      else if (p.gota) { ctx.fillStyle = '#9fd4ff'; ctx.fillRect(x, y, 2, 2); }
      else if (p.boom) { const r = 3 + p.t * 40; ctx.globalAlpha = Math.max(0, 1 - p.t * 2.2); ctx.fillStyle = p.t < 0.1 ? '#ffffff' : '#ffd23f'; ctx.fillRect(Math.round(x - r / 2), Math.round(y - r / 2), Math.round(r), Math.round(r)); ctx.globalAlpha = 1; }
      else if (p.hielo) { ctx.fillStyle = '#96d2f0'; ctx.fillRect(x - 3, y - 3, 6, 6); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 3, y - 3, 2, 2); }
      else if (p.nieve) { ctx.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) ctx.fillRect(x + Math.round(Math.cos(k * 1.6) * p.t * 30), y + Math.round(Math.sin(k * 1.6) * p.t * 30), 2, 2); }
      else if (p.rosa) { ctx.fillStyle = '#ff96b4'; ctx.fillRect(x - 2, y - 2, 4, 4); }
      else if (p.color) { ctx.fillStyle = p.color; ctx.fillRect(x - 2, y - 2, 4, 4); }

      else { ctx.fillStyle = '#a5683c'; ctx.fillRect(x - 3, y - 3, 6, 6); ctx.fillStyle = '#5a2f17'; ctx.fillRect(x - 3, y + 2, 6, 1); }
    }
  }
  // ---- la noche: todo oscuro menos alrededor de Cata (la luz de Chispa), los faroles y las estrellas ----
  let capaNoche = null;
  function dibujarNoche() {
    const n = tema().noche; if (!n) return;
    if (!capaNoche) { capaNoche = document.createElement('canvas'); capaNoche.width = W; capaNoche.height = H; }
    const x = capaNoche.getContext('2d');
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    x.fillStyle = `rgba(6,6,28,${n})`; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'destination-out';
    const luz = (lx, ly, r) => { const g = x.createRadialGradient(lx, ly, r * 0.25, lx, ly, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(lx, ly, r, 0, 7); x.fill(); };
    luz(P.x + P.w / 2 - camX, P.y + P.h / 2 + OY, 72 + Math.sin(T * 3) * 3);
    for (const f of L.faroles6 || []) if (f.on) luz(f.x - camX, f.y - 22 + OY, 80);
    for (const s of L.caen || []) luz(s.x - camX, s.y + OY, 22);
    for (const l of L.luciernagas || []) luz(l.x - camX, l.y + OY, 26);
    if (L.meta) luz(L.meta.x - camX, L.meta.piso - 20 + OY, 40);
    ctx.drawImage(capaNoche, 0, 0);
    // Chispa acompaña a Cata
    const cx = Math.round(P.x + P.w / 2 - camX - 14 * P.face + Math.sin(T * 2) * 3), cy = Math.round(P.y - 8 + OY + Math.sin(T * 3) * 3);
    ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, cx - 6, cy - 6, 12, 12);
  }
  function dibujarHUD() {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, 14);
    if (SAVE.dif >= 2) {
      drawText('VIDAS ' + intentos, 4, H - 12, intentos === 1 ? '#ff7a6a' : '#ffffff', 1, '#28180f');
      if (L.limite) { const q = Math.max(0, Math.ceil(L.limite - L.reloj)); if (q >= 30 || Math.floor(T * 4) % 2) drawText('TIEMPO ' + q, 70, H - 12, q < 30 ? '#ff7a6a' : '#ffd23f', 1, '#28180f'); }
    }
    for (let i = 0; i < 3; i++) heart(4 + i * 9, 4, i < P.vidas);
    const hi = IMG[tema().hud]; ctx.drawImage(hi, 36, 1 + Math.max(0, Math.floor((12 - hi.height) / 2)));
    drawText('x' + cuenta, 50, 4, '#ffffff');
    if (L.especiales.length) { const ie = IMG[tema().esp[0]], k = 11 / Math.max(ie.width, ie.height); ctx.drawImage(ie, 0, 0, ie.width, ie.height, 92, 1, Math.round(ie.width * k), Math.round(ie.height * k)); drawText(especiales + '/' + L.especiales.length, 105, 4, '#ffd23f'); }
    if (P.grande) ctx.drawImage(IMG.gorro, L.especiales.length ? 140 : 90, 5);
    if (L.def.patineta) { ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, 92, 1, 12, 12); drawText((L.junta || 0) + '/' + L.def.patineta[SAVE.dif], 106, 4, (L.junta || 0) >= L.def.patineta[SAVE.dif] ? '#9dffa0' : '#ffd23f'); }
    if (L.def.lluvia) { ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, 92, 1, 12, 12); drawText('caídas ' + (L.cayeron || 0) + '/' + L.def.lluvia[SAVE.dif], 106, 4, (L.cayeron || 0) >= L.def.lluvia[SAVE.dif] ? '#ff6b6b' : '#ffd23f'); }
    if (P.guante) ctx.drawImage(IMG[tema().arma[0]], L.especiales.length ? 156 : 106, 2);
    let nom = L.def.jefe ? 'Jefe del Mundo ' + L.id.split('-')[0] : L.id + ' ' + L.def.nombre; if (W - textWidth(nom) - 4 < (L.especiales.length || L.def.lluvia ? 172 : 124)) nom = L.id; drawText(nom, W - textWidth(nom) - 4, 4, '#ffd23f');
    if (B && B.desafino) {
      drawText('DESAFINO', W - 52 - Math.max(0, B.necesita - 3) * 9 - 70, 17, '#ffd23f', 1, '#28180f');
      for (let i = 0; i < B.necesita; i++) heart(W - 52 + i * 9 - (B.necesita - 3) * 9, 17, i >= B.rondas);
    } else if (B && B.inflon) {
      drawText('Inflón', W - 110, 17, '#ffd23f', 1, '#28180f');
      for (let i = 0; i < B.necesita; i++) heart(W - 52 + i * 9 - (B.necesita - 3) * 9, 17, i >= B.rondas);
    } else if (B && B.roco) {
      drawText('ROCO', W - 104, 17, '#ffd23f', 1, '#28180f');
      const k = Math.max(0, Math.min(1, (P.x - B.x) / 260)); ctx.fillStyle = '#28180f'; ctx.fillRect(W - 66, 18, 62, 7); ctx.fillStyle = k < 0.3 ? '#ff5a4a' : '#9dffa0'; ctx.fillRect(W - 65, 19, Math.round(60 * k), 5);
    } else if (B && B.mono) {
      drawText('MONOCROMO', W - 136, 17, '#ffd23f', 1, '#28180f');
      L.frascos.forEach((f, i) => { ctx.globalAlpha = f.est === 'roto' ? 0.3 : 1; ctx.drawImage(IMG.frascos, f.c * 12, 0, 12, 12, W - 58 + i * 13, 15, 12, 12); ctx.globalAlpha = 1; });
    } else if (B && B.est !== 'vencido') {
      { const nb = (L.def.nombre || 'Don Cacao').toUpperCase(); drawText(nb, W - 60 - nb.length * 8, 17, '#ffd23f', 1, '#28180f'); }
      for (let i = 0; i < B.necesita; i++) heart(W - 56 + i * 9 - (B.necesita - 3) * 9, 17, i >= B.golpes);
    }
    if (pistaT > 0 && pista) {
      const w = textWidth(pista) + 14, a = Math.min(1, pistaT);
      const py = P.alrev ? H - 22 : 17; ctx.globalAlpha = a; panel((W - w) / 2, py, w, 16); drawTextCenter(pista, W / 2, py + 4, '#ffffff'); ctx.globalAlpha = 1;
    }
    if (msgT > 0 && msg) { ctx.globalAlpha = Math.min(1, msgT); drawTextCenter(msg, W / 2, B ? 40 : 38, '#ffd23f', 1, '#28180f'); ctx.globalAlpha = 1; }
  }

  SCENES.nivel = {
    enter(id) {
      L = construir(id);
      prepararFondo(L.def.tema || 'isla');
      respawn = L.inicio ? { ...L.inicio } : { x: 2 * TS, y: PISO };
      P = nuevaCata(respawn.x, respawn.y, false);
      camY = Math.max(0, Math.min(P.y - 90, L.rows * TS - 176));
      B = L.def.jefe ? (L.def.jefe === 'monocromo' ? nuevoMono() : (L.def.jefe === 'roco' ? nuevoRoco() : L.def.jefe === 'inflon' ? nuevoInflon() : L.def.jefe === 'desafino' ? nuevoDesafino() : L.def.jefe === 'nubarron' ? { nubarron: true, x: 10 * TS - 24, y: PISO - 40, w: 48, h: 40, est: 'quieto', t: 0 } : nuevoJefe())) : null;
      if (L.def.montada && L.tilo) montar(L.tilo);
      if (B && !B.desafino && !B.nubarron) { mensaje(B.inflon ? 'B: burbujas. ¡Atrapá los globitos!' : B.roco ? '¡Escapá de Roco!' : B.mono ? '¡Rompé los 4 frascos!' : '¡Caele encima ' + B.necesita + ' veces!'); msgT = 3.5; }
      camX = 0; st = 'jugar'; stT = 0; cuenta = 0; pelotas = 0; especiales = 0; pista = null; pistaT = 0; msg = null; msgT = 0;
      intentos = 3; L.cron = 0; L.reloj = 0; L.tocado = false; L.registrado = false;
      L.limite = (SAVE.dif >= 2 && !L.def.jefe && !L.def.sube) ? (L.def.tiempo || tiempoDe(L)) : 0;
      playSong(tema().musica);
    },
    update(dt) {
      if (st === 'jugar') {
        if (inp.p.start) { st = 'pausa'; pausaSel = 0; SFX.ok(); return; }
        L.cron += dt;
        if (L.limite && P.muerta <= 0) {
          const antes = L.limite - L.reloj; L.reloj += dt; const q = L.limite - L.reloj;
          window.tempoMul = q < 30 ? 1.35 : 1;
          if (q < 30 && antes >= 30) mensaje('¡Apurate! Queda poco tiempo');
          if (q < 10 && Math.floor(q) !== Math.floor(antes) && q > 0) tone(1400, now(), 0.06, 'square', 0.06);
          if (q <= 0) { P.muerta = 1.4; SFX.caer(); mensaje('¡Se acabó el tiempo!'); window.tempoMul = 1; }
        }
        moverPlats(dt);
        actualizarCata(dt);
        actualizarCosas(dt);
        actualizarJefe(dt);
        actualizarW7(dt);
        actualizarW8(dt);
        actualizarW9(dt);
        actualizarW10(dt);
        const target = Math.max(0, Math.min(P.x - 120, L.w * TS - W));
        camX += (target - camX) * Math.min(1, dt * 8); camX = Math.max(0, camX);
        const ty = Math.max(0, Math.min(P.y - 88, L.rows * TS - 176));
        camY += (ty - camY) * Math.min(1, dt * 6);
        if (L.def.sube) {
          if (L.autoY == null) L.autoY = L.rows * TS - 176;
          L.autoEspera = (L.autoEspera == null ? 3 : L.autoEspera) - dt;
          if (P.muerta <= 0 && !(P.desinfla > 0) && L.autoEspera <= 0) L.autoY = Math.max(0, L.autoY - L.def.sube[SAVE.dif] * dt);
          camY = Math.min(camY, L.autoY);
          if (P.muerta <= 0 && P.y > camY + 176 + 4) { SFX.caer(); P.muerta = 1.0; mensaje('¡Te quedaste atrás! Probá otra vez'); }
        }
      } else if (st === 'meta') {
        actualizarMeta(dt);
        actualizarCosas(0);
        for (const p of L.piezas) if (p.nota) { p.t += dt; p.y -= 40 * dt; p.x += p.vx * dt * 0.5; }
        L.piezas = L.piezas.filter(p => !p.nota || p.t < 1.2);
      } else if (st === 'pausa') {
        if (inp.p.up || inp.p.down) { pausaSel = 1 - pausaSel; SFX.move(); }
        if (inp.p.start || inp.p.b) { st = 'jugar'; SFX.back(); }
        else if (inp.p.a) { if (pausaSel === 0) { st = 'jugar'; SFX.ok(); } else { SFX.back(); go('mapa'); } }
      } else if (st === 'gameover') {
        stT += dt;
        if (stT > 1.2 && (inp.p.a || inp.p.start)) { SFX.ok(); go('nivel', L.id); return; }
        if (stT > 1.2 && inp.p.b) { SFX.back(); go('mapa'); return; }
      } else if (st === 'completo') {
        if (!L.sumado) { L.sumado = true; L.figAntes = Math.floor((SAVE.junto || 0) / ALBUM_COSTO); SAVE.junto = (SAVE.junto || 0) + cuenta; L.figDespues = Math.floor(SAVE.junto / ALBUM_COSTO); guardar(); if (L.figDespues > L.figAntes) setTimeout(() => SFX.gorro(), 600); }
        stT += dt;
        if ((inp.p.a || inp.p.start) && stT > 1) { SFX.ok(); go('historieta', 'fin-' + L.id); }
      }
      if ((st === 'meta' || st === 'completo' || st === 'jefeFin') && L && !L.registrado) registrarFin();
    },
    draw() {
      OY = OY0 - Math.round(camY);
      const sac = L.sacude > 0; if (sac) { ctx.save(); ctx.translate(Math.round(Math.sin(T * 50) * 2), 0); }
      dibujarMundo();
      dibujarAgua8();
      if (sac) ctx.restore();
      dibujarNoche();
      dibujarHUD();
      if (st === 'pausa') {
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H);
        panel(90, 60, 140, 60);
        drawTextCenter('PAUSA', 160, 68, '#ffd23f');
        ['Seguir jugando', 'Volver al mapa'].forEach((o, i) => {
          if (i === pausaSel) drawText('>', 100, 86 + i * 14, '#ffd23f');
          drawText(o, 112, 86 + i * 14, i === pausaSel ? '#ffd23f' : '#ffffff');
        });
      }
      if (st === 'gameover') {
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
        panel(60, 50, 200, 78);
        drawTextCenter('FIN DEL JUEGO', 160, 60, '#ff7a6a');
        drawTextCenter('Se terminaron las 3 vidas', 160, 78, '#ffffff');
        drawTextCenter('Volvés al principio del nivel', 160, 90, '#ffffff');
        if (stT > 1.2 && Math.floor(T * 3) % 2 === 0) drawTextCenter('A: otra vez   B: mapa', 160, 110, '#9dffa0');
      }
      if (st === 'completo') {
        ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
        panel(60, 30, 200, 124);
        drawTextCenter('¡NIVEL COMPLETADO!', 160, 38, '#ffd23f');
        const hi = IMG[tema().hud];
        ctx.drawImage(hi, 104, 56); drawText(tema().cosa + ': ' + cuenta, 122, 58, '#ffffff');
        if (L.especiales.length) { const ie = IMG[tema().esp[0]]; ctx.drawImage(ie, 116 - ie.width, 72); drawText(tema().esp[2] + ': ' + especiales + '/' + L.especiales.length, 122, 76, '#ffd23f'); }
        else { ctx.drawImage(IMG.pelota, 103, 74); drawText('Pelotas: ' + pelotas, 122, 76, '#ffffff'); }
        if (L.tiempoFin != null) drawTextCenter('Tiempo ' + fmtT(L.tiempoFin) + (L.nuevoRecord && Math.floor(T * 3) % 2 ? '  ¡RÉCORD!' : L.nuevoRecord ? '' : '  (récord ' + fmtT(SAVE.records[L.id]) + ')'), 160, 92, L.nuevoRecord ? '#9dffa0' : '#ffffff');
        if (L.estrella) { ctx.drawImage(IMG.estrellita, 0, 0, 12, 12, 88, 104, 12, 12); drawText('¡Sin que te toquen!', 104, 106, '#ffd23f'); }
        else drawTextCenter('Estrella: terminalo sin que te toquen', 160, 106, '#8890a8');
        if (L.sumado) { if (L.figDespues > L.figAntes && Math.floor(T * 4) % 2) drawTextCenter('¡Nueva figurita en el álbum!', 160, 120, '#9dffa0'); else if (L.figDespues <= L.figAntes) drawTextCenter('Faltan ' + (ALBUM_COSTO - (SAVE.junto % ALBUM_COSTO)) + ' para otra figurita', 160, 120, '#c8d8ff'); }
        if (stT > 1 && Math.floor(T * 3) % 2 === 0) drawTextCenter('A: seguir', 160, 138, '#9dffa0');
      }
    }
  };
  window.__nivel = { get P() { return P; }, get L() { return L; }, get st() { return st; }, get B() { return B; }, get intentos() { return intentos; } };
  window.__jefeHit = () => { if (B) { P.x = B.x + 12; P.y = B.y - 24; P.vy = 120; P.prevBottom = P.y + P.h; } };
})();
