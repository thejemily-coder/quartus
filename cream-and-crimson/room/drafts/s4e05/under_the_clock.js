// S4E05 under_the_clock — "Zeta Chi Informs Me" — TIER-1 (Group A, the desk). Tue Mar 30, 2010.
// 11:04 AM [ext] cutaway, the Kelley building, a tiered lecture hall: Caroline's BlackBerry, the red light, Reid's text VERBATIM
// *told u. wrong idea. all good*; she types nothing, turns the phone face down, writes the lecturer's next sentence. Exterior convention
// (no contractions in that narration; no interior). 12:15 the Commons, the table under the clock (Tue/Thu fixture; clock four minutes
// fast; red second hand; his tray). "Zeta Chi informs me you are reconciled." (m3: we are / told / going to). She learned it from Reid,
// not from him; the sting is his, unremarked by her. She asks nothing about Monday; he tells her nothing. Daily visibility: Callie and a
// second A-D-Tau pledge at a far table (mouth open; no camera). The iPad (Apple announced Mon Mar 29: on sale Sat Apr 3) as lunch talk.
// No touch. "Kincaid" only. No stats. Flag: s4e5Informed ('weare'|'told'|'going').
PART('under_the_clock', {
  title: "Zeta Chi Informs Me",
  location: "The Kelley building, a lecture hall; then the Commons, the table under the clock",
  time: 'Tue Mar 30, 2010 · 11:04 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "The Kelley building · a tiered lecture hall · 11:04 AM" },
    { t: 'p', text: "The lecturer was a man in a sweater vest who believed in the time value of money the way other men believe in God, and he had drawn a timeline across both whiteboards with an arrow at each end, and he was walking along it, slowly, toward the future." },
    { t: 'p', text: "Two hundred people were not watching him. Caroline Whitlock was. She sat in the sixth row on the aisle, where she always sat, with the notebook open and the pen moving and the BlackBerry on the desk beside her elbow, face up, where it was permitted to be so long as it did not make a sound." },
    { t: 'p', text: "At four minutes past eleven the red light in its corner began to blink." },
    { t: 'phone', app: 'sms', owner: 'caroline', thread: 'Reid', items: [
      { from: 'reid', text: "told u. wrong idea. all good", time: 'Tue 11:04 AM' }
    ] },
    { t: 'p', text: "She read it. It did not take long. It was six words and one of them was a letter." },
    { t: 'p', text: "She did not type anything. Her thumb rested on the trackball for a moment and then came away from it. She turned the phone over, face down, so that the red light blinked into the desk instead of at the ceiling, and she picked up the pen again." },
    { t: 'p', text: "At the front of the room the lecturer had reached the far end of the timeline. “A dollar today,” he said, “is worth more than a dollar tomorrow. Write that down. Some of you will never believe it.”" },
    { t: 'p', text: "She wrote it down, in very good handwriting, every word of it, and underlined nothing." },
    { t: 'card', kind: 'location', text: "The Commons · the table under the clock · 12:15 PM" },
    { t: 'p', text: "The clock said nineteen minutes past, which meant it was a quarter past. The red second hand stepped and stopped and stepped." },
    { t: 'p', text: "She was there first. Her back to the wall, her coat on the chair beside her, the notebook shut with the pen laid across it. Two trays: hers, a salad and a tea with the tag hung over the rim; his, a grilled cheese with tomato and a paper boat of fries and a Cherry Coke sweating a ring onto the tray. The BlackBerry lay next to her tea, face down." },
    { t: 'p', text: "He had thought about how he would say it all the way across Tenth Street. He had got as far as the doors." },
    { t: 'p', text: "He sat. She pushed his tray an inch toward him, which was the whole of the greeting, as it always was. Then she looked at him over the tea, pleasantly, the way she would look at a source who had come in to confirm something she had already gone to press with." },
    { t: 'p', text: "“Zeta Chi,” she said, “informs me you are reconciled.”" },
    { t: 'p', text: "Zeta Chi. Not him. There had been no call last night. His phone had spent the night face down on a desk in Teter, under a loft, and nothing had come, and he had not sent anything this morning, and at some point between his eight o’clock and now, Reid Halloran had told her, because of course Reid had. Greek Row had probably known by breakfast. He had carried it across the Commons to hand her, and she had already been handed it, by somebody else." },
    { t: 'p', text: "*Reconciled.* It was an accounting word. It was the kind of word she would choose." },
    { t: 'choice', id: 's4e5m3_informed', style: 'dialogue', prompt: "*“Zeta Chi informs me you are reconciled.”*", options: [
      { tag: 'Plain', text: "“We are.”",
        fx: { flag: { s4e5Informed: 'weare' }, log: "Tue Mar 30, the clock table. The desk said Zeta Chi told her Kelsey and I were back. I said we are." },
        blocks: [
          { t: 'p', text: "“We are.”" },
          { t: 'p', text: "“Good,” she said." },
          { t: 'p', text: "One word, set down square. She did not add to it. She unfolded her napkin, and that was where she left it." }
        ] },
      { tag: 'Reid first', text: "“Reid told you before I did.”",
        fx: { flag: { s4e5Informed: 'told' }, log: "Tue Mar 30, the clock table. The desk heard from Reid that Kelsey and I were back. I said he'd told her before I did." },
        blocks: [
          { t: 'p', text: "“Reid told you before I did.”" },
          { t: 'p', text: "“Zeta Chi is quick,” she said. “The desk is not offended.”" },
          { t: 'p', text: "She said it lightly. She unfolded her napkin. He had not said she was offended. He noticed that she had answered it anyway." }
        ] },
      { tag: 'Going to', text: "“I was going to tell you.”",
        fx: { flag: { s4e5Informed: 'going' }, log: "Tue Mar 30, the clock table. The desk heard from Reid that Kelsey and I were back. I said I was going to tell her." },
        blocks: [
          { t: 'p', text: "“I was going to tell you.”" },
          { t: 'p', text: "“The desk did not ask,” she said, and unfolded her napkin." },
          { t: 'p', text: "Which was true. She had not asked. He sat with the sentence he had carried across Tenth Street and found there was nowhere at the table to put it down." }
        ] }
    ] },
    { t: 'p', text: "She did not ask how. She did not ask where, or when, or what had been said, or by whom, or for how long. She did not ask about yesterday at all, and he understood, eating a fry, that she was not going to; that the desk did not ask after things that belonged to other people, and that this was one, and that she had filed it in the place where she kept those, and shut the drawer." },
    { t: 'p', text: "He did not tell her. There was nothing in it that was hers to be told." },
    { t: 'p', text: "“Did you see,” she said, “that on Saturday a great many people intend to stand in line outside an Apple store for a very large telephone that does not make telephone calls.”" },
    { t: 'p', text: "“The iPad.”" },
    { t: 'p', text: "“It was announced in January. Yesterday they announced it again, for Saturday. The press release is very moved by itself.” She speared a crouton. “The desk read it twice. It is ten inches across. It is for reading the newspaper on, apparently, in bed, which is the only place the desk has never wanted to read the newspaper.”" },
    { t: 'p', text: "He laughed, and something in his chest that had been held up since the doors came down an inch. It was the table. It was the clock and the trays and the noise of three hundred people eating at once, which sounded like surf, and her across from him saying something precise about nothing; it was Tuesday, and Tuesday was this. The week had come apart on Saturday afternoon and he had not been sure which parts of it would go back, and here was one, put back exactly where it had been, with his tray pushed an inch toward him." },
    { t: 'p', text: "Across the Commons, at a table by the windows, two girls in A-D-Tau sweatshirts had stopped eating. One of them was Callie. She had her fork halfway up and her mouth a little open, and she was looking at the table under the clock with the frank interest of somebody who had read a thread on a Friday and was now seeing it at lunch on a Tuesday, sitting there, eating fries. The other girl said something to her. Callie closed her mouth. Neither of them took out a phone." },
    { t: 'p', text: "Caroline did not look over. She did not need to. “We are being reviewed,” she said, into her tea." },
    { t: 'p', text: "“By Callie.”" },
    { t: 'p', text: "“The desk does not know Callie. The desk can see that she has a good deal of salad on her fork and has forgotten it.” She turned her cup a quarter turn on the tray. “It is Tuesday, Kincaid. People may look at a Tuesday. It is a public day.”" },
    { t: 'p', text: "They talked about the rest of it, then, the way they did. The *Indiana Daily Student*, which had run a correction that morning for a correction it had run on Friday, and which she read aloud to him in full. A man in the grill line ahead of Wes who had asked for his grilled cheese “medium.” She laughed at that, the short one, with the honk at the back of it, and put her wrist to her mouth." },
    { t: 'p', text: "She did not turn the phone over. It lay by her tea the whole time, face down, and once he saw the edge of the table light up red beneath it, and go dark, and light, and she did not look at it." },
    { t: 'p', text: "At 12:55 she put the pen in the notebook and the notebook in the bag and stood, and put on the coat, and picked up the phone without looking at the screen and put it in her pocket." },
    { t: 'p', text: "“Thursday,” she said." },
    { t: 'p', text: "“Thursday.”" },
    { t: 'p', text: "She went. He watched her go across the Commons in the camel coat, between the tables, not hurrying, and he saw Callie watch her go too, all the way to the doors, with the fork still in her hand." },
    { t: 'p', text: "He sat a minute under the clock, which said one o’clock and was wrong, and thought that he should have told her himself; and then that he had not had the chance, which was true; and then nothing more about it, because it was Tuesday, and it was a good day, the second in a row, and he had not had two of those in a while." }
  ],
  next: 'smith_avenue_tuesday'
});
