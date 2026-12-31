/**
 * The film: thirty seconds, made in film/ (see film/README.md) and served
 * from public/film. The home player, the transcript and the VideoObject
 * JSON-LD read from here.
 */
export const film = {
  title: 'A farm, a kitchen, a clinic',
  description:
    'A farm at dawn, a kitchen at midday, a clinic at 23:47: thirty seconds with the people this software is for.',
  published: '2026-12-31',
  seconds: 30,

  // The day on the player's axis, in the language of the voice: the name of
  // each chapter, and what fits on a phone
  chapters: [
    { at: 0, en: ['Dawn, a farm in Abadín', 'Dawn'], es: ['Amanece en Abadín', 'Alba'] },
    { at: 10.45, en: ['Midday, a kitchen', 'Midday'], es: ['Mediodía, una cocina', 'Cocina'] },
    { at: 16, en: ['23:47, a clinic', '23:47'], es: ['23:47, una clínica', '23:47'] },
    { at: 21.25, en: ['Who uses it', 'Users'], es: ['Quién lo usa', 'Gente'] },
    { at: 27.5, en: ['Night, Ares', 'Night'], es: ['Noche, Ares', 'Noche'] },
  ],

  // What the player says around the film, in the language of the voice too
  words: {
    en: { from: 'play from', voices: 'The voices are synthetic.', read: 'Read the film instead' },
    es: { from: 'ver desde', voices: 'Las voces son sintéticas.', read: 'Leer la película' },
  },

  // What is seen and what is said over it, for whoever can't see or hear it
  // (the words are film/audio/script.json's)
  transcript: [
    {
      seen: {
        en: 'A cow with a GPS collar chews and looks at you. The light on the collar comes on, and the farmer steps out from behind her, seen from the back.',
        es: 'Una vaca con un collar GPS rumia y te mira. Se enciende la luz del collar y el ganadero sale de detrás de ella, de espaldas.',
      },
      said: {
        en: 'This cow wears a GPS collar. The farmer uses it. More than ten of us build it, hardware and software.',
        es: 'Esta vaca lleva un collar GPS. Lo usa el ganadero. Más de diez ingenieros hacemos el hardware y el software.',
      },
    },
    {
      seen: {
        en: 'The name of the collar, RUMI, rises behind the hill with the sun. A yellow line goes from the collar to the phone in the farmer’s hand, and on to the rest of the herd.',
        es: 'El nombre del collar, RUMI, sale detrás del monte con el sol. Una línea amarilla va del collar al móvil del ganadero, y sigue hasta el resto del rebaño.',
      },
      said: {
        en: 'And the farmer knows where each cow is.',
        es: 'Y el ganadero sabe dónde está cada vaca.',
      },
    },
    {
      seen: {
        en: 'A phone frames the label on a tin of olive oil. On the ticket beside it, product, lot and date write themselves.',
        es: 'Un móvil encuadra la etiqueta de una lata de aceite. En el papel de al lado se escriben solos el producto, el lote y la fecha.',
      },
      said: {
        en: 'Trazea is for cooks. One photo of the label, and the record fills itself.',
        es: 'Trazea es para cocinas. Una foto de la etiqueta, y el registro se rellena solo.',
      },
    },
    {
      seen: {
        en: 'The last sun crosses the tiles and it gets dark outside. A dental clinic, 23:47. The phone on the desk lights up and a conversation appears on the wall.',
        es: 'El último sol cruza los azulejos y fuera se hace de noche. Una clínica dental, 23:47. Se enciende el móvil del mostrador y en la pared aparece una conversación.',
      },
      said: {
        en: 'Aurasia is still being tested. It answers a dental clinic’s WhatsApp when nobody can.',
        es: 'Aurasia aún está en pruebas. Contesta el WhatsApp de la clínica cuando nadie puede.',
      },
    },
    {
      seen: {
        en: 'The farmer, a cook and a receptionist, from behind. Each looks up at a cow, a ticket, a diary, and goes back to work; then side by side, with one yellow line through the three.',
        es: 'El ganadero, una cocinera y una recepcionista, de espaldas. Cada uno mira un momento lo suyo, la vaca, el papel, la agenda, y vuelve al trabajo; luego juntos, con una línea amarilla que pasa por los tres.',
      },
      said: {
        en: 'A farmer. A cook. A receptionist. I work on software for people like them.',
        es: 'Un ganadero. Una cocinera. Una recepcionista. Trabajo en software para gente como ellos.',
      },
    },
    {
      seen: {
        en: 'The harbor of Ares at night. The line comes to rest under a street lamp. The lamp goes out; the line stays lit.',
        es: 'El puerto de Ares, de noche. La línea se para junto a una farola. La farola se apaga; la línea sigue encendida.',
      },
      said: {
        en: 'From a small town in Galicia.',
        es: 'Desde un pueblo de Galicia.',
      },
    },
  ],
}
