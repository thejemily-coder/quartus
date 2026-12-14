// S6E03 reach — "Reach" — standard. Group C. sc 13, target 1,400. heat 0.
// Tue Sep 14, 2010, 8:10 PM – Wed Sep 15, 12:40 AM. Tanner's room, second floor of a house on East Eighth [I] he shares with Juice (NOT the Zeta house).
// Halo: Reach on sale 12:01 AM Tue Sep 14 (V; Tanner's midnight copy, the green case); The Walkmen, *Lisbon*, out Sep 14 (V): "Angela Surf City"
//   from Naveen's laptop, only here. Twitter's redesign (Sep 14, V): one aside. Four-player split-screen (V for Reach multiplayer); the jet pack (V).
// Pays *i'm going to be terrible* (he is; Tanner treats it as old news, in action; he does not re-quote his text). Piper's "Go be terrible" was richmond's.
// m9 s6e03m9_side (tanner | juice | manual) -> s6HaloSide. tanner.bond +1 fixed, +1 on 'tanner' (<30). Pays s6HaloFourteenth (no flag change).
// Naveen: the Fifth Paper "suspended" (thread, second touch; Lincoln said it this morning; Naveen does not know; Wes does, and knows whose paper it is).
// He LAUGHS: the first time in the episode (Juice, the jet pack, the cliff). Tanner prays over the pizza; "You look like hell, Kincaid..." / "Liar."
// Call #143, Wed 12:22 AM: Caroline in the Ernie Pyle stairwell, says so first; "I'm in a hallway. Four men are shouting about aliens." / "Then I shall
//   be quick." Four minutes; the lede she cut. Not a warm goodnight; not a fast hang-up. No contractions; no "Wes". calls.count +1.
// DEVIATIONS (canon fixes): the sheet's "Cole took Julie to her sister's wedding" conflicts with canon (Julie is Julie Renner, Owen's mother);
//   replaced by one Cole line from Juice (invited, did not come). The sheet's "Connor student-teaching in Martinsville" conflicts with canon
//   (Connor is Wes's brother, Purdue ME, working in Columbus IN since Jun 7); replaced by a Connor text with his "You good?" rule (the first
//   never counts). Naveen is not the Fifth Paper's webmaster in canon: he mourns it as "a reader".
// NEVER: Reid; the Zeta house; anyone here knowing about Caroline beyond his friend Whitlock (nobody asks who called).
PART('reach', {
  title: "Reach",
  location: "Bloomington · Tanner’s room, East Eighth Street",
  time: 'Tue Sep 14, 2010 · 8:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Tanner’s room was the second floor front of a white frame house on East Eighth, with a porch that leaned and a landlord who did not. It held a bed, a desk, a framed verse from Philippians, and a television much too big for it, which Tanner’s father had driven up from Evansville on the grounds that a man’s first lease deserved one. Juice had the room across the hall. Neither of them said the name of the house they would have been living in this fall." },
    { t: 'p', text: "There were four of them in it. It was the first time all four had been in one room since the fourth floor of Briscoe. Tanner was on the bed with the controller in both hands and the green case on the pillow beside him like a relic. Juice was in the desk chair with his glasses pushed up into his hair. Naveen sat on the floor against the bed with his MacBook open on his knees and a Kindle propped on top of the MacBook, and out of the laptop, low, came a song with a guitar like a tide going out." },
    { t: 'p', text: "“The Walkmen. ‘Angela Surf City,’” Naveen said, before anybody asked. “It came out today. Everything came out today. Twitter changed its whole website today and nobody asked me.”" },
    { t: 'p', text: "“Nobody asks you anything,” said Juice." },
    { t: 'p', text: "“That’s what makes me reliable.”" },
    { t: 'p', text: "Tanner had told Cole Mahler he could come. Cole had said he had a thing. “Mahler has never in his life had a thing,” Juice said, and dealt the controllers like cards." },
    { t: 'p', text: "The pizza came at a quarter to nine. Tanner put the boxes on the bed, and bowed his head over them, and said a grace that was short and sincere and mentioned the game by name, and Juice said “Amen” as a man says it who has been at a lot of Tanner’s meals. Then Tanner looked across the boxes at Wes, properly, for the first time since he came in." },
    { t: 'p', text: "“You look like hell, Kincaid. I say that with love.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Is it a girl or is it accounting.”" },
    { t: 'p', text: "“It’s accounting.”" },
    { t: 'p', text: "“Liar,” Tanner said, with great kindness. “Pass the controller.”" },
    { t: 'card', kind: 'time', text: "9:20 PM" },
    { t: 'p', text: "He was terrible." },
    { t: 'p', text: "He had said he would be, and he was worse. The screen was cut into four, and he kept watching the wrong quarter of it, Juice’s quarter usually, because Juice’s quarter was the one with the most going on. He threw grenades at walls. He found a button that made his man lock up in a glowing shell, invulnerable and useless, and used it at every wrong moment there was, until Juice began calling him the Statue." },
    { t: 'p', text: "Tanner did not treat any of it as news. He handed Wes a fresh controller when the first one’s batteries died and said nothing at all, as a man hands an umbrella to somebody who has always been bad at weather." },
    { t: 'p', text: "Juice, between rounds, addressed Wes’s ancestors, moving back through the generations as through a museum, to a line of Kincaids in the Old World who had never once hit a thing they were looking at. “Probability your ancestors survived a single war,” Juice said. “I want to say zero. I have to say *not zero,* because you exist. It’s the only evidence. It’s weak.”" },
    { t: 'choice', id: 's6e03m9_side', style: 'action', prompt: "Tanner, dealing teams for two-on-two: “Kincaid. Pick.”", options: [
      { tag: 'Tanner', text: "Play on Tanner’s side.",
        fx: { flag: { s6HaloSide: 'tanner' }, log: "Tue Sep 14, Tanner's room. The 4N Halo reunion. I played on Tanner's side and was as bad as I said I'd be." },
        blocks: [
          { t: 'p', text: "He picked Tanner. Tanner looked at him over the controller with a slow, pleased surprise, as if Wes had picked him for a kickball team in the fourth grade, which nobody ever had. They lost every round. Tanner carried him through all of them, and said only, once, “Stay behind me,” as you would say it to a man on ice." },
          { t: 'if', cond: "(s['tanner.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tanner.bond': 1 } } } ] }
        ] },
      { tag: 'Juice', text: "Play on Juice’s side.",
        fx: { flag: { s6HaloSide: 'juice' }, log: "Tue Sep 14, Tanner's room. The 4N Halo reunion. I played on Juice's side. He talked the whole time." },
        blocks: [
          { t: 'p', text: "He picked Juice, on the theory that it was better to be insulted from close range. Juice took it as a hostile act and coached him through every round in the voice of a man reading out a will. “You are a liability. I accept you. Go left. Your other left. You have one left.”" }
        ] },
      { tag: 'The manual', text: "Sit a round out with Naveen and the Kindle.",
        fx: { flag: { s6HaloSide: 'manual' }, log: "Tue Sep 14, Tanner's room. The 4N Halo reunion. I sat out a round on the floor with Naveen and the manual." },
        blocks: [
          { t: 'p', text: "He gave up his controller and sat down on the floor beside Naveen, against the bed. Naveen tilted the Kindle so they could both see it, and they read the control scheme together, like two men reading a hymnal, while Juice and Tanner played each other one-on-one above their heads and neither of them could hit anything either." }
        ] }
    ] },
    { t: 'if', cond: "(s['tanner.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'tanner.bond': 1 } } } ] },
    { t: 'p', text: "Naveen read from the Kindle in a voice for scripture. “*Left trigger: throw grenade. Left bumper: use armor ability.* The armor ability is what Kincaid has been doing. The armor ability is a lifestyle.” He turned a page with his thumb. Then, in exactly the same voice, not looking up: “The paper’s suspended, by the way. The other one. Through fall. I check it every morning anyway. I’m telling you as a reader. Its only mourner.”" },
    { t: 'p', text: "*Suspended.* Lincoln had said it at a quarter to nine that morning, one word, to Ruth Ann’s watch. Naveen had not been in that room and did not know he was quoting anybody. Wes knew, and knew a good deal more about the paper than Naveen did, about who it belonged to and why it slept. He said he was sorry for Naveen’s loss. Naveen accepted it with dignity." },
    { t: 'p', text: "His phone went at ten. It was not anybody it might have been." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CONNOR', items: [
      { from: 'connor', text: "you get reach? columbus had a midnight line. 40 engineers. it was beautiful", time: 'Tue 10:02 PM' },
      { from: 'connor', text: "you good?", time: 'Tue 10:02 PM' },
      { from: 'connor', text: "you good?", time: 'Tue 10:03 PM' }
    ] },
    { t: 'p', text: "The first one never counted. That was Connor’s rule, and had been for years. Wes answered the second." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CONNOR', items: [
      { from: 'wes', text: "playing it. terribly. good tonight.", time: 'Tue 10:04 PM' }
    ] },
    { t: 'card', kind: 'time', text: "11:40 PM" },
    { t: 'p', text: "It was Juice who did it, near midnight, on a map built on a cliff over an ocean." },
    { t: 'p', text: "He was explaining, at length, with the pizza crust in one hand and the controller in the other, why he was the best player in the room. It had to do with spatial reasoning and organic chemistry. As he explained it, he put on the jet pack. He rose off the cliff in a steady, confident column, still talking, out over the water, and the fuel ran out, and he hung there for one beautiful second in his quarter of the screen while his own voice went on describing his gift, and then he dropped straight down into the sea." },
    { t: 'p', text: "Wes laughed." },
    { t: 'p', text: "It came up out of him before he knew it was there, the kind that hurts under the ribs and will not stop when it is told to. He bent over the controller with it. Tanner started laughing at him laughing, and Naveen took a photograph, and Juice said with enormous dignity, “The wind took me,” which made it worse. Wes laughed until his eyes ran." },
    { t: 'p', text: "When it let go of him he sat back against the wall, wiping his face with the heel of his hand, and found that he could not remember the last time. Since when, he could not have said. Then he could. Thursday." },
    { t: 'card', kind: 'time', text: "12:22 AM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 12:22 AM' }
    ] },
    { t: 'p', text: "“I am in the stairwell at the paper,” Caroline said, before anything. “There is nobody on it.”" },
    { t: 'p', text: "He was already out of the door with it, into a hallway with one bulb and a bicycle on the wall. “I’m in a hallway. Four men are shouting about aliens.”" },
    { t: 'p', text: "“Then I shall be quick.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "She was quick. She had a second-day story on the county’s bus routes for the morning, and she told him the lede she had cut. She said it to him exactly, at the even rate she used for copy, with the stops put in." },
    { t: 'p', text: "“*For thirty-one years the same woman has driven the bus that turns round at the end of a gravel road in the north of the county, and last week the board voted to sell it.*”" },
    { t: 'p', text: "“That’s good.”" },
    { t: 'p', text: "“It is very good. That is why it is gone. The board did not vote to sell her. It voted to sell the bus. A lede that makes a reader feel what the facts have not yet earned is a lie with good manners.” Behind her a door banged somewhere far down the stair, and she waited for it to finish. “The new one begins with the number of routes. It is accurate and nobody will read past it.”" },
    { t: 'p', text: "Through the door he could hear Juice demanding a recount. He did not tell her about the laugh. It was too new to give away." },
    { t: 'p', text: "She talked for four minutes, all of it about a bus. He heard the anger in what was left out of it: not one question, not his name, not a word about the car that morning. She did not say goodnight warmly. She did not hang up fast either. There was a silence at the end of it, on a stair across town, while she stood in it and did not go." },
    { t: 'p', text: "“Goodnight,” she said, at last, the word set down whole and level, like a cake." },
    { t: 'p', text: "When he went back in, nobody asked who it had been. Juice looked up, thought about saying a probability, and visibly did not. Tanner held out the controller." },
    { t: 'p', text: "He played two more rounds and was terrible in both of them. At twenty to one he walked home down Eighth Street with Naveen’s song going round in his head, the place inside his lip where she had bitten him, and the laugh still sore under his ribs like a thing he had lifted." }
  ],
  next: 'the_l'
});
