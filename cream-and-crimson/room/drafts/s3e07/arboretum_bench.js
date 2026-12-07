// S3E07 arboretum_bench — TIER-1 (Kelsey), heat 0. THE REPAIR. Canon save only: bitHow 'said', whereGo 'mad', prattLine 'held',
// platesJoke 'ticket', kStill 'pew'. Opens on her first sentence (the cold open ends six feet apart, four coffees, no word spoken).
// Her side first and verbatim where the sheet bolds it: she is the one at risk. No voices. She does not cry.
// e7c1_bench (kRepair road|plain|joke), three roads written in full.
//  ROAD [canon expectation]: April 2008 IN OUTLINE only (seventeen; a parking lot on Range Line Road; kept hitting after he was
//   down; his brother pulled him off; still cannot see right on one side; juvenile court, sealed; off the team). The CAUSE is
//   withheld in one sentence: "That part isn't only mine." No name, photograph, sister, settlement or Dairy Queen; "abeyance",
//   "Question 9" and "Columbus" are not said and she does not connect the paperwork. Her response is hers: two questions; she puts
//   Cody's plates joke together herself; "It's mine. I can carry a thing."; who else has it (once; Caroline's name once, in a list
//   of six, nothing hung on it); her own forecast of a weird day. Never a bit. kKnowsRoad, kKnowsCKnows; kelsey.trust +2 (stop 16);
//   kelsey.ledger +1 hidden (stop 8).
//  PLAIN and JOKE: the bible's lines verbatim. plain: kelsey.trust +1 (stop 16). joke: nothing true said; no award.
// Close on every road: "Scoreboard?" / "Nobody won that one." / "Good." and she takes all four coffees.
// Fixed: kelsey.bond +2 (clamp 30; E7 stop 20). No "bud", no "I promise", no promise extracted, no "I love you", no foreshadowing.
PART('arboretum_bench', {
  title: "Nobody Won That One",
  location: "The edge of the Arboretum, off Tenth Street",
  time: 'Thu Feb 11, 2010 · 7:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“I had a whole thing,” Kelsey said. “I practiced it on Bree. Bree said it was too long.”" },
    { t: 'p', text: "She had walked him off Tenth Street without a word, across the plowed mouth of a path, to a bench at the edge of the Arboretum. The snow lay along it in a loaf. She had swept half of it off with her coat sleeve, the whole length of her arm, twice. Then she had not sat down. Neither had he. He stood holding his carrier in both hands, like a boy holding a hymnal open for somebody." },
    { t: 'p', text: "She put her own carrier down on the cleared slats. The cups steamed. She looked at them, and not at him." },
    { t: 'p', text: "“I made your worst thing into a bit. I do that. I do it to everything that scares me.”" },
    { t: 'p', text: "There was no voice on it. It was her own, the one she kept under all the others, and it was not very big. He had heard it in a pew, and in a loft, and not often." },
    { t: 'p', text: "She took a breath. It showed in the air." },
    { t: 'p', text: "“I was the baby, Wes. I got carried around that house like a football till I was twelve. Nobody asked me what I thought about a thing; they asked me to do the voice. So I do the voice. I did it at your *face,* in front of people, and you asked me to stop, and I did it again.”" },
    { t: 'p', text: "“‘Ooh, he’s doing it.’” She said it flat, like a line read back off a receipt. “That’s what I said. You asked me, out loud, in front of a whole table, and I said *that.* I heard it all the way to ed psych. I heard it in Lindsay’s ice cream.”" },
    { t: 'p', text: "Behind the trees a plow scraped along Tenth. She waited for it to finish. She was not going to say the next part over a plow." },
    { t: 'p', text: "“And this is the true part, and Bree said cut it, and I’m not cutting it.” Both mittens were shut. “You scared me a little, Tuesday. Not *of* you. I’d never seen you go somewhere like that and I didn’t know where it was, so I made it funny.”" },
    { t: 'p', text: "“You held that kid’s hand like you were counting something. And then in the hall you said *I get mad,* and that was true, and it was about the size of a postage stamp.” She held up one mitten, with the thumb an inch off the rest of it, for the size. “So I took the stamp and I put on a show with it.”" },
    { t: 'p', text: "She looked at him then. Her eyes were full. Her jaw was set against it, hard, as it had been on the Union steps, and she was furious at being this near crying on a bench before eight in the morning. She was not going to do it. She did not." },
    { t: 'p', text: "“Don’t let me do it to that.”" },
    { t: 'p', text: "That was all of it. She shut her mouth and stood there with snow on her sleeve. She had come across campus with two coffees to say she was sorry. She had said it, and she had handed him the thing she did not understand along with it. Now it was his, and she waited." },
    { t: 'p', text: "He set his carrier down beside hers. Four cups. On Tenth Street he had got as far as *I should have said why.* He owed her plain. It was a borrowed word, and he knew where he had borrowed it, and it would have to do the work anyway." },
    { t: 'choice', id: 'e7c1_bench', style: 'dialogue', prompt: "*She has said hers, all of it, with the hard part left in. Plain, then. How plain?*", options: [
      { tag: 'Truth', text: "“Ask me about Range Line Road.”",
        fx: { flag: { kRepair: 'road', kKnowsRoad: true, kKnowsCKnows: true }, log: "Thu Feb 11. Told Kelsey about Range Line Road. Not why." },
        blocks: [
          { t: 'p', text: "“Ask me about Range Line Road.”" },
          { t: 'p', text: "She did not know what it was. He watched her try it as a bar, and as a band. “…Okay. What’s Range Line Road?”" },
          { t: 'p', text: "“It’s a road in Carmel. There’s a parking lot on it.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“There was an—” He stopped. He had heard the collar go on. “No. I’ll just say it.”" },
          { t: 'p', text: "“April, junior year. I was seventeen. I beat a guy in that lot.” He kept it level. “It wasn’t a fight. I hit him, and I kept hitting him after he was down, and my brother had to pull me off.”" },
          { t: 'p', text: "She did not move." },
          { t: 'p', text: "He kept to what had happened." },
          { t: 'p', text: "“He was in the hospital a long time. He still can’t see right on one side.” He made himself keep the pace. Slower would have been asking her for something. “It went through juvenile court, and the record’s sealed. They took me off the team. That’s the thing I did. You’ve had it since January as ‘a thing I did.’ That’s what it is.”" },
          { t: 'p', text: "His right hand hung at his side. He let it hang." },
          { t: 'p', text: "She had not said *oh my gosh.* He found he had been waiting for it. It did not come." },
          { t: 'p', text: "“That’s where I go. Tuesday, at the net. It isn’t loud. It gets very clear and very quiet, and it turns into a list. That’s the part I like least about myself, and I work at it every day, and I should’ve said that at your table instead of going formal on you. That part’s mine.”" },
          { t: 'p', text: "Kelsey had gone still. He had not seen this one. He had seen her still for a second at a time, asleep, or waiting on a serve. This was a hitter reading a set: all of her up on the ball, nothing moving, and behind the eyes the whole court being worked out." },
          { t: 'p', text: "She sat down on the cleared half of the bench. She looked at his right hand, at the knuckle that sat lower than the others. Then she looked at him." },
          { t: 'p', text: "“Why.”" },
          { t: 'p', text: "“That part isn’t only mine.”" },
          { t: 'p', text: "She heard it. He saw her hear all of it: not *I can’t say,* and not *I don’t know,* but a sentence built round somebody, with the somebody left out on purpose. She looked at him a long second." },
          { t: 'p', text: "“Okay. Then I’m not asking that one twice. Write that down, that’s a first.” She did not smile with it. “Is he okay?”" },
          { t: 'p', text: "“No. Not all the way.”" },
          { t: 'p', text: "“Are you?”" },
          { t: 'p', text: "“Mostly.”" },
          { t: 'p', text: "It was her mother’s word, off a church step, and they both heard it. One breath went out of her through her nose that was nearly a laugh. It was not a joke. Neither of them took it for one." },
          { t: 'p', text: "She was frowning at the coffees. He could see her going back for something, a day at a time." },
          { t: 'p', text: "“Cody,” she said. “Sunday. The plates thing.” She looked up. “You made a *joke.* You said parking ticket, and your hand was like this on Mom’s dish.” She put one mitten out flat on the air, and stopped it there. “I saw that. I didn’t know what I saw.”" },
          { t: 'p', text: "“There’s nothing for him to find. That’s what sealed is.”" },
          { t: 'p', text: "“I know what sealed is, I have a brother with a badge.” She thought. It did not take her long. “Then it’s not Cody’s. It’s mine. I can carry a thing. I carried Travis’s wedding ring in my *sock.*”" },
          { t: 'p', text: "She gave it as a reference, the best one she had. He took it as one." },
          { t: 'p', text: "“Nine years,” she said. She was still working. “You caught nine years, and they took it.”" },
          { t: 'p', text: "“They were right to.”" },
          { t: 'p', text: "“I didn’t say they weren’t.” She looked at him steadily. “I said nine years. I know what that is. I’d have chewed through a wall.”" },
          { t: 'p', text: "“Who knows? Like, here.”" },
          { t: 'p', text: "He went through it in order. “My family. Hannah; she was there. Dani. Tack, some of it. Caroline has about what you have now, the outline.” He sat down on the snow side of the bench, beside her. “And you.”" },
          { t: 'p', text: "She nodded. “Good. I didn’t want to be the only one holding it.”" },
          { t: 'p', text: "She meant it, and it was all she meant." },
          { t: 'p', text: "“Tack,” she said, after a moment. “Popcorn Tack.”" },
          { t: 'p', text: "“Some of it.”" },
          { t: 'p', text: "“That tracks.” She did not say why it tracked. She looked off at the trees, bare and black against the snow, and came back." },
          { t: 'p', text: "“I’m going to think about this for a while.” She said it straight at him, like a line call. “And there’s going to be a day, probably like Sunday, probably in the middle of something nice, where it scares me more than it does right now. I’m telling you now so when I get weird you know what it is, and you don’t go to the principal’s office about it.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Just okay?”" },
          { t: 'p', text: "“You gave me the forecast. I’ll bring a coat.”" },
          { t: 'p', text: "Her mouth moved at one corner, and stopped. She was not ready to be made to laugh, and she let him see that she had noticed him try." },
          { t: 'p', text: "“And you told me on a bench at eight in the morning when I came over here to say sorry to *you.*” She shook her head at that, slowly." },
          { t: 'p', text: "She took his right hand in both of hers, in the mittens. On Tuesday, in a hall, she had opened the fingers one at a time. She did not open them now. She held it shut, the whole fist of it, inside the yellow wool." },
          { t: 'p', text: "“That’s where it was. Okay. I’d rather know where.”" },
          { t: 'p', text: "Her mittens were warm from the cups. He had thought he would feel lighter, and he did not. He felt located. It was like being a thing put up on a shelf, where somebody knew to find it." },
          { t: 'p', text: "They sat like that. The coffee went on steaming at their feet, four cups of it, and nobody drank any. A girl went by on the path with her hood up and a cello on her back, and did not look at them. It was an ordinary thing to see on a bench: a boy, and a girl holding his hand in her lap as if it were cold, and warming it." }
        ] },
      { tag: 'Plain', text: "“It’s the thing I like least about myself. I work at it every day.”",
        fx: { flag: { kRepair: 'plain' }, log: "Thu Feb 11. Told her it’s the thing I like least. Not the story." },
        blocks: [
          { t: 'p', text: "“It’s the thing I like least about myself.” He said it to her, and not to the cups. “I work at it every day. I should’ve said that instead of going formal on you. That part’s mine.”" },
          { t: 'p', text: "It had contractions in it. He had checked." },
          { t: 'p', text: "Kelsey had gone still, like a hitter reading a set. It was the first true sentence she had been given about the hand that was bigger than a postage stamp, and she did not take it apart. She took it whole." },
          { t: 'p', text: "“Every day?”" },
          { t: 'p', text: "“Every day.”" },
          { t: 'p', text: "“Like, you get up, and it’s on the list.”" },
          { t: 'p', text: "“It’s the top of the list.”" },
          { t: 'p', text: "She looked at him as she looked at a rotation chart, to see who was really standing where." },
          { t: 'p', text: "“Okay. That’s—okay.” She sat down on the cleared half of the bench, and let her breath go. “I can work with *every day.* I had four years of two-a-days. I know what a person looks like who’s working at a thing. I just didn’t know that’s what I was looking at.”" },
          { t: 'p', text: "He sat down on the snow side. It came through his jeans at once." },
          { t: 'p', text: "“Tuesday,” he said. “I wasn’t going to do anything. I want you to have that. The hand on the wrist is me not doing anything.”" },
          { t: 'p', text: "“I know. I watched you. I *said.* I said that’s a lot of not doing.” She frowned at her own mittens. “And then the next day I did a show about it. Oh, that’s bad. That’s like making fun of a guy for wearing his seat belt.”" },
          { t: 'p', text: "“You didn’t know it was a seat belt.”" },
          { t: 'p', text: "“I knew it was *something.* That’s why I looked at you to check.” She breathed out. “And you said stop. Out loud. So that’s on me, and I’m done saying it, I’ve said it enough.”" },
          { t: 'p', text: "“And the principal,” she said. “What’s *he.*”" },
          { t: 'p', text: "“I’ve been trying to be careful with you. Since Sunday. That’s what careful sounds like when I’m trying not to say it loud.”" },
          { t: 'p', text: "She stared at him. “That was you being *nice?*”" },
          { t: 'p', text: "“He thinks so.”" },
          { t: 'p', text: "“Oh my gosh. That’s so much worse. I *yelled* at him.” She put a mitten over her eyes, and took it away. “Okay. So next time he shows up I say, hey, I know you, you’re the careful one, go get Wes.”" },
          { t: 'p', text: "“That’d work.”" },
          { t: 'p', text: "“It better. He’s got a tie on.”" },
          { t: 'p', text: "She looked at his right hand, at the knuckle that sat lower than the others. She looked at it for some time." },
          { t: 'p', text: "“Is there a story?”" },
          { t: 'p', text: "“There is. It’s not for a bench.”" },
          { t: 'p', text: "He watched her weigh it. She asked things twice; it was a rule of hers, and she had told him so in January. She had asked on Tuesday, in a hall, and she had asked now." },
          { t: 'p', text: "“Then it’s for somewhere,” she said. “I’m not asking a third time. Third time you just tell me.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“That’s not me being mad. That’s the rule.”" },
          { t: 'p', text: "“I know the rule.”" },
          { t: 'p', text: "“And when it’s somewhere, I don’t do a voice. I want that on the record. Whatever it is. I’ll sit there like Mamaw at a funeral.”" },
          { t: 'p', text: "“You don’t have to sit like anything.”" },
          { t: 'p', text: "“I’m *going* to, though.”" },
          { t: 'p', text: "She took his right hand in both mittens and turned it over, and back. Then she put it down on his own knee, and patted it once, as her grandmother had in church." },
          { t: 'p', text: "“And I’m retiring that one. The voice with the wrist. It’s out of the act.” She thought about it. “The rest of you is still in the act. I’m not a *saint.*”" }
        ] },
      { tag: 'Joke', text: "“Kincaid. Is. Sorry.”",
        fx: { flag: { kRepair: 'joke' }, log: "Thu Feb 11. Did the voice back. It worked." },
        blocks: [
          { t: 'p', text: "He put his jaw out. He let his right arm hang, and shut the fist, and clapped his other hand onto his own wrist. He dropped his voice as far as it went, which was not as far as hers." },
          { t: 'p', text: "“Kincaid. Is. Sorry.”" },
          { t: 'p', text: "It was bad. It was very bad. He had the hand wrong, and he knew the hand better than anyone living." },
          { t: 'p', text: "Kelsey looked at him for one second with her mouth open. Then she laughed. It was a real one, the goose one, and it cracked down the middle, and then she was crying a little, and laughing at that. She wiped her face on the yellow scarf with both hands." },
          { t: 'p', text: "“That’s *terrible.* Your caveman’s terrible. He sounds like a substitute teacher.”" },
          { t: 'p', text: "“He’s new.”" },
          { t: 'p', text: "“He’s got a *lanyard.* He’s got a seating chart and nobody’s in the right seat.” She hiccupped. “Do it again.”" },
          { t: 'p', text: "He did it again. It was worse." },
          { t: 'p', text: "“No. You’re doing it from your neck. It comes from the *feet.* Plant your feet.” He planted his feet, in the snow, and did it a third time, at the Arboretum, generally. A crow left a tree. Kelsey made a sound like a kettle." },
          { t: 'p', text: "She sat down on the cleared half of the bench because she had to, and pulled him down onto the snow side by his coat sleeve, and put her forehead against his shoulder and shook." },
          { t: 'p', text: "“I’m sorry,” she said, into the coat. “I’m so sorry. I had a whole thing.”" },
          { t: 'p', text: "“It was a good thing.”" },
          { t: 'p', text: "“You didn’t even hear it.”" },
          { t: 'p', text: "“I heard some of it.”" },
          { t: 'p', text: "“It was too long. Bree was right.” She sat up and wiped her eyes again. Her nose was red. “You can have the voice. I’m giving it to you. It’s yours, you can do it at me whenever I’m being a jerk, and I have to stop. That’s the trade.”" },
          { t: 'p', text: "“I don’t want it.”" },
          { t: 'p', text: "“Too bad. It’s a gift. You’re awful at it, it’ll last forever.”" },
          { t: 'p', text: "She blew her breath out at the trees. Her shoulders came down about an inch. He had not known how high she had been carrying them." },
          { t: 'p', text: "“I didn’t text,” she said." },
          { t: 'p', text: "“I didn’t either.”" },
          { t: 'p', text: "“I had it typed. I had it typed four times. One of them was just *hi.* I couldn’t send *hi.* I sat on Lindsay’s couch with my thumb on it for like an hour.” She looked at him sideways. “Did you have one typed?”" },
          { t: 'p', text: "“I had the thread open.”" },
          { t: 'p', text: "“That’s the same thing. For you that’s the same thing.” She was satisfied. “Okay. We’re both idiots. That’s even.”" },
          { t: 'p', text: "“Are we okay?”" },
          { t: 'p', text: "“We’re *so* okay. Feel my face, it’s soaking. That’s what okay looks like on me.”" },
          { t: 'p', text: "She leaned against him. The coffees steamed between their feet. Out on the path a jogger went by in a balaclava, and she said good morning to him, and he was too surprised to answer." },
          { t: 'p', text: "It was mended. He could feel that it was. Her weight was back against his arm where it went, and her mitten had found his coat pocket, and she was talking again in the ordinary way, about Bree, who had timed the speech on a microwave." },
          { t: 'p', text: "Nothing true had been said. She had told him, before any of it, that she did not know where he had gone on Tuesday. The question was still on the bench between them when they got up. Neither of them picked it up." }
        ] }
    ] },
    { t: 'if', cond: "f.kRepair === 'road'", then: [
      { t: 'if', cond: "(s['kelsey.trust'] || 0) < 15", then: [
        { t: 'set', fx: { stat: { 'kelsey.trust': 2 } } }
      ], else: [
        { t: 'if', cond: "(s['kelsey.trust'] || 0) < 16", then: [
          { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } }
        ] }
      ] },
      { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 8", then: [
        { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } }
      ] }
    ] },
    { t: 'if', cond: "f.kRepair === 'plain' && (s['kelsey.trust'] || 0) < 16", then: [
      { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } }
    ] },
    { t: 'p', text: "She found a napkin in the bottom of her carrier and blew her nose in it, thoroughly, and looked at him over the top." },
    { t: 'p', text: "“Scoreboard?”" },
    { t: 'p', text: "“Nobody won that one.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "She stood. She lifted his carrier and set it down on top of her own, and picked up the pair of them, all four cups, against her chest." },
    { t: 'p', text: "“These are mine now. I’m going to be so awake in ed psych.” She got the lid off one with her teeth and drank, and made a face at it, and drank again. “This is yours. It doesn’t have anything *in* it.”" },
    { t: 'p', text: "Then she kissed him, round the cups. Her nose was cold and her mouth tasted of his coffee. A man was coming along the path with an old yellow dog on a lead, and he looked at the snow. The dog looked at them." },
    { t: 'p', text: "“Thank you!” Kelsey said to the dog." },
    { t: 'p', text: "She was ten yards off, walking backward toward Tenth with the four coffees held up like a thing she had won, when she remembered." },
    { t: 'p', text: "“Lindsay’s at eight. She says bring the neck.”" },
    { t: 'if', cond: "(s['kelsey.bond'] || 0) < 19", then: [
      { t: 'set', fx: { stat: { 'kelsey.bond': 2 } } }
    ], else: [
      { t: 'if', cond: "(s['kelsey.bond'] || 0) < 20", then: [
        { t: 'set', fx: { stat: { 'kelsey.bond': 1 } } }
      ] }
    ] }
  ],
  next: 'saab_nap'
});
