// S6E12 post_time — "Post Time" — TIER-1 Piper (sc 11; Group B; target ~1,900). DECISIONS S6E12-10, S6E12-B6; WES AND PIPER BECOME REAL.
// Sat Nov 6, 2010, 6:05 – 9:25 PM. Sigma Theta Rho, the first floor; North Jordan; the Lambda Nu front room and porch.
// Her house's race-themed date party. THE CLASSIC with the TV muted. VERIFIED ONLY: Churchill Downs; Zenyatta, nineteen starts,
//   nineteen wins, the big mare who comes from the back; Blame, by a head. NO post time, NO clock on the race, NO jockey, no other horse.
// 8:20 Lambda Nu "for a little while": TEO'S LAW IN FORCE (nothing is said); Lincoln's entry EXACT. 8:50 Kappa Rho arrives: a nod each.
// 9:20 THE PORCH: c8; a real goodnight kiss; "Text me who wins your thing." She leaves HAPPY. One interior sentence as she goes.
// c8 s6e12c8_porch (call | walk | tomorrow) -> s6PorchGoodnight. Fixed: s6PostTime, s6ClassicCall.
// EVERY SENTENCE WES SAYS TO PIPER IS TRUE. NEVER: a joke in her hearing; Piper suspicious, wistful or cold; any wink that it is the last kiss.
PART('post_time', {
  title: "Post Time",
  location: "Sigma Theta Rho · the first floor",
  time: 'Sat Nov 6, 2010 · 6:05 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Somebody had lettered ***POST TIME*** on a bedsheet and hung it over the front door of Sigma Theta Rho. Inside, the house had gone to the races. There was a chalkboard tote board at the foot of the stairs. There were crepe-paper streamers taped down the whole length of the first-floor hall in two long lines, with a finish wire of dental floss at the kitchen end. Every girl in the place had a hat on. Some of them were very large hats." },
    { t: 'p', text: "He read the tote board. Nine entries, in colored chalk, for something called ***THE FEATURE, 11 PM.*** Each was a sister’s name done over into a horse’s. Halfway down it said ***JO MAMA, 4–1.***" },
    { t: 'p', text: "“You wore a tie,” Piper said." },
    { t: 'p', text: "She had the red jacket on over a navy dress he had never seen. On her head was a wide white hat with a silk rose the size of a cabbage. She held a house microphone with a cord that ran about two feet and then ended in nothing." },
    { t: 'p', text: "“You told me to.”" },
    { t: 'p', text: "“I tell you lots of things. Don’t look at the hat. Social chair made me. I look like a wedding cake that calls races.” She tapped the dead microphone on his chest. “It doesn’t work. I’ve been told to hold it anyway. It’s for *morale.*”" },
    { t: 'p', text: "“What’s the feature?”" },
    { t: 'p', text: "“Nine of my sisters on stick horses, down that hall, at eleven. I’m calling it. Jo’s entered. She’s furious about her odds.” She took his arm. “That’s later. Come on. The real one’s on.”" },
    { t: 'set', fx: { flag: { s6PostTime: true } } },
    { t: 'p', text: "The TV room held about forty people, on couches and chair arms and the floor, dates in ties and sisters in hats. The big television was on with the sound all the way off. That was on purpose. On the screen a lot of horses were walking around." },
    { t: 'p', text: "“They voted,” Piper told him, low. “Sound off. They want me. I said the man on the TV does this for a living, and somebody said *so will you,* and now I have to be good.” She gave him the hat and the microphone to hold. Then she stepped up onto the ottoman in her sock feet, and the room cheered, and she waved them down." },
    { t: 'p', text: "“Okay. For anybody’s date who doesn’t know what he’s looking at. That’s Churchill Downs. This is the Breeders’ Cup Classic, and it’s the biggest race there is that isn’t in May.” She was using the party voice, the bright one. “There’s one horse you need. Zenyatta. She’s a mare, she’s enormous, and she’s run nineteen races in her life and won nineteen. And she does it the same way every time. She goes to the back, and she waits, and she scares everybody to death, and then she comes and gets them. So don’t panic when you can’t find her. That’s the act.”" },
    { t: 'p', text: "The gate opened without a sound. For a long while Piper only said a little, a word here and there. The field went away around the turn. It was strange to watch it silent, with all those legs going." },
    { t: 'p', text: "Then they came off the last turn, and she breathed in, and it was the other voice. It was not the party one. It was the one from the end of press row, a third lower, with nothing in it but the thing in front of her." },
    { t: 'p', text: "“And they’re into the stretch at Churchill Downs, and Blame has got the lead. Now look back. Not there. *Back.* That’s her. That’s Zenyatta, and she’s a long way out of it. She’s got to come around. She’s coming around. She’s clear, she’s outside, and now she’s running. She’s moving. She’s coming. Look at the stride on her. She is *coming,* down the outside, and Blame’s still there, and she’s getting to him, every jump, she’s getting to him—”" },
    { t: 'p', text: "The whole room was on its feet. He was on his feet, with the hat crushed against his chest. A girl by the door had both hands over her face." },
    { t: 'p', text: "“—and it is **not** going to be enough.” The voice did not rise. It came down, and flattened. “**Blame. By a head.**”" },
    { t: 'p', text: "Nobody said anything. Forty people stood in a sorority television room and looked at a silent picture of two horses pulling up. It was as quiet as rooms got when somebody had been truly good at something in front of them." },
    { t: 'p', text: "Piper stepped down off the ottoman. Somebody began to clap, and then they all did. She did not take it. She came over to him and took the hat back, and turned it around in her hands. What she said next was for him and not the room." },
    { t: 'p', text: "“Nineteen and one,” Piper said. “She ran the best race in the field and lost by a head. That’s still the horse.”" },
    { t: 'p', text: "“You didn’t know it was going to go that way.”" },
    { t: 'p', text: "“Nobody did. That’s why you don’t write it down first.” She put the hat on, crooked. She was flushed up to her white hair. “I wanted to say she got there. I had it *ready.* And then she didn’t, and I had about one second to say what happened and not what I wanted.” She let her breath out. “That’s the job. That’s the whole job, that second.”" },
    { t: 'p', text: "“You were good.”" },
    { t: 'p', text: "“I was good,” she agreed. “Come meet people. I’ve been telling them you’re harmless.”" },
    { t: 'set', fx: { flag: { s6ClassicCall: true } } },
    { t: 'p', text: "It was a good hour. He was better at her party than he had expected. She walked him around by the sleeve and said, “This is Kincaid, he’s with the house down the street, he’s harmless,” and each time it got a laugh, because every girl in that house had seen a certain photograph. He held drinks. He lost four dollars of chalk money on a horse named Seabiscuit Tin, who was a sophomore from Evansville." },
    { t: 'p', text: "A junior in a black hat with a veil got him by the tote board. “Okay, I have to ask. The thing on Jordan. Was it as bad as the picture?”" },
    { t: 'p', text: "Piper answered before he had his mouth open. “It was a walk. He went for a walk. He’s had a very boring week since.” She looked up at him from under the rose. “Haven’t you.”" },
    { t: 'p', text: "“I was boring all morning,” Wes said. “In a field. There are witnesses.”" },
    { t: 'p', text: "“He set a beanbag down on a property line,” Piper told the junior. “Gently. It’s on the internet. I’ve never been so attracted to anybody.”" },
    { t: 'card', kind: 'time', text: "8:20 PM · Lambda Nu" },
    { t: 'p', text: "She came down the row with him because she had said she would. It was a gray night with a wind in it, and she held the hat on with one hand. His own house was lit to the third floor and filling. The bass came through the porch boards." },
    { t: 'p', text: "The front room saw her come in. He watched it happen. Juice, by the mantel, had been in the middle of saying something with his fingers already up, and he put them down. The room went on being a party. It was a party from which one subject had been lifted out, like a bone from a fish." },
    { t: 'p', text: "Piper noticed none of it. She was looking for Sully." },
    { t: 'p', text: "“Two sixty-seven,” Sully said, before she could ask. He had a red cup of something flat and brown that was only Coke. “Who won your horse thing?”" },
    { t: 'p', text: "“Four sentences,” Piper said. “The best horse in the world was nineteen and oh. She fell way back like always. She came flying at the end and ran out of racetrack. A horse named Blame beat her by this much.” She held up her thumb and finger." },
    { t: 'p', text: "Sully looked at the gap. He looked as though it had happened to a cousin. “By *that?* After nineteen?”" },
    { t: 'p', text: "“By that.”" },
    { t: 'p', text: "“Well, that’s the worst thing I ever heard,” Sully said. “I gotta go sit down.”" },
    { t: 'p', text: "Dell was at the newel post. He had hung a paper plate on it by its string, with a red ***5*** drawn on it against a ruler. It was the travel board. It had been to the lots and back." },
    { t: 'p', text: "Piper stopped and studied it as she would have studied a lap chart. “This is good,” she said. “The numeral’s clean. You want to laminate it, though. Paper plate’s going to take moisture. One spilled beer and you’ve lost your whole record.”" },
    { t: 'p', text: "Dell looked at her for a long moment. He was looking at a peer. “*Finally,*” he said, to the house at large." },
    { t: 'p', text: "Teo came through with a tray and gave her a deviled egg without being asked. Across the room Juice stood with a thing visibly in his mouth, and he looked at Teo, and swallowed it, and drank something on top of it to keep it down." },
    { t: 'p', text: "Lincoln was on the stairs with the pledge book open on his knee. He wrote a line and capped his pen. Wes read it upside down, going past." },
    { t: 'p', text: "***8:41 PM. The pledge observes that the law is being kept, at cost.***" },
    { t: 'card', kind: 'time', text: "8:50 PM" },
    { t: 'p', text: "The door opened on the cold and four Kappa Rhos came in out of it, coats on, cups already in hand from somewhere else. Meghan Doyle was first, talking. There were two he knew by sight. Caroline was last, in the good coat, with the headband on. Reid was in Indianapolis, at a dinner with men who wore rings." },
    { t: 'p', text: "Piper had taken off the hat to show Naveen the rose, and then had handed it to Wes while she used both hands to explain a photo finish. So he was standing with a woman’s white hat held against his stomach when Caroline looked across the front room." },
    { t: 'p', text: "She did not look at him. She looked at Piper, and Piper, feeling it, looked back. There were twenty feet of people between them. Caroline inclined her head. Piper lifted her chin. It was correct on both sides, and it was complete. It had Friday’s door in it, whatever had been said there. He had watched that from forty feet and heard none of it." },
    { t: 'p', text: "Then Meghan pulled Caroline off toward the kitchen by the elbow. Piper turned back to Naveen and finished the photo finish." },
    { t: 'card', kind: 'time', text: "9:20 PM · the porch" },
    { t: 'p', text: "Jo came for her at twenty past nine. She was a tall girl in a jockey’s cap. She stood at the bottom of the porch steps with her arms folded, slapping a stick horse against her leg. “They’re *saddling,*” Jo called up. “They’re going to give your microphone to a freshman.”" },
    { t: 'p', text: "“It doesn’t work!”" },
    { t: 'p', text: "“They don’t know that!”" },
    { t: 'p', text: "Piper laughed. She was out on the porch with him under the light, with the door shut on the noise. Two pledges had the rail and were studying the porch light closely. She took the hat from him and did not put it on." },
    { t: 'p', text: "“Go be a Lambda,” she said. “I’ve got a field of nine at eleven.”" },
    { t: 'choice', id: 's6e12c8_porch', style: 'dialogue', prompt: "*“Go be a Lambda. I’ve got a field of nine at eleven.”* Good night, on your own porch.", options: [
      { tag: 'Send her', text: "“Call it clean.”",
        fx: { flag: { s6PorchGoodnight: 'call' }, log: "Sat Nov 6, the porch. Piper went back to call her house's race. I told her to call it clean." },
        blocks: [
          { t: 'p', text: "“Call it clean,” Wes said." },
          { t: 'p', text: "“I call everything clean. Jo’s going to cheat in the first ten feet, and I’m going to say so into a dead microphone, and it’ll be the proudest moment of my life.”" }
        ] },
      { tag: 'Walk her', text: "“Let me walk you up.”",
        fx: { flag: { s6PorchGoodnight: 'walk' }, log: "Sat Nov 6, the porch. I offered to walk Piper back up the row. She said no, kindly, and went with Jo." },
        blocks: [
          { t: 'p', text: "“Let me walk you up,” Wes said." },
          { t: 'p', text: "“No.” She said it kindly, and put her hand flat on his tie. “It’s your house and it just got good. I’ve got Jo. She’s my lead pony. You’d only stand in my hall holding a hat, and I’ve seen that. It was great. Stay here.”" }
        ] },
      { tag: 'Tomorrow', text: "“Tomorrow. Coffee. I’m buying.”",
        fx: { flag: { s6PorchGoodnight: 'tomorrow' }, log: "Sat Nov 6, the porch. I told Piper I'd buy her a coffee tomorrow. She said she was writing it on her hand." },
        blocks: [
          { t: 'p', text: "“Tomorrow,” Wes said. “Coffee. I’m buying.”" },
          { t: 'p', text: "“You’re *buying.* I’m writing that on my hand. Not early. I’m going to be up till two giving out ribbons.”" }
        ] }
    ] },
    { t: 'p', text: "She kissed him. She had to come up on her toes for it, and she got her free hand around the back of his neck and took her time. It was not a kiss for a porch. It was the kind she gave him in her own room, warm and unhurried, with the chipped tooth in it. The hat was crushed flat between them. He had both arms around the red jacket, and he kissed her back and meant it. One of the pledges had begun to hum." },
    { t: 'p', text: "She came down off her toes. She looked at the hat, and punched the crown back out with her fist." },
    { t: 'p', text: "“Text me who wins your thing,” Piper said." },
    { t: 'p', text: "“What thing?”" },
    { t: 'p', text: "“I don’t know. Whatever you people do.”" },
    { t: 'p', text: "She went down the steps. Jo handed her the stick horse to carry and took the hat, and put it on over the jockey’s cap. They went up the row together into the wind. He could hear Piper already doing the odds. She did not look back. She had no reason to." },
    { t: 'p', text: "He watched her as far as the corner. Behind him, through the door, the room was legal now. Part of him was glad of that, and it was not a part he liked." },
    { t: 'p', text: "He went in." }
  ],
  next: 'too_pleased'
});
