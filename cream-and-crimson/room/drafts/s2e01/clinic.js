PART('clinic', {
  title: "Reservations",
  location: "IU Health Center · the lobby, the vending alcove",
  time: 'Wed Dec 2, 2009 · 1:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { cast: { priya: { name: 'Priya', role: 'Second-year nursing student · the H1N1 clinic', bio: '“I’m the adult. Barely.” Runs two folding tables and a line of forty. Laughs like somebody opening a window.' } } } },
    { t: 'p', text: "The Health Center lobby had been cut in half for the day with stanchions and blue tape. At the far end stood two folding tables under a laser-printed sign, *H1N1 — RESERVATIONS ONLY,* and a line of students holding printouts. Each one stood a little apart from the next, as if the thing were already catching. There was a pump of hand sanitizer on every flat surface." },
    { t: 'p', text: "At the first table, with a clipboard and a yellow highlighter, sat Ruth Ann Yoder, in the cream cardigan, with her hair pinned up. She was checking names against a list with one finger. The finger moved for every letter." },
    { t: 'p', text: "At the second table, with a stack of forms and a box of pens, sat Hannah Reyes. She had the ponytail and the Garmin, and her hands were chapped red at the knuckles from a semester of washing them to a standard. She looked up once when he came in, at him and then at who was with him, and went back to the forms. It was triage, and it took her a second and a half." },
    { t: 'p', text: "Running both tables was a second-year in navy scrubs, with a lanyard so full of pins that it clicked when she turned." },
    { t: 'p', text: "“Priya,” she told the line, for the new arrivals. “Second-year. I’m the adult. Barely. Printout out, ID out, and do not lick anything.”" },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "Sully had crossed campus on a horse race and one bench outside the Union. He had not finished sitting down when a nurse practitioner came out of a door at the near end of the lobby with a folder." },
      { t: 'p', text: "“Mr. Sullivan. We’ve met on paper.”" },
      { t: 'p', text: "Sully stood up again. He saluted her, and went. The door closed behind them. It was an ordinary door, with a wire-glass window and a paper sign that said PLEASE KNOCK. Wes chose the plastic chair with the best view of it and left his book on the seat to hold it. Then he went and stood in the line, because a girl at a front desk had put him on a list." }
    ], else: [
      { t: 'p', text: "Wes was four from the front when the lobby doors opened and Tack brought Sully in. He was not holding him. He was walking where an arm would be if one were wanted. A nurse practitioner met them with a folder." },
      { t: 'p', text: "“Mr. Sullivan. We’ve met on paper.”" },
      { t: 'p', text: "Sully saluted her and went through a door at the near end. Tack lifted two fingers at Wes across forty people. Then he took the plastic chair nearest that door, opened a geology text across his knee, and was done moving." }
    ] },
    { t: 'p', text: "The one ahead of Wes was a junior. He had a Kelley fleece, loafers with no socks in December, and a BlackBerry he had not put away. He had no printout." },
    { t: 'p', text: "“I do not have you on today’s list,” Ruth Ann said. “The list is by reservation. The next reservations open Friday morning.”" },
    { t: 'p', text: "“No, yeah, it’s a mistake. I signed up. Check again.”" },
    { t: 'p', text: "She checked again. She did it with the finger, aloud, the whole of the H’s. “Hagan. Hanna. Hardesty. Heller. Hess. Hsu.” She turned the page, to be fair to him, and turned it back. “I do not have you on today’s list.”" },
    { t: 'p', text: "He put both hands on her table and leaned. He said the next thing slower and louder, as people do to someone they have decided is foreign or simple." },
    { t: 'p', text: "“Is there somebody else I can talk to. Somebody who *works* here.”" },
    { t: 'p', text: "“I work here until four,” Ruth Ann said, level. “I do not have you on today’s list.”" },
    { t: 'p', text: "It was the second time. His voice had an edge on it now that the whole lobby could hear, and the line had gone quiet in the way a line does. Priya was at the far end with a box of gloves and had not turned around yet. Ruth Ann’s eyes had not come up from the clipboard. Her ears had not changed color. Her finger was still on the H’s, holding the place." },
    { t: 'choice', id: 'e1c6_clinic', style: 'dialogue', prompt: "*She has said it twice. She has not looked up. Nobody asked you.*", options: [
      { tag: 'Quiet', text: "“She told you twice. It’s the same list both times.”",
        fx: { stat: { 'ruthann.bond': 1 }, flag: { clinicLine: 'quiet' }, log: "Wednesday. A list. A sentence nobody asked for." },
        blocks: [
          { t: 'p', text: "“She told you twice,” Wes said. “It’s the same list both times.”" },
          { t: 'p', text: "He said it to the junior’s shoulder, at the volume you use in a library. He did not look at the table." }
        ] },
      { tag: 'Sir', text: "“Sir. Friday morning. She said when. I’d write it down.”",
        fx: { stat: { 'ruthann.bond': 1 }, flag: { clinicLine: 'sir' }, log: "Wednesday. A list. A sentence nobody asked for." },
        blocks: [
          { t: 'p', text: "“Sir,” Wes said. “Friday morning. She said when. I’d write it down.”" },
          { t: 'p', text: "He did not look at the table. The junior was twenty years old, in loafers, and a freshman had called him *sir* without a joke anywhere in it. At the next table Hannah Reyes bit the inside of her cheek. She had heard him say it to umpires. It was only how he talked. Lincoln had four minutes on it." }
        ] },
      { tag: 'Dry', text: "“The line’s behind me. It’s shorter than this conversation.”",
        fx: { stat: { 'ruthann.bond': 1 }, flag: { clinicLine: 'dry' }, log: "Wednesday. A list. A sentence nobody asked for." },
        blocks: [
          { t: 'p', text: "“The line’s behind me,” Wes said. “It’s shorter than this conversation.”" },
          { t: 'p', text: "He said it to the back of the fleece and not to the table. Two people in the line laughed. Ruth Ann did not. She was counting something." }
        ] }
    ] },
    { t: 'p', text: "The junior looked round. Then he looked up, which he had not expected to have to do. He took in the size of what was behind him, and how still it was standing. And he found his manners. They had been on him the whole time, like the BlackBerry." },
    { t: 'p', text: "“Friday. Fine. Thanks.”" },
    { t: 'p', text: "He went out through the stanchions with his thumbs going. Wes had not moved his hands. The sentence would not have worked from a smaller boy. He knew that, and he did not like knowing it." },
    { t: 'p', text: "Ruth Ann drew a line through nothing, because the man had never been on the list. She capped the highlighter. She did not look up." },
    { t: 'p', text: "“I had it.”" },
    { t: 'p', text: "A half-second went by." },
    { t: 'p', text: "“But I noticed.”" },
    { t: 'p', text: "She held out her hand for his printout. He did not have a printout. He had a pink package slip from the Briscoe desk, and he gave her that. She read the back of it, the capitals and the *D.C.* Then she found him with the finger." },
    { t: 'p', text: "“Kincaid, Wesley. One-twenty. You are on the list.” The finger went down a line. “Someone has written your name twice.”" },
    { t: 'p', text: "“That’s for security.”" },
    { t: 'p', text: "She did not know what that meant. She entered it anyway, in the margin, in pencil." },
    { t: 'p', text: "Priya had come back with the gloves in time for the end of it, and she laughed. It was a big easy laugh, and that whole end of the lobby got lighter." },
    { t: 'p', text: "“*I had it, but I noticed.* Yoder. That is the most romantic thing I have ever heard you say to a clipboard.”" },
    { t: 'p', text: "Ruth Ann’s ears went red. It happened at the laugh. Wes was already being waved along, and she had not looked his way once. She looked at Priya’s lanyard, pin by pin. Then she looked down at the list." },
    { t: 'p', text: "“The clipboard and I are not courting,” she said, a half-second late." },
    { t: 'p', text: "Priya laughed again, and went off down the line calling for IDs." },
    { t: 'p', text: "His shot was at a screened station, from a staff nurse he did not know. She took the left arm because he said left. It was ten seconds. The Band-Aid had a cartoon pig on it, pink, with a thermometer in its mouth." },
    { t: 'p', text: "“Somebody ordered those as a joke,” the nurse said. “Now we have four thousand.”" },
    { t: 'p', text: "Off the lobby was a vending alcove with two machines and a television on a wall bracket. It was on mute, with the captions running. Hannah was in there on her ten, feeding quarters into the snack machine. She already had a packet of crackers in her other hand. Those were for whoever turned out to need them, and somebody always did." },
    { t: 'p', text: "On the screen a statement from a golfer’s website was going by, a line at a time. The word *transgressions* crawled through and was gone." },
    { t: 'p', text: "“That’s a word you only use if a lawyer picked it,” Hannah said, to the machine. Then she turned around and went over him the way she did, from the pig to the boots. “You eating?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Who walked Sullivan?”" },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'p', text: "“Me.”" },
      { t: 'p', text: "“Good. Stay till he’s out. He leaves if nobody’s in the chair.”" }
    ], else: [
      { t: 'p', text: "“Tackett.”" },
      { t: 'p', text: "“Okay.” She thought about Tackett. “He’ll stay. He’s a stayer.”" }
    ] },
    { t: 'p', text: "“How’s Dani?”" },
    { t: 'p', text: "“Loud.”" },
    { t: 'p', text: "“Good.” The machine dropped a bag of pretzels into the tray. She did not bend for it yet." },
    { t: 'p', text: "“Marcus and I are done. Don’t make a face. It was a clean break. He’s a clean-break person.”" },
    { t: 'p', text: "She gave him the rest like a chart, with the times in it. It was the Sunday of break. It was on the phone. It took eleven minutes, and she had stood in her parents’ garage for it, beside the refrigerator with the Capri Suns." },
    { t: 'p', text: "“He took four days to text me after court. I counted the four days. Then I noticed I wasn’t mad, and that was the answer.”" },
    { t: 'choice', id: 'e1c7_hannah', style: 'dialogue', prompt: "*She told you not to make a face.*", options: [
      { tag: 'Ask', text: "“Are you okay?”",
        fx: { stat: { 'hannah.bond': 1, 'wes.asks': 1 }, flag: { hannahNews: 'asked', hannahSingle: true }, log: "Wednesday. A clean break." },
        blocks: [
          { t: 'p', text: "“Are you okay?”" },
          { t: 'p', text: "She actually checked before she answered. He saw her do it. Her eyes went off to one side for a second, as if at a monitor." },
          { t: 'p', text: "“I’m tired. That’s the honest one. I’m not sad. I looked for sad and it wasn’t in there.”" },
          { t: 'p', text: "She got the pretzels out of the tray, and put the crackers in his hand." },
          { t: 'p', text: "“Thanks for asking it like a question,” she said, and went back to her table." }
        ] },
      { tag: 'His way', text: "“Okay.”",
        fx: { flag: { hannahNews: 'okay', hannahSingle: true }, log: "Wednesday. A clean break." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "She heard it. It was his word, flat, a whole sentence with a lid on it. She had learned it from him. She used it now on drunk freshmen in stairwells." },
          { t: 'p', text: "“Yep,” Hannah said. “That’s the one I do. It sounds worse coming back.”" },
          { t: 'p', text: "It was not unkind. She got her pretzels out of the tray and went back to her table, with three minutes of her ten unspent." }
        ] },
      { tag: 'Joke', text: "“Did he at least return the wheel?”",
        fx: { flag: { hannahNews: 'joke', hannahSingle: true }, log: "Wednesday. A clean break." },
        blocks: [
          { t: 'p', text: "“Did he at least return the wheel?”" },
          { t: 'p', text: "She laughed, the gross clinical one, with her head back." },
          { t: 'p', text: "“He returned a *hoodie.* Folded. With a note that said ‘ride safe.’ I don’t *ride,* Wes.”" },
          { t: 'p', text: "Then she checked his face, as she would have checked a drip." },
          { t: 'p', text: "“You’re allowed to be glad,” she said. “Just don’t be glad at me.” She took her pretzels back to the table." }
        ] }
    ] },
    { t: 'if', cond: "f.sullyWalk === 'waited'", then: [
      { t: 'card', kind: 'time', text: "3:10 PM" },
      { t: 'p', text: "The line was gone. Priya was wiping down the tables with something that smelled like a pool, and the stanchions had been walked back against the wall. In Ballantine they would be at the river by now. Sully was still behind the door." },
      { t: 'p', text: "Wes had been in the plastic chair for two hours. Caulaincourt was shut on his knee with one finger in it. He had not turned a page since two." },
      { t: 'p', text: "Ruth Ann was stacking clipboards. She crossed the lobby with a box of pens and set it down on the chair beside his. The pens lived in a tub under her own table. She had not needed to cross a lobby to put them anywhere." },
      { t: 'p', text: "She regarded the chair. Then the door with its paper sign, and then the book." },
      { t: 'p', text: "“You wait like someone who has done it before.”" },
      { t: 'p', text: "“Hospitals. My dad’s.”" },
      { t: 'p', text: "It was true. A surgeon’s son does his homework in a great many waiting rooms. It was not the whole of it. There had been other chairs, in other buildings, where he had waited to be told what he was." },
      { t: 'p', text: "She nodded, as if he had given an amount." },
      { t: 'p', text: "“It is a skill. Most people wait at a thing. You wait for it.”" },
      { t: 'p', text: "She went back to her table. That was the entire exchange. The pens stayed where she had put them." },
      { t: 'set', fx: { stat: { 'ruthann.bond': 1 } } },
      { t: 'p', text: "At twenty-five past three the door opened, and Sully came out with a white paper bag and a tri-fold. He had some color back. It was not much, and it looked borrowed." },
      { t: 'p', text: "“They gave me a *pamphlet,* Wesley.”" },
      { t: 'p', text: "He held it up and read the cover to the lobby. “*Sleep and Stress During Finals.* I’ve been diagnosed with December.”" },
      { t: 'p', text: "His hands were not quite steady on the paper. Across the lobby Hannah had her coat half on. She had seen the hands. She did not come over." },
      { t: 'if', cond: "f.hannahNews === 'asked'", then: [
        { t: 'p', text: "She looked at Wes, and then at his coat pocket, where the crackers were. He got them out. Sully ate two on the steps and put the pamphlet in his hat." }
      ], else: [
        { t: 'p', text: "She held up the packet of crackers instead, so that Wes could see it. He crossed and took them. Sully ate two on the steps and put the pamphlet in his hat." }
      ] }
    ], else: [
      { t: 'p', text: "He had forty minutes to get to Ballantine and needed ten. At the lobby doors he slowed down by the plastic chair." },
      { t: 'p', text: "Tack turned a page. He did not look up from it." },
      { t: 'p', text: "“Go to class, Catcher. I been waiting on things since before you could drive.”" }
    ] }
  ],
  next: 'lowell_last'
});
