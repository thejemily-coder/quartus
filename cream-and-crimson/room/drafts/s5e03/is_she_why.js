// S5E03 is_she_why — "Already Somewhere" — Sat Jun 5, 4:30 – 7 PM EDT. SR 37 north; the Kincaid driveway; the kitchen. pov wes. Heat 0.
// Group D. Nora starts it past Martinsville, camera capped: "Kelsey talked to me. You know that, right." Three confidences (sheet
// discrepancy 4): (1) Sun Feb 28, after dinner, ten minutes alone under the red bulb: Wes told Kelsey about the lot and that part was
// not his to tell, and did not spend it to impress her (most boys would have); she could not tell whether he was where he wanted to
// be or only where he was supposed to be, and he was very good at the second one; asked Nora not to repeat it. (2) ~Thu Apr 1,
// Facebook: did her brother ever lie / *badly. you'd know.* / *that's what I thought.*; the look over the potatoes Easter weekend.
// (3) Sat Apr 17, last message: not coming to opening day; tell Teddy it is not him; "already somewhere"; Nora's *ok.*
// c2 colors one line (why she tells him now). c4 s5e03c4_kelsey (more | told | touch); Wes's real story (six or seven sentences; no
// "backup boyfriend"; Kelsey quoted only "You were there, Wes."; Caroline unnamed: "a friend"). "Is she why?" in the driveway, engine
// off; no answer; the narration states what he believes, no interpreted look; Nora's "ok."; she gets out. Kitchen seed: Ellen
// "Did you see anybody?" / the house was empty / "Mm." Teddy and the mascot. Flags s5NoraKelsey, s5IsSheWhy, s5WesKelseyTold,
// s5e3KelseyAsk. nora.trust +1.
PART('is_she_why', {
  title: "Already Somewhere",
  location: "State Road 37 north · Carmel",
  time: 'Sat Jun 5, 2010 · 4:30 PM EDT',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "They went home by 37, because it was faster and because neither of them wanted the hills again. The road ran straight and four lanes wide through the quarry country, past the stone yards with their blocks stacked in the sun like a city waiting to be put up somewhere else, past a fireworks tent already open for July. Nora had the CD going low. Half a sandwich sat on the dash in its paper." },
    { t: 'p', text: "Somewhere past Martinsville she put the lens cap back on the Pentax. She did it carefully and on purpose, the way some people take off their glasses to say a thing, and set the camera face down in her lap." },
    { t: 'p', text: "“Kelsey talked to me,” she said. “You know that, right.”" },
    { t: 'p', text: "He knew about the darkroom. The last Sunday in February: Kelsey coming back from the basement bathroom and stopping at the open door to ask why all the prints were so dark, and Nora on the stairs behind her deciding, and then giving her the whole answer, a minute long, which for Nora was a speech. *That’s a whole thing,* Kelsey had said, and Nora had said it back to her. Then Spit on the basement carpet, and Nora losing the first hand. He had stood at the foot of the stairs so as not to be in it. He had thought that was the whole of it." },
    { t: 'p', text: "“Some,” he said." },
    { t: 'p', text: "“More than some.” Nora looked at the road. “Three times. I kept them. I’m going to give them to you now, and then they’re yours, and I’m done carrying them.”" },
    { t: 'if', cond: "f.s5e3Ask === 'plain'", then: [
      { t: 'p', text: "“You asked me straight today,” she said. “So this is straight back.”" }
    ] },
    { t: 'if', cond: "f.s5e3Ask === 'why'", then: [
      { t: 'p', text: "“You told me your why today,” she said. “So here’s mine. It’s the same kind of thing.”" }
    ] },
    { t: 'if', cond: "f.s5e3Ask === 'release'", then: [
      { t: 'p', text: "“You told me today I didn’t have to,” she said. “I don’t have to do this either. That’s how you know it counts.”" }
    ] },
    { t: 'p', text: "The first was that same Sunday. After dinner, while their mother was at the sink and their father had gone out to the garage and Wes was out warming up the Accord, Kelsey had gone back down to the darkroom by herself, knocked two and then one, the family knock, which nobody had taught her, and stood with Nora under the red bulb for ten minutes." },
    { t: 'p', text: "“She said you’d told her about the lot,” Nora said. “And that you’d told her there was a part of it that wasn’t yours to tell. And you didn’t tell it. She said most boys would have. She said most boys would’ve spent it on her by the second week, to look deep.” Nora’s voice did not change for any of it. She delivered Kelsey the way she delivered weather. “She said it with italics. I’m not doing the italics.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“And then she said she couldn’t tell yet if you were where you wanted to be. Or only where you were supposed to be. And that you were very, very good at the second one.” A mile marker went by. “She asked me not to tell you. So I didn’t. Till now.”" },
    { t: 'p', text: "He drove. She had been so happy that day. She had beaten his sister at a hand of Spit, which nobody did, and then she had gone downstairs in the dark and said that to Nora, and carried it the rest of the spring and never once set it down in front of him." },
    { t: 'p', text: "“The second was the first of April,” Nora said. “About. It was before Easter. A Facebook message. One line. She wanted to know if my brother ever lied.”" },
    { t: 'p', text: "He did the arithmetic without wanting to. The floor at Teter was the Monday. The first of April was the Thursday. Three days." },
    { t: 'p', text: "“What did you say.”" },
    { t: 'p', text: "“I said *badly. you’d know.*” Nora turned the capped Pentax over. “And she wrote back, *that’s what I thought.* That’s all. That’s the whole message.”" },
    { t: 'p', text: "“The potatoes,” Wes said." },
    { t: 'p', text: "“The potatoes.” Easter weekend, the Saturday dinner, Denny at the end of the table: his sister had looked at him across the mashed potatoes for an entire meal, the long flat darkroom look, and never said a word, and he had decided at the time that it was about something else. “I watched you for a whole dinner to see if I could see it. A lie. I figured if you’d told one, I’d see it. I always see it.” She was quiet a second. “I couldn’t. That bothered me more than if I had.”" },
    { t: 'p', text: "The third was the last. The Saturday before opening day, Kelsey had written to say she was not coming to Teddy’s game after all, and would Nora please tell Teddy it was not because of him. Not anything about him. Nothing he did." },
    { t: 'p', text: "“You told him first,” Nora said. “In the kitchen, with his mask on his head. I told him the other part after. That it wasn’t him.” She looked out at a field of something low and green. “And there was one more line. I’m going to give it to you the way she wrote it, because I’ve had it two months and I’ve checked it every way and it’s right.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“She said she didn’t think you were a bad person.” Nora said it plainly to the windshield. “She thought you were *already somewhere.*”" },
    { t: 'p', text: "The road went on. A truck passed them on the left with a load of limestone under a tarp, and the Accord rocked a little in its wind and settled." },
    { t: 'p', text: "He did not have to ask where. Kelsey had known it before he had admitted it to anybody, himself included, and she had written it down to his sister in two words, and then she had gone home to Franklin and to room nine and let him be wherever it was. It was the most exact thing anybody had ever said about him, and it had been sitting in Nora’s inbox since April, waiting for the right car." },
    { t: 'p', text: "“I didn’t write anything back but *ok,*” Nora said. “There wasn’t anything else to say. She saw you. I thought somebody ought to tell you somebody did.”" },
    { t: 'set', fx: { flag: { s5NoraKelsey: true } } },
    { t: 'choice', id: 's5e03c4_kelsey', style: 'dialogue', prompt: "*Three things. Kept since February.*", options: [
      { tag: 'Ask', text: "“What else did she say?”",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3KelseyAsk: 'more' }, log: "Sat Jun 5, State Road 37. Nora told me three things Kelsey had said to her. I asked what else. That was all of it." },
        blocks: [
          { t: 'p', text: "“What else did she say?”" },
          { t: 'p', text: "“Nothing. That’s it. Three.” Nora held up three fingers off the camera, then put them down. “That’s the whole ledger.”" },
          { t: 'p', text: "So he gave her his." }
        ] },
      { tag: 'Tell her', text: "Don’t ask. Tell her what he did.",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3KelseyAsk: 'told' }, log: "Sat Jun 5, State Road 37. Nora told me three things Kelsey had said to her. I didn't ask for more. I told her what I did." },
        blocks: [
          { t: 'p', text: "He did not ask her for anything else. She had given him three things she had carried for months; the least he could do was give her the one nobody in the house had." },
          { t: 'p', text: "“At the end of March she asked me a question,” he said. “On her floor, at Teter. About me and a friend of mine. Whether there was something there. I told her that if I’d wanted to be with my friend like that, I would be. That I was with her. It wasn’t true. It was the only thing I ever said to her that wasn’t, and it was the one that counted.”" },
          { t: 'p', text: "Nora did not say anything. He kept going." },
          { t: 'p', text: "“Two weeks later it was her moms’ weekend. A dinner on the Saturday, at a restaurant, her whole family down from Franklin. My friend called me before it started and needed somebody to come get her, and I went. I left Kelsey’s chair empty. I texted her from the car. She ended it the next morning. She said, *You were there, Wes,* and she was right. A week later I went and found her on the Education steps and yelled at her, in front of people. I’m not proud of that part.”" }
        ] },
      { tag: 'In touch', text: "“Have you talked to her since?”",
        fx: { stat: { 'nora.trust': 1 }, flag: { s5e3KelseyAsk: 'touch' }, log: "Sat Jun 5, State Road 37. Nora told me three things Kelsey had said to her. I asked if they were still in touch. They aren't." },
        blocks: [
          { t: 'p', text: "“Have you talked to her since?”" },
          { t: 'p', text: "“No.” Nora shook her head. “She didn’t unfriend me. She didn’t unfriend anybody, I don’t think. She just stopped. I looked at her page once, in May. There was a picture of a classroom with paper fish on the wall. Then I stopped looking. It felt like reading somebody’s mail.”" },
          { t: 'p', text: "He nodded. Then, because she had given him three things and he owed her one, he gave her his." }
        ] }
    ] },
    { t: 'if', cond: "!chose('s5e03c4_kelsey', 1)", then: [
      { t: 'p', text: "“At the end of March she asked me a question on her floor,” he said. “About me and a friend of mine. I told her if I’d wanted to be with my friend like that, I would be. It wasn’t true. Two weeks later, at a dinner with her whole family, my friend called and needed somebody to come get her, and I went, and left Kelsey’s chair empty. She ended it the next morning. She said, *You were there, Wes,* and she was right. A week after that I yelled at her on the Education steps, which I’m not proud of.”" }
    ] },
    { t: 'set', fx: { flag: { s5WesKelseyTold: true } } },
    { t: 'p', text: "Nobody else in the family had that. His mother had one sentence from him, in the kitchen in April: Kelsey ended it, a week ago, his doing. His father had not asked. Teddy had a clipboard with a name on it in pencil, spelled right. Now Nora had the rest, and she sat with it all the way up through the south side of Indianapolis and around 465 without saying anything, the capped Pentax in her lap, while the CD came round to its first song again, the piano walking home." },
    { t: 'p', text: "She waited until he had turned into their street, and up the drive, and put it in park, and turned the key. The engine ticked. The Hendersons’ sprinkler was not on yet; it was not anywhere near a quarter to twelve. The garage door was up and their father’s workbench was lit inside it with nobody at it." },
    { t: 'p', text: "Nora did not look at him. She looked at the garage." },
    { t: 'p', text: "“Is she why?”" },
    { t: 'p', text: "She did not say the name. She did not have to. There was only one *she* left in the car." },
    { t: 'p', text: "He did not answer." },
    { t: 'p', text: "It was not that he did not know what he thought. He knew exactly. He thought it was not that simple. Kelsey had ended it over what he did, a sentence on a floor and a chair at a table, and not over who he had done it for; he believed that, and he believed Kelsey would have said so herself. And he could not say no. He had tried saying no to that question once already, on a floor in March, and it had been the only lie that counted. So he said nothing, and the nothing was the truest thing he had." },
    { t: 'set', fx: { flag: { s5IsSheWhy: true } } },
    { t: 'p', text: "Nora turned her head and looked at him for one count. The darkroom look, the one that waited for a thing to finish coming up in the tray. It was shorter than it had been over the potatoes." },
    { t: 'p', text: "“ok,” she said." },
    { t: 'p', text: "Not the porch one. This one had no period on it at all. It was the sound of somebody putting a print face down on the table to look at later, and she got out of the car with the Pentax and the half sandwich and went in through the garage without waiting for him, and did not ask him again." },
    { t: 'p', text: "He sat a minute. Then he went in." },
    { t: 'p', text: "Their mother was at the kitchen counter in the late light with a dish towel over her shoulder and the radio on low, a ballgame. Nora was already at the refrigerator, eating something cold out of a bowl with her fingers." },
    { t: 'p', text: "“Well?” said Ellen. “How was it?”" },
    { t: 'p', text: "Nora thought about it with her mouth full. “Big,” she said, and took the bowl upstairs." },
    { t: 'p', text: "Ellen picked a glass out of the rack and began to dry it. She did not look at Wes. She was looking at the glass, holding it up to the window to check for spots, very lightly, the way she said things she had been saving." },
    { t: 'p', text: "“Did you see anybody?”" },
    { t: 'p', text: "He knew who *anybody* was. It was a name she had not said in that kitchen since April, and she did not say it now." },
    { t: 'p', text: "“The house was empty,” he said. “Everybody’s gone for the summer.”" },
    { t: 'p', text: "“Mm,” said his mother, and put the glass away, and took down another one that was already dry." },
    { t: 'p', text: "Teddy came in from the yard in his catcher’s gear with the mask pushed up on his head and a box score in his hand. “Did they have a mascot? Did you see it? What is it?”" },
    { t: 'p', text: "“They don’t have one.”" },
    { t: 'p', text: "Teddy stared at him. “That’s not a real school,” he said, with real distress, and went to tell their father." }
  ],
  next: 'checkered'
});
