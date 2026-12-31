# Spec

```text
GOAL:    a stranger remembers the farmer, the cook and the receptionist, and
         what each of them has that they didn't have before.
OUTPUT:  HyperFrames, 1920x1080, 30 fps (wide) and 1080x1350 (tall, phones)
TIME:    30.0 s = 900 frames. 96 BPM in 6/8: beat 0.625 s, bar 1.25 s, 24 bars.
LOOK:    printed plates. Flat ink + stipple (grain 1.2 px, density follows the
         light, never a smooth airbrush). Key light always from the right.
         Dawn ground #F2F3EF > #ECDDBE; noon tile #DFE6E1; night ink #10130F.
         One accent, ear-tag yellow #E8B931, only on data: the track, a fix,
         the read, the agent's line.
         Archivo 800 at 116% width for the products, 700 at 68% for numerals,
         Spline Sans Mono 500 for annotations. Nothing under 30 px.
DEPTH:   multiplane. Every world has 5-9 planes with their own parallax.
MOTION:  camera cubic-bezier(.6,0,.2,1); arrivals expo.out 18-26 frames;
         exits 10-14 frames; the track always moves left to right.
SHOTS:   (s)
  00.00  Cow, full frame. Chews, blinks, one ear. "This cow wears a GPS collar."
  02.50  Collar fixes. Pull back 4x in one move: field, herd, valley. The farmer
         steps out from behind her as he is named: "The farmer uses it."
         "10+ engineers build it, hardware and software" while eight more
         collars light, 0.1 s apart.
  06.50  The line leaves her collar and lands on the phone in his hand (7.95).
         He looks down at it, and it goes on to the rest of the herd.
  07.50  Downbeat. RUMI rises behind the ridge like the sun does, in the
         stretch of hill without turbines, and goes back down at 9.2 s, before
         the window comes.
  11.25  The track leaves right, the camera chases it through a window.
         Kitchen, noon. The label is read: brackets, shutter, four rows.
         The finished ticket holds half a second in daylight.
  14.90  The last sun crosses the tiles in the shape of the window. It gets
         dark outside, then inside, and the camera goes for the window.
  16.00  Cut, window to window. Clinic, 23:47. The phone lights the room; the
         conversation is its light on the wall. The camera never stops closing
         in, and the agent's line grows down past the last answer and out of
         the frame: it is the thread that comes into the next shot.
  21.25  A farmer. A cook. A receptionist. Three match cuts, the fix never moves.
         Each looks up at what is on their right.
  24.40  The three side by side, one line through them. It runs behind the
         people and moves with the plates, never over them. By 25.9 all three
         are back at work, and the wall holds until 27: "I work on software for
         people like them".
  27.00  Ares, empty: "From a small town in Galicia." The line crosses into it
         in one stroke, runs along the quay on the ground and stops under the
         lamp. Only the coordinates are written. The street lamp goes out. The fix stays.
VOICE:   two, English and Spanish, and the words in the picture follow. Humble:
         the users and the team come first, no name, no titles, no "I run".
         Peninsular Spanish.
BANNED:  black void, glow for its own sake, particles, everything centred,
         fade-and-slide-up, floating cards, phone mockups with fake UI, faces,
         real logos, any number that is not on the site.
QA:      frame 0 reads as a thumbnail; every shot reads with the sound off;
         every line of type reads at 360 px wide.
```

Facts on screen come from `lib/profile.js` and `lib/evidence.js`, verbatim.
