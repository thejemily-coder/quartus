// S4E11 run_through — "Scoundrel" — TIER-1 (Caroline at the table). The Commons, the table under the clock; the walk outside.
// Tue Apr 27, 12:15–1:10 PM. Wes, Caroline, Reid. "Hey, Soul Sister" on the speakers (title only). She is first, with his tray; "Mr.
// Renner speaks today. In his own voice. I am told nobody is typing him." She is looking at the tray when he arrives (he notices; no name
// for it yet). REID'S JOKE (Q2): "Brother K and the *Mennonite.*"; "Care, did you *know* about this?" / "I was told first. I gather that
// is the custom." m6 s4e11m6_joke (laugh | tray). She goes: "Reid. Three o'clock. Stand up straight." / "Kincaid. Tonight, the table."
// THE ASIDE (Q2 + Q2 ADDENDUM): arm round his neck, laughing; "lovable scoundrel"; "run through this one"; "not judging the methods... be careful about where... Perception. Like we talked about." (S4E04 callback); "Girls keep a map"; Wes: "the way people say traffic"; "the roommate"; Reid would hear about it until
// he is dead ("You know how they get."). c5 s4e11c5_reid (not | serious | laugh); Reid satisfied on all ("Whatever Mennonites get.
// *Hymnals.*"). WHAT ANNOYS HIM: Reid's picture of CAROLINE, not of himself (interior only; Reid not corrected; right hand to left wrist).
// NEVER: Wes correcting Reid aloud; radar moving; "backup boyfriend"; Whitney/Dani/a number from Reid; Caroline flinching; "Easy.";
// "girlfriend"/"dating"/"together". Flags: reidJoke, reidAside, toldFirst, s4e11Reid. Stats: none.
PART('run_through', {
  title: "Scoundrel",
  location: "The Commons · the table under the clock",
  time: 'Tue Apr 27, 2010 · 12:15 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "She was there first. She was always there first on a Tuesday, at the table under the clock, with her own tray squared in front of her and his beside it, already made: the turkey on wheat, the fries, the coffee black, the fork laid across the napkin. Everything on it was right. It had been right since March." },
    { t: 'p', text: "Overhead, the Commons speakers were playing “Hey, Soul Sister” for what Wes estimated was the ninth day running. Nobody had chosen it. It was simply in the building now, like the radiators." },
    { t: 'p', text: "His face did the thing when he saw her. It had done it all year. Eight days ago, on a dark path, she had told him that she had come to care for it and would be disappointed if it stopped, and it had not stopped. It came up across forty yards of tables and trays and backpacks and arrived at her." },
    { t: 'p', text: "She was looking at the tray." },
    { t: 'p', text: "She went on looking at it while he crossed the forty yards, and while he pulled out the chair, and while he sat. She was not reading anything on it. Then she looked up, and it was a perfectly good look, with the smile in it at the right size, and she said, “Kincaid.” It was the public one." },
    { t: 'p', text: "He noticed. He did not know yet what to call it, so he did not call it anything. He picked up the fork." },
    { t: 'p', text: "“It is hearing day across the street,” she said. That was all she was going to say about across the street; he could hear the door of it being kept. “Three o’clock, Bryan Hall. Mr. Renner speaks today. In his own voice. I am told nobody is typing him.”" },
    { t: 'p', text: "He had told her that himself, weeks ago, on a stair. *I say it. Me. Nobody types me.* She gave it back to him exactly, as a thing he had lent her, folded the way he had handed it over." },
    { t: 'p', text: "“I hope he does it,” Wes said." },
    { t: 'p', text: "“So do I.” She stirred her tea. She did not need to stir it. “I should like a world in which Mr. Renner says a thing in a building where it counts.”" },
    { t: 'p', text: "Reid came through the far doors at twelve thirty-one in a navy blazer and a tie the color of money, with his hair still wet at the back. His house was in front of a Dean in two and a half hours, and he was the most relaxed man in the building. He stopped at two tables on the way over to shake hands. Since March he had dropped in on Tuesday lunches as a man drops in on a club he pays dues to and rarely uses. He swung a chair round from the next table and straddled it backward, with his forearms folded on the top rail." },
    { t: 'p', text: "“Brother K.” He pointed at Wes. “I was *screaming* for you guys Saturday. The exchange. Lap one-ninety, your red-haired guy catches the bike with one hand and a Coke in the other. Ask anybody. I lost my voice. Jimmy had to order for me at dinner.”" },
    { t: 'p', text: "“Sully had no Coke.”" },
    { t: 'p', text: "“In my memory he had a Coke.” Reid leaned in. His eyebrows went up and stayed up. “*So.* Brother K and the *Mennonite.* I saw a bench on Sunday. I have been thinking about that bench for two days.” He swung round to Caroline, thrilled. “Care. Did you *know* about this?”" },
    { t: 'set', fx: { flag: { reidJoke: true } } },
    { t: 'p', text: "Caroline lifted her tea. “I was told first,” she said pleasantly, to the cup. “I gather that is the custom.”" },
    { t: 'set', fx: { flag: { toldFirst: true } } },
    { t: 'p', text: "“Told *first.* Listen to her. It’s like a *treaty.*” Reid reached across and took a fry off Wes’s tray and ate it. “No, I love it. I love it. She’s a great girl. She can serve, too. You’ve seen her serve. Jimmy says in co-rec she put eleven in a row over the net, underhand, like she was feeding chickens.”" },
    { t: 'choice', id: 's4e11m6_joke', style: 'action', prompt: "*She can serve, too.*", options: [
      { tag: 'Laugh', text: "Laugh.",
        fx: { log: "Tue Apr 27, the Commons. Reid joked about Ruth Ann at lunch. I laughed." },
        blocks: [
          { t: 'p', text: "Wes laughed. It was a fair joke and it was true; he had been on that court in February, and the other side had stopped laughing at the underhand by the sixth one. Reid pointed at him, delighted to be laughed at, the way he was always delighted." },
          { t: 'p', text: "“*See?* He knows. He was there.”" }
        ] },
      { tag: 'Tray', text: "Look at the tray.",
        fx: { log: "Tue Apr 27, the Commons. Reid joked about Ruth Ann at lunch. I looked at my tray." },
        blocks: [
          { t: 'p', text: "Wes looked at his tray. The turkey on wheat was cut corner to corner, which was how he liked it and which he had never once mentioned to anyone." },
          { t: 'p', text: "“Look at him. He’s *shy.*” Reid hit the table with the flat of his hand, delighted. “Brother K’s shy. I’ve seen everything now. I’ve seen a man blush in a dining hall.”" }
        ] }
    ] },
    { t: 'p', text: "Caroline finished her tea in exactly the time it takes to finish a cup of tea. She set the cup in its saucer and the saucer on the tray, and stood, and lifted her bag to her shoulder." },
    { t: 'p', text: "“I have a one o’clock.” She stopped behind Reid’s chair. “Reid. Three o’clock. Stand up straight.” She put her hand on his shoulder for a moment as she passed, a light touch, on the blazer, the way she might have straightened his collar." },
    { t: 'p', text: "Then, to Wes, from a step away: “Kincaid. Tonight, the table.”" },
    { t: 'p', text: "“Tonight.”" },
    { t: 'p', text: "She went off between the tables with her tray, toward the belt, and set it there, and went out through the doors into the sun. She had not been unfriendly to a single syllable. He went back over all of them anyway and could not find the one that was wrong." },
    { t: 'card', kind: 'location', text: "Outside the Commons · 12:51 PM" },
    { t: 'p', text: "Reid stood up as soon as the doors had shut behind her." },
    { t: 'p', text: "“Walk me out, Brother K.”" },
    { t: 'p', text: "Outside it was warm again, warm enough that the walk was full of people in shorts who had put them away for the race. Reid put an arm round Wes’s neck at the bottom of the steps and walked him along like that, laughing already, the way a man walks a little brother home who has been caught at something." },
    { t: 'p', text: "“Okay. Real quick. Because I *like* you.” He shook him gently by the neck. “The fountain. You know the fountain. Brown County. And now, what. A week later. Care’s *roommate.*” He laughed out loud, at the sky. “You’re a scoundrel. You know that? You’re a lovable scoundrel, and I respect the hell out of it, I do. But.”" },
    { t: 'p', text: "He took his arm back and held up one finger between them." },
    { t: 'p', text: "“Tell me you’re not just gonna run through this one. Tell me there’s, like, a dinner in it. A plan. A tablecloth. You’re serious about the roommate, with the whole—” he waved a hand at the general shape of a future, a restaurant and a corsage “—in mind. Right? Because if you do the roommate dirty, Brother K, I will hear about it until I am *dead.* You know how they get. It’ll be six weeks of who said what to who in a hallway. I’ll have to have *opinions.* I can’t do it, man. I have a house in front of a Dean.”" },
    { t: 'p', text: "“And hey. I’m not judging the methods.” He put a hand on his heart, solemn for very nearly a full second. “Hand to God, Brother K. Methods are your business. More power to you. It’s spring, you’re single, have a *time.* Just be careful about *where,* you know?” He dropped his voice, a man passing along a tip at a racetrack. “Perception. Like we talked about. Girls keep a map, man. All of them. Which porch, which night, whose car was out front at what hour. They will never once forget an address, and they cannot remember where they parked.” He laughed, delighted with that one, and pointed at Wes as if Wes had said it. “So. Pick your venues.”" },
    { t: 'p', text: "He said all of it grinning, and waited, with his tie blowing a little to one side." },
    { t: 'choice', id: 's4e11c5_reid', style: 'dialogue', prompt: "*Tell me you’re not just gonna run through this one.*", options: [
      { tag: 'Flat', text: "“I’m not running through anybody.”",
        fx: { flag: { reidAside: true, s4e11Reid: 'not' }, log: "Tue Apr 27, outside the Commons. Reid pulled me aside to ask if I was serious about Ruth Ann. I told him I'm not running through anybody." },
        blocks: [
          { t: 'p', text: "“I’m not running through anybody,” Wes said." },
          { t: 'p', text: "It came out flatter than he meant. Reid did not hear it as flat. He heard it as a man putting his hand up in court." }
        ] },
      { tag: 'Truth', text: "“It’s talking, Reid. That’s all it is yet. I’m taking it seriously.”",
        fx: { flag: { reidAside: true, s4e11Reid: 'serious' }, log: "Tue Apr 27, outside the Commons. Reid pulled me aside to ask if I was serious about Ruth Ann. I told him it's talking, that's all it is yet, and I'm taking it seriously." },
        blocks: [
          { t: 'p', text: "“It’s talking, Reid. That’s all it is yet.” Wes looked at him straight. “I’m taking it seriously.”" },
          { t: 'p', text: "“*Talking.*” Reid put a hand on his own heart. “Listen to him. He’s got the vocabulary. Somebody’s been briefing him.”" }
        ] },
      { tag: 'Joke', text: "Laugh. “Scoundrel’s generous.”",
        fx: { flag: { reidAside: true, s4e11Reid: 'laugh' }, log: "Tue Apr 27, outside the Commons. Reid pulled me aside and called me a lovable scoundrel. I laughed and said scoundrel was generous." },
        blocks: [
          { t: 'p', text: "Wes laughed, because there was nothing else to do with it. “Scoundrel’s generous.”" },
          { t: 'p', text: "“It *is* generous. I’m a generous guy.” Reid looked enormously pleased with both of them. “And you didn’t say no. I noticed you didn’t say no.”" },
          { t: 'p', text: "“I’m not going to do her dirty, Reid.”" }
        ] }
    ] },
    { t: 'p', text: "“That’s my guy.” Reid was satisfied, instantly and completely, because he had wanted to be. “That’s all I needed. Dinner. Flowers. Whatever Mennonites get.” He thought about it. “*Hymnals.*”" },
    { t: 'p', text: "He clapped Wes twice on the chest with the flat of his hand, and pointed at him walking backward, and turned and went off up the walk toward Bryan Hall to stand up straight in front of a Dean. Two girls on the grass waved at him. He waved back with both hands." },
    { t: 'p', text: "Wes stood where he had been left." },
    { t: 'p', text: "It was not the picture of himself. That one was fair. He had come into this week off a spring that a whole row had a summary of, and the summary was not wrong in its numbers, and a man who had done what he had done since the first of April had no standing to object to *scoundrel.* Reid was the only person on Jordan who had said it to his face, and he had said it with his arm round Wes’s neck. There were worse ways to be told." },
    { t: 'p', text: "It was the picture of her." },
    { t: 'p', text: "*You know how they get.*" },
    { t: 'p', text: "He had been on the telephone with Caroline Whitlock most nights since August. He had heard her on Senate primaries and on duck, on a woman in winter white, on Hobsbawm, on the comma, on why a man who reads a speech off cards should at least shuffle the cards first. He had heard her angry, and frightened, and once, on a path, unable to finish a sentence. He had never once heard her complain about who said what to whom in a hallway. Not once. She did not traffic in it. She would not pick it up off the floor. On Saturday night she had been handed the biggest piece of hallway news of her spring, about her own roommate, in her own room, and what she had said about it, as far as he could tell, was one word. Then on Sunday she had rung him at the usual hour and asked him which tie he was wearing to a police station." },
    { t: 'p', text: "*Girls keep a map.* Reid said *girls* the way people say *traffic:* one thing, everywhere, that happened to you. Wes did not know a woman it fit." },
    { t: 'p', text: "And Reid had been going with her for two years, and had just stood on this walk in the sun and described somebody else." },
    { t: 'p', text: "It was none of his business. That was the trouble with it. He was angrier than the conversation deserved, at a man who had been nothing but kind to him for a whole school year, about a thing he could not say out loud to anybody, and there was nowhere to put it. A girl went past with a frisbee. The doors behind him opened and let out four bars of the same song." },
    { t: 'p', text: "He put his right hand round his left wrist instead, over the watch, and held on until the doors had shut again." }
  ],
  next: 'session_fifteen'
});
