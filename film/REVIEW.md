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

## 4. A second critic, who had seen none of it
- **The people from behind read as fronts without a face.** Heads were ovals of
  hair on a neck. They are drawn from the skin out now: nape, a ragged hairline
  above it, and hair that grows from a crown or a parting, in eleven cuts
  (`art/heads.mjs`), shared by the film and the site.
- **Day to night was a tint over the whole frame and then a dissolve**, with a
  cow and a crane on top of each other. The last sun now crosses the tiles in
  the shape of the window, it gets dark outside before it does inside, and the
  cut goes from one window to the other without a dissolve.
- **"On a Tuesday, without thinking about it" had no verb.** "They use it on a
  Tuesday, without thinking about it."
- A granary on the hill stuck out of the farmer's cow. Gone from that plate.
- Chapters started in the middle of a sentence. They start on a breath.

## 5. A third critic, new again
Film 8.5, home 8.5, inner pages 7. In the film:
- **The clinic stalled from 17 to 21 s, and the yellow line was missing from 11
  to 24.7 s.** The camera closes in without stopping, and the agent's line grows
  past the last answer, leaves the frame and comes into the farmer's shot.
- Captions touched the drawing: the grazing cow, a cabinet seam through
  "Trazea", hooves on phones. Each has clear ground now.
- **One frame of bright valley at the cut to night** (brightness 66, then 50).
  The dive reaches the pane before the cut and it is already dark outside: 43,
  then 44.
- The line slid over the three plates as they closed. Each plate carries its
  own piece, behind the people.
- **Nobody had checked that the words could be understood.** A speech recognizer
  heard "Freide", lost an "I", and turned the two products into "Trauthea" and
  "Aracia": 67 of 72 words. Four lines have a new pronunciation and the music
  ducks before the voice instead of with it. It now hears 70 of 72 in the
  published files; the two are "Trazea", written "Tracea", and the "a" of "a label".
- Player: stopping, reopening or changing chapter in the middle of a transition
  could leave the film stopped or the cow in the wrong place. Every step can be
  interrupted.

## 6. A fourth critic, new again
Film 8.5, home 8.5, inner pages 8, and "yes, this is excellent, and I would put
it forward". What was still wrong:
- **A cow behind the grazing one stuck out over her back** like a second head.
  She stands by the wall on the left now, and the line goes over the grazing
  cow's back instead of across it.
- In full screen the caption straddled the picture and the black band, in a box
  wider than its words. On big screens the film got smaller on play than the
  still it came from.
- The first thing on the list needs Álvaro: **"I'm Álvaro Freire" should be said
  by Álvaro.** The timings and the script are ready for a recording or a clone.

## 7. The sign-off, by someone new
Picture 9, storytelling 8.5, craft 8, sound 8 (measured), and "yes" to releasing
it as it was. No blockers; eight smaller things, all done:
- **The people were statues** next to a cow that blinks. The farmer, the cook
  and the receptionist look up at what is on their right and go back to work
  before the line about not thinking about it. A head from behind turns by
  moving what is on the back of it round and keeping its outline: eight drawn
  poses each. Álvaro looks down at the line coming and, when it stops, up at the water.
- **The line broke between the wall and Ares** for a quarter of a second, out at
  one height and in at another. The end of the wall's line is worked out from
  Ares, frame by frame, in both cuts. On phones it runs along the ground.
- **The key line was rushed** (250 words a minute). It has three seconds and a
  breath after "Tuesday", and two lines before it lost three words.
- The music never came forward. It does wherever nobody speaks for half a second.
- An English viewer had to read Spanish in the clinic: the labels tell it now.
- Phones: a strip without railing at the edge of Ares; the Trazea label over the cuff.
- MP4 only: rings of blocks on the clinic's wall (`aq-mode=3`).
- Player: the end cut from the harbour to a cow already walking. The last frame
  fades into the still, and then she goes back. (The first version of this left
  the clock at 0:30: closing has to stop the playhead before resetting it.)

