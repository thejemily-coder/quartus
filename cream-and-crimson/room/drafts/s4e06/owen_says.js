// S4E06 owen_says — "It's April" — Owen (Group C, the paper). Tue Apr 6, 4:40 – 4:58 PM. Wright Quad, the food court, a two-top.
// Owen keeps his months straight: "It's April." / "It's not that one." / "The house one's still the fall." (the fall = rushing
// Lambda Nu, nothing else; "Ask me in the fall" is NOT re-quoted). Wes asks standing up. c4 s4e6c4_owen (straight | hers | out);
// OWEN DECLINES on every road: the Dean, once, to the person it goes to; "two of me"; "Nobody types me" extended (he knows he said it
// twice); "Tell her it's not about her." He has a day and keeps it. No names in the scene (not Reid, Cole, Strickland or Caroline).
// "She left my mom in" CUT: the Oct 21 post does not name Julie (verified, s1e07); replaced by what the post does say ("It knows that
// somebody was."). m3 s4e6m3_relay at 4:58: desk replies "Received. The desk thanks him." on both roads.
// Stats: owen.trust +1 (clamped 25) on STRAIGHT and OUT only. Flags: s4e6Owen, owenDeclined, s4e6Relay.
PART('owen_says', {
  title: "It’s April",
  location: "Wright Quad · the food court, a two-top by the window",
  time: 'Tue Apr 6, 2010 · 4:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Owen Renner ate dinner at twenty to five, at Wright, the way some people go to the early Mass: because it was nearly empty and nobody he knew would be at it." },
    { t: 'p', text: "At that hour the food court was a woman wiping down the stir-fry counter in long slow strokes, three girls sharing one laptop by the drinks, and the radio the kitchen always had on, playing to the trays. Owen had the two-top by the window. Chicken strips, a cup of applesauce with the foil still on, a carton of milk. His backpack was on his knees under the table with both straps on his arms, as if the chair might be called away and he wanted to be ready to go with it." },
    { t: 'p', text: "He saw Wes come in through the doors off the quad with nothing in his hands, and he put the fork down." },
    { t: 'p', text: "Nobody walked into Wright without a tray unless he had come for a person. Owen knew that. He had picked the place partly for it." },
    { t: 'p', text: "In Wes’s shirt pocket was a half-sheet of legal paper, folded twice. At one in the morning, on the north stairs, after the line went dead, he had written the paper’s sentence down on it word for word, the way it had been said to him, because it was not his sentence and he did not want to carry it the length of a day and set it down wrong." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "Owen looked at him, and then past him, out the window, where the light on the quad had gone long and yellow and a boy was throwing a Frisbee to a dog that had no intention of bringing it back. He seemed to check something out there. Then he looked at Wes again." },
    { t: 'p', text: "“It’s April,” he said." },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“It’s not that one.” He did not make it a question. He had kept the calendar out loud all winter, a month at a time, so that nobody would have to count for him; he was keeping it now. “The house one’s still the fall.”" },
    { t: 'p', text: "“Still the fall,” Wes said. “I’m not here about the house. This is a different question.”" },
    { t: 'p', text: "Owen let his breath go. He had been holding it since the doors, and Wes heard the whole length of it come out." },
    { t: 'p', text: "“Okay.” He moved the milk carton an inch to the left, to make room for nothing. “Then ask. You can sit.”" },
    { t: 'p', text: "Wes did not sit. He stood beside the empty chair with one hand on the back of it. There was a way Owen thought a thing ought to be put to a person, and he had said what it was, on a staircase in January, about somebody else: standing up. Wes had carried that one around for three months. He could carry it across a food court." },
    { t: 'choice', id: 's4e6c4_owen', style: 'dialogue', prompt: "*Ask him.*", options: [
      { tag: 'Straight', text: "“She’s asking if you’d tell it yourself. Your words, in the paper. You can say no.”",
        fx: { flag: { s4e6Owen: 'straight', owenDeclined: true }, log: "Tue Apr 6, Wright. Asked Owen straight whether he'd tell it himself, in the paper. Told him he could say no." },
        blocks: [
          { t: 'p', text: "“She’s asking if you’d tell it yourself,” Wes said. “Your words, in the paper. Nobody else’s. You’d see every one before anybody did.” He stopped there and then didn’t. “You can say no.”" },
          { t: 'p', text: "“I know I can.” Owen looked at him a second longer than the sentence needed. “Good. You said it anyway.”" },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] },
      { tag: 'Her words', text: "Unfold the half-sheet and read him the paper’s sentence.",
        fx: { flag: { s4e6Owen: 'hers', owenDeclined: true }, log: "Tue Apr 6, Wright. Read Owen the paper's own sentence off a half-sheet. He made me ask it myself." },
        blocks: [
          { t: 'p', text: "He took the half-sheet out of his pocket and unfolded it and read it off the paper, exactly, in a voice that came out flatter than his own." },
          { t: 'p', text: "“‘The paper would like Mr. Renner asked whether he would give it his account. His words, not the paper’s; he would see every one of them before anyone else did.’”" },
          { t: 'p', text: "Owen held up one hand, flat, the way his mother held up a hand at a counter when the clerk started talking too soon." },
          { t: 'p', text: "“That’s her.” He nodded at the half-sheet, not touching it. “*You* ask.”" },
          { t: 'p', text: "Wes folded it once and put it back in his pocket. It had been a coward’s way to do it and they both knew it, and the kid had given him a second go at it without making anything of the first, which was a Batesville kindness and cost more than it looked." },
          { t: 'p', text: "“Would you tell it,” Wes said. “Yourself. In the paper.”" },
          { t: 'p', text: "“Better,” Owen said." }
        ] },
      { tag: 'The out', text: "“I’m supposed to ask you something. The answer can be no and I walk away.”",
        fx: { flag: { s4e6Owen: 'out', owenDeclined: true }, log: "Tue Apr 6, Wright. Told Owen the answer could be no and I'd walk away. Then asked." },
        blocks: [
          { t: 'p', text: "“I’m supposed to ask you something,” Wes said. “The answer can be no, and I walk away. That’s the whole deal.”" },
          { t: 'p', text: "“Okay.” Owen almost smiled. “Ask the something.”" },
          { t: 'p', text: "“Would you give the paper your account. Your own words, all of them. You’d see it before anybody.”" },
          { t: 'if', cond: "(s['owen.trust'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'owen.trust': 1 } } } ] }
        ] }
    ] },
    { t: 'p', text: "Owen did not answer right away. He took the foil off the applesauce, all the way round, and folded the foil in half and in half again, until it was a small hard square, and set it on the edge of the tray. Then he looked up." },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "He said it to Wes’s face and not to the table, the way he had said the other word on a landing in January. It was not loud. It did not need anything after it, and for a while he did not give it anything." },
    { t: 'p', text: "Wes waited." },
    { t: 'p', text: "“I went to the Dean,” Owen said. “I said it once. To the person it goes to. She said thank you.” He turned the folded foil over with one finger. “That’s where it goes. That’s where I put it.”" },
    { t: 'p', text: "Over at the stir-fry counter the woman finished her long strokes and started back the other way." },
    { t: 'p', text: "“If there’s another one of me out there,” Owen said. “A typed one. Then there’s two. And people get to pick the one they like.”" },
    { t: 'p', text: "Wes did not say anything to that. There was nothing to say to it that was not an argument, and he had not come to argue." },
    { t: 'p', text: "“When I said nobody types me.” Owen knew he had said it twice now, once on a staircase with a duffel at his feet and once on a step outside Franklin Hall, and he said it the third time as a man reads back his own handwriting. “I didn’t just mean the lady with the machine. There wasn’t even a machine. She had a pen.” He shrugged inside the backpack straps. “I meant anybody.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Tell her it’s not about her.” He did not say who. He had never said who, in all of it, and he did not need to. “She did the first one right. It said what it knew. Then it said what it didn’t.” He looked at the window. “*It knows that somebody was.* That’s the only part of that night anybody wrote down that I believe all the way.”" },
    { t: 'p', text: "Wes knew the sentence. He had read it in October with his own name two paragraphs above it. He had not known until now that the kid had it by heart." },
    { t: 'p', text: "“They gave me a day,” Owen said. “For the— they gave me a day. I’m not telling you the day.”" },
    { t: 'p', text: "“I didn’t ask.”" },
    { t: 'p', text: "“I know. I’m saying it so you don’t.” He picked the fork back up and did not use it. “I just want one thing that’s mine till it happens.”" },
    { t: 'p', text: "“Okay,” Wes said." },
    { t: 'p', text: "Owen looked at him. He looked at him for a while, the hand on the chair back and the empty pocket and the face, the way you check a ladder before you go up it." },
    { t: 'p', text: "“You’re not going to push.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Huh.”" },
    { t: 'p', text: "It was the Batesville one, the one with the whole county in it. He sat back in the chair, and the backpack came with him, and for the first time since the doors his shoulders were where shoulders go." },
    { t: 'p', text: "“You want one of these?” He turned the tray a little toward Wes. “They’re bad. They’re bad every day. I keep checking.”" },
    { t: 'p', text: "Wes took one. It was bad. He ate it standing, and Owen ate one sitting, and neither of them said anything about anything, and through the window the dog finally brought the Frisbee back, all the way, and dropped it on the boy’s shoe, and the boy was so surprised he forgot to throw it." },
    { t: 'p', text: "At four fifty-six Wes said, “See you,” and Owen said, “Yeah,” and went back to his applesauce, and did not watch him go, which was a courtesy, too." },
    { t: 'card', kind: 'time', text: "4:58 PM" },
    { t: 'p', text: "Outside on the walk the air was warm for April and smelled of cut grass from somewhere. He stood with his back to the brick and took out the phone." },
    { t: 'choice', id: 's4e6m3_relay', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Tue 4:58 PM', prompt: "*CORRECTIONS DESK*", options: [
      { tag: 'His words later', text: "*Asked. The answer is no. His words when I see you.*", sms: "Asked. The answer is no. His words when I see you.",
        fx: { flag: { s4e6Relay: 'words' }, log: "Tue Apr 6, 4:58 PM. Told the desk Owen said no. Kept his words for in person." },
        blocks: [ { t: 'p', text: "The no in a text. The rest in person, the way Owen had given it to him." } ] },
      { tag: 'He said no', text: "*He said no.*", sms: "He said no.",
        fx: { flag: { s4e6Relay: 'no' }, log: "Tue Apr 6, 4:58 PM. Texted the desk: He said no." },
        blocks: [ { t: 'p', text: "Three words. He looked at them after they went and thought they were about the size of the one Owen had used." } ] }
    ] },
    { t: 'p', text: "Forty seconds." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Received. The desk thanks him.", time: 'Tue 4:59 PM' }
    ] },
    { t: 'p', text: "*Him.* Not the correspondent. He read it twice, there against the brick, and put the phone away, and walked back toward Briscoe with the half-sheet still folded in his pocket and nothing on it anybody would ever need again." }
  ],
  next: 'wells_tuesday'
});
