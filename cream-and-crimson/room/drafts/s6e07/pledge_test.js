// S6E07 pledge_test — "Seven" — TIER-1 ★ on the call (sc 6; Group C; target ~1,500). Sun Oct 10, 2010, 7:10-11:30 PM.
// Lambda Nu kitchen (Owen's cards; m7 s6e07m7_owen quiz | leave -> s6OwenTest; owen.trust +1 < 30 on quiz); her 6:07 PM text re-read
// (*Filed. Fourteen inches.* + "set down", the second of three touches); 8:00 PM chapter (Drew gives the test; Owen aces it and squares it;
// Lincoln argues the founders: the key says seven, the charter in the front-hall case carries eight signatures; Drew rules seven; "I'd like it
// minuted that I lost on tradition." / Sully: "Everybody does."); Gabe's one exchange ("Teo says you left in a shirt." / "Out."), keyed to
// s6e7Wear; call #153 11:20 PM, HERS, opening with the spoken "where I am" notice (DECISIONS S6E02-15): "I am not somewhere I can talk as I
// should like." (the Zeta house front hall; a laptop running the banner film, Reid's laugh, a door; three minutes; "I ate dinner. I mention it
// for your records."; "I shall telephone tomorrow from my own desk."; she hangs up first); the oscillation paragraph (he looks for the word and
// does not find it: press_slot pays it). Flags: s6OwenTest, s6PledgeTest. calls.count +1 (#153).
// Zeta house: suspended, Reid lives on the second floor; the TV room is "in jail", so the sound is a laptop (knowledge fix vs the sheet's TV).
// NEVER: anything sexual or coercive implied about Caroline and Reid (front hall only); why she does not go upstairs; Wes asking where she
// will sleep; the overlook on the phone; Lincoln's pledge status treated as new; Wes helping Lincoln argue; a real fraternity's history.
PART('pledge_test', {
  title: "Seven",
  location: "Bloomington · Phi Lambda Nu, the kitchen and the chapter room",
  time: 'Sun Oct 10, 2010 · 7:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The text had come at 6:07, while Reid was showing him the banner for the second time. He had felt it against his leg and left it there. He read it in the kitchen, standing at the counter, an hour late." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "Filed. Fourteen inches. There is one “set down” in it, in the sixth paragraph, on purpose. You were right about the verb.", time: 'Sun 6:07 PM' }
    ] },
    { t: 'p', text: "He read it twice. He did not answer it. It did not have a question in it, and she did not send texts that wanted a reply to sentences that did not." },
    { t: 'p', text: "Owen Renner was at the kitchen table with a stack of index cards in a rubber band and his Tuesday tie on a day that was not Tuesday, because it was chapter. The first pledge test was at eight. He had the cards squared in front of him and a pencil beside them, and he was not reading them. He was looking at the rubber band as if it might be on the test." },
    { t: 'p', text: "“Founders,” Owen said, when he saw Wes. “Dates. The alphabet. The five national officers and what each of them is for. I know all of it. I’ve known all of it since Wednesday. I’d like to know it one more time.”" },
    { t: 'choice', id: 's6e07m7_owen', style: 'action', prompt: "Owen, an hour before his first test, with cards he already knows.", options: [
      { tag: 'Quiz him', text: "Sit down across from him and run the cards.",
        fx: { flag: { s6OwenTest: 'quiz' }, log: "Sun Oct 10, before chapter. I ran Owen's flash cards with him before the pledge test." },
        blocks: [
          { t: 'if', cond: "(s['owen.trust'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] },
          { t: 'p', text: "Wes pulled out the chair across from him and took the rubber band off. He went through the stack in order, then shuffled it and went through it again out of order, because that was how Jim Kincaid had quizzed him on the bones of the hand when he was nine. Owen did not miss one. He answered the dates before Wes finished reading the question. On the alphabet he went forward and then backward without being asked." },
          { t: 'p', text: "At the end Wes squared the stack and put the band back on." },
          { t: 'p', text: "“Again,” Owen said." },
          { t: 'p', text: "“You didn’t miss one.”" },
          { t: 'p', text: "“I know. I want to not miss one again.” He took the stack back and held it in both hands. “My dad had a test like this. He told me about it. He said he missed the date of something and they made him do pushups for the rest of the hour. He said it was the best hour of the whole semester.” He put the cards in his shirt pocket, behind the tie. “I’d like to have a story that isn’t about pushups.”" }
        ] },
      { tag: 'Leave him', text: "Put a glass of water by the cards and go.",
        fx: { flag: { s6OwenTest: 'leave' }, log: "Sun Oct 10, before chapter. I left Owen a glass of water and let him study alone." },
        blocks: [
          { t: 'p', text: "Wes ran a glass of water from the tap and set it down by the cards, on the side away from his elbow, and went out without saying anything. Owen did not look up. At the door Wes heard the rubber band come off, and the first card turn over, and Owen’s voice, very low, answer it before it was read." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "8:00 PM · the chapter room" },
    { t: 'p', text: "The chapter room was in the basement under the dining room, with the composites on three walls and the old gavel in a glass box that nobody had opened since the eighties. The six pledges sat along one side of the long table in ties: Owen, Lincoln, Keegan Wendt, and the three Wes still had to look at twice. The brothers stood along the walls with their arms folded, because that was how it was done, and because the chairs were for people who were being tested." },
    { t: 'p', text: "Drew Lindquist handed out the test himself, face down, on paper. He was the president and the pledge educator both this fall, and he did both jobs the same way, briskly, as if he were running a meeting at a bank. “Forty minutes,” he said. “Pencils. If you finish early, turn it over and sit. Don’t talk. Don’t look at Zhou’s paper. Zhou, don’t let them.”" },
    { t: 'p', text: "“I have never let anyone,” said Lincoln." },
    { t: 'p', text: "Owen finished in nineteen minutes. He turned his paper over and laid his pencil across it, then squared the paper to the edge of the table with two fingertips, and sat with his hands folded on top of it and his eyes on the gavel in its box. He did not look at anybody. It was plain from the wall that he had not missed one." },
    { t: 'p', text: "Lincoln finished in twenty-six. Then he raised his hand." },
    { t: 'p', text: "Drew looked at it. “Zhou.”" },
    { t: 'p', text: "“Question four,” said Lincoln. “The number of founders.”" },
    { t: 'p', text: "“Seven,” said Drew. “It’s on the card. It’s on the plaque. It’s seven.”" },
    { t: 'p', text: "“The key says seven,” said Lincoln. “The plaque says seven. The charter in the case in the front hall carries eight signatures. I have counted them on three separate occasions, once with a flashlight, because the glass reflects. There are eight. I am prepared to accept seven as tradition. I am not prepared to write it down as arithmetic.”" },
    { t: 'p', text: "There was a silence along the walls. Somebody’s phone buzzed and was smothered. Gabe Ostrowski, by the door, had the expression of a philosophy major who had been given a present." },
    { t: 'p', text: "Drew considered it for about as long as he considered anything, which was not long. “The house says seven,” he said. “You lose the point. You can file a note with the historian.”" },
    { t: 'p', text: "Lincoln wrote something at the bottom of his paper in very small capitals and turned it over. “Then I’d like it minuted,” he said, “that I lost on tradition.”" },
    { t: 'p', text: "“Everybody does,” said Sully, from the wall." },
    { t: 'p', text: "Nobody laughed. A few people breathed out through their noses, which was the chapter room’s version. Wes, at the back wall, kept his face where it was. He had not said a word. He would not have known how to help, and Lincoln would not have wanted it. Lincoln had been told no by this house before, by two votes, and he had come back in a tie the next fall. He knew how to lose a point in this room better than anyone in it." },
    { t: 'set', fx: { flag: { s6PledgeTest: true } } },
    { t: 'p', text: "The room broke at a quarter to nine. Owen had a hundred. Lincoln had ninety-five and a note pending with the historian, and looked better about the second than the first." },
    { t: 'p', text: "On the stairs up, Gabe fell in beside Wes with his hands in his pockets." },
    { t: 'if', cond: "f.s6e7Wear === 'jacket'", then: [
      { t: 'p', text: "“Where’d you get to last night?” he said. “Teo says you left in a shirt. And a *jacket*.”" }
    ] },
    { t: 'if', cond: "f.s6e7Wear === 'tie'", then: [
      { t: 'p', text: "“Where’d you get to last night?” he said. “Teo says you left in a shirt. And a *tie*.”" }
    ] },
    { t: 'if', cond: "f.s6e7Wear !== 'jacket' && f.s6e7Wear !== 'tie'", then: [
      { t: 'p', text: "“Where’d you get to last night?” he said. “Teo says you left in a shirt. A pressed one.”" }
    ] },
    { t: 'p', text: "“Out.”" },
    { t: 'p', text: "“A *shirt*, Kincaid.” Gabe said it with real interest, the way he said everything, as if the shirt were a premise and he wanted to see where it went. Then they were at the landing and the TV room had the Sunday night game on and Gabe peeled off toward it, and that was the end of it. Nobody in the house knew where. Nobody guessed anywhere near it." },
    { t: 'card', kind: 'time', text: "11:20 PM · the third floor" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "CORRECTIONS DESK · incoming call", time: 'Sun 11:20 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“I am not somewhere I can talk as I should like,” she said, first, before hello." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "She was in a front hall. He could hear the size of it, and a floor that was wood, and a long way off, in another room, the roar of a crowd on a laptop speaker, which he had heard twice today already and knew by now to the second. Over the roar Reid laughed at something. A door opened somewhere above her and shut again." },
    { t: 'p', text: "“I filed,” she said. “You have that.”" },
    { t: 'p', text: "“I have it.”" },
    { t: 'p', text: "“The banner film is eleven minutes long,” she said. “I have now seen it twice. There is a man in it shouting something that the telephone did not catch. I am told that it does not matter what.”" },
    { t: 'p', text: "“I’ve seen it twice too.”" },
    { t: 'p', text: "“Then we are equally informed.” A pause. The crowd on the laptop roared at the banner reaching the rafters, a second time, a few rooms away. “I ate dinner. I mention it for your records.”" },
    { t: 'p', text: "“Logged.”" },
    { t: 'p', text: "He heard her breathe out, once, which on that telephone and in that hall was most of a laugh." },
    { t: 'p', text: "“I shall telephone tomorrow from my own desk,” she said. “Goodnight, Kincaid.”" },
    { t: 'p', text: "She hung up first. The call had lasted three minutes and four seconds. She had not said anything about the night before, and she had not needed to, and he had not wanted her to say it in that hall." },
    { t: 'p', text: "He lay on his bed with the phone on his chest and the light off." },
    { t: 'p', text: "Twenty-four hours ago she had been lying against him in the passenger seat of her own car on a state road, with her coat over both of them and her ear on his heart, and the windows gone white. Now he was lying here knowing which house she was in, and which front hall, and whose laugh that had been. Both of those were the same weekend. He had been as happy last night as he had been in his life. He was not that now. Nothing had happened in between. There had been a porch, and a banner, and a plate, and nobody had been unkind to anybody. He had gone from the one to the other in a day, without a step anywhere he could point to, and he lay there and went looking for the word for that, and could not find one." }
  ],
  next: 'press_slot'
});
