PART('cut_laundry', {
  title: "Sealed",
  location: "The Kincaid house · the laundry room and the front hall",
  time: 'Sat Dec 19, 2009 · 9:15 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The laundry room, off the kitchen. The door half shut. The dryer going, a zipper ticking against the drum, loud enough to cover a voice and not quite this one." },
    { t: 'p', text: "Ellen Kincaid stood between the washer and the wall with the kitchen cordless at her ear and her reading glasses on, not on the chain. A yellow legal pad lay on top of the dryer, shivering with it. There was a column on it already, numbered, in the hand that wrote in the margins of senior essays." },
    { t: 'p', text: "In her other hand was the envelope. The green sticker. Columbus. Still sealed." },
    { t: 'p', text: "“…No, I understand he’s in Naples until the fourth,” she said. “I’m not asking for him to call me from Naples. I need someone to tell me what the word *sealed* is worth in Ohio.” A pause. “Tonight, if there’s a number.”" },
    { t: 'p', text: "She listened. She took the pen from behind her ear, wrote a number on the pad, read it back, and underlined it once." },
    { t: 'p', text: "She did not open the envelope. She turned it over and looked at the back of it, which was blank, for a long moment, as if it might not be." },
    { t: 'card', kind: 'location', text: "The front hall" },
    { t: 'p', text: "From the den, Teddy’s radio, turned up now that nobody could tell him not to: a crowd like surf, a horn, a man’s voice giving it at the half, Indiana thirty-six, North Carolina Central thirty-three. Over it, Teddy, explaining to a houseguest from Wenzhou why three was not enough. A lead of three at home against a team like that was a lead of nothing. It was, Teddy said, a cry for help." },
    { t: 'p', text: "“A cry for help,” said the houseguest, with satisfaction, and wrote it down." },
    { t: 'p', text: "Nora Kincaid, sixteen, stood in the front hall in her socks in front of the whiteboard. She had the green marker in her hand, uncapped. She was not using it." },
    { t: 'if', cond: "f.board === 'left'", then: [
      { t: 'p', text: "She looked at the nineteenth for a long time. *19 — DANI.*" },
      { t: 'p', text: "Then she put her thumb to the board and wiped out the four letters, once each, from the D to the I, and left the number and the dash where they were. She looked at her thumb. It was green." }
    ], else: [
      { t: 'p', text: "The name was already gone from the nineteenth. There was a gray place where it had been, the green rubbed down to a ghost, and a dash still standing after the number like a sentence somebody had stopped." },
      { t: 'p', text: "She put her thumb to the board and wiped the dash off, so that it was only a number. She looked at her thumb. It was clean." }
    ] },
    { t: 'p', text: "Through the half-shut laundry-room door, under the zipper and the drum, her mother’s voice came again, level, careful, the voice for a parent conference. It said *sealed* again." },
    { t: 'p', text: "Nora capped the marker without writing anything. She set it back in the tray under the board and stood a moment longer, with her thumb held a little away from her side." },
    { t: 'p', text: "She had heard." },
    { t: 'card', kind: 'act', text: "CREAM & CRIMSON" },
    { t: 'beat', text: "Next: “Home.”" },
    { t: 'if', cond: "f.immy === 'yes'", then: [
      { t: 'if', cond: "f.denny === 'invited' || f.denny === 'visited'", then: [
        { t: 'end', summary: "Four days. Three hundred seats. Two coffees. “Then who left?” Eggs at six. A page that did not need turning. A postmark. A file in a box. A better edition. A door he did not use. A card in block capitals. No standing. Three things, not mutually exclusive. A subtraction. An error, not regretted. Toward. Twenty minutes the wrong way. A horse with opinions. Nothing, told. Four letters in green. An envelope, still sealed." }
      ], else: [
        { t: 'end', summary: "Four days. Three hundred seats. Two coffees. “Then who left?” Eggs at six. A page that did not need turning. A postmark. A file in a box. A better edition. A door he did not use. A card in block capitals. No standing. Three things, not mutually exclusive. A subtraction. An error, not regretted. Toward. A horse with opinions. Nothing, told. Four letters in green. An envelope, still sealed." }
      ] }
    ], else: [
      { t: 'if', cond: "f.denny === 'invited' || f.denny === 'visited'", then: [
        { t: 'end', summary: "Four days. Three hundred seats. Two coffees. “Then who left?” Eggs at six. A page that did not need turning. A postmark. A file in a box. Row J. A card in block capitals. No standing. Three things, not mutually exclusive. A subtraction. An error, not regretted. Toward. Twenty minutes the wrong way. A horse with opinions. Nothing, told. Four letters in green. An envelope, still sealed." }
      ], else: [
        { t: 'end', summary: "Four days. Three hundred seats. Two coffees. “Then who left?” Eggs at six. A page that did not need turning. A postmark. A file in a box. Row J. A card in block capitals. No standing. Three things, not mutually exclusive. A subtraction. An error, not regretted. Toward. A horse with opinions. Nothing, told. Four letters in green. An envelope, still sealed." }
      ] }
    ] }
  ]
});
