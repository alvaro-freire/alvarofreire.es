/**
 * The film: thirty seconds, made in film/ (see film/README.md) and served
 * from public/film. The home player, the transcript and the VideoObject
 * JSON-LD read from here.
 */
export const film = {
  title: 'A farm, a kitchen, a clinic',
  description:
    'A farm at dawn, a kitchen at midday, a clinic at 23:47: thirty seconds with the people this software is for.',
  published: '2026-12-30',
  seconds: 30,

  // The day on the player's axis. `short` is what fits on a phone.
  chapters: [
    { at: 0, label: 'Dawn, a farm in Abadín', short: 'Dawn' },
    { at: 10.45, label: 'Midday, a kitchen', short: 'Midday' },
    { at: 16, label: '23:47, a clinic', short: '23:47' },
    { at: 21.25, label: 'A Tuesday', short: 'Tue' },
    { at: 26.85, label: 'Night, Ares', short: 'Night' },
  ],

  // What is shown, and what is said over it in English and in Spanish, for
  // whoever can't see or hear it (the words are film/audio/script.json's)
  transcript: [
    {
      seen: 'A cow chews and looks straight at you. The light on her collar comes on.',
      en: 'This is one of our users. She wears a GPS collar. More than ten of us write its software.',
      es: 'Es una de nuestras usuarias. Lleva un collar GPS. Lo programamos más de diez ingenieros.',
    },
    {
      seen: 'The herd, wind turbines on the hill. The name of the collar rises behind the ridge with the sun: RUMI.',
      en: 'So her farmer knows where she is.',
      es: 'Así, el ganadero sabe dónde está.',
    },
    {
      seen: 'A phone frames the label on a tin of olive oil. On the ticket beside it, product, lot and date write themselves.',
      en: 'Trazea is for cooks. One photo of the label, and the record fills itself.',
      es: 'Trazea es para cocinas. Una foto, y el registro se rellena solo.',
    },
    {
      seen: 'Evening sun crosses the tiles in the shape of the window, and it gets dark outside. A dental clinic, 23:47. The phone on the desk lights up and a conversation appears on the wall.',
      en: 'Aurasia is still being tested. It answers a dental clinic’s WhatsApp when nobody can.',
      es: 'Aurasia aún está en pruebas. Contesta el WhatsApp de la clínica cuando nadie puede.',
    },
    {
      seen: 'Three people from behind. Each looks up at a cow, a ticket, a diary, and goes back to work; then side by side, with one yellow line running through them.',
      en: 'A farmer. A cook. A receptionist. On a busy Tuesday, they shouldn’t even notice it’s there.',
      es: 'Un ganadero. Una cocinera. Una recepcionista. Un martes cualquiera, no deberían ni notarlo.',
    },
    {
      seen: 'Ares at night. The line stops next to someone at the railing, who looks up at the water. The street lamp goes out; the line stays lit.',
      en: 'That’s the test.',
      es: 'De eso se trata.',
    },
  ],
}
