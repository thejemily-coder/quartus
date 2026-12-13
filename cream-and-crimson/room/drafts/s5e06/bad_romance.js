// S5E06 bad_romance — "Bad Romance" — cap 1,500. GROUP F. User Q2 ADDENDUM, every clause.
// Fri Aug 6, 2010, 8:00 PM – Sat Aug 7, 1:10 AM CDT. The south field; the north field; the fountain; the gate; Sheffield.
// SEAM (A's brother_k): inherits the Sharpie number (seven numerals and an *F.*, back of the LEFT hand, below the watch), "North end, after dark"
//   and "Bring the friends, Indiana", and Sully's count of SIX "Kincaid"s exactly as brother_k set them. Reid and Caroline went south at five.
// ADDENDUM: he dances AND drinks with Freya; does NOT go home with her; ends the night with the group; he is not coping (nineteen at a
//   festival with tomorrow in his pocket), said plainly ONCE; the house ribs him in front of Kasia instead of naming Caroline
//   ("Are you sick?" Rhett; "Something wrong with her?" Teo; Sully's line); Sully sober (lemonade); under-21 drinking allowed (user).
// DEVIATIONS: Rhett's beer method is "diplomatic immunity", not the sheet's "tenure" ("tenure" is the Hamilton's nickname, ledger C1, and
//   would collide); Rhett's "The reputation has been to three states" is tuned to "has crossed a state line" (Rhett can vouch for two).
// c6 s5e06c6_stand (near | north | fountain) -> s5e6Stand. near: Gaga, "Bad Romance" (named once; M), thirty yards off Reid's shoulder,
//   Reid's thumbs-up holding the iPhone 4 by its bottom corners, Caroline looks for ONE chorus at a girl's hand on Wes's shoulder.
//   north: the Strokes, "Someday" (named once; M); 9:10 text *The desk is at the wrong concert and is aware of it.* fountain: the
//   middle ("acoustically the worst place in Illinois"); the same text. In ALL: he dances; he sees Reid and Caroline leave (her watch
//   catches a floodlight); he goes home with the group. one_ten reads s5e6Stand (near = she saw it).
// Freya (ROUND 2 Q3 + AUDIT-RUN F1, USER): she invites him back; "I'm with them tonight"; he walks her out; AT THE GATE SHE KISSES HIM
//   ONCE and he lets it be the one. NOBODY SEES IT: it happens a few steps behind the group, in the press; the group only sees her walk
//   off alone toward the Brown Line, and the ribbing is ONLY about his not going home with her. Caroline never learns of it (one_ten and
//   the_hill carry one interior line each; nothing is said aloud). She taps the number: "That's waterproof." Flag s5FreyaKiss true.
// NEVER: Caroline's name in the ribbing; "a couple of girls" quoted by the house; Kasia commenting; Sully with a beer; Wes drunk past
//   cheerful; Caroline and Wes within speaking distance. Ends on the phone ringing (one_ten opens on the steps; he climbs over Teo's legs).
// Flags: s5e6Stand; s5LollaDance true; s5FreyaKiss true.
PART('bad_romance', {
  title: "Bad Romance",
  location: "Chicago · Grant Park after dark",
  time: 'Fri Aug 6, 2010 · 8:00 PM CDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "At night the park was another country. The skyline lit up along the whole west edge of the park like a wall of switchboards, the fountain had gone pink and then green, and between the two ends there were forty acres of people with their arms up. Rhett had come back from somewhere with four beers by a method he described as diplomatic immunity. There was one in Wes’s hand, and then there was another one. Sully had a lemonade, and a count, and he held the lemonade up at the beers like a toast and said, “Cheers, losers.”" },
    { t: 'p', text: "The last thing Wes had seen before dark was at the food tents at the south end, toward eight: Reid’s arm going round Caroline’s shoulders, easy, the way a seat belt goes round you. She had let it." },
    { t: 'p', text: "He was not wrecked by it. That was the surprise. He was restless, and it was Friday, and he was nineteen in a park in Chicago with a beer and his friends, and tomorrow had her in it, the whole of tomorrow, from the ten-forty train. That was most of what he felt. It was more than enough to dance on." },
    { t: 'p', text: "Freya was at the north end after dark as advertised, with a roommate who looked at Wes, and at the group behind him with its laminated schedules, and went back to the dance stage. Freya did not go with her. She had washed off the forearm and started again on the other one." },
    { t: 'choice', id: 's5e06c6_stand', style: 'action', prompt: "Gaga at the south end, the Strokes at the north. Where they dance.", options: [
      { tag: 'South', text: "The south field, for the spectacle.",
        fx: { flag: { s5e6Stand: 'near' }, log: "Fri Aug 6, night. I danced with the girl from the rail at the south end, for Gaga." },
        blocks: [
          { t: 'p', text: "Freya wanted the spectacle. “I want to see what a stage that size does to a mix,” she shouted, and towed him south by a belt loop, and the group came after in a wedge with Rhett at the point." },
          { t: 'p', text: "They ended up thirty yards off Reid Halloran’s left shoulder. Wes did not choose it. The crowd chose it, and then there it was: the lime polo, the sunburn, the arm. During “Bad Romance,” with the whole south field shouting it, Reid turned round to look at the crowd, and saw him. He lifted the new phone over a hundred heads, held by its bottom corners, filming, and then took one hand off it to give Wes a thumbs-up." },
          { t: 'p', text: "Caroline was inside that arm. She turned her head to see what Reid was pointing at. She looked at Wes, and at a girl’s hand on Wes’s shoulder, for the length of one chorus. Then she looked at the stage. She did not look again." }
        ] },
      { tag: 'North', text: "The north field, for the Strokes.",
        fx: { flag: { s5e6Stand: 'north' }, log: "Fri Aug 6, night. I danced with the girl from the rail at the north end, for the Strokes." },
        blocks: [
          { t: 'p', text: "They stayed north, for the Strokes, five men from New York who had been the coolest band in America when Wes was in the sixth grade. Teo and Yesenia and Sully held the edge of it like a perimeter. When “Someday” came round, the whole north field went up on its toes at once, and Freya was shouting something about the snare into his ear that he could not hear a word of and agreed with completely." },
          { t: 'p', text: "At ten past nine the phone lit in his pocket, against her hip." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is at the wrong concert and is aware of it.", time: 'Fri 9:10 PM' }
          ] },
          { t: 'p', text: "He read it at the next break and put it away smiling. “Good news?” said Freya. “Tomorrow,” he said, which was true." }
        ] },
      { tag: 'Fountain', text: "The middle, where both ends bleed together.",
        fx: { flag: { s5e6Stand: 'fountain' }, log: "Fri Aug 6, night. I danced with the girl from the rail in the middle, by the fountain." },
        blocks: [
          { t: 'p', text: "Freya wanted the middle. She said it was acoustically the worst place in Illinois, where Gaga and the Strokes came in at the same time from two ends and cancelled each other into soup, and she wanted to stand in it. So they danced by the fountain to two songs at once, and the group stood round them under its colored spray and tried to work out which one they were dancing to." },
          { t: 'p', text: "At ten past nine the phone lit in his pocket." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is at the wrong concert and is aware of it.", time: 'Fri 9:10 PM' }
          ] },
          { t: 'p', text: "He read it with the fountain going green on the screen and put it away smiling. Freya, who was watching his face, said, “That’s a good one.” “It’s about tomorrow,” he said, which was true." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5LollaDance: true } } },
    { t: 'p', text: "She danced the way she had drawn the stage: at first like someone taking measurements, and then, a song in, like someone who had stopped. He danced like a catcher, low and square and ready to go either way, and she told him so with great satisfaction, having worked it out. They drank what Rhett put in their hands. Her hand was on his shoulder and his was at her waist over the bike-shop shirt, and that was exactly as far as it went, and it was fun. The fun was real. He was not using her for anything. He was a guy at a concert with a girl who liked the snare, and he would think, later, in other years, that it had been the last time that was all it was." },
    { t: 'p', text: "When it ended, the two ends of the park emptied toward the middle at once, and on the path by the fountain he saw them go. Reid had his hand at the small of her back, steering, courteous, a man taking his girl through a crowd as he had been taught. She did not look round. She lifted her left hand to her hair, and the little gold watch caught a floodlight, once, and went into the dark." },
    { t: 'p', text: "Freya was flushed and direct and nineteen. “My place is two stops on the Brown Line, and my roommates are loud,” she said. “That’s an invitation with a disclaimer.”" },
    { t: 'p', text: "“I’m with them tonight.” He nodded at four people a few yards off who were all studying the same laminated schedule with tremendous interest. He meant it, and she could see that he meant it, and she was more puzzled than hurt." },
    { t: 'p', text: "“Indiana. You’re either very good or very taken.”" },
    { t: 'p', text: "“I’m on a floor in Lakeview.”" },
    { t: 'p', text: "She laughed. “Then walk me to the gate. That part’s free.”" },
    { t: 'card', kind: 'time', text: "10:20 PM · the gate" },
    { t: 'p', text: "The whole park went out at once. The group went ahead in a clump, Kasia among them with the camera, and Rhett at the point with a schedule held up like a tour guide’s umbrella. Wes and Freya came a few steps behind. In that crowd a few steps was as good as a city block." },
    { t: 'p', text: "At the gate her way went left and theirs went right. She stopped him there, in the press, by the hand she had written on. She turned it over and tapped the numerals. “That’s waterproof.”" },
    { t: 'p', text: "Then she put her other hand on his shoulder, where it had been all night, and came up on her toes and kissed him. It was on the mouth, and it was not long. It tasted of beer and of the salt of a day in the sun. She did not ask anything with it; she had asked already, and been answered." },
    { t: 'p', text: "He did not go after it, and he did not step back from it. She came down off her toes and waited, about as long as a drummer waits to count a band in, to see whether there was going to be another. He let it be the one." },
    { t: 'p', text: "“Taken,” said Freya. She had worked it out, as she had worked out the catcher, and it pleased her in the same way. “Okay. Good luck, Indiana.” She went off the other way with two fingers up over her head, toward the Brown Line, and did not look back either." },
    { t: 'p', text: "He looked ahead. There were five backs under a streetlight. Rhett was explaining the trains to Yesenia, and Kasia had the camera on the lit front of a hotel. Not one of them had turned round. It had taken less time than it took to say so, at a gate with ten thousand people going through it, and it was nobody’s but his." },
    { t: 'p', text: "He was nineteen, and a girl had kissed him at a gate, and it had been a nice thing. He checked tomorrow, as a man feels his pocket for his keys. It had not moved an inch. He caught the others up." },
    { t: 'set', fx: { flag: { s5FreyaKiss: true } } },
    { t: 'p', text: "They had all seen her go off alone, from a distance. Rhett, Teo and Sully had each been carrying a sentence since the blanket, and none of the three knew what could be said in front of Caroline Whitlock’s friend. So it came out sideways, at Wes, about the girl." },
    { t: 'p', text: "Rhett stopped under a streetlight and put the back of his hand to Wes’s forehead. “Are you *sick?* Strand is asking as a host. There’s a Walgreens.”" },
    { t: 'p', text: "“Something wrong with her?” said Teo, mildly. He was the treasurer. “I’m asking for the record. She seemed solvent.”" },
    { t: 'p', text: "Sully rattled the ice in his cup. “Carmel. A hundred and seventy-five days I’ve been watching people make decisions. That was a weird one.”" },
    { t: 'p', text: "“This is a man with a reputation,” said Rhett, to the street. “The reputation has crossed a state line. The reputation is *confused.*”" },
    { t: 'p', text: "“I had a good night.”" },
    { t: 'p', text: "“You had *half* a good night, darling. Strand watched the other half walk off to the train by herself.”" },
    { t: 'p', text: "Kasia lifted the camera and took one picture of the four of them under the streetlight, and said nothing at all. All three of them looked at her to see what she had heard. She looked at the picture." },
    { t: 'p', text: "Sully peeled off at Van Buren for the last Rock Island. He let the others get ahead first. Then he said, low, the one straight thing anybody said all night: “Six ‘Kincaid’s, Carmel. I counted. She okay?”" },
    { t: 'p', text: "“She’s working.”" },
    { t: 'p', text: "“Yeah,” said Sully. “That’s what it looked like.” He tipped the blue cap and went off toward LaSalle Street. A hundred and seventy-five, done." },
    { t: 'card', kind: 'time', text: "11:40 PM · Sheffield Avenue" },
    { t: 'p', text: "The garden unit smelled of bleach and four people. Teo and Yesenia had the sofa cushions along the wall. Wes had a yoga mat and a sleeping bag beside them, by the drain, which was the hearth. Rhett lay on his air mattress in the middle of the room like a monarch on a barge." },
    { t: 'p', text: "In the dark, to the ceiling, Rhett said, “Halloran’s a prince. I mean that. Strand would follow that man into a restaurant.”" },
    { t: 'p', text: "There was a pause, the length of a thing not said. Rhett did not say it. He turned over, and the mattress complained." },
    { t: 'p', text: "Wes lay with the phone on his chest. After a while he held up his left hand and looked at the back of it by the screen’s light: seven numerals, a little blurred at the edges now, and an *F.* He did not save it. He was looking at it when the phone, in his other hand, began to ring." }
  ],
  next: 'one_ten'
});
