// S6E10 either — "Either" (sc 2; Group D; target ~650). Two cutaways, exterior camera; Wes absent and never told.
// MON Oct 25, 2010, 9:15 PM and WED Oct 27, 4:05 PM. Collins, the second-floor lounge.
// Jen builds a case on her own E9 line ("*Either.* He gave you a menu."); angry FOR Nicole, not a villain. Jen's boyfriend from Read: KYLE
//   (new; no surname; the ledger gives Jen's guy no name; first-name overlap with Kyle Brandt of Carmel is noted, different person).
// s6e9Nicole = cup (REAL): Nicole tells Jen the detail she kept. Jen: "He toasted you with his girlfriend's coffee." (the sentence that travels).
// Nicole quotes herself ("not worth a whole hate"). The apology text is NOT quoted verbatim here (callback plan: verbatim only in `weather`).
// Wed: "Kyle is a hallway."; "the Zeta stairs guy" heard, not understood; she does NOT answer the text.
// Nobody here knows Caroline's name or that Piper exists. No number about Wes.
// Effects: s6RumorStarted; s6NicoleEmbarrassed. No stat.
PART('either', {
  title: "Either",
  location: "Collins · the second-floor lounge",
  time: 'Mon Oct 25, 2010 · 9:15 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "CUTAWAY · MON 9:15 PM · Collins, the second-floor lounge" },
    { t: 'p', text: "The phone had been on the cushion since Friday. Nicole had carried it to anatomy and to bed in between, but in the lounge she set it down beside her, screen up, and it did what it had done on Friday, which was nothing." },
    { t: 'p', text: "Jen had had three days with one sentence, and she had built something on it." },
    { t: 'p', text: "“Here’s my thing,” she said. She had her feet on the coffee table and a highlighter. “Nobody apologizes for nothing. You don’t owe somebody an apology for a night that was fine. So it wasn’t fine, and he knew it wasn’t. And he had the pearls girl the whole time, and he walked up here anyway.” She pointed the highlighter at the phone. “I said Friday it was a menu. I stand by the menu. *Either* is a menu, and *apology* is a confession. He put both on one plate.”" },
    { t: 'p', text: "At the other end of the couch Kyle, who was Jen’s boyfriend and lived in Read, was watching a football game with the sound low and listening with the ear nearer to them. He turned his head." },
    { t: 'p', text: "“Wait. Wes? Lambda Nu?” He looked from one of them to the other. “Kincaid. Wes Kincaid. Everybody knows that guy.”" },
    { t: 'p', text: "Nicole pulled her sleeves down over her hands. “I didn’t ask anybody to find out his name.”" },
    { t: 'p', text: "It sat there in the lounge with them, a whole name, which she had never had. She looked at the phone and not at either of them. Then, because the name was out now and it seemed to her that something in the room ought to be accurate, she told Jen the part she had kept." },
    { t: 'p', text: "“In the line. When he saw me see him.” She lifted her hand off her knee, about an inch, the way he had. “He did that. With the cup. Like you’d nod at somebody. And it wasn’t his cup.”" },
    { t: 'p', text: "Jen sat up and took her feet off the table." },
    { t: 'p', text: "“He toasted you,” she said, “with his girlfriend’s coffee.”" },
    { t: 'p', text: "“I said he wasn’t worth a whole hate,” Nicole said. Her voice was steady. She had decided that on Friday." },
    { t: 'p', text: "“I’m not hating him.” Jen capped the highlighter. “I’m informing people.”" },
    { t: 'p', text: "At ten Kyle kissed the top of Jen’s head and went back to Read. The lounge door swung shut behind him on its slow arm, and the hall took him." },
    { t: 'set', fx: { flag: { s6RumorStarted: true } } },
    { t: 'card', kind: 'time', text: "CUTAWAY · WED 4:05 PM · Collins, the second-floor lounge" },
    { t: 'p', text: "Nicole came in from anatomy with the fat white binder held against her chest in both arms and her face a color it had not been when she left." },
    { t: 'p', text: "Jen was on the couch with a bag of pretzels. She saw the face and put the pretzels down." },
    { t: 'p', text: "“A girl in the hall outside lab told me a story,” Nicole said. “About a girl in Collins and Wes Kincaid. She told me the whole thing while we were waiting for them to unlock the room. She didn’t know it was me. She thought she was being interesting.”" },
    { t: 'p', text: "“You told Kyle,” Nicole said." },
    { t: 'p', text: "“Kyle was *there.* And Kyle doesn’t talk.”" },
    { t: 'p', text: "“Kyle is a hallway,” Nicole said, and set the binder down on the coffee table and sat beside it, not beside Jen. “She knew about the coffee. She knew about the cup. She said it the way you said it.” She pressed the heels of her hands against her eyes for a second, and took them away. “She called him the Zeta stairs guy. Like I’d know what that means.”" },
    { t: 'p', text: "“What does it mean?”" },
    { t: 'p', text: "“I don’t *know*, Jen. I don’t know anything about him. That’s the whole thing. I know he’s quiet and he said sure.”" },
    { t: 'p', text: "Jen looked at the binder for a while. “I was mad for you,” she said, more quietly." },
    { t: 'p', text: "“I know you were.”" },
    { t: 'p', text: "She got the phone out of her coat pocket and opened the one sentence and read it again, with the capital and the comma. Her thumb rested near the keys for a little while. Then she locked the screen and put the phone face down on the binder, which she had not done before, and went to wash her hands, because they smelled of the lab." },
    { t: 'set', fx: { flag: { s6NicoleEmbarrassed: true } } }
  ],
  next: 'session_nine'
});
