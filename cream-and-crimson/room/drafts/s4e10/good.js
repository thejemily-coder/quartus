// S4E10 good — [ext] EXTERIOR — TAG — "Good." Read Center, their room. Sun Apr 25, 1:24–1:27 AM. Caroline, Ruth Ann.
// Camera only. Caroline on the edge of her bed in the navy dress, shoes off, BlackBerry face down, her hand on it; one lamp; the coat on
// the chair. Ruth Ann in, back against the door: "I kissed Wesley. Outside, a little while ago. I wanted you to hear it from me, and
// tonight, and not from a hallway." The composed face already there; one second; the approving voice for clean copy and a small real
// smile: "Good." Ruth Ann looks a moment longer than the word requires; nods; takes down her hair. Caroline turns the BlackBerry over:
// no new message; face down; lamp out. Two beds, a yard and a half apart. Nobody is asleep. End card: public row 11, "Hearing."
// NEVER: a second line from Caroline; a question; tears; a hand to the mouth; "I saw the rain" / "you said no"; anything the camera
// could not photograph; "Noted."; a call placed or a text sent. Interiors never.
// Flags: raToldCaroline, carolineGood, observingBegins.
PART('good', {
  title: "Good.",
  location: "The Read Center · their room",
  time: 'Sun Apr 25, 2010 · 1:24 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "One lamp, clamped to the shelf over Caroline’s bed. Two beds, a yard and a half apart." },
    { t: 'p', text: "Caroline Whitlock sat on the edge of hers in the navy dress with her shoes off, side by side on the floor, toes even. The pearls were still on. The camel coat lay over the back of the desk chair, dark at the hem. The BlackBerry was face down on the blanket beside her. Her hand was still resting on it." },
    { t: 'p', text: "The door opened. Ruth Ann Yoder came in and shut it, and stood with her back against it, with her hands behind her on the knob." },
    { t: 'p', text: "She did not take off her shoes. She did not cross the room. She said it at once, to Caroline’s face, as she said everything." },
    { t: 'p', text: "“I kissed Wesley. Outside, a little while ago. I wanted you to hear it from me, and tonight, and not from a hallway.”" },
    { t: 'set', fx: { flag: { raToldCaroline: true } } },
    { t: 'p', text: "Caroline looked up." },
    { t: 'p', text: "The composed face was already there. It had been there before the door opened. It held for one second, or less." },
    { t: 'p', text: "Then the voice came, the approving one, the voice for a clean piece of copy, and a small smile on top of it that was real." },
    { t: 'p', text: "“Good.”" },
    { t: 'set', fx: { flag: { carolineGood: true } } },
    { t: 'p', text: "That was all." },
    { t: 'p', text: "Ruth Ann looked at her a moment longer than the word required. Then she nodded, once, and came away from the door, and crossed to her own side of the room. She sat down on her bed with her back to the lamp and began to take down her hair, one pin at a time, and laid each pin in a row on the blanket." },
    { t: 'p', text: "Caroline turned the BlackBerry over. The screen lit. No new message." },
    { t: 'p', text: "She turned it face down again." },
    { t: 'p', text: "She reached up and put out the lamp." },
    { t: 'p', text: "In the dark, two beds, a yard and a half apart. A pin set down on a blanket. Then nothing." },
    { t: 'beat', text: "Nobody was asleep." },
    { t: 'set', fx: { flag: { observingBegins: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE TEN. Next: “Hearing.”" },
    { t: 'end', summary: "Monday a set of limestone steps and one word too loud; a sister in a Buick; a number, and the truth said plainly to someone who already knew. Then a dark path, a face that begged, and a pocket. A week of near misses: a meadow, a door, a lap, a mailbox. Saturday the rain, a thumb, a pair of eyes under a paper hat. Race night, two drinks, and a hen. A side gate, a yard of air, and a girl who had decided. And a roommate who said: good." }
  ]
});
