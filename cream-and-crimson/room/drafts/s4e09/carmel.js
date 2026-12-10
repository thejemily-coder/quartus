// S4E09 carmel — "Is Single" — TIER-1 (Group B; Kelsey by screen). Sun Apr 18, 2010, 9:20–11:05 AM. The Kincaid house, Carmel.
// In by the garage keypad at ten to four; frost on the Accord; the board: W. — HERE. DON'T WAKE. Jim in passing: "Hm.", two fingers
// on the back of the neck. m10 s4e9m10_ellen: he tells his mother (Linda Reyes got there first, Thursday, in the Marsh). Ellen: "I
// set six for that girl in February."; "whether you were kind"; "Somebody has an eye." (the navy; she does not know who). m12
// s4e9m12_teddy: opening day. The den; Nora at the family Dell; m11 s4e9m11_album: Bree's album, forty-one photos, nine days late,
// he is tagged in four; on refresh the tags are gone and one photo with them; then, 10:52 AM: Kelsey Arnett is single. (Wes is
// blocked; he sees it only on Nora's screen.) Nora reverses her own "ok. she can stay." The foil plate: BLOOMINGTON. nora.trust +1.
// Not here: the land deal, the statement, money; Hannah by name; Caroline by name; Maggie, Connor; Kelsey's voice; Wes logging in.
// Nora is 16 and Teddy 11: nothing near sexual framing. Flags: ellenTold, breeAlbum, kelseySingle.
PART('carmel', {
  title: "Is Single",
  location: "Carmel · the Kincaid house",
  time: 'Sun Apr 18, 2010 · 9:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had let himself in at ten to four by the keypad in the garage, and gone up in his socks, and slept in his own bed in a shirt that smelled of two rooms." },
    { t: 'p', text: "At twenty past nine there was frost on the windshield of the Accord in the driveway, a thin gray coat of it, the last of the year, with the sun already taking it off from the top. And in the front hall, on the whiteboard, in his mother’s green felt-tip, was a line that had not been there when he came in:" },
    { t: 'p', text: "***W. — HERE. DON’T WAKE.***" },
    { t: 'p', text: "In the kitchen his mother was at the table with a stack of sophomore essays and the green pen. Teddy was at the counter eating cereal standing up, in pajamas, with his shin guards and chest protector on over them and the mask pushed up on top of his head." },
    { t: 'p', text: "His father came through for coffee with his keys already in his hand; he had rounds. He filled the steel cup. On his way back out he passed the newel post at the foot of the stairs, where a navy blazer hung by its loop with a square of white silk still in the pocket, and he took it in, and took in his son." },
    { t: 'p', text: "“Hm,” his father said." },
    { t: 'p', text: "He put two fingers on the back of Wes’s neck, below the hairline, for about a second, as he would have checked a cast. Then the door to the garage shut, and the big door went up, and came down." },
    { t: 'p', text: "Wes sat down across from the essays." },
    { t: 'choice', id: 's4e9m10_ellen', style: 'dialogue', prompt: "Your mother has not looked up yet. She is waiting.", options: [
      { tag: 'Plainly', text: "“Kelsey ended it. A week ago today. It was my doing.”",
        fx: { flag: { ellenTold: true }, log: "Sun Apr 18, Carmel. Told my mother plainly: Kelsey ended it, and it was my doing." },
        blocks: [
          { t: 'p', text: "“Kelsey ended it,” he said. “A week ago today. It was my doing.”" },
          { t: 'p', text: "His mother finished the sentence she was reading. She made a mark beside it. Then she laid the pen down across the essay and looked at him over her glasses." },
          { t: 'p', text: "“Thank you,” she said. “Linda Reyes stopped me in the Marsh on Thursday, by the oranges, and told me how sorry she was.”" }
        ] },
      { tag: 'Late', text: "“I was supposed to tell you this before Linda Reyes did.”",
        fx: { flag: { ellenTold: true }, log: "Sun Apr 18, Carmel. Told my mother I should have called before Linda Reyes did." },
        blocks: [
          { t: 'p', text: "“I was supposed to tell you this before Linda Reyes did,” he said." },
          { t: 'p', text: "His mother finished the sentence she was reading. She made a mark beside it. Then she laid the pen down across the essay and looked at him over her glasses." },
          { t: 'p', text: "“You were,” she said. “You did not. Linda Reyes stopped me in the Marsh on Thursday, by the oranges, and told me how sorry she was.”" },
          { t: 'p', text: "“Kelsey ended it. A week ago today. It was my doing.”" }
        ] }
    ] },
    { t: 'p', text: "“I said thank you,” his mother said. “I did not know for what. I have been waiting since Thursday to be told by my own son what I was thanked for.”" },
    { t: 'p', text: "He had been told on Monday, on a telephone, to call her before that happened. He had said *I will.* It had been given to him as a schedule, and he had let the schedule run out, for six days, in rooms that were not this one." },
    { t: 'p', text: "“Is she all right?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Are you?”" },
    { t: 'p', text: "He did not answer that. At the counter Teddy had stopped chewing." },
    { t: 'p', text: "“I set six for that girl in February,” his mother said. It was her classroom voice, the one for a paper with promise and a missing page. “She thanked me for the *chair.* She thanked the storm door. I have taught for twenty-four years and I have not met many people it was that easy to be decent to.” She capped the green pen. “I am not going to ask you whose fault. You said. I will ask you whether you were kind.”" },
    { t: 'p', text: "“I tried to be,” Wes said. “It was the wrong thing to be.”" },
    { t: 'p', text: "She looked at him for a while. The furnace came on under the floor." },
    { t: 'p', text: "“That is the first true sentence you have said in this kitchen since Christmas,” his mother said, and took the cap off the pen again." },
    { t: 'p', text: "She did not ask him anything else. She did not ask where he had been in a blazer until four in the morning, or with whom he had been dancing. She read half a paragraph. Then, without raising her head, she tipped the pen an inch toward the hall." },
    { t: 'p', text: "“Who told you to wear that? It suits you. You would have gone in the gray.” A mark in the margin. “Somebody has an eye.”" },
    { t: 'p', text: "“Is Kelsey coming to opening day?”" },
    { t: 'p', text: "Teddy had put the bowl down. He had the mask in his hand now, by the strap. “She said she would. I wrote her down.” He had; somewhere in the house there was a clipboard with her name on a line of it, in pencil, spelled right." },
    { t: 'choice', id: 's4e9m12_teddy', style: 'dialogue', prompt: "*“Is Kelsey coming to opening day? I wrote her down.”*", options: [
      { tag: 'Truth', text: "“No. We broke up, Ted.”",
        fx: { log: "Sun Apr 18, Carmel. Told Teddy the truth, short: we broke up." },
        blocks: [
          { t: 'p', text: "“No,” Wes said. “We broke up, Ted. She’s not coming.”" },
          { t: 'p', text: "Teddy took it standing still, with his chin up, like a called third strike." }
        ] },
      { tag: 'Soften', text: "“Not this spring.”",
        fx: { log: "Sun Apr 18, Carmel. Told Teddy: not this spring." },
        blocks: [
          { t: 'p', text: "“Not this spring,” Wes said." },
          { t: 'p', text: "“Is there a different spring?”" },
          { t: 'p', text: "“No. I don’t think so, Ted.”" },
          { t: 'p', text: "Teddy took it standing still, with his chin up, like a called third strike." }
        ] }
    ] },
    { t: 'p', text: "“Did you *do* something?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "The ears had gone red. He looked at his brother, and then at the mask, and worked the strap through his fingers once." },
    { t: 'p', text: "“...Okay,” Teddy said." },
    { t: 'p', text: "He pulled the mask down and went out through the mudroom. A minute later it began in the side yard: the ball into the pitch-back, and the springs, and the ball into his glove. It was harder than he usually threw, and he did not stop. His mother listened to four or five of them, and went on grading." },
    { t: 'card', kind: 'location', text: "The den · 10:44 AM" },
    { t: 'p', text: "The family Dell lived in the den on a desk that had been his grandfather’s. Nora was at it with her feet up on the second drawer and her back to the door. She was sixteen, and she had never once in her life turned round when he came into a room." },
    { t: 'p', text: "“You’re in an album,” Nora said." },
    { t: 'p', text: "He came and stood behind the chair. It was Facebook, and it was hers, with her own small square face in the corner." },
    { t: 'p', text: "***Bree Novak** added 41 new photos to the album **A-D-Tau Formal 2010 :)***" },
    { t: 'p', text: "Nine days late. Bree did things in order, and when they were ready. Under the title there was a strip of thumbnails, and under four of them, in blue, a name: ***Wes Kincaid.***" },
    { t: 'choice', id: 's4e9m11_album', style: 'action', prompt: "Bree’s album. You are tagged in four.", options: [
      { tag: 'Look', text: "Look.",
        fx: { flag: { breeAlbum: true }, log: "Sun Apr 18, Carmel. Looked at Bree's formal album on Nora's screen." },
        blocks: [
          { t: 'p', text: "“Go ahead,” he said." },
          { t: 'p', text: "Nora clicked through them without comment, at the speed of somebody who developed her own film. The lake at Fourwinds with the light going. The dock, and forty people on it in a row, and himself at one end in the charcoal suit. A table: the sky-blue tie, his own knot, and Kelsey’s hand flat on it. And one of Kelsey by herself, laughing, with her whole head thrown back and her eyes shut and the lake behind her. He had been standing a yard to the left of the frame when it was taken." },
          { t: 'p', text: "He looked at all four. It was nine days ago. He did not ask her to go back." }
        ] },
      { tag: 'Don’t', text: "“Close it.”",
        fx: { flag: { breeAlbum: true }, log: "Sun Apr 18, Carmel. Asked Nora to close Bree's formal album." },
        blocks: [
          { t: 'p', text: "“Close it,” he said." },
          { t: 'p', text: "“I’m not closing it.” Nora did not sound unkind. “I’m just not going to make you.” She took hold of the monitor by its edge and turned it a few degrees toward the window, so that from where he stood the screen was mostly glare. He could still make out four small squares: a lake; a dock; a blue tie; a girl with her head thrown back. He did not need them any larger." }
        ] }
    ] },
    { t: 'p', text: "Nora hit refresh. She did it as she breathed, every little while, without deciding to." },
    { t: 'p', text: "The page came back. The album was there. The lake was there, and the dock, and the tie. Under them, where the blue name had been, there was nothing. The tags were gone, all of them; and of the four pictures there were three. The one of Kelsey laughing had been taken out altogether." },
    { t: 'p', text: "“Huh,” Nora said. “She’s fast.”" },
    { t: 'p', text: "She went back to the top of her News Feed to see what else had moved. One thing had. It was small, one line, with a little broken heart beside it in red, and it had been posted at 10:52 AM, which by the clock in the corner of the screen was one minute ago." },
    { t: 'p', text: "***Kelsey Arnett** is single.*" },
    { t: 'p', text: "Eleven people liked it. Tori Halvorsen had left a sunflower underneath." },
    { t: 'set', fx: { flag: { kelseySingle: true } } },
    { t: 'p', text: "He read it standing behind his sister’s chair. He could not have read it anywhere else. On his own machine she did not exist; he had gone looking, a week ago, and found a search with nothing in it. It had taken her seven days to change the line." },
    { t: 'p', text: "Nora reached out and pressed the button on the monitor herself, and the screen went black with the two of them in it." },
    { t: 'p', text: "“She can’t stay, then,” Nora said, to the dark glass." },
    { t: 'p', text: "It was her own ruling, turned over. She had typed the first one herself, in March, under a picture of a beach, in lowercase: *ok. she can stay.* She let it sit a second. Then she tipped her head back over the top of the chair and looked at him upside down." },
    { t: 'p', text: "“That’s not me agreeing with anybody. I liked her better than you at the beach.”" },
    { t: 'p', text: "“So did I,” Wes said." },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "He drove south at eleven. The frost was gone. The blazer lay across the back seat on its hanger, and on the passenger seat, on top of Teddy’s box scores, there was a dinner plate under foil, still warm, on which his mother had written in green, in capitals, so that there could be no mistake about where it was going: ***BLOOMINGTON.***" }
  ],
  next: 'elections'
});
