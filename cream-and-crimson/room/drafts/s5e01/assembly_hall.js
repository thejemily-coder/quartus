// S5E01 assembly_hall — "To See Him Walk" — SET PIECE — Sat May 8, 2010, the morning (no clock time printed). Wes POV. heat 0.
// IU undergraduate commencement, Assembly Hall. No names read; degrees conferred by school, standing (V). First year with student
// speakers (V; one clause; nobody named). Wes showered at the house and has not slept. Mamaw (church dress, film camera on a strap)
// and the aunt (unnamed; drives; says little). m2 s5e01m2_mamaw. The joke that is the scene: she came to see him walk; nobody walks.
// "He stood up good." Tack's silent wrist tap; Wes lifts his. ("Watch check." is spent: never spoken or quoted.)
// The concourse: Colin in a gown over tweed sees the Sheaffer is gone from the shirt pocket ("You've lent it already." / "For a
// signature." / "Then it's working."); Skrip ink; "A pen is a promise to refill it." Lincoln, a spectator, alone, annotated program:
// "I attend things that are owed." / "I depart tomorrow. I arranged the interval." m3 s5e01m3_lincoln (Sundays at nine from Jun 6;
// notes, not minutes; the Wells session in recess). Installment three in the left pocket; "Flat." Lincoln enters the smile.
// NEVER: names read; a start time; Lindsay; Caroline seen; Wes telling anyone; "Watch check."; Kaylee.
// Flags: s5e1Mamaw, s5e1Lincoln (choice record), s5LincolnSundays. Stats: lincoln.bond +1 (22 -> 23; cap 30).
PART('assembly_hall', {
  title: "To See Him Walk",
  location: "Assembly Hall · the stands",
  time: 'Sat May 8, 2010 · the morning',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "From halfway up the stands, the floor of Assembly Hall was a field of black mortarboards, laid out in blocks like a crop somebody had planted carefully and in a hurry. Every so often one tipped back and a face came out from under it to look for its family, and found it, and waved with a whole arm, and went back to being a square." },
    { t: 'p', text: "Wes had showered at the house in water that ran out of hot at the four-minute mark, as it had every morning since August, and he had found a shirt with a collar in the last box but one, and he had not slept. He did not feel that he had not slept. He felt that sleep was a thing other people did, a hobby, like golf. The banners hung from the rafters, and the light came down through them onto the floor, and all of it looked to him exactly as bright as it was." },
    { t: 'p', text: "Tack had given him the section on Friday night the way he gave a grid reference, once, and not as a favor. *Upper, on the east side, near the tunnel. She’ll be in blue. She’ll be the one sitting up.*" },
    { t: 'p', text: "She was the one sitting up. In a stand full of people fanning themselves with the program and passing water bottles down the rows, a small woman in a navy church dress with white piping at the collar sat at the end of the row with her back not touching the seat, a pocketbook on her knees and both her hands folded on top of the pocketbook. Round her neck on a strap was a camera with a lens cap and a film-advance lever. Beside her a younger woman in a cardigan, with car keys in her lap and a face that had done the driving, was reading the program from the back." },
    { t: 'p', text: "“Ma’am,” Wes said, at the end of the row. “I’m Wes. I’m in Lyle’s house.”" },
    { t: 'p', text: "Mamaw looked at him for some time. Then she put out her hand, and he took it, and she shook it as a woman shakes a fence post she has been told is sound and intends to find out: once down, once back, with her eyes on his face for the give." },
    { t: 'p', text: "“You the one holds his watch?”" },
    { t: 'choice', id: 's5e01m2_mamaw', style: 'dialogue', prompt: "*Mamaw, testing the post.*", options: [
      { tag: 'Ma’am', text: "“Yes, ma’am.”",
        fx: { flag: { s5e1Mamaw: 'yes' }, log: "Sat May 8, Assembly Hall. Tack's Mamaw asked if I was the one holds his watch. I said yes, ma'am." },
        blocks: [
          { t: 'p', text: "“Yes, ma’am.”" },
          { t: 'p', text: "It was not true in its particulars, and it was true in every way that would have mattered in Pike County. Mamaw looked at him a while longer and let go of his hand." },
          { t: 'p', text: "“He said you’d say *ma’am,*” she said. “He said it like it was a complaint.” She moved her pocketbook an inch to make him a seat. “Set down. You’re in front of a woman’s view.”" }
        ] },
      { tag: 'The other way', text: "“He holds mine.”",
        fx: { flag: { s5e1Mamaw: 'mine' }, log: "Sat May 8, Assembly Hall. Tack's Mamaw asked if I was the one holds his watch. I told her it was the other way round." },
        blocks: [
          { t: 'p', text: "“Other way round, ma’am. He held mine.”" },
          { t: 'p', text: "Mamaw considered this. Beside her the aunt looked up from the program, once, at Wes’s wrist, and down again." },
          { t: 'p', text: "“Well,” Mamaw said. “He would.” She let go of his hand as if she had got the reading she came for. “Set down. You’re in front of a woman’s view.”" }
        ] },
      { tag: 'Given back', text: "“Not anymore. He gave it back.”",
        fx: { flag: { s5e1Mamaw: 'back' }, log: "Sat May 8, Assembly Hall. Tack's Mamaw asked if I was the one holds his watch. I said not anymore; he gave it back." },
        blocks: [
          { t: 'p', text: "“Not anymore. He gave it back.”" },
          { t: 'p', text: "“That’s Lyle,” said Mamaw, and let go. “He gives a thing back.” She thought about it. “Took him three year to give me back my good skillet.”" },
          { t: 'p', text: "“It’s in the truck,” said the aunt, without looking up from the program." },
          { t: 'p', text: "“Well. We’ll see.” Mamaw moved her pocketbook an inch. “Set down. You’re in front of a woman’s view.”" }
        ] }
    ] },
    { t: 'p', text: "He sat. The aunt passed him a program without a word and went back to her own. Mamaw lifted the camera off her chest and took off the lens cap and put the cap in her pocketbook and closed the clasp, as if the shooting were about to start." },
    { t: 'p', text: "“I come four hundred mile,” she said, to the floor of the arena, “to see him walk.”" },
    { t: 'p', text: "“Three-ten,” said the aunt." },
    { t: 'p', text: "“Felt like four.”" },
    { t: 'p', text: "Wes looked at the stage, where there were a great many people in velvet and colored hoods and not one set of steps leading up to it from the floor. He looked at the program. It did not have a page where anybody walked." },
    { t: 'p', text: "“Which one’s him,” said Mamaw." },
    { t: 'p', text: "There were several thousand of them, and they were all wearing the same thing. Wes found him anyway. Fourth block from the left, on an aisle, in a chair he was sitting in as though somebody had ordered him to hold it until relieved: boots flat, forearms on his knees, the cap dead level on a head that did not move." },
    { t: 'p', text: "“There. On the aisle. The one sitting like he’s guarding it.”" },
    { t: 'p', text: "Mamaw found him in one look, which was more than Wes had managed in ten, and her face did something small that she put away at once." },
    { t: 'p', text: "The ceremony began with music, and then a great deal of speaking. There was a student at the lectern partway through, a senior in a gown like everybody else’s, because this was the first year they let the students speak at the thing, and she was good, and nervous, and said the word *Bloomington* in a way that made a section of the floor cheer. Mamaw listened to all of it with her hands on the pocketbook. The aunt fanned herself with the back page. Wes took his phone out of his pocket, and looked at it, and put it back." },
    { t: 'p', text: "There was a text on it. It was his own, sent at four minutes past seven to the Corrections Desk, and there was nothing under it, which was correct. She had a room to put into a car and two hours’ sleep to do it on. He looked anyway. He knew he was going to keep looking all day, and he did not mind it any more than he minded the light." },
    { t: 'p', text: "Then the schools began." },
    { t: 'p', text: "They did not read names. He had half known it and had not let himself know it in front of her. A voice at the lectern announced a school, and a dean in a hood presented its candidates, and a block of the floor stood up all at once, a few hundred or a few thousand black gowns rising together with a sound like a long wave going out over gravel, and a man in a medallion said a sentence that had the word *conferred* in it, and the families in the stands screamed, and the block sat down." },
    { t: 'p', text: "Mamaw watched the first school do it. She watched the second. Her mouth went thin." },
    { t: 'p', text: "“He don’t walk?”" },
    { t: 'p', text: "“They stand up all at once, ma’am.”" },
    { t: 'p', text: "“Well,” said Mamaw." },
    { t: 'p', text: "She looked at the floor for a long time, at the thousands of chairs and the thousands of people in them, and at the stage with no steps going up to it. It was the look of a woman who has ridden three hundred and ten miles to see a particular thing and has just been told by the management that the thing is not offered. She lifted the camera and held it in both hands in her lap, ready, as you hold a thing for an occasion that has been changed on you and is still the occasion." },
    { t: 'p', text: "The College of Arts and Sciences was called." },
    { t: 'p', text: "It was the biggest block on the floor. It stood up with a roar from the stands that went on and on, and in the middle of it, on the aisle, fourth block from the left, Lyle Tackett got to his feet as though he had been called to attention: all of him at once, the cap square, the hands at his sides. Somewhere farther along the same rows a figure in a gown with a scrap of tweed showing at the collar got up a beat late with a book still in one hand. The man in the medallion said his sentence. The block sat down." },
    { t: 'p', text: "Tack stayed standing a second longer than anybody near him. Not long. A second. Long enough that the people in the stands who had been looking at nothing in particular looked at him." },
    { t: 'p', text: "Mamaw’s camera came up. She did not use the viewfinder so much as aim with her whole face behind it, from two hundred feet, at a figure the size of a fingernail, and the shutter went with a sound so small Wes would not have heard it if he had not been listening for it. She wound the lever on with her thumb." },
    { t: 'p', text: "Then Tack sat down." },
    { t: 'p', text: "Mamaw lowered the camera. She put the cap back on the lens. She took a handkerchief out of the pocketbook and touched it, once, under each eye, quick, the way a person blots a signature, and put it away, and closed the clasp." },
    { t: 'p', text: "“…He stood up good,” she said." },
    { t: 'p', text: "The aunt reached over without looking and put her hand on Mamaw’s knee, and left it there for the rest of the College of Arts and Sciences." },
    { t: 'p', text: "On the floor, fourth block from the left, the head under the level cap turned. Tack did not look for his family; he knew where his family was. He looked up into the east stands, along the row, past the blue dress, and found Wes’s face in one try, the way he found a man at the far end of a loud room." },
    { t: 'p', text: "He did not wave. Tack had never waved at anybody in his life. He lifted his left hand an inch off his knee and tapped two fingers on the inside of his own wrist, once, where a watch would be." },
    { t: 'p', text: "Wes lifted his. He turned it so the face of the Hamilton caught the light from the rafters. From two hundred feet, Tack could not possibly have seen the face of a watch. He nodded anyway, a quarter of an inch, and turned back to the stage." },
    { t: 'p', text: "Nobody said anything. Nobody needed to. Mamaw had seen it. She looked at Wes’s wrist and then at Wes, and then she patted the pocketbook, once, as if she had just put something in it." },
    { t: 'card', kind: 'time', text: "After" },
    { t: 'p', text: "The concourse afterward was the inside of a drum. Families moved through it in clumps, each towing a gown, and the gowns stopped every eight feet to be photographed against the nearest wall. Mamaw had told Wes the lot, the row, and the truck, and had gone with the aunt toward the doors at a pace that dared the crowd to hurry her." },
    { t: 'p', text: "Colin Ambrose came out of the crowd sideways, the way he came out of every crowd, as if it were a lecture he was leaving early. He had the gown on unzipped over the tweed. The mortarboard was under his arm. His reading glasses were pushed up into his hair, where they lived, and the book Wes had seen in his hand on the floor was a paperback, closed on one finger." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Congratulations.”" },
    { t: 'p', text: "“Thank you. It was very long and nobody read my name, which I approve of in principle.” Colin’s eyes went, as they always went, to whatever was out of place: down from Wes’s face to the pocket of his shirt, where a pen ought to have been and was not. He looked at the empty pocket for a full second. “You’ve lent it already.”" },
    { t: 'p', text: "“For a signature.”" },
    { t: 'p', text: "“Then it’s working.” He did not ask whose. He put his free hand into the pocket of the gown and took out something small, wrapped in a page of the *Herald-Times* and secured with a rubber band, and held it out. “I had meant to put this with the pen on Thursday. I forgot it in a box marked *fragile,* which is where I keep things I intend to give people.”" },
    { t: 'p', text: "Wes took the rubber band off. It was a bottle of ink, squat and square-shouldered, with a paper label: SKRIP. Through the glass the ink was too dark to have a color. The pen it was for had signed the charter, and the transmittal, and a half-sheet on a porch at two in the morning that Colin did not know about." },
    { t: 'p', text: "“A pen is a promise to refill it,” Colin said. “That’s all. Don’t let it run dry in a drawer.”" },
    { t: 'p', text: "“Colin—”" },
    { t: 'p', text: "But a woman in a yellow dress had seen the gown and said *there he is* in a voice that carried across the concourse, and a man behind her was holding up a camera, and two small girls in matching sandals were already running. Colin looked at them with an expression Wes had never seen on him in two years of chapter, and lifted the paperback in a sort of salute, and was gone into his family before Wes could find anything to say that was good enough." },
    { t: 'p', text: "Wes put the ink in his pocket with the newspaper round it. It sat there, heavy for its size." },
    { t: 'p', text: "Lincoln Zhou was standing by himself against the concourse wall between a trash can and a fire extinguisher, as if he had chosen the one position in the building with a clear view of both exits. He was in a pressed white shirt buttoned to the collar and no tie. He was holding a commencement program that he had annotated. The margins of it were full, in pencil, very small: columns, a few ticks, what looked from three feet like the duration in seconds of every school’s standing." },
    { t: 'p', text: "“Counsel,” said Lincoln." },
    { t: 'p', text: "“You came.”" },
    { t: 'p', text: "“I attend things that are owed.” He did not say to whom. He folded the program once along a crease he had clearly already made. “The College of Arts and Sciences stood for forty-one seconds. The School of Education for nineteen. I have no conclusion. I wished to have the figures.”" },
    { t: 'p', text: "“I thought you left Friday. You had the rice cookers in a bag.”" },
    { t: 'p', text: "“I vacated Briscoe on Friday. I depart tomorrow. I arranged the interval.” Lincoln took a folded index card from his shirt pocket. “The Wells session is in recess until the fall. In the interval, there will be a telephone. Sundays. Nine o’clock in the evening, Eastern. Beginning the first Sunday in June, which is the sixth. A record will be kept. Not minutes. There is no quorum by telephone, so they are notes.” He held out the card. On it, in his capitals: *SUN. 9:00 PM EDT. FROM 6/6. NOTES.*" },
    { t: 'choice', id: 's5e01m3_lincoln', style: 'dialogue', prompt: "*The telephone schedule.*", options: [
      { tag: 'Accept', text: "“Sundays at nine.”",
        fx: { flag: { s5e1Lincoln: 'nine', s5LincolnSundays: true }, log: "Sat May 8, Assembly Hall. Lincoln set a telephone schedule for the summer: Sundays at nine from June 6. I accepted." },
        blocks: [
          { t: 'p', text: "“Sundays at nine.” Wes took the card. “I’ll be there.”" },
          { t: 'p', text: "“You will be in Carmel,” said Lincoln. “I will be elsewhere. The telephone will be there. That is the arrangement.” He watched the card go into Wes’s wallet. “Entered.”" }
        ] },
      { tag: 'Joke', text: "“Put me down for the minutes.”",
        fx: { flag: { s5e1Lincoln: 'minutes', s5LincolnSundays: true }, log: "Sat May 8, Assembly Hall. Lincoln set a telephone schedule for the summer: Sundays at nine from June 6. I volunteered to keep the minutes." },
        blocks: [
          { t: 'p', text: "“Put me down for the minutes.”" },
          { t: 'p', text: "“Notes,” said Lincoln. “There is no quorum by telephone. I have said so once. On the sixth of June I will say it again, at the top, so that it is in the notes.” A pause of exactly the right length. “You may keep them. I will keep them also. We will compare.”" }
        ] },
      { tag: 'Ask', text: "“What do you owe? And who to?”",
        fx: { flag: { s5e1Lincoln: 'owed', s5LincolnSundays: true }, log: "Sat May 8, Assembly Hall. Lincoln set a telephone schedule for the summer: Sundays at nine from June 6. I asked him what he owes and to whom. He didn't say." },
        blocks: [
          { t: 'p', text: "“What do you owe?” Wes said. “And who to?”" },
          { t: 'p', text: "Lincoln looked at him for a moment with real interest, as at a motion from the floor that was in order and was not going to carry." },
          { t: 'p', text: "“That is a question about my books,” he said. “My books are closed for the season.” He put the card into Wes’s hand and closed Wes’s fingers on it with one of his own. “Sundays. Nine. You may ask again in the fall. The question will be in the fall drawer, with the other item.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['lincoln.bond'] || 0) <= 29", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] },
    { t: 'p', text: "Then Lincoln’s eyes went down, without hurry, to the left side of Wes’s sport coat, and stayed there." },
    { t: 'p', text: "Wes put his hand flat on the pocket. Inside it, an envelope. *It is in your bag. The left pocket.* The bag had been specified; the jacket also had a left pocket, and he had moved it across at seven that morning on the principle that a courier keeps the item on his person." },
    { t: 'p', text: "“Installment three,” Lincoln said. “Left pocket. I see that it has been transferred to a garment. I accept the transfer.” He held up one finger. “Installment four by post, the first of June. Thirty-six dollars and a footnote. The footnote is in the envelope, for Dr. Kincaid.” A second finger. “The receipt.”" },
    { t: 'p', text: "“Flat.”" },
    { t: 'p', text: "“Flat,” Lincoln agreed." },
    { t: 'p', text: "Wes found that he had his phone in his hand again. He did not remember taking it out. The text was there, with nothing under it, and he put it away and looked up and found himself smiling at the glass doors and the parking lot beyond them, at the rows of cars shimmering in the noon, at nothing whatever." },
    { t: 'p', text: "Lincoln was watching him. He took the pencil from behind his ear and opened the program to its back page, and wrote something very small in the bottom corner, and closed it." },
    { t: 'p', text: "“I have entered that you are smiling,” he said. “I have not entered at what.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "“It was not a question.” Lincoln put the pencil back behind his ear. “Go. Mr. Tackett’s grandmother is in a parking lot, and she did not see what she came to see. I would not keep her waiting. She has the bearing of a creditor.”" }
  ],
  next: 'the_ranger'
});
