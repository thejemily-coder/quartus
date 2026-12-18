// S6E08 not_an_inch — "Not an Inch" — TIER-1; ENDS THE EPISODE (DECISIONS S6E08-5 as amended by S6E08-B3, -B6; WES TELLS CAROLINE ABOUT PIPER;
//   CAROLINE'S REACTION / REV-3, REV-5). Group A. sc 17, target ~2,900.
// MON Oct 18, 2010, ~12:15-12:30 AM. Kappa Rho, the FRONT steps, the porch light ON, in view of the street: a friend telling a friend news.
// Opens on tomorrowland's close: his 12:01 AM CALL (DECISIONS S6E08-B9); her answer, verbatim: *The front steps. Ten minutes. I shall put the porch light on.*
// PIPER'S ONE DAY WAS KEPT: nobody heard it from him on Sunday. He tells Caroline once, plainly: "It ran out a quarter of an hour ago. You're the first."
// THE TELLING, five points in his order: (1) dating Piper Stroud, a Sig Theta, the fountain girl; (2) he told her on Oct 1 he was in love with somebody he
//   couldn't be with; (3) quickly: no name given, but she has likely worked it out; (4) not long-term; "for once I don't think anybody gets hurt" (no wink);
//   (5) the others are done; she'll be around; they'll be seen.
// HER REACTION, five notes (exterior): likes being told, and first; not happy; fewer; she will know where he is; they will be a pair.
// INVERSE QUESTION (his S6E04 question, returned AS his): "Should I be pulling back? In front of people." / "Not an inch." / "Probably not in front of Piper,
//   though. At least not to that extent." / "She mostly knows already. So it's not a huge deal."
// CHEATING RULE: one plain sentence in his head on the walk. NO KISS. One touch: her hand through his arm; his other hand stays at his side.
// NOT TOLD (REV-3): that Piper heard "teach" first. Friday is not mentioned again. She never endorses the arrangement or calls Piper useful.
// Caroline: exterior only; no contractions; "Wes" aloud TWO ("I did not care for it, Wes." / "Goodnight, Wes."); "Miss Stroud".
// Kasia opens the front door and leaves it open (keyed to s6KasiaBusy: help | who | take); not seen again; her opinion is not delivered.
// c14 s6e08c14_piper (yes | left | should) -> s6ToldPiper. Effects: s6ToldCarolinePiper, s6InchBack; caroline.jealous +1 (< 40); kasia.guard +1 (< 30).
// LAST IMAGE (REV-5): the porch light goes out from inside; Wes on the sidewalk under a streetlight; no phone. END OF EPISODE EIGHT. / Next: "The Garage."
PART('not_an_inch', {
  title: "Not an Inch",
  location: "Kappa Rho · the front steps",
  time: 'Mon Oct 18, 2010 · 12:15 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Jordan Avenue at a quarter past midnight on the Sunday of Homecoming looked like a place that had been evacuated in good order. The banners were still up. There was a folding chair in the middle of the Beta lawn with nobody in it. A red cup rolled a few feet along the gutter when the wind moved and stopped again." },
    { t: 'p', text: "He walked up the middle of the sidewalk. He was not going around the side of anything." },
    { t: 'p', text: "She had picked up on the second ring and given him his answer in one breath. *The front steps. Ten minutes. I shall put the porch light on.* He could see the light from two houses off. It was the only porch light burning on that side of the street." },
    { t: 'p', text: "He made himself think it once on the way, in plain words, because he had promised himself that he would not arrive without having thought it. Since noon he had had a girlfriend. Anything that he and Caroline did from tonight on, in a car or a closet or behind a hedge, was cheating on her. He did not have another word for it, and he did not go looking for one." },
    { t: 'if', cond: "f.s6PiperPromise === 'lie'", then: [
      { t: 'p', text: "He had promised a woman at dusk that he would not lie to her. He had not lied to her. He knew exactly how much room that sentence left, down to the inch, and that he had measured it before he said it." }
    ], else: [
      { t: 'if', cond: "f.s6PiperPromise === 'show'", then: [
        { t: 'p', text: "He had promised a woman at dusk that he would show up when he said he would. He was showing up now, on time, at another house." }
      ], else: [
        { t: 'p', text: "He had promised a woman at dusk that if anything changed, she would hear it from him first. Tonight someone was going to hear something from him first, and it was not her." }
      ] }
    ] },
    { t: 'p', text: "He turned up the Kappa Rho walk. He had stopped one house short of it on more nights than he could count. He had never once come up it after dark by himself." },
    { t: 'p', text: "The front door opened before he reached the steps. It was Kasia. She was in a black T-shirt and flannel pants, with her feet bare and the ring down, and there was ink on her right hand to the second knuckle. She stood in the doorway with the hall light behind her and looked at him coming up the walk under the porch light, in the open, at midnight." },
    { t: 'if', cond: "f.s6KasiaBusy === 'help'", then: [
      { t: 'p', text: "“She’s coming,” Kasia said, flat. That was all of it. She stepped back from the door and did not close it." }
    ], else: [
      { t: 'if', cond: "f.s6KasiaBusy === 'who'", then: [
        { t: 'p', text: "“Front door,” Kasia said. She looked at the porch light, and at him. “That’s new.” She stepped back from the door and did not close it." }
      ], else: [
        { t: 'p', text: "Kasia did not say anything at all. She had told him on Saturday what his silence was worth, and now she gave him hers. She pushed the door back as far as it would go and put her bare foot against the bottom of it, and stood there, holding it." }
      ] }
    ] },
    { t: 'p', text: "There were steps on the stairs inside, quick and light. Caroline came down the hall and through the door past Kasia’s shoulder. Kasia let her by. Then she turned and went back down the hall toward the stairs, without a look behind her, and she left the front door of the Kappa Rho house standing wide open on the street." },
    { t: 'if', cond: "(s['kasia.guard'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'kasia.guard': 1 } } } ] },
    { t: 'p', text: "Caroline was in a long gray cardigan over pajamas, with her hair down. She had the BlackBerry in her hand, face down. She looked at him, and at the open door, and she sat on the top step, at one side of it, and left room." },
    { t: 'p', text: "He sat one step below her, on the other side. There was a foot of air between her knee and his shoulder. The porch light was directly over them. Anyone going by on Jordan would have seen two people on a front stoop, talking, with the door open behind them." },
    { t: 'p', text: "“You have something that I am to hear from you,” she said." },
    { t: 'p', text: "“Five things. I’d like to get through them in order.”" },
    { t: 'p', text: "“Then I shall not interrupt until the fifth.”" },
    { t: 'p', text: "He had them in order. He had put them in order in front of a television, with a room full of men guessing wrong around him, and he did not rush them now." },
    { t: 'p', text: "“I’m dating someone,” he said. “As of noon yesterday. Her name’s Piper Stroud. She’s a Sig Theta.” He kept his eyes on her. “You’ve heard about her. Reid told it at a dinner last spring. The fountain. Two in the morning, the week after Kelsey ended it. The girl who took my cup. That’s her.”" },
    { t: 'p', text: "Her face did not change. Her thumb moved once on the back of the telephone." },
    { t: 'p', text: "“She asked me for one thing when she said yes. One day where only the two of us knew. So I gave it to her. I didn’t tell my house. I didn’t tell anybody.” He looked at the Hamilton, and back. “It ran out a quarter of an hour ago. You’re the first.”" },
    { t: 'p', text: "“You have known since noon,” Caroline said. She had said that she would not interrupt. She did not seem to count it as one." },
    { t: 'p', text: "“Since noon.”" },
    { t: 'p', text: "“And you sat in your house for an evening with it, and waited for a clock.”" },
    { t: 'p', text: "“She asked for a day.”" },
    { t: 'p', text: "“Yes.” She looked at him for a moment longer than the word needed. “I am first because I could not be first. I see that. I find that I should have thought less of you the other way about. Go on.”" },
    { t: 'p', text: "“Two. A little over two weeks ago I told her something. Before anything was decided. I told her I was in love with somebody I couldn’t be with. So she’d know what she was getting. She took sixteen days to think about it.”" },
    { t: 'p', text: "Caroline was very still." },
    { t: 'p', text: "“Three,” he said, and this one he said fast. “I didn’t give her your name. I want that clear. I didn’t, and I wouldn’t. But she’s not stupid, and she’s seen us on a porch. I think she’s worked it out.”" },
    { t: 'p', text: "He breathed." },
    { t: 'p', text: "“Four. So it can’t go anywhere. Not long-term. She knows that going in, and so do I. For once I don’t think anybody gets hurt.”" },
    { t: 'p', text: "He believed it. He had gone over it from every side since noon and had not found the place where it gave." },
    { t: 'p', text: "“Five. It means the others are done. All of them. There’s nobody else while I’m with her. But she’ll be around. At my house. On the row. We’ll be seen.” He turned his hands over on his knees. “I didn’t want you to turn a corner and find that out.”" },
    { t: 'set', fx: { flag: { s6ToldCarolinePiper: true } } },
    { t: 'p', text: "That was the fifth. He stopped." },
    { t: 'p', text: "She had not moved. She sat with her knees together and her back straight, as she sat at a press table. She turned the BlackBerry over once in her hand, so that the screen faced up, dark, and then she turned it face down again." },
    { t: 'p', text: "“Thank you,” she said. “For coming to the front of the house, at this hour, with it. I should have had it from Reid by breakfast, with exclamation marks.”" },
    { t: 'p', text: "“That’s why I’m here.”" },
    { t: 'p', text: "“I know why you are here. I am thanking you for it before I say the rest, so that it is not lost.” She put the telephone down on the step beside her. “I am not going to tell you that I am pleased. I do not think that you came to be told that.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Good. Then I shall be exact instead.” She looked out at the street. A moth had found the porch light and was going around it. “There will be fewer. That I can—” She stopped, and began the sentence again from the other end, which he had heard her do perhaps twice. “I find that I am able to breathe around that.”" },
    { t: 'p', text: "He did not say anything to it. She had not said that it helped her, and he did not take it as though she had." },
    { t: 'p', text: "“And I shall know where you are,” she said. Her voice had dropped. “Every night that you are not on the telephone with me, I shall know the house, and very nearly the room. I had not understood until this minute that not knowing was a kind of mercy. I did not expect to miss it.”" },
    { t: 'p', text: "“I know,” he said. He said it gently. “I do. Every Friday.”" },
    { t: 'p', text: "It was the only time all night that he set his own side down next to hers. He did not say it to even anything. It was a fact that they both lived in, and he thought that she ought not to be in it by herself." },
    { t: 'p', text: "She turned her head and looked at him. She took it in. She did not defend the Fridays, and she did not apologize for them. She nodded, once, slowly, like one person recognizing another across a room." },
    { t: 'p', text: "“Yes,” she said. “You do. Then you will know exactly what I mean, and I need not describe it.” She looked back at the moth. “And you will be a pair. People will say the two names together, with an ‘and’ between them. I heard it in my head just now. I did not care for it, Wes.”" },
    { t: 'p', text: "“I’d hate it too.”" },
    { t: 'p', text: "“You have hated it for thirteen months. I am told that one does not get used to it.” The corner of her mouth moved, and was not a smile. “I shall let you know.”" },
    { t: 'p', text: "The hall behind them was lit and empty. Somewhere upstairs a floorboard spoke and was quiet." },
    { t: 'p', text: "“She knows that there is somebody,” Caroline said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“And has, very likely, a face for it.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "She considered the street. “Then Miss Stroud and I are acquainted in the most uncomfortable way that two people can be. I shall be civil to her. I shall be more than civil.” She said the next thing to the porch rail, quite evenly. “She is the only one of us who has behaved well.”" },
    { t: 'p', text: "He could not argue with it, and he did not try." },
    { t: 'p', text: "“You told her the truth before you asked her for anything,” Caroline said. She folded her hands. “I should like to mind that you said it to her. I have looked for the grounds, and I have none. It was yours to say. It was the decent thing to do with it. I only had not pictured it being said aloud to anyone who was not me.”" },
    { t: 'p', text: "“It was the same sentence. I didn’t have a different one for her.”" },
    { t: 'p', text: "“No. You have only ever had the one.” She said it without any edge at all. “I find that I do not object to its traveling.”" },
    { t: 'p', text: "He kept quiet. It had been true, and she had taken it for what it was, and anything that he added would have been asking her for something." },
    { t: 'p', text: "“As to the fourth,” she said, “I shall take your word. You know her, and I do not. I hope very much that you are right about it.”" },
    { t: 'p', text: "“I think I am.”" },
    { t: 'p', text: "“Then that is one of us.” She let it go at that." },
    { t: 'p', text: "“One question,” she said. “You will forgive it. Was Miss Stroud among the others? At the overlook, when you told me what they were for?”" },
    { t: 'choice', id: 's6e08c14_piper', style: 'dialogue', prompt: "At the overlook you told her what the others were for. There was one name you did not put in that pile. She is asking whether it belonged there.", options: [
      { tag: 'Plain', text: "“Yes.”",
        fx: { flag: { s6ToldPiper: 'yes' }, log: "Mon Oct 18, the front steps. She asked whether Piper had been one of the others. I said yes." },
        blocks: [
          { t: 'p', text: "“Yes,” he said." },
          { t: 'p', text: "“Thank you.” She did not ask for the rest of it. She had asked a question with one word for an answer, and she had been given the word." }
        ] },
      { tag: 'All of it', text: "“Yes. I left her out. She wasn’t like the rest and I didn’t know how to say that to you.”",
        fx: { flag: { s6ToldPiper: 'left' }, log: "Mon Oct 18, the front steps. She asked whether Piper had been one of the others. I said yes, and that I'd left her out because she wasn't like the rest." },
        blocks: [
          { t: 'p', text: "“Yes,” he said. “I left her out. She wasn’t like the rest, and I didn’t know how to say that to you.”" },
          { t: 'p', text: "Caroline was quiet." },
          { t: 'p', text: "“No,” she said. “I do not suppose that there is a way.” Her hands were folded in her lap, one over the other, tightly. “I had rather have it tonight, badly put, than not have it.”" }
        ] },
      { tag: 'Own it', text: "“Yes. I should have said so at the overlook.”",
        fx: { flag: { s6ToldPiper: 'should' }, log: "Mon Oct 18, the front steps. She asked whether Piper had been one of the others. I said yes, and that I should have said so at the overlook." },
        blocks: [
          { t: 'p', text: "“Yes,” he said. “I should have said so at the overlook.”" },
          { t: 'p', text: "“You should.” She did not raise her voice, and she did not make him wait. “You have said it now. I do not require it twice.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "She did not punish it. She sat with it. He watched it go in and find its place among the other things that she now knew, and saw that it cost her, and that she had meant to pay." },
    { t: 'p', text: "Then she looked up at the porch light, and behind her at the open door, and down at the foot of air between her knee and his shoulder. She measured it." },
    { t: 'p', text: "“Then I had better ask you yours,” she said. “You asked it of me in September, in my car, and I have it by heart. *Should I be pulling back? In front of people.*”" },
    { t: 'p', text: "She gave it to him in his own words, at his own speed. She did not pretend that they were hers." },
    { t: 'p', text: "He smiled. He had not done it since he came up the walk. He felt it arrive, and he let it." },
    { t: 'p', text: "“Not an inch,” he said." },
    { t: 'p', text: "“That is my line, Kincaid.”" },
    { t: 'p', text: "“I know whose it is.”" },
    { t: 'set', fx: { flag: { s6InchBack: true } } },
    { t: 'p', text: "She looked at him. For the first time since she had sat down, something in her shoulders let go." },
    { t: 'p', text: "“Probably not in front of Piper, though,” he said. “At least not to that extent.”" },
    { t: 'p', text: "There was a pause. A car went by on Jordan, slowly, and its driver looked up at a lit porch and two people on the steps and looked away again." },
    { t: 'p', text: "“She mostly knows already,” he said. “So it’s not a huge deal.”" },
    { t: 'p', text: "“No,” Caroline said. “I daresay that it is a small deal with a great many witnesses.”" },
    { t: 'p', text: "He laughed, once, under his breath. She did not. But she looked, for a second, like herself." },
    { t: 'p', text: "“She will be at your house,” she said. “On some of the nights that I am.”" },
    { t: 'p', text: "“Some of them.”" },
    { t: 'p', text: "“Then on those nights I shall sit on a chair, like a person, and eat from my own plate. I have done both. I was thought to be rather good at it.” She smoothed the cardigan over her knee. “And on the others you will find me where I have always been. I am not going to be driven off the arm of a couch by a development.”" },
    { t: 'p', text: "“Nobody’s asking you to move.”" },
    { t: 'p', text: "“No. You are asking me to share a room with her and be gracious, which is harder, and which I have just told you that I shall do.” Her voice was dry, and under the dryness it was not quite level. “I am only telling you where I shall be sitting.”" },
    { t: 'p', text: "The moth went around the light. He could hear the house behind them, the refrigerator down the hall and a pipe somewhere, and nothing that sounded like a person on a stair." },
    { t: 'p', text: "When she spoke again she was not looking at him. She was looking at her own hands." },
    { t: 'p', text: "“I should like you to be happy with her,” she said. It was quiet, and it had not been drafted. “I mean that. And I mind that I mean it.”" },
    { t: 'p', text: "He could have made it lighter. There was a way to, and he could see it from where he sat. He left it alone." },
    { t: 'p', text: "“I’ll be all right with her,” he said. “That’s what I can promise. Happy’s somewhere else, and you know where.”" },
    { t: 'p', text: "She shut her eyes. She kept them shut for about as long as it would have taken her to say something, and she did not say it." },
    { t: 'p', text: "“That is not a fair thing to say to me on a lit porch,” she said at last, with her eyes still closed." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“I am keeping it all the same. You are not to take it back.”" },
    { t: 'p', text: "“I wasn’t going to.”" },
    { t: 'p', text: "Then she leaned down, and put her hand through his arm. She did it on the front steps of her own house, under the porch light, with the door standing open behind her and the street in front. It was a thing that a friend might do. She held his arm against her knee for a moment, firmly, with her fingers closed on his sleeve." },
    { t: 'if', cond: "f.s6Thanked === 'hand'", then: [
      { t: 'p', text: "On Thursday, on this same street, he had brought his other hand across and put it over hers. Tonight he left it where it was. It lay at his side on the cold stone of the step, in the light, and he kept it there, and it was one of the harder things that he had done that week." }
    ], else: [
      { t: 'p', text: "His other hand wanted to come across and cover hers. He left it where it was. It lay at his side on the cold stone of the step, in the light, and he kept it there, and it was one of the harder things that he had done that week." }
    ] },
    { t: 'p', text: "She took her hand back. She picked up the telephone from the step. She stood, and drew the cardigan around herself, and looked down at him." },
    { t: 'p', text: "“Goodnight, Wes,” she said. “Thank you for the front door.”" },
    { t: 'p', text: "“Goodnight, Whitlock.”" },
    { t: 'p', text: "She went in. She did not close the door at once. He had gotten up and gone down the steps, and he looked back from the walk and saw the lit hall, and her back, and the gray cardigan going away down it toward the foot of the stairs. She stopped there. She put one hand on the newel post. Then she came back, without looking out, and the door closed, and he heard the bolt." },
    { t: 'p', text: "He went down the walk to the sidewalk. He turned south, toward home, and got as far as the streetlight at the corner of the lot, and stopped under it, and looked around once." },
    { t: 'p', text: "The porch light went out." },
    { t: 'p', text: "It went out from inside. There was no one on the porch. One second the front of the Kappa Rho house had a yellow step and a moth, and the next it was a dark house on a dark street like the others, with a single window lit on the second floor at the front." },
    { t: 'p', text: "He stood under the streetlight with his hands in his jacket. His phone was in his pocket. He did not take it out. There was nobody tonight that he had anything left to tell. In eight hours the row would have it, with exclamation marks. Tonight three people had it, and he had told one of them himself, to her face, in the light, and she had thanked him for the door." },
    { t: 'p', text: "After a while the window on the second floor went dark as well. He walked home." },
    { t: 'card', kind: 'act', text: "END OF EPISODE EIGHT." },
    { t: 'card', kind: 'act', text: "Next: “The Garage.”" },
    { t: 'end', summary: "A truck at the curb and a man who noticed the trim. A parade, a rally, and a number called at Assembly Hall. A party, a walk north, and a room where you were not really present. A watch wound six hours late on a basement stair, and one syllable. An egg, a plate, and one second that a man with a fork saw all of. The famous Kincaid. Thirty-six to thirty-four. A dark side yard: a friend from History, a question, an answer with no name in it, two hands in your jacket, and headlights over a hedge. A roof. “I know.” A note on a couch. Noon on a fire escape, and one day that belonged to two people, kept to the minute. A front porch after midnight, five things in order, and a line handed back. Not an inch. The porch light went out. Season Six is eight weeks old." }
  ]
});
