// S5E07 dont_begin — "Don't Begin" — TIER-1 ★ (Wes/Caroline, by phone). Fri Aug 13, 2010, 11:20 PM – Sat 2:04 AM EDT (1:04 CDT in her room).
// sc 3 of 26. The Kincaids' back step; her room in Lake Forest, HEARD ONLY. CALL #132 (number not printed). calls.count +1 -> 132.
// USER BEAT (DECISIONS S5E07 Q1): Marisol Tran has offered E. Reade a fall column (every other Thursday, eight hundred words, filed from
//   Bloomington). Caroline means to decline: "a thing I was allowed because nobody was looking." (verbatim; callback plan row 2). Wes, who
//   has asked her for nothing since May, asks her to keep it. HER LINE, VERBATIM, ONCE: "You have been so careful all summer not to ask me
//   for anything. Don't begin with this." Unfixed at 2:04 AM by the Hamilton.
// c2 ★ s5e07c2_column (push | ask | once) -> s5ReadeColumn = 'push' | 'ask' | 'let_be'. In all three he asks; all three are about the
//   column ONLY (the flood piece, the church hat, the man at the courthouse she has not written yet).
// E6 read (§1.5 #3): s5e6After (okay | here | name) -> her one line before the verbatim line. ONE if-chain, all three written.
//   REAL SAVE: 'name' (his S5 "Caroline" count is 8): she marks that he has said it lately, and that she thanked him for the hill's (s5e06 the_hill: "Thank you.").
// E6 read (§1.5 #19): caroline.tension +1 ONLY if < 35 (real save after E6: 35, the cap, so no fx). Text identical.
// Name budget: his "Caroline" 1 (the only one in group A); her "Wes" 1 here (E7 2 of 6: "Goodnight, Wes.").
// Seam: the four earlier pieces were read to her from THIS STEP (S5E04 cold_open, line_cooks; S5E05 capped; S5E06 the_fourth_piece),
//   so b3 says "on this step" (the sheet's "at this table" does not match the page).
// NEVER: the promise; Reid (not named, not alluded to by either); "for me"; a fix; an apology from him; a withdrawal; a slammed anything.
// Flags: s5ReadeColumn, s5ColumnFight.
PART('dont_begin', {
  title: "Don’t Begin",
  location: "Carmel · the Kincaids’ back step",
  time: 'Fri Aug 13, 2010 · 11:20 PM EDT',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Friday was not one of their nights. They had Tuesdays, Thursdays and Sundays, and they had had them since June, and the other four days of the week had learned to keep out of it. So when the phone went on the back step at twenty past eleven he looked at the name before he answered, which he never did." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Fri 11:20 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Corrections.”" },
    { t: 'p', text: "“Desk. It’s Friday.”" },
    { t: 'p', text: "“It is. I am out of order, and I know it.” She had a window open. He could hear a sprinkler, the same one as always, going round on somebody’s good lawn. “I have a thing to report, and I did not care to hold it until Sunday. It is a fact. You are to have it as one.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Marisol rang yesterday, while I was in a shop, and left a message of some length. She wishes E. Reade to have a column in the autumn. Every other Thursday. Eight hundred words, filed from Bloomington, on whatever E. Reade happens to see there.” A page moved; she had written it down. “She has a name for it. *A Letter from Downstate.* I should have to do something about the name.”" },
    { t: 'p', text: "He sat forward on the step. “That’s a real thing.”" },
    { t: 'p', text: "“It is a real thing. It has a rate, and a place on the page.”" },
    { t: 'p', text: "“Does she know who she’s offering it to?”" },
    { t: 'p', text: "“She does not know who E. Reade is at school, and she said, in the message, that she did not care to. Her words were that E. Reade might be the dean’s wife, for all it mattered to her, provided the copy came in on a Monday.” Caroline breathed out through her nose. It was nearly a laugh, and she did not let it be one. “That was the call I had to return. I did not return it today. I shall ring her in the morning, and thank her, and say no. I wished you to know it tonight, before it was done.”" },
    { t: 'p', text: "He did not ask her why. He had not asked her why about anything since October; it was the oldest rule they had. She knew he would not, and she told him anyway, in the level voice she kept for copy she had already been through twice." },
    { t: 'p', text: "“It was a thing I was allowed because nobody was looking. That is all it ever was. A girl in a city in the summer, with a post-office box. Nobody in Chicago looks at anybody; it is the great civic virtue. In Bloomington somebody is always looking.” The sprinkler went round. “There is a house, with forty women in it who know when I have come in. There is a newspaper, with my own name in it on the twenty-third, and a beat from the thirtieth, and an editor who reads every paper in the state. And there is a calendar, which is full, and which I did not fill. I cannot be two bylines in a town of that size. One of them would be found out. It would not be the dull one.”" },
    { t: 'p', text: "He looked down the yard. He had read four of them to her from this step: the parade, the cooks, the street in Pilsen, the flood. He had read each one first, at lunch, on a tailgate, and then again out here in the dark with the laptop on his knees and his voice held flat. He had been given one note each time, and he had kept to one. He had not said *more of these.* He had not said *this is the thing you are for,* though he had thought it on that tailgate four Thursdays out of four. He had carried buckets up a cellar stair in Chatham and asked her nothing, and she had put that in print: *asked nothing.* It was the truest clause anyone had ever written about his summer. He had been proud of it." },
    { t: 'p', text: "He found that he was going to spoil it." },
    { t: 'choice', id: 's5e07c2_column', style: 'dialogue', prompt: "*She is going to turn the column down. He has asked her for nothing since May. He asks her to keep it.*", options: [
      { tag: 'Push', text: "“Don’t do that. Keep it.”",
        fx: { flag: { s5ReadeColumn: 'push' }, log: "Fri Aug 13, the back step. She said she was turning down a fall column. I told her not to. I told her to keep it." },
        blocks: [
          { t: 'p', text: "“Don’t do that,” he said. “Keep it.”" },
          { t: 'p', text: "The sprinkler went round on her end, and round again." },
          { t: 'p', text: "“I beg your pardon?”" },
          { t: 'p', text: "“Keep the column. You wrote a woman in a church hat coming up out of her own basement, and you put the hat before the weather, and you fought an editor to keep it there. Somebody who can do that doesn’t stop on Labor Day because she’s moving.” He heard how hard it had come out, and he went on. “There’s a man at that courthouse. Whoever’s standing there the day they walk out. You haven’t written him yet. Who writes him if you quit?”" },
          { t: 'p', text: "“I am not *quitting.* I am declining an offer.”" },
          { t: 'p', text: "“It’s the same thing with better manners.”" }
        ] },
      { tag: 'Ask', text: "“I’m asking you to keep it. I know what that is.”",
        fx: { flag: { s5ReadeColumn: 'ask' }, log: "Fri Aug 13, the back step. She said she was turning down a fall column. I asked her to keep it, and I told her I knew what it was to ask." },
        blocks: [
          { t: 'p', text: "“I’m asking you to keep it,” he said. “I know what that is.”" },
          { t: 'p', text: "The sprinkler went round on her end, and round again." },
          { t: 'p', text: "“Do you.”" },
          { t: 'p', text: "“It’s the first one. I know. I’ve been counting too.” He kept his voice where it was. “I’m asking about a column. That’s all that’s in it. You wrote a woman in a church hat coming up out of her own basement, and you put the hat before the weather. There’s a man at that courthouse, whoever’s standing there the day they walk out, and you haven’t written him yet. I’d like to read him. I’d like there to be somewhere he goes.”" },
          { t: 'p', text: "“You would *like.*”" },
          { t: 'p', text: "“Yes. I’m asking.”" }
        ] },
      { tag: 'Once', text: "Say it one time, and then stop talking.",
        fx: { flag: { s5ReadeColumn: 'let_be' }, log: "Fri Aug 13, the back step. She said she was turning down a fall column. I said one time that she should keep it, and then I stopped talking." },
        blocks: [
          { t: 'p', text: "“I think you should keep it,” he said. “The hat. The flood. The man at the courthouse you haven’t written yet. I think you should keep all of it. That’s the one time I’m going to say it.”" },
          { t: 'p', text: "Then he stopped. He had been a catcher, and there was a thing you did after you put the sign down, which was nothing; you held the glove where you wanted the ball and let the other person decide. He held it." },
          { t: 'p', text: "The sprinkler went round on her end, and round again." },
          { t: 'p', text: "“You have said it very neatly,” said Caroline. “One sentence, and a list, and then a silence, so that I cannot say I was badgered. I should rather have been badgered. I should have known where to stand.”" },
          { t: 'p', text: "He did not answer. He had said he would not." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5ColumnFight: true } } },
    { t: 'p', text: "“It is not a thing that one simply *keeps,*” she said. “You speak as though it were a coat. It is eight hundred words a fortnight under a name that is not mine, in a town where I am to be watched from breakfast, and you have not the smallest idea what it would—”" },
    { t: 'p', text: "“Caroline.”" },
    { t: 'p', text: "She stopped." },
    // E6 read (§1.5 #3): s5e6After — what he said on the hill after she asked him not to (okay | here | name). On 'name' (the real save) his S5
    //   "Caroline" count is 8: she marks that he has said it lately and that the hill's was thanked; on 'okay' / 'here' she reports it as new.
    { t: 'if', cond: "f.s5e6After === 'name'", then: [
      { t: 'p', text: "“You said my name on a hill,” she said, “and now you say it like a brief.” Her voice had dropped and gone very even. “You are getting free with it. I thanked you for that one. It was a kindness, and it asked for nothing. I shall not be thanking you for this.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6After === 'here'", then: [
        { t: 'p', text: "“You said my name,” she said. Her voice had dropped and gone very even. She set the fact down between them as she would have set down a glass, and she left it there to be looked at before she spoke again." }
      ], else: [
        { t: 'p', text: "“You said my name,” she said. Her voice had dropped and gone very even. She was not complaining of it. She was reporting it, as she would have reported a sound in the house that had not been there the night before." }
      ] }
    ] },
    { t: 'p', text: "The sprinkler came round. Far off east of him, out toward Noblesville, a freight had started across the county, and he listened to it take the first crossing." },
    { t: 'p', text: "“You have been so careful all summer not to ask me for anything. Don’t begin with this.”" },
    { t: 'p', text: "It went in under the ribs, quiet and exact. She had not raised her voice. She had never raised it at him in her life, and she did not need to; she had only to be accurate." },
    { t: 'p', text: "“It’s a column,” he said. “I’m talking about a column.”" },
    { t: 'p', text: "“I know precisely what you are talking about. That is why I mind.” Something was put down on wood, a pencil, carefully, so as not to be a noise. “It was the one thing I had that was not anybody’s. It was not my mother’s and it was not the firm’s, and nobody had arranged it. And it was not yours. You were to read it first, and you were to have one note, and one only. You will never have wondered why it was one. It was so that it should stay not yours.”" },
    { t: 'p', text: "He had not wondered. He had thought it was a joke with a rule in it. He saw now that it had been a rule with a joke round it, to make it easier to carry." },
    { t: 'p', text: "“And now you have asked,” she said. “So it is partly yours, whatever I do. If I keep it, I shall have kept it because you asked me to. If I let it go, I shall have let it go in spite of you. You have got into both. You have done in one sentence what I spent a summer keeping everybody from doing.”" },
    { t: 'p', text: "He had nothing ready for that. It was a good argument. It had the look of one she had built some time ago, for use on other people, and had not expected to need out here." },
    { t: 'p', text: "“I put it in a newspaper that you asked nothing,” she said. “Seven words. I was rather pleased with them. I shall not run a correction; the piece was true on the day it ran. But I wished you to know that I have read them again tonight, and that they read differently.”" },
    { t: 'p', text: "“That’s not what I meant.”" },
    { t: 'p', text: "“I know what you meant.”" },
    { t: 'p', text: "She let that sit, and it sat. The freight was into its second crossing, the horn long and flat over the corn. He could have taken it back. It was right there to be done: *forget I said it,* four words, and she would have said *forgotten,* and they would have had the fig tree again by midnight. He turned that over, and he did not do it. He had meant it. It was about her and a page. He would not tell her that he had been wrong to want her to have the page." },
    { t: 'p', text: "“You are not going to withdraw it,” said Caroline, after a while." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“No. I had not thought that you would.” Her voice was not kinder, but it was a degree less cold. She would rather be opposed than managed. He had always known that about her. “Then we are where we are. I should like it entered that you were told I had decided, and that you were not asked for a view.”" },
    { t: 'p', text: "“It’s entered.”" },
    { t: 'p', text: "“And that you gave one.”" },
    { t: 'p', text: "“I gave one.”" },
    { t: 'p', text: "The train went on a long time. It was a hundred cars if it was ten, and when it was gone the yard was quieter than it had been before it came. Neither of them filled the quiet. He heard her move; a chair, he thought, or the edge of a bed. He heard the sprinkler shut itself off in the middle of a pass. He looked at the Hamilton, and that was the first he knew that he had been holding his left wrist." },
    { t: 'p', text: "She tried the weather, at half past twelve. He answered her on the weather. He tried Teddy, who had brought the sheet on the pantry door down to nine days in orange marker, and she said “Has he,” and that was the end of Teddy. They were both very civil. It was like two people carrying a table down a stair, each of them watching the other’s end, and not a word wasted." },
    { t: 'p', text: "At twenty past one she said the last thing that was a real sentence." },
    { t: 'p', text: "“Nothing is changed by this. I shall ring her in the morning, as I said.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "After that she did not hang up, and neither did he. The line stayed open between Carmel and Lake Forest with nothing going over it. A mosquito found his ankle. A light went off in the Hendersons’ kitchen. He could hear her breathing, not close, as though the phone were lying on a pillow and she were lying a little way from it. He left his own on his knee with the speaker on, and he looked at the dark at the end of the yard. She was the only person he knew who was not the least afraid of him. Tonight he had found out what that cost. It cost exactly what it was worth." },
    { t: 'p', text: "It was four minutes past two by the Hamilton when she picked the phone up again. He heard it come off the pillow." },
    { t: 'p', text: "“I have to sleep.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Goodnight, Wes.”" },
    { t: 'p', text: "“Goodnight,” he said, and he said it to nothing. The line had closed on the last letter of his name." },
    // E6 read (§1.5 #19): tension is at cap (35) on the real save, so this pays nothing; the guard stays for any save below 35. Text identical.
    { t: 'if', cond: "s['caroline.tension'] < 35", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "He sat on a while with the dead phone on his knee. Then he went in." }
  ],
  next: 'year_of_pigs'
});
