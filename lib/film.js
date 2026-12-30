/**
 * The film: thirty seconds, made in film/ (see film/README.md) and served
 * from public/film. The home player, the transcript and the VideoObject
 * JSON-LD read from here.
 */
export const film = {
  title: 'Álvaro Freire, in thirty seconds',
  description:
    'A farm at dawn, a kitchen at midday, a clinic at 23:47: who I am, told through the people who use what I build.',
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

  // What is said, next to what is shown, for whoever can't see or hear it
  transcript: [
    ['A cow chews and looks straight at you. The light on her collar comes on.', 'This is one of my users. She wears a GPS collar. Nine of us write its software.'],
    ['The herd, wind turbines on the hill. A name rises behind the ridge with the sun: Álvaro Freire.', 'I’m Álvaro Freire. I run that team.'],
    ['A phone frames the label on a tin of olive oil. On the ticket beside it, product, lot and date write themselves.', 'I co-founded Trazea: a cook photographs a label, and the record fills itself.'],
    ['Evening sun crosses the tiles in the shape of the window, and it gets dark outside. A dental clinic, 23:47. The phone on the desk lights up and a conversation appears on the wall.', 'And I’m building Aurasia. It answers a dental clinic’s WhatsApp when nobody can.'],
    ['Three people from behind. Each looks up at a cow, a ticket, a diary, and goes back to work; then side by side, with one yellow line running through them.', 'A farmer. A cook. A receptionist. They use it on a Tuesday, without thinking about it.'],
    ['Ares at night. The line stops next to someone at the railing, who looks up at the water. The street lamp goes out; the line stays lit.', 'That’s the test.'],
  ],
}
