PART('julie_friday', {
  title: "Host: O. Renner",
  location: "Briscoe Quad · the Center Desk, the north stairs, the third floor, the fire lane",
  time: 'Fri Oct 16, 2009 · 1:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "There was a Buick LeSabre in the fire lane with its flashers going. A boy sat in the passenger seat with a blue moving blanket up to his chin. He was looking at Briscoe through the windshield like a house he used to live in." },
    { t: 'p', text: "His mother was at the Center Desk. She had the canvas tote on her shoulder and two flattened boxes under her arm, and she was reading Trevor’s new sign on the elevator doors. ELEVATER FIXED. It had been running since Wednesday." },
    { t: 'p', text: "“I’ll take the stairs,” Julie Renner said. “I want to see them.”" },
    { t: 'if', cond: "f.icu === 'no'", then: [
      { t: 'p', text: "Wes was coming through the lobby from class. He knew the name on the tote; a boy had told it to him over a stack of somebody else’s laundry. He stopped by the mailboxes. Then he walked over. He had not gone on Sunday." },
      { t: 'p', text: "“Mrs. Renner. I’m on four. I can carry.”" },
      { t: 'p', text: "“I’ll take it,” she said, and gave him the boxes without looking to see who she had got." }
    ], else: [
      { t: 'p', text: "She had asked the desk to call up to four for him by name. Dani had done it herself: “Carmel. Lobby. Wear shoes.” Julie handed him the flattened boxes like a foreman handing out tools." }
    ] },
    { t: 'p', text: "Dani was on the desk, with a cup of ice. Guests did not sign before seven. She said so, politely, and Julie heard her out." },
    { t: 'p', text: "“I’d like the book anyway. I sign for things. It’s a habit of the industry.”" },
    { t: 'p', text: "Dani took the binder off its shelf. She opened it to the day and turned it around on the counter with both hands. The page was ruled in her own columns, and it was empty. Julie wrote in a clear slanted hand." },
    { t: 'p', text: "*J. RENNER. Host: O. RENNER, 3N. In 1:34.*" },
    { t: 'p', text: "It went in a dozen pages past a page that Dani Castellano knew by heart. Wes did not know that. He saw her face do something while the pen was moving. The mouth went tight, and then it was made to stop. He took it for sympathy." },
    { t: 'p', text: "Dani initialed the line. *D.C.* Her hand was steady. It was steady because she made it be, and he took that for sympathy too." },
    { t: 'p', text: "“Thank you, honey,” Julie said. “That’s a real nice book. Somebody keeps it right.”" },
    { t: 'p', text: "Dani said nothing. She put the binder back on its shelf, square." },
    { t: 'p', text: "They took the north stairs. Julie went first and did not use the rail." },
    { t: 'if', cond: "f.icu === 'no'", then: [
      { t: 'p', text: "On the first landing she turned around and looked at him properly, over the glasses." },
      { t: 'p', text: "“You’re the cardboard,” she said. “I’ve been wondering what you looked like.”" },
      { t: 'p', text: "“Yes, ma’am. Wes Kincaid.”" },
      { t: 'p', text: "“I know the name. I’ve had it in a tote bag all week.” She had had five days of the nice story. He could hear them in how she said it. There was no reproach in it anywhere. He would have preferred some." }
    ] },
    { t: 'p', text: "The third-floor landing had a fire door with a wire-glass panel. It had a window over the lot. Under the window there was a radiator. There was a square of linoleum under the window that was cleaner than the rest." },
    { t: 'p', text: "She stopped." },
    { t: 'p', text: "“Here?”" },
    { t: 'p', text: "“Here.”" },
    { t: 'p', text: "She stepped onto the square. She stood on it in her flat brown shoes and looked at what there was to see from there. It was a parking lot." },
    { t: 'p', text: "“It’s cleaner than the rest.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“They do that at work, too. You can always tell where.”" },
    { t: 'p', text: "She stayed a moment longer than he could stand. He stood it, with a flat cardboard box under each arm. Then she put her hand flat on the wire glass and pushed the door." },
    { t: 'p', text: "The whiteboard still said QUARANTINE, with a biohazard symbol under it that had come out more like a pretzel. The roommate was back from Seymour, recovered and mortified. He had made Owen’s bed, badly, and he stood beside it." },
    { t: 'p', text: "“You want me to wipe that off, ma’am?”" },
    { t: 'p', text: "“Leave it. He drew it.”" },
    { t: 'p', text: "There was not much to pack. The clothes were folded already, every one, in thirds and then in half. They went into the boxes like bricks. Julie did the socks herself." },
    { t: 'p', text: "The paddle was on the closet shelf, behind a laundry basket. It was oak, stained hunter green and varnished a long time ago by somebody who took trouble. There were the letters, and a crowned boar. Under the boar a name had been burned in." },
    { t: 'beat', text: "R. RENNER · XIV · 1981" },
    { t: 'p', text: "She held it out without a word, and Wes took it. It was heavier than it looked. He did not look at the numeral twice." },
    { t: 'p', text: "“I’m taking this home,” Julie said. “Whether it comes back is his business. Whether *he* comes back is his business.” She shut a box. “The Dean’s office called. They said their inquiry was a formality. To *me* they said that. I know what a formality is, honey. It’s for the comfort of the family.”" },
    { t: 'if', cond: "f.julie === 'all' || f.julie === 'asked'", then: [
      { t: 'p', text: "The legal pad was in the tote, and it had grown. The first list was folded back. There was a second one now, with its own heading underlined twice: *What I Know.* It ran most of a page. He saw his own name in it, with a time beside it. She let him see it, and then she put it away." }
    ], else: [
      { t: 'p', text: "The legal pad was in the tote, folded open to the same page. It was the list of who sent what, longer by a fruit basket. There was no second list. Nobody had given her anything to start one with." }
    ] },
    { t: 'if', cond: "f.sweatshirt === 'julie'", then: [
      { t: 'p', text: "Under the pad lay a navy sweatshirt. It had been washed twice since Wednesday, and it was folded as she folded things, with the letters turned in. She had not found the boy yet. She had not stopped expecting to." }
    ] },
    { t: 'p', text: "He carried both boxes down with the paddle laid across the top. She carried the tote. At the car Owen had the window down four inches. He was gray, and upright, with a pale stripe on his wrist where a hospital band had been. He looked at the paddle. Then he looked at Wes." },
    { t: 'p', text: "“Kincaid. Hysteria’s tonight.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Tell your roommate—” He coughed. It went on a while. His mother stood at the trunk with her back to it and waited it out. “Tell him he was first. Tell him I said go get his name called.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "Owen nodded and put the window up himself." },
    { t: 'p', text: "Julie shut the trunk on a dead man’s paddle and two boxes of squares. She tore the bottom two inches off the visitor list and wrote on the strip against the car roof. Then she put it in his hand, the right one, and closed his fingers on it herself, over the low knuckle." },
    { t: 'p', text: "*Julie Renner. (812) 555-0163. If anything.*" },
    { t: 'p', text: "“Now we both have one,” she said." },
    { t: 'set', fx: { stat: { 'owen.trust': 1 }, flag: { julieNumber: true }, log: "Friday. Owen went home." } },
    { t: 'p', text: "The Buick used its turn signal to leave a fire lane. It was two o’clock. In four and a half hours he was going to be in Assembly Hall in the dark, screaming with everybody else." },
    { t: 'p', text: "He went back in past the desk. Dani had the binder shut. Both her hands were flat on the cover, and the ice was melting in the cup." },
    { t: 'p', text: "“You okay?” he said." },
    { t: 'p', text: "“I’m at work, Carmel.”" },
    { t: 'p', text: "It was not an answer. They both let it be one." }
  ],
  next: 'hysteria_line'
});
