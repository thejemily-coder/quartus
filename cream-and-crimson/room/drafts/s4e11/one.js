// S4E11 one — "Rules" — Immy, one line; Hannah's Monday. Ballantine, the steps; Hannah by phone from the Forest steps.
// Mon Apr 26, 3:55–5:02 PM. Wes; Immy; Hannah.
// Immy: "a primary source that's been subpoenaed" / "legible"; friends, nothing owed. Hannah (Q8): dry, no judgment; she says "talking";
// she knows it is not dating; m5 s4e11m5_number ("One." | "One. It's talking."); how she knows (pharm lecture; the bench, a precise
// distance); the morning as a chart note (her own Halloween call and "half a beer", aired); `hannahGaveFour` ("your friend" asked
// herself; four sentences, no name); THE RULE, plainly, on the record before May: "Only if we're both single... And I'm not your
// recovery room." The recovery-room line was AIRED in E10 (the_number: "I'm not your recovery room, Wes. I'm somebody you called."):
// written here as her knowing callback, now written into the rule, not as new. "Eat a thing." (not the fork line). 5:02 count text.
// NEVER: "I'm in love with her" again; Hannah teasing or warning him off; Caroline named by Hannah (only "your friend"); the number 6;
// anything physical or wistful; "noting"/"noted".
// Flags: immyLine, hannahOne, hannahRule, hannahGaveFour. Stats: hannah.bond +1 (17).
PART('one', {
  title: "Rules",
  location: "Ballantine Hall · the front steps",
  time: 'Mon Apr 26, 2010 · 3:55 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had gone to Lowell’s seminar in the gray tie because there had not been time to take it off, and Lowell had looked at it once over his glasses, as at an unexpected primary source, and said nothing, and spent an hour and a quarter on the Congress of Vienna. Wes had taken four pages of notes. He could not have told anyone what was on two of them." },
    { t: 'p', text: "Immy came out through the doors a step behind him with her tote bag on her shoulder and her pencil behind her ear. She looked at the tie, and then at his face, and drew her own conclusions, which was what she did with everything." },
    { t: 'p', text: "“Kincaid. You look like a primary source that’s been subpoenaed.”" },
    { t: 'p', text: "“This morning.”" },
    { t: 'p', text: "“Then I hope you were legible.”" },
    { t: 'p', text: "She went down the steps two at a time with the tote bouncing, and lifted a hand without turning round, and was gone into the four o’clock crowd on Seventh. That was all. They were friends who sat in the same seminar and argued about footnotes. Nothing was owed and nothing was arranged, and he found he liked that about it a great deal." },
    { t: 'set', fx: { flag: { immyLine: true } } },
    { t: 'p', text: "He sat down on the top step and loosened the tie. It was Monday. He owed a number, and this week she had said she wanted it by voice. He had the morning and the bench and the number in his chest in no particular order, and he let the phone ring at Forest instead of deciding which to lead with." },
    { t: 'p', text: "She picked up on the third ring. Wind, and a bus somewhere, and a frisbee being argued over. She was on the Forest steps. He could hear the exact concrete." },
    { t: 'p', text: "“Monday,” Hannah said. “Go.”" },
    { t: 'choice', id: 's4e11m5_number', style: 'dialogue', options: [
      { tag: 'The number', text: "“One.”",
        fx: { flag: { hannahOne: true }, log: "Mon Apr 26. Called Hannah with the week's number: one." },
        blocks: [
          { t: 'p', text: "“One.”" },
          { t: 'p', text: "“One.” A pause, in which he could hear her not being surprised. “The roommate.”" }
        ] },
      { tag: 'With the word', text: "“One. It’s talking.”",
        fx: { flag: { hannahOne: true }, log: "Mon Apr 26. Called Hannah with the week's number: one, and told her it was talking." },
        blocks: [
          { t: 'p', text: "“One. It’s talking.”" },
          { t: 'p', text: "“You said that like a diagnosis somebody gave you in a hallway.” A pause, in which he could hear her not being surprised. “The roommate.”" }
        ] }
    ] },
    { t: 'p', text: "“…How.”" },
    { t: 'p', text: "“I was in an infield on Saturday with two eyes and a poncho. She was eighteen inches from you under those stands.” The frisbee went somewhere it should not have; somebody yelled *sorry.* “And this morning a girl in my pharm lecture told the whole row that Ruth Ann Yoder was on a bench at Read yesterday with the Lambda Nu who salted the steps, and that they were sitting a very specific distance apart. She did it with her hands. Like this much.” He could hear her showing the Forest steps a hand’s width. “Nursing is a small school, Wes. Everybody’s in pharm.”" },
    { t: 'p', text: "He laughed, because there was nothing else to do with it, and she let him." },
    { t: 'p', text: "“*Talking,*” Hannah said. “Okay. That’s the word for it. I’ve counted it. I’m not grading it.”" },
    { t: 'p', text: "There was no edge on it. It was the voice she used to read a number back so that both of them had heard it the same." },
    { t: 'p', text: "“It’s not dating,” he said." },
    { t: 'p', text: "“I know it’s not dating. I know the difference. I had it explained to me for an hour last week by a floor of nursing students with a whiteboard. Talking is the part where nobody’s promised anything and everybody’s already keeping track.”" },
    { t: 'set', fx: { stat: { 'hannah.bond': 1 } } },
    { t: 'p', text: "He told her about the morning then, because she had not been one of the four, and she was the first after. He told it shorter than he had told it at ten. The station, the room, the recorder. The stairs, once through. The sentence at the end." },
    { t: 'p', text: "Hannah had sat with a campus officer on Halloween night because she was the one who had called it in, and had been written up for half a beer for her trouble. She did not mention it. She did not need to. She only asked the thing she would have asked a patient." },
    { t: 'p', text: "“Did you say it straight?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“All of it? Including the part you don’t like?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Then it’s a chart note. It’s written. It’s done.” The bus pulled away behind her, and her voice came up over it. “You don’t get to keep rereading it, okay? That’s not care. That’s just holding the chart.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Your friend called, by the way.”" },
    { t: 'p', text: "He sat up on the step." },
    { t: 'p', text: "“Herself,” Hannah said. “Not through you. Yesterday afternoon. She asked the way I’d want to be asked: what happened, what happened to me after, whether anybody’d told me what the rules were before I picked up the phone. Nobody had. I gave her four sentences and no name. She read them back to me and she had every word.” A pause. “I liked her. Don’t tell her I said so. She’ll put it in a ledger.”" },
    { t: 'set', fx: { flag: { hannahGaveFour: true } } },
    { t: 'p', text: "He did not tell her that it would not be a ledger. It would be a desk." },
    { t: 'p', text: "Then the wind dropped on her end, as if she had turned her back to it, and when she spoke again it was in a different voice. Not softer. Squarer. The voice of a person who has had a sentence ready since morning and has decided that now is when it goes on the record." },
    { t: 'p', text: "“Okay. Summer. I’m saying it now so it’s on the record before May. Carmel’s in two weeks. Rules apply.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“Only if we’re both single. That’s the rule. Talking counts as not single. So does whatever comes after talking. So does whatever I’ve got going, which is none of your business.” A beat. “And I said it last Monday and I meant it, so it goes in the rule too: I’m not your recovery room.”" },
    { t: 'set', fx: { flag: { hannahRule: true } } },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“That’s it. That’s the whole rule.” The squareness went out of her voice a little; she had got it said. “I didn’t want to be saying it for the first time in a driveway in June with the sprinklers on.”" },
    { t: 'p', text: "He looked down Ballantine’s steps at the crowd on the walk. It was a fair rule. It was more than fair. It was the rule of a person who had decided, a long time before he had, how the summers were going to go. He had nothing to add to it, and she did not want anything added." },
    { t: 'p', text: "“Okay,” he said again. “On the record.”" },
    { t: 'p', text: "“On the record.” The bus came back, or another one. “Eat a thing.”" },
    { t: 'p', text: "“I had a thing.”" },
    { t: 'p', text: "“You had a coffee and a police station. Eat a thing.” And she hung up first, with *Okay,* the way she always did, like a nurse closing a chart." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "one. talking. counted, not graded. rules are on the record. monday.", time: 'Mon 5:02 PM' }
    ] },
    { t: 'p', text: "He read it twice on the steps of Ballantine with the tie in his pocket. Then he went to find a thing to eat." }
  ],
  next: 'table_talk'
});
