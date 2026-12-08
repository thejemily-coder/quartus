// S4E03 tag_drawer — "People Like to Have Noticed" — [S] TAG, EXTERIOR, out of order, after the end card (Group D; player-only; Wes
// never). Fri Mar 26, 2:09-2:14 PM. A Zeta computer room off the trophy room (the trophy-room desk, the crowned bronze boar on the mantel
// clock: canon S1E10/S3E08). Card first: *Friday. 2:09 PM.* Hutch types at a beige desktop; beside the keyboard a brother's phone with a
// photo open (the sweatshirt from behind, gray light; which phone took it stays sealed). Strickland behind him (navy quarter-zip, enamel
// flag pin, signet ring), touching nothing: "Ask if anyone else noticed. People like to have noticed." (bible verbatim). Hutch adds the
// opening words; the post matches the_thread's master text EXACTLY. 2:14 on the monitor clock; Post. Strickland takes the printout of the
// photo, unlocks his desk drawer, drops it in; for one second the clipboard inside shows *Arnett?* in his hand; the drawer locks. No
// interior; no explanation; narration without contractions. strickland.grudge +2 (fixed; clamped 25). Plant #2. Flag s4e3Tag (new;
// mirrors s4e1Tag/s4e2Tag; no collision). Ends the episode (the end card is dusk_porch's): end block with the episode summary.
PART('tag_drawer', {
  title: "People Like to Have Noticed",
  location: "Zeta Chi · the computer room off the trophy room",
  time: 'Fri Mar 26, 2010 · 2:09 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Friday. 2:09 PM." },
    { t: 'p', text: "A small room with no window, a beige desktop on a folding table, a printer. Through the open door behind it, the trophy room: glass cases, a mantel, and on the mantel clock a bronze boar the size of a house cat, wearing a crown." },
    { t: 'p', text: "Hutch sat at the keyboard. Beside it lay a phone with its screen lit, and on the screen a photograph: a street in gray early light, a wet sidewalk, and a girl walking away with her hair up, in a sweatshirt too big for her, with letters across the back." },
    { t: 'p', text: "On the monitor, in a plain white box, he had typed one line." },
    { t: 'p', text: "*K-Rho (sorry, SISTER) walking across campus at 7am in LAMBDA letters?? his gf is a Tau lol*" },
    { t: 'p', text: "Strickland stood behind him in a navy quarter-zip with a small enamel flag on it, his hands in his pockets. He did not touch the desk or the chair or the phone. He read the line once." },
    { t: 'p', text: "“Ask if anyone else noticed,” he said. “People like to have noticed.”" },
    { t: 'p', text: "Hutch put the cursor at the beginning of the line and typed." },
    { t: 'p', text: "*anyone else notice a K-Rho (sorry, SISTER) walking across campus at 7am in LAMBDA letters?? his gf is a Tau lol*" },
    { t: 'p', text: "He pasted a link under it. In the corner of the screen the clock turned over to 2:14. He looked up, once, over his shoulder." },
    { t: 'p', text: "Strickland did not nod. He did not need to." },
    { t: 'p', text: "*Post.*" },
    { t: 'p', text: "The printer slid out one sheet: the photograph, grainy, in black and white. Strickland took it off the tray by one corner and went through into the trophy room to the desk under the mantel." },
    { t: 'p', text: "He took a small key from his pocket and unlocked the top drawer and drew it open. Inside, face up, lay a clipboard, and on it a sheet in his own neat hand, and at the bottom of the sheet, by itself, one word." },
    { t: 'p', text: "***Arnett?***" },
    { t: 'p', text: "It was there for a second. He laid the printout over it, face down, and shut the drawer, and turned the key, and the lock went home with a small sound. The signet ring caught the light once." },
    { t: 'p', text: "On the mantel, above him, the boar went on keeping time." },
    { t: 'if', cond: "(s['strickland.grudge'] || 0) <= 23", then: [
      { t: 'set', fx: { stat: { 'strickland.grudge': 2 } } }
    ], else: [
      { t: 'set', fx: { setStat: { 'strickland.grudge': 25 } } }
    ] },
    { t: 'set', fx: { flag: { s4e3Tag: true } } },
    { t: 'end', summary: "Monday a cup on a porch, nineteen minutes timed, and a question with no right number. Tuesday a table under a clock and a table by a window, and a walk in the rain under one umbrella. Wednesday a date in a notebook, a watch wound twenty turns, and a stairwell lent for one night. Thursday Butler, a jukebox, and a song everybody saw. Friday a sweatshirt at ten to seven, a thread at a quarter past two, a night asked for and given, and ten minutes on a porch in the rain." }
  ]
});
