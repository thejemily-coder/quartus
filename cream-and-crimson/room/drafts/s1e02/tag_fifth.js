PART('tag_fifth', {
  title: "We Regret the Error",
  location: "Read Center · Caroline’s desk; Briscoe Quad · the 4th floor",
  time: "Thu Sep 10, 2009 · 2:14 AM",
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "2:14 AM · Read Center" },
    { t: 'p', text: "Ruth Ann was asleep on her side with the Tracfone in her hand, as though it might ring and she intended to be polite about it." },
    { t: 'p', text: "The only light in the room was the laptop’s. It stood on the desk where a mirror was meant to go, with four newspapers folded beside it in their order and Wednesday’s *Indiana Daily Student* on top of them." },
    { t: 'if', cond: "has('numbersSwapped')", then: [
      { t: 'p', text: "The 1943 Royal had spent the night as a paperweight. It sat on a House bill in binder clips, holding down a thousand pages that were not going anywhere, and nobody had touched its keys." }
    ], else: [
      { t: 'p', text: "The 1943 Royal had spent the night as a paperweight with nothing much under it. The thousand pages it was meant to hold down were a mile and a quarter north, on the asphalt of a parking lot or not. She had not gone back for them. She had not decided what that meant. Nobody had touched the keys." }
    ] },
    { t: 'p', text: "On the screen was a new Blogspot, in the plainest template there was: white, a gray rule, a serif. In the title field she had typed three words." },
    { t: 'beat', text: "**The Fifth Paper**" },
    { t: 'p', text: "There was no author name. There was a box marked *About*. She had typed a line into it and deleted it, and typed another, and deleted that, and the box was empty now with the cursor going in it." },
    { t: 'p', text: "The first post had taken her forty minutes. She had written it the way other people exhale, and had not looked at the keys once." },
    { t: 'beat', text: "***The Gentleman From South Carolina Has Interrupted; We Regret the Error***" },
    { t: 'p', text: "*On Wednesday night a member of the House of Representatives offered the President of the United States a two-word correction from his seat, without first troubling the chair for recognition. The sentence he corrected concerned whom the bill would cover, and the bill, which runs to 1,017 pages and may be read by anyone at no charge, takes up the matter on page 143. This paper has read page 143; the gentleman, on the evidence, has not.*" },
    { t: 'if', cond: "f.youlie === 'sumner'", then: [
      { t: 'p', text: "*The last gentleman from that state to object on that floor brought a cane; we note the improvement.*" }
    ] },
    { t: 'if', cond: "f.youlie === 'substance'", then: [
      { t: 'p', text: "*Section 246 is on page 143; readers are encouraged to do what the chamber did not.*" }
    ] },
    { t: 'if', cond: "f.youlie === 'decorum'", then: [
      { t: 'p', text: "*There are rooms where you do not shout. This was one. The question of who was right is on page 143.*" }
    ] },
    { t: 'if', cond: "f.youlie === 'sumner' || f.youlie === 'substance' || f.youlie === 'decorum'", then: [
      { t: 'p', text: "That part was not hers. It had been said first in a lounge by the stadium, on the record, in front of two couches. She had supplied the punctuation." }
    ] },
    { t: 'p', text: "At noon she had walked past a building on Seventh Street for the fourth time. Now it was a quarter past two, and her cursor was on **Publish**." },
    { t: 'p', text: "The inside of her left cheek. The old ridge." },
    { t: 'p', text: "She clicked it. Nothing happened to the room. The laptop’s fan turned. Ruth Ann breathed. Down the hall a dryer finished and nobody came for it. She had done one true thing with nobody’s name on it, and the building had not so much as looked up." },
    { t: 'if', cond: "has('numbersSwapped')", then: [
      { t: 'p', text: "She picked up the BlackBerry and opened her contacts. He was in there under K, between *Kappa Rho (Dot)* and *Kitty H.*, and he was not in there as himself. *Kincaid — Acctg. study grp.* It was not strictly false. They were both enrolled in accounting, and tonight she had studied him." },
      { t: 'p', text: "She typed with both thumbs, read it over once for house style, and sent it." },
      { t: 'card', kind: 'time', text: "2:16 AM · Briscoe Quad" },
      { t: 'p', text: "His phone lit on the desk beside the watch and put a white square on the ceiling, the same square as two weeks ago. Two weeks ago he had let it go dark." },
      { t: 'p', text: "He climbed down this time." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
        { text: "Correction: An earlier version of this evening described the public option as 'dead.' It was, in fact, resting. We regret the error.", time: '2:16 AM' }
      ] },
      { t: 'p', text: "He read it standing on the cold tile in his socks. Then he read it again. He did not reply. Those were the terms; he didn’t text her, she texted him, and it would read like the record. He understood them now. He had told her in the parking lot that he didn’t." },
      { t: 'p', text: "From the bottom bunk, not asleep and not opening his eyes: “That’s a lot of smiling for two in the morning.”" },
      { t: 'p', text: "“It’s a correction.”" },
      { t: 'p', text: "“Mm.” Isaiah turned over, toward the wall and his three hours. “Somebody’s wrong and you’re happy about it. That’s a girl.”" },
      { t: 'set', fx: { flag: { firstCorrectionText: true } } }
    ], else: [
      { t: 'p', text: "She did not have his number. She pasted the link into the comments under the *IDS* story on the address, signed it *a fifth paper*, and closed the laptop." },
      { t: 'card', kind: 'time', text: "2:16 AM · Briscoe Quad" },
      { t: 'p', text: "His phone did not light. There was no white square on the ceiling, and no reason for one; nobody in Read Center had his number." },
      { t: 'p', text: "He was awake anyway. He lay on the top bunk with a thousand and seventeen pages on his chest, the binder clips cold through his shirt, reading her margins by the light of the stadium lot. Four colors of highlighter. A hand so small and so slanted that he had to tip each page to the window. Beside a definition on an early page: *Acceptable to whom?* Beside a table: *Says who. Find the table this came from.* She argued with a federal document the way she argued with him, three questions deep and a move ahead. He had something of hers and no way to give it back, and at a quarter past two he was not looking very hard for one." },
      { t: 'p', text: "Below him Isaiah slept like a man with an appointment." }
    ] },
    { t: 'card', kind: 'time', text: "2:31 AM · across the hall" },
    { t: 'p', text: "Naveen Krishnamurthy was the only thing awake in his room. The MacBook lit him from below. On the desk beside it sat a casserole dish from his mother’s kitchen, with a fork standing in it. He had been meaning to take it home since Labor Day." },
    { t: 'p', text: "In the browser was a receipt from a domain registrar. **jordanaveconfidential.com.** One year. $9.99. *Registered 09/10/2009.* He looked at it the way you look at something you could still return." },
    { t: 'if', cond: "has('numbersSwapped')", then: [
      { t: 'p', text: "He did not find the blog tonight. It was a quarter of an hour old and a mile and a quarter south of him, and it had no readers at all. He closed the receipt." }
    ], else: [
      { t: 'p', text: "Then the other tab: the *IDS* site’s story on the President’s address, and under it the comments, thirty-one of them, most of which were two words long and the same two words. One was signed *a fifth paper*, and it was a link and nothing else." },
      { t: 'p', text: "He read the post. Halfway down he laughed out loud, once, by himself, at a semicolon. Then he copied the link and pasted it where the floor would find it at breakfast." },
      { t: 'phone', app: 'fb', owner: 'wes', items: [
        { kind: 'news', from: 'naveen', text: "posted in **BRISCOE 4: MEN OF DISTINCTION (and Sully)**: who IS this lol. thefifthpaper.blogspot.com", time: 'Today at 2:33am' }
      ] },
      { t: 'set', fx: { flag: { floorHasLink: true } } },
      { t: 'p', text: "Across the hall a phone lit a ceiling after all. Its owner did not climb down. He had his hands full." }
    ] },
    { t: 'p', text: "Naveen opened a blank page. He typed a name at the top of it, and nothing under it." },
    { t: 'p', text: "In Read, an empty box marked *About*, and a cursor. In Briscoe, a name with nothing beneath it, and a cursor. Two blank pages in two rooms, each waiting to be told who was talking." },
    { t: 'beat', text: "Black." },
    { t: 'end', summary: "Two weeks. A rebound at five in the morning, a fifth-floor Saturday, {{ f.seminar ? 'a class you weren’t supposed to take' : 'a paperback you kept and a class you didn’t take' }}, a speech, a vending machine, and a rule you didn’t write." }
  ]
});
