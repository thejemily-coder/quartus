// S5E03 eighteenth_street — "A Street" — TIER-1 (Wes/Caroline). Sat Jun 12, 2010, 5:15 AM–3:30 PM CDT.
// Wrigleyville; Pilsen (West 18th) [S] EXTERIOR ONLY; a bar on 18th. Visit #1, day two. Heat 3, non-sexual.
// 5:15 SULLY *120.* m13 s5e03m13_sully (number | Beverly | nothing; sully.bond +1 on first two). 10:40 Rhett on the steps in the
// robe sees the Saab: "Mr. Strand." / "Miss Whitlock." (half-bow if c7 = truth) and nothing else: s5RhettSaw, exposure +0.
// Pilsen: her cover "a story I'm thinking about"; his one sentence of Jan 2; she SLOWS at one building, does not stop; narration
// reports pace only. c9 s5e03c9_building (look where she looks | look at her | greyed "Ask." lockedHint "Rule four.").
// The bakery (new wording; "Eat, Kincaid." is spent). The bar, 1:30 kickoff: USA–England, England in the fourth minute; she is
// suspected of being English and enjoys it. c10 s5e03c10_cheer (feet | sit | tie now): the equalizer, 1–1; THE FAILED TIE handed
// over in every version; "a very good failure"; filed "under June" (drawer line not requoted). A draw. The arm. The curb.
// Ledger over sheet: on Jan 2 (s2e07) the window was on the THIRD floor, with lights in four colors; kept so here.
// NEVER: what the building is; Sean; her explaining; Wes asking; Rhett speaking to Wes about it; Sully and Wes meeting.
// Flags: s5SullyOneTwenty, s5RhettSaw, s5PilsenWalk [S], s5e3Building, s5e3Cheer, s5TieDelivered.
PART('eighteenth_street', {
  title: "A Street",
  location: "Chicago · Wrigleyville, then West 18th Street",
  time: 'Sat Jun 12, 2010 · 5:15 AM CDT',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "120.", time: 'Sat 5:15 AM' }
    ] },
    { t: 'p', text: "The futon had a bar across the middle of it and he had slept on both sides of the bar. The window unit was running in the other room. A hundred and twenty. It had come from a bedroom in Beverly, twenty minutes south of where he lay, and it was the first one he had ever got in the same time zone it was sent from." },
    { t: 'choice', id: 's5e03m13_sully', style: 'phone', app: 'sms', thread: 'SULLY', prompt: "*120.*", options: [
      { tag: 'The number', text: "120.", sms: "120.", time: 'Sat 5:16 AM',
        fx: { stat: { 'sully.bond': 1 }, flag: { s5SullyOneTwenty: 'number' }, log: "Sat Jun 12, 5:15 AM. Sully's hundred and twenty. I sent the number back." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "ok", time: 'Sat 5:16 AM' }
          ] },
          { t: 'p', text: "He did not say where he was sending it from. A number did not need an address." }
        ] },
      { tag: 'Close', text: "120. beverly's twenty minutes from here.", sms: "120. beverly's twenty minutes from here.", time: 'Sat 5:16 AM',
        fx: { stat: { 'sully.bond': 1 }, flag: { s5SullyOneTwenty: 'beverly' }, log: "Sat Jun 12, 5:15 AM. Sully's hundred and twenty. I sent it back and told him I was twenty minutes away." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "ur in CHICAGO", time: 'Sat 5:17 AM' },
            { from: 'sully', text: "dont tell me why. yard till 6 then my sisters got me. next time carmel. 120", time: 'Sat 5:18 AM' }
          ] },
          { t: 'p', text: "Next time. Neither of them was going to cross the twenty minutes this weekend, and both of them knew it at seventeen past five." }
        ] },
      { tag: 'Monday', text: "Leave it till Monday.", noSend: true,
        fx: { flag: { s5SullyOneTwenty: 'monday' }, log: "Sat Jun 12, 5:15 AM. Sully's hundred and twenty. I didn’t answer it from Chicago." },
        blocks: [
          { t: 'p', text: "He turned the phone face down on the milk crate. He would send it Monday, from the truck, where he always sent it. It lay there, owed, and he did not get back to sleep." }
        ] }
    ] },
    { t: 'p', text: "At twenty to eleven he was on Mr. Strand’s pavement, as instructed, in the red hat. Rhett was on the front steps above him with a cup of coffee and the *Tribune,* in the silk robe. He had brought it up from Bloomington for the summer like a man traveling with his own flag." },
    { t: 'p', text: "An old navy Saab came down the block and stopped at the curb. The top was up. The passenger window went down, and Caroline leaned an inch toward it across the seat." },
    { t: 'p', text: "“Mr. Strand.”" },
    { t: 'if', cond: "chose('s5e03c7_rhett', 0)", then: [
      { t: 'p', text: "Rhett stood. He gave her half a bow from the top step, with the cup held out to one side so as not to spill it. “Miss Whitlock.”" }
    ], else: [
      { t: 'p', text: "Rhett had the cup halfway to his mouth. It stopped there. “Miss Whitlock.”" }
    ] },
    { t: 'p', text: "That was all. He was a man with a line for everything, and Wes waited for it with one hand on the door, and it did not come. Rhett had been standing in Dunn Meadow, in the first fall, when Reid Halloran walked up to this girl. He knew whose she was. He watched the Saab pull out with his cup where he had left it, and he did not call anything after it." },
    { t: 'set', fx: { flag: { s5RhettSaw: true } } },
    { t: 'p', text: "“Mr. Strand saw me,” Caroline said, at the first light." },
    { t: 'p', text: "“He did.”" },
    { t: 'p', text: "“He said two words. I have known him since October and I have never heard him stop at two. I find it a good deal more alarming than a speech.” She changed gear. “How is the futon?”" },
    { t: 'p', text: "“It’s got a bar in it.”" },
    { t: 'p', text: "“They do. It is how one knows one is a guest.”" },
    { t: 'p', text: "She drove south for a long time, by streets and not the expressway, with the top up in that heat and no remark about it. She parked on West 18th Street, and came round the car, and took his arm." },
    { t: 'p', text: "“This is a story I’m thinking about,” she said, before he had so much as looked up the block. “That is what we are doing here, should anybody ask. Nobody will.”" },
    { t: 'p', text: "He had been on this street once. On the second of January he had sat at this curb for ninety seconds with the heater going, while she kept her gloved hands in her lap and looked up at a third-floor window with Christmas lights in it, four colors; then she had said *Thank you. You can go,* and he had gone." },
    { t: 'p', text: "It was a different street in June. There were murals the whole height of the buildings, saints and farmworkers and a woman with corn in her hair. There were flags in the front windows, green and white and red, for a game that had been played yesterday. A church at the end of the block was ringing for something, without hurry. She walked him down the middle of it at her ordinary pace, and talked about the murals as you would talk to a visitor." },
    { t: 'p', text: "“That one is new since the winter. That one is older than I am. The woman with the corn has been repainted twice, and each time they have made her a little crosser.” She had the notebook out, and wrote a line in it about the woman with the corn. He thought that was for the story she was thinking about, in case anybody did ask. A man went by pushing a cart of ice pops with a row of bells on the handle. Two girls were chalking a hopscotch that ran the width of a driveway and had fourteen squares in it." },
    { t: 'p', text: "He liked it. He would have said so. But she had brought him here twice now, and had told him why neither time, and he walked down it like a man carrying something full." },
    { t: 'p', text: "At one building her pace changed. She did not stop. She went by it at about half the speed she had been going, for the length of its front, as a car goes by an accident." },
    { t: 'choice', id: 's5e03c9_building', style: 'action', prompt: "*She slows. She does not stop.*", options: [
      { tag: 'With her', text: "Slow with her. Look where she looks.",
        fx: { flag: { s5e3Building: 'look', s5PilsenWalk: true }, log: "Sat Jun 12, West 18th. She walked me down it and slowed at one building. I looked where she looked. I didn’t ask." },
        blocks: [
          { t: 'p', text: "He slowed with her and looked where she was looking. A brick three-flat. A street door, painted green some years ago. A panel of six buzzers with names on strips of tape, too far off to read. And on the third floor, the window; it had a plant in it now, in a coffee can, leaning toward the glass." },
          { t: 'p', text: "That was all there was. He looked at every piece of it, and it told him nothing, and then they were past it." }
        ] },
      { tag: 'Her', text: "Look at her, not the building.",
        fx: { flag: { s5e3Building: 'her', s5PilsenWalk: true }, log: "Sat Jun 12, West 18th. She walked me down it and slowed at one building. I looked at her instead. I didn’t ask." },
        blocks: [
          { t: 'p', text: "He did not look at the building. He had seen it in January. He looked at her, and what he saw was Caroline Whitlock not looking at it: her chin level, her sunglasses pointed at a mural a block ahead, and her feet going at half their speed past a front door she never turned her head to." },
          { t: 'p', text: "Then they were past it." }
        ] },
      { tag: 'Ask', text: "“Ask.”", cond: "false", lockedHint: "Rule four." }
    ] },
    { t: 'p', text: "Rule four was about Reid. Nobody had ever said that it reached as far as a street. He kept it anyway; he did not think she had put the line where she had put it by accident." },
    { t: 'p', text: "Her pace came back. “There is a bakery at the corner,” she said. “I am told it is serious.”" },
    { t: 'p', text: "It was. She went along the glass case with a tray and tongs as she went along a line of type, and bought him a pink sugared roll the size of his fist, and put it in his hand on the sidewalk." },
    { t: 'p', text: "“That is a concha. You are to finish it. I am not carrying half of one down a public street.”" },
    { t: 'p', text: "By half past one they were in a bar two blocks on, with a television in every corner and a string of paper flags over the bottles. It was a Mexico bar. Mexico had played yesterday and drawn. Today the place had adopted the Americans for the afternoon, out of neighborliness and a long-settled dislike of England. The television gave off a drone like a hive somebody had kicked: the horns, the announcer said, the plastic horns. In the fourth minute England scored, and the room made the noise a room makes when a bill comes." },
    { t: 'p', text: "The man on the next stool looked at Caroline. He had been listening to her order. “You English?”" },
    { t: 'p', text: "“Lake Forest.”" },
    { t: 'p', text: "“That’s worse,” the man said, and bought her a lime for her club soda, and for thirty-five minutes she sat at that bar under suspicion of being the enemy, with her back straight and her notebook shut, enjoying it more than she had enjoyed a hockey cup." },
    { t: 'p', text: "“I am English on one side, some way back,” she told Wes, low. “It has never before been of the slightest use to me.”" },
    { t: 'p', text: "“You going to tell him?”" },
    { t: 'p', text: "“Certainly not. He has just bought me a lime.”" },
    { t: 'p', text: "He had an envelope in his back pocket. It had the date on it, in his writing, and one twisted end of black wire inside. He had owed it since May." },
    { t: 'choice', id: 's5e03c10_cheer', style: 'action', prompt: "*The fortieth minute. A soft shot from a long way out.*", options: [
      { tag: 'Up', text: "On his feet with the bar.",
        fx: { flag: { s5e3Cheer: 'feet', s5TieDelivered: true }, log: "Sat Jun 12, a bar on 18th. The English keeper let one through his hands. I was on my feet with the whole bar. Then I gave her the failed tie." },
        blocks: [
          { t: 'p', text: "It was nothing of a shot. An American hit it from outside the box, along the ground, straight at the keeper, who went down on it with both hands and let it through them. It rolled over the line slowly enough to read." },
          { t: 'p', text: "Wes was on his feet with the whole bar. He did not decide to be. The man on the next stool had him round the neck, and somebody’s grandfather was beating a tray with a spoon, and he yelled with them, in a red hat, for a country he had not thought about all week. When he came down she was looking up at him with her chin on her hand." },
          { t: 'p', text: "“The poor man,” said Caroline. “He will hear about that for the rest of his life.”" },
          { t: 'p', text: "He was still out of breath when he took the envelope out and put it on the bar in front of her." }
        ] },
      { tag: 'Watch her', text: "Stay sitting. Watch her watch them.",
        fx: { flag: { s5e3Cheer: 'sit', s5TieDelivered: true }, log: "Sat Jun 12, a bar on 18th. The English keeper let one through his hands. The bar went up. I stayed down and watched her watch it. Then I gave her the failed tie." },
        blocks: [
          { t: 'p', text: "It was nothing of a shot. An American hit it from outside the box, along the ground, straight at the keeper, who went down on it with both hands and let it through them. The bar went up like one animal." },
          { t: 'p', text: "Wes stayed on his stool, and so did she, the only two sitting. She was not watching the television. She was watching the room: a grandfather beating a tray with a spoon, a cook come out of the back with his apron in his fist. Her notebook was open. He had not seen her open it. He watched her watch them, and thought he would know that face on her now from across a street." },
          { t: 'p', text: "“The poor man,” she said, of the keeper, without turning her head." },
          { t: 'p', text: "While they were all still standing he took the envelope out and put it on the bar in front of her." }
        ] },
      { tag: 'Now', text: "Give her the tie now.",
        fx: { flag: { s5e3Cheer: 'tie', s5TieDelivered: true }, log: "Sat Jun 12, a bar on 18th. I put the failed tie on the bar in the fortieth minute. She was opening it when the English keeper let one through his hands." },
        blocks: [
          { t: 'p', text: "He took the envelope out and put it on the bar in front of her. There was no reason for that minute over another. She looked at the date, and at him, and ran her thumbnail under the flap." },
          { t: 'p', text: "On the television an American hit nothing of a shot from outside the box, straight at the keeper, who went down on it with both hands and let it through them. The bar went up like one animal. A tray was being beaten with a spoon. In the middle of it Caroline sat with a twist of black wire on her palm, and did not look up." },
          { t: 'p', text: "“The poor man,” she said, when she had gathered what it was about. “You have a sense of occasion. A failure of yours and a failure of his, in the one minute.”" }
        ] }
    ] },
    { t: 'p', text: "She tipped it out onto her palm and looked at it for a long time. It was the size of a wishbone. It had gone wrong at the second twist; you could see the place. She turned it over with one finger, and back." },
    { t: 'p', text: "“It is a very good failure,” she said. “It was plainly trying.” She put it back in its envelope and the envelope in her bag, in the pocket where the pencils went. “It will go in under June.”" },
    { t: 'p', text: "“There’s nine more where that came from.”" },
    { t: 'p', text: "“I do not want nine. Nine is a collection. I want the one you chose.” She looked at him. “How did you choose it?”" },
    { t: 'p', text: "“It’s the one that came closest.”" },
    { t: 'p', text: "“Yes,” said Caroline. “I thought that it might be.”" },
    { t: 'p', text: "The second half was long and hot, and nothing went in. England hit the post and the bar groaned for them out of fairness. The man on the next stool taught Caroline a word for the referee. She asked him to spell it, and wrote it down, and he watched her do it with real respect." },
    { t: 'p', text: "It ended level, one and one. The bar took it philosophically and ordered food." },
    { t: 'p', text: "“A draw,” said Caroline, getting down off her stool. “It is the only honest result I have seen all week.”" },
    { t: 'p', text: "“You watched the room,” Wes said, on the sidewalk. “The whole game.”" },
    { t: 'p', text: "“I watched some of the game. I could tell you the score.”" },
    { t: 'p', text: "“Everybody could tell me the score.”" },
    { t: 'p', text: "“Yes. That is my objection to scores.”" },
    { t: 'p', text: "They walked back to the car in the full heat, by the other side of the street. She had his arm. It was not news any longer; it had been two days. He found that he could feel exactly where it was all the same." },
    { t: 'p', text: "She let him out at Rhett’s curb to change. The steps were empty. She kept both hands on the wheel and looked through the windshield at Wrigleyville." },
    { t: 'p', text: "“Eight o’clock, Wes. He has chosen the place and he will have ordered before we sit down.” She stopped a moment. “Reid will like you tonight. He always has. That is the difficulty.”" },
    { t: 'p', text: "It was the only warning he got. The window went up, and the Saab went north." }
  ],
  next: 'brother_k'
});
