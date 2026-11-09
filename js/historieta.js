'use strict';
/* Visor de historietas: cuadros con fondo, personajes del kit y globitos.
   Botón A: completa el texto / pasa al siguiente cuadro.  START: saltear. */
(() => {
  // pj: [nombre de imagen, lado 'izq' | 'der'];  habla: lado del que habla
  const HIST = {
    'intro-1-1': { musica: 'historieta', despues: ['nivel', '1-1'], cuadros: [
      { bg: 'h_piport', cap: 'Piport cumple 100 años.', pj: [['pj_cata_contento', 'der']], txt: '¡Feliz cumpleaños, Piport!' },
      { bg: 'h_pueblo', pj: [['pj_nico_triste', 'izq']], txt: '¡Cata! ¡Nos quedamos sin chocolate para la torta!' },
      { bg: 'h_pueblo', pj: [['pj_cata_sorprendido', 'der']], txt: '¿Cómo que no hay chocolate?' },
      { bg: 'h_pueblo', pj: [['pj_caro_triste', 'izq']], txt: 'Lo buscamos en todo el pueblo. No queda nada.' },
      { bg: 'h_piport', pj: [['pj_cata_riendo', 'der']], txt: '¡Yo conozco una isla donde hay mucho chocolate!' },
      { bg: 'h_piport', pj: [['pj_coco_riendo', 'izq']], txt: '¡Isla de Chocolate! ¡Cra! ¡Cra!' },
      { bg: 'fondo', cap: 'El Estrella del Mar zarpa.', pj: [['pj_iony_contento', 'izq']], txt: '¡Viento a favor! ¡Vamos!' },
      { bg: 'h_catalejo', cap: 'Unos días después...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Tierra a la vista!' },
      { bg: 'h_isla', pj: [['pj_cata_riendo', 'der']], txt: '¡Es la Isla de Chocolate! ¡A juntar bombones!' }
    ]},
    'intro-1-2': { musica: 'historieta', despues: ['nivel', '1-2'], cuadros: [
      { bg: 'h_cubierta', cap: 'Esa noche, en el barco...', pj: [['pj_nico_triste', 'izq']], txt: '¡Ay! ¡Me duele mucho la panza!' },
      { bg: 'h_cubierta', pj: [['pj_iony_triste', 'izq']], txt: 'A mí también... Comimos demasiado chocolate.' },
      { bg: 'h_cubierta', pj: [['pj_cata_enojado', 'der']], txt: '¡Yo les dije que no coman tanto chocolate!' },
      { bg: 'h_cubierta', pj: [['pj_cata_contento', 'der']], txt: 'Vamos a hacer un té de hierbas para que se les pase.' },
      { bg: 'h_cubierta', pj: [['pj_mia_contento', 'izq']], txt: 'En la isla vi una cueva con plantas de verdad.' },
      { bg: 'h_cueva', cap: 'La cueva de las hierbas', pj: [['pj_cata_riendo', 'der']], txt: '¡A buscar las hierbas! Y 3 hierbas especiales.' }
    ]},
    'fin-1-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cueva', pj: [['pj_cata_riendo', 'der']], txt: '¡Manzanilla, menta, peperina y cedrón!' },
      { bg: 'h_cubierta', pj: [['pj_nico_contento', 'izq']], txt: '¡Qué bien! Pero para el té falta agua dulce.' },
      { bg: 'h_cubierta', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Vamos a buscar el agua dulce!' }
    ]},
    'intro-1-3': { musica: 'historieta', despues: ['nivel', '1-3'], cuadros: [
      { bg: 'h_cubierta', pj: [['pj_nico_contento', 'izq']], txt: '¡Ya tenemos las hierbas! Ahora falta agua dulce.' },
      { bg: 'h_cubierta', pj: [['pj_iony_contento', 'izq']], txt: 'El agua del mar es salada. ¡No sirve para el té!' },
      { bg: 'h_isla', pj: [['pj_mia_riendo', 'izq']], txt: 'Arriba de la isla hay una vertiente de agua dulce.' },
      { bg: 'h_lago', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Pero hay que cruzar el lago de chocolate!' },
      { bg: 'h_lago', cap: 'El lago de chocolate', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya sé! Me cuelgo de las lianas.' }
    ]},
    'fin-1-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cubierta', cap: 'Más tarde, en el barco...', pj: [['pj_nico_riendo', 'izq']], txt: '¡Listo el té de hierbas!' },
      { bg: 'h_cubierta', pj: [['pj_iony_riendo', 'izq']], txt: '¡Ya no me duele la panza! ¡Gracias, Cata!' },
      { bg: 'h_cubierta', pj: [['pj_caro_triste', 'izq']], txt: 'Pero... nos comimos casi todo el chocolate.' },
      { bg: 'h_cubierta', pj: [['pj_cata_sorprendido', 'der']], txt: '¡No alcanza para la torta de Piport!' },
      { bg: 'h_cubierta', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Juntemos más! ¡Y esta vez sin comer!' }
    ]},
    'intro-1-4': { musica: 'historieta', despues: ['nivel', '1-4'], cuadros: [
      { bg: 'h_isla', pj: [['pj_cata_contento', 'der']], txt: 'Hoy juntamos bombones para la torta.' },
      { bg: 'h_isla', pj: [['pj_coco_riendo', 'izq']], txt: '¡Sin comer! ¡Sin comer! ¡Cra!' },
      { bg: 'h_lago', pj: [['pj_mia_contento', 'izq']], txt: 'Cuidado: la isla está rara. El río se desborda.' },
      { bg: 'h_isla', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos! ¡Por Piport!' }
    ]},
    'fin-1-4': { musica: 'historieta', despues: ['historieta', 'intro-1-J'], cuadros: [
      { bg: 'h_puerta', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Una puerta gigante en el corazón de la isla!' },
      { bg: 'h_puerta', pj: [['pj_iony_contento', 'izq']], txt: 'Adentro se escucha algo... ¡Bum! ¡Bum!' }
    ]},
    'intro-1-J': { musica: 'jefe', despues: ['nivel', '1-J'], cuadros: [
      { bg: 'h_corazon', cap: 'Don Cacao, Guardián del Molde', pj: [['pj_doncacao_enojado', 'izq']], txt: '¡Nadie se lleva MI chocolate!' },
      { bg: 'h_corazon', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Es el guardián de la isla!' },
      { bg: 'h_corazon', pj: [['pj_cata_enojado', 'der']], txt: '¡Le caigo encima hasta que se calme!' }
    ]},
    'fin-jefe-1': { musica: 'historieta', despues: ['historieta', 'cierre-1'], cuadros: [
      { bg: 'h_corazon', pj: [['pj_doncacao_contento', 'izq']], txt: 'Uf... Perdón. Estaba muy asustado.' },
      { bg: 'h_corazon', pj: [['pj_doncacao_contento', 'izq']], txt: 'La Marea Revuelta desborda el río. Tenía miedo de quedarnos sin chocolate.' },
      { bg: 'h_corazon', pj: [['pj_cata_contento', 'der']], txt: 'Solo queremos un poquito para una torta.' },
      { bg: 'h_corazon', pj: [['pj_doncacao_contento', 'izq']], txt: '¡Entonces llévenlo! Y tomen esto...' },
      { bg: 'h_fragmento', cap: '¡El primer fragmento de la brújula!', pj: [['pj_doncacao_contento', 'izq']], txt: 'Hay 9 más en las otras islas. Juntos calman la Marea.' },
      { bg: 'h_fragmento', pj: [['pj_cata_riendo', 'der']], txt: '¡Los vamos a encontrar todos!' }
    ]},
    'cierre-1': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_piport', cap: 'De vuelta en Piport...', pj: [['pj_cata_riendo', 'der']], txt: '¡Trajimos chocolate para la torta!' },
      { bg: 'h_pueblo', pj: [['pj_nico_riendo', 'izq']], txt: '¡Vamos a hacer la torta más grande del mundo!' },
      { bg: 'h_piport', pj: [['pj_coco_riendo', 'izq']], txt: '¡Torta! ¡Torta! ¡Cra!' },
      { bg: 'h_pueblo', cap: '¡Sorpresa!', pj: [['pj_doncacao_contento', 'izq']], txt: '¡Feliz cumpleaños, Piport!' },
      { bg: 'h_piport', cap: 'Fin del Mundo 1', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla de Helado!' }
    ]},
    // ======================= MUNDO 2: ISLA DE HELADO =======================
    'intro-2-1': { musica: 'historieta', despues: ['nivel', '2-1'], cuadros: [
      { bg: 'h_noche', cap: 'Esa noche, en el barco...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡El fragmento de la brújula está brillando!' },
      { bg: 'h_noche', pj: [['pj_caro_contento', 'izq']], txt: 'Mirá el mapa: la luz apunta a la Isla de Helado.' },
      { bg: 'h_cubierta', cap: 'A la mañana siguiente...', pj: [['pj_nico_triste', 'izq']], txt: '¡Qué calor! Me muero por un helado.' },
      { bg: 'h_cubierta', pj: [['pj_iony_riendo', 'izq']], txt: '¡Entonces vamos a la Isla de Helado!' },
      { bg: 'fondo', cap: 'El Estrella del Mar zarpa.', pj: [['pj_coco_riendo', 'izq']], txt: '¡Helado! ¡Helado! ¡Cra!' },
      { bg: 'h_helado', cap: 'La Isla de Helado', pj: [['pj_pinwi_triste', 'izq']], txt: '¡Ayuda! ¡La isla se está derritiendo!' },
      { bg: 'h_helado', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Un pingüino! ¿Y vos quién sos?' },
      { bg: 'h_helado', pj: [['pj_pinwi_contento', 'izq']], txt: 'Soy Pinwi, el pingüino mensajero. ¡Mis hermanitos se perdieron!' },
      { bg: 'h_helado', pj: [['pj_cata_riendo', 'der']], txt: '¡Yo los rescato! Ojo que el piso resbala.' }
    ]},
    'fin-2-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_helado', pj: [['pj_pinwi_riendo', 'izq']], txt: '¡Mis hermanitos! ¡Gracias, Cata!' },
      { bg: 'h_helado', pj: [['pj_pinwi_triste', 'izq']], txt: 'Los molinos de frío se trabaron. Por eso hace calor.' },
      { bg: 'h_helado', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Vamos a ver esos molinos!' }
    ]},
    'intro-2-2': { musica: 'historieta', despues: ['nivel', '2-2'], cuadros: [
      { bg: 'h_cucuruchos', cap: 'El bosque de cucuruchos', pj: [['pj_pinwi_contento', 'izq']], txt: 'Para llegar a los molinos hay que cruzar el bosque.' },
      { bg: 'h_cucuruchos', pj: [['pj_mia_contento', 'izq']], txt: 'Cuidado con las avispitas de caramelo.' },
      { bg: 'h_cucuruchos', pj: [['pj_cata_riendo', 'der']], txt: 'Tengo una idea: ¡un guante para tirar bolitas de nieve!' }
    ]},
    'fin-2-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cucuruchos', pj: [['pj_iony_riendo', 'izq']], txt: '¡Qué puntería, Cata!' },
      { bg: 'h_cucuruchos', pj: [['pj_pinwi_contento', 'izq']], txt: 'El agua de los molinos baja de la montaña de sabores.' },
      { bg: 'h_montana', cap: 'Continuará...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Subamos la montaña!' }
    ]},
    'intro-2-3': { musica: 'historieta', despues: ['nivel', '2-3'], cuadros: [
      { bg: 'h_montana', cap: 'La montaña de sabores', pj: [['pj_pinwi_triste', 'izq']], txt: 'Los canales de agua se congelaron.' },
      { bg: 'h_montana', pj: [['pj_caro_contento', 'izq']], txt: 'Si abrimos los 3 canales, el agua vuelve a correr.' },
      { bg: 'h_montana', pj: [['pj_cata_riendo', 'der']], txt: '¡Con petardos rompo el hielo! Abajo y B.' }
    ]},
    'fin-2-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_montana', pj: [['pj_pinwi_riendo', 'izq']], txt: '¡El agua baja otra vez!' },
      { bg: 'h_montana', pj: [['pj_nico_contento', 'izq']], txt: 'Pero el molino grande sigue congelado...' },
      { bg: 'h_molino', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Entremos al molino para destrabarlo!' }
    ]},
    'intro-2-4': { musica: 'historieta', despues: ['nivel', '2-4'], cuadros: [
      { bg: 'h_molino', cap: 'El molino congelado', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Qué oscuro! Hay escaleras por todos lados.' },
      { bg: 'h_molino', pj: [['pj_pinwi_contento', 'izq']], txt: 'Hay que bajar 3 palancas para destrabar las aspas.' },
      { bg: 'h_molino', pj: [['pj_iony_contento', 'izq']], txt: 'Prendé los faroles, así vemos mejor.' },
      { bg: 'h_molino', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos!' }
    ]},
    'fin-2-4': { musica: 'historieta', despues: ['historieta', 'intro-2-J'], cuadros: [
      { bg: 'h_molinos', pj: [['pj_pinwi_riendo', 'izq']], txt: '¡Las aspas se mueven otra vez!' },
      { bg: 'h_molinos', pj: [['pj_cata_sorprendido', 'der']], txt: '¿Y quién está parado delante de los molinos?' }
    ]},
    'intro-2-J': { musica: 'jefe', despues: ['penales'], cuadros: [
      { bg: 'h_molinos', cap: 'Glaciar, Guardián del Frío', pj: [['pj_glaciar_enojado', 'izq']], txt: '¡Nadie toca MIS molinos!' },
      { bg: 'h_molinos', pj: [['pj_glaciar_enojado', 'izq']], txt: 'Si querés pasar, ganame a los penales.' },
      { bg: 'h_molinos', pj: [['pj_cata_enojado', 'der']], txt: '¡Acepto! Los molinos son los arcos.' },
      { bg: 'h_molinos', pj: [['pj_pinwi_contento', 'izq']], txt: 'Mirá para dónde se inclina... ¡y pateá al otro lado!' }
    ]},
    'fin-jefe-2': { musica: 'historieta', despues: ['historieta', 'cierre-2'], cuadros: [
      { bg: 'h_molinos', pj: [['pj_glaciar_contento', 'izq']], txt: '¡Qué golazos! Me ganaste.' },
      { bg: 'h_molinos', pj: [['pj_glaciar_contento', 'izq']], txt: 'Yo cuidaba el frío... pero me olvidé del equilibrio.' },
      { bg: 'h_molinos', pj: [['pj_cata_contento', 'der']], txt: 'Ni mucho frío ni mucho calor. ¡Así la isla está feliz!' },
      { bg: 'h_fragmento2', cap: '¡El segundo fragmento!', pj: [['pj_glaciar_contento', 'izq']], txt: 'Tomá. Es parte de la brújula.' },
      { bg: 'h_fragmento2', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos dos!' }
    ]},
    'cierre-2': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_helado', pj: [['pj_nico_riendo', 'izq']], txt: '¡Por fin! ¡Un helado gigante!' },
      { bg: 'h_helado', cap: 'Pinwi baila de alegría', pj: [['pj_pinwi_riendo', 'izq']], txt: '¡Pinwi baila! ¡Pinwi baila!' },
      { bg: 'h_helado', pj: [['pj_coco_riendo', 'izq']], txt: '¡Helado de chocolate! ¡Cra!' },
      { bg: 'h_noche', cap: 'Fin del Mundo 2', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla Arcoíris!' }
    ]},
    // ======================= MUNDO 3: ISLA ARCOÍRIS =======================
    'intro-3-1': { musica: 'historieta', despues: ['nivel', '3-1'], cuadros: [
      { bg: 'h_noche', cap: 'Esa noche, en el barco...', pj: [['pj_coco_riendo', 'izq']], txt: '¡El fragmento brilla otra vez! ¡Cra!' },
      { bg: 'h_noche', pj: [['pj_caro_riendo', 'izq']], txt: '¡Vamos a la Isla Arcoíris! La isla de los colores.' },
      { bg: 'h_arcoiris', cap: 'La Isla Arcoíris', pj: [['pj_caro_triste', 'izq']], txt: '¿Y los colores? ¡Está todo gris!' },
      { bg: 'h_arcoiris', pj: [['pj_pinta_triste', 'izq']], txt: 'Cada noche se van los colores. Ya solo me queda este.' },
      { bg: 'h_arcoiris', pj: [['pj_cata_contento', 'der']], txt: 'Tranquila, Pinta. Los vamos a encontrar.' },
      { bg: 'h_arcoiris', pj: [['pj_pinta_contento', 'izq']], txt: 'Si pisás un botón de color, aparecen bloques. ¡Pero duran poquito!' }
    ]},
    'fin-3-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_arcoiris', pj: [['pj_caro_contento', 'izq']], txt: 'Anoté los colores que quedan en el pueblo.' },
      { bg: 'h_arcoiris', pj: [['pj_pinta_contento', 'izq']], txt: '¡Miren! Un rastro brillante. ¡Va para el bosque!' },
      { bg: 'h_bosque', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Vamos al bosque!' }
    ]},
    'intro-3-2': { musica: 'historieta', despues: ['nivel', '3-2'], cuadros: [
      { bg: 'h_bosque', cap: 'El bosque de los tonos', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Hay pinceles mágicos tirados en el piso!' },
      { bg: 'h_bosque', pj: [['pj_caro_riendo', 'izq']], txt: '¡Con esto se pinta el mundo!' },
      { bg: 'h_bosque', pj: [['pj_pinta_contento', 'izq']], txt: 'El pincel hace crecer enredaderas. ¡Y encuentra pasadizos secretos!' }
    ]},
    'fin-3-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_bosque', pj: [['pj_iony_riendo', 'izq']], txt: '¡El bosque recuperó un poco de color!' },
      { bg: 'h_bosque', pj: [['pj_pinta_contento', 'izq']], txt: 'Ese sendero va hacia el río.' },
      { bg: 'h_rio', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Sigamos el sendero!' }
    ]},
    'intro-3-3': { musica: 'historieta', despues: ['nivel', '3-3'], cuadros: [
      { bg: 'h_rio', cap: 'El río transparente', pj: [['pj_pinta_triste', 'izq']], txt: 'Antes había puentes de colores acá.' },
      { bg: 'h_rio', pj: [['pj_mia_contento', 'izq']], txt: 'Las pasarelas aparecen y se borran. Titilan antes de irse.' },
      { bg: 'h_rio', pj: [['pj_cata_riendo', 'der']], txt: '¡Y cuidado con los peces saltarines!' }
    ]},
    'fin-3-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_rio', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Del otro lado hay una torre alta y gris!' },
      { bg: 'h_rio', pj: [['pj_pinta_triste', 'izq']], txt: 'Ahí vive el que se lleva los colores.' },
      { bg: 'h_torre', cap: 'Continuará...', pj: [['pj_cata_enojado', 'der']], txt: '¡Entremos a la torre!' }
    ]},
    'intro-3-4': { musica: 'historieta', despues: ['mazmorra'], cuadros: [
      { bg: 'h_torre', cap: 'La torre descolorida', pj: [['pj_caro_contento', 'izq']], txt: 'La torre tiene muchas salas. ¡Hay que buscar el mapa!' },
      { bg: 'h_torre', pj: [['pj_pinta_contento', 'izq']], txt: 'Pintá los 3 vitrales para que entre la luz.' },
      { bg: 'h_torre', pj: [['pj_iony_contento', 'izq']], txt: 'Algunas puertas tienen llave. Las llavecitas están en otras salas.' },
      { bg: 'h_torre', pj: [['pj_cata_riendo', 'der']], txt: 'Acá se camina para todos lados. ¡Vamos!' }
    ]},
    'fin-3-4': { musica: 'historieta', despues: ['historieta', 'intro-3-J'], cuadros: [
      { bg: 'h_torre', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Hay alguien en la sala de arriba!' }
    ]},
    'intro-3-J': { musica: 'jefe', despues: ['nivel', '3-J'], cuadros: [
      { bg: 'h_monocromo', cap: 'Monocromo, el Coleccionista', pj: [['pj_monocromo_enojado', 'izq']], txt: '¡Los colores son míos! Están en mis frascos.' },
      { bg: 'h_monocromo', pj: [['pj_cata_enojado', 'der']], txt: '¡Voy a romper esos frascos!' },
      { bg: 'h_monocromo', pj: [['pj_pinta_contento', 'izq']], txt: 'Rojo en el estante, azul en su cabeza...' },
      { bg: 'h_monocromo', pj: [['pj_pinta_contento', 'izq']], txt: '...amarillo en la torre y verde abajo. ¡Usá todo lo que aprendiste!' }
    ]},
    'fin-jefe-3': { musica: 'historieta', despues: ['historieta', 'cierre-3'], cuadros: [
      { bg: 'h_colores', pj: [['pj_monocromo_contento', 'izq']], txt: 'Yo quería guardar los colores para pintar un cuadro perfecto.' },
      { bg: 'h_colores', pj: [['pj_cata_contento', 'der']], txt: 'Los colores son más lindos cuando todos los pueden ver.' },
      { bg: 'h_colores', pj: [['pj_monocromo_contento', 'izq']], txt: 'Tenés razón. Tomá: es parte de tu brújula.' },
      { bg: 'h_fragmento3', cap: '¡El tercer fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos tres!' }
    ]},
    'cierre-3': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_colores', cap: 'La isla se llena de color', pj: [['pj_pinta_color', 'izq']], txt: '¡Estoy de todos los colores!' },
      { bg: 'h_colores', pj: [['pj_caro_riendo', 'izq']], txt: 'Monocromo y yo vamos a pintar juntos.' },
      { bg: 'h_colores', pj: [['pj_coco_riendo', 'izq']], txt: '¡Colores! ¡Colores! ¡Cra!' },
      { bg: 'h_noche', cap: 'Fin del Mundo 3', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla de los Dinosaurios!' }
    ]},
    // ======================= MUNDO 4: ISLA DE LOS DINOSAURIOS =======================
    'intro-4-1': { musica: 'historieta', despues: ['nivel', '4-1'], cuadros: [
      { bg: 'h_catalejo4', cap: 'En el Estrella del Mar...', pj: [['pj_mia_contento', 'izq']], txt: '¡Hay huellas gigantes en la playa!' },
      { bg: 'h_playa', cap: 'La Isla de los Dinosaurios', pj: [['pj_nico_triste', 'izq']], txt: '¡El piso tiembla! ¿Qué fue eso?' },
      { bg: 'h_selva', pj: [['pj_tilo_triste', 'izq']], txt: 'Se nos perdió el huevo de mi hermanito...' },
      { bg: 'h_selva', pj: [['pj_mia_riendo', 'izq']], txt: 'Cata, tenemos que ayudarlo.' },
      { bg: 'h_selva', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a encontrar ese huevo, Tilo!' },
      { bg: 'h_selva', pj: [['pj_tilo_contento', 'izq']], txt: '¡Subite arriba mío! Salto alto y piso fuerte.' }
    ]},
    'fin-4-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_selva', pj: [['pj_cata_sorprendido', 'der']], txt: 'Mirá: cáscaras de fruta y una huella redonda.' },
      { bg: 'h_selva', pj: [['pj_tilo_riendo', 'izq']], txt: '¡El huevo rodó para allá!' },
      { bg: 'h_valle', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Sigamos las huellas!' }
    ]},
    'intro-4-2': { musica: 'historieta', despues: ['nivel', '4-2'], cuadros: [
      { bg: 'h_valle', cap: 'El valle de los saltos', pj: [['pj_iony_contento', 'izq']], txt: 'Si saltás justo cuando sale el chorro, te lleva para arriba.' },
      { bg: 'h_valle', pj: [['pj_tilo_contento', 'izq']], txt: 'En el lago hay saurios. ¡Saltá cuando cierran la boca!' },
      { bg: 'h_valle', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos, Tilo!' }
    ]},
    'fin-4-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_valle', pj: [['pj_tilo_contento', 'izq']], txt: 'Las huellas redondas entran a una cueva.' },
      { bg: 'h_caverna', cap: 'Continuará...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡El huevo está ahí adentro!' }
    ]},
    'intro-4-3': { musica: 'historieta', despues: ['nivel', '4-3'], cuadros: [
      { bg: 'h_caverna', cap: 'Las cavernas de fósiles', pj: [['pj_tilo_triste', 'izq']], txt: 'El huevo está atrapado detrás de rocas que tiemblan.' },
      { bg: 'h_caverna', pj: [['pj_iony_riendo', 'izq']], txt: 'Tomá esta pala. La tierra blanda se cava fácil.' },
      { bg: 'h_caverna', pj: [['pj_cata_contento', 'der']], txt: 'Y para la roca dura... ¡los petardos!' }
    ]},
    'fin-4-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_caverna', pj: [['pj_cata_riendo', 'der']], txt: '¡Encontramos el huevo! ¡Está entero!' },
      { bg: 'h_caverna', pj: [['pj_caro_contento', 'izq']], txt: 'En la pared hay un dibujo de una brújula de diez puntas. Lo copio en el mapa.' },
      { bg: 'h_caverna', cap: 'Continuará...', pj: [['pj_iony_contento', 'izq']], txt: 'Le armé un soporte acolchado para llevarlo.' }
    ]},
    'intro-4-4': { musica: 'historieta', despues: ['nivel', '4-4'], cuadros: [
      { bg: 'h_crater', cap: 'El cráter tranquilo', pj: [['pj_tilo_contento', 'izq']], txt: 'El nido está en el cráter del volcán dormido.' },
      { bg: 'h_crater', pj: [['pj_mia_contento', 'izq']], txt: 'Cuidado con el barro caliente.' },
      { bg: 'h_crater', pj: [['pj_cata_riendo', 'der']], txt: '¡Llevamos el huevo a casa!' }
    ]},
    'fin-4-4': { musica: 'historieta', despues: ['historieta', 'intro-4-J'], cuadros: [
      { bg: 'h_nido', pj: [['pj_cata_sorprendido', 'der']], txt: '¡El nido! Pero hay alguien enorme enroscado alrededor...' }
    ]},
    'intro-4-J': { musica: 'jefe', despues: ['nivel', '4-J'], cuadros: [
      { bg: 'h_nido', cap: 'Roco, el Ankylosaurio Guardián', pj: [['pj_roco_enojado', 'izq']], txt: '¡GRRR! ¡Nadie se acerca a este nido!' },
      { bg: 'h_nido', pj: [['pj_tilo_triste', 'izq']], txt: '¡Nos persigue! ¡Corré, Cata!' },
      { bg: 'h_crater', pj: [['pj_cata_enojado', 'der']], txt: '¡Agarrate, Tilo! ¡A correr!' }
    ]},
    'fin-jefe-4': { musica: 'historieta', despues: ['historieta', 'cierre-4'], cuadros: [
      { bg: 'h_nido', pj: [['pj_roco_contento', 'izq']], txt: 'Uf... Creí que venían a robar el huevo.' },
      { bg: 'h_nido', pj: [['pj_cata_contento', 'der']], txt: 'No, Roco. ¡Lo traemos de vuelta! Mirá el soporte de Iony.' },
      { bg: 'h_nido', pj: [['pj_roco_contento', 'izq']], txt: 'Perdón. Pongámoslo juntos en el nido.' },
      { bg: 'h_nido', cap: '¡Crac! ¡Nació un dinosaurito!', pj: [['pj_tilo_riendo', 'izq']], txt: '¡Mi hermanito! ¡Hola!' },
      { bg: 'h_fragmento4', cap: '¡El cuarto fragmento!', pj: [['pj_roco_contento', 'izq']], txt: 'Tomá, Cata. Es parte de tu brújula.' }
    ]},
    'cierre-4': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_nido', pj: [['pj_tilo_riendo', 'izq']], txt: '¡Gracias, Cata! ¡Vengan a visitarnos!' },
      { bg: 'h_selva', pj: [['pj_nico_riendo', 'izq']], txt: '¡Y llevamos frutas para un licuado!' },
      { bg: 'h_noche', cap: 'Fin del Mundo 4', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla de los Globos!' }
    ]},
    // ======================= MUNDO 5: ISLA DE LOS GLOBOS =======================
    'intro-5-1': { musica: 'historieta', despues: ['nivel', '5-1'], cuadros: [
      { bg: 'h_cubierta', cap: 'En el Estrella del Mar...', pj: [['pj_coco_riendo', 'izq']], txt: '¡Casas volando! ¡Cra! ¡Cra!' },
      { bg: 'h_puerto', pj: [['pj_nico_triste', 'izq']], txt: '¡Se le está yendo la casa a alguien!' },
      { bg: 'h_puerto', cap: 'La Isla de los Globos', pj: [['pj_caro_triste', 'izq']], txt: 'Se soltaron los amarres. ¡La isla se va al cielo!' },
      { bg: 'h_puerto', pj: [['pj_bombo_contento', 'izq']], txt: '¡Hola! Soy Bombo. Yo los guío... ¡Ay, qué brillante eso!' },
      { bg: 'h_puerto', pj: [['pj_iony_riendo', 'izq']], txt: 'Este globo nos va a dar trabajo.' },
      { bg: 'h_puerto', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a atar esta isla!' }
    ]},
    'fin-5-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_jardines', pj: [['pj_bombo_distraido', 'izq']], txt: '¡Algo brilla allá! ¡Voy a ver!' },
      { bg: 'h_jardines', cap: 'Continuará...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Bombo, esperá!' }
    ]},
    'intro-5-2': { musica: 'historieta', despues: ['nivel', '5-2'], cuadros: [
      { bg: 'h_jardines', cap: 'Los jardines flotantes', pj: [['pj_bombo_contento', 'izq']], txt: 'Los jardines se separan con el viento. ¡Agarrate de mí!' },
      { bg: 'h_jardines', pj: [['pj_mia_contento', 'izq']], txt: 'Apretá A para subir. Si lo soltás, bajan despacito.' },
      { bg: 'h_jardines', pj: [['pj_cata_contento', 'der']], txt: '¡Y cuidado con los pinches, que Bombo se pincha!' }
    ]},
    'fin-5-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cometas', pj: [['pj_caro_contento', 'izq']], txt: 'Las cometas unen los barrios. Si están enredadas, la isla se desarma.' },
      { bg: 'h_cometas', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: '¡Vamos a desenredarlas!' }
    ]},
    'intro-5-3': { musica: 'historieta', despues: ['nivel', '5-3'], cuadros: [
      { bg: 'h_cometas', cap: 'El barrio de las cometas', pj: [['pj_caro_triste', 'izq']], txt: 'Una tormenta de viento enredó todas las cometas.' },
      { bg: 'h_cometas', pj: [['pj_iony_contento', 'izq']], txt: 'Mirá los banderines: muestran para dónde sopla.' },
      { bg: 'h_cometas', pj: [['pj_cata_riendo', 'der']], txt: '¡Me subo a las cometas!' }
    ]},
    'fin-5-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_torre5', pj: [['pj_caro_riendo', 'izq']], txt: '¡Un libro viejo con dibujos de los fragmentos!' },
      { bg: 'h_torre5', cap: 'Continuará...', pj: [['pj_cata_contento', 'der']], txt: 'Ya tenemos cuatro. ¡Falta el de esta isla!' }
    ]},
    'intro-5-4': { musica: 'historieta', despues: ['nivel', '5-4'], cuadros: [
      { bg: 'h_torre5', cap: 'La torre de los amarres', pj: [['pj_bombo_contento', 'izq']], txt: '¡La isla entera sube hacia las nubes!' },
      { bg: 'h_torre5', pj: [['pj_iony_contento', 'izq']], txt: 'Hay que atar los 3 amarres con las palancas.' },
      { bg: 'h_torre5', pj: [['pj_cata_enojado', 'der']], txt: '¡Subo rápido para no quedarme atrás!' }
    ]},
    'fin-5-4': { musica: 'historieta', despues: ['historieta', 'intro-5-J'], cuadros: [
      { bg: 'h_inflon', pj: [['pj_cata_sorprendido', 'der']], txt: '¡En la punta hay alguien inflando globos sin parar!' }
    ]},
    'intro-5-J': { musica: 'jefe', despues: ['nivel', '5-J'], cuadros: [
      { bg: 'h_inflon', cap: 'Inflón, el Gran Sopla-Vientos', pj: [['pj_inflon_enojado', 'izq']], txt: '¡Más alto! ¡La isla tiene que volar más alto!' },
      { bg: 'h_inflon', pj: [['pj_bombo_contento', 'izq']], txt: 'Atrapá sus globitos con burbujas y después reventalos.' },
      { bg: 'h_inflon', pj: [['pj_cata_contento', 'der']], txt: '¡Y si infla los cachetes, me agarro fuerte!' }
    ]},
    'fin-jefe-5': { musica: 'historieta', despues: ['historieta', 'cierre-5'], cuadros: [
      { bg: 'h_inflon', pj: [['pj_inflon_contento', 'izq']], txt: 'Yo quería que la isla volara cada vez más alto...' },
      { bg: 'h_inflon', pj: [['pj_cata_contento', 'der']], txt: 'Para volar también hace falta estar bien atado.' },
      { bg: 'h_inflon', pj: [['pj_inflon_contento', 'izq']], txt: 'Tenés razón. Los ayudo a fijar la isla.' },
      { bg: 'h_fragmento5', cap: '¡El quinto fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos cinco! ¡La mitad!' }
    ]},
    'cierre-5': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_puerto', cap: 'Bombo festeja dando vueltas', pj: [['pj_bombo_riendo', 'izq']], txt: '¡Wiii! ¡La isla está atada!' },
      { bg: 'h_puerto', pj: [['pj_coco_riendo', 'izq']], txt: '¡Globos! ¡Globos! ¡Cra!' },
      { bg: 'h_noche', cap: 'Fin del Mundo 5', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla de las Estrellas!' }
    ]},
    // ======================= MUNDO 6: ISLA DE LAS ESTRELLAS =======================
    'intro-6-1': { musica: 'historieta', despues: ['nivel', '6-1'], cuadros: [
      { bg: 'h_noche', cap: 'De noche, en el barco...', pj: [['pj_mia_riendo', 'izq']], txt: '¡Miren! ¡Una lluvia de estrellas!' },
      { bg: 'h_noche', pj: [['pj_cata_sorprendido', 'der']], txt: 'No veo el faro. ¡Nos estamos perdiendo!' },
      { bg: 'h_playa6', cap: 'La Isla de las Estrellas', pj: [['pj_caro_triste', 'izq']], txt: 'Hay estrellas escondidas entre las rocas, apagaditas.' },
      { bg: 'h_playa6', pj: [['pj_chispa_triste', 'izq']], txt: 'Se apagó el faro. Si no volvemos al cielo antes del amanecer, nos apagamos.' },
      { bg: 'h_playa6', pj: [['pj_cata_contento', 'der']], txt: 'Te ayudamos, Chispa. ¡Iluminá el camino!' },
      { bg: 'h_playa6', pj: [['pj_chispa_contento', 'izq']], txt: 'Ponete abajo de las estrellas que caen. ¡Les sale un globo!' },
      { bg: 'h_playa6', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Que no toquen el piso! Si se caen muchas, empezamos de nuevo.' }
    ]},
    'fin-6-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_playa6', pj: [['pj_chispa_riendo', 'izq']], txt: '¡Volvieron a brillar!' },
      { bg: 'h_bosque6', pj: [['pj_chispa_contento', 'izq']], txt: 'El bosque está lleno de luciérnagas. Ellas conocen el camino.' },
      { bg: 'h_bosque6', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos al bosque!' }
    ]},
    'intro-6-2': { musica: 'historieta', despues: ['nivel', '6-2'], cuadros: [
      { bg: 'h_bosque6', cap: 'El bosque de luciérnagas', pj: [['pj_mia_contento', 'izq']], txt: '¡Siguen cayendo estrellas sobre el bosque!' },
      { bg: 'h_bosque6', pj: [['pj_chispa_contento', 'izq']], txt: '¡Tomá mi patineta! Con A vas en turbo.' },
      { bg: 'h_bosque6', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos! Las que caen al piso brillan un ratito: ¡también valen!' }
    ]},
    'fin-6-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_bosque6', pj: [['pj_cata_sorprendido', 'der']], txt: 'Allá lejos hay un observatorio con la cúpula cerrada.' },
      { bg: 'h_bosque6', cap: 'Continuará...', pj: [['pj_chispa_contento', 'izq']], txt: '¡Vamos a ver qué hay adentro!' }
    ]},
    'intro-6-3': { musica: 'historieta', despues: ['asteroides'], cuadros: [
      { bg: 'h_montana6', cap: 'El observatorio dormido', pj: [['pj_iony_contento', 'izq']], txt: 'Si reparo el telescopio, podemos ver quién apagó el faro.' },
      { bg: 'h_montana6', pj: [['pj_caro_contento', 'izq']], txt: 'Hay manchas de sombra que tapan el cielo.' },
      { bg: 'h_montana6', pj: [['pj_cata_riendo', 'der']], txt: '¡Las rompo! Apunto con la palanca y tiro chispitas.' }
    ]},
    'fin-6-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_montana6', pj: [['pj_cata_sorprendido', 'der']], txt: 'La luz del faro fue desviada hacia una montaña hueca.' },
      { bg: 'h_montana6', cap: 'Continuará...', pj: [['pj_chispa_contento', 'izq']], txt: '¡Vamos a la montaña!' }
    ]},
    'intro-6-4': { musica: 'historieta', despues: ['nivel', '6-4'], cuadros: [
      { bg: 'h_montana6', cap: 'La montaña del cielo', pj: [['pj_chispa_contento', 'izq']], txt: 'Adentro, las estrellas-flecha te dan vuelta. Tocá una y caminás por el techo.' },
      { bg: 'h_montana6', pj: [['pj_cata_sorprendido', 'der']], txt: '¿Por el techo? ¡Qué divertido!' },
      { bg: 'h_montana6', pj: [['pj_chispa_riendo', 'izq']], txt: 'Juntá las 3 estrellas grandes para las constelaciones.' }
    ]},
    'fin-6-4': { musica: 'historieta', despues: ['historieta', 'intro-6-J'], cuadros: [
      { bg: 'h_faro', pj: [['pj_cata_sorprendido', 'der']], txt: '¡El faro! Está rodeado de plumas negras...' }
    ]},
    'intro-6-J': { musica: 'jefe', despues: ['pacman'], cuadros: [
      { bg: 'h_faro', cap: 'Nocturno, el Búho de la Noche Larga', pj: [['pj_nocturno_enojado', 'izq']], txt: '¡Las estrellas son mías! La noche no se termina nunca.' },
      { bg: 'h_faro', pj: [['pj_chispa_triste', 'izq']], txt: 'Escondió las estrellitas en su laberinto.' },
      { bg: 'h_faro', pj: [['pj_cata_enojado', 'der']], txt: '¡Las junto todas! Y con las grandes, ¡lo encandilo!' }
    ]},
    'fin-jefe-6': { musica: 'historieta', despues: ['historieta', 'cierre-6'], cuadros: [
      { bg: 'h_faro', pj: [['pj_nocturno_contento', 'izq']], txt: 'Yo quería que la noche nunca terminara...' },
      { bg: 'h_faro', pj: [['pj_cata_contento', 'der']], txt: 'El día y la noche se necesitan. Las estrellas vuelven cada noche.' },
      { bg: 'h_faro', pj: [['pj_nocturno_contento', 'izq']], txt: 'Tenés razón. Le devuelvo la luz al faro.' },
      { bg: 'h_fragmento6', cap: '¡El sexto fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos seis!' }
    ]},
    'cierre-6': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_amanecer', cap: 'Las estrellas suben al cielo', pj: [['pj_chispa_riendo', 'izq']], txt: '¡Gracias, Cata! ¡Chau, chau!' },
      { bg: 'h_amanecer', pj: [['pj_coco_riendo', 'izq']], txt: '¡Estrellas! ¡Estrellas! ¡Cra!' },
      { bg: 'h_amanecer', cap: 'Fin del Mundo 6', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla Musical!' }
    ]},
    // ======================= MUNDO 10: ISLA DE LAS NUBES =======================
    'intro-10-1': { musica: 'historieta', despues: ['nivel', '10-1'], cuadros: [
      { bg: 'h_noche', cap: 'De noche, en el barco...', pj: [['pj_caro_riendo', 'izq']], txt: '¡Los nueve fragmentos apuntan para arriba! ¡La última isla está en el cielo!' },
      { bg: 'h_noche', pj: [['pj_iony_riendo', 'izq']], txt: 'Para eso está la corriente de aire. ¡Agárrense!' },
      { bg: 'h_cielo10', cap: 'El barco navega entre nubes', pj: [['pj_coco_riendo', 'izq']], txt: '¡Por fin me alcanzan! ¡Cra!' },
      { bg: 'h_cielo10', pj: [['pj_constructora_contento', 'izq']], txt: 'Las corrientes se están deshaciendo. ¡Las nubes se caen!' },
      { bg: 'h_cielo10', pj: [['pj_cata_contento', 'der']], txt: 'Acá empezó todo. Vamos a terminar esta aventura.' },
      { bg: 'h_cielo10', pj: [['pj_mia_riendo', 'izq']], txt: 'Las nubes copian todo lo que vivimos. ¿Te acordás?' }
    ]},
    'fin-10-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_taller10', pj: [['pj_iony_triste', 'izq']], txt: 'Los talleres del viento reciben órdenes al revés. Por eso se arma todo mal.' },
      { bg: 'h_taller10', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a los talleres!' }
    ]},
    'intro-10-2': { musica: 'historieta', despues: ['nivel', '10-2'], cuadros: [
      { bg: 'h_taller10', cap: 'Los talleres del viento', pj: [['pj_iony_contento', 'izq']], txt: 'Hélices, cometas y molinos... ¡esto lo conozco! Como en la Isla de Helado.' },
      { bg: 'h_taller10', pj: [['pj_constructora_contento', 'izq']], txt: 'Hay tres constructores atrapados. ¡Ayudalos!' },
      { bg: 'h_taller10', pj: [['pj_cata_contento', 'der']], txt: 'Petardos, cavar y escaleras. ¡Me acuerdo de todo!' }
    ]},
    'fin-10-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_taller10', pj: [['pj_caro_riendo', 'izq']], txt: '¡Encontré los planos! Muestran un castillo que flota sobre todo.' },
      { bg: 'h_cielo10', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos al castillo!' }
    ]},
    'intro-10-3': { musica: 'historieta', despues: ['asteroides', { hist: 'medio-10-3' }], cuadros: [
      { bg: 'h_cielo10', cap: 'El castillo suspendido', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Las torres se separan y las atacan manchas de sombra!' },
      { bg: 'h_cielo10', pj: [['pj_cata_contento', 'der']], txt: '¿Te acordás del observatorio? Apunto con la palanca y tiro con A.' }
    ]},
    'medio-10-3': { musica: 'historieta', despues: ['ritmo', '10-3'], cuadros: [
      { bg: 'h_cielo10', pj: [['pj_do_riendo', 'izq']], txt: '¡Hola, Cata! Vine a ayudar. Con los tambores juntamos las torres.' },
      { bg: 'h_cielo10', pj: [['pj_cata_riendo', 'der']], txt: 'A, arriba y abajo. ¡Al ritmo!' }
    ]},
    'fin-10-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cielo10', pj: [['pj_caro_triste', 'izq']], txt: 'Las torres quedaron unidas. Pero la décima punta de la brújula no aparece...' },
      { bg: 'h_faro10', cap: 'Continuará...', pj: [['pj_caro_contento', 'izq']], txt: 'El mapa de la brújula tiene que estar en el faro.' }
    ]},
    'intro-10-4': { musica: 'historieta', despues: ['mazmorra', { hist: 'medio-10-4' }], cuadros: [
      { bg: 'h_faro10', cap: 'El faro de las diez puntas', pj: [['pj_cata_contento', 'der']], txt: 'La entrada es una mazmorra, como la torre de la Isla Arcoíris. ¿Te acordás?' },
      { bg: 'h_faro10', pj: [['pj_iony_contento', 'izq']], txt: 'Adentro del cofre grande está el mapa de la brújula.' }
    ]},
    'medio-10-4': { musica: 'historieta', despues: ['nivel', '10-4'], cuadros: [
      { bg: 'h_faro10', pj: [['pj_cata_riendo', 'der']], txt: '¡Tengo el mapa de la brújula!' },
      { bg: 'h_faro10', pj: [['pj_cata_sorprendido', 'der']], txt: 'El faro baja por debajo de las nubes... ¡y una corriente oscura me sigue!' },
      { bg: 'h_faro10', pj: [['pj_cata_contento', 'der']], txt: 'Bajo rápido y abajo toco la melodía de la brújula.' }
    ]},
    'fin-10-4': { musica: 'historieta', despues: ['historieta', 'intro-10-J'], cuadros: [
      { bg: 'h_faro10', pj: [['pj_cata_sorprendido', 'der']], txt: 'La corriente oscura se junta... y forma una figura gigante.' },
      { bg: 'h_faro10', pj: [['pj_nubarron_enojado', 'izq']], txt: '¡Soy Nubarrón, Guardián de la Marea! ¡Nadie más va a viajar!' }
    ]},
    'intro-10-J': { musica: 'jefe', despues: ['invasores', { modo: 'nubarron', hist: 'fase2-10' }], cuadros: [
      { bg: 'h_faro10', cap: 'Nubarrón, Guardián de la Marea', pj: [['pj_nubarron_enojado', 'izq']], txt: '¡Nubes oscuras, bajen!' },
      { bg: 'h_faro10', pj: [['pj_cata_contento', 'der']], txt: 'Las reviento desde abajo, como con Remolino.' }
    ]},
    'fase2-10': { musica: 'jefe', despues: ['pacman', { hist: 'fase3-10' }], cuadros: [
      { bg: 'h_faro10', pj: [['pj_nubarron_enojado', 'izq']], txt: '¡Te encierro en un laberinto de nubes!' },
      { bg: 'h_faro10', pj: [['pj_cata_contento', 'der']], txt: '¡Junto todas las estrellitas, como con Nocturno!' }
    ]},
    'fase3-10': { musica: 'jefe', despues: ['penales', { hist: 'fase4-10' }], cuadros: [
      { bg: 'h_faro10', pj: [['pj_nubarron_enojado', 'izq']], txt: '¡No vas a poder pasar las corrientes por mi arco!' },
      { bg: 'h_faro10', pj: [['pj_cata_riendo', 'der']], txt: '¡Penales, como con Glaciar! Apunto y pateo.' }
    ]},
    'fase4-10': { musica: 'jefe', despues: ['arkanoid', { modo: 'nubarron', hist: 'fase5-10' }], cuadros: [
      { bg: 'h_faro10', pj: [['pj_nubarron_enojado', 'izq']], txt: '¡Mi pared de nubes es imposible de romper!' },
      { bg: 'h_faro10', pj: [['pj_cata_contento', 'der']], txt: 'Con la bola de luz, como con Esquirla.' }
    ]},
    'fase5-10': { musica: 'jefe', despues: ['nivel', '10-J'], cuadros: [
      { bg: 'h_faro10', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Nubarrón se quedó quieto!' },
      { bg: 'h_faro10', pj: [['pj_cata_riendo', 'der']], txt: 'Como al principio de todo, con Don Cacao: ¡le salto encima!' }
    ]},
    'fin-jefe-10': { musica: 'historieta', despues: ['historieta', 'cierre-10'], cuadros: [
      { bg: 'h_faro10', pj: [['pj_nubarron_contento', 'izq']], txt: 'Me crearon para cuidar las rutas del océano. Cuando se rompió la brújula, creí que tenía que frenar todos los viajes.' },
      { bg: 'h_faro10', pj: [['pj_cata_contento', 'der']], txt: 'Mirá: los nueve fragmentos... y vos sos la décima punta.' },
      { bg: 'h_fragmento10', pj: [['pj_cata_riendo', 'der']], txt: 'Las rutas pueden cambiar sin dejar de unirnos a todos.' },
      { bg: 'h_fragmento10', cap: '¡La brújula está completa!', pj: [['pj_nubarron_contento', 'izq']], txt: 'La Marea Revuelta ahora es una corriente tranquila.' }
    ]},
    'cierre-10': { musica: 'fiesta', despues: ['historieta', 'epilogo'], cuadros: [
      { bg: 'h_cielo10', cap: 'Fin del Mundo 10', pj: [['pj_coco_riendo', 'izq']], txt: '¡Lo logramos! ¡Cra! ¡Cra!' },
      { bg: 'h_cielo10', pj: [['pj_cata_riendo', 'der']], txt: '¡Volvamos a Piport!' }
    ]},
    'epilogo': { musica: 'fiesta', despues: ['historieta', 'intro-mision'], cuadros: [
      { bg: 'h_piport', cap: 'La fiesta de las diez islas', pj: [['pj_doncacao_contento', 'izq']], txt: '¡Traje chocolate para todos!' },
      { bg: 'h_piport', pj: [['pj_pinwi_riendo', 'izq']], txt: '¡Y Glaciar y yo trajimos helado!' },
      { bg: 'h_piport', pj: [['pj_pinta_color', 'izq']], txt: '¡Lleno el puerto de colores!' },
      { bg: 'h_piport', pj: [['pj_tilo_riendo', 'izq']], txt: '¡El dinosaurito y yo desfilamos!' },
      { bg: 'h_piport', pj: [['pj_bombo_riendo', 'izq']], txt: '¡Decoro el cielo con globos!' },
      { bg: 'h_noche', pj: [['pj_chispa_riendo', 'izq']], txt: '¡Y yo ilumino la noche!' },
      { bg: 'h_piport', pj: [['pj_do_riendo', 'izq']], txt: '¡Doooo! ¡Canto afinado!' },
      { bg: 'h_piport', pj: [['pj_tula_riendo', 'izq']], txt: 'Nado junto al puerto. ¡Qué lindo!' },
      { bg: 'h_piport', pj: [['pj_prisma_riendo', 'izq']], txt: 'Esquirla y yo hacemos brillar las guirnaldas.' },
      { bg: 'h_piport', pj: [['pj_coco_riendo', 'izq']], txt: '¡Miren el mapa! ¡Hay una isla chiquita que no estaba dibujada! ¡Cra!' },
      { bg: 'h_piport', pj: [['pj_cata_riendo', 'der']], txt: 'Parece que todavía nos esperan muchas aventuras.' },
      { bg: 'h_piport', pj: [['pj_papa_riendo', 'izq']], txt: '¡Qué fiesta, Cata! Estoy muy orgulloso de vos.' },
      { bg: 'h_piport', pj: [['pj_apuro_enojado', 'izq']], txt: '¡Tic tac! ¡Basta de fiesta! ¡Hay mucho trabajo y nadie descansa!' },
      { bg: 'h_piport', pj: [['pj_papa_triste', 'izq']], txt: '¡Cataaa! ¡Me lleva!' },
      { bg: 'h_piport', cap: 'Don Apuro se llevó a Papá a la isla chiquita', pj: [['pj_cata_enojado', 'der']], txt: '¡Papá! ¡Voy a buscarte!' }
    ]},
    'intro-mision': { musica: 'jefe', despues: ['apuro'], cuadros: [
      { bg: 'h_apuro', cap: 'Misión final: Rescatar a Papá', pj: [['pj_apuro_enojado', 'izq']], txt: 'Tu papá se queda conmigo trabajando sin parar. ¡Tic tac, tic tac!' },
      { bg: 'h_apuro', pj: [['pj_papa_triste', 'izq']], txt: 'Cata, ¡tené cuidado! Cuando se cansa, se le abre la tapa.' },
      { bg: 'h_apuro', pj: [['pj_cata_contento', 'der']], txt: 'A para saltar, B para rodar y abajo para cubrirme. ¡Allá voy, Papá!' }
    ]},
    'fin-mision': { musica: 'fiesta', despues: ['historieta', 'creditos'], cuadros: [
      { bg: 'h_apuro', pj: [['pj_apuro_contento', 'izq']], txt: 'Tic... tac... Yo solo quería que todo fuera rápido.' },
      { bg: 'h_apuro', pj: [['pj_cata_contento', 'der']], txt: 'Hay cosas que no se apuran. Como jugar con mi papá.' },
      { bg: 'h_apuro', pj: [['pj_papa_riendo', 'izq']], txt: 'No hay apuro que valga más que vos, Cata.' },
      { bg: 'h_apuro', pj: [['pj_papa_contento', 'izq'], ['pj_cata_riendo', 'der']], txt: '¡Abrazo gigante!' },
      { bg: 'h_apuro', pj: [['pj_cata_riendo', 'der']], txt: 'Te quiero, papá.' },
      { bg: 'h_apuro', pj: [['pj_papa_riendo', 'izq']], txt: 'Yo te quiero más. Hasta el infinito y más allá de las diez islas.' }
    ]},
    'creditos': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_cubierta', cap: 'El Estrella del Mar zarpa con todos a bordo', pj: [['pj_coco_riendo', 'izq']], txt: '¡Rumbo a casa! ¡Cra!' },
      { bg: 'h_cubierta', cap: 'FIN', pj: [['pj_cata_riendo', 'der']], txt: 'Las Aventuras de la Marinera Cata. Hecho con amor por Papá. ¡Gracias por jugar!' }
    ]},
    // ======================= MUNDO 9: ISLA DE CRISTAL =======================
    'intro-9-1': { musica: 'historieta', despues: ['nivel', '9-1'], cuadros: [
      { bg: 'h_cubierta', cap: 'En el barco...', pj: [['pj_caro_riendo', 'izq']], txt: '¡Ya tenemos ocho fragmentos! ¡Nos faltan dos!' },
      { bg: 'h_costa9', cap: 'La Isla de Cristal', pj: [['pj_nico_contento', 'izq']], txt: '¡Me encandila! Todo brilla un montón.' },
      { bg: 'h_costa9', pj: [['pj_coco_riendo', 'izq']], txt: '¡Muchas Catas! ¡Cra! ¡Los cristales te copian!' },
      { bg: 'h_costa9', pj: [['pj_prisma_triste', 'izq']], txt: 'Soy Prisma. Los cristales se quiebran y los reflejos mienten. Nadie sabe cuál es el camino de verdad.' },
      { bg: 'h_costa9', pj: [['pj_prisma_contento', 'izq']], txt: 'Mirá bien: las plataformas de verdad tienen sombra abajo. Las falsas, no.' },
      { bg: 'h_costa9', pj: [['pj_cata_contento', 'der']], txt: 'Entonces vamos a mirar con mucha atención.' }
    ]},
    'fin-9-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_cueva9', pj: [['pj_prisma_contento', 'izq']], txt: 'Los cristales de adentro de la cueva hacen los reflejos más fuertes.' },
      { bg: 'h_cueva9', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a la cueva!' }
    ]},
    'intro-9-2': { musica: 'historieta', despues: ['nivel', '9-2'], cuadros: [
      { bg: 'h_cueva9', cap: 'Las cavernas transparentes', pj: [['pj_iony_contento', 'izq']], txt: 'Las puertas se abren con luz. Si acomodamos los espejos, la luz rebota hasta la puerta.' },
      { bg: 'h_cueva9', pj: [['pj_cata_contento', 'der']], txt: 'Golpeo el espejo desde abajo y gira. ¡A pensar!' },
      { bg: 'h_cueva9', pj: [['pj_prisma_contento', 'izq']], txt: 'Y no te quedes mucho en los cristales rajados: ¡se rompen!' }
    ]},
    'fin-9-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_lago9', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Un lago que parece un espejo enorme!' },
      { bg: 'h_lago9', cap: 'Continuará...', pj: [['pj_prisma_contento', 'izq']], txt: 'Vamos a cruzarlo. ¡Con cuidado!' }
    ]},
    'intro-9-3': { musica: 'historieta', despues: ['nivel', '9-3'], cuadros: [
      { bg: 'h_lago9', cap: 'El lago de los espejos', pj: [['pj_prisma_contento', 'izq']], txt: 'El lago muestra caminos que no están. Mirá las ondas.' },
      { bg: 'h_lago9', pj: [['pj_cata_contento', 'der']], txt: 'Tiro una piedrita con B y las ondas me muestran las piedras de verdad.' }
    ]},
    'fin-9-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_lago9', pj: [['pj_prisma_triste', 'izq']], txt: 'Shhh... hay una campana debajo del hielo. Ella hace vibrar todo.' },
      { bg: 'h_cueva9', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a la catedral de cristal!' }
    ]},
    'intro-9-4': { musica: 'historieta', despues: ['nivel', '9-4'], cuadros: [
      { bg: 'h_cueva9', cap: 'La catedral de cristal', pj: [['pj_prisma_contento', 'izq']], txt: 'La nave, la fuente y la torre de la campana. ¡Usá todo lo que aprendiste!' },
      { bg: 'h_cueva9', pj: [['pj_cata_contento', 'der']], txt: 'Sombras, piedritas y espejos. ¡Vamos!' }
    ]},
    'fin-9-4': { musica: 'historieta', despues: ['historieta', 'intro-9-J'], cuadros: [
      { bg: 'h_cueva9', pj: [['pj_cata_sorprendido', 'der']], txt: '¡La campana sonó! Se abrió una sala...' },
      { bg: 'h_cueva9', pj: [['pj_esquirla_enojado', 'izq']], txt: '¡Silencio! ¡Que nadie se mueva ni haga ruido!' }
    ]},
    'intro-9-J': { musica: 'jefe', despues: ['arkanoid'], cuadros: [
      { bg: 'h_cueva9', cap: 'Esquirla, la Reina del Eco', pj: [['pj_esquirla_enojado', 'izq']], txt: '¿A cuál de nosotras le vas a pegar?' },
      { bg: 'h_cueva9', pj: [['pj_cata_contento', 'der']], txt: 'Rompo los cristales con la bola de luz y le pego a la que tiene sombra.' }
    ]},
    'fin-jefe-9': { musica: 'historieta', despues: ['historieta', 'cierre-9'], cuadros: [
      { bg: 'h_cueva9', pj: [['pj_esquirla_contento', 'izq']], txt: 'Creía que si nadie se movía, la isla estaría a salvo...' },
      { bg: 'h_cueva9', pj: [['pj_cata_contento', 'der']], txt: 'Una isla quieta no es una isla a salvo. Es una isla triste.' },
      { bg: 'h_fragmento9', cap: '¡El noveno fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos nueve!' }
    ]},
    'cierre-9': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_costa9', cap: 'La isla vuelve a brillar', pj: [['pj_prisma_riendo', 'izq']], txt: '¡Gracias, Cata! Ahora los reflejos son solo para jugar.' },
      { bg: 'h_cubierta', cap: 'Fin del Mundo 9', pj: [['pj_cata_contento', 'der']], txt: 'Última aventura: ¡la Isla de las Nubes!' }
    ]},
    // ======================= MUNDO 8: ISLA TORTUGA =======================
    'intro-8-1': { musica: 'historieta', despues: ['nivel', '8-1'], cuadros: [
      { bg: 'h_cubierta', cap: 'En el barco...', pj: [['pj_iony_triste', 'izq']], txt: 'Las corrientes están dando vueltas.' },
      { bg: 'h_catalejo8', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Esa isla se mueve! ¡Tiene patas!' },
      { bg: 'h_pueblo8', cap: 'La Isla Tortuga', pj: [['pj_mia_riendo', 'izq']], txt: '¡Es un caparazón! ¡Estamos arriba de una tortuga!' },
      { bg: 'h_pueblo8', pj: [['pj_tula_triste', 'izq']], txt: 'Soy Tula... Perdí mi camino. Tengo cosquillas en las aletas y no sé para dónde ir.' },
      { bg: 'h_pueblo8', pj: [['pj_cata_contento', 'der']], txt: 'Tranquila, Tula. Te ayudamos a encontrar tu ruta.' },
      { bg: 'h_pueblo8', pj: [['pj_tula_contento', 'izq']], txt: 'Cuando me inclino, ruedan barriles. ¡Saltalos!' }
    ]},
    'fin-8-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_pueblo8', pj: [['pj_tula_triste', 'izq']], txt: '¡Achís! Uy, me sacudí fuerte...' },
      { bg: 'h_colinas8', cap: 'Continuará...', pj: [['pj_mia_contento', 'izq']], txt: 'Los animalitos del caparazón se van a asustar. ¡Vamos a ayudarlos!' }
    ]},
    'intro-8-2': { musica: 'historieta', despues: ['dk'], cuadros: [
      { bg: 'h_colinas8', cap: 'Los andamios de Tula', pj: [['pj_mia_contento', 'izq']], txt: 'Arriba del caparazón guardan los barriles en unos andamios altísimos.' },
      { bg: 'h_colinas8', pj: [['pj_tula_contento', 'izq']], txt: 'Cuando camino, ¡los barriles se sueltan y bajan rodando! Perdón...' },
      { bg: 'h_colinas8', pj: [['pj_cata_riendo', 'der']], txt: '¡Los salto con A! Y si encuentro un martillo, ¡rompo todo!' },
      { bg: 'h_colinas8', pj: [['pj_mia_contento', 'izq']], txt: 'Subí por las escaleras y rompé la puerta de arriba para salir.' }
    ]},
    'fin-8-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_colinas8', pj: [['pj_tula_riendo', 'izq'], ['pj_cata_riendo', 'der']], txt: '¡Lo lograste! Y encima juntaste mensajes en botellas.' },
      { bg: 'h_colinas8', pj: [['pj_iony_riendo', 'izq']], txt: '¡Inventé una campana de aire! Con esto podés respirar abajo del agua.' },
      { bg: 'h_mar8', cap: 'Continuará...', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Vamos a bucear!' }
    ]},
    'intro-8-3': { musica: 'historieta', despues: ['nivel', '8-3'], cuadros: [
      { bg: 'h_mar8', cap: 'Las corrientes profundas', pj: [['pj_tula_contento', 'izq']], txt: 'Buscá las tres piedras de orientación. Ellas me recuerdan mi camino.' },
      { bg: 'h_mar8', pj: [['pj_iony_contento', 'izq']], txt: 'Cada vez que apretás A, das una brazada. Si no, te hundís despacito.' },
      { bg: 'h_mar8', pj: [['pj_cata_contento', 'der']], txt: '¡Y las burbujas me empujan! ¡Vamos!' }
    ]},
    'fin-8-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_mar8', pj: [['pj_tula_riendo', 'izq']], txt: '¡Me acuerdo de mi ruta!' },
      { bg: 'h_faro8', pj: [['pj_tula_triste', 'izq']], txt: 'Pero el faro de mi caparazón está lleno de algas y me confunde.' },
      { bg: 'h_faro8', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a limpiarlo!' }
    ]},
    'intro-8-4': { musica: 'historieta', despues: ['dk', '8-4'], cuadros: [
      { bg: 'h_faro8', cap: 'El barco encallado', pj: [['pj_tula_triste', 'izq']], txt: 'Estoy nerviosa... Perdí mi caracola de la calma y no puedo quedarme quieta.' },
      { bg: 'h_faro8', pj: [['pj_caro_contento', 'izq']], txt: 'Se cayó en ese barco trabado en el borde del caparazón. Arriba está seco, abajo está hundido.' },
      { bg: 'h_faro8', pj: [['pj_cata_contento', 'der']], txt: 'Bajo por los andamios del barco, rompo la escotilla con el martillo... ¡y después buceo!' }
    ]},
    'medio-8-4': { musica: 'historieta', despues: ['nivel', '8-4'], cuadros: [
      { bg: 'h_mar8', cap: 'La parte hundida', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Abajo está todo inundado! A nadar hasta la sala del tesoro.' }
    ]},
    'fin-8-4': { musica: 'historieta', despues: ['historieta', 'intro-8-J'], cuadros: [
      { bg: 'h_mar8', pj: [['pj_cata_riendo', 'der']], txt: '¡La encontré! ¡La caracola de la calma!' },
      { bg: 'h_faro8', pj: [['pj_tula_riendo', 'izq']], txt: 'Ahhh... ya estoy tranquila. ¡Gracias, Cata!' },
      { bg: 'h_mar8', pj: [['pj_cata_sorprendido', 'der']], txt: 'Ay... algo enorme se mueve debajo de Tula.' },
      { bg: 'h_mar8', pj: [['pj_remolino_enojado', 'izq']], txt: '¡Tula se queda acá! ¡No la suelto!' }
    ]},
    'intro-8-J': { musica: 'jefe', despues: ['invasores'], cuadros: [
      { bg: 'h_mar8', cap: 'Remolino, el Pulpo de las Corrientes', pj: [['pj_remolino_enojado', 'izq']], txt: '¡Burbujas, a ella!' },
      { bg: 'h_mar8', pj: [['pj_cata_contento', 'der']], txt: 'Reviento las burbujas con perlas. Si limpio una fila, ¡le hago cosquillas a un tentáculo!' }
    ]},
    'fin-jefe-8': { musica: 'historieta', despues: ['historieta', 'cierre-8'], cuadros: [
      { bg: 'h_mar8', pj: [['pj_remolino_contento', 'izq']], txt: 'Yo no quería quedarme solo... Por eso agarraba a Tula.' },
      { bg: 'h_mar8', pj: [['pj_cata_contento', 'der']], txt: 'Podés visitarla sin retenerla.' },
      { bg: 'h_mar8', pj: [['pj_caro_riendo', 'izq']], txt: 'Les dibujo una ruta segura entre tu jardín y el camino de Tula.' },
      { bg: 'h_fragmento8', cap: '¡El octavo fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos ocho!' }
    ]},
    'cierre-8': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_pueblo8', cap: 'Tula vuelve a su ruta', pj: [['pj_tula_riendo', 'izq']], txt: '¡Gracias, Cata! Ahora nado derechito.' },
      { bg: 'h_cubierta', cap: 'Fin del Mundo 8', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla de Cristal!' }
    ]},
    // ======================= MUNDO 7: ISLA MUSICAL =======================
    'intro-7-1': { musica: 'historieta', despues: ['frogger'], cuadros: [
      { bg: 'h_cubierta', cap: 'En el barco...', pj: [['pj_coco_riendo', 'izq']], txt: '¡La la laaa! ¡Cra! ¡Cra!' },
      { bg: 'h_cubierta', pj: [['pj_nico_riendo', 'izq'], ['pj_cata_riendo', 'der']], txt: '¡Coco, cantás re desafinado!' },
      { bg: 'h_rio7', cap: 'La Isla Musical', pj: [['pj_nico_triste', 'izq']], txt: 'Qué silencio raro. Los árboles parecen instrumentos...' },
      { bg: 'h_rio7', pj: [['pj_do_triste', 'izq']], txt: 'Soy Do. Quiero cantar y no me sale ninguna nota.' },
      { bg: 'h_rio7', pj: [['pj_do_triste', 'izq']], txt: 'El gran árbol director perdió su canción y nadie puede afinar.' },
      { bg: 'h_rio7', pj: [['pj_cata_contento', 'der']], txt: 'Vamos a buscar esa canción, Do.' },
      { bg: 'h_rio7', pj: [['pj_do_contento', 'izq']], txt: 'Hay que cruzar la guitarra gigante. ¡Ojo con las ondas de las cuerdas!' },
      { bg: 'h_rio7', pj: [['pj_cata_riendo', 'der']], txt: 'Arriba para saltar, a los costados para caminar. ¡Vamos!' }
    ]},
    'fin-7-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_rio7', pj: [['pj_do_riendo', 'izq']], txt: '¡Doooo! ¡Me salió una nota!' },
      { bg: 'h_rio7', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Se abrió una puerta en el bosque! ¡Vamos!' }
    ]},
    'intro-7-2': { musica: 'historieta', despues: ['ritmo', '7-2'], cuadros: [
      { bg: 'h_rio7', cap: 'El bosque de percusión', pj: [['pj_do_contento', 'izq']], txt: 'Estos troncos, semillas y piedras son tambores. Pero están mudos.' },
      { bg: 'h_rio7', pj: [['pj_do_contento', 'izq']], txt: 'Si los tocamos al ritmo, el bosque se despierta.' },
      { bg: 'h_rio7', pj: [['pj_cata_contento', 'der']], txt: 'Cuando el dibujo llega a la línea, ¡aprieto! A, arriba o abajo.' },
      { bg: 'h_rio7', pj: [['pj_mia_contento', 'izq']], txt: 'Y si te equivocás no pasa nada. ¡La canción sigue!' }
    ]},
    'fin-7-2': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_rio7', pj: [['pj_cata_sorprendido', 'der']], txt: 'Shhh... ¿escuchan? El río canta bajito.' },
      { bg: 'h_rio7', cap: 'Continuará...', pj: [['pj_do_triste', 'izq']], txt: 'Le faltan partes a su canción. ¡Vamos al río!' }
    ]},
    'intro-7-3': { musica: 'historieta', despues: ['nivel', '7-3'], cuadros: [
      { bg: 'h_rio7', cap: 'El río de las melodías', pj: [['pj_do_contento', 'izq']], txt: 'Faltan tres melodías: la que calma el agua, la que mueve las hojas y la que despierta los puentes.' },
      { bg: 'h_rio7', pj: [['pj_do_contento', 'izq']], txt: 'Los bloques de colores cantan. Escuchá el orden y golpealos igual.' },
      { bg: 'h_rio7', pj: [['pj_iony_contento', 'izq']], txt: 'Y armé una balsa para bajar el río. ¡Saltá los troncos!' },
      { bg: 'h_rio7', pj: [['pj_cata_riendo', 'der']], txt: '¡Vamos a juntar las tres melodías!' }
    ]},
    'fin-7-3': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_anfi7', pj: [['pj_cata_sorprendido', 'der']], txt: '¡Las tres melodías juntas despertaron un anfiteatro enorme!' },
      { bg: 'h_anfi7', cap: 'Continuará...', pj: [['pj_do_contento', 'izq']], txt: 'Ahí adentro está la nota perdida. ¡Vamos!' }
    ]},
    'intro-7-4': { musica: 'historieta', despues: ['nivel', '7-4'], cuadros: [
      { bg: 'h_anfi7', cap: 'El anfiteatro silencioso', pj: [['pj_do_contento', 'izq']], txt: 'Primero el arpa gigante: sus cuerdas vibran y te empujan.' },
      { bg: 'h_anfi7', pj: [['pj_caro_contento', 'izq']], txt: 'Después la sala de los tambores. ¡Las plataformas bailan!' },
      { bg: 'h_anfi7', pj: [['pj_cata_contento', 'der']], txt: '¡Vamos a buscar la nota perdida!' }
    ]},
    'fin-7-4': { musica: 'historieta', despues: ['historieta', 'intro-7-J'], cuadros: [
      { bg: 'h_anfi7', pj: [['pj_cata_riendo', 'der']], txt: '¡Encontré la nota! Se la devuelvo al árbol director.' },
      { bg: 'h_anfi7', pj: [['pj_do_riendo', 'izq']], txt: '¡El árbol vuelve a cantar!' },
      { bg: 'h_anfi7', pj: [['pj_desafino_enojado', 'izq']], txt: '¡Alto! ¡Acá dirijo yo! ¡Que todos toquen más fuerte!' }
    ]},
    'intro-7-J': { musica: 'jefe', despues: ['nivel', '7-J'], cuadros: [
      { bg: 'h_anfi7', cap: 'Desafino, el Director Desordenado', pj: [['pj_desafino_enojado', 'izq']], txt: 'A ver si podés repetir mis melodías, marinera.' },
      { bg: 'h_anfi7', pj: [['pj_cata_contento', 'der']], txt: 'Escucho y golpeo los bloques en el mismo orden. ¡Ya practiqué!' }
    ]},
    'fin-jefe-7': { musica: 'historieta', despues: ['historieta', 'cierre-7'], cuadros: [
      { bg: 'h_anfi7', pj: [['pj_desafino_contento', 'izq']], txt: 'Yo quería que todos tocaran más fuerte que los demás...' },
      { bg: 'h_anfi7', pj: [['pj_cata_contento', 'der']], txt: 'Si cada uno toca su parte, suena mucho más lindo.' },
      { bg: 'h_anfi7', pj: [['pj_desafino_contento', 'izq']], txt: 'Tenés razón. Voy a dirigir sin tapar a nadie.' },
      { bg: 'h_fragmento7', cap: '¡El séptimo fragmento!', pj: [['pj_cata_riendo', 'der']], txt: '¡Ya tenemos siete!' }
    ]},
    'cierre-7': { musica: 'fiesta', despues: ['mapa'], cuadros: [
      { bg: 'h_rio7', cap: 'Toda la isla canta', pj: [['pj_do_riendo', 'izq']], txt: '¡Doooo, reeee, miiii! ¡Gracias, Cata!' },
      { bg: 'h_cubierta', pj: [['pj_coco_riendo', 'izq']], txt: '¡Ahora yo también canto afinado! ¡Cra!' },
      { bg: 'h_cubierta', cap: 'Fin del Mundo 7', pj: [['pj_cata_contento', 'der']], txt: 'Próxima aventura: ¡la Isla Tortuga!' }
    ]},
    'fin-1-1': { musica: 'historieta', despues: ['mapa'], cuadros: [
      { bg: 'h_isla', pj: [['pj_cata_contento', 'der']], txt: '¡Cuántos bombones! Los guardamos en el barco.' },
      { bg: 'h_isla', pj: [['pj_mia_contento', 'izq']], txt: '¿Y si exploramos un poco más la isla?' },
      { bg: 'h_isla', cap: 'Continuará...', pj: [['pj_cata_riendo', 'der']], txt: '¡Sí! ¡Sigamos la aventura!' }
    ]}
  };
  let HS = null, idx = 0, typed = 0, acc = 0, t = 0, slide = 0;

  SCENES.historieta = {
    enter(id) { HS = HIST[id]; idx = 0; typed = 0; acc = 0; t = 0; slide = 1; playSong(HS.musica); },
    update(dt) {
      t += dt; slide = Math.max(0, slide - dt * 5);
      const c = HS.cuadros[idx];
      if (typed < c.txt.length) {
        acc += dt * 28;
        while (acc >= 1 && typed < c.txt.length) { acc -= 1; typed++; if (typed % 2 === 0 && c.txt[typed - 1] !== ' ') SFX.blip(); }
        if (inp.p.a && t > 0.15) typed = c.txt.length;
      } else if (inp.p.a) {
        SFX.move();
        if (idx < HS.cuadros.length - 1) { idx++; typed = 0; acc = 0; t = 0; slide = HS.cuadros[idx].bg !== c.bg ? 1 : 0.4; }
        else go(...HS.despues);
      }
      if (inp.p.start) { SFX.ok(); go(...HS.despues); }
    },
    draw() {
      const c = HS.cuadros[idx];
      ctx.drawImage(IMG[c.bg], 0, 0);
      // personajes: aparecen deslizándose desde abajo
      let speaker = null;
      for (const [name, side] of c.pj) {
        const im = IMG[name]; if (!im) continue;
        const x = side === 'der' ? W - im.width + 4 : -4;
        const y = H_PANEL - im.height + Math.round(slide * 30);
        ctx.drawImage(im, x, y);
        speaker = { x: side === 'der' ? x + im.width * 0.45 : x + im.width * 0.55, y: y + 34, side };
      }
      if (c.cap) balloon([c.cap], 6, 6, textWidth(c.cap) + 12, null, true);
      const full = wrapLines(c.txt, 22), lines = wrapLines(c.txt.slice(0, typed), 22);
      while (lines.length < full.length) lines.push('');
      const bw = Math.max(...full.map(l => l.length)) * 8 + 12;
      const bx = speaker && speaker.side === 'der' ? Math.max(6, speaker.x - bw - 24) : Math.min(W - bw - 6, (speaker ? speaker.x : 100) + 26);
      const by = c.cap ? 34 : 20;
      balloon(lines, bx, by, bw, speaker ? { x: speaker.x + (speaker.side === 'der' ? -14 : 14), y: speaker.y } : null);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, H - 11, W, 11);
      drawText(`${idx + 1}/${HS.cuadros.length}`, 4, H - 9, '#ffffff');
      if (typed >= c.txt.length && Math.floor(T * 3) % 2 === 0) drawText('A: seguir', W - 80, H - 9, '#ffd23f');
      drawText('START: saltear', 60, H - 9, '#9aa0b0');
    }
  };
  const H_PANEL = 180 - 10;
})();
