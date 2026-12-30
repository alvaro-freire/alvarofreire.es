# Review log

What each pass found and what changed. Newest last. Every pass looks at
contact sheets of both cuts at full resolution, reads the film with the sound
off, and measures the mix. Nobody has *listened* to it on speakers from here:
the numbers are measurements, not an opinion about how it sounds.

## 1. Own review, first full cut
- The night plates carried corrupted ink: `night()` was recolouring clip-path
  ids that looked like six hex digits. Ids now contain an underscore.
- Render attenuated the mix by about 1 dB. The files are now muxed straight
  from `assets/mix.wav`: -15 LUFS, -1.2 dBTP.
- The agent's line came in too late to be read twice. 17.95 s, now 17.65 s.

## 2. Independent critic, both cuts and the site
Someone who had not seen it before, asked only for what is wrong.
- **The track fell in an arc from the figure's waist to the ground** in the
  last shot and in the site's footer, and read as something else entirely. It
  now comes ashore, runs along the quay and stops ahead of him; he leans on
  the rail with both hands.
- "Lote detectado" finished as the evening wash began. The rows type 0.4 s
  earlier, the caption leaves before the push-in, the ticket holds in daylight.
- The jaw drew a dark line under the muzzle that read as dentures. It sits
  under the muzzle now, without the line.
- The name was tangled in turbines and sun. Raised clear of both.
- Match cuts: the fix covered the L of "Lote"; a tree hung from the collar;
  "limpieza" was cropped on phones; the line struck through "10:30" and "RUMI".
- The clinic's desk stopped a few pixels short of the frame at the end of the
  drift. Less drift.

## 3. The same critic, second round
- **The name was still tangled in the turbines.** Round 2 says it was fixed; it
  had only moved to other blades. That stretch of the ridge has no turbines
  now, and the sun sits lower.
- The window frame cut through the name at 10 s. The name sets behind the
  hill before the camera leaves.
- The big 9 was still a 5 when the voice said "nine". It no longer counts: it
  is whole by the word, and the collars light quickly behind it.
- The hand was a mitten with stickers for fingers. Redrawn: four fingers come
  round the edge of the phone, with nails, and the thumb casts a shadow on
  the glass.
- The farmer and his cow looked away from each other. She faces him.
- The line crossed the three people like a strikethrough. It hangs between
  what each of them has at hand.
- Phones: her ear tag slid out of frame, the grass ended in a flat green slab
  behind the captions, and the lamp at Ares had no post.

## Kept on purpose
`hyperframes check` still warns about four 12 px texts: they are the ticket
inside the small plates, texture by then, read large eight seconds before.
