// S4E09 fun_i_do — "A Lacuna" — Immy (Group C). [X] heat 5, playful and unhurried; the night's high point. Fri Apr 16, 11:15 PM –
// Sat Apr 17, ~12:48 AM. The last cabin on the lane, Brown County State Park. Immy 20 (stated in abe_martin), Wes 19 (stated in
// county_line); both adults. THE DOOR (Immy's rule, IMMY KEPT OPEN): key in the lock, not turned; c1 s4e9c1_rule (truth | "It's
// fine."); "Then it's fun. Fun I do." on both; she decides he is not using her to be miserable, and says the deciding is hers.
// Inside: one room, a wall heater that ticks, cold glass, the bed's quilt and a spare from the shelf (the spare goes on the floor and
// stays there; his socks end up under it; her cardigan ends on the chair: cabin_porch continuity). Notebook face down, pencil across.
// [X]: terms ("every conceded point costs the conceder a garment"; "It's peer review. It has consequences."); the retreat argued; she
// loses the cardigan on the Berezina on purpose ("Prove intent."); he loses the shirt on Smorgoni's date (the fifth; Lowell's board)
// and the belt on a river (Studianka, not Borisov); she makes him argue "one man" (he is a bread man) and kisses him mid-sentence; THE
// SOCKS come off, by her, onto the table by the pencil: "This is a development."; citations in bed ("as previously established"); slow
// down, then not; condom from the pencil case; on the spare quilt on the floor; she comes on top, glasses on, takes them off after;
// second time slower, face to face, in the bed; she loses a lazy argument against his shoulder. AFTER: c2 s4e9c2_somebody (plain |
// cited | halting): "There's somebody." said on every option. "There's always somebody. Is it the one who isn't here?" / "That's a yes
// in every language I read." The reading: dates for everything; a friend with no date of her own; "lacuna" (coined); the toast to
// furniture; someone not here, unavailable; "Don't tell me which. Don't tell me who. I'd look her up..." Amused and kind; "inside the
// rule"; cold feet; asleep mid-clause about Vilna. 12:48. NEVER: a name, a face, "Caroline", "rebound", "load-bearing", jealousy,
// regret, Immy hurt or a punchline, the December night beyond the socks. Flags: immyRule, theresSomebody, s4e9Somebody, immyGuessed.
PART('fun_i_do', {
  title: "A Lacuna",
  location: "Brown County State Park · the last cabin on the lane",
  time: 'Fri Apr 16, 2010 · 11:15 PM',
  pov: 'wes',
  heat: 5,
  blocks: [
    { t: 'p', text: "The lane ran downhill from the lodge between the trees with a cabin every fifty yards, and the rain had left everything dripping. It was properly cold now. She had put her cardigan on over the green dress and his jacket over the cardigan, and she walked with her shoes in one hand and her tote on the other shoulder and her gray wool socks soaking up the wet gravel, and said it was worth it, and would not explain why. Up at the lodge somebody had opened a door and the music came after them a little way and then gave up." },
    { t: 'p', text: "Theirs was the last. It had a porch with two chairs on it and a light by the door with three dead moths in the glass. Immy went up the steps and put the key in the lock, and then she stood there with her hand on it and did not turn it." },
    { t: 'p', text: "He waited. She turned round with her back to the door." },
    { t: 'p', text: "“I have one rule,” she said. It was her ordinary voice, the seminar voice, with nothing funny in it. “You’ve met it before. On the telephone, in January. I’m going to ask it now, at the door, because a cabin in the woods is a poor place to find out the answer.” She pushed her glasses up. “I don’t do being somebody’s way of being miserable. I’ll be a lot of things. I won’t be that. So. Is tonight a night you’re miserable about someone?”" },
    { t: 'choice', id: 's4e9c1_rule', style: 'dialogue', prompt: "*“Is tonight a night you’re miserable about someone?”*", options: [
      { tag: 'Truth', text: "Tell her the truth.",
        fx: { flag: { immyRule: 'truth' }, log: "Fri Apr 16, the cabin door. Immy asked if I was miserable about someone tonight. I told her the truth." },
        blocks: [
          { t: 'p', text: "He thought about it, because she had asked it properly and it deserved that." },
          { t: 'p', text: "“It’s been a miserable-about-a-lot week,” he said. “You have it in a notebook. Tonight’s the best night I’ve had in it.”" },
          { t: 'p', text: "She looked at him for a while in the porch light. It was the look she gave a footnote that checked out: a small, private satisfaction, as if the page number had been right." }
        ] },
      { tag: 'Fine', text: "“It’s fine.”",
        fx: { flag: { immyRule: 'fine' }, log: "Fri Apr 16, the cabin door. Immy asked if I was miserable about someone tonight. I said it was fine. She read my face." },
        blocks: [
          { t: 'p', text: "“It’s fine,” he said." },
          { t: 'p', text: "Immy came down one step, so that they were level. She took his chin in her fingers, not hard, and turned his face toward the porch light, and read it, unhurried, the way she had read the index card on the bus, holding it a little off to see it better. Her fingers were cold." },
          { t: 'p', text: "“That’s a lie about the week,” she said, “and the truth about tonight.” She let go. “I only asked about tonight.”" }
        ] }
    ] },
    { t: 'p', text: "“Then it’s fun,” Immy said. “Fun I do.”" },
    { t: 'p', text: "She said it as a ruling, from the bench. “I want it understood that I decided that. Not you. I looked, and I decided, and I’m a very good judge of evidence.” She turned round and turned the key. “Get in. My feet are wet and it’s your fault in some way I’ll work out later.”" },
    { t: 'p', text: "It was one room. A bed with a quilt on it, a table and two chairs, a wall heater under the window that ticked as it warmed, as if it were counting. The window was black and cold to look at. There was a second quilt folded on a shelf by the door, and a lamp, and a framed print of a man in a straw hat that Immy said was Abe Martin, who was a newspaper cartoon, who had never existed, and that she found this very moving." },
    { t: 'p', text: "She got the notebook out of the tote and put it on the table face down, and laid the pencil across it, square. Then she took his jacket off her shoulders and hung it on the back of a chair, and turned round in her cardigan and her wet socks with her arms folded." },
    { t: 'p', text: "“Terms,” she said." },
    { t: 'p', text: "“Of course there are terms.”" },
    { t: 'p', text: "“We argue the retreat. From the beginning. Every point conceded costs the conceder one garment.” She held up a finger. “It’s peer review, Kincaid. It has consequences.”" },
    { t: 'p', text: "“Who judges?”" },
    { t: 'p', text: "“The losing party. On their honor. It’s the only system that’s ever worked.” She sat on the edge of the table. “Moscow’s burning. October. You’re him. Why are you still there?”" },
    { t: 'p', text: "He started badly, because she was swinging one wet gray foot and he was watching it. He said the Tsar was going to write. She said the Tsar was never going to write and everyone in the Kremlin knew it but one man. He said a man waits for a letter because the alternative is walking home. She said, “Concede,” and he did not, and she reached up and undid his tie herself, the knot she had approved at three o’clock, with two fingers, and drew it out from under his collar slowly and dropped it on the chair. “Condition three,” she said, “discharged,” and that did not count, and they both knew it." },
    { t: 'p', text: "They got the army out of Moscow. They got it as far as Maloyaroslavets, and she was so good there, so fast and so certain, that he conceded the town just to watch her be right about it, and took his shoes off, and she said he could not concede a whole town for footwear, it was a debasement of the currency. They got to Smolensk again. They had both been to Smolensk so many times that they were polite to it, like an old landlord." },
    { t: 'p', text: "“The Berezina,” said Immy." },
    { t: 'p', text: "He knew the Berezina. Everybody who had been in Lowell’s room knew the Berezina; it was the part with the bridges, and the engineers standing in the black water to their chests to build them, and dying of it. He said the crossing had been a disaster. She said it had been a miracle that happened to be shaped like a disaster, which was different, and he said that was a sentence and not an argument, and she opened her mouth, and closed it, and looked at him with her eyes very bright behind her glasses." },
    { t: 'p', text: "“Damn,” she said. “That’s fair.”" },
    { t: 'p', text: "She stood up and took the cardigan off and laid it over the back of the other chair, carefully, with the sleeves folded in so the one a cat had got at did not show. Under it the green dress had no sleeves at all. Her shoulders had freckles on them, which he had known." },
    { t: 'p', text: "“You lost that on purpose,” he said." },
    { t: 'p', text: "“Prove intent.”" },
    { t: 'p', text: "He could not prove intent. He lost his shirt two minutes later on a date: he put Napoleon’s leaving the army at Smorgoni on the sixth of December, and she said, “The fifth. Lowell wrote it on the board. You *sat* there,” and held out her hand for it, and he took off the shirt and gave it to her, and she shook it out and hung it on the chair with his jacket like a valet. He lost his belt on a river. He said the army crossed at Borisov. She said, “*Studianka.* Borisov was the feint. That is the entire point of the Berezina, Kincaid, that is the only clever thing anybody did in the whole of November,” and he gave her the belt, and she weighed it in her hand and put it on the table by the pencil." },
    { t: 'p', text: "He was in his undershirt and his suit trousers and his socks. She was in the green dress and nothing else he could see, and her feet. She looked at him across the room with her arms folded and her head on one side, enjoying herself enormously, and he had not seen anyone look at him like that in a week; nobody had looked at him all week except as a thing that had happened." },
    { t: 'p', text: "“Now argue the other side,” Immy said." },
    { t: 'p', text: "“Which other side?”" },
    { t: 'p', text: "“You’re a bread man. You told Lowell in September that you could put anybody in the chair and the bread would cost the same. I want you to argue that it was all him. One man. The whole thing. The fire and the snow and the bridges. All one man.”" },
    { t: 'p', text: "He tried. He did it badly, because he did not believe a word of it and because she had come across the room while he was talking and was standing in front of him, very close, looking up at his mouth as if she were checking each sentence for a lie as it came out. “He made every decision,” he said. “Nobody else made any. If he’d been a different man—” and she put her hand flat on his chest and kissed him, in the middle of the sentence, on the word *man,* hard and then not hard, and stayed there." },
    { t: 'p', text: "“That was terrible,” she said against his mouth. “You were so bad at that. I loved it.”" },
    { t: 'p', text: "She stepped back. She sat on the edge of the bed, and lifted one foot, and peeled the gray wool sock off it, wet, by the toe; and then the other; and she got up and walked across the boards barefoot and laid the two socks on the table, side by side, next to the pencil and his belt, smoothing them out." },
    { t: 'p', text: "“This,” said Immy, “is a development.”" },
    { t: 'p', text: "He knew exactly what it was a development from. Collins, in December, and a girl who had kept her socks on all the way through, because it had been polite, and they had both been very polite. He laughed. He could not help it, and she did not seem to want him to." },
    { t: 'p', text: "She reached behind her for the zip of the dress and could not get it, and swore at it in what he was fairly sure was Latin, and turned round. He unzipped it. It was a long zip and he took his time with it, and kissed the back of her neck where the hair was coming down round the pencil, and the knob of her spine below it, and she stood still with her head bowed and said, “You’re stalling. It’s a very good stall. Continue stalling.” The dress went down. She stepped out of it and turned round in nothing, pale and freckled and cold-armed in the lamp, with her glasses on, and looked at him with total candor, as if to say *well, here is the evidence.*" },
    { t: 'p', text: "He took the pencil out of her hair. It all came down." },
    { t: 'p', text: "“Oh, that’s *cheating,*” Immy said." },
    { t: 'p', text: "The bed was narrow and old and announced every movement to the whole lane. She tried it once with her hand and made a face and got the spare quilt down off the shelf and shook it out on the floor in front of the heater. “I refuse,” she said, “to be interrupted by a bed.” She knelt on the quilt and pulled him down by the waistband." },
    { t: 'p', text: "She undressed him the rest of the way herself, and talked through all of it, because she could not help it either. She took his undershirt off over his head and put her cold hands flat on his ribs on purpose and laughed when he jumped. She got his trousers open and pushed them down and his shorts with them, and pulled his socks off after them and threw them over her shoulder without looking, and looked at him, and looked up, and said, “Hello. As previously established,” and took him in her hand. Her hand was cool and sure. She stroked him slowly, watching his face instead of what she was doing, as if his face were the primary source, and when his breath went she said, “There. That’s the one. Remember where we were.”" },
    { t: 'p', text: "He pushed her down onto the quilt and she went, laughing. He kissed her mouth, and her throat, and the freckles on her shoulders, which he had wanted to do since the bus. He took one small breast in his mouth and felt her breathe in under him. She was not quiet. She told him what she liked in complete sentences with dependent clauses. “Lower. No. Yes. *There*—don’t move from there, I want that in the record.” He went down her stomach and she pushed her hand into his hair and steered, without apology, and when he put his mouth on her she said a word he had never heard her say and then started laughing at herself for saying it, with her heel in the small of his back." },
    { t: 'p', text: "She tasted of salt and of her. He went slowly and she told him to go slower, and then, a long time later, her thighs shaking against his ears, she said, “Okay, no. Not slow. *Not* slow. Now—” and he did as he was told, two fingers inside her, his tongue steady on her, and she came with a long astonished noise and both hands in his hair, arching up off the quilt, and then lay there making small sounds of outrage at the ceiling, as if it had all been done to her by the State of Indiana." },
    { t: 'p', text: "“That,” she said, when she could, “was a primary source. Come here.”" },
    { t: 'p', text: "She had a pencil case in the tote, a cloth one with a zip, and she reached for the tote without looking and found the case by feel and got a condom out of it from among the pencils and an eraser and a ruler. He laughed at the ruler. “It’s a *pencil case,*” she said. “Where else would it be?” She tore the packet with her teeth and put it on him herself, frowning slightly, with care, like a woman threading a needle." },
    { t: 'p', text: "Then she pushed him over onto his back on the quilt and swung a knee across him and sat up, astride, with her hair all down round her face and her glasses still on, and the heater ticking behind her, and the window black. She took hold of him and held him where she wanted him and sank down, slowly, her mouth coming open, all the way, and stopped there, and put both hands on his chest." },
    { t: 'p', text: "“Oh,” said Immy, in a completely different voice. “*Oh.* That’s—hm.” She shut her eyes. “Give me a second. I’m revising something.”" },
    { t: 'p', text: "He gave her a second. He lay under her with his hands on her hips, feeling her round him, hot and tight, and her pulse in it. Then she began to move, and there was no hurry anywhere in her. She rocked on him slowly, finding it, losing it on purpose to find it again, and she talked to him the whole time, half nonsense and half not. She told him he had very good hands for a business major. She told him Caulaincourt would have been scandalized and then written it down. She asked him the date of the Treaty of Tilsit, in the middle of it, and he got it wrong, and she said, “That’s a garment,” and he said he was out of garments, and she said, “Then you owe me,” and laughed so hard that he felt it clench all down the length of him and had to grab her hips and hold her still and breathe." },
    { t: 'p', text: "“Sorry,” she said, not sorry at all. “Sorry. That’s fascinating, though.”" },
    { t: 'p', text: "He was entirely in it. He noticed that afterward, not then; then he was not noticing anything but her. His body was glad and so was all the rest of him, and there was nobody in the room but the two of them and the heater and a cartoon man in a straw hat. He came up on his elbows and she put her arms round his neck and they moved together like that, close, her breasts against his chest, her breath on his cheek, faster, and her talking stopped at last and turned into breathing and then into his name, his last name, said as if it were an argument she was winning. She came on top of him with her glasses on, shaking, holding on to the back of his neck with both hands, and the sound she made was the same astonished sound, only longer, and it pulled him over after her." },
    { t: 'p', text: "They lay on the floor. The heater ticked. After a while she reached up and took her glasses off, and looked at them in her hand, puzzled, as if she had only just noticed she had been wearing them the whole time, and folded them and put them on the boards beside the quilt." },
    { t: 'p', text: "“Well,” said Immy, to the ceiling. “*That* was historiographically sound.”" },
    { t: 'p', text: "The second time was in the bed, under the bed’s own quilt, because the floor had become cold and the bed had been forgiven. It was slower, and face to face, mostly because neither of them wanted to stop talking. She lay on her side facing him with one leg over his hip and he moved in her so slowly it was barely moving, and they talked in low voices about nothing, about Madison and the river and the flood of 1937 and whether he had ever really read *War and Peace* (he had not; she had known), and her eyes were open on his, and every so often she lost the thread of a sentence and stopped and just breathed, and found it again. Near the end she started a lazy argument against his shoulder, about whether the Russians had won the war or merely outlasted it, and he took the other side, and she lost the argument in the middle of a clause because she had stopped being able to say clauses, and did not seem to mind." },
    { t: 'p', text: "Afterward the bed announced everything to the lane, one last time, as he got the quilt back up over them both." },
    { t: 'card', kind: 'time', text: "12:31 AM" },
    { t: 'p', text: "The heater ticked. The lamp was off and the room was dark except for the porch light coming in round the edge of the blind, and the window was black, and somewhere down the lane a car door shut and two people laughed and went in. She had her head on his arm and her hair all over his chest. She smelled of woodsmoke and her own shampoo and of him." },
    { t: 'p', text: "He lay there. He had not planned to say anything. But she had asked for the archive, and he had given it to her on a bus with all its dates, and there was one thing in it that was not in it, and lying in the dark with her he found that he did not want to have lied to her by leaving it out, of all the people he had been leaving things out for all week." },
    { t: 'choice', id: 's4e9c2_somebody', style: 'dialogue', prompt: "*There is one thing that is not in the archive.*", options: [
      { tag: 'Plain', text: "“There’s somebody.”",
        fx: { flag: { theresSomebody: true, s4e9Somebody: 'plain' }, log: "Fri Apr 16, the cabin, late. I told Immy there's somebody. No name." },
        blocks: [
          { t: 'p', text: "“There’s somebody,” he said, to the dark." },
          { t: 'p', text: "It came out plainer than he had meant, and it stayed there in the room, two words with nothing after them." }
        ] },
      { tag: 'Cited', text: "“There’s a source I haven’t cited.”",
        fx: { flag: { theresSomebody: true, s4e9Somebody: 'cited' }, log: "Fri Apr 16, the cabin, late. I told Immy there was a source I hadn't cited. There's somebody. No name." },
        blocks: [
          { t: 'p', text: "“There’s a source I haven’t cited,” he said." },
          { t: 'p', text: "She did not move her head. “That’s a serious charge, in my field.”" },
          { t: 'p', text: "“There’s somebody.”" }
        ] },
      { tag: 'Halting', text: "Start, stop, and say it anyway.",
        fx: { flag: { theresSomebody: true, s4e9Somebody: 'halting' }, log: "Fri Apr 16, the cabin, late. Started to tell Immy something and stopped. She made me finish. There's somebody. No name." },
        blocks: [
          { t: 'p', text: "“There’s—” he said, and stopped." },
          { t: 'p', text: "The heater ticked four times." },
          { t: 'p', text: "“Say it or don’t, Kincaid,” said Immy, without lifting her head, “but don’t stand in the doorway. It lets the cold in.”" },
          { t: 'p', text: "“There’s somebody.”" }
        ] }
    ] },
    { t: 'p', text: "Immy was not surprised. He felt her not be surprised; nothing in her went stiff, and her breathing did not change. After a moment she turned her head on his arm and looked up at him in the dark, and he could just see her face, amused, without her glasses, the way a person looks at a child who has confessed with great ceremony to a thing everybody in the house already knew." },
    { t: 'p', text: "“There’s always somebody,” she said. “Is it the one who isn’t here?”" },
    { t: 'p', text: "“I’m not going to say.”" },
    { t: 'p', text: "“That’s a yes in every language I read.”" },
    { t: 'p', text: "She came up on one elbow. She was enjoying this; he could hear it. Not his trouble. The problem. She had been handed a document with a hole in it, and holes were what she was for." },
    { t: 'p', text: "“You gave me dates for everything on that bus,” she said. “Everything. The girlfriend has dates. The sister has a time of day. The fountain has a *minute;* you made me watch you fall in it twice. Your ex has a coffee and a dock. And then there’s a friend.” She held up a finger in the dark. “A friend who telephones. A friend who sits on stairs at four in the morning. A friend who is asleep in your room when the door goes, and who has lunch with you on orders from two houses. Four entries. More than anyone. And she has no date of her own. She doesn’t *do* anything, in your account. She telephones and she sits. She’s in every room and she’s never the subject of a sentence.” She let the finger down onto his chest. “That’s not an omission, Kincaid. That’s a *lacuna.* Lacunae are where the thesis is.”" },
    { t: 'p', text: "He did not say anything." },
    { t: 'p', text: "“And at dinner your brothers drank to a piece of furniture,” Immy said, “and you looked at your plate.”" },
    { t: 'p', text: "He had not known she had seen that. He had known she had seen that." },
    { t: 'p', text: "“So.” She lay back down on his arm and spoke to the ceiling, working it through out loud, the way she did at the front of Lowell’s room. “Somebody. Not here. Not available, or she’d be here tonight instead of me, and you’d be in a much worse mood about it. She’s somebody’s. Or she’s being careful. Or both.” She held up a hand. “Don’t tell me which. Don’t tell me who. I meant it on the bus. I’d look her up, and then I’d have to have an opinion, and I have too many already.”" },
    { t: 'p', text: "He lay in the dark with her head on his arm and said nothing at all, and she let the silence go on, and seemed to like it." },
    { t: 'p', text: "“You’re very quiet,” she said eventually, “for a man who’s just been reviewed.”" },
    { t: 'p', text: "“It was a good review.”" },
    { t: 'p', text: "“It was a *glowing* review. The methodology was a little unorthodox.” She was smiling; he could feel it against his skin. Then she was quiet for a moment, and when she spoke again her voice had gone back to the porch voice, the plain one with nothing funny in it, and she checked once more, looking at him." },
    { t: 'p', text: "“Are you sad right now?”" },
    { t: 'p', text: "He thought about it. He gave it the honest attention she had given everything all day." },
    { t: 'p', text: "“No,” he said." },
    { t: 'p', text: "“Then we’re inside the rule.” She settled. She put both her feet, which were freezing, flat against his shins, and when he flinched she said, “That’s the cost of the review,” and left them there." },
    { t: 'p', text: "She was not hurt. He had watched for it twice now, at the bus and in the dark, and it was not there. She had asked him for a true account and he had given her one with a hole in it, and she had found the hole and named it and liked it, and had not once asked him to fill it in. She had not asked him for anything." },
    { t: 'p', text: "She talked a while longer, more slowly. She had a theory about Vilna, about the stores at Vilna, how there had been food there, mountains of it, and the army had come in out of the snow and torn the place apart and still starved, because nobody could find anybody to sign for it. “Nobody to sign,” she said. “That’s the whole retreat. There was bread, and there was nobody left who could—”" },
    { t: 'p', text: "She stopped. He waited for the rest of the clause. It did not come. Her breathing had gone long and slow against his ribs, and her hand had gone loose on his chest, and she was asleep, mid-sentence, at Vilna, with her cold feet on his shins." },
    { t: 'p', text: "He lay there. The heater ticked. Her hair was in his mouth a little and he did not move it. He was, he found, happy: not relieved, not distracted, not anything you would have to explain. He had been happy for about five hours, without interruption, which he could not remember happening since some time before the lake." },
    { t: 'p', text: "The red numbers on the clock by the bed said 12:48." },
    { t: 'p', text: "Up in Bloomington there was a telephone, and a girl who did not much care how late. He had said he would call. Flexibly." },
    { t: 'set', fx: { flag: { immyGuessed: true, theresSomebody: true } } }
  ],
  next: 'cabin_porch'
});
