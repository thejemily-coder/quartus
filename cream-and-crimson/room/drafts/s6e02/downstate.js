// S6E02 downstate — "Downstate" — TIER-1 ★★★ (DECISIONS S6E02-5 as amended by S6E02-14 and S6E02-15: Thursday in the Saab; her first anger, about the girl as a
//    person; WES SAYS THE COVER ALOUD (it was for Reid; Reid settles every time he tells one of these: Friday at the Union, today with "program"); she finds he is
//    right and is angrier for it (EXTERIOR ONLY); she NEVER endorses it and would rather Reid looked; NO PHONE RULE; Natalie Weller named; then SHE KISSES HIM,
//    still angry; nothing resolved in words, no promise asked or given). sc 19, target 2,800.
// Thu Sep 9, 2010, 10:00 to 11:05 PM. The corner of Tenth; the Saab on a gravel shoulder beside a field east of town (unnamed), engine off, top up, radio off.
// Order: the column first (page eleven, read aloud by HER; the summer rule was that he read it; she does not hand it over), his one note, then the anger.
// Reads s6MarginNote (cut | keep | word): what is in print. Reads s6Careful (plain | who | after): one sentence of hers. No E1 dependency in this scene.
// c11 ★ s6e02c11_story (honest | silent | know) -> s6StoryReply; sets s6CaroKnowsKendra, s6CoverSaid (NEW, fixed), s6FirstLetterRead. s6NoPhone is RETIRED. fx (fixed, guarded): caroline.jealous +1 (<40).
// c12 ★ s6e02c12_natalie (lamp | why | wont) -> s6NatalieReply; sets s6NatalieNamed.
// c13 ★ s6e02c13_kiss (back | still | name) -> s6AngryKiss. fx (fixed, guarded): caroline.tension +1 (<45). K9: one kiss, hers, angry; nothing past it.
// FIXED, verbatim: "Hayes Albright saw. My whole house has it by lunch." / "She has a name, and you made her a story." /
//    "She'll want you to be good. Be careful with her." (lapse) / "Get out of my car."
// She first reads the front steps as vanity; HE TELLS HER THE TRUTH on every option (fixed text after c11). She never says the girl's name; she never mentions
//    Courtney (he puts Friday's lunch in the car; she goes round it). HARD RULE: no line of hers endorses the cover; "I told you to go and be seen" is CUT.
//    NEVER: an apology that lands; tears; "I'm jealous"; "I love you"; "what are we"; a phone rule; a promise about the cover; a warm ending. No call tonight (count stays 140).
// Budgets: her "Wes" x1 (the kiss); his "Caroline" only on c13 name. Caroline exterior only; no contractions except the two marked lapses.
PART('downstate', {
  title: "Downstate",
  location: "The corner of Tenth · a county road east of town",
  time: 'Thu Sep 9, 2010 · 10:00 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "He wound the Hamilton on the corner at five minutes to ten, twenty turns. At ten exactly the Saab came down Tenth with its top up and stopped beside him." },
    { t: 'p', text: "She did not say his name. She said, “I have an hour. The page is down,” and that was all, and she said it to the road." },
    { t: 'p', text: "She drove east. She held the wheel with both hands and did not turn the radio on. She went out Tenth, past the bypass and the last gas station and a lit sign for a church, and then there was nothing lit. It was nine minutes by the clock in the dash. He did not try to talk. At one o’clock she had sent him three sentences without *Kincaid* at the head of them. He had been reading that all afternoon." },
    { t: 'p', text: "She pulled off onto a gravel shoulder beside a field. He could see a fence and some standing corn, and nothing past it. She turned the key back. The headlamps went out. The engine began to tick." },
    { t: 'p', text: "She reached behind her for the folder and took out one sheet. She put on the map light. It made a small yellow place over the shifter, and they both sat at the edge of it." },
    { t: 'p', text: "It was the page as it had run, sent down from Chicago that morning as a file and printed in the basement. *The Lakefront Weekly.* Page eleven. There was an advertisement for a futon store down the outside, and across the top, in a typeface with small feet on it, *A LETTER FROM DOWNSTATE*, and under that, smaller, *by E. Reade.*" },
    { t: 'p', text: "The rule since June was that he read it first, and read it to her. She did not hand it to him. She held it in the light, in both hands, and read it herself." },
    { t: 'p', text: "“‘The university in this town does not observe Labor Day. It observes labor, which is cheaper.’”" },
    { t: 'p', text: "She read in the desk voice, low and even, and she read without a fault. She did not stumble and she did not hurry. Her hands were perfectly still on the paper." },
    { t: 'p', text: "“‘At the grill in the student union three women in hairnets had turned eleven hundred hamburgers by two o’clock. I asked one of them whether she minded working the holiday, and she asked me which holiday.’”" },
    { t: 'p', text: "It was good. It was better in print than it had been in pencil; the sixteen words were gone and nothing had been put where they were. And she was furious. He had known it at the corner. He knew it now from how correctly she sat. The two things ran in the car together for six minutes, the column and whatever was behind it, and she kept them in separate hands and did not spill either." },
    { t: 'if', cond: "f.s6MarginNote === 'word'", then: [
      { t: 'p', text: "“‘On the lawn in front of the administration building a man was *at work* on a mower, in long rows, and behind him the dean’s office sat *idle*, with its lights off and a card in the door giving the hours.’”" },
      { t: 'p', text: "She leaned on the two words. She did not do it kindly. It was his correction, and she had taken it, and she read it back to him like a charge." }
    ], else: [
      { t: 'p', text: "The mower went by, and the dean’s office with its card in the door." }
    ] },
    { t: 'p', text: "“‘On the street where the fraternities stand it is a dry week, by rule, and the porches are full of young men holding lemonade in paper cups, with the faces of hostages.’”" },
    { t: 'if', cond: "f.s6MarginNote === 'cut'", then: [
      { t: 'p', text: "She went straight on from the hostages to the bus driver. There had been a sentence between them on Wednesday, with a notice in it and a doormat. He had put a bracket at each end of it. It was not there. She did not pause where it had been, and her voice did not change. He heard the hole anyway. It was a good sentence, and she had cut it because he had said to, and she had not told him." }
    ], else: [
      { t: 'p', text: "“‘One house has a notice on its front door, in a plastic sleeve, and a mat under it that says WELCOME; the two have been arguing since spring.’”" },
      { t: 'p', text: "It had run. It was lying in doorways in Chicago tonight, in stacks, with that door in it." }
    ] },
    { t: 'p', text: "She read the bus driver and the locksmith and the girl in the ticket window. She came to the end." },
    { t: 'p', text: "“‘By six the mower was in its shed and the grill was scraped, and the only people in town still at work were the ones who were paying to.’”" },
    { t: 'if', cond: "f.s6MarginNote === 'keep'", then: [
      { t: 'p', text: "“You wrote *keep*,” she said, flatly. “I kept it.”" }
    ] },
    { t: 'p', text: "She folded the sheet in three, like a letter. She took the pencil out of the wire of the notebook and held it out to him with the sheet, by their far ends." },
    { t: 'p', text: "“Your note.”" },
    { t: 'p', text: "It was Thursday, and he owed one. He took the paper and the pencil and put the paper against his knee. He wrote along the white edge of it, above the futons, where there was room." },
    { t: 'beat', text: "*The woman at the grill gets the last word in her own paragraph; you got out of her way. — W.K.*" },
    { t: 'p', text: "He gave it back. She held it to the light and read it. She read it as she would have read it on any other Thursday, and he watched her do that, and wished that it were." },
    { t: 'p', text: "“Thank you,” she said." },
    { t: 'p', text: "She put the sheet in the folder and the folder on the back seat. She put the pencil back through the wire. Then she reached up and turned off the map light." },
    { t: 'p', text: "It was very dark. There was no moon to speak of. The corn stood along the fence, a shade blacker than the sky. He could see her hands, because they were on the wheel, and the white of her collar." },
    { t: 'p', text: "“Hayes Albright saw,” she said." },
    { t: 'p', text: "She said it to the windshield. She said it quietly. He had never heard her raise her voice, and she did not raise it now. It went down, and he liked that less." },
    { t: 'p', text: "He had known that it would go round. That was what the steps had been for. He had not let himself follow it the two hundred yards up Jordan, to a dining room with white cloths, and a chair at a table, and her in the chair." },
    { t: 'p', text: "“My whole house has it by lunch. A girl on my floor is seeing a Zeta. He had it from Hayes Albright before midnight, and she had it from him at eleven this morning, and I had it at one, at my own table, over a salad, in the present tense. ‘He takes her out by the front door.’ It had the steps in it, and the three of them sitting there.”" },
    { t: 'p', text: "The engine ticked." },
    { t: 'p', text: "“I am told that the house has a back door, and that it is the nearer one. You took her out by the front, down the steps, past the one man on that porch who would enjoy it.”" },
    { t: 'p', text: "She breathed in. He heard it." },
    { t: 'p', text: "“She has a name, and you made her a story.”" },
    { t: 'if', cond: "f.s6Careful === 'who'", then: [
      { t: 'p', text: "“You asked me of what, or of whom,” she said. “You have added a whom.”" }
    ], else: [
      { t: 'if', cond: "f.s6Careful === 'after'", then: [
        { t: 'p', text: "“You let me finish, on Saturday,” she said. “I should have gone on longer.”" }
      ], else: [
        { t: 'p', text: "“You asked me what we were being careful of,” she said. “This was not the answer.”" }
      ] }
    ] },
    { t: 'choice', id: 's6e02c11_story', style: 'dialogue', prompt: "“She has a name, and you made her a story.”", options: [
      { tag: 'Truth', text: "“I liked her fine and I didn’t think about her once. Both.”",
        fx: { flag: { s6StoryReply: 'honest', s6CaroKnowsKendra: true, s6CoverSaid: true, s6FirstLetterRead: true }, log: "Thu Sep 9. In her car, in the dark, she told me what I had done to a girl on Wednesday. I told her I had liked the girl and not thought about her once." },
        blocks: [
          { t: 'p', text: "“I liked her fine,” he said, “and I didn’t think about her once. Both.”" },
          { t: 'p', text: "It was true, and it was not all of it. She took it without turning her head." },
          { t: 'p', text: "“I know both,” she said. “That is what I am angry about.”" }
        ] },
      { tag: 'Take it', text: "Say nothing. Take it.",
        fx: { flag: { s6StoryReply: 'silent', s6CaroKnowsKendra: true, s6CoverSaid: true, s6FirstLetterRead: true }, log: "Thu Sep 9. In her car, in the dark, she told me what I had done to a girl on Wednesday. I said nothing." },
        blocks: [
          { t: 'p', text: "He said nothing. He had nothing that would not have been a defense, and he was not going to stand in front of her with one." },
          { t: 'p', text: "She let the silence go on. She let it go on past the point where it was hers, until it was plainly his, and he sat in it." },
          { t: 'p', text: "“Good,” she said. “Do not improve it.”" }
        ] },
      { tag: 'Plain', text: "“I know.”",
        fx: { flag: { s6StoryReply: 'know', s6CaroKnowsKendra: true, s6CoverSaid: true, s6FirstLetterRead: true }, log: "Thu Sep 9. In her car, in the dark, she told me what I had done to a girl on Wednesday. I told her I knew." },
        blocks: [
          { t: 'p', text: "“I know,” he said." },
          { t: 'p', text: "“You do now.” She had it ready. “You did not at ten o’clock last night, and you had been kissing me at nine.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "“You wished to be seen having her,” she said. “I am told that boys do. I had not thought that you were one of the ones who did.”" },
    { t: 'p', text: "He had picked that door for a reason, and it was not that one. He had worked it out on a porch with a cup in his hand before he had so much as seen the girl, and it had come out even. She had not seen any of that. She thought he had been showing off. He could have let her think so. It was a smaller thing to be than what he was, and she had it ready for him. But on Saturday she had said a sentence to this windshield with no clause in front of it. Since then there had been one place in the world where he did not say the smaller thing, and he was sitting in it." },
    { t: 'p', text: "“It wasn’t that,” he said." },
    { t: 'p', text: "She waited." },
    { t: 'p', text: "“I picked the door before I picked her. I was on the porch with a cup. I hadn’t met her yet. The Zetas had the front steps, and that’s why it was the front steps.” He kept his eyes on the corn. “It was for Reid.”" },
    { t: 'p', text: "The name had not been said in the car all night. Now it had been, and it stayed there." },
    { t: 'p', text: "“Friday, at the Union. You had the paper. He told his story, and I was looking right at him when he got to the end of it. His shoulders came down. His arm went heavy on your chair. Like a guy who’d been carrying something all week and didn’t know it till he set it down.” He breathed. “And today. He bought me lunch. He had it from Hayes before breakfast. He said I was running a program. I’ve never seen him look at me with less in it, not once since I’ve known him. Every time he gets to tell one of those about me, he quits wondering about anything else. I saw it twice. I didn’t make it up.”" },
    { t: 'p', text: "She did not say anything. Her hands were on the wheel, and he watched them. They did not move. Then the right one came off and took hold of the gear lever, as if the car had been moving." },
    { t: 'p', text: "“On Friday,” she said. It was not a question. She was looking through the windshield at nothing, and she seemed to be reading something there. “I felt the arm. I thought that he was tired.”" },
    { t: 'p', text: "The engine ticked." },
    { t: 'p', text: "“He telephoned me at two today. He had come from his lunch. I was given the word ‘program,’ and I was asked whether it was not the funniest thing that I had heard all week. He has not sounded so easy since he came down in August.” Her voice had gone lower still. “So you are right. I have sat here and found out that you are right, and I should like you to know that it is the worst thing you have ever said to me.”" },
    { t: 'p', text: "“I didn’t—”" },
    { t: 'p', text: "“You did it for me. That is the next sentence. For the two of us, so that he should not hear it.” She said it as she might have held up something that had been found in a drain. “I said careful. I did not say that. I did not ask you for it, and I would not have, and you are not to put that girl to my account.”" },
    { t: 'p', text: "“I’m not. She’s on mine. You never said a word. I worked it out myself.”" },
    { t: 'p', text: "“I know that you did. It has your arithmetic in it.” She breathed in. “I should rather he looked. Do you understand me? I should rather he sat across a table from the pair of us and wondered until Christmas. That I have earned. I can be looked at. She had earned nothing whatever, and it was she who was spent.”" },
    { t: 'p', text: "He had no answer to that. On the porch it had come out even. He had not thought to enter her in it as a person who would sooner be suspected." },
    { t: 'p', text: "He did not say that he would not do it again. She did not ask him to say it." },
    { t: 'p', text: "“She is a junior in the business school,” she said. “I have classes in that building. So have you. Somebody will say it to her in a hallway. It will be a boy, and he will be pleased with himself, and she will have to decide what to do with her face.” Her voice was level. “And it was not an accident, and it was not vanity. Vanity I could have despised and been done with. You stood on a step and chose who was to watch. You chose him for his mouth, and it *worked.*”" },
    { t: 'p', text: "He thought of a girl on a porch rail with four pens in her fist. *Green is money.* She had been quick, and good company, and she had told him her terms before he had told her anything. He had liked her. He had walked her down four steps for an audience, and she had known it by the sidewalk and had been decent about it. Caroline had never laid eyes on her and was taking her part in a parked car. It was the right part to take. He would have liked to be the one who had taken it." },
    { t: 'p', text: "She had her right hand on the gear lever still. It was shaking. He could see it against the dark of the console, the white cuff and the hand below it. She looked down at it too. She took it off the lever and put it in her lap, and put the other hand over it." },
    { t: 'p', text: "There was a thing under all that she had said, and she did not say it. At nine o’clock on Wednesday she had had her forehead on his chest, on a rail bed, laughing. It had been ten o’clock an hour later. She left that out. She did not say that she was jealous. It was not a word she would have left standing in anybody’s copy, and she did not put it in her own." },
    { t: 'p', text: "She left out something else. There had been a Thursday before the Wednesday. There had been a yellow dress, and a staircase, and she had known about it for six days and had not said one word. He had put Friday’s lunch into the car himself, five minutes ago, and she had gone round it to get to the arm on her chair. She could have said it now. It would have been a second count, and a fair one. She had drawn up the whole charge, in the dark, in full sentences, and she had left that off it. He saw her do it, and he did not know what to do with what he saw." },
    { t: 'p', text: "A truck went by on the county road with its brights up. For two seconds the whole car was lit. He saw her face. It was white, and composed, and her eyes were quite dry. Then it was dark again, and the gravel the truck had thrown ticked down along the fence." },
    { t: 'p', text: "“There is a sophomore in my house called Natalie Weller,” she said." },
    { t: 'p', text: "He waited. It was not a change of subject. He could hear that it was not." },
    { t: 'p', text: "“She is kind, and she is thorough, and on Monday she asked me across the soup whether you were a good man. She had heard two accounts and wished to know which was the real one.”" },
    { t: 'p', text: "She did not tell him what she had answered. He waited for that as well, and it did not come." },
    { t: 'p', text: "“She will be put in your way. Girls like her are, with men who have a number. Somebody will think it a kindness to both of you.” She turned her head then, for the first time since the corner, and looked at him. “She’ll want you to be good. Be careful with her.”" },
    { t: 'p', text: "He had heard the first name once, on a Saturday on Jordan, attached to a lamp shade and to a car that had been packed on a theory of weight. He had not known that it had a surname. Now it had one, and Caroline had given it to him herself, in the dark, as somebody he might do harm to." },
    { t: 'choice', id: 's6e02c12_natalie', style: 'dialogue', prompt: "“She’ll want you to be good. Be careful with her.”", options: [
      { tag: 'Recall', text: "“The one who packed your car.”",
        fx: { flag: { s6NatalieReply: 'lamp', s6NatalieNamed: true }, log: "Thu Sep 9. She named a girl in her house and told me to be careful with her. I knew the name from a lamp." },
        blocks: [
          { t: 'p', text: "“The one who packed your car.”" },
          { t: 'p', text: "“The one who broke my lamp and apologized to it,” she said. “Yes. You see what sort of person I mean.”" }
        ] },
      { tag: 'Ask', text: "“Why are you telling me?”",
        fx: { flag: { s6NatalieReply: 'why', s6NatalieNamed: true }, log: "Thu Sep 9. She named a girl in her house and told me to be careful with her. I asked why she was telling me." },
        blocks: [
          { t: 'p', text: "“Why are you telling me?”" },
          { t: 'p', text: "“Because I should rather it were said by me, in advance, than discovered by her, afterward.”" }
        ] },
      { tag: 'Push', text: "“I’m not going to be anything to Natalie Weller.”",
        fx: { flag: { s6NatalieReply: 'wont', s6NatalieNamed: true }, log: "Thu Sep 9. She named a girl in her house and told me to be careful with her. I said I would be nothing to that girl." },
        blocks: [
          { t: 'p', text: "“I’m not going to be anything to Natalie Weller.”" },
          { t: 'p', text: "“Do not promise me things about other women,” she said. “You have no credit this week.”" }
        ] }
    ] },
    { t: 'p', text: "She looked to the front again. She had named a girl to him as a person to be protected from him. She had done that herself, with no one asking, an hour after reading him a column. He did not know what she thought she had done." },
    { t: 'p', text: "She started the car." },
    { t: 'p', text: "She drove back as she had driven out, with both hands, at the limit. The church sign came up and went by, and the gas station, and the bypass. Nobody spoke. It was not one of the silences they had ever had before. The radio stayed off." },
    { t: 'p', text: "She stopped at the corner of Tenth, where she had picked him up. It was two minutes to eleven by the dash. She did not turn off the engine. She looked through the windshield at a stop sign." },
    { t: 'p', text: "He did not have anything to say that was any good. He put his hand on the door." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "It was not how she had said it on the steps on Monday. He turned. She had let go of the wheel. She took a fistful of his shirt at the chest, the whole front of it, and pulled, and kissed him." },
    { t: 'p', text: "He had been kissed by her in five places. He had the count, as he had the count of everything. She had been answering him, and settling a thing, and glad, and in a hurry, and once in the dark she had not been able to stop. This was none of those." },
    { t: 'p', text: "It was hard. Her eyes were open at the start of it. He saw them, close, and there was no pardon in them. She was as angry as she had been in the field. She kissed him as if it were one more thing that she had against him. Her mouth was not kind, and there were teeth in it, and her knuckles were in his breastbone." },
    { t: 'choice', id: 's6e02c13_kiss', style: 'action', prompt: "His hand is on the door. She has him by the shirt.", options: [
      { tag: 'Match', text: "Kiss her back as hard as it is given.",
        fx: { flag: { s6AngryKiss: 'back' }, log: "Thu Sep 9. At the corner of Tenth she kissed me, still angry. I gave it back the way it came." },
        blocks: [
          { t: 'p', text: "He gave it back as it was given. He let go of the door and took her face in his hand and kissed her as hard as she was kissing him, and did not apologize in it. She made a sound against his mouth. It was not the one from the gate, and it was not gentle. Her fist turned in his shirt." }
        ] },
      { tag: 'Still', text: "Keep his hands where they are. Let her.",
        fx: { flag: { s6AngryKiss: 'still' }, log: "Thu Sep 9. At the corner of Tenth she kissed me, still angry. I kept my hands where they were." },
        blocks: [
          { t: 'p', text: "He kept his hands where they were, the one on the door and the other on his knee, as at the gate. He let her. He did not think that he had any right this week to do more than be there for it." },
          { t: 'p', text: "She noticed. Her eyes went down to the hand on his knee and came up again, and she was angrier, he felt it in her mouth, and she did not stop." }
        ] },
      { tag: 'Name', text: "“Caroline.” Against her mouth, once.",
        fx: { flag: { s6AngryKiss: 'name' }, log: "Thu Sep 9. At the corner of Tenth she kissed me, still angry. I said her name once." },
        blocks: [
          { t: 'p', text: "“Caroline,” he said. He said it against her mouth, once." },
          { t: 'p', text: "“No,” she said, and kissed him again, harder, to stop it." }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.tension'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.tension': 1 } } } ] },
    { t: 'p', text: "She ended it. She pushed him back by the fist that held him, the length of her arm, and kept him there. She was breathing through her mouth. She looked at what she had done to the front of his shirt." },
    { t: 'p', text: "She opened her hand. She laid her palm flat on the creased place and smoothed it down, once, and then again, as she would have smoothed a page that had been folded wrong. It did not come flat." },
    { t: 'p', text: "“Get out of my car.”" },
    { t: 'p', text: "He got out. He was half out when something held him. The wire on her watchband had caught a thread of his shirt, at the second button. She freed it with her other hand. She did it without looking at him. She did not say goodnight, and he did not say it." },
    { t: 'p', text: "He shut the door. The Saab went up Tenth and turned, toward Ernie Pyle and a page proof, and she did not look in the mirror that he could see." },
    { t: 'p', text: "He stood on the corner. There was the print of her hand on the front of his shirt, and one thread pulled out of it an inch. His mouth hurt a little. Nothing had been settled. There had been no pardon, and he had not asked for one. She had read him eight hundred words and charged him with a girl. He had told her the truth, and she had hated it. She had given him another girl’s name, and then she had done that, and none of it took back any of the rest." },
    { t: 'p', text: "He walked up Jordan. The row was loud for a Thursday. On a porch across the street a man he did not know lifted a can to him, and said something to the man beside him, and they both laughed. It was friendly. It was the number. He had made it himself on Wednesday, on purpose, and here it was on the street the next night, working. She knew now what it was for. It worked exactly as well. He kept walking." },
    { t: 'p', text: "Her window was dark. It would be dark until midnight." },
    { t: 'p', text: "At twenty past eleven the telephone moved in his pocket." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The semicolon in your note was correct. Goodnight.", time: 'Thu 11:20 PM' }
    ] },
    { t: 'p', text: "It was about a semicolon. She had sent it from a desk with other people at it, and any one of them could have read it over her shoulder. He read it on his own walk until the screen went dark." }
  ],
  next: 'still_stands'
});
