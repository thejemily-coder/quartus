// S6E07 only_his_part — "Only His Part" — TIER-1 ★ (the user's scene: DECISIONS S6E07-9, -16 / REV-7). Group A. sc 14, target ~1,300. Late walk #11.
// Thu Oct 14, 2010, 10:35-10:58 PM. North Jordan, the sidewalk. Kasia walks Bernie thirty yards ahead, on purpose (the soup).
// Caroline tells him Kasia knows (her three sentences, summarized, no detail), says ONE plain thing about what he told Kasia (wording follows s6KasiaAsked:
//   names | plain | first; names appear on 'names' and 'first'), and THANKS him for giving Kasia only his part. Received with no joke in any option.
// c13 s6e07c13_thanked (yours | welcome | hand) -> s6Thanked. "It was nothing." is RETIRED here (the *welcome* option exists because he usually says it).
// Her "Wes": ONE ("Wes. Thank you."). His "Caroline": zero. No contractions from her. Exterior only. NO KISS (the row, the lights, two sisters ahead).
// He does not tell her about Tuesday or Wednesday; she has not heard. Tack is named, never described.
// Effects: s6Thanked; s6WalkEleven true. No stat (her meters are spent for the week).
PART('only_his_part', {
  title: "Only His Part",
  location: "North Jordan Avenue · the sidewalk",
  time: 'Thu Oct 14, 2010 · 10:35 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "It was the first cold night. The leaves had come down dry that fall, without any rain to flatten them, and they lay along the sidewalk in drifts and went off like paper under a shoe." },
    { t: 'p', text: "Kasia and Bernie were thirty yards ahead, under the streetlights. Bernie was describing a soup. She needed both hands for it. Kasia walked beside her with her fists in the pockets of her jacket, and every so often her head turned an inch, toward Bernie, to show that she was listening. She did not once turn it the other way." },
    { t: 'p', text: "Caroline had his arm. She was allowed it, in front of anyone, on any night of the week. It was the oldest thing that they had. She walked close against his side with her free hand in her coat pocket, where the proof was, and she matched his step." },
    { t: 'p', text: "She let the lawn and its noise fall a full house behind them before she spoke." },
    { t: 'p', text: "“Kasia knows,” she said." },
    { t: 'p', text: "He kept walking. He kept his arm exactly as it was." },
    { t: 'p', text: "“I told her on Tuesday night, on the side steps. She came to me with a list, and I gave her three sentences. That it is real. That it has been real for a long time. And that it has been more than talk since early in the semester.” She said them levelly, in order, as she would have read back a quotation to its source. “I gave her no more than that. She did not ask for more.”" },
    { t: 'p', text: "He did not pretend to be surprised. She would have seen it, and it would have been a small lie on a night that had none in it so far." },
    { t: 'p', text: "“She said she was going to ask you.”" },
    { t: 'p', text: "“Yes. She told me that as well. She told me everything, in order, before she asked me one question. She is very thorough. I had not known how thorough.” The leaves went off under their feet. “Including that she threatened you three weeks ago, on those same steps, and that you did not mention it to me.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“I ought to mind that. I have looked, and I find that I do not. You were keeping her confidence. It is the same thing that you did on Monday, pointed the other way.”" },
    { t: 'p', text: "Up ahead Bernie had come to the end of the soup. Kasia said something short. Bernie began again, with her hands, on what appeared to be the bread." },
    { t: 'if', cond: "f.s6KasiaAsked === 'names' || f.s6KasiaAsked === 'first'", then: [
      { t: 'p', text: "“You said their names to her,” Caroline said. “Dani, and Kelsey. You told her that they were right. Both of them. You said a hundred percent.”" }
    ], else: [
      { t: 'p', text: "“You told her that they were right,” Caroline said. “Your last two. Both of them. You said a hundred percent.”" }
    ] },
    { t: 'p', text: "“They were.”" },
    { t: 'p', text: "She walked four steps on that. He counted them, because he could not help it. Her hand had tightened inside his elbow, and she did not seem to know that it had." },
    { t: 'p', text: "“I have known for a year what they left you for,” she said. “I had not heard that you called it correct.”" },
    { t: 'p', text: "“I’d have said it to you. If you’d asked.”" },
    { t: 'p', text: "“I know that you would. I did not ask. I am aware of which of us that reflects upon.”" },
    { t: 'p', text: "They passed under a streetlight, and out of it. She stopped." },
    { t: 'p', text: "She stopped in the dark between two lights, with a hedge on one side and a parked car on the other, and she turned to face him without letting go of his arm. Ahead of them Kasia and Bernie went on. The gap opened to forty yards, and then fifty." },
    { t: 'p', text: "“Wes,” she said. “Thank you.”" },
    { t: 'p', text: "It was two words, with nothing hung on them. She did not often say it to him that way. Mostly her thanks came with a clause attached, to keep them from being mistaken for a feeling. She let these stand by themselves for a breath. Then she went on, so that he could not put it down to manners." },
    { t: 'p', text: "“She asked you for my part, and you would not hand it to her. You gave her yours. All of it, and it was not a small thing to say to someone who had promised to end you. And you left mine where it was, for me to pick up.” Her eyes did not leave his face. “Nobody has done that. People have kept my secrets. I have been very well kept. That is not the same as leaving me the telling of them.”" },
    { t: 'p', text: "He had a great many easy things that he could have said. He had been saying them to her for thirteen months, every time that she came near to thanking him. They all amounted to *it was nothing.* It had not been nothing. He had stood in a print studio on Monday with ink in the air and wanted very badly to answer for her. He had not, and it had been hard." },
    { t: 'choice', id: 's6e07c13_thanked', style: 'dialogue', prompt: "“Wes. Thank you.” She means it, and she has told you exactly what for. Take it.", options: [
      { tag: 'Hers', text: "“It was yours.”",
        fx: { flag: { s6Thanked: 'yours' }, log: "Thu Oct 14, the walk. She thanked me for telling Kasia only my part. I told her it was hers." },
        blocks: [
          { t: 'p', text: "“It was yours,” he said." },
          { t: 'p', text: "“Yes.” She nodded, slowly, as she did when a thing had been put the only way that it could be. “That is what I am thanking you for knowing.”" }
        ] },
      { tag: 'Plain', text: "“You’re welcome.”",
        fx: { flag: { s6Thanked: 'welcome' }, log: "Thu Oct 14, the walk. She thanked me for telling Kasia only my part. I said she was welcome, and left it at that." },
        blocks: [
          { t: 'p', text: "“You’re welcome,” he said." },
          { t: 'p', text: "He did not put anything on it. She looked at him." },
          { t: 'p', text: "“You have never once said that to me,” she said. “You always say that it was nothing.”" },
          { t: 'p', text: "“It wasn’t nothing.”" },
          { t: 'p', text: "“No,” she said. “It was not. I am glad to have that agreed.”" }
        ] },
      { tag: 'His hand', text: "Say nothing. Put your hand over hers on your arm.",
        fx: { flag: { s6Thanked: 'hand' }, log: "Thu Oct 14, the walk. She thanked me for telling Kasia only my part. I put my hand over hers and kept it there." },
        blocks: [
          { t: 'p', text: "He did not say anything. He brought his other hand across and put it over hers, where it lay inside his elbow. Her fingers were cold. He kept his hand there." },
          { t: 'p', text: "She looked down at the two hands, and then up." },
          { t: 'p', text: "“Yes,” she said, after a while. “That will do.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6WalkEleven: true } } },
    { t: 'p', text: "They stood a moment longer. A car went by on Jordan with its windows down and a song coming out of it, and its lights slid over the hedge and over her coat, and were gone. She turned, and they walked again." },
    { t: 'p', text: "“I said it aloud to another person,” she said, in a smaller voice, to the sidewalk. “On a step, in my pajamas, with a cheer going up in the house behind me for a man in a mine. And nothing fell down. I had expected something to fall down.”" },
    { t: 'p', text: "“How was it?”" },
    { t: 'p', text: "She thought about it. She gave it its due, as she would have any question that had been honestly asked." },
    { t: 'p', text: "“Frightening,” she said. “And then not.”" },
    { t: 'p', text: "He did not add anything to that. On Saturday she had sat in a white car and told him what she was afraid of. On Tuesday she had gone and done a frightening thing herself, on her own steps, to a person who was looking straight at her. She had come to tell him how it went. He thought that it was enough to have been told, and he held her arm against his side and said nothing clever." },
    { t: 'p', text: "The Kappa Rho porch light came up on the left. He always stopped at the corner one house short of the walk, and he stopped there now. There could be no kiss. They were on the row, under the lights, with two of her sisters fifty yards on and half of Jordan Avenue still out on its lawns. He did not look for one. She took her hand back out of his arm slowly, an inch at a time, until only her fingers were on his sleeve, and then they were not." },
    { t: 'p', text: "At the foot of the Kappa Rho walk Kasia had stopped. She stood with her back to them, squarely, like a door. Her voice carried down the sidewalk, flat. “No. Go back. Tell me about the bread.”" },
    { t: 'p', text: "“It was just bread,” Bernie said. “It came with it.”" },
    { t: 'p', text: "“Then tell me what it came on.”" },
    { t: 'p', text: "Caroline’s mouth moved at the corner. She looked at Kasia’s back for a second. He could not read all of what was in her face, and he did not try." },
    { t: 'p', text: "“Goodnight, Kincaid,” she said. “Sleep. Mr. Tackett arrives tomorrow, and I should like to be looked at by him with you rested.”" },
    { t: 'p', text: "“Goodnight, Whitlock.”" },
    { t: 'p', text: "She went up the sidewalk with her hands in her coat pockets. Bernie saw her coming and waved a cookie. Kasia stepped up onto the porch ahead of them both and held the door open. Bernie went in under her arm, and then Caroline, who said something to her in passing that was too low to carry. Kasia did not look back down the street at him. She let the door close behind the three of them." },
    { t: 'p', text: "He stood at the corner in the cold with his hands in his jacket. He looked at his wrist. It was two minutes to eleven. The watch had been wound an hour ago, on the porch steps, and it would run until tomorrow night. He turned around and went back down the row toward the noise." }
  ],
  next: 'stinger'
});
