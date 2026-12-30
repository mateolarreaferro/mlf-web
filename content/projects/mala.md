---
name: "MaLa"
category: "ambient chord generator"
group: "experiments / tools"
tags: [music, tools for creativity]
order: 28
year: "2026"
media:
  - { embed: "/mala" }  # the app itself, playable in the card
demo: "/mala"
---

Ambient music that plays in the browser and does not repeat. Choose a feeling on one pad, dark to bright and still to lively, then add voices that share the same chords: a pad, a soft piano, a bell or a pluck, held, in single notes, as an arpeggio or as a slow waltz, each with its own volume, echo and distance. Play it here, or keep it beside any page with the browser extension (the puzzle piece in its corner).

---

## notes

Built on 2026-12-29 and 2026-12-30 with Claude Code. Runs entirely in the browser: Csound 7 as
WebAssembly makes the sound, React draws one white page. It was first called Lydia, a working title; Mateo named it MaLa on 2026-12-30.

Harmony: George Russell's Lydian Chromatic Concept is the frame. Every preset stays inside one
Lydian scale and uses only restful chords (major sevenths, minor sevenths, added ninths). A second
order Markov chain picks each chord, weighted by common tones, root motion and a short memory, and
a second chain slowly moves the Lydian tonic. Chords are voiced as drop 2 or drop 4 with the least
movement between them.

Sound: four synths (pad, piano, bell, pluck), a shared tape-like pitch wobble, a ping-pong echo and
a long dark reverb. One to four voices play the same progression, each with its own pattern, echo
and distance. Five presets: Drift, Piano, Tape, Water, Pulse. The references Mateo gave were Brian
Eno, Aphex Twin, Satie and Debussy.

The card shows the app itself in a frame (`media: embed: "/mala"`), so it plays without leaving
the page. There is also a browser extension (`extensions/mala`, zipped at
`/mala/mala-extension.zip`): a side panel that shows the same page and keeps playing while you
browse.

History: a first version had a macOS style window, a timeline of chords, a ring of fifths and many
sliders, with all seven of Russell's principal scales. Mateo rejected it as too complex and asked
for the basics: white, minimal, icons, and feelings in place of chord names.
