PART('garage_mon', {
  title: "Steady as a Metronome",
  location: "The Monon · an auto-parts store on Range Line · the Kincaid garage · Carmel",
  time: 'Mon Dec 21, 2009 · 5:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The phone went off face down on the nightstand and walked itself a quarter inch toward the edge." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "6. monon. don't be tired.", time: 'Mon 5:20 AM' }
    ] },
    { t: 'p', text: "He was not, much. She was at the 116th Street crossing when he got there, one heel up on the base of the signal post, under the blinking hand, and nobody could have called it an accident this time; it had a time on it. She did not say hello. They went north, five miles out and back, and said almost nothing in any of them. It turned out they could run like that: no hello, a pace she could hold all morning. At the crossing again, waiting on a light for a garbage truck that was not coming, she put two fingers flat under the hinge of his jaw and looked at the Garmin, and her lips moved, and she took the fingers away. She did not tell him the number. She went east along 116th toward the Camry, and he stood there with his own pulse going where she had left it." },
    { t: 'card', kind: 'time', text: "3:40 PM" },
    { t: 'p', text: "Connor’s wipers left a smile on the glass, and Connor had said so at breakfast in the tone of a man reporting a structural concern, and so Wes was in an auto-parts store on Range Line with a paper list in his brother’s block engineering hand: *BLADES 22 / 20. NOT THE CHEAP ONES.* The store smelled of tire rubber and the pine tree that hung from every rearview mirror in Hamilton County. At the end of the aisle, past the blades, there was a rack of bulbs in blister packs and a fitment book on a chain, fat and greasy at the corners, like a phone book at a gas station. He turned to the page for a make no Kincaid had ever owned. He got it on the second try. He ran a finger down the years to one, and across, and read the number twice, the way you read a number you mean to keep without writing it down. Then he bought the blades. The kid at the register asked if he had found everything okay. He said he had." },
    { t: 'card', kind: 'location', text: "The garage · 5:30 PM" },
    { t: 'p', text: "His father was home from cases, at the bench, under the one bulb on its pull chain. Tie off and folded into the pocket of the fleece vest. Reading glasses up in his hair. His BlackBerry lay face down beside the vise, which meant he was not on call, or was and had decided the hospital could ring twice. Above him the pegboard went the length of the wall, every tool hung inside its own outline in black marker, so that if anything was missing you could see the shape of what was gone." },
    { t: 'p', text: "Wes set the bag with the blades on the hood of the Odyssey." },
    { t: 'p', text: "“How’s the grip?”" },
    { t: 'p', text: "He made a fist with his right hand and let it go. “Fine.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "It had never been about the grip. They both knew it, and it was a good question anyway, because it had an answer." },
    { t: 'p', text: "The garage was cold enough to see your breath in and his father had never in his life put a heater in it. The Audi ticked, cooling. Along the back wall the Christmas extension cords hung coiled on their own hooks, each inside its own black circle, because his father had once spent a December evening untangling them and had resolved, in the way of a man who has watched a good knee ruined by a bad habit, that it would not happen twice. There was a radio on the shelf over the bench, tuned to the AM station that did the Colts, turned off." },
    { t: 'p', text: "The day’s mail was stacked by his father’s elbow. He opened it the way he opened everything: one thumb under the flap and a single pass, no tear. A catalogue from a device rep. The Notre Dame alumni magazine, set aside for Saturday. Then a long envelope of heavy cream stock, and inside it a quarterly statement, several pages, stapled once at the corner. The letterhead was engraved. You could have read it with your thumb in the dark." },
    { t: 'beat', text: "*WHITLOCK, PRUITT & CO. · LaSalle Street · Chicago*" },
    { t: 'p', text: "His father read the last page first, like everybody. He read it with his glasses down, and then with them up, and then he held the page a little toward the bulb, as he did with a film he liked." },
    { t: 'p', text: "“Your friend’s father runs a steady shop.” He turned a page back, and then forward again, to make sure it said what it had said. “Steady as a metronome.”" },
    { t: 'p', text: "He said it warmly. It was the voice he used for a knee that had come back the way the textbook said it would." },
    { t: 'p', text: "In October, on a side yard on Jordan, a man in tweed had given his father a business card, and his father had looked at Wes once before he put it in his pocket. Wes had said the man was all right. He had meant it, and it had been a good Saturday, and he had not known he was vouching for anything." },
    { t: 'choice', id: 'e5c5_statement', style: 'dialogue', prompt: "*His father is holding her father’s letterhead.*", options: [
      { tag: 'Vouch', text: "“He’s a good guy.”",
        fx: { flag: { jimStatement: 'good' }, log: "Monday. Good paper. Steady." },
        blocks: [
          { t: 'p', text: "“He is. He does voices.” His father squared the pages on the bench with two taps. “I like a man who sends you the same number four quarters running. In my business that’s a patient who does his exercises.”" }
        ] },
      { tag: 'True', text: "“I don’t really know him.”",
        fx: { flag: { jimStatement: 'dontknow' }, log: "Monday. Good paper. Steady." },
        blocks: [
          { t: 'p', text: "“No. You know the daughter.”" },
          { t: 'p', text: "His father looked at him then, over the glasses, a half second longer than the sentence needed. It was the look he gave an X-ray that was fine, in case it was going to change its mind." },
          { t: 'p', text: "“From the study group.”" },
          { t: 'p', text: "“From the study group,” said Wes." }
        ] },
      { tag: 'Hedge', text: "“Maybe don’t put it all in one place.”",
        fx: { flag: { jimStatement: 'spread' }, log: "Monday. Good paper. Steady." },
        blocks: [
          { t: 'p', text: "His father looked up. “Now where did you hear that?”" },
          { t: 'p', text: "“Accounting. Chapter eleven. Diversification.”" },
          { t: 'p', text: "“It’s chapter eleven of something,” said his father, and laughed, the short one through the nose that took strangers a full minute to find. He opened the bottom drawer of the bench, where the other statements were, and filed this one with them, all of it, in one place." }
        ] }
    ] },
    { t: 'p', text: "The statement went back in its envelope. His father took a socket wrench down off the bench, where it had been left by somebody who was not him, and looked at it." },
    { t: 'p', text: "“Fourteen and oh,” he said." },
    { t: 'p', text: "“Teddy says the week off is rest.”" },
    { t: 'p', text: "“Teddy’s eleven. I don’t like a week off.” He turned the wrench over. “Your mother put a question mark after my brother.”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "“I’m going to take it off.”" },
    { t: 'p', text: "That was all. He hung the wrench in its outline on the first try, without looking, the black line round it exactly the size of the thing, and Wes understood that that was the rest of the sentence." },
    { t: 'if', cond: "f.letterOpened === 'garage'", then: [
      { t: 'p', text: "His father leaned back against the bench, where yesterday there had been a letter in the outline of nothing. “Your mother’s forgiven me the week,” he said. “She hasn’t started on the hour. Give her the hour.”" },
      { t: 'p', text: "“What hour?”" },
      { t: 'p', text: "“The one you were out here and she was in there.” He took his glasses down out of his hair and folded them. “She’ll want it back. Give it to her before she asks. She hates asking.”" }
    ], else: [
      { t: 'p', text: "His father leaned back against the bench and looked toward the kitchen door, through which, faintly, came the sound of his wife and his eldest not talking about something at a very high standard." },
      { t: 'p', text: "“Your sister says the true thing at the wrong volume,” he said. “Your mother does the right thing at the wrong speed. I’ve been married to one and raised the other, and I don’t know which one I’d fix.”" },
      { t: 'p', text: "“Maybe neither.”" },
      { t: 'p', text: "“That’s a resident’s answer.” But he nodded, as if he might chart it." }
    ] },
    { t: 'p', text: "Then he turned to the pegboard and addressed it. He used the voice he used for consent forms: level, unhurried, every clause load-bearing, so that afterward nobody could say they had not been told." },
    { t: 'p', text: "“Hypothetically. A young man is seen running at six in the morning, two days in a row, with a young woman his mother has asked about every Sunday for three years. The first young woman having recently, and kindly, ended things.”" },
    { t: 'p', text: "“Dad.”" },
    { t: 'p', text: "“Hypothetically.” His father found a pair of needle-nose pliers on the bench and fitted them back into their outline. “His father would want to know only one thing. And it isn’t the thing you think. He’d want to know the first girl was treated right.”" },
    { t: 'p', text: "There was a sentence that would have cleared it all up. It had a name in it. He could feel the shape of it the way you could see the shape of a tool on that board, by the line round the place where it was not." },
    { t: 'choice', id: 'e5m4_hypo', style: 'dialogue', prompt: "*He has not said her name. He has said everyone else’s.*", options: [
      { tag: 'Plain', text: "“She was. I didn’t do anything to Dani.”",
        fx: { flag: { jimHypo: 'treated' } },
        blocks: [
          { t: 'p', text: "His father nodded slowly, once, as at a lab value that had come back inside the range." },
          { t: 'p', text: "“Then his father has no further hypotheticals.”" },
          { t: 'p', text: "He had one more. Wes could see it, the way he could see the outline of the pliers before they went in. His father kept it." }
        ] },
      { tag: 'Deflect', text: "“It’s not what it looks like.”",
        fx: { flag: { jimHypo: 'looks' } },
        blocks: [
          { t: 'p', text: "“Son, I’m a surgeon. Everything is what it looks like.” His father took the glasses out of his hair at last and folded them into the vest. “I just don’t always know what I’m looking at.”" }
        ] },
      { tag: 'Joke', text: "“Hypothetically he’d say goodnight.”",
        fx: { flag: { jimHypo: 'goodnight' } },
        blocks: [
          { t: 'p', text: "His father considered the pegboard for a while." },
          { t: 'p', text: "“Hypothetically,” he said, “his father would let him.”" }
        ] }
    ] },
    { t: 'p', text: "He picked up his BlackBerry, turned it over, read nothing on it that he cared about, and put it in his pocket. He reached for the pull chain." },
    { t: 'p', text: "“Bring your brother’s blades in. They’ll freeze in the bag. Then they won’t go on and he’ll tell me about it.”" },
    { t: 'p', text: "The bulb went out. For a second, before Wes’s eyes caught up, the pegboard was nothing but its black lines, a wall of shapes, every one of them full." }
  ],
  next: 'darkroom'
});
