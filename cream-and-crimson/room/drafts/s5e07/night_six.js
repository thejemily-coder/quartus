// S5E07 night_six — "Mid-Ohio" — TIER-1 · explicit (Piper NIGHT 6). Sat Aug 14, 2010, 10:15 PM to ~1:30 AM. sc 6 of 26. Group C. Cap 1,900.
// Speedway. The room over the garage, the outside stair, the garage roof (out of her window; canon geography: the window onto the roof
//   with the box fan in it, s5e06 a_quiet_one). Ruling 7: Mick at a friend's sprint-car night ("turning wrenches for free in a cornfield").
// Needle-drop: "Love the Way You Lie" (No. 1 that week) on Nana Lou's kitchen radio, across a yard; title only, no lyrics.
// m4 s5e07m4_midohio (now | later) -> s5e7MidOhio. Mid-Ohio, Sun Aug 8 (V: Franchitti held off Power by about half a second; Power on pole;
//   late cautions for spins): she calls the last laps in ~90 words with no names and stops before the flag.
// E6 read (§1.5 #7; real save: s5e6Watch 'guess'): the Hamilton on her sill, one exchange per s5e6Watch (guess | count | hold).
// c3 carry-forward (s5PiperFair fish | flag | lost): the thing on the sill.
// Protection on the page: the red Folgers can marked PIT. Both adults (Wes 19; Piper 18).
// NEVER: Mick seeing him; a morning; any comparison to Hannah; "Kincaid" from her (S6E1).
// Flags: s5PiperNight6, s5e7MidOhio.
PART('night_six', {
  title: "Mid-Ohio",
  location: "Speedway · the room over the Strouds’ garage",
  time: 'Sat Aug 14, 2010 · 10:15 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The house was dark when he came up the street, and the bay was dark, and the drive was empty. He parked two doors down, as always. Piper was sitting on the bottom step of the outside stair with her elbows on her knees and the black phone face down beside her." },
    { t: 'p', text: "“He’s at a sprint-car night out past Brownsburg,” she said. “A friend’s car. He’s turning wrenches for free in a cornfield. He’ll be home at two and he’ll be happy.” She stood up. “That’s a whole forecast. You don’t get many of those about Mick.”" },
    { t: 'p', text: "Across the side yard Nana Lou’s kitchen window was lit yellow, and her radio was going, a station that played the same ten songs, and right now it was playing “Love the Way You Lie,” the angry one with the piano that had been number one for weeks, low through the screen. A shape went across the window once with a dish towel and did not look out. Piper did not look over either. She went up the stair two at a time and held the door." },
    { t: 'p', text: "The room had held the heat of the day like a car with the windows up. She went straight through it to the window, pushed the box fan to one side and climbed out onto the garage roof, and he followed her, because that was the order of things in this house: the roof first, where you talked." },
    { t: 'p', text: "The shingles were still warm through his jeans. Behind them through the window the restrictor plate hung on its nail over the bed, and the lanyards ticked on theirs in the draught, and the red Folgers can with *PIT* on it in tape sat on the nightstand where it always sat. Out in front of them Speedway was lit low and orange, and away in the east over the rooftops, very small, the fairground was letting off fireworks, so far off that the bangs came after the colors like a bad dub." },
    { t: 'p', text: "She sat with her knees up and her arms round them. “I owe you a race,” she said." },
    { t: 'choice', id: 's5e07m4_midohio', style: 'dialogue', prompt: "*She owes him Mid-Ohio.*", options: [
      { tag: 'Collect', text: "“I’m south. Pay up.”",
        fx: { flag: { s5e7MidOhio: 'now' }, log: "Sat Aug 14, on the garage roof. I collected the Mid-Ohio race Piper owed me." },
        blocks: [
          { t: 'p', text: "“I’m south,” he said. “Pay up.”" },
          { t: 'p', text: "“He comes to my roof and he invoices me.” She was delighted. “Fine. Fine. Last ten laps, from memory, no notes. Clock me.”" }
        ] },
      { tag: 'Wait', text: "Let her get to it.",
        fx: { flag: { s5e7MidOhio: 'later' }, log: "Sat Aug 14, on the garage roof. I let Piper get round to the Mid-Ohio race in her own time." },
        blocks: [
          { t: 'p', text: "He did not say anything. He watched a green one go up over the fairground and come apart." },
          { t: 'p', text: "She let it go a full minute, to see if he would ask. He didn’t. “You’re not going to collect,” she said. “Okay. That’s worse. Now I have to.” She cleared her throat. “Last ten laps, from memory, no notes. Clock me.”" }
        ] }
    ] },
    { t: 'p', text: "“Ten to go at Mid-Ohio, folks, and it’s the Scotsman out front, and he got there in the pits, which is where you win this place, and the Australian who started on pole is on his gearbox through the Keyhole and does not like it one bit. Seven to go. Somebody at the back of the field spins. Yellow. They bunch it up, and there goes everything the Scotsman banked. Green, four to go, and the Australian is all over him into Madness, he looks low, he looks high, and he cannot find the door, because there is no door, because the Scotsman is not *giving him a door* — ” She stopped. She put the microphone down that was not there. “You know who won. I’m not doing the part you know.”" },
    { t: 'p', text: "“By how much?”" },
    { t: 'p', text: "She looked at him. “Half a second,” she said. “About.” She seemed to think that over, out there in the dark, and then she let it go." },
    // E6 read (§1.5 #7): the Hamilton comes off on her sill; one exchange per s5e6Watch (guess | count | hold). The full payoff is S6's.
    { t: 'p', text: "When they climbed back in through the window he took the Hamilton off and set it on the sill, face up, where it would be out of the way. It said twenty-five to eleven. Piper looked at it there in the fan’s draught." },
    { t: 'if', cond: "f.s5e6Watch === 'count'", then: [
      { t: 'p', text: "“Twenty?” she said, of the crown, not reaching for it." },
      { t: 'p', text: "“Twenty.” He had not wound it yet tonight, and she knew he had not, and she let it lie there unwound on her sill as if that were a kind of trust." }
    ], else: [
      { t: 'if', cond: "f.s5e6Watch === 'hold'", then: [
        { t: 'p', text: "“That’s three people now,” she said, of the sill, not reaching for it. “I’m not asking who.”" },
        { t: 'p', text: "“I know you’re not.” He left it where it was. It was the first time he had put it down in a room that was not his own." }
      ], else: [
        { t: 'p', text: "“Still guessing?” she said, of the watch, not reaching for it." },
        { t: 'p', text: "“Less.” It was true. It had been less since a paneled den and a lamp, where he had said six years of it out loud and she had told him the thing was for telling time. He had wound it every night since without asking it anything. He saw her see that it was true, and file it, and not make anything of it." }
      ] }
    ] },
    { t: 'p', text: "Then she turned round and put both hands flat on his chest and walked him backward to the bed, talking." },
    { t: 'p', text: "“And we’re back, and the field is *very* excited, it’s been a long caution — ” She had his shirt up and over his head and threw it at the lanyards. “ — and the leader is overdressed for conditions — ” She got out of her own shirt in one pull and her cutoffs in two, hopping, and nearly went over, and caught herself on the bedpost, laughing. He was laughing too. He had his jeans half off when she pushed him down onto the bed with them still round one ankle and climbed onto him, and her skin was hot all over from the day, and tasted of salt and lemon where he got his mouth on her neck." },
    { t: 'p', text: "She reached back without looking for the can on the nightstand and the lid rolled off onto the floor. “PIT,” she said, tearing the foil with her teeth. “It’s a pit stop. Don’t look at me.” He looked at her. She rolled it down on him fast and sure, with her tongue in the chip in her front tooth, and then she lifted herself up on her knees over him and took him in her hand and sank down on him in one long slow go, all the way, and the booth voice went out of her in a breath." },
    { t: 'p', text: "It came back. She was stubborn. She braced her hands on his chest and started to move, and she talked him through it like a spotter on a radio, low and quick in his ear. “High. Stay high. Stay *up* there.” He moved his hips up into her and she pushed down against him, and her breath came short. “There. There, hold it. Clear high. Clear — ” He had his hands on her hips, then one hand where she was wet and open over him, his thumb working small and slow, and she rocked against it, and the word broke in half in her mouth and she did not go back for the other half." },
    { t: 'p', text: "That was the end of the broadcast. He watched it go. She was riding him hard now with her eyes shut and her mouth open and her hair falling in his face, and the bed was banging the wall, and she did not say a word, and every so often she laughed, once, breathless, at nothing, at the noise the bed was making or at being here, and then she came, fast and shuddering, with both hands clamped on his shoulders and her whole body tight round him. He went over a few seconds behind her with his face in her neck." },
    { t: 'p', text: "She lay on him a minute, breathing. “That was a short track,” she said into his collarbone. “Nobody take that down.”" },
    { t: 'p', text: "The second time was later, after water out of a mug, after she had shown him on the roof where you could see the glow of the track itself if you knew where to look. It was on the floor under the window, on the quilt she pulled off the bed, with the box fan turned to blow straight down on them and the checkered curtain standing out into the room and falling back. It was slow from the start. He was over her and she had her knees up along his ribs and her hands on the back of his neck, and she looked up at him the whole time with the street light on half her face. Nobody called anything. When she came it was a long way down, with her heels in the backs of his legs and her breath going out of her in pieces against his ear, and when he came she held his head and did not let go of it for a while." },
    { t: 'set', fx: { flag: { s5PiperNight6: true } } },
    { t: 'p', text: "Afterward she lay on her stomach on the quilt with her chin on her crossed arms, looking at the sill." },
    // c3 carry-forward (s5PiperFair): the thing on the sill.
    { t: 'if', cond: "f.s5PiperFair === 'fish'", then: [
      { t: 'p', text: "Upkeep was in a pickle jar on the sill next to the Hamilton, turning round and round in the light from the street. She had fed him a pinch of something out of a sandwich bag the boy at the ring toss had thrown in. He had eaten it. She had said that was a good sign and that she was not getting attached." }
    ], else: [
      { t: 'if', cond: "f.s5PiperFair === 'flag'", then: [
        { t: 'p', text: "The little checkered flag stood up in a coffee mug on the sill next to the Hamilton, on its dowel, stirring every time the fan came round. She had put it there as soon as they came in, before anything else, the way you would put a thing where you meant to see it in the morning." }
      ], else: [
        { t: 'p', text: "The pink plastic pig stood on the sill next to the Hamilton with its ribbon on, facing the room, as if it were in charge. She had put it there as soon as they came in, before anything else, and turned it a quarter turn so that it faced the bed." }
      ] }
    ] },
    { t: 'p', text: "“Rule one,” she said, to nobody, to the sill. “Nobody has to answer anything on a roof.”" },
    { t: 'p', text: "He waited. It was not a roof. She knew it was not." },
    { t: 'p', text: "“I’m glad you said five,” Piper said. She did not turn her head. Then, quickly, before he could do anything with it: “Don’t make it a thing.”" },
    { t: 'p', text: "“It’s not a thing.”" },
    { t: 'p', text: "“Good.” She put her cheek down on her arms. After a minute her foot found his ankle on the quilt and stayed there." },
    { t: 'card', kind: 'time', text: "1:25 AM" },
    { t: 'p', text: "The headlights came up the wall and across the ceiling, and Piper was on her feet before they were off it. A diesel ran on in the drive and quit. A truck door. Someone whistling, badly, a tune that was not a tune, and under it, across the side yard, Nana Lou’s radio, still going low through the screen as it had been going all night." },
    { t: 'p', text: "She threw him his jeans and his shirt in one bundle and held out his boots by the laces. He got the Hamilton off the sill and onto his wrist on the way past. She opened the door onto the outside stair an inch, looked, and put him through it with a hand flat between his shoulder blades. “Socks,” she said. “Go.” She did not kiss him. She was grinning in the dark." },
    { t: 'p', text: "He went down the outside stair in his socks with his boots in his hand. The stair light was on. He had not seen her turn it on. At the bottom he went the other way round the garage, along the fence, into the dark of the neighbor’s side yard, and he heard boots on the gravel on the far side of the bay and a man’s voice, cheerful, to nobody at all." },
    { t: 'p', text: "“Somebody left the stair light on.”" },
    { t: 'p', text: "The light went out. A screen door. Wes stood in the neighbor’s dark yard with his boots in his hand and laughed without making any noise. He had now heard Mick Stroud’s fan, his truck, his kitchen door, his whistle and his voice. He had still never seen the man’s face, except in 1987." },
    { t: 'p', text: "In the Accord, with the boots on the passenger seat, he looked at the phone. There was nothing on it from Lake Forest, and there would be nothing; the line was still broken from Friday, and he did not call it tonight. He drove home with the window down and the fireworks long over, smelling of lemon and brake cleaner, and happy, and not confused about it." }
  ],
  next: 'sunday_fix'
});
