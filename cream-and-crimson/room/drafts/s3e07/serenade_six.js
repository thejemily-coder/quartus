// S3E07 serenade_six — "Nineteen Dozen". Group E (Opus). TIER-1: Caroline in frame at a hundred yards, EXTERIOR ONLY. heat 0.
// Sun Feb 14, 5:55-6:20 PM. Seen from Lambda Nu's porch/walk only; Caroline never on Lambda Nu property, never looks across the street.
// Wes: the white shirt (ironed both sides), his one tie, badly (seen, not remarked: macaroni remarks it), the mudroom Carhartt over it;
// a folding card table on the pledge-labor list: KITCHEN up from the basement and round by the porch (the back stair is full of Teo);
// LOUNGE out to the walk, where Lincoln waits with a hand truck of his own and a rice cooker.
// The piano on a hand truck; the bucket line of the Zeta pledge class; nineteen dozen roses, a dozen a year (nineteen buckets; he counts);
// two hundred people; somebody's phone up. Reid sings the first verse of a standard himself, well (title once, no lyric); the pledge
// class takes the second in four parts. Caroline at the top of Kappa Rho's steps in the cream sweater, hand at her collarbone where
// the chain is; laughs at the right place; four steps down and no more; he goes up; the noise. EXACTLY RIGHT, without irony.
// NO TELL: no look across the street, no pause, no hand that drops (the season's last unguarded moment is tag_rose's).
// e7c8_roses: rosesLook 'watched' | 'worked' (canon) | 'tack'. Tack every road: "Lotta roses." "Yeah." "Roses is what you send."
// Interior: three sincere sentences, no "but", no wish. wes.belief -1 (floor 1), fixed and silent. Nobody from Lambda Nu jeers.
// Wes speaks to nobody but Tack. Kelsey is not on the street. The watch check is not explained.
PART('serenade_six', {
  title: "Nineteen Dozen",
  location: "North Jordan Avenue · the Lambda Nu porch",
  time: 'Sun Feb 14, 2010 · 5:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The sky had cleared at four and gone on clearing, and by six it was the hard clean color of a February evening, green at the bottom, with the snowbanks along Jordan Avenue turned blue in the shade of every house." },
    { t: 'p', text: "He was in the white shirt, ironed on both sides, and his one tie. He had spent eleven minutes on the tie at the second-floor bathroom mirror, and the knot sat low and off to the left and about the size of a plum, with the look of an execution that had been called off halfway. Over all of it he had the mudroom Carhartt, which belonged to nobody and had belonged to nobody since the Clinton administration. He was forty minutes from picking Kelsey up." },
    { t: 'p', text: "And he was carrying a folding card table, because it was on the list. Teo had written it on the pledge-labor sheet that morning in his small square capitals: *TABLE (CARD), 1. CHAIRS, 2. — KINCAID.* Nobody else’s name was on that line, and nobody else in the house had asked what it was for, because everybody in the house already knew." },
    { t: 'if', cond: "f.valPlan === 'lounge'", then: [
      { t: 'p', text: "He brought it out the front door and down the steps to the walk, where Lincoln Zhou was waiting at the curb in his interview jacket with a hand truck of his own, borrowed from somebody at Briscoe on terms he had declined to disclose, and a rice cooker riding on it in a laundry basket like a passenger." },
      { t: 'p', text: "“The table goes on the bottom,” Lincoln said. “The cooker rides on top. This is not a matter of taste.”" }
    ], else: [
      { t: 'p', text: "The back stair was full of Teo, who was on it with a clipboard and two packs of hot dogs and a borrowed tie that clipped, conducting an argument with the kitchen. So Wes had brought the table up the basement steps and out the side door and round by the front, the long way, and up onto the porch, where he had stopped to get a better grip on it. That was where he was standing when it started." }
    ] },
    { t: 'p', text: "He heard it before he saw it: a rumble of small hard wheels on the sidewalk, and then a chord, low and unhappy, as something heavy with strings in it went over the seam of a curb." },
    { t: 'p', text: "Out of Zeta Chi’s drive came an upright piano on a hand truck. Four pledges in blazers had it by the corners, walking it the way pallbearers walk, eyes front. A fifth came behind with the piano bench held out in front of him like a tray. They took it down the sidewalk, past the Lambda Nu walk, and on up the street toward Kappa Rho, a hundred yards, and set it on the sidewalk in front of the house, square to the steps, and stepped back from it as though it might be loaded." },
    { t: 'p', text: "Then the buckets." },
    { t: 'p', text: "The rest of the Zeta pledge class came out of the garage in a line, in blazers, and spaced themselves up the Kappa Rho walk, a man to every flagstone, and began to pass white buckets hand to hand from the street to the foot of the steps. There were roses in the buckets, red ones, a dozen to each, standing up out of the water like a crowd. He saw Tanner Hollis fourth from the bottom, passing with his face set. He saw Juice, singing something to himself, out of tune and loud." },
    { t: 'p', text: "Wes counted the buckets, because he counted things. Nineteen. A dozen for every year she had been alive." },
    { t: 'p', text: "Every porch on the row had people on it now. They had come out the way people come out for a fire truck: in socks, in blankets, holding mugs, a girl on the porch of the house next to Kappa Rho in a towel and a parka with her hair still wet. Two hundred of them, maybe. Somebody’s phone was up, held high over the heads, its little screen lit. Somebody’s always was." },
    { t: 'p', text: "On the Lambda Nu porch nobody said anything. Rhett Strand, who rated every party on the row out of ten and published nothing, came out with his hands in his pockets and then took them out, which from Strand was a ten. Tack was on the top step in the UK cap with the coffee can of sunflower seeds between his boots, watching the street the way he watched a road." },
    { t: 'p', text: "Reid Halloran came down his own drive in a dark suit with no coat, at a walk, not hurrying. He sat down at the piano on the sidewalk, flexed his hands once, and began to play." },
    { t: 'p', text: "It was “The Way You Look Tonight,” and he sang the first verse himself." },
    { t: 'p', text: "He sang it well. It was not a show-off’s voice. It was a good, easy, trained one, a baritone that sat down comfortably in the middle of the song and stayed there, the voice of a boy who had had lessons for years in Winnetka and had liked them, and had never once been embarrassed to. It carried up the street in the cold as clean as if the street had been built to carry it. The whole row went quiet to let it." },
    { t: 'p', text: "At the top of Kappa Rho’s steps the big front door was open, and the front hall behind it was full of faces, and Caroline Whitlock was standing in the doorway." },
    { t: 'p', text: "She was in the house’s cream sweater, with her hair down. One hand was at her collarbone, where the chain was. Even from a hundred yards, with the light going, she was the brightest thing on the street: not the roses, not the piano, not the phones." },
    { t: 'p', text: "The pledge class took the second verse in four parts, from the walk, still passing buckets, and they were not bad. The basses came in half a beat late, and Reid, without stopping, turned on the bench and brought them in with his chin, and she laughed. She laughed at exactly the right place. It came down the street, small and clear, a real laugh, at a real joke, from a girl standing at the top of her own house’s steps on her first Valentine’s Day in it." },
    { t: 'p', text: "The last bucket went up the walk. Reid stood up from the piano with the pledge class still singing behind him and went up between the buckets, and she came down four steps to meet him and no more, because a pledge does not leave the porch, and he went up the rest of the way to her." },
    { t: 'p', text: "Every particular of it was exactly right. The suit, the cold, the voice, the nineteen buckets, the four steps and not five. Whoever had planned it had planned it perfectly, and the girl at the top of the steps had done her part of it perfectly, and nothing in it was false." },
    { t: 'choice', id: 'e7c8_roses', style: 'action', prompt: "*Reid is on the fourth step. You are holding a card table.*", options: [
      { tag: 'Watch', text: "Watch.",
        fx: { flag: { rosesLook: 'watched' }, log: "Sun Feb 14. Watched the roses go up the walk, all of it." },
        blocks: [
          { t: 'p', text: "He stood with the table against his hip and watched all of it, to the end." },
          { t: 'p', text: "Reid kissed her on the fourth step, once, with one hand at her jaw, and two hundred people made the noise people make, a long rising noise with whistling in it, and somebody on the porch next to Kappa Rho rang a bicycle bell. He did not look away at the kiss. He would rather have seen it than imagined it. That was the whole thought." },
          { t: 'p', text: "Then the pledges were carrying the buckets in at the open door, one by one, into the lit hall, and the hall was taking them, and the piano was being wheeled back down the walk with its lid shut." }
        ] },
      { tag: 'Work', text: "Carry the table.",
        fx: { flag: { rosesLook: 'worked' }, log: "Sun Feb 14. Carried a table while the roses went up the walk." },
        blocks: [
          { t: 'if', cond: "f.valPlan === 'lounge'", then: [
            { t: 'p', text: "He turned with the table and laid it flat on Lincoln’s hand truck, legs folded, and Lincoln set the laundry basket on top of it, and the two of them strapped it with a bungee cord that had come from somebody’s bike. Behind him, up the street, two hundred people made the noise people make, a long rising noise with whistling in it. He went back up the steps for the chairs." },
            { t: 'p', text: "When he came out with them it was still going. The pledges were carrying the buckets in at the open door, one by one, into the lit hall. He had seen it in three pieces: the piano coming over the curb, a girl at the top of the steps, the last bucket. The pieces were enough. He set the chairs on the hand truck, and Lincoln, who scored everything, did not take out his pad." }
          ], else: [
            { t: 'p', text: "He turned with the table and got it through the front door, one corner and then the other, and down the hall and into the kitchen, and set the legs, all four, and locked them. Through the window over the sink he could not see the street. He heard it: two hundred people making the noise people make, a long rising noise with whistling in it. He went back out for the chairs." },
            { t: 'p', text: "When he came back out onto the porch it was still going. The pledges were carrying the buckets in at the open door, one by one, into the lit hall. He had seen it in three pieces: the piano coming over the curb, a girl at the top of the steps, the last bucket. The pieces were enough." }
          ] }
        ] },
      { tag: 'Tack', text: "Look at Tack.",
        fx: { flag: { rosesLook: 'tack' }, log: "Sun Feb 14. Looked at Tack while the roses went up the walk." },
        blocks: [
          { t: 'p', text: "He looked at Tack instead." },
          { t: 'p', text: "Tack was splitting a seed with his front teeth and watching the street, the whole street, the way he watched a road at night from a truck: the corners first, then the middle. He did not look back at Wes. He let him look. Up the street two hundred people made the noise people make, a long rising noise with whistling in it, and Wes heard it from there, and kept his eyes on a man in a UK cap who had seen a great many things from the tops of steps." },
          { t: 'p', text: "When he looked back at the street the pledges were carrying the buckets in at the open door, one by one, into the lit hall." }
        ] }
    ] },
    { t: 'p', text: "Tack spat a shell into the coffee can." },
    { t: 'p', text: "“Lotta roses,” he said." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "Tack worked another seed out of his palm and cracked it, and looked at it, and ate it." },
    { t: 'p', text: "“Roses is what you send,” he said." },
    { t: 'p', text: "He did not say anything else. He got up off the step with one hand on his knee, and picked up the can, and went in to see about a pot." },
    { t: 'p', text: "Wes stood where he was. That was who she was with, and he did it right; a man who would roll a piano up a street for her was not a man you got to resent. He hated the buckets. He liked the singer, who yesterday at this curb had told him that macaroni at a card table was the better idea." },
    { t: 'if', cond: "(s['wes.belief'] || 0) > 1", then: [ { t: 'set', fx: { stat: { 'wes.belief': -1 } } } ] },
    { t: 'p', text: "Up the street the door of Kappa Rho closed on the last of the light in its hall. The piano went back down the sidewalk on its hand truck, past the Lambda Nu walk, with its four pledges on the corners and a fifth carrying the bench, and nobody on any porch said a word to them, and they did not look up." },
    { t: 'p', text: "He looked at his watch." },
    { t: 'p', text: "On." },
    { t: 'p', text: "He went in for his own coat and the Accord’s keys." }
  ],
  next: 'macaroni'
});
