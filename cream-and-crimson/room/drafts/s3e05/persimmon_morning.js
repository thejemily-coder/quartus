// S3E05 persimmon_morning — TIER-1 (Kelsey), heat 2 (brief). Sat Feb 6. Wes's happiness is played straight; nothing foreshadows.
// e5c12_book (guestBook names|snowed|hers). e5m11_snow (snowPhoto sent|kept): the floor thread is 'Briscoe 4'; the second reply
// comes from LINDSAY ARNETT on her own thread (she cut the hair in E4; she is not on the floor thread). Nobody is told where.
// No missed call from the desk, no text: he looks, and the narration says only that he looks.
// No snowfall amount: "drifts" and "the plow" only. The car is Bree's Civic. Kelsey sleeps in her own room tonight (church).
// Super Bowl XLIV is tomorrow and the Colts are in it. "mister" is hers now. No "bud", no "rookie".
PART('persimmon_morning', {
  title: "The Guest Book",
  location: "The Persimmon House · State Road 46, west · the Teter front circle",
  time: 'Sat Feb 6, 2010 · 8:00 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The window was full of light. It was the white kind that comes up off the ground. The porch rail had a loaf of snow along it, and the Civic was a soft white shape at the end of the lane, with a drift built up along its windward side, and the wind had laid drifts against the fence in long clean curves, like bedclothes." },
    { t: 'p', text: "Kelsey was awake already. She was on her stomach beside him with her chin on her two fists, looking at him from about ten inches. She had clearly been doing it for some time." },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“Hi.”" },
    { t: 'p', text: "“I’m so hungry I could cry.” She did not move. “Also I’m sore. Like, *sore* sore. Like the day after two-a-days, but in one place.” She thought about it, and smiled with her whole face. “I’m kind of proud of it. Is that a thing? I’m going to walk down those stairs like I won something.”" },
    { t: 'p', text: "“You did win something.”" },
    { t: 'p', text: "“I *know* I did.”" },
    { t: 'p', text: "The shower was a ring of curtain over the tub on feet, and it had been built for one small person in 1950. They both got into it anyway. The water came out hot for ninety seconds and then thought better of it, and she shrieked, and climbed him to get out of the spray, and they stood there with her arms round his neck and her wet hair in his face and the pipes banging in the wall. She kissed him under it until the water was plainly cold. That was as far as it went; she said so, with regret, and gave the hour and the biscuits as her reasons." },
    { t: 'p', text: "Mrs. Deckard had her ears in. She touched one as they came into the dining room, to be sure of it. There was a table laid for two by the window, and a plate of biscuits under a cloth, and a jar of sorghum with a spoon standing in it, and eggs that she brought from the kitchen herself in a skillet and divided at the table without asking who wanted what." },
    { t: 'p', text: "“Did you sleep?”" },
    { t: 'p', text: "“Like *rocks,*” Kelsey said. She was radiant, and she was lying, and she looked the woman right in the glasses to do it." },
    { t: 'p', text: "“It’s a quiet house,” Mrs. Deckard said. She set down the coffee. Nothing in her face did anything. “The plow comes when it comes. I wouldn’t hurry your eggs.”" },
    { t: 'p', text: "Kelsey ate four biscuits. He had two, and then, because a plate was being counted in Franklin tomorrow and he thought he had better train, a third." },
    { t: 'p', text: "The guest book was on the hall table, open, with the ballpoint on its string. The last people in it had come from Terre Haute in November and had written *lovely leaves.* Kelsey picked up the pen and held it out to him by the string." },
    { t: 'p', text: "“You do it. You’re the one with handwriting.”" },
    { t: 'choice', id: 'e5c12_book', style: 'action', prompt: "*A ruled line, a ballpoint, and a date. It is a book; things written in it stay.*", options: [
      { tag: 'Plain', text: "Both names, and the date.",
        fx: { flag: { guestBook: 'names' } },
        blocks: [
          { t: 'p', text: "He wrote it on the next line, in the hand his mother had made him practice." },
          { t: 'p', text: "*Wes Kincaid & Kelsey Arnett, Feb. 5–6, 2010.*" },
          { t: 'p', text: "She read it upside down, from across the table. She went quiet. It was not a long quiet, but he had learned what hers were worth. Then she took the pen back, and bent over the book with her hair falling round it, and added a line underneath in her round hand, with the pen pressed hard." },
          { t: 'p', text: "*the biscuits!!*" }
        ] },
      { tag: 'Joke', text: "“It snowed.”",
        fx: { flag: { guestBook: 'snowed' } },
        blocks: [
          { t: 'p', text: "He wrote two words on the next line and put a period after them." },
          { t: 'p', text: "*It snowed.*" },
          { t: 'p', text: "She laughed out loud in the hall. “That’s the whole review? We drove an hour. There was a *bear.*” She took the pen and signed under it for both of them, first names only, hers and then his, with an ampersand that had a face in it." }
        ] },
      { tag: 'Yield', text: "Leave the book to her.",
        fx: { flag: { guestBook: 'hers' } },
        blocks: [
          { t: 'p', text: "“You booked it,” he said. “It’s your book.”" },
          { t: 'p', text: "She considered that, and found it was correct. She turned the book round and put her whole forearm across the top of the page, as a third-grader guards a spelling test, and wrote. She wrote for a full minute. He could hear the pen. When he leaned she moved the arm." },
          { t: 'p', text: "“Nope. It’s between me and the book.” She shut it on the string." }
        ] }
    ] },
    { t: 'p', text: "Mrs. Deckard lent him a dustpan off the porch. There was no shovel that she cared to have go down the lane. He dug the Civic out with it, wheel by wheel, in his coat and gloves, and it took most of half an hour. Kelsey stood on the top step in the yellow scarf with his phone in both her mittens, because hers took pictures the size of a stamp, and photographed him doing it." },
    { t: 'p', text: "“Look up! Look like a pioneer!”" },
    { t: 'p', text: "He looked up. He had snow over his boots and a drift to the knee at the fender, and a dustpan in his hand, and his hair, she told him, was doing the thing." },
    { t: 'p', text: "The plow had been through by eleven. They were behind it within a mile, and she did not once think of passing. There were no bars on the phone until the highway climbed out of the hollow, by a gas station with its sign lit in the snow, and then it found itself all at once and shook in his hand like something waking up." },
    { t: 'p', text: "He looked. There was the floor thread, with forty messages in it. There was a number from Sully, and then another. There was no missed call. There was nothing from the desk at all. He looked, and then he opened the camera roll, where there was a boy with a dustpan." },
    { t: 'choice', id: 'e5m11_snow', style: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', time: 'Sat 11:52 AM', prompt: "*Forty messages about a snowball war in the Briscoe lot. He has a photograph.*", options: [
      { tag: 'Share', text: "Send the photo to the floor.", sms: "[Picture message]",
        fx: { flag: { snowPhoto: 'sent' } },
        blocks: [
          { t: 'p', text: "“Send it to Linds too,” Kelsey said, with her eyes on the plow. “She wants to see how it’s growing in.”" },
          { t: 'p', text: "He sent it to Lindsay too. He did not say where it was, to either. It was a picture of snow." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
            { from: 'sully', text: "39 & 40. where ARE you", time: 'Sat 11:54 AM' }
          ] },
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', items: [
            { from: 'wes', text: "[Picture message]", time: 'Sat 11:53 AM' },
            { from: 'lindsay', text: "the left side looks great from far away", time: 'Sat 11:58 AM' }
          ] },
          { t: 'p', text: "He read the second one out. Kelsey laughed so hard that she had to slow down, and they were already going twenty." }
        ] },
      { tag: 'Keep', text: "Keep it.", noSend: true,
        fx: { flag: { snowPhoto: 'kept' } },
        blocks: [
          { t: 'p', text: "He left it where it was. The thread went on without him; Lincoln had drafted rules of engagement for the lot, and Sully had broken the second one, and somebody had lost a glove. He read enough to know that nobody was hurt. He put the phone in his coat, with the picture in it, and looked at the road." }
        ] }
    ] },
    { t: 'p', text: "It was slow going. They were behind the plow for six miles, in the spray of its salt, and after that the road was two black tracks and a white crown. The trees were sugared on the north side all the way up. The sky had cleared to a hard blue. The CD was on its second pass, and at the second song she sang the man in the chorus as a *mister,* loudly, and looked sideways at him to be sure that he had got it." },
    { t: 'p', text: "Where the road ran straight she drove with her left hand and kept her right on his knee. At every curve she took it back, and put it on the wheel, and said, “Grandmother,” and took the curve, and brought the hand back." },
    { t: 'p', text: "She talked about tomorrow. It was Franklin: church at ten-thirty, in the third pew on the left, which was the Arnett pew. Then her mother’s kitchen. Then the Super Bowl, in the front room, with her father on the ottoman and two of her brothers on the couch, and the brothers would test him on the Colts." },
    { t: 'p', text: "“What do I say?”" },
    { t: 'p', text: "“Just say Peyton and nod. If the dog comes when you say it, that’s extra credit. Don’t have an opinion about the defense. Tyler has the opinion about the defense.”" },
    { t: 'p', text: "“I know the Colts.”" },
    { t: 'p', text: "“I know you know the Colts. Travis doesn’t know you know. Let him find out. He loves finding stuff out.”" },
    { t: 'p', text: "He watched the fence posts go by, each with its white cap. He was warm, and fed, and the hand was on his knee. He could not think of one thing that he wanted that was not in the car." },
    { t: 'card', kind: 'time', text: "1:30 PM · TETER" },
    { t: 'p', text: "The front circle had been plowed into a horseshoe. She pulled up at the door with the engine running and turned in the seat and kissed him. There were people going by on the walk with trays for sleds. Two girls from her floor went past the windshield and one of them knocked on the hood. Kelsey did not care about any of it. She took her time." },
    { t: 'p', text: "“I have to go lie on Bree’s floor and say nothing for an hour while she guesses,” she said. “She gets three guesses and then I have to nod. It’s in the treaty. Then I’m sleeping till church.”" },
    { t: 'p', text: "“Ten-thirty.”" },
    { t: 'p', text: "“We leave at nine. Wear the white one. Iron it.”" },
    { t: 'p', text: "Bree came out in her slippers and her coat to take the car round to the lot herself; nobody parked it but Bree, by amendment. She looked at Kelsey’s face for one second, and at his. “Don’t tell me,” she said. “I get three.” She got in and ran the seat forward a foot." },
    { t: 'p', text: "Kelsey had her duffel, and the grocery sack with two forks in it. She went up to the door and thanked it in advance. Then she turned round on the step, with the snow bright behind her and the scarf up to her chin." },
    { t: 'p', text: "“**Hey, mister.**”" },
    { t: 'p', text: "“What?”" },
    { t: 'p', text: "“Nothing.” She grinned. “**Just checking you answer to it.**”" },
    { t: 'p', text: "The door shut behind her. He stood in the circle with the duffel on his shoulder for a moment longer than he needed to. Then he walked back to Briscoe on the plowed side of the street, in the sun." },
    { t: 'set', fx: { log: "Sat Feb 6. Dug the car out with a dustpan. She checked I answer to it." } }
  ],
  next: 'saturday_filed'
});
