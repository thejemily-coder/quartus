// S5E06 a_quiet_one — TIER-1 (Piper, NIGHT 5) — heat 4 [X] — cap 1,700. Group B.
// Fri Jul 30, 2010, ~10:15 PM – Sat Jul 31, 12:05 AM EDT. The room over the Strouds' garage, by its own outside stair.
// Piper 18, Wes 19. No one under eighteen is in or near the scene (a dated card stands before it; twenty_minutes is the next evening).
// Ruling 8: Mick is at the shop until 11:40; his truck is a SOUND, after; Wes still has not met him.
// The scene's event is that it is quiet: no bit, no call, no count, no format. She undresses him; she watches; eyes open; "Lambda" once,
//   low, not as a joke. The Hamilton stays on; two fingers on the crystal for a second, mid-way (new; reads s5e6Watch for one clause).
//   After, she does not get up (as on night 4). "That's a chapter." (her own "That's a paragraph.", grown) — SPENT here.
// Room per ledger: lanyards on finishing nails, the restrictor plate ON ITS NAIL over the bed (the sheet says "on the sill"; the ledger
//   has had it on the nail since S5E02, so it stays there), red Folgers can PIT, checkered-flag curtain, box fan, full bed.
// E5 READ (P4): her one callback to the Georgetown 14, keyed on f.s5e5Top (falls | spins | kids; REAL = spins: "It doesn't matter. He
//   walked away from it." / her side: somebody stays and watches; "a top on a table in an empty kitchen"). ONE if-block. She has seen the
//   picture a second time in every version.
// The one "north" logistic of the episode is here. She does not ask what is north. The Fair is E7's (night 6); this is only the filing.
// NEVER: a love-word; "what is this" (E7); where north is; Mick below while anything happens; Hannah, Caroline by name or shape.
// Flags: s5PiperNight5 (the running counter s5PiperNights was dropped: flag collision with S5E02). fx: piper.spark +1 (15 -> 16; cap 20), piper.closer +1 (6 -> 7; cap 10).
PART('a_quiet_one', {
  title: "A Quiet One",
  location: "Speedway · the room over the garage",
  time: 'Fri Jul 30, 2010 · 10:15 PM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'card', kind: 'time', text: "FRIDAY, JULY 30 · 10:15 PM · THE ROOM OVER THE GARAGE" },
    { t: 'p', text: "She had left the light on in the bay underneath. He saw it under the door as they went by, a yellow line on the concrete, and took it for an oversight, and then for something else, because Piper did not have oversights about garages." },
    { t: 'p', text: "The room at the top of the outside stair had kept the whole day’s heat. The window onto the roof was up as far as it went, with the box fan set in it and turned to pull. The checkered curtain stood out into the room on the draught and fell back. The lanyards stirred on their nails, a few hundred of them, ticking. The restrictor plate hung over the bed where it had always hung." },
    { t: 'p', text: "She did not put on a tape. She did not pick up the red can and hold it under her chin. He stood inside the door and waited for the format, out of habit, because there had always been one: a race distance, or a ruling, or a silence she had announced beforehand like a program. Nothing came. She saw him waiting for it and did not help him out." },
    { t: 'p', text: "She came and stood in front of him and began on his shirt at the top button." },
    { t: 'p', text: "She had never undressed him. She had pulled things off him, and given orders, and once she had pushed his jeans down with her feet. Tonight she did the buttons one at a time, as if there were no shortage of buttons, and looked at each part of him as she got to it. The line the site had drawn across his collarbone. A yellow bruise on one rib where a bundle of steel had swung. When the shirt was off she turned his left arm over in both her hands and looked at the pale band the Hamilton lived in, and at the watch itself. She let the arm go without a word and undid his belt." },
    { t: 'p', text: "He reached for the hem of her shirt and she shook her head, slightly, and did it herself. She took off the shop shirt and the cutoffs and what was under them, and stood there in the moving air with her arms at her sides. Her shoulders had finished peeling. She was brown to the line of a tank top and very white below it. Her small breasts were freckled, the nipples drawn tight in the fan. She let him look for as long as she had looked. That was new too. She was a person who was usually already somewhere else by the time you saw her." },
    { t: 'p', text: "They lay down on the full bed facing each other. Her eyes were open. They were nearer than he had ever had them for this long, and they did not leave his face. He put his hand flat on her belly and then lower, into the damp hair, and she moved her top knee to let him. She was wet already. He stroked her slowly with two fingers, the long way, as she had taught him in June without ever saying she was teaching. She took him in her hand at the same time and held him, and after a while worked him. She was in no hurry and had no plan that he could find." },
    { t: 'p', text: "It went on a long time. The fan pulled the night through the room. Her breath changed before anything else did. It came shorter, through her nose, and her eyes widened a little and stayed on him. He watched her come from eight inches away. A flush went up her throat, her mouth opened, and her thighs shut hard on his wrist. She did not make a sound. It was not the silence she had done for him in June, on purpose, with a lamp on. Nobody was doing this one. It was only what was left when she was not calling anything." },
    { t: 'p', text: "She reached behind her without turning her head and found the can, and the lid went somewhere on the floor. She tore the foil and put it on him herself, as she always did. She did not do it twice tonight, or say anything about the fit. Then she lay back and drew him over her. He stopped for a second out of surprise. She drove. It was the first thing she had ever told him about herself in this bed. She looked up at him with her hands on his ribs and waited, and it was plain she knew exactly what she was not doing." },
    { t: 'p', text: "He went into her slowly. Her breath went out against his neck and her knees came up along his sides. She was hot and close round him, and she moved under him in a long slow answer, no faster than he moved, and kept her eyes open the whole way. He had his left forearm braced beside her head. He felt how serious she was, and it was not solemn. It was the way she was serious about a lap in the low working voice, with all of the speed in it and no joke anywhere." },
    // Reads the in-episode record s5e6Watch (c3, data_plans) for one clause; outcome identical.
    { t: 'if', cond: "f.s5e6Watch === 'count'", then: [
      { t: 'p', text: "Somewhere in the middle of it she turned her head on the pillow and looked at the watch, an inch from her eye, with the second hand going round under the scratched glass. She took one hand off his back and laid two fingers on the crystal, lightly, for the length of a second. She did not go near the crown. Then she took the fingers away and put the hand back where it had been." }
    ], else: [
      { t: 'p', text: "Somewhere in the middle of it she turned her head on the pillow and looked at the watch, an inch from her eye, with the second hand going round under the scratched glass. She took one hand off his back and laid two fingers on the crystal, lightly, for the length of a second, as you might touch the hood of a car to find out if it had been driven. Then she took the fingers away and put the hand back where it had been." }
    ] },
    { t: 'p', text: "He did not say anything. It was the first time in five nights that she had touched it." },
    { t: 'p', text: "“Lambda,” she said." },
    { t: 'p', text: "She said it low, against his jaw, and there was no booth in it at all. He had always heard it as a joke with his name somewhere underneath. Said like that, it was simply what she called him. He kissed her. Her legs closed round the backs of his and she began to come again, slowly, from a long way down, with her forehead pushed into his shoulder and her fingers spread on his spine. He felt it take her in a long tightening and a shake. She breathed out in pieces. He let go then himself and came deep in her with her arms locked round him, and neither of them had said a number." },
    { t: 'set', fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5PiperNight5: true } } },
    { t: 'p', text: "He dealt with the condom and lay down again. He did not wait for her to get up this time. She had not got up two weeks ago, on a quilt in front of her father’s fan, and he had spent that night watching for it. Tonight she turned on her side and put her head on his arm above the watch and one knee over his thigh, and stayed." },
    { t: 'p', text: "The fan turned. The curtain filled and emptied. Up through the floorboards came the garage, as it did every night once the room cooled: oil and rubber and cold iron, and something sweet that was brake cleaner. He had come to like it." },
    { t: 'p', text: "He thought once about what he ought to be thinking about, and found that he was thinking about a woman’s thumb, and a second hand, and nothing north of Sixteenth Street. He let that be the case." },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "Headlights came up the wall and crossed the ceiling and went out. A diesel ran on a moment in the drive and quit. A door. Boots on concrete, unhurried, the walk of a man who had been on his feet since six." },
    { t: 'p', text: "Piper had lifted her head an inch. She was listening with her whole face, as she listened to a car she knew." },
    { t: 'p', text: "The bay door did not go up. The side door of the garage opened below them and did not shut. Then there was nothing for about as long as it takes a man to stand and look at one car and then another, and the yellow line that had been lying under the door all evening went out. The side door shut. Gravel. The kitchen door, and the kitchen door again." },
    { t: 'p', text: "“That’s him,” she said, quite low. “He’ll look at two cars and go to bed.” She put her head back down on his arm. “I left him the light. He turned it off. That’s a chapter.”" },
    { t: 'p', text: "Wes had still not met Mick Stroud. He had now heard the man’s fan, his truck and his kitchen door, and seen him bent to a wheel in 1987. A daughter left a light on and a father put it out, and he was learning that in this house that was a conversation." },
    // E5 READ (P4) — her one callback to the Georgetown 14 keys to f.s5e5Top (falls | spins | kids). Real: 'spins'.
    { t: 'if', cond: "f.s5e5Top === 'falls'", then: [
      { t: 'p', text: "“I went back Tuesday,” Piper said to the ceiling, after the house had gone still. “The matinee. By myself, in the same seat.” She let that sit. “It still cuts. Are you still calling it off a wobble?”" },
      { t: 'p', text: "“It falls.”" },
      { t: 'p', text: "“You’re wrong at the same mark every single lap.” She sounded content about it. “That’s a kind of driver. I know what to do with that kind.”" }
    ], else: [
      { t: 'if', cond: "f.s5e5Top === 'spins'", then: [
        { t: 'p', text: "“I went back Tuesday,” Piper said to the ceiling, after the house had gone still. “The matinee. By myself, in the same seat. I watched it to the last frame, because that’s the job.” She let that sit. “It still cuts. You said it didn’t matter, he walked away from it. I sat there with the lights coming up and decided that’s a cheat.” The fan turned. “And then I decided to allow it. He’d been watching that thing go round for years. A man gets one lap off the wall.”" },
        { t: 'p', text: "“That’s generous.”" },
        { t: 'p', text: "“It’s a one-time waiver. Don’t build a season on it.”" }
      ], else: [
        { t: 'p', text: "“I went back Tuesday,” Piper said to the ceiling, after the house had gone still. “The matinee. By myself, in the same seat.” She let that sit. “It still cuts. You and the kids. I looked at the kids the second time.”" },
        { t: 'p', text: "“And?”" },
        { t: 'p', text: "“Fine,” Piper said, with great bitterness. “*Fine.*”" }
      ] }
    ] },
    { t: 'p', text: "“Fair opens Friday,” she said." },
    { t: 'p', text: "“I’m north Friday. Till Sunday.”" },
    { t: 'p', text: "“Then you’re north Friday.” There was no weight on it, and no space left after it for him to fill. “I’ll file from the butter cow.”" },
    { t: 'p', text: "“Copy.”" },
    { t: 'p', text: "“Don’t copy.” She had her eyes shut. Her hand was flat on his chest, not holding anything. “Just know it.”" },
    { t: 'p', text: "He knew it. He lay there knowing it until her breathing went long. At five past twelve he got out from under her and dressed by the light off the street. He went down the outside stair in his socks with his boots in his hand. The bay was dark. In the house one window was lit at the back, and as he reached the grass it went out too." },
    { t: 'p', text: "He walked the two doors down to the Accord. He had been in Speedway five hours and no one had called a lap, and he could not have said what the night had been in place of one. Quiet, he supposed. He would have to find a way to put that in a report." }
  ],
  next: 'coach_zero'
});
