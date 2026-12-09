// S4E05 twelve_fifteen — "I Said I Wouldn't Stop" — TIER-1 (Group D, the good week). Mon Mar 29, 2010. Flashback from cold_open's
// card "Two hours earlier." 7:52 AM Briscoe 4N-12: Hannah *monday.* (m1 s4e5m1_hannah: "2." canon / "5." / "0."; each reply fresh;
// never 6). Isaiah, eyes shut: "You send her a real one?" 11:51 AM: m2 s4e5m2_coffee GO (canon) / SKIP, both written in full.
// GO: he texts her; she is first at the Commons window table (not the clock table; it is Monday), two coffees, his black. She does
// NOT know about 2:40 (c13 SAID). No bag; the sweatshirt is not with her and he does not ask (by absence). The sincere, uncorrected
// rationalization: "I said I wouldn't stop, so I'm not stopping." Four watch checks: "You have consulted that watch four times,
// Kincaid. The desk is not asking." She stays; exterior only. SKIP: he does not text; the Commons window alone, two coffees out of
// habit; 12:31 *The desk understands.*; he can't bear that she does. Hand back to the Teter door at 2:44 in one line.
// No touch. No "Wes" from her; no "Caroline" from him. No stats.
PART('twelve_fifteen', {
  title: "I Said I Wouldn’t Stop",
  location: "Briscoe Quad · 4N-12; then the Commons, the windows",
  time: 'Mon Mar 29, 2010 · 7:52 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was awake when it came. He had been awake since five, on his back on the top bunk with the ceiling twenty-eight inches from his nose and the watch going on his wrist like somebody walking slowly up a hall, and at 7:52 the phone buzzed against his hip." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "monday.", time: 'Mon 7:52 AM' }
    ] },
    { t: 'p', text: "That was the whole text. She opened with it now, the same word she signed off with, as if Monday were a door she held from both sides. She knew about Saturday. *She broke up with me. I’m trying.* She had written back *anyway*, and here was anyway, on time, wanting a number." },
    { t: 'p', text: "He lay there and took it honestly, the way she had taught him to. Not the afternoon, which had not happened yet. The two days. The steps and Third Street and a porch and a dock and a letter he had left on a front desk in Teter. The text that said *after my 1:00.* Hannah would know if he rounded." },
    { t: 'choice', id: 's4e5m1_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:53 AM', prompt: "*monday.*", options: [
      { tag: 'Honest', text: "“2.”", sms: "2.",
        fx: { flag: { s4e5Hannah: '2' }, log: "Mon Mar 29, 7:53 AM. Hannah asked for my Monday number. I sent 2." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "2. ok. that’s a real one. monday.", time: 'Mon 7:54 AM' }
          ] },
          { t: 'p', text: "*A real one.* From Hannah that was a hand on the shoulder. He put the phone face down on his chest and let it sit there." }
        ] },
      { tag: 'Round up', text: "“5.”", sms: "5.",
        fx: { flag: { s4e5Hannah: '5' }, log: "Mon Mar 29, 7:53 AM. Hannah asked for my Monday number. I sent 5." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "5. liar. monday.", time: 'Mon 7:53 AM' }
          ] },
          { t: 'p', text: "Nine seconds. She had not even had to think about it. Somewhere in Forest Quad a girl in scrubs was putting on her shoes and calling him a liar in lowercase, and she was right, and he found that it helped." }
        ] },
      { tag: 'Zero', text: "“0.”", sms: "0.",
        fx: { flag: { s4e5Hannah: '0' }, log: "Mon Mar 29, 7:53 AM. Hannah asked for my Monday number. I sent 0." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "0 is still a number. i checked in january. monday.", time: 'Mon 7:55 AM' }
          ] },
          { t: 'p', text: "She had checked in January. She remembered checking. Hannah kept every number he had ever sent her somewhere, in a notebook or in her head, and could tell you the date of each." }
        ] }
    ] },
    { t: 'p', text: "Below him the bottom bunk creaked. Isaiah had not opened his eyes. He lay with one arm over his face and his voice came out from under the elbow, flat, still mostly asleep." },
    { t: 'p', text: "“You send her a real one?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Good.” The arm stayed where it was. “Then get up. You’re thinking so loud the bed’s moving.”" },
    { t: 'card', kind: 'time', text: "11:51 AM" },
    { t: 'p', text: "His class let out at ten to twelve. He stood on the steps of the Kelley building in the sun with his bag on one shoulder and the phone in his hand and three hours to get through, and nowhere he had to be until two-forty. He had settled on two-forty himself, lying on the bunk at five: Kelsey’s one o’clock let out at one-fifty, and he would give her the walk back across the quad and the time to take her shoes off, and not one minute more." },
    { t: 'p', text: "Her name was at the top of the screen, where it lived. *CORRECTIONS DESK.* Last night’s call, eight minutes and twelve seconds. Her text at 10:58, four words. His one word back." },
    { t: 'p', text: "Twelve-fifteen on a Monday was nothing. It was not the clock table; the clock table was Tuesdays and Thursdays and was written in ink. Monday was nobody’s. Monday he could do anything with." },
    { t: 'choice', id: 's4e5m2_coffee', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Mon 11:52 AM', prompt: "*Twelve-fifteen. Monday is nobody’s.*", options: [
      { tag: 'Go', text: "“Coffee? Commons, 12:15.”", sms: "Coffee? Commons, 12:15.",
        fx: { flag: { s4e5Coffee: 'go' }, log: "Mon Mar 29, 11:52 AM. Asked the desk to coffee at the Commons before Kelsey's. She was there first." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk is four minutes away. It will be there first.", time: 'Mon 11:52 AM' }
          ] },
          { t: 'card', kind: 'location', text: "The Commons · the windows · 12:15 PM" },
          { t: 'p', text: "She was there first." },
          { t: 'p', text: "Not under the clock. At the long counter by the windows on the Seventh Street side, where the light came in white off the limestone across the way and made everybody look like they were being questioned. Two paper cups in front of her with their lids off. His was black. She had not asked, because she had never needed to." },
          { t: 'p', text: "She had the camel coat on the back of the stool and nothing else with her. No bag. Not the notebook, even; a pen in the coat pocket, and the two cups, and her hands around one of them. He saw that her hands were empty of anything but coffee, and he saw himself see it, and he did not ask." },
          { t: 'p', text: "“Good afternoon,” she said." },
          { t: 'p', text: "“Hey.”" },
          { t: 'p', text: "He sat. She slid the black one an inch toward him, which was the whole greeting, as always." },
          { t: 'p', text: "She did not ask him anything. She did not know there was anything to ask. On Sunday night he had said *I did what you said*, and she had said that then he had done it correctly, and the drawer had shut on it. She did not know about after Kelsey’s one o’clock." },
          { t: 'p', text: "So they talked about nothing, and it was a relief like cold water." },
          { t: 'p', text: "Lowell had assigned forty pages of a Frenchman on the history of the everyday, and she had read all forty and objected to thirty-one. Kappa Rho had sent round a standards memo that she had been asked, as a pledge with a reputation, to edit for tone. “It uses the word *reminder* nine times,” she said. “In one page. Nine reminders. It is not a memo. It is a man in a hallway clearing his throat.” The *Indiana Daily Student* had run a photograph of a squirrel on its front page, above the fold, without a caption. She had written the caption in her head. She would not tell him what it was. “It is too good,” she said. “It would go to your head, and you would think you had written it.”" },
          { t: 'p', text: "He laughed. It surprised him how easy it came." },
          { t: 'p', text: "And he thought, sitting there in the white light with the black coffee, that there was nothing wrong with this. He had said on her steps, on Kelsey’s own steps, out loud, in front of half of Third Street, that he was not going to stop being her friend. He had meant it. *I said I wouldn’t stop, so I’m not stopping.* That was all this was: a cup of coffee on a Monday with a friend, the thing he had said he would go on doing, gone on with. It would have been a lie to stop. He had told Kelsey the truth on those steps, and in two hours he was going to go and tell her the rest of it." },
          { t: 'p', text: "He looked at the watch." },
          { t: 'p', text: "Twelve twenty-six. He drank some coffee. She was saying something about the squirrel again, how it had been posed, how no squirrel on earth naturally held its hands like that, and he looked at the watch." },
          { t: 'p', text: "Twelve thirty-four." },
          { t: 'p', text: "Twelve forty-one. He had not meant to. His right hand went to his left wrist on its own, and turned it, and his eyes went down." },
          { t: 'p', text: "Twelve forty-eight." },
          { t: 'p', text: "She stopped talking. She did not stop in the middle of a sentence; she finished it, about the squirrel’s hands, and put a period on it, and then she set her cup down on the counter, precisely, in its own ring." },
          { t: 'p', text: "“You have consulted that watch four times, Kincaid,” she said. “The desk is not asking.”" },
          { t: 'p', text: "She did not ask. She looked out the window at the limestone, pleasantly, as though she had remarked on the weather, and picked her cup back up, and that was the whole of it. Whatever was at the other end of the watch, she had just told him, he could keep." },
          { t: 'p', text: "He did not know what to say to that. He said, “Thanks,” which was the wrong word and the only one he had." },
          { t: 'p', text: "“The desk did nothing.”" },
          { t: 'p', text: "At 12:58 he stood up. He put his cup in the bin and the strap of the bag over his shoulder, and she lifted two fingers from her coffee, which was goodbye, and he went." },
          { t: 'p', text: "At the doors he looked back. He had not meant to do that either. She had not moved. She was sitting at the counter with both hands around the cup and her face toward the door he had gone out of, and she looked at it for exactly as long as it took to swing shut on its arm, and then the glass caught the light and he could not see her any more." }
        ] },
      { tag: 'Skip it', text: "Put the phone away.", noSend: true,
        fx: { flag: { s4e5Coffee: 'skip' }, log: "Mon Mar 29, 11:52 AM. Didn't ask the desk to coffee before Kelsey's. Went to the Commons alone." },
        blocks: [
          { t: 'p', text: "He put the phone in his pocket." },
          { t: 'p', text: "Not today. Today he was going to a door in Teter at two-forty, and he did not want to arrive at it from her. He did not examine why. He just knew it the way you know a step is loose before you put your weight on it." },
          { t: 'card', kind: 'location', text: "The Commons · the windows · 12:15 PM" },
          { t: 'p', text: "He went to the Commons anyway. It was where his feet went at twelve-fifteen; he had trained them. He stood in the coffee line behind a girl buying a muffin with exact change, counted out of a Ziploc, and when it was his turn he said, “Two. One black,” and had paid before he heard himself." },
          { t: 'p', text: "He did not take the second one back. He carried both to the long counter by the windows on the Seventh Street side, where the light came white off the limestone, and sat, and put the black one in front of himself and the other one in front of the empty stool, and took the lid off it, the way she would have, so it could cool." },
          { t: 'p', text: "He did not text her. He sat there and drank his coffee and watched the people go by on the walk outside in shirtsleeves, because it was warm for March, the last week of it. A boy with a guitar case. Two girls sharing one set of earbuds, a cord each, walking in step so it would not pull. He looked at the watch. He looked at the watch again." },
          { t: 'p', text: "At 12:31 the phone buzzed against his leg." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk understands.", time: 'Mon 12:31 PM' }
          ] },
          { t: 'p', text: "He read it three times." },
          { t: 'p', text: "He had not said anything. He had not written one word to her since *Received.* There was nothing to understand, and she understood it: that it was Monday, two days after Saturday, and that he had gone quiet, and that quiet meant something, and that whatever it meant, it was not hers to ask about. She had read the silence like a page, and filed it, and sent him the receipt." },
          { t: 'p', text: "Three words. She did not know where he was going at two-forty. She did not know there was a two-forty. She understood anyway." },
          { t: 'p', text: "He found he could not stand it. He could not have said what, exactly. That she had been right. That she had been kind about being right. That there was a person in Bloomington who could hear him not say something from across a whole campus and answer it in three words, and that the answer had made him feel better, here, two hours before Kelsey’s door, and that it should not have." },
          { t: 'p', text: "He did not answer it. He sat with the two cups until the second one stopped steaming, and then until it was cold, a skin on it, the light from the window lying on it flat. At ten to one he poured it out in the bin by the door, all of it, full, and went." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "2:44 PM" },
    { t: 'p', text: "And at 2:44 he was standing in a doorway in Teter, while a girl in a gray hoodie with one finger raised stepped back to let him in." }
  ],
  next: 'the_floor'
});
