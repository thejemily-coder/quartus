// S6E13 pancake_night — "Pancake Night" — STINGER (exterior) (sc 20; Group D; target ~400). Thu Nov 11, 2010, 11:30 PM.
// Kappa Rho, second floor (Natalie's room, door open); then Collins, second floor, a desk. EXTERIOR ONLY: no interior for anyone.
// W8-9 (Lexi Voorhees, Alpha Nu Psi; §17A) VERBATIM in passing. Whitney: her first appearance since the absence flag (two lines; nothing of her
//   history with Wes; her held reveal stays sealed). REV-1: Caroline is at Tallent with Reid tonight and unreachable after, so the line under her
//   door is DARK; she is not seen or heard. The wall post is EXACT (bible). Wes's wall is live (Gabe accepted the request Tuesday, REV-6);
//   Wes does not read it tonight: the notification email lights a phone over two people asleep (lights_on: the string of bulbs over Jen's bed,
//   the Hamilton and the white binder on Nicole's desk). End cards exact. Fixed: s6NatalieWall, s6PancakeInvite.
// NEVER: Natalie knowing anything; who Riley is beyond the name; any hint of what Natalie becomes.
PART('pancake_night', {
  title: "Pancake Night",
  location: "Kappa Rho · second floor; Collins · a desk",
  time: 'Thu Nov 11, 2010 · 11:30 PM',
  pov: 'natalie',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kappa Rho, second floor, a room with the door propped open on a rubber wedge. Natalie Weller sat cross-legged on her bed in a sorority sweatshirt with the sleeves pulled down over her hands, her laptop on a pillow in her lap and the pink BlackBerry face down on the comforter beside her knee." },
    { t: 'p', text: "Her news feed went past under her thumb on the trackpad. She did not stop on any of it. A photo of somebody’s dog in a Colts jersey. A video of a midnight line. Then a status, which she slowed down for and did not comment on." },
    { t: 'p', text: "***Lol okay. It’s been quiet for a whole day. Did the office send another email or did everybody get Black Ops. #RiggedRow***" },
    { t: 'p', text: "She typed a name into the search box instead. A profile came up. Above his wall, the white box, empty, with its gray words in it: *Write something...*" },
    { t: 'p', text: "Whitney Blanton stopped in the doorway with a toothbrush in her mouth and a towel over her shoulder. She leaned in far enough to see the screen." },
    { t: 'p', text: "“Kincaid?” she said, around the toothbrush. “Bold.”" },
    { t: 'p', text: "“He’s *nice,*” Natalie said. “Literally everybody says he’s nice now. It’s, like, official.”" },
    { t: 'p', text: "Whitney took the toothbrush out. “It’s a rebrand.”" },
    { t: 'p', text: "“It’s a *good* one.”" },
    { t: 'p', text: "Whitney looked at her for a second longer, as if she were filing it somewhere. Then she put the toothbrush back and went on down the hall toward the bathroom, past a row of shut doors. Under one of them, near the back stair, there was no line of light at all." },
    { t: 'p', text: "Natalie typed. She stopped. She deleted a word and put it back. She read it once under her breath, with her lips moving, and posted it." },
    { t: 'p', text: "***Okay, so. Pancake night. Next Wednesday. For Riley. You’re coming. Literally not a question.***" },
    { t: 'set', fx: { flag: { s6NatalieWall: true, s6PancakeInvite: true } } },
    { t: 'p', text: "She closed the laptop and turned the BlackBerry over, and turned it back." },
    { t: 'card', kind: 'location', text: "Collins · second floor, the end of the hall" },
    { t: 'p', text: "A desk in the low light of a string of small white bulbs over the other bed. On the desk a fat white binder and a Hamilton on its back, ticking. Beside them an iPhone, face up." },
    { t: 'p', text: "The screen lit. *Natalie Weller wrote on your Wall.*" },
    { t: 'p', text: "It stayed lit for four seconds over two people asleep, and nobody moved. Then it went dark." },
    { t: 'card', kind: 'act', text: "END OF EPISODE THIRTEEN." },
    { t: 'card', kind: 'act', text: "Next: “Opening Night.”" },
    { t: 'end', summary: "An iced coffee, poured, and a second one, bought. A midnight line in dry jeans. A sentence turned over in the dark until it held. A dissent assigned. A basement after deadline, a thing said twice, and someone else who stopped first. A cello through a door. A hamburger paid for, with fries, and four letters in ink. A crown on the walk home. Chairs counted. A radio turned off before the end. The real version, all but one word, and a card in a pocket. A flag made of hands, a tape with a horse on it, and eleven words. A woman who sat down. A coffee that heard someone out. A trailer on the cove side. The lights on. A wall nobody read." }
  ]
});
