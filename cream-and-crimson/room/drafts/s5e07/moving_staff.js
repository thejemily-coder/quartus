// S5E07 moving_staff — "Moving Staff" — standard — no heat — cap 1,000. Group E. sc 15 of 26.
// Sun Aug 22, 2010, 8:00 AM to ~8:40 AM. The Kincaid driveway, the kitchen, the pantry door.
// The Accord loaded; Ellen's Odyssey loaded heavier, Jim to drive it. Ellen not coming: collar, dentist, "You have sheets?" / "I have sheets." /
//   "You have the other sheets." Teddy in a T-shirt lettered MOVING STAFF in marker.
// E6 read (§1.5 #13; real save: s5e6Lifeguard 'true') s5e6Lifeguard (true | days | quiet): the file reopens ("I'm reopening it in August") for one exchange. One if-chain.
//   Nora's one word from the porch is the same in all: "Denied."
// Sheets (arithmetic; seam with sc 11's 309 / 3 on Thu Aug 19): refrigerator ***13 = 306 DAYS.*** and pantry door ***TO BE VACATED IN 0 DAYS***
//   + ***OCCUPANCY TRANSFERS AT NOON. T.K.*** Teddy posts at bedtime by his own rule ("I don't put it up till bed"); this morning he broke it
//   for both sheets, on the record ("Special circumstances."). DEVIATION (logic): the sheet's "the pantry door: the first sheet reads 13 = 306"
//   puts both sheets on one door; canon has the 13 sheet on the refrigerator and the room sheet on the pantry door. Kept as canon.
// m9 s5e07m9_teddy (five | title | box) -> s5e7Teddy; sets s5TeddyZero, s5MoveIn.
// DEVIATION (canon): the sheet places Connor in West Lafayette; he graduated Purdue in May and has worked in Columbus, Ohio, since Jun 7.
//   His text comes from Columbus. "You good?" twice, because the first one never counts (his own rule); Wes: *load-tested.* (Connor's word,
//   returned knowingly). Teddy's real line, once, at the window, no bit. WGN in the Odyssey: Lou Piniella's last game is today (V: he stepped
//   down after the Sun Aug 22 game, to care for his mother); Jim turns it off.
// NEVER: Ellen crying; Jim saying anything in the driveway; the bill.
PART('moving_staff', {
  title: "Moving Staff",
  location: "Carmel · the Kincaids’ driveway",
  time: 'Sun Aug 22, 2010 · 8:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "SUNDAY, AUGUST 22 · 8:00 AM" },
    { t: 'p', text: "The Accord was loaded to the headrests and sat low at the back like a dog that had eaten something. The Odyssey behind it was loaded worse. His mother had made the list, two pages, in green felt-tip, with headings, and every heading had been checked off by somebody who was not her and then checked again by her. His father had the keys to the Odyssey in his hand and had not said a word since six." },
    { t: 'p', text: "Ellen was not coming. She had decided that in June, and said so once, and had not been talked out of it because nobody had tried. She said goodbye the way she said it, which was by reaching up and putting his collar right, both sides, though it had been right." },
    { t: 'p', text: "“You made the dentist.”" },
    { t: 'p', text: "“October.”" },
    { t: 'p', text: "“Make it September.” The collar again. “You have sheets?”" },
    { t: 'p', text: "“I have sheets.”" },
    { t: 'p', text: "“You have the other sheets.” She did not mean it as a question, and he did not answer it as one. He had them. She had put them in the box herself, folded in thirds and then in thirds again." },
    { t: 'p', text: "Teddy came out of the side door in a white T-shirt on which he had written, across the chest in black marker, in capitals that got smaller as he ran out of shirt, ***MOVING STAFF***. He had a clipboard. He went straight past Wes to the steps of the front porch, where Nora sat in her army jacket over pajama shorts with a mug and the Nikon in her lap, not shooting anything yet." },
    // E6 read (§1.5 #13): s5e6Lifeguard (true | days | quiet). The file reopens for one exchange; Nora's one word is the same in all.
    { t: 'if', cond: "f.s5e6Lifeguard === 'days'", then: [
      { t: 'p', text: "“It’s August,” Teddy told her, and turned a page. “On July thirty-first Wes asked me the days so he wouldn’t have to ask you anything. I told him three twenty-eight. It is now three-oh-six. The file has been closed twenty-two days, and that’s long enough. The file is reopened.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Lifeguard === 'quiet'", then: [
        { t: 'p', text: "“It’s August,” Teddy told her, and turned a page. “On July thirty-first Wes passed you the bread instead of asking. It’s entered. Bread is not an answer. Toast is not an answer. The file is reopened.”" }
      ], else: [
        { t: 'p', text: "“It’s August,” Teddy told her, and turned a page. “On July thirty-first Wes said there was no lifeguard. I went to the Monon Center twice. There is a lifeguard. He’s about sixty and his name is Ron. So Wes was wrong, and somebody else is at the fence. The file is reopened.”" }
      ] }
    ] },
    { t: 'p', text: "Nora drank some coffee. She looked at him over the mug for as long as it took to set an exposure." },
    { t: 'p', text: "“Denied,” said Nora." },
    { t: 'p', text: "Teddy wrote that down too." },
    { t: 'p', text: "Wes went in for the last box. In the kitchen the orange sheet on the refrigerator had been changed, and so had the one on the pantry door, and both in daylight, which was against the rules." },
    { t: 'p', text: "***13 = 306 DAYS.***" },
    { t: 'p', text: "***TO BE VACATED IN 0 DAYS***" },
    { t: 'p', text: "And under the second, added in smaller capitals with the marker running dry, ***OCCUPANCY TRANSFERS AT NOON. T.K.***" },
    { t: 'p', text: "“You don’t put them up till bed,” Wes said, to the screen door. “That’s the rule.”" },
    { t: 'p', text: "“Special circumstances,” said Teddy, behind him on the step, who had followed him in to supervise. “It’s noted on the back.”" },
    { t: 'p', text: "The last box was the desk things: the Hamilton’s old box, a cup of pens, a stapler that had been Connor’s, the level. Wes carried it out. Teddy came in after him and took the next-to-last box, which Wes had left on purpose, and walked it to the Odyssey at the pace of a pallbearer. Then he went back upstairs, alone, and Wes heard him walk the room overhead from the window to the door and back, slowly, inspecting the premises." },
    { t: 'p', text: "He came down with the clipboard under his arm. “Moving staff,” he said, “would like to discuss compensation.”" },
    { t: 'choice', id: 's5e07m9_teddy', style: 'dialogue', prompt: "*Moving staff would like to discuss compensation.*", options: [
      { tag: 'Five', text: "Give him five dollars.",
        fx: { flag: { s5e7Teddy: 'five' }, log: "Sun Aug 22, moving day. Teddy said moving staff wanted to discuss compensation. I gave him five dollars." },
        blocks: [
          { t: 'p', text: "Wes took his wallet out and gave him a five. Teddy held it up to the light, both sides, as he had seen the cashier do at Kroger with a fifty, and put it in the clipboard. “Receipt to follow,” he said." }
        ] },
      { tag: 'Title', text: "“Chief of staff.”",
        fx: { flag: { s5e7Teddy: 'title' }, log: "Sun Aug 22, moving day. Teddy said moving staff wanted to discuss compensation. I made him chief of staff." },
        blocks: [
          { t: 'p', text: "“Chief of staff,” Wes said." },
          { t: 'p', text: "Teddy thought about it with his whole face. Then he took the marker out of his pocket and, with the shirt pulled out in front of him, wrote ***CHIEF*** above ***MOVING STAFF***, upside down to himself, so that it came out crooked. “That’s binding,” he said." }
        ] },
      { tag: 'Box', text: "Hand him the lightest box. No money.",
        fx: { flag: { s5e7Teddy: 'box' }, log: "Sun Aug 22, moving day. Teddy said moving staff wanted to discuss compensation. I handed him the lightest box instead." },
        blocks: [
          { t: 'p', text: "Wes took the sheets out of the Accord, the other sheets, the lightest box in either car, and put it in Teddy’s arms. Teddy looked down at it. “This is a box,” he said. “This is not compensation.” But he carried it to the Odyssey and put it in, and came back, and did not raise the matter again." }
        ] }
    ] },
    { t: 'set', fx: { flag: { s5TeddyZero: true, s5MoveIn: true } } },
    { t: 'p', text: "His phone went in his pocket while he was tying the trunk lid down over a lamp." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CONNOR', items: [
      { from: 'connor', text: "you good?", time: 'Sun 8:31 AM' },
      { from: 'connor', text: "you good?", time: 'Sun 8:31 AM' },
      { from: 'wes', text: "load-tested.", time: 'Sun 8:32 AM' }
    ] },
    { t: 'p', text: "Connor did not answer that, which was how Connor said that it would do." },
    { t: 'p', text: "There was nothing left to carry. The Hendersons’ sprinkler came on across the fence, right on its hour, ticking. His mother walked once round the Odyssey and once round the Accord as if she were counting children at a field trip, and put her hand flat on the Accord’s hot roof for a second, over where his head would be, and took it off. His father checked the straps on the Odyssey’s roof rack, which held nothing, because he had not wanted a roof rack and Ellen had wanted one in case. Nora, on the steps, raised the Nikon for the first time and took one frame of the two cars nose to tail in the drive, with nobody in either. She did not take a second." },
    { t: 'p', text: "Wes got in. The window was down. Teddy came round to it, without the clipboard, and put both hands on the door, and for once there was no bit ready in his face. He looked about nine." },
    { t: 'p', text: "“It’s a small room,” Teddy said. “You can have it at Thanksgiving.”" },
    { t: 'p', text: "“It’s your room.”" },
    { t: 'p', text: "“I know. I’m saying.” He took his hands off the door." },
    { t: 'p', text: "Their father started the Odyssey. Through its open window, as Wes pulled up alongside to let him out first, WGN was saying out of Chicago that Lou Piniella would manage the Cubs one more time, this afternoon, and then go home to Tampa to look after his mother. Jim listened to about a sentence of it. Then he reached out and turned it off, and put the van in reverse, and backed down the drive with his arm over the seat, looking where he was going." },
    { t: 'p', text: "Wes followed him out. In the mirror his mother stood in the drive with her arms folded and did not wave, because waving was for people who were not coming back at Thanksgiving. Nora had put the Nikon down. Teddy, on the bottom step, was writing something down." }
  ],
  next: 'the_stakes'
});
