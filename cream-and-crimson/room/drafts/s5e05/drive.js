// S5E05 drive — cap 900. Group E. Tue Jul 13, 2010, 4:05 PM EDT. The Monon Center pool, Carmel; the Accord; the Kincaid front hall.
// RULING (beat sheet discrepancy 3; §13 Q4 assumed): the boy at the fence IS the Merriman's film-counter boy (S5E02: cardigan, ink on two
//   fingers, light meter on a cord), off shift, metering the water. No name, no "Eli", no lifeguard. Wes knows him only as "the guy with
//   the light meter" (his own phrase, S5E02; Nora quotes it back knowingly). Nora 16: never teased, never sexualised.
// RULING (purple box): canon has no corkboard by the phone; Caroline's number was written by Ellen in green on the HALL BOARD (s5e04
//   hamilton_county, under C. WHITLOCK — MAGGIE'S ROOM; ledger C6). Nora boxes it there in her purple. Seam E->C: sc 16 should say
//   "the board", not "the corkboard". Ellen does not appear; nobody comments.
// E4 R15 (s5e4Looks: know | bad | nothing): ONE if-block after the drive. All three written.
// Flags: s5e5Drive (record). nora.trust +1 (fixed, clamped at 25).
// AUDIT: CALL #120 (Tue Jul 13, 11:50 PM, the back step; Caroline, by phone; written for capped.js, moved here unchanged) closes the scene.
//   calls.count +1. Her line "Good night, Kincaid." Nothing of Nora's box reaches the call.
PART('drive', {
  title: "Drive",
  location: "Carmel · the Monon Center pool, the Accord, the front hall",
  time: 'Tue Jul 13, 2010 · 4:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was early. He had come straight from the site with the windows down, because the Accord’s air had opinions about July, and parked along the fence with concrete dust still on his forearms." },
    { t: 'p', text: "The pool was the loudest thing in Hamilton County: two slides, a bucket that tipped every few minutes onto whoever was under it, a whistle aimed at a boy of nine who was doing nothing wrong yet. Chlorine, sunscreen, hot rubber mats." },
    { t: 'p', text: "Nora was not in the water. She was sitting on the end of a lounge chair in the shade of the slide tower, in jean shorts and a T-shirt with the sleeves cut off, with the D40 wrapped in a towel on her knees like something that might be cold. She was not shooting. She was looking at the fence." },
    { t: 'p', text: "On the outside of it, twenty feet down from the Accord, a boy in a gray cardigan was holding a light meter up to the water." },
    { t: 'p', text: "A cardigan, in the middle of July, with the sleeves pushed up. Ink on the first two fingers of his right hand. The meter on its cord round his neck, held out at the end of it, aimed at the glare on the deep end as if the glare owed him a number. Wes knew him: the film counter at Merriman’s, in May, sleeving negatives with his whole attention." },
    { t: 'p', text: "The boy said something through the chain-link. Wes could not hear what. It was short." },
    { t: 'p', text: "Nora laughed." },
    { t: 'p', text: "Not the one through the nose. The real one, with her head back, the one the family got about twice a year and could not order up. Wes sat very still in the driver’s seat, the way you sit still when a deer has come out of the trees and not yet seen the car." },
    { t: 'p', text: "Then she saw the car." },
    { t: 'p', text: "She stood. She said something to the fence, two words, and came round the end of the deck and out through the turnstile at a walk that was working hard not to be anything faster than a walk. She opened the passenger door and got in and shut it and put the camera in its towel in her lap, both hands on it." },
    { t: 'p', text: "“Drive.”" },
    { t: 'choice', id: 's5e05m5_drive', style: 'action', prompt: "*“Drive.”*", options: [
      { tag: 'Plain', text: "Drive.",
        fx: { flag: { s5e5Drive: 'drive' }, log: "Tue Jul 13, the Monon Center pool. Nora got in the car and said drive. I drove." },
        blocks: [
          { t: 'p', text: "He put it in gear and drove. He kept his eyes on the road the whole length of the fence, which took more doing than a fence that length should have taken." }
        ] },
      { tag: 'Kind', text: "Drive. Turn the radio up a little.",
        fx: { flag: { s5e5Drive: 'radio' }, log: "Tue Jul 13, the Monon Center pool. Nora got in the car and said drive. I drove, and turned the radio up a little." },
        blocks: [
          { t: 'p', text: "He put it in gear, and on the way past the fence he reached over and turned the radio up two notches, so that whatever the car sounded like going by, it would not sound like a car with two people in it thinking." }
        ] },
      { tag: 'Look', text: "Drive. One look in the mirror, at the fence.",
        fx: { flag: { s5e5Drive: 'mirror' }, log: "Tue Jul 13, the Monon Center pool. Nora got in the car and said drive. I drove, and looked once in the mirror at the fence." },
        blocks: [
          { t: 'p', text: "He put it in gear and drove, and at the end of the fence he gave the mirror one look. The boy had let the meter down on its cord. He was watching the Accord go, not hopefully, the way you watch a print you have already decided to keep. Then the corner took him." },
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    // E4 — R15 (s5e4Looks: know | bad | nothing). What the sink on the Fourth left between them. One if-block; all three options written.
    { t: 'if', cond: "f.s5e4Looks === 'bad'", then: [
      { t: 'p', text: "At the light on Range Line she turned her head and looked at him, at his face, for a good while. He was doing something with it. He could feel it, the corner of his mouth, the effort of not asking." },
      { t: 'p', text: "“Is it that bad?” Nora said." },
      { t: 'p', text: "It was his own question from the kitchen sink on the Fourth, handed back with the plate still wet. He put his mouth straight. “No.”" },
      { t: 'p', text: "“Then stop it.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Looks === 'nothing'", then: [
        { t: 'p', text: "At the sink on the Fourth she had said her one sentence and he had said nothing and dried a plate. Now she said nothing, and he drove. Neither of them owed the other a thing. It was the most even silence they had had in a year, and they both sat in it as if it had been made for two." }
      ], else: [
        { t: 'p', text: "At the sink on the Fourth she had said her one sentence and he had said *I know,* and had not argued, and she had not known what to do with being agreed with. He was giving it back now. He drove and asked nothing, and out of the side of his eye he could see her know exactly what he was doing, and why, and decide to let him." }
      ] }
    ] },
    { t: 'p', text: "Two lights later, on Main, she said to the dashboard:" },
    { t: 'p', text: "“It’s the guy with the light meter. That’s all you get.”" },
    { t: 'p', text: "It was what he already had. It was his own phrase, from May, and she had kept it and was giving it back to him exactly as issued, not one word more." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "She reached over and turned the radio up herself. The afternoon man on the station was doing the Old Spice voice, badly, and the caller kept asking him to say *I’m on a horse,* and was laughing too hard to finish asking. Nora looked out her window at the bank and the blue box on the corner. Her ears had gone red. Neither of them mentioned that either." },
    { t: 'card', kind: 'time', text: "4:31 PM" },
    { t: 'p', text: "At the house she went in ahead of him and stopped in the front hall in front of the board." },
    { t: 'p', text: "The visit had come off it a week ago, the way visits did, with a damp paper towel: *C. WHITLOCK — MAGGIE’S ROOM* was gone. The towel had gone on through the line underneath, the ten digits in his mother’s green, and left them a gray ghost, the *847* still legible and the rest of it the color of weather." },
    { t: 'p', text: "Nora set the camera down on the hall table. She took the purple marker off its string. She uncapped it with her teeth, and leaned in close to the ghost, and wrote the number over it, all ten digits, in a hand that did not hesitate at any of them. Then she drew a box round it. Four lines, ruled with the edge of her other hand." },
    { t: 'p', text: "She did not write a name. She capped the marker and let it swing back on its string and picked up the camera and went upstairs, and the fourth stair said what it said to everybody." },
    { t: 'p', text: "Wes stood in the hall and looked at the board for a while: the orange, the green, the dentist from 2004, and a purple box with nothing in it but a telephone number, in the exact middle, where anybody coming in the front door would see it first." },
    { t: 'p', text: "He did not touch it. He went and washed the concrete off his arms." },
    { t: 'card', kind: 'time', text: "11:50 PM · the back step" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Tuesday’s call was a small one, and he had come to like the small ones best. She had learned that day that her firm kept its supply closet locked and its client files out on a credenza. When she remarked on it, a man had told her that pens walked. “I have been four days a week on that floor since June,” said Caroline, “and tonight I know what it is afraid of.”" },
    { t: 'p', text: "He told her that Friday’s slab had come out from under its blankets without a crack in it. Walt had walked the length of it and found nothing to say, and had said so." },
    { t: 'p', text: "“I have gone back to the Pilsen one,” she said. “It is filed and cannot be helped. I hate the second sentence.”" },
    { t: 'p', text: "“Read it.”" },
    { t: 'p', text: "“You are not to have it before Thursday. Those are the rules.”" },
    { t: 'p', text: "“You brought it up.”" },
    { t: 'p', text: "There was a breath. Then she said it fast, like someone showing a cut finger: *“It is not a street that has been discovered, and it keeps a close eye on the people who think that they have.”*" },
    { t: 'p', text: "“That’s the one doing the work.”" },
    { t: 'p', text: "“It has an opinion in it.”" },
    { t: 'p', text: "“It’s got the whole thing in it. The rest of them are standing on it.”" },
    { t: 'p', text: "“You have not read the rest of them.”" },
    { t: 'p', text: "“I will Thursday.”" },
    { t: 'p', text: "“Then I shall go on hating it until Thursday,” said Caroline, “and we shall see which of us is right. Good night, Kincaid.”" }
  ],
  next: 'lambda_lunch'
});
