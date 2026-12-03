PART('owen_told', {
  title: "Decided",
  location: "Briscoe Quad · third floor, Owen’s doorway, then the north landing",
  time: 'Thu Nov 19, 2009 · 9:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "f.owenTold === 'asked'", then: [
      { t: 'p', text: "The paper turkey was still on Owen Renner’s door. The recipe card was not. There were four curls of tape where it had been, and he knocked under those." }
    ], else: [
      { t: 'p', text: "He knocked under the recipe card. *KNOCK. HE IS FINE.* It was the only door he had been to all day that told you what to expect." }
    ] },
    { t: 'p', text: "Owen opened it with a rolled pair of socks in each hand. Behind him a duffel sat on the right bed with its mouth open, half full. He was not leaving until Wednesday. He had been raised to pack early." },
    { t: 'p', text: "“Somebody offered me a deal today about your night,” Wes said. “I said no. I thought you should hear it from me.”" },
    { t: 'p', text: "Owen put the socks down on the dresser, next to a square of green felt." },
    { t: 'p', text: "“Who offered?” he said, mildly." },
    { t: 'p', text: "“The president of your house.”" },
    { t: 'p', text: "“It’s not my—” He stopped. He looked at the felt, and at what was face down on it. He did not finish that one, either way. “Okay. What was the deal?”" },
    { t: 'p', text: "Wes gave it to him in the hall, flat, in order. A page from the guest book at the desk, the page for that night: two names, two times, the host who signed them in. It had been taken out of the book. Strickland wanted it burned, and every copy; there were three. For that, a police form about his face would go on having nobody’s name on it. No letter would go to Lambda Nu’s national about Wes. And the people who held the note on the house would leave it alone until June." },
    { t: 'p', text: "“So you’d have got all that,” Owen said." },
    { t: 'p', text: "“I would have.”" },
    { t: 'p', text: "“And I’d have got—”" },
    { t: 'p', text: "“Nothing. You weren’t in it. That was the first thing wrong with it.”" },
    { t: 'p', text: "Two doors down the RA’s door stood open on a television. Owen looked at it, and put a finger up, and walked. Wes followed him through the fire door." },
    { t: 'p', text: "The bike was gone from the landing. Owen went to the middle of the linoleum and turned around there, under the window, with his arms crossed. He was standing on the place. He did not notice that he was. Wes did, and kept it to himself, and stood one step down so as not to be the taller." },
    { t: 'if', cond: "f.owenTold === 'all'", then: [
      { t: 'p', text: "“Halloran and Mahler,” Owen said. “Hollis. That’s the page. The stuff you told me Tuesday, except a desk wrote it.”" },
      { t: 'p', text: "“Yes.”" }
    ], else: [
      { t: 'if', cond: "f.owenTold === 'asked'", then: [
        { t: 'p', text: "“Two names,” Owen said. “I’ve got the one. I still don’t want the other. Not today either.”" },
        { t: 'p', text: "“It’s on the page when you do.”" }
      ], else: [
        { t: 'p', text: "“Two names,” Owen said. “So that’s what was his. Tuesday. The somebody else.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“Okay.” He put that with the other one." }
      ] }
    ] },
    { t: 'if', cond: "f.offer === 'card'", then: [
      { t: 'p', text: "“There’s one more thing. There’s a photograph. I told him it exists.”" },
      { t: 'p', text: "“A photograph of me?”" },
      { t: 'p', text: "“Of the stairs. Last week. Not you. His hand on a kid’s neck, and who was holding the arms.”" },
      { t: 'p', text: "“Whose is it?”" },
      { t: 'p', text: "“A friend’s.”" },
      { t: 'p', text: "“Did you ask your friend?”" },
      { t: 'p', text: "Wes had not. On Sunday he had told the photographer to keep the card safe and show nobody. On Thursday he had shown a man himself, in one sentence, because it would land." },
      { t: 'p', text: "“No.”" },
      { t: 'p', text: "Owen let that sit. He was kind enough not to pick it up." },
      { t: 'set', fx: { flag: { lincolnNotAsked: true } } }
    ] },
    { t: 'p', text: "“What’d it cost you? Saying no.”" },
    { t: 'p', text: "“I don’t know yet. He says nothing happens. He says that’s the expensive part.”" },
    { t: 'p', text: "“That sounds like him. He talked to our study table one time. Everything he said was a nice thing, and then you got home and it wasn’t.” Owen looked at the gauze, and for the first time looked at it on purpose. “And he can still say it was you. Whenever he wants.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“You said no,” Owen said." },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“For me.”" },
    { t: 'p', text: "“It wasn’t mine to—”" },
    { t: 'p', text: "“But you said it. You didn’t ask me. You came down here to tell me how it went.”" },
    { t: 'p', text: "There was no heat in it at all. He was a boy describing a thing accurately, the way he would tell you a dryer had finished." },
    { t: 'p', text: "“My mom does that. She goes and handles it, and then she comes in my room and sits on the bed and tells me it’s handled. She’s usually right.” He uncrossed his arms and did not know what to do with them, and crossed them again. “It’s still— you know.”" },
    { t: 'p', text: "Wes knew. A decision had been made about him once, in about four hours, by somebody who loved him, and he had been told when it was over. She had been right, too. He had gone a year and a half without the word for it, and a boy with a new haircut had just handed it to him in a stairwell. *It’s still.* And he had done it in her voice, at this boy’s door: *I said no. I thought you should hear it from me.*" },
    { t: 'p', text: "“I should have asked,” he said. “I’m asking now. What do you want done with it?”" },
    { t: 'set', fx: { stat: { 'wes.asks': 1 } } },
    { t: 'p', text: "Owen looked at him to see whether it was a real one. Then he sat down on the top step, with his back to the window, and Wes sat on the one below." },
    { t: 'p', text: "Through the fire door a television was going in the lounge. A crowd, and a whistle, and a man’s voice getting tired." },
    { t: 'p', text: "“If I say give it to the Dean. My mom has a lawyer by Monday. I know her. She’s already got the legal pad. And she’d be right.” He said it slowly, to the stairs going down. “And then I’m the kid from the thing. Till I graduate. I walk in a class and I’m the thing.”" },
    { t: 'p', text: "He turned his right hand over on his knee and looked at the palm." },
    { t: 'p', text: "“I just want to be a person who didn’t almost die. Can I just be that?”" },
    { t: 'p', text: "Wes did not answer it. He had done enough answering for this boy today." },
    { t: 'p', text: "“And I can’t say burn it. I’ve got a haircut.” Owen touched the place. Then he looked up, because he had not been asked first, and there was one thing more. “If I’d wanted to, though. Burn it. Would you have gone back over there and told him yes?”" },
    { t: 'p', text: "It was a fair question. Wes went looking for the answer and found the other things in the bargain standing in front of it: a clerk’s envelope, a page in a notebook, a house. He had said no for all of them in one word. He did not know what he would have done with one yes." },
    { t: 'p', text: "“I don’t know,” he said. “I’d like to say yes. I don’t know.”" },
    { t: 'p', text: "Owen nodded. He seemed to think more of that than he would have of the other." },
    { t: 'p', text: "“Okay. Not yet, then. I’m going to go home and eat. I’m going to take two finals. Ask me in January.” He held up one finger, not unkindly, the way his mother must. “*Ask* me.”" },
    { t: 'p', text: "“I’ll ask you.”" },
    { t: 'p', text: "“Okay.” It was his own, Batesville’s. He got up and brushed off the seat of his jeans. At the fire door he stopped with his hand flat on the bar. “Thanks for coming down, though. You didn’t have to do that part either. A lot of people would’ve let me hear it in the hall.”" },
    { t: 'set', fx: { setStat: { 'owen.trust': 6 }, flag: { owen10: 'notyet', owenJanuary: true }, log: "The landing. You had already said it for him." } },
    { t: 'p', text: "The door sighed shut on its arm. Sneakers, a knob, and then only the lounge." },
    { t: 'p', text: "Wes stayed on the stair. He counted, because counting was what he had that worked." },
    { t: 'p', text: "A wall behind Geology: he had told a reporter where a man would be sitting, and let the man find out when she sat down. A truck on a Thursday: he had dictated what a boy from Carmel went to Briscoe to say, and the boy still did not know he had been spoken for. A trophy room. That was three times in eight days he had decided for another man, with good reasons every time. He had excellent reasons. He came from a house that kept them in a drawer." },
    { t: 'p', text: "One of the three had told him he was not a landmark. This one had thanked him. He found that he would rather have had the first." },
    { t: 'p', text: "Through the fire door the television went on. It was a basketball game from somewhere with palm trees, and it was going badly." }
  ],
  next: 'dani_desk'
});
