// S6E08 the_parade — "The Parade" (sc 2; Group C; target ~1,800). Fri Oct 15, 2010, 5:30-7:15 PM. Indiana Avenue at Third; the Sample Gates.
// Verified (s6_period_notes): the 52nd Homecoming parade, 5:30 PM, Seventh and Rose to Third and Indiana; pep rally at the Sample Gates with
//   Bill Lynch, the players, the cheerleaders, the Marching Hundred. No float pairing named; no Homecoming court; no Sean.
// Tack and Lincoln on the VA (bible: "Lincoln is outmatched and loves it"); Tack: "They lose it. You send it twice. Certified. Keep the green card."
//   Lincoln writes "certified, green card" on his hand, not on the group's cards (the_roof: "Didn't have paper, so he wrote it on his hand").
//   Lincoln's own paperwork = his pledge forms, which National says it does not have (no immigration thread is opened).
// THREAD: Wells study group, Tuesday (session eight; one line). Owen "sir" once; Tack: "I worked for a livin'." (his own standing line, said
//   to Wes in 2009: the narration marks it as his, not new). Rhett explains the house to the man who ran it.
// Wes sees Caroline WORKING (IDS, the parade) across Indiana Avenue; Tack does NOT see her (cap off, eyes on the colors; then on Lincoln).
//   Ruth Ann lifts two fingers. Reid arrives in a Zeta alumni-weekend pullover and walks her toward the row. One sentence of Wes. No stat.
// m2 s6e08m2_parade (pledges | tack) -> s6e8Parade. m3 s6e08m3_rally (name | report) -> s6e8Rally: Hannah, from the crowd, not found.
// Hannah has never met Tack and does not know his Sunday calls (ledger), so her reply asks.
PART('the_parade', {
  title: "The Parade",
  location: "Indiana Avenue at Third · the Sample Gates",
  time: 'Fri Oct 15, 2010 · 5:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The parade came down Seventh from Rose and turned onto Indiana Avenue, and the house had the curb at the bottom of it, near Third, where Rhett said the floats would be tired and honest. It was a cold, clear evening, the sky going green over the rooftops to the west and the streetlights coming on one block at a time ahead of the band, as if somebody were walking down the street in front of it turning them on." },
    { t: 'p', text: "The Marching Hundred came first and was louder than a street can hold. Behind it came the convertibles, with people sitting up on the backs of them waving in a way nobody waves anywhere else, and then the floats: chicken wire and tissue paper on flatbed trailers, built in garages all week by people who had stopped speaking to each other on Wednesday. One was a Hoosier the size of a garage door with a face that had not come out right. One was a football, slowly losing its shape. Children on fathers’ shoulders reached for candy that came off the floats in fistfuls and bounced." },
    { t: 'choice', id: 's6e08m2_parade', style: 'action', prompt: "The house has the curb near Third. Where you stand.", options: [
      { tag: 'Pledges', text: "With the pledges, down the curb.",
        fx: { flag: { s6e8Parade: 'pledges' }, log: "Fri Oct 15, the parade. I stood down the curb with the pledges." },
        blocks: [
          { t: 'p', text: "Wes went down the curb to where the pledges were, because somebody ought to be standing with the pledges at a parade and it was his office that would hear about it if nobody was. Owen had a bag of candy he had caught and was trying to give back. Lincoln had gone the other way, up the curb, and was standing beside Tack. It was ten feet. At a parade, ten feet is the same conversation." }
        ] },
      { tag: 'Tack', text: "Beside Tack and Lincoln.",
        fx: { flag: { s6e8Parade: 'tack' }, log: "Fri Oct 15, the parade. I stood with Tack and Lincoln." },
        blocks: [
          { t: 'p', text: "Wes stayed up the curb, by Tack. Lincoln Zhou had already arrived there, on Tack’s other side, the way a smaller planet arrives near a larger one, and was standing with his hands behind his back and his weight even on both feet." }
        ] }
    ] },
    { t: 'p', text: "Between a float and a convertible there was a gap, and into the gap came a color guard of old men: an American Legion post, five of them, in garrison caps and windbreakers, the flags held up in front of them by men who had carried heavier things. The band behind them had gone quiet to let them by. The crowd quieted with it, unevenly, a block at a time." },
    { t: 'p', text: "Tack took his cap off. He did it without hurry, as he did it for nothing else, and held it flat against his chest, and stood." },
    { t: 'p', text: "Beside him Lincoln saw it, and stood differently. He did not know the form and he did not ask. He watched the man next to him and did what the man did, as exactly as he could, and kept his eyes where Tack’s were." },
    { t: 'p', text: "Wes looked across the street." },
    { t: 'p', text: "She was on the far curb of Indiana Avenue, between a mailbox and a stroller. She had a reporter’s notebook open in one gloved hand and a pen in the other, and a lanyard around her neck with a card on it that said PRESS, and she was counting something with the pen: the flags, or the men, or the steps between them. She was working. The *Daily Student* had her on the parade. She did not look up, and if she had seen him she did not show it, and he understood that this was what working looked like and that it was a good deal better than most people’s." },
    { t: 'p', text: "A little way along the curb from her, Ruth Ann Yoder was holding somebody’s camera bag against her coat. She found Wes across the avenue as though she had known where to look, and lifted two fingers off the strap, and put them back." },
    { t: 'p', text: "The colors went by. Tack put his cap back on." },
    { t: 'p', text: "“Mr. Tackett. May I ask you about the VA,” Lincoln said. He said it in the voice he used to open the floor. “The Department of Veterans Affairs. I have read about it. There is a backlog of claims. It is in the hundreds of thousands. A man files, and a man waits.”" },
    { t: 'p', text: "“A man waits,” Tack agreed." },
    { t: 'p', text: "“The figure is going up. They have added conditions this year, for the herbicide. In Vietnam. So the old men file now too, and the line is longer.” Lincoln had the figure, and the year, and the name of the herbicide, and he gave them all. “I find it is a very large number for a country that likes its soldiers so much on the street.”" },
    { t: 'p', text: "Tack let a float go by. It was a giant red sneaker, and it was leaning." },
    { t: 'p', text: "“Them old boys back there earned that line,” he said. “I ain’t gonna begrudge ’em the line. Line’s fine. It’s the paper.” He looked down at Lincoln. “You file. They lose it. Not your number. The paper. Lose it like a sock. Mine went to St. Louis twice and come back from nowhere once. You can’t argue with a office that don’t have your paper. It ain’t got nothin’ to argue with.”" },
    { t: 'p', text: "Lincoln took this in with his whole face. It was plain that he had come with statistics and been answered with a sock, and that he was delighted." },
    { t: 'p', text: "“This is my situation,” he said. “Exactly. National has my form. National says it does not have my form. I have the form. I have a copy of the form. I have a copy of the email that says they have the form.”" },
    { t: 'p', text: "“They lose it,” Tack said. “You send it twice. Certified. Keep the green card.”" },
    { t: 'p', text: "Owen, who had wandered up the curb with his bag of candy, heard *green card* and looked at Lincoln in alarm." },
    { t: 'p', text: "“The little green one,” Tack said. “They stick it on the back. Somebody signs for it and it comes home to you with their name on it. That’s your proof. That’s the whole war, right there. Somebody’s name.”" },
    { t: 'p', text: "Lincoln reached into his jacket. He had a stack of index cards there in a rubber band, the Wells cards, squared at the corners. He looked at them and put them back. They were the group’s cards and not his to write on. He took the cap off a pen and wrote on the back of his left hand instead, small, in capitals: CERTIFIED. GREEN CARD." },
    { t: 'p', text: "“Session eight is Tuesday,” he said to Wes, as a man mentions a standing engagement. “Three-thirty. I have the cards. Mr. Tackett is invited. He would be outnumbered and he would win.”" },
    { t: 'p', text: "“I got a basement to dig Tuesday,” Tack said. “Put me down for next time. Write it on your hand.”" },
    { t: 'p', text: "Owen, recovering, offered Tack the bag of candy. “Sir?”" },
    { t: 'p', text: "“Don’t sir me,” Tack said. “I worked for a livin’.”" },
    { t: 'p', text: "He had said it to Wes on a porch in the fall of their first year, in nearly those words, and he said it to Owen now as if it had never been said, because for Owen it had not. He took a piece of the candy. Owen looked as though he had been given a medal and could not find where to pin it." },
    { t: 'p', text: "Rhett came up the curb then with his legal pad under his arm and took Tack by the elbow, and began to explain the house to him." },
    { t: 'p', text: "He explained the binder. He explained the wristbands and the list at the door, and the sober table, and Colin’s green ink and Kincaid’s black ink, and the new bracket for the fire extinguisher, and the chore wheel, which had been laminated. He explained the trim. He explained it all as a museum guide explains a battle to a man who was in it, and Tack listened to the whole thing with his hands in his pockets and said, at the end of every item, “Is that right.” Rhett was from Kentucky. He knew exactly what was being done to him and he loved every minute of it." },
    { t: 'p', text: "Wes looked across the avenue again." },
    { t: 'p', text: "The notebook was shut. She was writing a last line on the cover of it, standing, with the pen held against the cardboard. Then Reid Halloran came through the crowd on her side of the street the way weather comes across a lake. He was in a Zeta alumni-weekend pullover with the year on the sleeve and he was waving at three people, none of them her. He arrived. He took the notebook out of the way of his own arm, gently, as he might have moved a cup on a table, and put his arm around her, and gave the notebook back, and turned her up the avenue toward the row." },
    { t: 'p', text: "She went. She was saying something to him, and he was laughing at it, and in half a block they were part of the crowd." },
    { t: 'p', text: "Wes watched the place where they had been and thought that he had seen her work for ten minutes from fifty feet away, and that it had been, God help him, one of the better ten minutes of his week." },
    { t: 'p', text: "Beside him Tack was telling Rhett that a laminated wheel was still a wheel. He had not once looked across the street." },
    { t: 'card', kind: 'time', text: "6:40 PM · the Sample Gates" },
    { t: 'p', text: "At the Sample Gates the parade stopped being a parade and became a crowd, all facing the same way. The limestone gates were lit from below and looked like something out of a better century. The cheerleaders were up on something. The band was packed in under the trees playing as loud as before, with nowhere left to march, and the sound came back off Franklin Hall and the old buildings on the quad twice over." },
    { t: 'p', text: "The players came out in their jerseys over sweatshirts and stood in a row like men in a lineup. The coach took a microphone and said a sentence about Saturday that could have been said about any Saturday in the history of the program, and the crowd cheered it as though it were new. Then the fight song, and the whole of Indiana Avenue sang it, including the part nobody knows, and including Sully, who knew it and sang it badly and on purpose." },
    { t: 'p', text: "Wes’s phone buzzed against his leg." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "who's the mountain.", time: 'Fri 6:52 PM' }
    ] },
    { t: 'p', text: "He looked around. She was somewhere in a crowd of several thousand people with a clear view of him and of the man standing next to him in a blue Kentucky cap, and she was not going to be found. That was the point of a text like that." },
    { t: 'choice', id: 's6e08m3_rally', style: 'phone', app: 'sms', thread: 'hannah', time: 'Fri 6:53 PM', prompt: "Hannah, from somewhere in the crowd.", options: [
      { tag: 'Name', text: "*tack.*", sms: "tack.",
        fx: { flag: { s6e8Rally: 'name' }, log: "Fri Oct 15, the rally. Hannah texted from the crowd to ask who the mountain was. I told her: Tack." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "is that a name or a verb.", time: 'Fri 6:54 PM' }
          ] },
          { t: 'p', text: "He did not answer that. She had not wanted it answered. Somewhere behind him in the crowd, he was nearly sure, Hannah Reyes was looking at the back of his head and was pleased with herself." }
        ] },
      { tag: 'Report', text: "*the man i report to on sundays.*", sms: "the man i report to on sundays.",
        fx: { flag: { s6e8Rally: 'report' }, log: "Fri Oct 15, the rally. Hannah texted from the crowd to ask who the mountain was. I told her: the man I report to on Sundays." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "huh. i thought i was the one u report to.", time: 'Fri 6:54 PM' },
            { from: 'hannah', text: "two desks. ur a busy man.", time: 'Fri 6:54 PM' }
          ] },
          { t: 'p', text: "He put the phone away. Somewhere in the crowd Hannah Reyes had found a way to be dry from a hundred yards, and was not going to be found either." }
        ] }
    ] },
    { t: 'p', text: "It broke up a little after seven. The band went off toward the stadium in a long, loose column, still playing, and the crowd let go of itself into the side streets. The house collected itself on the corner by twos and threes, Dell counting heads out loud." },
    { t: 'p', text: "Tack stood on the bricks under the Sample Gates and looked down Indiana Avenue the way he had looked at the house: the length of it, the bars and the bookstore and the lights going on in the upstairs windows, the candy wrappers in the gutters, a fallen tissue-paper flower the size of a hubcap in the middle of the street." },
    { t: 'p', text: "“Ain’t changed,” he said. “That’s the point of it, I reckon.”" }
  ],
  next: 'hysteria'
});
