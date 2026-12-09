'use strict';
// Carga de imágenes y arranque
(function () {
  const A = 'assets/';
  const fondos = ['cubierta', 'isla', 'selva', 'cueva', 'lago', 'corazon', 'puerta1', 'puerta_rio', 'puerta_dique', 'camarote', 'fabrica',
    'helado', 'heladeria', 'lago_licuado', 'cucuruchos', 'molinos3_sin', 'guerra', 'molino'];
  const caras = ['caro_contento', 'caro_riendo', 'caro_triste', 'cata_contento', 'cata_enojado', 'cata_riendo', 'cata_sorprendido', 'cata_triste',
    'chip_contento', 'chip_enojado', 'chip_riendo', 'chip_sorprendido', 'chip_triste', 'coco_riendo', 'doncacao_contento', 'doncacao_enojado',
    'iony_contento', 'iony_riendo', 'iony_triste', 'mia_contento', 'mia_riendo', 'nico_contento', 'nico_riendo', 'nico_triste',
    'papa_contento', 'papa_riendo', 'papa_triste',
    'pinwi_contento', 'pinwi_riendo', 'pinwi_triste', 'glaciar_contento', 'glaciar_enojado', 'glaciar_riendo', 'glaciar_sorprendido'];
  const accs = ['anteojos', 'collar', 'estrellita', 'gorrito', 'mono', 'bufanda', 'orejeras', 'pompon', 'escarcha'];
  const spr = ['pinwi', 'glaciar', 'pinguinito', 'aspas_amarilla', 'aspas_violeta', 'tempano', 'papa', 'doncacao', 'chip', 'nico', 'caro', 'mia', 'iony', 'coco', 'sapo', 'hierbas', 'bloque', 'bombon', 'destello', 'estrellita'];
  const L = [['fuente', A + 'fuente.png'], ['fondo_titulo', A + 'fondo_titulo.png'], ['cata', A + 'spr/cata_chica.png'],
             ['iconos', A + 'ui/iconos.png'], ['notas', A + 'ui/notas.png'], ['mapa_helado', A + 'ui/mapa_helado.png'], ['acc_s_mitones', A + 'spr/acc_mitones.png']];
  fondos.forEach(n => L.push(['fondo_' + n, A + 'fondos/' + n + '.png']));
  caras.forEach(n => L.push(['cara_' + n, A + 'caras/' + n + '.png']));
  accs.forEach(n => { L.push(['acc_b_' + n, A + 'caras/acc_' + n + '.png']); L.push(['acc_s_' + n, A + 'spr/acc_' + n + '.png']); });
  spr.forEach(n => L.push([n, A + 'spr/' + n + '.png']));
  loadAll(L).then(() => { goNow('avTitulo'); requestAnimationFrame(frame); });
})();