The same reviewer, on the new render: picture 9, storytelling 9, craft 8.5,
sound 8.5, **8.8**, "a 9 would be kindness", and a yes without conditions. The
five small things left are done too: the line passes beside the hours of the
diary instead of through them, his name waits for the end of the sentence, two
loose hairs follow the neck when she turns, more bits for the dark in the MP4s,
and the credit under the player no longer jumps on the way out.

## 8. The whole site, by someone new
The film passed again inside a review of the site, with one thing for it: the
man in Ares was the weakest drawing and the one seen most, at the end of the
film and at the foot of every page. Mittens for hands, tubes for arms, light on
the side away from the lamp, and feet that touched nothing. Drawn again: hands
laid along the rail, elbows, pockets, curls, the lamp's light on the lamp's
side, and a shadow under the shoes. Both cuts are rendered with him.

## 9. Álvaro watches it
"I don't like to talk about me like too arrogant. Don't mention my name." Six
reviewers had passed a film with his name across half the sky, his job under
it, and a narrator who said both. He was right, and it is a better film:
- **What rises with the sun is RUMI**, as on the page. His name and his job are
  gone from the picture and from the voice, and it ends on someone looking at
  the water, with nothing written but where that is.
- The words are about the users first and the team after: "one of our users",
  "more than ten of us". "They use it on a Tuesday" claimed something for
  Aurasia, which is still in tests; now it is what they should be able to do.
- **Two voices, English and Spanish**, by ElevenLabs instead of a local model,
  and the words in the picture in the same language. The player changes from one
  to the other in the same second.
- The products are said as they are said in Galicia, in both languages.

## 10. Álvaro watches it again
"The Spanish should be from Spain. The cow is not the user, the farmer is. The
engineers do the software and the hardware." Three facts, and a reviewer who
hadn't seen it before found the rest:
- **The farmer is in the picture.** He was named at second three and seen at
  second twenty-one. Now he steps out from behind her when the voice says who
  the user is, and the yellow line goes from her collar to the phone in his hand.
- **Hardware and software**, said and written, in both languages.
- **Another Spanish voice.** The first one was labelled Spanish, and its c and z were
  often an s. This one was chosen by measuring that (see README, The voice).
- **Nobody stands in Ares.** The man at the railing was Álvaro, and he had the
  last three seconds under a street lamp. The three people who use it have
  them now: they hold until 27 s, and the film ends on the place.
- The quiet lines at the end were under the music: every line now gets it out of
  its way. The four rows of the ticket are written as they are said.
- On phones: the kitchen shows the tin and the phone at once, the line is the
  same between each two people, and the bell isn't cut by the edge.

The same reviewer, on the new render: 8.7, "release as it is: yes", and seven
smaller things. Six are done, and one from whoever reviewed the site:
- The line sagged from the collar to his hand like a halter rope, the opposite
  of a GPS collar. It arcs over now and lands on the phone from above.
- "Where each one is" came right after "more than ten of us", so it could be the
  engineers. It says "each cow".
- Without the man, the end on phones was a lamp under half a frame of empty sky.
  The moon and the village are in it.
- When the wall opens, the line broke for half a second at the edge of the third
  plate. What hangs beside it is now off by as much as what is in it.
- "The user is the farmer" sounded like a correction. She wears it, he uses it,
  more than ten people build it.
- "10+" stays until the voice has said it, and there is less music under the
  quieter lines. The last Spanish line stays quick.

Third time: 8.9, "release: yes". Two leftovers, both put right:
- In the wide cut the line in the gap ran ahead of the plates while the wall
  opened. It waits now until they are nearly in place.
- On phones the moon went grey when the street lamp went out. Only what the lamp
  was lighting gets darker.
The phone buzzes more quietly under "Aurasia is still being tested", and in
English the sentence about the team starts a little earlier, so it ends as its
"10+" leaves.

## 11. Álvaro: the voices stay, the ending goes
"On a busy Tuesday, they shouldn't even notice it's there. That's the test" was
"weird and makes no sense", and he is right: nobody had said what "it" was or
who was testing. Every reviewer had let it through. The last two lines now say
what the last two pictures show: who the software is for, and where it is made.
Same two voices, and the other eleven lines are the same recording.

## Kept on purpose
`hyperframes check` still warns about four 12 px texts: they are the ticket
inside the small plates, texture by then, read large eight seconds before.
