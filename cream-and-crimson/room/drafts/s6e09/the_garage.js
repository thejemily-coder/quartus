// S6E09 the_garage — "The Garage" — TIER-1 (sc 15; Group B; target ~2,900). DECISIONS S6E09-8, -B1.
// Sat Oct 23, 2010, 7:05 AM – 3:10 PM. 37 north; Mick's shop, Speedway. Mick's lines VERBATIM: "You're the one who doesn't say much." / "Yes sir." /
// "Good. She says enough for a pit crew." ... "She says you're honest with her." / "I try to be." / "About what?" (c12). The hands; "Mm-hm" (two
// syllables, the second goes up; NOT Tack's "Mm."); IU at Illinois on the bench radio (27-10 at the half; 43-13 final; interceptions);
// "You finish the race you're in."; Nana Lou's FIRST meeting (the chain, the Cokes); the pie plate (c13).
// m12 s6e09m12_luck (leg | nine) -> s6e9Luck. c12 s6e09c12_mick (stand | getting | asks) -> s6Mick. c13 s6e09c13_plate (washed | full | when) -> s6PiePlate.
// Fixed: s6MetMick; s6MetNanaLou; piper.spark +1 (< 30).
// KNOWLEDGE / CLOCK FIXES vs the sheet: (1) the kid with the boombox is RICKY VOSS (19; met at the 500 in May; he burned the *Brothers* CD then);
//   (2) a 7:05 start puts the 465 ramp at about 8:20, so m12 is stamped 8:22 and *nine* reads "9 o'clock."; (3) a noon kickoff cannot end at 2:10:
//   the final comes at ten past three and `seventeen` opens at 3:30; (4) the Cokes: nobody saw Wes drink four in June, so Nana Lou reasons from
//   rinsed bottles ("She doesn't rinse."); (5) Piper's forecast (E8: four words, three about her car, "that's him being friendly") is paid at the sink.
// NEVER: a joke from Wes to Mick; other girls; Caroline's name in Speedway; Nana Lou greeting him as met; a real driver, team or race result;
// game detail beyond the verified line score; Mick hostile (he is a careful man looking at a part).
PART('the_garage', {
  title: "The Garage",
  location: "Speedway · Mick Stroud’s shop",
  time: 'Sat Oct 23, 2010 · 7:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "She was at the curb at five past seven with the engine running and a gas-station coffee for him in the cup holder. The silver hatchback smelled of fries. The clock on the dash was green and four minutes fast, and she drove by it anyway." },
    { t: 'p', text: "They went north on 37 in the gray before sunrise, and somewhere short of Indianapolis the sun came up on his side. The fields were cut. She had made a disc for the drive and wrote the month on it, as she did, and she did not let him touch the volume. Past Martinsville she stopped talking for eleven miles, and he let her. She was running something in her head, and she ran it with her lips moving." },
    { t: 'p', text: "“I’m not nervous,” she said, at the Marion County line, though he had not asked. “I’ve brought people to the shop. I brought a girl from my hall once and she touched the sprint car and he didn’t speak till Tuesday. I’ve never brought one where I cared what the reading was.” She looked at the green clock. “He won’t tell me, either. He’ll tell a carburetor, in about a year, and I’ll have to hear it from the carburetor.”" },
    { t: 'p', text: "At twenty past eight, where 37 came up to the 465 ramp, he took out his phone." },
    { t: 'choice', id: 's6e09m12_luck', style: 'phone', app: 'sms', thread: 'Dani (5)', time: 'Sat 8:22 AM', prompt: "Dani goes on the stand at nine. You are sixty miles north of the second row.", options: [
      { tag: 'Joke', text: "*break a leg. or whatever witnesses break.*", sms: "break a leg. or whatever witnesses break.",
        fx: { flag: { s6e9Luck: 'leg' }, log: "Sat Oct 23, on the road to Speedway. I texted Dani before her invitational: break a leg, or whatever witnesses break." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "witnesses dont break. thats the job. under oath carmel. go meet the dad.", time: 'Sat 8:24 AM' }
          ] }
        ] },
      { tag: 'Plain', text: "*9 o'clock. you're up. be too good.*", sms: "9 o'clock. you're up. be too good.",
        fx: { flag: { s6e9Luck: 'nine' }, log: "Sat Oct 23, on the road to Speedway. I texted Dani before her invitational: nine o'clock, you're up, be too good." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
            { from: 'dani', text: "im always too good. under oath carmel. go meet the dad.", time: 'Sat 8:24 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "“Who gets a text at eight twenty-two on a Saturday?” Piper said, with her eyes on the ramp." },
    { t: 'p', text: "“Dani. She’s a witness at nine. Mock trial.”" },
    { t: 'p', text: "“Night Voice Dani.” She took the ramp. “She’ll be fine. She’s got the lungs for it.”" },
    { t: 'p', text: "She called the last mile as a pace lap. Crawfordsville Road. The light at Lynhurst, which she said had never once been green for her in her life. Then Sixteenth Street, and on the left the Speedway. He had seen it once, in May, with a quarter of a million people in it. Now it was empty. It was only grandstand and fence, gray, and it went on and on. Piper called the Dairy Queen on the right and the muffler shop after it, and did not turn her head to the left at all. She did not look at it, the way a person does not look at a parent across a room." },
    { t: 'p', text: "The shop was six blocks north of that, on a side street, behind a chain-link gate that stood open. It was a cinder-block building painted white a long time ago, with two bays and a tin roof and no sign. One bay door was up. Inside he could see a compressor, a wall of tires in racks, a sprint car up on stands with its wing off, and a stock car with no hood and a customer’s name on a piece of tape across the windshield. There was a boombox on a shelf, and a boy in a ball cap under the shelf with a ratchet. It was Ricky Voss. Wes had last seen him in May, in an infield, keeping a lap chart on a pizza box." },
    { t: 'p', text: "The boombox was playing the Black Keys, “Howlin’ for You,” off a burned disc, with the drums turned up and the rest left to shift for itself." },
    { t: 'p', text: "“Lambda,” Ricky said, and lifted the ratchet an inch, and went back to work." },
    { t: 'p', text: "The clock over the bench said ten to nine. A pair of legs in gray work pants stuck out from under the stock car, on a creeper, with the boots crossed at the ankle." },
    { t: 'p', text: "“He thinks nine is the afternoon,” Piper said, to nobody." },
    { t: 'p', text: "Wes walked over and stood by the fender. He did not know what to do with his hands, so he did nothing with them. The boots uncrossed." },
    { t: 'p', text: "“You’re the one who doesn’t say much,” said a voice from under the car." },
    { t: 'p', text: "“Yes sir.”" },
    { t: 'p', text: "“Good. She says enough for a pit crew.”" },
    { t: 'p', text: "“I’m standing right here,” Piper said." },
    { t: 'p', text: "“I know where you’re standing. I can hear it.”" },
    { t: 'p', text: "That was the introduction. Nobody came out from under anything. A hand appeared beside the left front wheel, palm up, and Ricky put a wrench in it, and it withdrew." },
    { t: 'p', text: "Piper had her coveralls on inside of a minute. They hung on a nail by the door with her name over the pocket in red thread. She pulled them up to her waist and tied the sleeves around it and was already crouched at the right rear of the sprint car with her hand flat on the tire." },
    { t: 'p', text: "“Hold that,” the voice said." },
    { t: 'p', text: "It took Wes a second to see that it meant him and the fender. He held the fender. Ricky backed two bolts out from below it. The fender came loose into his hands, lighter than he had expected, and he stood holding it until Ricky took it from him and pointed with his chin at a tire. He rolled the tire to where the chin said. He was handed a torque wrench and told a number, once, and he pulled five lugs to the number in a star, as his father had taught him on the Accord. Nobody said whether that was right. Nobody took the wrench away." },
    { t: 'p', text: "Nobody had asked him if he wanted a job. He found that he liked that." },
    { t: 'p', text: "At a quarter to ten the creeper rolled out." },
    { t: 'p', text: "Mick Stroud was a thin man of about fifty with his daughter’s chin and forearms. He had gray stubble, and reading glasses pushed up into gray hair, and a face that the sun and the wind had worked on for thirty Mays. He did not get up. He lay on the creeper and reached for a ratchet in the tray beside Wes’s boot, and on the way to it he looked at Wes’s hands. They were on the roof of the car, where Ricky had told him to steady it. Mick looked at them for as long as it took to pick up the ratchet. He looked at the calluses across the palms from a summer on a framing crew. He looked at the right one, at the fifth knuckle, which sat a quarter inch lower than it should have." },
    { t: 'p', text: "“That hand’s been broke.”" },
    { t: 'p', text: "“Yes sir.”" },
    { t: 'p', text: "“On what.”" },
    { t: 'p', text: "“A guy’s face. I was seventeen.”" },
    { t: 'p', text: "Mick held the ratchet. He did not ask whether the guy had deserved it, or who had set the hand, or whether Wes was proud of it. He looked at the knuckle once more, as he might have looked at a weld somebody else had done." },
    { t: 'p', text: "“Mm-hm,” Mick said." },
    { t: 'p', text: "It had two syllables, and the second went up. It was not a yes, and it was not a question. The creeper rolled back under the car." },
    { t: 'p', text: "From the sprint car Piper had watched all of it. She met his eye and gave him nothing. Then she turned back to her tire. She was reading it. She had her face eight inches from the tread and ran her thumb across it and then along it, and said something under her breath to Ricky about the inside edge, and Ricky wrote it on his forearm in marker. Ricky put a gun on the left rear. She called his stop for him in the murmur, hardly moving her lips: *off, off, off, on, two, three, go.* She did not know that she was doing it." },
    { t: 'p', text: "“Early,” said the voice from under the stock car." },
    { t: 'p', text: "“I *know* I’m early,” Piper said, without turning around. She had been hearing that word from under cars since before she could reach a creeper. She did the next stop a half second later, and nobody remarked on it." },
    { t: 'p', text: "She had grease to the elbow and the white hair pushed back with her wrist. He had seen her run a booth. This was older than the booth. This was the house the voice had been built in, and she walked around in it without looking where she put her feet." },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'card', kind: 'time', text: "12:00 PM" },
    { t: 'p', text: "At noon Ricky reached up and shut off the boombox in the middle of a song, without being told. Mick’s radio was on the bench, a gray one with a coat hanger for an antenna, tuned to the AM. It was the IU network. Indiana was at Illinois, in Champaign, for their Homecoming." },
    { t: 'p', text: "It went badly from the first quarter and worse after that. Wes rolled tires and listened. There was an interception. A while later there was another, and the radio said that one had gone all the way back. Ricky winced each time on Wes’s behalf, which was kind of him." },
    { t: 'p', text: "“That’s a car that’s loose in every corner,” Mick said, from under the stock car, to the oil pan. “And they keep changing the driver.”" },
    { t: 'p', text: "“You can turn it off,” Piper said. “He won’t cry.”" },
    { t: 'p', text: "“You finish the race you’re in.”" },
    { t: 'p', text: "He did not turn it off. A little after the second interception the creeper rolled out again, all the way this time. Mick sat up on it. He took a red rag from his back pocket and wiped his hands, one finger at a time, looking at the rag." },
    { t: 'p', text: "“She says you’re honest with her.”" },
    { t: 'p', text: "Piper was across the shop with her head inside the sprint car. The compressor had cycled off. It was very quiet under the radio." },
    { t: 'p', text: "“I try to be.”" },
    { t: 'p', text: "“About what?”" },
    { t: 'p', text: "Someone had come to stand in the open bay door, with the daylight behind her. Wes saw her from the side of his eye. She was a small old woman with white hair, in a green cardigan buttoned at the throat. She held a plate covered in foil, level, in both hands. She had heard the question. She had stopped where she stood to hear the answer." },
    { t: 'choice', id: 's6e09c12_mick', style: 'dialogue', prompt: "*“About what?”*", options: [
      { tag: 'Truth', text: "“About where I stand.”",
        fx: { flag: { s6Mick: 'stand' }, log: "Sat Oct 23, Speedway. Piper's father asked what I'm honest with her about. I said: about where I stand." },
        blocks: [
          { t: 'p', text: "“About where I stand,” Wes said." },
          { t: 'p', text: "Mick’s eyes went down, for no reason Wes could see, to where his boots were planted on the concrete, and stayed there a second." }
        ] },
      { tag: 'Truth', text: "“About what she’s getting.”",
        fx: { flag: { s6Mick: 'getting' }, log: "Sat Oct 23, Speedway. Piper's father asked what I'm honest with her about. I said: about what she's getting." },
        blocks: [
          { t: 'p', text: "“About what she’s getting,” Wes said." },
          { t: 'p', text: "In the bay door the old woman shifted the plate an inch in her hands, as if it had got heavier." }
        ] },
      { tag: 'Truth', text: "“About anything she asks me.”",
        fx: { flag: { s6Mick: 'asks' }, log: "Sat Oct 23, Speedway. Piper's father asked what I'm honest with her about. I said: about anything she asks me." },
        blocks: [
          { t: 'p', text: "“About anything she asks me,” Wes said." },
          { t: 'p', text: "Across the shop Piper’s head came up out of the sprint car, and went back down." }
        ] }
    ] },
    { t: 'p', text: "It was true, and it left out the Saab, and Mick looked at him one second longer than a man looks at a tire." },
    { t: 'p', text: "“Mm-hm,” Mick said." },
    { t: 'set', fx: { flag: { s6MetMick: true } } },
    { t: 'p', text: "He put the rag back in his pocket and lay down on the creeper and went under the car. On the radio a crowd in another state was making a great deal of noise." },
    { t: 'p', text: "The woman in the door came in. She walked around a drain pan without looking down at it, and stopped in front of Wes, and looked up. She came to about the middle of his chest. She did not say who she was." },
    { t: 'p', text: "“You’re the one told my glider its chain wanted oil.”" },
    { t: 'p', text: "“Yes ma’am. Top link.”" },
    { t: 'p', text: "“It was the second link. I oiled both.” She looked him over from his boots up, slowly, as a judge at the fair looks at a hog. She did not hurry and she did not smile. “And there were four of my Cokes gone, that Saturday in June, and the bottles rinsed and set back in the crate. She doesn’t rinse.”" },
    { t: 'p', text: "“No ma’am.”" },
    { t: 'p', text: "“Well.” She shifted the plate an inch in her hands. He could not tell if it was a good *well.*" },
    { t: 'p', text: "“Nana,” Piper said, from the sprint car. “Number.”" },
    { t: 'p', text: "“I’ll say when I’ve got one. I don’t score off a doorway.” She had not taken her eyes off Wes. “This goes home with you tomorrow. It’s not for tonight. Tonight’s seen to.”" },
    { t: 'p', text: "She held out the plate. She held it out to him, and not to her granddaughter. He took it in both hands, as she had carried it. It was heavy glass, and still a little warm underneath. Through a gap in the foil he could see the top of a sugar cream pie, pale and freckled with nutmeg." },
    { t: 'p', text: "“That plate comes back,” Nana Lou said. “It’s my mother’s. I don’t lend it. I send it out and it comes back.”" },
    { t: 'choice', id: 's6e09c13_plate', style: 'dialogue', prompt: "*“I don’t lend it. I send it out and it comes back.”*", options: [
      { tag: 'Promise', text: "“Yes ma’am. Washed.”",
        fx: { flag: { s6PiePlate: 'washed' }, log: "Sat Oct 23, Speedway. Nana Lou sent me home with a sugar cream pie on her mother's plate. I promised it back washed." },
        blocks: [
          { t: 'p', text: "“Yes ma’am,” Wes said. “Washed.”" },
          { t: 'p', text: "“By hand. That’s never been in a machine and it’s older than the machine.” She nodded once, to the plate." }
        ] },
      { tag: 'Promise', text: "“It’ll come back with something in it.”",
        fx: { flag: { s6PiePlate: 'full' }, log: "Sat Oct 23, Speedway. Nana Lou sent me home with a sugar cream pie on her mother's plate. I promised it back with something in it." },
        blocks: [
          { t: 'p', text: "“It’ll come back with something in it,” Wes said." },
          { t: 'p', text: "“Don’t threaten me,” Nana Lou said. Across the shop Piper put her forehead down on the roll cage." }
        ] },
      { tag: 'Ask', text: "“When do you want it?”",
        fx: { flag: { s6PiePlate: 'when' }, log: "Sat Oct 23, Speedway. Nana Lou sent me home with a sugar cream pie on her mother's plate. I asked when she wanted it back." },
        blocks: [
          { t: 'p', text: "“When do you want it?” Wes said." },
          { t: 'p', text: "“Before the first of December.” She had had the date ready. “I’ll know if it’s the second.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6MetNanaLou: true } } },
    { t: 'p', text: "She told her son, through the floor of a stock car, that supper was at five-thirty and that he owned a clean shirt. A hand came out by the wheel and lifted two fingers. She looked at the radio as she would have looked at a dog that had been sick on a rug. Then she walked back out into the daylight and up the side street, and went home." },
    { t: 'p', text: "“She walked,” Piper said, at his elbow, low. “Six blocks, with a pie. She doesn’t walk a pie to the mailman. Put that in my car. On the floor, flat. If you set it on the seat I’ll have to leave the state.”" },
    { t: 'p', text: "It was twenty-seven to ten at the half. They ate standing up, out of a cooler under the bench. There were bologna sandwiches in wax paper and a bag of chips with a clothespin on it. Mick ate his at the open bay door with his back to the shop, looking at the weather. Ricky sat on a tire and asked Wes if Indiana was always like this." },
    { t: 'p', text: "“Football? Since before my dad was in school.”" },
    { t: 'p', text: "“And you still listen.”" },
    { t: 'p', text: "“My little brother keeps the box scores. Somebody has to be able to tell him it wasn’t as bad as it looks.”" },
    { t: 'p', text: "“Was it?”" },
    { t: 'p', text: "“It’s worse.”" },
    { t: 'p', text: "Ricky laughed. At the door, Mick’s head turned about an inch. It was not enough to count as looking, and it went back. Piper had seen it. She took Wes’s crusts off his wax paper and ate them, which she had not done in front of her father before, and her father ate his sandwich and watched a cloud." },
    { t: 'p', text: "After the half the radio stopped sounding surprised. They put the fender back on. He held it, and this time he knew which bolts. Piper and Ricky got the wing onto the sprint car between them, and argued about a quarter of a degree, and she won." },
    { t: 'card', kind: 'time', text: "3:10 PM" },
    { t: 'p', text: "At ten past three it ended, on the bench, between a can of brake cleaner and a coffee can full of cotter pins. Illinois forty-three, Indiana thirteen." },
    { t: 'p', text: "Mick came out from under the car and stood up for the first time that day. He was not as tall as Wes. He reached over and turned off the radio with one finger." },
    { t: 'p', text: "“Well,” he said." },
    { t: 'p', text: "He went to the slop sink and washed with the orange soap, to the elbows, and took his time over it. He dried his hands on a clean rag and then on his shirt. He did not offer his hand until it was dry. Then he came across the shop and held it out." },
    { t: 'p', text: "The grip was hard and short, and dry as a board. He looked at Wes over it once more. It was the same look he had given him from the creeper, but there was less of it." },
    { t: 'p', text: "“Her belt’s going,” Mick said. “Left front’s cupped. Drive careful.”" },
    { t: 'p', text: "He let go and went to see about the wing." },
    { t: 'p', text: "Piper was pulling her arms out of the coveralls by the door. She caught Wes’s eye over her father’s back, and held up fingers against her chest where only he could see them. She held up eight. Then she folded two of them down and tipped her head toward the hatchback. He understood that it was a count of words, and that six of the eight had been about her car. She had told him on Sunday that it would go like that, and that it would be her father being friendly. Her face said that he had done about as well as anyone ever had." }
  ],
  next: 'seventeen'
});
