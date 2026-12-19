// S6E13 a_whole_backstory — "A Whole Backstory" — TIER-1 (sc 17; Group B; target ~2,000). Thu Nov 11, 2010, 3:30 – 4:40 PM. A basement coffee house on Kirkwood (unnamed).
// Nicole Ferraro: 19, sophomore, Elkhart; nursing prerequisites. DECISIONS S6E13-6, S6E13-2/-2a (THE UPFRONT LINE: said ONCE this episode, to her, BEFORE anything; it gets a laugh).
// c13 s6e13c13_hearing (sure | there | cup) -> s6NicoleCoffee. He says all three true things on every option. Fixed: s6NicoleHeard, s6UpfrontLine, s6NicoleAsksNight.
// VARIETY (§15): why him now = she knows the whole backstory, got a specific apology, wants the same room with a different girl in it; what she wants = NOT him:
// her own night back, lights on, present, explicitly no boyfriend; she proposes, he answers.
// NEVER: the line said after instead of before; a promise, a date, "see you again"; pressure from him; Caroline (no name; "her cup" only), Piper's reason, Hannah;
// "Sure." as an answer in his mouth; Nicole as curious-about-him-wants-one-night; Jen villainized; a true count; a real coffee house's name.
PART('a_whole_backstory', {
  title: "A Whole Backstory",
  location: "Kirkwood Avenue · a coffee house, downstairs",
  time: 'Thu Nov 11, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The place was down a half flight from the sidewalk, under a shop that sold beads. It had a chalkboard, and a couch with a blanket over the bad end, and no two chairs alike. It was not the Starbucks. She had been clear about that, and he had not told her why it was funny." },
    { t: 'p', text: "Nicole was already there. She had a table against the brick with her back to the wall. She was in the tan coat, unbuttoned, and the fat white binder was open in front of her to a diagram of a forearm with every muscle a different color. There was a tea beside it with the bag still in. She had not touched it." },
    { t: 'p', text: "She looked up when he came down the steps. She did not smile yet. She had brown eyes. He had spent three hours in her room in October, and he was finding that out now." },
    { t: 'p', text: "He sat down across from her. He had not bought anything. It had not seemed right to carry a cup to this table." },
    { t: 'p', text: "“Okay,” Nicole said. She put her pencil in the gutter of the binder. “I’m hearing you out. That’s what this is.”" },
    { t: 'choice', id: 's6e13c13_hearing', style: 'dialogue', prompt: "*“I’m hearing you out. That’s what this is.”* There are three true things, and she gets all of them. Which one first?", options: [
      { tag: 'The word', text: "“I said ‘sure’ and I knew when I said it that I wasn’t going to call.”",
        fx: { flag: { s6NicoleCoffee: 'sure' }, log: "Thu Nov 11, Kirkwood. Nicole heard me out. I started with the word: I said “sure” and knew I wasn't going to call." },
        blocks: [
          { t: 'p', text: "“You asked me if you could see me again,” Wes said. “I said ‘sure,’ and I knew when I said it that I wasn’t going to call. I knew before I’d finished the word. I typed your building under your name because I hadn’t asked what your last name was, and I walked out.”" },
          { t: 'p', text: "Nicole’s face did not change. Her hand flattened a little on the binder page." }
        ] },
      { tag: 'The night', text: "“I wasn’t there that night. You were in a room with nobody.”",
        fx: { flag: { s6NicoleCoffee: 'there' }, log: "Thu Nov 11, Kirkwood. Nicole heard me out. I started with the night: I wasn't there, and she was in a room with nobody." },
        blocks: [
          { t: 'p', text: "“I wasn’t there that night,” Wes said. “You were in a room with nobody. You stood there with the lamp on and told me you were nervous, and you told me why you were telling me, so I wouldn’t take it for something else. I heard every word of it. And I went ahead like I hadn’t.”" },
          { t: 'p', text: "Nicole’s face did not change. Her hand flattened a little on the binder page." }
        ] },
      { tag: 'The cup', text: "“And then I lifted somebody else’s cup at you like that settled it.”",
        fx: { flag: { s6NicoleCoffee: 'cup' }, log: "Thu Nov 11, Kirkwood. Nicole heard me out. I started with the Union: I lifted somebody else's cup at her like that settled it." },
        blocks: [
          { t: 'p', text: "“A week after, you were in the line at the Union,” Wes said. “You saw me. I saw you see me. And then I lifted somebody else’s cup at you like that settled it. Like you’d nod at a guy from your section. It was the worst thing I did, and it took one second.”" },
          { t: 'p', text: "Nicole’s face did not change. Her hand flattened a little on the binder page." }
        ] }
    ] },
    { t: 'p', text: "He did not stop there. He had come to say three things, and he said the rest of them, in order, and he kept the word *if* out of every one." },
    { t: 'if', cond: "f.s6NicoleCoffee !== 'there'", then: [
      { t: 'p', text: "“You told me you were nervous. You told me why you were telling me, so I wouldn’t think it was something else. I heard it, and I went ahead as if I hadn’t. I wasn’t there. I did everything in the right order and I wasn’t in the room.”" }
    ] },
    { t: 'if', cond: "f.s6NicoleCoffee !== 'sure'", then: [
      { t: 'p', text: "“You asked if you could see me again. I said ‘sure,’ and I knew as I said it that I wasn’t going to call.”" }
    ] },
    { t: 'if', cond: "f.s6NicoleCoffee === 'cup'", then: [
      { t: 'p', text: "“And before the cup there was the door. I kissed your forehead on my way out. I did it because I knew it would get me out of the room.”" }
    ], else: [
      { t: 'p', text: "“I kissed your forehead on my way out. I did it because I knew it would get me out of the room. And a week later, in the line at the Union, I saw you see me, and I lifted somebody else’s cup at you as if that covered it.”" }
    ] },
    { t: 'p', text: "“You asked a straight question and I gave you a word that sounds like yes,” Wes said. “That’s the part I’d take back first.”" },
    { t: 'p', text: "It had taken about two minutes. Upstairs a door opened and shut, and a pair of boots went by the window at the level of the ceiling." },
    { t: 'p', text: "Nicole gave him a long look. It was not unfriendly. It was the look she gave the forearm, when she was deciding whether she had it or only thought she did." },
    { t: 'p', text: "“Okay,” she said. “That’s, like. Accurate.”" },
    { t: 'set', fx: { flag: { s6NicoleHeard: true } } },
    { t: 'p', text: "She picked up the tea at last, and found it cold, and drank some anyway." },
    { t: 'p', text: "“Nobody kisses your forehead who’s coming back,” Nicole said. “I said that to Jen. Those words. And Jen said it to Kyle. And Kyle said your whole name, like it was a brand of truck. And that’s the whole chain of custody.” She set the cup down. “I didn’t start it. I want that on the record. I was mad at Jen for like a week. She was mad *for* me. It’s different, but it’s not that different.”" },
    { t: 'p', text: "“It’s on the record. You said so in the text. I believed you then.”" },
    { t: 'p', text: "“And the girlfriend part was me. The girl with the pearls. I decided that, off of one coffee. I’m the one who said it out loud.” She looked at him directly. “She got dragged for it, and she didn’t do anything. I’d take that back first.”" },
    { t: 'p', text: "“That one wasn’t yours to know. It was her cup, and I’m the one who lifted it.”" },
    { t: 'p', text: "She accepted that. He saw her put it down." },
    { t: 'p', text: "“So then,” Nicole said, and something in her face began to give, “I hear the rest.”" },
    { t: 'p', text: "She counted it off on the rings of the binder, one ring to an item, with her pencil." },
    { t: 'p', text: "“You’re the Zeta stairs guy. I didn’t know there *was* a Zeta stairs guy. There’s an A-D-Tau girl. Twice. The same one, two times, which, okay. There’s a whole hashtag, and somebody had to explain it to me in the dining hall with a napkin.” Click. Click. Click. “Somebody on my floor said twenty. I said that’s not a real number. She said it might be low.”" },
    { t: 'p', text: "He did not offer a figure, and she held up the pencil in case he was going to. “I don’t want the number. I have a practical tomorrow.” She had reached the last ring. “And now the radio girl says you wanted something more *serious.*”" },
    { t: 'p', text: "She snorted. It was a real one, through the nose, and she looked at him with outrage, as if he had done it on purpose, and then the rest of it came out of her too. He had never heard her laugh like that. In October he had heard her laugh once, and it had been about a bra." },
    { t: 'p', text: "“I’m sorry,” she said, through the laugh. “I’m sorry. I thought I’d been stupid. I thought I was the one girl in Bloomington who didn’t know how it worked. Turns out I was just, like, in a *line.*” She wiped under one eye. “That’s so much better. You have no idea.”" },
    { t: 'p', text: "“You weren’t stupid.”" },
    { t: 'p', text: "“I was a little stupid.”" },
    { t: 'p', text: "“No. Listen.” He waited until she looked at him. “You did the one honest thing anybody did in that room. You said what you were feeling, and you asked for what you wanted, out loud, in order. I’ve been at this school since last August and I’ve seen about four people do that. I was the one who wasn’t there. That isn’t the same as you being stupid. It’s the opposite.”" },
    { t: 'p', text: "Nicole thought about that. She took it in seriously, like a correction on a quiz that had turned out to be in her favor." },
    { t: 'p', text: "“I decided you weren’t worth a whole hate,” she said. “I told Jen that. I gave you, like, a third of one.” She looked into the tea. “I’ve used most of it.”" },
    { t: 'p', text: "“That’s fair. That’s more than fair.”" },
    { t: 'p', text: "“I know. I’m a generous person.”" },
    { t: 'p', text: "“Did Gina pass?” Wes said." },
    { t: 'p', text: "Nicole’s head came up." },
    { t: 'p', text: "“Your sister. The driving test. It was a stop sign or a mailbox.”" },
    { t: 'p', text: "“It was a mailbox. It was *our* mailbox.” She was looking at him very oddly. “Second try. She passed. She’s a menace. You remember Gina?”" },
    { t: 'p', text: "“I heard all of it. The custard stand that closes on Labor Day. Gerald. I said ‘yeah’ three times and I heard every word.” He turned his empty hands over on the table. “That’s sort of the worst part. I wasn’t deaf. I just didn’t answer.”" },
    { t: 'p', text: "“Huh,” Nicole said. She did not say anything else for a moment. It seemed to rearrange something for her, though he could not have said in which direction." },
    { t: 'p', text: "She shut the binder. She shut it with both hands, and the forearm went away. Then she kept her hands on the cover and looked at them. He saw that she had been coming to this since before he walked down the steps." },
    { t: 'p', text: "“So here’s my thing,” Nicole said. “And it’s not what you think. I didn’t hate that you left. I mean, I didn’t love it. But that’s not what I couldn’t get past.” She breathed. “I hated *me* that night. I was so nervous I wasn’t even in the room. I said this whole brave thing, and then I just, like, left my own body and narrated Elkhart at you. I don’t remember what it felt like. I remember the ceiling.” Her eyes came up. “I’ve thought about it for a month. I’d kind of like it back.”" },
    { t: 'p', text: "He understood where the next sentence was going. He understood too that it had very little to do with him. She did not want Wes Kincaid. She had heard a whole backstory and had not been impressed by it. She wanted a night that had been hers and had gone by without her, and he happened to be the other person who had been there." },
    { t: 'p', text: "There was a thing he owed her before she said it. He had worked it out on the walk over, in case. It was the reverse of October, when he had let her say everything and had told her nothing." },
    { t: 'p', text: "“Before you say the next part,” Wes said. “There’s been a lot of public drama around me lately, and most of it I earned. I’m not going to date anybody for a while. You should have that up front this time. Not after.”" },
    { t: 'set', fx: { flag: { s6UpfrontLine: true } } },
    { t: 'p', text: "Nicole stared at him." },
    { t: 'p', text: "Then she laughed again, out loud this time, with her head back against the brick. The whole room turned. A man at the counter with a bicycle helmet on looked around to see what he had missed." },
    { t: 'p', text: "“Wes,” she said. “I *know.* I was some of it.”" },
    { t: 'p', text: "He was laughing too. He could not help it. She had him exactly." },
    { t: 'p', text: "“I’m not asking you to date me,” Nicole said. She had gotten her voice down again, and she leaned in over the binder. “I don’t want a boyfriend. I have anatomy. I have anatomy until May.” She held up one finger. “I’m asking for a do-over. One. With the lights on, and you actually in the room. And me in it. Mostly me in it.”" },
    { t: 'p', text: "“Are you sure?”" },
    { t: 'p', text: "He heard the word as it left him. So did she. Her finger came around and pointed at the middle of his chest." },
    { t: 'p', text: "“And *that* word’s retired,” Nicole said. “You don’t get to say it in my room. Ever. Any form of it.”" },
    { t: 'p', text: "“Yes,” Wes said. “The answer’s yes. I’d like to.”" },
    { t: 'p', text: "“Better.”" },
    { t: 'set', fx: { flag: { s6NicoleAsksNight: true } } },
    { t: 'p', text: "She took the pen out of the binder’s front pocket. It was a fine black one, for labeling. She reached across and took his left hand and turned it over, and wrote on the back of it in small square letters, pressing lightly, as she would have on a diagram." },
    { t: 'p', text: "*8. 2nd floor. end of hall. you know.*" },
    { t: 'p', text: "“Jen’s at Kyle’s,” she said, capping the pen. “I asked her to be. I asked her this morning, so don’t think you talked me into anything down here. I came in with it.”" },
    { t: 'p', text: "“I didn’t think that.”" },
    { t: 'p', text: "“Good. Eight. I have to go look at an actual arm first.”" },
    { t: 'p', text: "She buttoned the tan coat and got the binder up against her chest, and he went up the half flight behind her. It was already going dark on Kirkwood, and it was twenty to five by the Hamilton." },
    { t: 'p', text: "At the top of the steps she stopped with her hand on the rail." },
    { t: 'p', text: "“Hey,” Nicole said. “Thanks for the comma. In the text, in October. Jen made fun of it.” She shrugged inside the coat. “I liked it.”" },
    { t: 'p', text: "She went east toward campus with the binder. He stood on the sidewalk and looked at the back of his hand." }
  ],
  next: 'cove_side'
});
