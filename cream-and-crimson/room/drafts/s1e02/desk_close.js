PART('desk_close', {
  title: "Different Muscle",
  location: "Briscoe Quad · the Center Desk",
  time: "Wed Sep 9, 2009 · 11:52 PM",
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'if', cond: "f.rule4 === 'pushed'", then: [
      { t: 'p', text: "He came in at 11:22 carrying a thousand pages that were not his." },
      { t: 'p', text: "The lobby had its night face on: the long tube over the desk, the vending machine by the mailroom holding its one note. Dani was on the stool counting peppermints for the drawer log, lips moving. She looked at the stack against his chest. Then she looked past him, through the glass, at the lot, where there was no longer a Saab. Then she finished the row, because she had been counting." }
    ], else: [
      { t: 'p', text: "He came in at 11:52. The lobby had its night face on: the long tube over the desk, the vending machine by the mailroom holding its one note. Dani was on the stool counting peppermints for the drawer log, lips moving, and she finished the row before she looked up." }
    ] },
    { t: 'if', cond: "f.rule4 === 'pushed'", then: [
      { t: 'p', text: "“Lincoln’s guest signed out at eleven-oh-four,” she said. “Then stood in my parking lot for sixteen minutes.”" }
    ], else: [
      { t: 'p', text: "“Lincoln’s guest signed out at eleven-oh-four,” she said. “Then stood in my parking lot for forty-six minutes.”" }
    ] },
    { t: 'p', text: "“You timed it.”" },
    { t: 'p', text: "“I *estimated*.”" },
    { t: 'p', text: "It was his line. She handed it back across the counter like a thing he had left at the desk, and she didn’t smile when she did it." },
    { t: 'p', text: "“She your friend?”" },
    { t: 'p', text: "He opened his mouth, and what came out was:" },
    { t: 'p', text: "“I haven’t decided.”" },
    { t: 'p', text: "He heard whose sentence that was about a second after he had said it. So did Dani, whose eyebrow went up a quarter inch." },
    { t: 'p', text: "“That’s not how you talk, Carmel.”" },
    { t: 'if', cond: "f.rule4 === 'pushed'", then: [
      { t: 'set', fx: { stat: { 'dani.trust': 1, 'dani.bond': 1 } } },
      { t: 'p', text: "He had nothing for that. It was not how he talked. He had been standing in a parking lot being spoken to in complete sentences, and one of them had come in on his clothes." },
      { t: 'p', text: "She had thirty-eight minutes of shift left and he had nowhere to be. So he stayed, on the wrong side of the counter, with the bill on it between them like a third person, and she worked." },
      { t: 'p', text: "She did the late mail. She read each return address out loud and convicted the sender, which was how Dani Castellano sorted mail. “Capital One. Guilty.” A slot. “Somebody’s grandma, Terre Haute, there’s cash in it, you can feel the cash. Innocent.” A slot. “Columbia House. In *2009*. Life without parole.” She logged the drawer: the laundry quarters in stacks of four, the spare keys on their hooks, the peppermints, a number, her initials. She had his lanyard on, KELLEY in white on crimson. She had come by it on Labor Day, over a hand of euchre, and had not been seen without it since." },
      { t: 'p', text: "She did not ask what had happened in the lot. He kept waiting for it the way he had waited, eleven nights ago, with his hand in hers, and it kept not arriving. It was not that she didn’t want to know. He could see her wanting to. She just wasn’t going to pay for it by asking." },
      { t: 'p', text: "“What is that, anyway,” she said, to a postcard." },
      { t: 'p', text: "“The health care bill.”" },
      { t: 'p', text: "“The whole thing?”" },
      { t: 'p', text: "“A thousand and seventeen pages.”" },
      { t: 'p', text: "“And she just walks around with it.” She put the postcard in a slot. “Read me the first page.”" },
      { t: 'p', text: "“Why?”" },
      { t: 'p', text: "“’Cause I want to hear it in your regular voice. I want to know you still got one.”" },
      { t: 'p', text: "He turned the stack around. The top sheet was four colors of highlighter, with a small slanted hand going down both margins like grass in wind. Dani’s eyes went to that and stayed one second. She knew the slant. She had three lines of it in a binder under her elbow, with a peppermint on top." },
      { t: 'p', text: "He read around the handwriting." },
      { t: 'p', text: "“‘One hundred eleventh Congress, first session. H.R. 3200. To provide affordable, quality health care for all Americans and reduce the growth in health care spending, and for other purposes.’”" },
      { t: 'p', text: "It came out in his own voice: flat, Hamilton County, a little too careful with the numbers. He was more relieved than he would have guessed to find it was still in there." },
      { t: 'p', text: "“Stop,” Dani said. “‘And for other purposes.’”" },
      { t: 'p', text: "“It’s boilerplate.”" },
      { t: 'p', text: "“It’s where they keep it. Whatever it is. A thousand pages and they tell you on page one there’s other purposes.” She pointed a peppermint at the stack. “That’s the part I’d cross.”" },
      { t: 'p', text: "“You’d cross-examine a bill.”" },
      { t: 'p', text: "“I’d cross a ham sandwich. I went to the callout Tuesday. Mock trial. They gave me a junior to practice on, big guy, quarter-zip, and I crossed him till he asked for water.” She cracked a piece of ice, remembering it fondly. “You know what you do on cross? You only ask questions you already know the answer to. That’s the whole thing. That’s the bowers.”" },
      { t: 'p', text: "She shut the drawer log." },
      { t: 'p', text: "“That girl from upstairs asks the other kind. I watched her for ninety seconds and I could tell. Those people are dangerous, Carmel. I like ’em.” She looked at the margins again, upside down, the four colors. “But they’re dangerous.”" },
      { t: 'p', text: "He squared the pages. It was a thing to do with his hands." },
      { t: 'p', text: "“I’m not jealous,” Dani said. “I’m *observant*. Different muscle.”" },
      { t: 'p', text: "“I know.”" },
      { t: 'p', text: "“You don’t know. You’re finding out.” She took the last peppermint out of the jar and didn’t unwrap it. She turned it over on the counter, end for end. The radio behind her was between songs, and the vending machine held its note, and when she spoke again it was plain, without any of the weather in it, in a voice he had heard from her once, about a Lowe’s in Hobart." },
      { t: 'p', text: "“I know what I look like next to that. I’m not stupid either.” The peppermint went end for end. “I just got here first.”" },
      { t: 'p', text: "There was a right thing to say and there was nothing, and for about three seconds he could not tell them apart. She wasn’t asking him to argue with her. She would have convicted him for it. She had put a fact on a counter, the way she’d put his sheets on one, and she was watching what he did with facts." },
      { t: 'p', text: "“You got here with a futon,” he said." },
      { t: 'p', text: "It got her. She tried to stop it and it came out of her nose first, and then she was laughing, in spite of herself, with her forehead on the heel of her hand." },
      { t: 'p', text: "“Jammed in a *door*,” she said. “Sideways.”" },
      { t: 'p', text: "“You had a system.”" },
      { t: 'p', text: "“I had a three.” She wiped her eye with her wrist and looked at the clock, and then at him, for the length of time she had once looked at a knuckle. Whatever she saw, she filed. At midnight the sophomore with the Xbox came through the glass doors, on time, as if in apology for the entire building." },
      { t: 'p', text: "Dani slid off the stool. She ate the peppermint. She came around the end of the counter and looked at the thousand and seventeen pages, and then, pointedly, did not offer to carry any of them." },
      { t: 'p', text: "“Walk me up.”" },
      { t: 'p', text: "He walked her up, five flights, with another girl’s handwriting under his arm. She went ahead of him. She talked the whole way." }
    ], else: [
      { t: 'p', text: "It wasn’t. It was how somebody talked who had spent an evening against a vending machine and most of an hour at a car, and it had come in on him like smoke on a jacket." },
      { t: 'p', text: "A beat. The jar. A piece of ice, cracked. She looked at him the way you look at a card you didn’t ask for and are going to have to play." },
      { t: 'p', text: "She did not ask what the forty-six minutes had been for. She had a binder that told her when people came and went, and she had never once needed it to tell her why." },
      { t: 'p', text: "Then she let him off. She was off in eight minutes, and he watched her decide to be eighteen about it, which he understood was a decision, and not a free one." },
      { t: 'p', text: "“I’m not jealous,” she said. “I’m *observant*. Different muscle.”" },
      { t: 'p', text: "She dropped the last peppermint into the jar, wrote a number in the log, and shut it. She had his lanyard on, KELLEY in white on crimson, and she straightened it like a tie." },
      { t: 'p', text: "“Walk me up.”" },
      { t: 'p', text: "In his pocket, CORRECTIONS DESK was filed two lines above *Dani (5)*, and the phone went on seeing no difficulty with this. He walked her up." }
    ] }
  ],
  next: 'tag_fifth'
});
