// S6E01 right_porch — "The Right Porch" — TIER-1. Group A. sc 2, cap 1,900. Late walk #7, WITHOUT the question (DECISIONS S6E01-1).
// REV (DECISIONS, S6E01 beat-sheet questions): at the hedge he TELLS her he is going to ask, but not tonight; she: "I know." The question itself stays Friday's.
// Sat Aug 28, 2010, 11:24 PM to about 12:05 AM; her text at 12:31 AM. The Lambda Nu porch; North Jordan; the Kappa Rho hedge.
// E7 reads: s5PlacesTagged (true | false); s5ReadeColumn (ask | push | let_be).
// m1 s6e01m1_walk (long | straight) -> s6e1Walk; sets s6LateWalk7. No fx on stats. First touch since Chicago: her arm through his (ledger count, not a stat).
// HARD RULES: the question is NOT asked and its words are not given (he says only that he is going to ask, not tonight); no "the promise"; no kiss or lean; no "not yet"; the "week" line is not said again; Reid named once.
// Caroline exterior only; no contractions. Standing objects: the Hamilton (twenty turns), the tie-wire. The lamp with no shade is seeded here (bare bulb).
PART('right_porch', {
  title: "The Right Porch",
  location: "Bloomington · the Lambda Nu porch; North Jordan; the Kappa Rho hedge",
  time: 'Sat Aug 28, 2010 · 11:24 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At twenty-four minutes past eleven he was alone on the porch, and the house had arranged it." },
    { t: 'p', text: "Rhett had been as good as his word. At ten he had come down the stairs in a linen jacket and announced that there was a party on Atwater which required witnesses, and he had taken nine men to it by name. They had gone down the walk singing. The ones who were left had the television on in the basement with the door shut. Somebody had even carried the trophies in. The porch had the glider and the two chairs and the yellow bulb over the door, and him." },
    { t: 'p', text: "He had wound the Hamilton at eleven, an hour early, to give his hands something to do. Twenty turns. It was right." },
    { t: 'p', text: "He had a question that he had said he would ask in this town, and he had been in this town with her for five hours and thirty-two minutes." },
    { t: 'p', text: "At half past exactly she came down the walk from the north, on foot. He saw her under the far streetlamp, and then lost her, and then had her again under the near one. She had changed her shirt. This one was blue and somebody had ironed it. She carried her shoulders a little high in it, and square, as people do coming out of a room where they have been introduced to forty women in an hour." },
    { t: 'p', text: "She came up the steps without hurrying them. At the top she stopped at the two chairs, which stood side by side at the end of the rail, and read them. One had a strip of masking tape across the top slat with *KINCAID* on it in Drew’s capitals. The other had her own name across the back in brown paint, with the apostrophe. She sat down in that one." },
    { t: 'p', text: "“I was shown your porch on my laptop,” said Caroline. “It looked like a porch.”" },
    // E7 read: s5PlacesTagged. Her only reference to the check-in.
    { t: 'if', cond: "f.s5PlacesTagged", then: [
      { t: 'p', text: "She crossed her ankles. “Your name was on it. I took that as testimony.”" }
    ], else: [
      { t: 'p', text: "She crossed her ankles. “Somebody’s name had been taken off it. I noticed the gap.”" }
    ] },
    { t: 'p', text: "That was all she said about it. She looked out at the street, and the subject had been opened and shut in one motion, like a drawer." },
    { t: 'p', text: "He sat down in the other chair. It was eighteen inches from hers." },
    { t: 'p', text: "He had talked to her on a hundred and thirty-eight nights, and they had never once run out. On the telephone there had been a voice and a ceiling, and nothing to be done about either. Here there were hands. He had two and so had she, and all four of them had to be put somewhere, and it turned out that neither of them knew where." },
    { t: 'p', text: "“Do you want a beer?”" },
    { t: 'p', text: "“No. Thank you.”" },
    { t: 'p', text: "“There’s water.”" },
    { t: 'p', text: "“I have had a great deal of water. There was a toast, and it was drunk in water, by forty people, standing.”" },
    { t: 'p', text: "A car went down Jordan with one headlamp. They both watched it to the corner." },
    { t: 'p', text: "“At what hour does this house go quiet?” said Caroline." },
    { t: 'p', text: "He thought about it. He had lived in it for six days. “I don’t know.”" },
    { t: 'p', text: "“You do not know.”" },
    { t: 'p', text: "“It hasn’t yet.”" },
    { t: 'p', text: "The screen door opened. A sophomore came out in his socks with a bowl of cereal, and saw the two chairs and who was in them. He stood for one second with the spoon in the air. Then he went back in the way he had come, backward, and drew the door shut after him with his foot, and they heard him go down the cellar stairs at a run." },
    { t: 'p', text: "“He has been very well brought up,” said Caroline." },
    { t: 'p', text: "“He’s been talked to.”" },
    { t: 'p', text: "“By whom?”" },
    { t: 'p', text: "“Everybody.”" },
    { t: 'p', text: "She very nearly laughed. It got as far as her shoulders, and they came down an inch from where the dinner had left them. Then she stood up." },
    { t: 'p', text: "“Walk me. It is two hundred yards and I should like it to take longer.”" },
    { t: 'p', text: "They went down the steps. At the bottom she put her arm through his." },
    { t: 'p', text: "She made no remark on it. She did it as she might have taken a rail on a stair, and her hand came to rest on the inside of his forearm and stayed there. She had not touched him since a gate in Chicago. The porch bulb caught the black wire on her watchband once, where it was twisted through the gold, and he looked at it, and then he made himself look at the street." },
    { t: 'choice', id: 's6e01m1_walk', style: 'action', prompt: "Two hundred yards to her hedge.", options: [
      { tag: 'Long', text: "Go the wrong way first: down past the corner, round the block, and back by the stop sign.",
        fx: { flag: { s6e1Walk: 'long', s6LateWalk7: true }, log: "Sat Aug 28. Walked her home the long way, round the block. The seventh late walk." },
        blocks: [
          { t: 'p', text: "At the end of the walk he turned them left, downhill, which was the wrong way. She looked at the turn, and then at him, and came along. They crossed Jordan below the house and went down the far side, past the Zeta Chi house. It was dark from the cellar to the roof. There was a white notice on the door, with a seal on it that showed gray under the streetlamp. Neither of them remarked on it. They went round the block by a street where nobody was awake, and came back onto Jordan at the stop sign at the north end, above her hedge. It made six hundred yards of two." }
        ] },
      { tag: 'Straight', text: "Straight across and up. Let her set the pace.",
        fx: { flag: { s6e1Walk: 'straight', s6LateWalk7: true }, log: "Sat Aug 28. Walked her home straight up Jordan, slowly. The seventh late walk." },
        blocks: [
          { t: 'p', text: "He took them straight across Jordan and up the hill. It was the short way, and so she slowed. She walked as people walk in a gallery. Halfway up she stopped to read a parking sign all the way to the bottom, with her arm in his, and he stood there and let her read it. It was the most thoroughly read parking sign in Monroe County. It made ten minutes of three." }
        ] }
    ] },
    { t: 'p', text: "They talked the whole way, and every word of it was arrangements." },
    { t: 'p', text: "“My Tuesdays and Thursdays belong to the *Daily Student* until midnight,” said Caroline. “I am on the desk both nights. I am told that I asked for it.”" },
    { t: 'p', text: "“Did you?”" },
    { t: 'p', text: "“In April. I was a different person in April. And the house locks at one. There is a girl with a key and a list, and I have been shown the list.”" },
    { t: 'p', text: "“I’ve got K201 at eight on Mondays.”" },
    { t: 'p', text: "“K201.” She tried it as she might have tried a word in Dutch. “At eight. Then on Sunday nights you are to be sent home early. I shall see to it.”" },
    { t: 'p', text: "It was a timetable. She laid it out for him one piece at a time, the locked door and the late desk and the early class, and under each piece there was a thing that she was not saying and that he heard perfectly well. She was telling him when she could be found." },
    { t: 'p', text: "“And tomorrow,” said Caroline." },
    { t: 'p', text: "Her voice changed. It did not get colder. It got smoother, and a little bored, and something went out of the bottom of it. It was the voice she kept for a blanket in a park with a third person sitting on it." },
    { t: 'p', text: "“Reid is driving down with a ladder. You are carrying one end of it. I was not consulted either.”" },
    { t: 'p', text: "She said it with her arm through his and her hand where it had been for ten minutes. He understood that he was being shown that she could do both in one sentence. He was not sure whether she meant it to comfort him." },
    { t: 'p', text: "“One end,” he said." },
    { t: 'p', text: "“The heavy end, I should imagine. He will want the one with the view.”" },
    { t: 'p', text: "They went a little way without talking. A sprinkler was going on somebody’s lawn in the dark, and the walk was wet for a few yards, and she did not go round it." },
    { t: 'p', text: "“Chicago wants an answer by Labor Day,” said Caroline." },
    { t: 'p', text: "He kept his eyes on the walk." },
    { t: 'p', text: "“Nine days, and I shall decide. I should like you not to ask again.”" },
    // E7 read: s5ReadeColumn. ask | push | let_be.
    { t: 'if', cond: "f.s5ReadeColumn === 'let_be'", then: [
      { t: 'p', text: "She looked at him sidelong, once. “You did not ask at all. I noticed that as well.”" }
    ], else: [
      { t: 'p', text: "She looked at him sidelong, once. “You asked once. That was the right number.”" }
    ] },
    { t: 'p', text: "He did not ask. It was nine days. He had waited longer than that for smaller things, and she knew which things." },
    { t: 'p', text: "“My room has a lamp and no shade,” said Caroline. She had put the other subject away, and this one came out light, as a thing of no importance. “The base survived the move. The shade did not survive Natalie.”" },
    { t: 'p', text: "“Natalie.”" },
    { t: 'p', text: "“Natalie packed the car, in Lake Forest, on a theory of weight. I have a bare bulb on a brass stalk. It looks like an interrogation.”" },
    { t: 'p', text: "“There’s a hardware store.”" },
    { t: 'p', text: "“I know what I want,” said Caroline. “I shall find it.”" },
    { t: 'p', text: "The hedge was privet, shoulder high, and ran along the front of the Kappa Rho lawn with a gap in it for the walk. The house had its porch light on. Twenty feet short of where that light began she took her arm back. She did it without any hurry, and settled her bag on her shoulder with the same hand, so that the hand had had an errand. There were two girls on the Kappa Rho porch, and a BlackBerry lit between them." },
    { t: 'p', text: "She stopped at the gap. He stopped." },
    { t: 'p', text: "He had something in his mouth. He stood on a public sidewalk with it, and she looked at him. She looked at him for as long as it would have taken." },
    { t: 'p', text: "“There’s a thing I’m going to ask you,” he said. “Not tonight.”" },
    { t: 'p', text: "He did not mean the column, and she did not take him to mean it. There were two girls on a porch forty feet off, and a door that locked at one, and a ladder coming tomorrow. He had waited since Chicago to be in the same town with her. He found that he could wait for the right hour of it." },
    { t: 'p', text: "“I know,” said Caroline." },
    { t: 'p', text: "She said it at once, and not loudly. Something went over her face then and was gone, and by that light he could not have said what it had been." },
    { t: 'p', text: "“Goodnight, Wes.”" },
    { t: 'p', text: "She went up the walk. He heard voices on the porch, hers lower than the other two, and one of the girls laughed, and then a door." },
    { t: 'p', text: "He stayed at the hedge a minute. On the second floor, at the front, a light came on behind a blind. It was a bare bulb. It was white and hard, and it threw the shadow of a box on the blind, and once the shadow of a person going across. It was the wrong light for her. He had seen her by a candle and by a fountain and by the last of a good many days, and he had never seen her under a thing like that. After a while it went off." },
    { t: 'p', text: "He walked home with his hands in his pockets. It was the left arm she had held." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Seven.", time: 'Sun 12:31 AM' },
      { from: 'wes', text: "seven.", time: 'Sun 12:32 AM' }
    ] },
    { t: 'p', text: "It took him a second, on the stairs. Then he had it. There had been six of these before tonight, the last of them in another city, and he had kept the figure to himself as a man keeps a thing he is half ashamed of counting. She had been keeping it too." }
  ],
  next: 'the_ladder'
});
