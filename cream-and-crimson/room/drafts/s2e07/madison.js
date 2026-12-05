PART('madison', {
  title: "Do Not Shut Off",
  location: "Chicago · the Accord at the curb outside the commuter station; then the sidewalk",
  time: 'Sat Jan 2, 2010 · 4:15 PM Central',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The sun was going down at the far end of the street, behind the station, and the station had gone black in front of it. Every windshield coming east had the same orange square in it." },
    { t: 'p', text: "“Here,” she said. It was half a block short. He pulled in to the curb behind a taxi." },
    { t: 'p', text: "She had come in by train that morning, so that there would be no garage in this city with her license plate on a ticket. She was going out the same way. She looked up the street at the doors. They were glass, a row of them, and people were going in with their collars up." },
    { t: 'p', text: "“That is the one building in Chicago with Lake Forest in it,” she said. “From those doors on I’m Whitlock, and you’re a man I have never seen carrying nothing. So it’s here.”" },
    { t: 'p', text: "He put it in park. He left the engine running." },
    { t: 'p', text: "She noticed that he did. Her eyes went to the key and came off it." },
    { t: 'p', text: "She took off her right glove, a finger at a time. She put the bare hand into her right coat pocket, and it came out with a cardboard sleeve in it, and a 3x5 card under a rubber band. She looked at that. She put it back, and buttoned the flap again, and did not say anything about pockets." },
    { t: 'p', text: "Then the left. A train ticket, which she laid on her knee. A clementine, which she set on the dash, over the vent. And a thin gold chain, with two small letters on it, which she let run out of her fingers into her palm until it was all there." },
    { t: 'p', text: "He had seen it once before, on the family computer, with 212 people liking it. It was smaller than that. It would have gone into a thimble." },
    { t: 'p', text: "She unwound the scarf, twice, and laid it in her lap. She did not turn toward the window to do the rest. She did it facing front, in the seat beside him, with the heater on and the dashboard lit. She lifted the chain to her throat with both hands and took the two ends round behind her neck, under her hair, where some of the hair was caught down inside her collar." },
    { t: 'p', text: "The clasp was the size of a grain of rice. Her fingers had been cold for four hours, on a bridge and in his pockets and in her own lap on Eighteenth Street." },
    { t: 'p', text: "She missed it." },
    { t: 'p', text: "She breathed out through her nose, and set her elbows again, and missed it again." },
    { t: 'p', text: "In the green light off the dash the two letters turned over once against the front of her coat, and lay flat." },
    { t: 'choice', id: 'e7c11_clasp', style: 'action', prompt: "*It was fastened for her, the first time. She said so.*", options: [
      { tag: 'Offer', text: "“Turn around.”",
        fx: { flag: { clasp: 'offered' }, log: "Dusk, outside a train station. A clasp the size of a grain of rice." },
        blocks: [
          { t: 'p', text: "“Turn a—”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "It came at once, before he had finished the second word. Her hands had not come down. She shut her eyes." },
          { t: 'p', text: "“Not you,” she said, lower. “Kincaid. Not that one.”" },
          { t: 'p', text: "She had called him that perhaps twice all day, to be funny. It was not for that now. He took his hand back to the wheel. He had not known it had left." },
          { t: 'p', text: "Her eyes were still shut." },
          { t: 'p', text: "“You may hold my hair out of the way,” she said, “if you must hold something.”" },
          { t: 'p', text: "He did. He used the backs of his fingers. He lifted the hair off her collar and held it clear, an inch, no more than the job needed. Under it was the top of a collar, and the two ends of a chain, and the back of a neck he had never touched. He looked at the station doors." },
          { t: 'p', text: "She got it on the third try. He felt her shoulders come down. He let the hair go, and it fell over the clasp, and she opened her eyes." },
          { t: 'p', text: "“There,” she said, to the windshield." }
        ] },
      { tag: 'Ten and two', text: "Keep your hands on the wheel.",
        fx: { flag: { clasp: 'pockets' }, log: "Dusk, outside a train station. A clasp the size of a grain of rice." },
        blocks: [
          { t: 'p', text: "He put both hands on the wheel, at ten and two, and looked at the station doors. He counted the people going in. A man with a cello. Two women sharing one umbrella they did not need. A boy of about Teddy’s age, being steered by the hood of his coat." },
          { t: 'p', text: "He had got to nineteen when he heard it catch. It was a tick. He had heard it down a telephone on Christmas night without knowing what it was, and on Wednesday, and again on New Year’s, knowing." },
          { t: 'p', text: "“There.”" },
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“You didn’t offer.”" },
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "She brought her hands down into her lap. She looked at the left one and the right one, as if checking what they had cost." },
          { t: 'p', text: "“…Thank you. I’d have had to say no, and I’ve said it to you once already this month.”" }
        ] },
      { tag: 'Dry', text: "Hand her the clementine.",
        fx: { flag: { clasp: 'dry' }, log: "Dusk, outside a train station. A clasp the size of a grain of rice." },
        blocks: [
          { t: 'p', text: "He took the clementine off the dash and held it out." },
          { t: 'p', text: "“Your hands are cold. Hold this. It’s been on the vent.”" },
          { t: 'p', text: "She looked at it. Then she brought her arms down, with the chain looped over two fingers, and took the thing in both hands, and held it. It was warm on one side. She held it for ten seconds with her eyes on him, and something went across her face that was nearly the laugh, and got as far as her mouth, and was sent back." },
          { t: 'p', text: "“Medically indicated,” she said. It was her own line, off a bridge, and she had spent it on a piece of fruit." },
          { t: 'p', text: "She put it back on the dash herself. Then she lifted both hands behind her neck and did the clasp on the first try." },
          { t: 'p', text: "Neither of them found that funny." }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.tension'] < 16", then: [
      { t: 'set', fx: { stat: { 'caroline.tension': 1 } } }
    ] },
    { t: 'if', cond: "s['wes.belief'] > -1", then: [
      { t: 'set', fx: { stat: { 'wes.belief': -1 } } }
    ] },
    { t: 'p', text: "She wound the scarf back over it, twice round, and tucked the end. It was under wool now. He knew it was there. She knew he knew. That was where they were, at a curb, with the engine running." },
    { t: 'p', text: "She put her glove on. She picked the ticket up off her knee and turned it over and read the back of it, where there was nothing but the conditions of carriage. He let her. The heater went on doing what it had been asked to." },
    { t: 'p', text: "“The desk has had a day,” she said, to the ticket. “I’d like that entered. It needn’t be characterized.”" },
    { t: 'p', text: "“Entered.”" },
    { t: 'p', text: "She got out." },
    { t: 'p', text: "He got out as well. He had been raised to, and it gave him the roof of a car to stand on the other side of for a moment before he came round it. The cold was the lake’s again. The taxi in front of them pulled away and another took its place." },
    { t: 'if', cond: "f.noraChicago === 'truth'", then: [
      { t: 'p', text: "He had the envelope with him. It had ridden a hundred and eighty miles under the driver’s seat, flat, with the tape on it exactly as he had been given it." },
      { t: 'p', text: "“From a photographer,” he said. “I was told not to look, and I didn’t. She says it’s a tax.”" },
      { t: 'p', text: "She took it in both gloves. She read the front. It was two letters in grease pencil, an inch high, in a sixteen-year-old’s capitals, and they were her own initials. She read them for some time, for two letters." },
      { t: 'p', text: "“…I’ll pay it,” she said." },
      { t: 'p', text: "She opened the camel coat and put the envelope inside it, flat, against the black notebook, and did the coat up over both." },
      { t: 'set', fx: { flag: { frame19Given: true } } }
    ] },
    { t: 'p', text: "His scarf had come loose on the bridge. It had been loose for an hour and a half, with one end down his back, and he had not noticed. She had." },
    { t: 'p', text: "She stepped in. She did it with both hands, from four inches away. She brought the long end round, and put one end through and the other over, and tucked it down inside the collar of the good coat, and squared it. It took longer than a scarf takes." },
    { t: 'p', text: "Her eyes were on the wool. His were not." },
    { t: 'p', text: "Her breath showed, and his did. At four inches there was not room for two, and for as long as her hands were at his collar there was one cloud between them, and it went up past the streetlight." },
    { t: 'p', text: "There were two words. Each of them had them, from a staircase, since the middle of December. Neither of them said the two words." },
    { t: 'p', text: "She patted the knot once, flat-handed, the way she had once patted the roof of the Accord. Then her hands were back in her own pockets and she was a pace away." },
    { t: 'p', text: "“Drive the way the card says.”" },
    { t: 'p', text: "“Which card?”" },
    { t: 'p', text: "“…Both of them.”" },
    { t: 'p', text: "Her door was still open. She leaned in and took the clementine off his dash and put it in her right-hand pocket. She had to undo the flap. It went in on top of a cardboard sleeve." },
    { t: 'p', text: "Then she walked. She did not hurry and she did not look round. By the doors she was taller; he saw it come on, somewhere about the taxi stand, like a coat. A man in a parka held one of the doors for her. She said thank you to him. It carried the half block to the curb, bright and level and exactly as warm as it needed to be. He had not heard that voice all day." },
    { t: 'p', text: "The door closed. There was a row of glass with an orange sky in it." },
    { t: 'p', text: "He shut her door, and went round, and got in. The engine was running. He did not run it twenty minutes." },
    { t: 'p', text: "He drove." }
  ],
  next: 'cut_train'
});
