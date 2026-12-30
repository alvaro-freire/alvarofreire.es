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

## Kept on purpose
`hyperframes check` still warns about four 12 px texts: they are the ticket
inside the small plates, texture by then, read large eight seconds before.
