// S6E08 the_look — "The Look" — TIER-1 (DECISIONS S6E08-8, S6E08-10, S6E08-B1 / REV-1). Group A. sc 7, target ~2,300.
// Sat Oct 16, 2010, 9:15-10:55 AM. The student tailgate fields: Lambda Nu's spot, Kappa Rho's forty feet off. Kickoff is noon.
// Tack sees ONE look between Wes and Caroline (first time he has seen her since S5). He says nothing about it here (that is the roof).
// Kasia saw Wes leave Friday with a girl (not where, not her name): "You've been busy, Kincaid. I'm told I don't get an opinion yet, but it's coming."
//   Her disapproval is for what it costs Caroline; she does not tell Caroline; her opinion is NOT delivered; she never says "Caroline" to Wes here.
// SEALED PLANT: 10:50 a text reaches Caroline and she walks back toward Jordan, away from the stadium. Sender not shown. Nobody explains. Wes notes the direction only.
// THREAD: political banter (Ninth District, Hill/Young, seventeen days out; prior bits: page six, the lumber; no new position coined).
// Caroline: exterior only, no contractions, "Kincaid"; "Wes" aloud: none. No touch beyond the plate. She does NOT learn of Friday here.
// c5 s6e08c5_busy (help | who | take) -> s6KasiaBusy. Effects: s6TackSawLook true; teo.bond +1 (< 30).
PART('the_look', {
  title: "The Look",
  location: "The student tailgate fields · Lambda Nu’s spot",
  time: 'Sat Oct 16, 2010 · 9:15 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The fields north of the stadium had been grass on Thursday. By nine on Saturday they were a town. There were trucks backed in tail to tail and tents with letters on them, and the smoke from two hundred grills lay flat over all of it in the cold. Somewhere toward the gates the Marching Hundred was warming up in pieces, a trumpet line and then a drum, and never the whole song." },
    { t: 'p', text: "Lambda Nu had two trucks, a banner between them, and the door. The door was a door. It lay across two sawhorses with the knob still in it, and it had been the house’s tailgate table for longer than anyone present could account for, and on it were buns, a flat of eggs, a tin of coffee and a roll of paper towels with a brick on top." },
    { t: 'p', text: "At the end of the door there was a camp stove, and on the stove there was a black iron skillet that did not belong to the house. Tack had brought it up from Tennessee wrapped in a towel. He had been awake since five. He stood over it in the blue Kentucky cap with a fork in his hand, and he did not look as though he had been asked." },
    { t: 'p', text: "“Folks,” Rhett said, to the field at large, with a hot dog for a microphone, “we have a development at the stove. The Kentucky delegation has brought its own equipment. Teo is approaching. Teo is the cook of record. Teo has cooked every egg this house has eaten since August, and he is—yes. He is handing over the spatula. You hate to see it.”" },
    { t: 'p', text: "“I’m not handing it over,” Teo said. “He doesn’t use one. He uses a fork.” He stood beside the skillet with his arms folded and looked into it as a man looks into another man’s engine. The eggs sat in an inch of bacon grease and did not stick to anything. “That pan’s older than me.”" },
    { t: 'p', text: "“Older’n your daddy,” Tack said. “You plate. I don’t plate.”" },
    { t: 'p', text: "Teo considered his dignity. Then he picked up the paper plates. Within five minutes he was calling orders down the door in a voice that he had not had before, and Tack was filling them without turning his head. Neither of them mentioned it. It was the best breakfast the spot had ever put out, and Teo knew whose pan it had come out of, and stood up straighter for it all the same." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "Wes sat on the tailgate of the nearer truck with a coffee in both hands. He had slept three hours, from a little after four to a little after seven, and then Sully had knocked. He had showered. It had not gone in very far. His eyes felt as if someone had put them back slightly wrong." },
    { t: 'p', text: "Sully was beside him with his bad knee out straight and a blanket over it. He had a number. He had it every morning, and this morning he was keeping it." },
    { t: 'p', text: "“I’m holding it for the stadium,” he said. “It’s Homecoming. I’m going to say it inside, with the band.” He glanced at Wes sideways, once, and then at the stove, and did not say anything else. He had knocked on a third-floor door at seven, and he had seen what answered it." },
    { t: 'p', text: "Kappa Rho’s spot was forty feet up the row: a white tent, a long table with a cloth, a silver urn. A dozen of them stood around it in crimson with their hands around cups. Dell had wandered up there with a muffin, as Dell did. One of their sophomores had him by the sleeve." },
    { t: 'p', text: "“Wait,” she said. She had a voice that carried, and nobody had ever told her. “Wait. Is the Professor the one from—”" },
    { t: 'p', text: "“This is a muffin,” Dell said, loudly. He put it into her hand. “Have you had one of these? You have to try this muffin.” He turned her by the shoulder toward the urn." },
    { t: 'p', text: "Wes looked at his coffee. He had never said a word in the house about Tuesday. He had eaten his eggs on Wednesday and let them count, and the house had told the story for him. It had now traveled forty feet, and it was standing one yard from the Kappa Rho breakfast table, with a muffin. It would be at the table by Monday. He had known since Thursday that he was going to have to get there first. He had not known, until the muffin, that the deadline was tonight." },
    { t: 'card', kind: 'time', text: "10:15 AM" },
    { t: 'p', text: "They came down the row three across. Bernie had a cookie tin held against her coat with both arms. Kasia had her fists in her jacket pockets and the ring flipped down, where anyone could see it. Caroline walked between them in a gray coat with a crimson scarf, and a paper cup of cider, and color in her face from the cold." },
    { t: 'p', text: "She looked well. She looked like a person who had slept eight hours and eaten breakfast and read two newspapers. Her eyes were bright. She took in the door, the banner, the stove, and the man at the stove, and she went to him first, as she would have gone first to the host of anything." },
    { t: 'p', text: "“Mr. Tackett,” she said." },
    { t: 'p', text: "Tack took his cap off. He did it with the hand that did not have the fork in it, and he held the cap against his chest, and the eggs waited." },
    { t: 'p', text: "“Ma’am. Mornin’.”" },
    { t: 'p', text: "“You have driven a long way to cook for people who do not deserve it. How is Kaylee?”" },
    { t: 'p', text: "“She was a carrot yesterday. I’m told it went all right. I’m told the carrot had a line and said it.” He put the cap back on. “She’s named a second machine. They got me on a excavator now, on the new job. She come out and looked at it and went off by herself a minute, and come back and said it was done. Won’t tell me that one neither.”" },
    { t: 'p', text: "“I am glad that the first has company,” Caroline said gravely." },
    { t: 'p', text: "Tack looked at her. Something went on under the brim of the cap that was not quite a smile. He turned an egg out of the grease onto the fork, whole, and held it over a plate that Teo had got there just in time." },
    { t: 'p', text: "“You want a egg?”" },
    { t: 'p', text: "“I should like an egg very much.”" },
    { t: 'p', text: "“Write that down,” Teo said, to nobody, to the field. “She’s never taken one of mine. I’ve offered. I want it written down that she took his.”" },
    { t: 'p', text: "“I have taken your coffee, Mr. Villarreal, on a great many occasions. I did not wish to be greedy.” She accepted the plate from him with her free hand, and thanked him for it, and Teo was undone and went back to his buns." },
    { t: 'p', text: "Then she turned around with the plate, and she saw Wes." },
    { t: 'p', text: "He had gotten down off the tailgate when she came. He was standing six feet from her with his coffee, in yesterday’s jacket, in the full flat light of a clear October morning. On Thursday night, at the corner, she had told him to sleep. She had said that she should like to be looked at by Mr. Tackett with him rested." },
    { t: 'p', text: "“Kincaid,” she said." },
    { t: 'p', text: "It took her about as long as the word did. He watched her read him. She read the eyes and the color and the way he was holding the cup. What she made of it he could not have said. He could only see what her face did, and it did it before she could prevent it." },
    { t: 'p', text: "It was not worry, quite, and it was not a question. It was the thing itself. For perhaps one second, on a field full of people, with a paper plate in her hand, she looked at him as she looked at him in a parked car with the lights off. All of it was there. She had no desk in front of it." },
    { t: 'p', text: "He felt his own face answer. He had no more say in it than she had. He had been awake for most of a night making sure that he felt nothing, and it was gone in a second, at ten in the morning, because she had said his name." },
    { t: 'p', text: "Then she put it away. He saw her do that too. Her chin came up a quarter of an inch." },
    { t: 'p', text: "“You look dreadful,” she said. “Eat that.”" },
    { t: 'p', text: "The plate was in his hands. Her fingers had not touched his. She had managed it by the rim." },
    { t: 'p', text: "Three feet behind her Tack was turning an egg. He had the fork under it, and his eyes were not on the pan. He turned the egg. Then he looked down at it, and moved it a little toward the edge of the skillet where the heat was less, and reached for the next one." },
    { t: 'set', fx: { flag: { s6TackSawLook: true } } },
    { t: 'p', text: "Wes ate the egg. It was the best egg that he had ever eaten, and he could hardly taste it." },
    { t: 'p', text: "Caroline had moved a step off and was looking down the row with her cider. Two spots along, somebody had zip-tied a campaign sign to the rack of a pickup." },
    { t: 'p', text: "“Your Mr. Young has acquired a truck,” she said." },
    { t: 'p', text: "“He’s got a lot of trucks. It’s the Ninth District.”" },
    { t: 'p', text: "“He has seventeen days and a great many trucks. Mr. Hill has the seat and, so far as I can count from here, no trucks at all. I should not care to bet a sidebar on either of them.”" },
    { t: 'p', text: "“You’d bet. You’d just want odds.”" },
    { t: 'p', text: "“I should want them in writing. Your side still has the only lumber, I assume.”" },
    { t: 'p', text: "“We’re keeping it dry.”" },
    { t: 'p', text: "Bernie had been looking from one of them to the other with the tin against her chest. “Huh,” she said." },
    { t: 'p', text: "“Bernadette has cookies,” Caroline said, without missing a step, “and they are not to be left in the sun.” She took the tin’s other handle. The two of them carried it down the door to Teo, who cleared a place for it between the buns and the brick as though it had been a casserole at a funeral." },
    { t: 'p', text: "That left Kasia." },
    { t: 'p', text: "She had not come all the way in. She had stopped at the corner of the truck, a little behind him, and now she came up and stood at his shoulder. She did not face him. She faced the field, with her fists in her pockets, like somebody waiting for a bus beside a stranger." },
    { t: 'p', text: "The last time he had seen her, she had been standing on his own front porch at a quarter to one in the morning with a cup in her hand, watching him go down the walk beside a girl. Bernie had been telling a story with her back to the street. Kasia had not had her back to anything." },
    { t: 'p', text: "“You’ve been busy, Kincaid,” she said. Her voice was flat and low, and it went no farther than his sleeve. “I’m told I don’t get an opinion yet, but it’s coming.”" },
    { t: 'choice', id: 's6e08c5_busy', style: 'dialogue', prompt: "Kasia saw you leave last night. She is not asking you anything. She is telling you what she has, forty feet from the person it would cost.", options: [
      { tag: 'Truth', text: "“It didn’t help.”",
        fx: { flag: { s6KasiaBusy: 'help' }, log: "Sat Oct 16, the tailgate. Kasia told me I'd been busy. I told her it didn't help." },
        blocks: [
          { t: 'p', text: "“It didn’t help,” he said." },
          { t: 'p', text: "“I didn’t ask if it helped.”" },
          { t: 'p', text: "She watched a man cross the row with a bag of ice on his shoulder. She watched him all the way to his tent." },
          { t: 'p', text: "“Good,” she said." }
        ] },
      { tag: 'Ask', text: "“Told by who?”",
        fx: { flag: { s6KasiaBusy: 'who' }, log: "Sat Oct 16, the tailgate. Kasia told me I'd been busy, and that she'd been told to hold her opinion. I asked by who." },
        blocks: [
          { t: 'p', text: "“Told by who?” he said." },
          { t: 'p', text: "“By the person whose opinion it is about.” Kasia did not turn her head toward the door, or the tin, or anybody. “She’s very polite when she tells you to wait.”" },
          { t: 'p', text: "He had not known that there was an opinion, or that it had been asked to wait. He knew now. It was all that he was going to be given, and she had given it to him on purpose." }
        ] },
      { tag: 'Take it', text: "Say nothing. Take it.",
        fx: { flag: { s6KasiaBusy: 'take' }, log: "Sat Oct 16, the tailgate. Kasia told me I'd been busy. I took it and said nothing." },
        blocks: [
          { t: 'p', text: "He did not say anything. He stood beside her with the empty plate and looked at the same field." },
          { t: 'p', text: "She let it go on for a while." },
          { t: 'p', text: "“That’s the first smart thing you’ve done since Tuesday,” she said." }
        ] }
    ] },
    { t: 'p', text: "She had not once looked down the door at Caroline while she said it. She did not look now. She took her fists out of her pockets, and put them back, and walked away from him to where Bernie was lifting the lid of the tin for Sully, and stood there as if she had been there all along." },
    { t: 'p', text: "She was not angry at him. He had seen her angry at him, on a side porch in September, and this was not that. It was what she had looked like on his porch last night. It was the face of someone who had watched a thing get broken that belonged to a friend, and who was not going to be the one to carry the pieces in." },
    { t: 'card', kind: 'time', text: "10:50 AM" },
    { t: 'p', text: "Caroline had been at the spot for thirty-five minutes. She had eaten the egg. She had settled an argument between Rhett and Owen about the plural of *alumnus* and been thanked by neither. She was standing at the end of the door with Sully, hearing about the knee, when the BlackBerry went in her coat pocket." },
    { t: 'p', text: "She took it out and read it." },
    { t: 'p', text: "Her face did what it did at a desk. It went smooth and attentive and told nobody anything. She read the screen through once, and put the telephone away, and finished what she had been saying to Sully, to the end of the sentence. Then she crossed to Kasia and said something to her. It was about four words. He could not hear them." },
    { t: 'p', text: "Kasia nodded once." },
    { t: 'p', text: "“Gentlemen,” Caroline said, to the spot. She had her gloves on. “Mr. Tackett. Enjoy the game.”" },
    { t: 'p', text: "“Ma’am,” Tack said." },
    { t: 'p', text: "Her eyes crossed Wes on their way past, lightly, as they would have crossed anyone. Then she went. She did not go down the row toward the stadium, where the alumni lots were, and the tents with the real bars. She went the other way. She went up between the trucks toward the street, and the row, and Jordan, with her hands in her coat pockets and her scarf very red against the gray, walking at exactly the pace that she walked to class." },
    { t: 'p', text: "Kasia watched her go until a tent got in the way. Then she looked at nothing. Bernie, beside her, was looking after Caroline with a cookie halfway up, and then at Kasia, and she did not say her word." },
    { t: 'p', text: "Wes noted the direction. That was all that he did with it. Kickoff was at noon, and she had been walking away from it." },
    { t: 'p', text: "Behind him there was the sound of a fork on iron. Tack was scraping the pan. He had turned off the stove and was working the last of the egg out of the corners into the grass, with his cap pulled down and his back to the row." },
    { t: 'p', text: "“Good egg,” Tack said." },
    { t: 'p', text: "He did not turn around when he said it, and he had cooked forty. Wes stood there with the paper plate and did not ask him which one he meant." }
  ],
  next: 'famous_kincaid'
});
