// S5E06 brother_k — "Brother K" — SET PIECE (Friday) — TIER-1 (Wes/Caroline; Reid). VISIT #4, Friday. Fri Aug 6, 2010, 3:40 – 5:15 PM CDT.
// The north field, then the group's blanket by the fountain. DECISIONS S5E06 Q2, every clause:
//   Reid sees Wes talking to a girl he has just met (Freya Lund, 19; group F's the_rail); Reid delighted TWICE (that it is Wes; then
//   the girl), suspicion relieved: reid.radar -1 (8 -> 7; never rises); Reid drags Caroline over; a while with the group; Rhett, Sully,
//   Kasia, Teo each notice (ONE exterior beat apiece; nobody says it aloud); Yesenia and Freya do not (controls); Reid charms Freya on
//   Wes's behalf; Caroline's private couple of words (DECISIONS ROUND 2 Q1, USER): "I hate this. That is all. I wished it said."
//   ("I wished it said." is her own Wabash sentence, S5E01, May 15, reused knowingly; Wes recognizes it. NO plan for Saturday is made here:
//   the gate and the train are set on the 1:10 AM call, and the fountain side is hers to name on Saturday.)
// FRIDAY: ZERO Wes/Caroline touches. She is "Whitlock"; he is "Kincaid", SIX times from her (Sully counts; sc 16 reports "Six"):
//   (1) "Of all the fields." (2) the drain (3)(4) the loud ones / a catcher (5) concrete, to Freya (6) the goodbye.
// "Brother K's got a couple of girls" is REID'S; Caroline never touches it (thumb to the tie-wire, once). Reid does not see the wire.
// [S] one line, Reid's: "Care bailed on Mom's thing. Sean flew in and everything." Sean's NAME only; nobody explains. s5SeanParty.
// ROUND 2 Q3 (USER): the Sharpie number on the back of his LEFT hand, below the watch: seven digits and an *F.* s5LollaNumber 'hand'.
// Wes says nothing false all afternoon. Caroline never asks Freya's name, school or anything (the name is offered, not asked for).
// DEVIATION: the sheet's "found a kid in a basement" is corrected to the ledger (Owen Renner, found on a Briscoe stair landing, Oct 2009;
//   Reid: "The kid you found in the fall... I vouched for that kid.").
// fx: reid.radar -1; caroline.jealous +1 (guarded at 30). Flags: s5ReidRelieved, s5SeanParty, s5LollaNumber.
PART('brother_k', {
  title: "Brother K",
  location: "Chicago · Grant Park, the north field",
  time: 'Fri Aug 6, 2010 · 3:40 PM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "It was Reid Halloran’s face, eight inches off, and burnt in a new way. The nose had peeled and been burnt again over the peeling. Across the forehead ran a white stripe where a cap had sat for nine days in a boat. He had on a polo shirt the color of a lime and he was holding the new telephone, in its rubber bumper, like a man who had been interrupted filming something." },
    { t: 'p', text: "“Brother K! No. *No.* In a field!” He had Wes by both shoulders and shook him once, to see that he was real. “I’m walking, I see a guy at a fence, I go, that’s a Kincaid neck. That’s a Carmel neck. Strand’s got you up here every other week, I love it. You’re a resident. You should be getting mail.”" },
    { t: 'p', text: "“Reid. How was Ontario?”" },
    { t: 'p', text: "“Nine days. I caught a pike. I’m not going to tell you how big, I’m going to show you, I’ve got it on here, Care’s seen it forty times—” And then he saw the girl." },
    { t: 'p', text: "She was a foot from Wes’s elbow, with a ballpoint pen in her fist and half a stage drawn up her forearm, looking at Reid as a person looks at weather. Reid looked at her. He looked at the pen, and at Wes, and at how near to each other the two of them had been standing when he came up." },
    { t: 'p', text: "Wes watched it happen. The first gladness had been all on top. This one came up from underneath, and as it came something else went out of Reid’s face, something Wes had not known was in it until he saw it leave. It went as a tide goes, in no hurry, and it left the whole beach. He did not think that Reid knew he had been carrying it." },
    { t: 'set', fx: { stat: { 'reid.radar': -1 }, flag: { s5ReidRelieved: true } } },
    { t: 'p', text: "“Well,” said Reid. He put out his hand to her. “Reid Halloran. I represent this man. Informally; he doesn’t know. He’s the best guy in the state of Indiana and he will not tell you one thing about himself, so you’re going to have to go through me.”" },
    { t: 'p', text: "“Freya.” She shook the hand. “Does he have a rate?”" },
    { t: 'p', text: "“For you? We’ll talk.” He was already turning. He cupped his free hand to his mouth and bellowed across forty people and a stroller. “*Care! Look who I found!*”" },
    { t: 'p', text: "She came through the crowd sideways, as she went through any crowd, without touching it. She had on a straw hat and dark glasses and a pale sleeveless dress of the kind she would have called a concession. The small gold watch was on her left wrist. There was a twist of black wire through its band, with a bad place in the second turn, and it was out in the sun where anybody could have seen it." },
    { t: 'p', text: "She saw him. Then she saw the girl with the pen." },
    { t: 'p', text: "It took half a second. Nothing in her face moved. The hand that held her water bottle closed, and the plastic made one small sound, and opened again." },
    { t: 'p', text: "“Kincaid,” said Caroline. “Of all the fields.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“And this is Freya,” Reid said, “who is in *sound,* and who has been very patient with him.”" },
    { t: 'p', text: "“Caroline Whitlock. How do you do.” She gave the girl her hand, and with it the whole of her attention, for exactly as long as manners required. She had not asked for the name. It had been handed to her, and she thanked Reid for it with a movement of her head, and after that she did not ask the girl one thing. Behind the dark glasses her eyes went once to the pen, and from the pen to the bare forearm with a stage on it, and came off." },
    { t: 'if', cond: "s['caroline.jealous'] < 30", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] },
    { t: 'p', text: "“We’ve got a blanket,” Wes said. “By the fountain. Strand’s on it.”" },
    { t: 'p', text: "“*Strand’s* on it,” said Reid, and marched them there." },
    { t: 'card', kind: 'time', text: "4:05 PM · the blanket" },
    { t: 'p', text: "It was Teo’s blanket, a gray moving pad out of the Lambda Nu kitchen. Rhett lay along one side of it on an elbow in a linen shirt. Sully sat cross-legged with his lemonade. Teo and Yesenia had the corner with the laminated schedule between them, and Kasia was on her knees with the little silver camera, shooting the fountain through other people’s legs." },
    { t: 'p', text: "Reid went round the blanket like a man working a wedding. He had a word for each of them. He had not seen most of them since the spring, and he remembered all of it. Rhett got up to be greeted. “Halloran. You are the color of a ham. Strand approves. Miss Whitlock.” He made her the half bow. She gave him two fingers and “Mr. Strand,” and sat down." },
    { t: 'p', text: "She sat on Reid’s far side." },
    { t: 'p', text: "For an hour she was very good. Wes had watched her do it across rooms for a year. He had not sat four feet from it on the grass with his own friends for an audience. She was bright and even, and she kept a yard of air round herself that moved when she moved. She asked Yesenia about nursing and got a real answer, and asked Sully how many days it was, and said, “A hundred and seventy-five. That is a respectable number of anything,” and Sully went red to the buzz cut. She laughed twice. It was the laugh with a full stop at the end of it." },
    { t: 'p', text: "And she spoke to Wes through other people." },
    { t: 'p', text: "“Mr. Strand, I am told that Kincaid is on your floor. I do hope that the drain has been disclosed to him.”" },
    { t: 'p', text: "“It was in the listing, darling.”" },
    { t: 'p', text: "Then to Teo, over the schedule: “Kincaid will want the loud ones. Kincaid was a catcher. He has no upper register left to protect.”" },
    { t: 'p', text: "Wes said the loud ones were fine. He said it to Teo. It appeared to be how the thing was done." },
    { t: 'p', text: "A band started on the small stage behind the trees, and the blanket got to its feet to see what it was. Caroline stood up on the far side of Reid. Rhett Strand saw her do it. A hot dog man came through and the group shifted, and came to rest, and she was on the far side again. When Reid crossed over to show Sully the pike, she moved round with him, easily, like a thing on a string. That was three. On the porch in Bloomington she had a chair. It was the same chair every Thursday, and it stood next to Kincaid’s. Rhett did not say a word. He looked at Wes once, as a man looks at a seating chart with a name in the wrong place, and then he looked at the pike." },
    { t: 'p', text: "Sully had stopped watching the stage. His lips moved, a very little, as they did at the house when he was keeping a count he did not mean to be caught at. He held out his lemonade." },
    { t: 'p', text: "“Hold this, Carmel.”" },
    { t: 'p', text: "“What for?”" },
    { t: 'p', text: "“No reason.” Wes took it. It was cold and wet, and it was something to do with his hands. Sully did not ask for it back." },
    { t: 'p', text: "Kasia had the camera up for the lot of them. Her finger was on the button. She brought the camera down an inch, and looked over it at Caroline, at the hat and the glasses and the mouth under them, and she put it to her eye again and swung it a little to the right before she shot. It would be a picture of five people and, at its left edge, a shoulder and a wrist. Kasia had sat beside that face through a year of dinners at Kappa Rho. She had never once seen it pointed at him." },
    { t: 'p', text: "Teo said nothing; it was his usual quantity. He had noted two things, and he would have put them in the can ledger if it had a column. Whitlock had not looked straight at Kincaid since she sat down. She had looked at the girl with the pen four times. He got up to stretch, and when he sat down again he was between Reid Halloran and the man holding the lemonade, with a clear line to the path." },
    { t: 'p', text: "“She’s nice,” Yesenia said to him, low, kindly. “A little formal. Was she at the cookout?”" },
    { t: 'p', text: "“She was at the cookout.”" },
    { t: 'p', text: "Freya had sat down by Wes because nobody had told her not to. She leaned over. “Your friends are rich, Indiana.”" },
    { t: 'p', text: "“Two of them.”" },
    { t: 'p', text: "“The rest seem good, though.” She went back to her arm." },
    { t: 'p', text: "Reid would not have it. He got round to her side of the blanket and sat on his heels, and in one minute he had the whole of her. She was from Duluth, she was at DePaul, she had turned nineteen in March, and it was a minor in sound recording that her parents had described as a hobby with tuition. “No. Stop. The *board?* You’re going to be the guy at the board? Care, she’s going to be the guy at the board. That’s the only guy at a concert with a job.” He wanted to know what the two men on the north stage had been doing wrong. She told him, with the pen, and he listened to all of it." },
    { t: 'p', text: "“You must make Kincaid explain concrete to you,” Caroline said to the girl, pleasantly, from the far side. “He does it very well, and only when asked.”" },
    { t: 'p', text: "“He did floors already,” said Freya. “Floors was good.”" },
    { t: 'p', text: "“Then you have had the best of it.”" },
    { t: 'p', text: "“Now I’m going to tell you something about him,” Reid said, “because he won’t. Last fall this man finds a kid on a stairwell. Freshman. Not his kid, not his house, the middle of the night. Kid’s in a bad way. He doesn’t walk by. He stays with him.” He jerked his chin at Wes. “I heard it from four people before I heard it from him, and I never did hear it from him. That’s who you’re drawing on your arm next to.”" },
    { t: 'p', text: "“Reid,” Wes said." },
    { t: 'p', text: "“See? That’s all you get.” Reid laughed, the roguish one, down in his chest, and dropped his voice so that it carried. “Careful, though. Brother K’s got a couple of girls back home. Nothing serious, he tells me.”" },
    { t: 'p', text: "“Is that right, Indiana?”" },
    { t: 'p', text: "“That’s what I told him.”" },
    { t: 'p', text: "Rhett Strand’s eyebrows went up and came down, and he put it away somewhere. Caroline was looking at the fountain. She did not turn her head. Her right thumb went across to her left wrist and found the bit of wire on the watchband, and lay on it, once, and went back to the bottle." },
    { t: 'p', text: "Reid stood up by putting a hand on Wes’s shoulder. He left it there. “You should’ve been up last weekend, man. My mom does a thing, end of July, the whole street, a tent.” He was easy about it, and a little sore on his mother’s account. “Care bailed on Mom’s thing. Sean flew in and everything.”" },
    { t: 'p', text: "Sean was the brother. Wes had had the name for most of a year, and it told him no more now than it ever had. On Sunday he had been told, by telephone, that a party had been left early and that the leaving was noticed. Now he knew who had noticed. That was all he knew. He found that he was looking at her, and that she had the water bottle tipped up, and was drinking from it steadily, with her eyes on the fountain." },
    { t: 'p', text: "“Sorry I missed it,” he said. It was true enough of the tent." },
    { t: 'set', fx: { flag: { s5SeanParty: true } } },
    { t: 'p', text: "“Next year. Okay. Watch this, this’ll kill you. Kasia. Freya. Come here.” Reid had the telephone out at arm’s length, held by its two bottom corners. “You can *see* the person. There’s a camera on the front. You call a guy and it’s his whole face.” Kasia asked him to do it. “I can’t *do* it, you need the wi-fi, and he’s got to have one. Nobody here’s got one. But look, this is where the face goes.” The two girls bent over a black screen. Rhett, who had one, lay back and put his hat over his eyes." },
    { t: 'p', text: "Caroline put her bottle down on the grass. She bent, on the near side of Reid for the first time that afternoon, and did something to the strap of her sandal, which had been perfectly well fastened. It brought her head down to within a foot of where Wes was sitting. She did not turn it." },
    { t: 'p', text: "“I hate this,” she said. It was no louder than the pen had been on the girl’s arm. “That is all. I wished it said.”" },
    { t: 'p', text: "He knew the last sentence. She had used it to him once before, in May, on a picnic table above a river, on the afternoon she told him what she would pretend in front of people and what she would not pretend when it was the two of them. She had a sandal strap and four seconds, and this was the two of them." },
    { t: 'p', text: "He said it to the grass. “It’s said.”" },
    { t: 'p', text: "She stood up, and she was Whitlock. She had not spent a word of it on tomorrow, or on the girl with the pen. Nobody had seen it but Kasia, and Kasia was looking with great attention at a telephone that was not doing anything." },
    { t: 'p', text: "At five Reid looked at the sky, and at the south end, where a great many people were walking in one direction. “That’s us. Care wants to be close; she doesn’t know it yet.” He got Wes by the back of the neck. “Brother K. I’ve got the member-guest tomorrow and Sunday, I can’t get out of it, my dad’s got a guy. Care’s coming back down with Kasia. You’ll keep an eye on her? Don’t let Strand teach her anything.”" },
    { t: 'p', text: "“I’ll keep an eye.”" },
    { t: 'p', text: "It was true. He had not said one false word since a hand came down on his shoulder at the fence. He had been handed her by the man himself, in front of six people, and thanked for it in advance. He had not known an afternoon could cost anything that way." },
    { t: 'p', text: "“And *you,*” said Reid. He reached out, with the manners of a man taking a flower from a vase, and drew the black marker out of Freya’s ponytail, and held it out to her cap first. “Give the man your number. He’s shy.”" },
    { t: 'p', text: "She laughed. She looked at Wes to see whether it was all right, and it was all right; there was no reason on earth he could have given that it was not. She took his left hand and turned it over and wrote on the back of it, below the watch, seven numerals and an *F.* The marker was cold and it squeaked. She wrote slowly, like somebody labeling a tape." },
    { t: 'p', text: "Caroline watched the pen. She watched it for all seven numerals and the letter. She had her glasses on, and her face was pleasant, and she did not look anywhere else." },
    { t: 'set', fx: { flag: { s5LollaNumber: 'hand' } } },
    { t: 'p', text: "“North end, nine,” said Freya. She put the marker back through her hair. “The loud two are done. There’s five of them tonight. Bring the friends, Indiana.” She lifted two fingers at the blanket in general and went off through the crowd to find her roommates." },
    { t: 'p', text: "“*Brother K,*” said Reid. He put a fist into Wes’s shoulder. He was as pleased as if he had caught the pike again." },
    { t: 'p', text: "Caroline had her bag. She said a proper goodbye to each of them, Mr. Strand and Mr. Villarreal, and a real one to Sully, and something into Kasia’s ear. She came to Wes last. She stood a yard off, with the hat on, and nodded." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "They went south. Sully watched them go. He did not say anything, and he did not ask for his lemonade. Wes stood and held it, and looked at the back of his own left hand, where the ink was already drying a flat black in the sun." }
  ],
  next: 'bad_romance'
});
