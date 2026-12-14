// S6E03 butterflies — "Butterflies" — TIER-1 short bridge. Group D. sc 3, target 800.
// Sat Sep 11, 2010, 4:05 to 6:10 PM. The Lambda Nu porch; across North Jordan, the Kappa Rho lawn (the Riley table, 4-6).
// b1 KINCAID (tape) and WHITLOCK'S, the second empty. No IU game today (say only that). Rush porch: Jalen (names every brother, year, hometown),
//    Quentin (blazer; after Tuesday's GPA, now the trend), Nate (Jasper; third hot dog), Keegan (still in a name tag; not re-explained). Sully *211.*
// b2 the Riley table; Caroline in a white shirt, sleeves turned twice; Whitney at the cash box looks up at the porch ONCE, looks down, makes change.
// b3 m2 s6e03m2_lawn (lift | still) -> s6e3Lawn. Caroline does not look up on either. Separate text.
// b4 5:40 Reid in a clean polo; the small chair; a tiger; the lawn approves; he kisses the top of her head; she holds the brush steady. Rhett silent, seen silent.
// b5 Jalen: "That's Reid Halloran. Zeta. Senior. Winnetka." / "I know who it is."
// b6 six: she folds the table. Three hours to fill. Dani: *mock trial. made it. witness. obviously.* He answers properly (no stat).
// NEVER: Caroline acknowledging the porch; Reid noticing anything; Whitney speaking. sully.bond: none here (the 214 reply in the_program carries it).
PART('butterflies', {
  title: "Butterflies",
  location: "North Jordan Avenue · the Lambda Nu porch",
  time: 'Sat Sep 11, 2010 · 4:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There were two chairs at the north end of the porch. One had *KINCAID* on a strip of masking tape across the top rail. The other had *WHITLOCK’S* across its back in brown paint, with the apostrophe. He sat in the first. The second was empty, and he did not put his feet on it." },
    { t: 'p', text: "IU did not play today. It was a rush Saturday instead: hot dogs on the grill by the side steps, lemonade in a cooler that held only lemonade, and twenty freshmen on the porch with their hands in their pockets." },
    { t: 'p', text: "Jalen Mayfield had stationed himself by the front door. Every brother who came up the steps, Jalen named under his breath, with year and town, to nobody: “Dell Fairbanks. Sophomore. Linton.” He had been wrong about two men on Tuesday. He had not been wrong since." },
    { t: 'p', text: "Quentin Dunphy was in the navy blazer at eighty-four degrees. On Tuesday he had got the house grade-point average from Drew to the hundredth. Today he had come back for the trend, and Drew was giving it to him over three semesters, with a finger in the air." },
    { t: 'p', text: "Nate Brueggemann was eating his third hot dog. Keegan Wendt was still wearing a name tag, though nobody else was." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "211.", time: 'Sat 4:11 PM' },
      { from: 'wes', text: "211.", time: 'Sat 4:11 PM' }
    ] },
    { t: 'p', text: "Sully was at the grill, ten feet away, in Tack’s blue cap. He had texted it anyway." },
    { t: 'p', text: "Across the street, on the Kappa Rho lawn, there was a folding table under a banner that said *RILEY HOSPITAL FOR CHILDREN* and, smaller, *FACE PAINTING $2*. There was a line of children, and jars of water gone every color at once, and a cash box." },
    { t: 'p', text: "And there was Caroline, on a folding stool, in a white shirt with the sleeves turned back twice, painting a butterfly on a four-year-old." },
    { t: 'p', text: "She did it the way she edited a lede, with her head a little to one side and her whole attention on it. The child sat with his eyes shut and his chin up, as though he understood that it was serious. Blue wings, a black body down the bridge of his nose, two antennae curling onto his forehead. She held up a hand mirror. The boy looked into it, and roared." },
    { t: 'p', text: "At the cash box sat Whitney Blanton, making change out of a cigar box. Once, between a five and three ones, she looked up and across Jordan, at the porch, at the north end of it, at him. Then she looked down and counted the ones into a father’s hand." },
    { t: 'p', text: "Caroline painted. She had not once looked up." },
    { t: 'choice', id: 's6e03m2_lawn', style: 'action', prompt: "She is thirty yards off, across a street, with a brush in her hand.", options: [
      { tag: 'Lift a hand', text: "Lift one hand off the arm of the chair.",
        fx: { flag: { s6e3Lawn: 'lift' }, log: "Sat Sep 11, the porch. Caroline was painting faces on the Kappa Rho lawn. I lifted a hand. She didn't look up." },
        blocks: [
          { t: 'p', text: "He lifted one hand off the arm of the chair, the height of a man testing whether it was raining." },
          { t: 'p', text: "She did not look up. She rinsed the brush, and dried it on a rag, and chose a yellow. The lifting had happened only on his side of the street." }
        ] },
      { tag: 'Stay still', text: "Keep your hands where they are.",
        fx: { flag: { s6e3Lawn: 'still' }, log: "Sat Sep 11, the porch. Caroline was painting faces on the Kappa Rho lawn. I kept still and watched." },
        blocks: [
          { t: 'p', text: "He kept his hands where they were." },
          { t: 'p', text: "She did not look up. She rinsed the brush and chose a yellow. An hour and a half earlier, behind a door with wired glass in it, she had said that she was not finished being angry. He watched her be not finished, beautifully, with a size-four brush." }
        ] }
    ] },
    { t: 'p', text: "At twenty to six Reid Halloran came up the Kappa Rho walk in a clean white polo, his hair still wet. The lawn knew him. He put down a twenty, told Whitney to keep it, and sat on the children’s stool with his knees up round his ears." },
    { t: 'p', text: "Caroline painted a tiger on him." },
    { t: 'p', text: "The whole face: orange, black stripes out from the nose, white at the jaw. He let her. He held as still as the four-year-old had, and the lawn approved, and a mother took a picture. When she was done he roared, and stood, and kissed the top of her head." },
    { t: 'p', text: "From the porch Wes could see her hand. The brush was in it, and the brush did not move." },
    { t: 'p', text: "Rhett was at the rail beside the chairs with a glass of lemonade. He watched the tiger. He said nothing at all, and Wes saw him say it, and Rhett knew he had been seen. The drawer he had kept since a gate in Chicago stayed shut." },
    { t: 'p', text: "Jalen Mayfield had drifted to the end of the porch to see what the porch was looking at." },
    { t: 'p', text: "“That’s Reid Halloran,” he said, helpfully. “Zeta. Senior. Winnetka.”" },
    { t: 'p', text: "“I know who it is,” Wes said." },
    { t: 'p', text: "At six she folded the table herself, legs and then top. Reid carried it up the walk under one arm with his tiger face on. She went up behind him with the banner rolled under her arm, and did not look across the street, and the door shut on both of them." },
    { t: 'p', text: "Reid was at seven. It was six. Immy was at nine. He had three hours and nothing that would go into them." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "mock trial. made it. witness. obviously.", time: 'Sat 6:04 PM' },
      { from: 'wes', text: "congratulations. the other side should settle now while it can. what's the case", time: 'Sat 6:06 PM' },
      { from: 'dani', text: "gas station robbery. i was on the register. i saw everything", time: 'Sat 6:07 PM' }
    ] },
    { t: 'p', text: "It was good news, and it was hers, and he was glad of it in the part of him that was still working. The rest of him sat in a taped chair beside an empty one and watched a shut door across the street until the light went orange." }
  ],
  next: 'immy_door'
})
