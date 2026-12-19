// S6E12 out_of_contention — "Out of Contention" — TIER-1 Piper (sc 14; Group B; target ~450). CUTAWAY: Wes absent, never told.
// Sun Nov 7, 2010, 3:10 – 4:41 PM. Sigma Theta Rho, the fire escape outside the second floor back. EXTERIOR ONLY (no interior for Piper).
// VERIFIED ONLY: the AAA Texas 500, Texas; coverage from three, green flag a little before twenty past. NO incident, lap count, driver,
//   running order or winner. She calls the pace laps by row. The bible line EXACT: "Stroud, out of contention, no fault of her own,".
// 4:41 PM she posts W7-1 (verbatim, §17A); the feed's own line (W7-0) goes up above it; she shuts the laptop on the first comment.
// "Night, Frank," in daylight: "Frank" is the WATCH (ledger); she says it to the place on the sill where it sat. The posts are prose,
//   not a phone block (Wes is off Facebook and never sees this screen). Fixed: s6PiperFireEscape, s6PiperStatus.
// NEVER: tears; Jo told the real reason; any name.
PART('out_of_contention', {
  title: "Out of Contention",
  location: "Sigma Theta Rho · the fire escape, second floor back",
  time: 'Sun Nov 7, 2010 · 3:10 PM',
  pov: 'piper',
  heat: 0,
  blocks: [
    { t: 'p', text: "The fire escape outside the second floor back faced the alley and got the last of the sun. Piper Stroud sat on the grating in the red jacket with a blanket over her knees. The window was up behind her. On the sill a laptop was showing Texas with the sound all the way down. The red coffee can stood beside her on the iron, where she had lifted it out of the way." },
    { t: 'p', text: "Jo put her head through the window. “You want company?”" },
    { t: 'p', text: "“I want a green flag.”" },
    { t: 'p', text: "Jo took her head back in." },
    { t: 'card', kind: 'time', text: "A little before twenty past three" },
    { t: 'p', text: "The cars formed up behind the pace car. She began to call it, low, to nobody, in the working voice." },
    { t: 'p', text: "“Pace laps at Texas, and they’re coming around two by two. Row one’s tight. Row two’s right on them. Row three’s got a gap you could park in. Row four. Row five. Lights are out on the pace car. That’s one to go.” Her breathing was even. “Here they come, off of four, nose to tail. Coming to the line. Coming to the line—”" },
    { t: 'p', text: "The same voice went on, a little slower, in the place where the green flag should have gone." },
    { t: 'p', text: "“Stroud, out of contention, no fault of her own,” Piper said." },
    { t: 'p', text: "She stopped. On the screen the field went green without her. She sat and watched it with her mouth shut, for about as long as a caution." },
    { t: 'set', fx: { flag: { s6PiperFireEscape: true } } },
    { t: 'p', text: "The window scraped. Jo climbed out sideways with a sheet-cake pan in one hand and two forks in the other. It was what was left of last night’s racetrack, in green icing. She sat down and handed over a fork. She did not ask." },
    { t: 'p', text: "Piper ate a piece of the backstretch." },
    { t: 'p', text: "“It’s friendly,” she said. “Write that down. I’m about to make it true.”" },
    { t: 'card', kind: 'time', text: "4:41 PM" },
    { t: 'p', text: "The sun had gone off the alley. She pulled the laptop onto her knees and typed for a minute. Then she read it aloud, once, in the booth voice, to hear whether it would hold." },
    { t: 'p', text: "***Kincaid and I are done, and it’s friendly. He wanted the long race and I wanted the season, so I called it. Be nice to him. I mean it. And don’t ask.***" },
    { t: 'p', text: "It held. She posted it." },
    { t: 'p', text: "The feed did the other thing by itself. It put a line up above hers, without being asked: ***Piper Stroud is single.***" },
    { t: 'p', text: "A red number came up in the corner: the first comment. She shut the laptop on it." },
    { t: 'set', fx: { flag: { s6PiperStatus: true } } },
    { t: 'p', text: "Jo carried the pan in. Piper stood, and set the red can back on the sill. Beside it was a place where a watch had lain, face up, a good many nights." },
    { t: 'p', text: "“Night, Frank,” Piper said. It was not dark yet." },
    { t: 'p', text: "She climbed in and pulled the window down." }
  ],
  next: 'the_saab'
});
