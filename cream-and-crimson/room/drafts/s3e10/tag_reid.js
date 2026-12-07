// S3E10 tag_reid — "Screen" — the tag; exterior; new fact (Group D). Tue Mar 9, 11:58 PM. Zeta Chi's front porch, across Jordan Avenue.
// The bible's tag, adjusted only for the clock. pov reid, EXTERIOR: camera only, no interior, no sound from the phone. Reid Halloran,
// golden, comes out under Zeta's light with a cup, alone; Zeta's Tuesday wound down behind him (seam: coat_hook, the light on and nobody
// under it at 10:50 and 11:40). He looks across at the Lambda Nu door his girlfriend went through tonight; the hall light behind it is
// still on (coat_hook: the one lamp by the stairs left on). He is smiling; a good smile. He takes out his phone and looks at something on
// it. He stops smiling. He puts it away. He smiles again. THE SCREEN IS NOT SHOWN. Reid saw nothing of the hug (his porch was empty);
// reid.radar does not move. CHEATING RULE: nothing implies the screen is about Wes. Nothing passes midnight. tagReid (S4: what Reid
// read, sealed). End card: END OF SEASON THREE. (no "Next:").
PART('tag_reid', {
  title: "Screen",
  location: "The Zeta Chi house, North Jordan Avenue · the front porch",
  time: 'Tue Mar 9, 2010 · 11:58 PM',
  pov: 'reid',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "TUESDAY, 11:58 PM. ZETA CHI." },
    { t: 'p', text: "Behind the big double door, Zeta’s Tuesday had run down to a television and two voices arguing about nothing in the kitchen." },
    { t: 'p', text: "The door opened. Reid Halloran came out under the porch light alone, in a quarter-zip with the sleeves pushed up, with a red cup in one hand, and stood at the top of the steps. The light found his hair first. It always did." },
    { t: 'p', text: "He looked across Jordan Avenue at the Lambda Nu house. Its porch was empty. Behind the front door one lamp was still on in the hall, a low yellow square in the glass. His girlfriend had gone through that door tonight in her camel coat, to a party on his street." },
    { t: 'p', text: "He was smiling. It was a good smile, easy and proud." },
    { t: 'p', text: "He took his phone out of his pocket and looked at something on it." },
    { t: 'p', text: "He stopped smiling." },
    { t: 'p', text: "He looked at it for a while. Then he put the phone back in his pocket." },
    { t: 'p', text: "He looked across the street again, at the yellow square in the door, and drank from the cup." },
    { t: 'p', text: "He smiled again." },
    { t: 'set', fx: { flag: { tagReid: true } } },
    { t: 'card', kind: 'act', text: "END OF SEASON THREE." },
    { t: 'end', summary: "Monday a bus that never came, and a number on a palm. Tuesday a pink slip, dated. Wednesday a card given away and sunflowers in a boot. Thursday a kitchen telephone at two in the morning, and nineteen minutes. Friday a sticker. Saturday forty seconds, one of two, and the desk open. Sunday Best Picture. Monday the eighth, and everything due. Tuesday nineteen: a sign, a pie, a truck, a door, a notebook, a porch, and a coat on a hook." }
  ]
});
