// Batch E: classic hymns and Spanish "coritos". Chords per section only, never lyrics.
// Harmony checked against hymnal settings (hymnary.org) and public charts (LaCuerda, Oct 2026);
// `about` and `tips` are our own text.

import type { Artist, SongEntry } from "@/lib/catalog";

const REVIEWED = "2026-10-12";

export const ARTISTS_E: Artist[] = [
  {
    slug: "corito-tradicional",
    name: "Coritos tradicionales",
    country: "Latinoamérica",
    about: "Coros breves que se cantan de memoria en iglesias de habla hispana desde hace décadas. Suelen usar tres o cuatro acordes y pasan de congregación en congregación, muchas veces sin que se recuerde quién los escribió.",
  },
];

export const SONGS_E: SongEntry[] = [
  {
    slug: "grande-es-tu-fidelidad", title: "Grande es tu fidelidad", originalTitle: "Great Is Thy Faithfulness", artistSlug: "himno-tradicional",
    writers: ["Thomas O. Chisholm (letra)", "William M. Runyan (música)"], year: 1923,
    originalKey: "D", chartKey: "D", timeSignature: "3/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["D", "G", "D", "A7", "D"] },
      { label: "Verso", chords: ["D", "G", "D", "A", "D", "Bm", "E7", "A", "D", "D7", "G", "Gm", "D", "A7", "D"], repeat: 3 },
      { label: "Coro", chords: ["D", "B7", "Em", "A7", "D", "D7", "G", "E7", "A", "A7", "D", "D7", "G", "Gm", "D", "A7", "D"] },
      { label: "Final", chords: ["G", "Gm", "D"] },
    ],
    themes: ["himno", "gratitud", "fe"],
    about: "Un vals lento en 3/4 con una armonía muy rica para un himno: dominantes secundarias (B7 hacia Em, E7 hacia A) y el famoso cambio de G a Gm, el iv menor, que da el color nostálgico justo antes de la cadencia final.",
    tips: [
      "El paso G – Gm – D es el corazón del himno: practica el cambio a Gm (cejilla en el tercer traste) hasta que salga sin cortar el pulso.",
      "Muchos himnarios lo traen en Mi♭: con capo 1 y estas formas de Re suenas en ese tono.",
      "Funciona muy bien al cierre de un culto de gratitud o de fin de año; el coro final puede ir un poco más lento.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "castillo-fuerte-es-nuestro-dios", title: "Castillo fuerte es nuestro Dios", originalTitle: "Ein feste Burg ist unser Gott", artistSlug: "himno-tradicional",
    writers: ["Martín Lutero (letra y música)", "Juan Bautista Cabrera (traducción)"], year: 1529,
    originalKey: "C", chartKey: "C", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["C", "F", "G", "C"] },
      { label: "Verso", chords: ["C", "G", "C", "F", "C", "G", "C", "C", "G", "C", "F", "C", "G", "C", "C", "Am", "G", "C", "F", "C", "Dm", "G", "C", "Am", "Dm", "G", "C", "F", "C", "G", "C"], repeat: 4 },
      { label: "Final", chords: ["F", "C"] },
    ],
    themes: ["himno", "fe"],
    about: "El himno de la Reforma. La primera parte se canta dos veces con la misma armonía y la segunda pasa por el vi (Am) y el ii (Dm) antes de volver con firmeza al I. Arreglo simplificado para guitarra a partir de la armonización de himnario.",
    tips: [
      "Tócalo con pulso marcado y sin prisa: es un himno de declaración, no de baile; un acorde por tiempo fuerte basta.",
      "Si acompaña el piano u órgano, la guitarra puede tocar solo los cambios principales (C – G – F) y dejar las voces internas al teclado.",
      "Ideal para cultos de aniversario de la Reforma o para abrir con un tono solemne; la última estrofa con toda la congregación de pie.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "oh-que-amigo-nos-es-cristo", title: "Oh qué amigo nos es Cristo", originalTitle: "What a Friend We Have in Jesus", artistSlug: "himno-tradicional",
    writers: ["Joseph M. Scriven (letra)", "Charles C. Converse (música)"], year: 1868,
    originalKey: "F", chartKey: "D", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["D", "G", "D", "A7", "D"] },
      { label: "Verso", chords: ["D", "G", "D", "A", "D", "G", "D", "A7", "D", "A", "D", "A", "D", "A", "D", "G", "D", "A7", "D"], repeat: 3 },
      { label: "Final", chords: ["G", "D"] },
    ],
    themes: ["himno", "fe"],
    about: "Forma clásica A – A' – B – A': dos frases casi iguales, una sección central que alterna entre el I y el V, y el regreso a la melodía inicial. Solo usa tres acordes, por eso es de los primeros himnos que se aprenden en guitarra.",
    tips: [
      "Los himnarios lo ponen en Fa: con capo 3 y estas formas de Re suenas en el tono original.",
      "En la sección central (D – A alternados) baja la dinámica y vuelve a crecer al regresar a la melodía inicial.",
      "Va muy bien en momentos de oración: puedes tocarlo instrumental, arpegiado, mientras alguien ora.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "hay-poder-en-la-sangre", title: "Hay poder en la sangre", originalTitle: "There Is Power in the Blood", artistSlug: "himno-tradicional",
    writers: ["Lewis E. Jones (letra y música)"], year: 1899,
    originalKey: "Bb", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "C", "G", "D", "G", "C", "G", "D7", "G"], repeat: 4 },
      { label: "Coro", chords: ["G", "C", "G", "D", "G", "C", "G", "D7", "G"] },
      { label: "Final", chords: ["C", "G", "D7", "G"] },
    ],
    themes: ["himno", "jubilo", "santa-cena"],
    about: "Un himno de avivamiento con coro de pregunta y respuesta: el bajo o las voces graves hacen eco entre frases. La armonía es I, IV y V, y el ritmo con puntillo le da el empuje alegre de los himnos de campamento.",
    tips: [
      "Los himnarios lo traen en Si♭: con capo 3 y formas de Sol suenas en el tono original.",
      "Si el grupo canta a voces, que los varones hagan los ecos del coro; si no, que la guitarra los marque con un rasgueo corto.",
      "Rasguea con ritmo de shuffle (corchea con puntillo) para mantener la energía; también funciona antes de la Santa Cena a tempo más moderado.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "roca-de-la-eternidad", title: "Roca de la eternidad", originalTitle: "Rock of Ages", artistSlug: "himno-tradicional",
    writers: ["Augustus M. Toplady (letra)", "Thomas Hastings (música, TOPLADY)"], year: 1830,
    originalKey: "Bb", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "D7", "G", "C", "G", "D7", "G", "G", "D7", "G", "C", "G", "D7", "G", "D", "A7", "D", "D7", "G", "C", "G", "D7", "G"], repeat: 4 },
      { label: "Final", chords: ["C", "G"] },
    ],
    themes: ["himno", "fe", "santa-cena"],
    about: "Seis frases cortas con la misma cadencia I – V7 – I. A mitad del himno la armonía se mueve hacia el V (D, con A7 como su dominante) y luego regresa al tono con la frase inicial, lo que le da un aire de oración que vuelve a casa.",
    tips: [
      "En himnarios aparece en Si♭: con capo 3 y estas formas de Sol suenas en ese tono.",
      "El A7 de la parte central es el único acorde fuera de lo básico: practícalo con el cambio A7 – D antes del ensayo.",
      "Por su carácter reflexivo encaja bien en Santa Cena o después de la predicación; tócalo arpegiado y a tempo lento.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "a-dios-sea-la-gloria", title: "A Dios sea la gloria", originalTitle: "To God Be the Glory", artistSlug: "himno-tradicional",
    writers: ["Fanny J. Crosby (letra)", "William H. Doane (música)"], year: 1875,
    originalKey: "Ab", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "C", "G", "D", "G", "C", "G", "A7", "D", "G", "C", "G", "D", "G", "C", "G", "D7", "G"], repeat: 3 },
      { label: "Coro", chords: ["D7", "G", "D7", "G", "G", "C", "G", "A7", "D", "G", "C", "G", "C", "G", "D7", "G"] },
      { label: "Final", chords: ["C", "G", "D7", "G"] },
    ],
    themes: ["himno", "jubilo", "gratitud"],
    about: "Un himno de júbilo cuyo coro empieza en la dominante: dos llamadas cortas sobre D7 – G que la congregación canta casi como un grito de alabanza. En la mitad del verso, A7 lleva la melodía al V antes de regresar.",
    tips: [
      "Los himnarios lo traen en La♭: con capo 1 y formas de Sol suenas en el tono original.",
      "Marca con fuerza los dos D7 – G del inicio del coro, con un golpe seco y un pequeño silencio después de cada uno.",
      "Excelente para abrir un culto: tempo moderado y alegre, con toda la banda desde la primera estrofa.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "cuando-alla-se-pase-lista", title: "Cuando allá se pase lista", originalTitle: "When the Roll Is Called Up Yonder", artistSlug: "himno-tradicional",
    writers: ["James M. Black (letra y música)"], year: 1893,
    originalKey: "Ab", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "C", "G", "Am", "D", "G", "C", "G", "D", "G"], repeat: 3 },
      { label: "Coro", chords: ["G", "Am", "D", "G", "G7", "C", "G", "D7", "G"] },
      { label: "Final", chords: ["C", "G", "D7", "G"] },
    ],
    themes: ["himno", "jubilo", "fe"],
    about: "Himno de esperanza con ritmo de marcha alegre. El verso es I – IV – I con un paso por el ii (Am) hacia el V, y el coro añade G7 para empujar hacia el IV en la frase más alta, antes de cerrar con D7 – G.",
    tips: [
      "Los himnarios lo traen en La♭: con capo 1 y estas formas de Sol suenas en el tono original.",
      "Es un coro de eco: deja que un grupo cante la frase y otro responda, mientras la guitarra mantiene un rasgueo de marcha.",
      "Se usa en cultos de esperanza y también en servicios fúnebres; ahí tócalo más lento y con arpegios.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "en-el-monte-calvario", title: "En el monte Calvario", originalTitle: "The Old Rugged Cross", artistSlug: "himno-tradicional",
    writers: ["George Bennard (letra y música)"], year: 1913,
    originalKey: "Bb", chartKey: "G", timeSignature: "6/8", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "G7", "C", "G", "D7", "G", "G", "G7", "C", "G", "D7", "G"], repeat: 3 },
      { label: "Coro", chords: ["D7", "G", "C", "G", "A7", "D", "D7", "G", "G7", "C", "G", "D7", "G"] },
      { label: "Final", chords: ["C", "G", "D7", "G"] },
    ],
    themes: ["himno", "santa-cena", "fe"],
    about: "Un himno en compás compuesto que se mece como un vals lento. G7 abre cada frase hacia el IV, y en el coro el A7 lleva la armonía al V para preparar la gran frase final que regresa al tono.",
    tips: [
      "Los himnarios lo ponen en Si♭: con capo 3 y estas formas de Sol suenas en ese tono.",
      "Cuenta en dos tiempos grandes (1-2-3, 4-5-6) y rasguea abajo en el 1 y el 4 para que se sienta el balanceo.",
      "Clásico para Santa Cena y Semana Santa; una estrofa solo con voz y guitarra arpegiada crea un momento muy recogido.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "tal-como-soy", title: "Tal como soy", originalTitle: "Just As I Am", artistSlug: "himno-tradicional",
    writers: ["Charlotte Elliott (letra)", "William B. Bradbury (música, WOODWORTH)"], year: 1849,
    originalKey: "D", chartKey: "D", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["D", "G", "D", "A7", "D"] },
      { label: "Verso", chords: ["D", "A7", "D", "G", "D", "A", "D", "A7", "D", "G", "D", "A7", "D"], repeat: 4 },
      { label: "Final", chords: ["G", "D"] },
    ],
    themes: ["himno", "fe"],
    about: "El himno de invitación por excelencia. Cuatro frases con armonía de I, IV y V; la segunda termina en el V (A) como una pregunta abierta, y la última resuelve con calma en el I.",
    tips: [
      "Toca un acorde por compás, muy suave, sin batería: su lugar es el llamado al final de la predicación.",
      "El pianista puede repetir la última frase instrumental mientras las personas pasan al frente; la guitarra sostiene D – A7 – D.",
      "Algunos himnarios lo traen en Mi♭: con capo 1 y estas formas de Re suenas en ese tono.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "nada-mas-que-la-sangre", title: "Nada más que la sangre", originalTitle: "Nothing but the Blood", artistSlug: "himno-tradicional",
    writers: ["Robert Lowry (letra y música)"], year: 1876,
    originalKey: "G", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "C", "G", "D7", "G"] },
      { label: "Verso", chords: ["G", "C", "G", "D7", "G", "C", "G", "D7", "G"], repeat: 4 },
      { label: "Coro", chords: ["G", "C", "G", "D", "G", "C", "G", "D7", "G"] },
      { label: "Final", chords: ["C", "G", "D7", "G"] },
    ],
    themes: ["himno", "santa-cena"],
    about: "Pregunta y respuesta en cada verso: una frase plantea, la siguiente responde con la misma cadencia I – IV – I – V7 – I. Con solo tres acordes y melodía pentatónica es de los himnos más fáciles de acompañar.",
    tips: [
      "Está en Sol en los himnarios, así que no necesitas capo.",
      "Puedes alternar: verso con una voz sola y coro con toda la congregación, para resaltar el diálogo.",
      "Muy usado en Santa Cena; también funciona a tempo más rápido con un rasgueo de country gospel.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "cristo-me-ama", title: "Cristo me ama", originalTitle: "Jesus Loves Me", artistSlug: "himno-tradicional",
    writers: ["Anna B. Warner (letra)", "William B. Bradbury (música)"], year: 1862,
    originalKey: "D", chartKey: "D", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Verso", chords: ["D", "G", "D", "D", "A", "D", "D", "G", "D", "D", "A", "D"], repeat: 3 },
      { label: "Coro", chords: ["D", "G", "D", "A", "D", "G", "D", "A", "D"] },
    ],
    themes: ["himno", "fe"],
    about: "El primer himno que aprenden muchos niños, con armonía de tres acordes y frases cortas de cuatro compases. El coro repite la misma idea tres veces y cierra con la cadencia V – I.",
    tips: [
      "Perfecto para clases infantiles o para que un niño lo cante en el culto: Re y Do son tonos cómodos para voces pequeñas.",
      "Si lo usas con adultos, prueba una versión lenta con Bm y Em7 de color (D – Bm – G – A) en el coro.",
      "Un rasgueo sencillo abajo – abajo – arriba – arriba – abajo – arriba es suficiente.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "noche-de-paz", title: "Noche de paz", originalTitle: "Stille Nacht", artistSlug: "himno-tradicional",
    writers: ["Joseph Mohr (letra)", "Franz X. Gruber (música)"], year: 1818,
    originalKey: "Bb", chartKey: "G", timeSignature: "6/8", bpm: null,
    sections: [
      { label: "Intro", chords: ["G", "D7", "G"] },
      { label: "Verso", chords: ["G", "D7", "G", "C", "G", "C", "G", "D7", "G", "Em", "G", "D7", "G"], repeat: 3 },
      { label: "Final", chords: ["D7", "G"] },
    ],
    themes: ["himno", "adoracion"],
    about: "El villancico más cantado del mundo, en 6/8. Es casi todo I y V7, con dos pasos por el IV que dan amplitud a la mitad de la melodía y un breve vi (Em) antes del cierre.",
    tips: [
      "Muchos himnarios lo traen en Si♭: con capo 3 y formas de Sol suenas en el tono original.",
      "Arpegia en seis corcheas por compás (bajo – cuerdas – cuerdas, dos veces) para que suene a canción de cuna.",
      "Para la Nochebuena, una estrofa con velas y solo guitarra, y la última con toda la congregación.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "al-mundo-paz", title: "Al mundo paz", originalTitle: "Joy to the World", artistSlug: "himno-tradicional",
    writers: ["Isaac Watts (letra)", "Lowell Mason (arreglo, ANTIOCH)"], year: 1839,
    originalKey: "D", chartKey: "D", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Intro", chords: ["D", "G", "A", "D"] },
      { label: "Verso", chords: ["D", "G", "A", "D", "D", "G", "A", "D", "D", "A", "D", "A", "D", "G", "D", "A", "D"], repeat: 3 },
      { label: "Final", chords: ["G", "A", "D"] },
    ],
    themes: ["himno", "jubilo"],
    about: "Abre con una escala descendente completa sobre I – IV – V – I, y la parte central alterna I y V mientras las voces se imitan como en un canon. Es puro júbilo navideño con una armonía mínima.",
    tips: [
      "Está en Re en los himnarios: tócalo sin capo y con rasgueo enérgico.",
      "En la sección donde las voces se repiten, baja a rasgueos cortos y vuelve a abrir en la frase final.",
      "Ideal para abrir un culto de Navidad; combina bien en el mismo tono con otros villancicos en Re.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "no-hay-dios-tan-grande-como-tu", title: "No hay Dios tan grande como tú", originalTitle: null, artistSlug: "corito-tradicional",
    writers: ["Tradicional"], year: null,
    originalKey: "D", chartKey: "D", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Verso", chords: ["D", "A7", "D", "D", "A7", "D", "E7", "A7"], repeat: 2 },
      { label: "Coro", chords: ["G", "D", "A7", "D", "G", "D", "A7", "D"], repeat: 2 },
    ],
    themes: ["jubilo", "adoracion"],
    about: "Un corito de júbilo que vive sobre I y V7. El E7 (dominante del V) al final del verso es el giro que lo distingue y prepara la entrada del coro, que arranca en el IV.",
    tips: [
      "Se canta casi siempre en popurrí de coritos: enlázalo con otros en Re sin detenerte.",
      "Rasgueo de júbilo (abajo – abajo – arriba – arriba – abajo – arriba) a tempo alegre; las palmas en el 2 y el 4 ayudan mucho.",
      "Para la última vuelta, sube medio tono o un tono completo (de Re a Mi) con un A7 → B7 de paso.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "alabare-a-mi-senor", title: "Alabaré a mi Señor", originalTitle: null, artistSlug: "corito-tradicional",
    writers: ["Manuel José Alonso", "José Pagán"], year: null,
    originalKey: "G", chartKey: "G", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Coro", chords: ["G", "Em", "Am7", "D", "G", "C/D"], repeat: 2 },
      { label: "Verso", chords: ["G", "Em", "G", "D", "Am7", "D", "Am7", "D", "Am7", "D", "G"] },
    ],
    themes: ["jubilo", "adoracion"],
    about: "Coro conocido en iglesias evangélicas y católicas, con la vuelta I – vi – ii – V que se repite sin parar. El verso se queda alternando Am7 y D, creando tensión antes de volver al coro.",
    tips: [
      "Empieza por el coro: es lo que todos conocen y la congregación se suma desde el primer compás.",
      "El C/D antes de repetir es un V suave; si te cuesta, toca simplemente D.",
      "Funciona bien en popurrís de coritos en Sol y como cierre alegre de un tiempo de alabanza.",
    ],
    updatedAt: REVIEWED,
  },
  {
    slug: "este-es-el-dia", title: "Este es el día", originalTitle: "This Is the Day", artistSlug: "corito-tradicional",
    writers: ["Les Garrett"], year: 1967,
    originalKey: "C", chartKey: "C", timeSignature: "4/4", bpm: null,
    sections: [
      { label: "Coro", chords: ["C", "G7", "C", "C", "F", "C", "G7", "C"], repeat: 2 },
    ],
    themes: ["jubilo", "gratitud"],
    about: "Un coro en forma de eco basado en el Salmo 118, donde cada frase se repite como respuesta. La armonía es I – V7 – I con un solo paso por el IV antes de la cadencia final.",
    tips: [
      "Divide a la congregación en dos grupos para el eco: uno canta la frase y el otro la repite.",
      "Excelente para abrir un culto dominical o una reunión de niños; tócalo a tempo alegre con palmas.",
      "Si lo quieres en Re para enlazar con otros coritos, sube capo 2 y usa las mismas formas.",
    ],
    updatedAt: REVIEWED,
  },
];
