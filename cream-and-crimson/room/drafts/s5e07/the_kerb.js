// S5E07 the_kerb — "The Kerb" — TIER-1 ★ (Jim). Group F. sc 17, cap 1,400.
// Sun Aug 22, 2010, 11:50 AM – 1:10 PM EDT. Into town by Seventh; North Jordan; the Lambda Nu house; the kerb; Ellen's Odyssey.
// b2 (placed first: the convoy comes in) the Seventh Street meters, ONE interior line, keyed on the S4 save flag s4e12Lindsay
//    (nothing | congrats | right; REAL = congrats). Lindsay "said it again on Seventh with the hazards on" (s4e12). No explanation.
// b1 the carry: Jim two boxes at a time, no talk, the stairs at one speed; third floor front; the room, the window, the street; "Hm.";
//    the sash checked with his thumb.
// b3 the kerb: Jim behind the wheel, engine running, hand on the shifter; "Wes. I want to" and he stops (three words; nothing of the
//    sealed sentence begun). Almost-tell #2; the camp shape with no whistle to blame. fatherSon >= 16: he waits a long time first.
// b4 c11 ★ s5e07c11_kerb (wait | ask | out) -> s5e7Kerb. // E6 read (§1.5 #11; real save: s5e6Camp 'ask', so the ask option reads "That's twice."): the *ask* option's wording is keyed on s5e6Camp:
//    'ask' -> "That's twice." (he already asked at camp); 'ninety' / 'feet' -> "You were going to say something." Two option entries with
//    cond; exactly one shows. Sentence never finished in any version; Wes's own unsaid word stays unsaid and unhinted in dialogue.
// b5 fixed: "Call your mother Sundays. Not me. Her." / the bag of ice out of the window (bought at the marina, the_stakes) / "Good room."
// b6 the Odyssey's brake lights at the stop sign one beat longer than the stop needs. fx fatherSon +1 (guarded at 25).
// NEVER: the bill; money; "proud"; a hug; the finished sentence; Denny's stakes mentioned.
// Flags: s5e7Kerb, s5JimAlmost = 2, s5JimKerb.
PART('the_kerb', {
  title: "The Kerb",
  location: "Bloomington · North Jordan, the Lambda Nu kerb",
  time: 'Sun Aug 22, 2010 · 11:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "His father came into town by Seventh Street, for reasons of his own, and the Accord came in behind him." },
    { t: 'if', cond: "f.s4e12Lindsay === 'congrats'", then: [
      { t: 'p', text: "The meters went by on the right, where in April a car had sat with its hazards going while a woman told him what she thought of him. In May he had said congratulations to her, and she had told him that was the whole problem with him in one sentence." }
    ], else: [
      { t: 'if', cond: "f.s4e12Lindsay === 'right'", then: [
        { t: 'p', text: "The meters went by on the right, where in April a car had sat with its hazards going while a woman told him what she thought of him. In May he had told her she was probably right, and she had said that was the worst part." }
      ], else: [
        { t: 'p', text: "The meters went by on the right, where in April a car had sat with its hazards going while a woman told him what she thought of him. In May he had let her say the rest of it on a sidewalk, all of it, and had not handed any of it back." }
      ] }
    ] },
    { t: 'p', text: "Then Jordan, and the house, and his father putting the Odyssey against the kerb in front of it in one movement, a foot from the curbstone, square." },
    { t: 'p', text: "They carried. His father carried like a man who had swept a shop floor until he was sixteen and had never forgotten that a job went faster if nobody talked through it. Two boxes at a time, stacked, his chin over the top one. The stairs at one speed, all three flights, the same speed at the top as at the bottom. Drew Lindquist came out of the second-floor bathroom with a clipboard, said “Dr. Kincaid,” flattened himself against the wall, and was given a nod. That was the only conversation on the stairs." },
    { t: 'p', text: "Four trips. Ellen had labeled every box on two sides and the top, so that it could be read from any angle a box could be dropped at. On the fourth his father set the box marked *DESK (W.)* in Ellen’s hand on the desk, and straightened, and looked at the room." },
    { t: 'p', text: "He looked at it the way he looked at a film on a light box: the whole thing first, then the parts. The bed with the dip. The shelf. The radiator. The window. He went to the window and looked down at Jordan, at the near kerb and the minivan, and across at the far one, and at the house over there with its blinds down and a paper on its door. He did not ask about the paper." },
    { t: 'p', text: "He put his thumb along the bottom of the sash and pushed it up two inches, and it went. He ran the thumb along the track. He brought it down again and checked that it met the sill all the way across." },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "It was the short one, the receipt. They went down." },
    { t: 'p', text: "On the porch they drank the marina coffee, which had gone from too hot to lukewarm without ever passing through drinkable. His father sat on the top step with his forearms on his knees and the cup between his hands, and looked across the street at the house with the paper on its door, and at nothing. Wes sat two feet down from him. They had not sat side by side since a hillside in Anderson, and before that he could not remember when." },
    { t: 'p', text: "“How’s the grip?”" },
    { t: 'p', text: "“Fine.”" },
    { t: 'p', text: "His father did not reach for the hand. He had not reached for it since a windowsill last November. He looked at it on Wes’s knee for a second, the sunk fifth knuckle, the new calluses across the palm from a summer of floats and rebar, the way he would have read an X-ray somebody else had ordered." },
    { t: 'p', text: "“Walt says you can run a finish.”" },
    { t: 'p', text: "“Walt doesn’t say anything.”" },
    { t: 'p', text: "“No,” his father agreed. “He doesn’t.” He finished the coffee, all of it, as if it had been good, and stood up, and took the empty cup with him so as not to leave it on somebody else’s porch." },
    { t: 'card', kind: 'time', text: "1:05 PM · the kerb" },
    { t: 'p', text: "The Odyssey was running, with the air on. His father was behind the wheel with his right hand on the shifter. Wes stood at the passenger window with his forearms on the door, the way he had stood at a hundred car windows in a hundred driveways, saying goodbye to somebody’s mother. The bag of ice from the marina sat on the passenger seat between them in a puddle of its own making." },
    { t: 'p', text: "There was a list on the dashboard in Ellen’s green felt-tip, every line struck through but one. His father picked it up and read the last line to himself, and then aloud, in the tone of a man reading another doctor’s orders that he does not entirely agree with." },
    { t: 'p', text: "“*Other sheets.*”" },
    { t: 'p', text: "“I have them.”" },
    { t: 'p', text: "“She’ll ask.” He struck it through himself, with the pen from his shirt pocket, against the steering wheel, and put the list back where it had been. Then he did not put the car in gear." },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "It was the voice from the hillside in Anderson: the one for a sentence that had been built ahead of time and carried in from somewhere. Wes knew it now. He waited." },
    { t: 'p', text: "His father looked through the windshield at Jordan Avenue. A girl went by on a bicycle with a lamp in her basket. Somewhere up the street a mower started and caught. There was no whistle anywhere in Bloomington. There was no horn and no crowd standing up for no reason. There was nothing on the street that could take it from him, and he knew that, and so did his son." },
    { t: 'p', text: "“I want to,” his father said." },
    { t: 'p', text: "Then he stopped." },
    { t: 'p', text: "He did not stop quickly. He stayed in the sentence for a long time, longer than Wes had ever seen him stay anywhere he had not meant to be. His hand stayed on the shifter. His jaw moved once, as if something had been set down in it to be looked at. Wes had a sentence of his own, the one from June. It stayed where it was too." },
    // E6 read (§1.5 #11): the *ask* wording depends on s5e6Camp. Exactly one of the two *ask* entries shows.
    { t: 'choice', id: 's5e07c11_kerb', style: 'dialogue', prompt: "*His father has started a sentence. There is nothing on Jordan to take it from him.*", options: [
      { tag: 'Wait', text: "Say nothing. Give him the time.",
        fx: { flag: { s5e7Kerb: 'wait' }, log: "Sun Aug 22, the kerb on Jordan. Dad started a sentence. I gave him the time." },
        blocks: [
          { t: 'p', text: "Wes said nothing. He kept his arms on the door and let the time be his father’s. It was a long time. The ice ticked in its bag. The mower went to the end of somebody’s yard and turned and came back." },
          { t: 'p', text: "His father breathed in, as a man does before the second half of a thing. Then he let the breath out through his nose, slowly, all of it, and Wes watched the sentence go back wherever it had been kept." }
        ] },
      { tag: 'Ask', text: "“That’s twice.”", cond: "f.s5e6Camp === 'ask'",
        fx: { flag: { s5e7Kerb: 'ask' }, log: "Sun Aug 22, the kerb on Jordan. Dad started a sentence and stopped. I told him that was twice." },
        blocks: [
          { t: 'p', text: "“That’s twice,” Wes said." },
          { t: 'p', text: "His father did not pretend not to know what he meant. He had never once pretended that, about anything." },
          { t: 'p', text: "“It is,” he said. He looked at the windshield a while longer. There was no left tackle to watch on Jordan Avenue, and he did not look for one. He only took his hand off the shifter and put it back." }
        ] },
      { tag: 'Ask', text: "“You were going to say something.”", cond: "f.s5e6Camp !== 'ask'",
        fx: { flag: { s5e7Kerb: 'ask' }, log: "Sun Aug 22, the kerb on Jordan. Dad started a sentence and stopped. I told him he was going to say something." },
        blocks: [
          { t: 'p', text: "“You were going to say something,” Wes said." },
          { t: 'p', text: "“I was.”" },
          { t: 'p', text: "That was all of the answer. It was true, and it was the whole of what was true that he was prepared to hand through a window today. He took his hand off the shifter and put it back." }
        ] },
      { tag: 'Way out', text: "Give him a way out: “Denny said the lake’s down a foot.”",
        fx: { flag: { s5e7Kerb: 'out' }, log: "Sun Aug 22, the kerb on Jordan. Dad started a sentence and stopped. I gave him a way out and talked about the lake." },
        blocks: [
          { t: 'p', text: "“Denny said the lake’s down a foot,” Wes said." },
          { t: 'p', text: "His father turned his head and looked at him, and for a second there was something in his face that Wes had seen once before, on a hillside in Anderson, in the second after the whistle went. Then he took the door he had been offered." },
          { t: 'p', text: "“It is,” he said. “It’ll come back up. It always does.” He took his hand off the shifter and put it back." }
        ] }
    ] },
    { t: 'p', text: "“Call your mother Sundays,” his father said. “Not me. Her.”" },
    { t: 'p', text: "“Yes, sir.”" },
    { t: 'p', text: "Then he picked the bag of ice up off the seat by its knot and handed it out through the window, because it was melting and he had bought it. Wes took it. It was very cold and it ran down his wrist." },
    { t: 'p', text: "His father looked past him, up the front of the house, past the porch and the three wooden letters, to the third floor, to the window he had checked with his thumb. He looked at it a while, the way he looked at a cast he had set, before he let a patient go." },
    { t: 'p', text: "“Good room,” he said." },
    { t: 'p', text: "He put the Odyssey in drive and pulled out from the kerb with his signal on, onto an empty street, and went up Jordan at the limit. Wes stood on the kerb with a bag of ice. At the corner the brake lights came on for the stop sign, and stayed on for one beat longer than a stop sign needs, and then the minivan turned toward 37 and was gone." },
    { t: 'p', text: "He stood there until the water from the ice had got into his shoe. Then he carried it up the steps and through the empty front room to the kitchen, where the freezer held one tray with no ice in it and a carton of butter pecan with a strip of masking tape across the lid that said *RHETT’S. THIS MEANS YOU.* He put the bag in on its side and shut the door. It was the first thing he had brought into the house that nobody had written on." },
    { t: 'if', cond: "(s['fatherSon'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'fatherSon': 1 } } } ] },
    { t: 'set', fx: { flag: { s5JimAlmost: 2, s5JimKerb: true } } }
  ],
  next: 'third_floor_front'
})
