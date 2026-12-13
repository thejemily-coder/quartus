// S5E07 open_for_business — "Open for Business" — standard. Group B. sc 24, cap 1,200.
// Fri Aug 27, 2010, 9:00 PM – ~9:45 PM EDT. The Lambda Nu porch, North Jordan. The first Friday back: not a function, a porch. No call tonight.
// b1 the glider uncovered; eleven brothers and a cooler (Wes is risk manager: he has counted who is twenty-one; he and Sully have Cokes);
//    "Dynamite" (Taio Cruz) once, from a dock; the Kindle 3 shipped today (V) and Naveen has one. Naveen is a guest on the porch (a Bloomington
//    townie, not a brother: SERIES_CANON), which is why the count is "eleven brothers and Naveen".
// b2 Rhett has had Places nine days (launched Wed Aug 18, iPhone app). E6 read (§1.5 #4; real save: s5e6Gate 'plain'). ONE if-chain.
//    Rhett keeps the gate's private half ("I also hate him") off the porch as off the thread; "same drawer" is not repeated.
// b3 THE CHECK-IN (quoted EXACTLY in on_top): Rhett Strand is at Phi Lambda Nu, with Wes Kincaid. / the Desk's porch. open for business. /
//    Drew Lindquist: reserved seating / Kasia Kowalczyk, 9:14 PM EDT (= 8:14 CDT): THE DESK?? / Bernadette Travers, 9:16: Kasia. Call me.
// b4 c13 s5e07c13_untag (untag | leave | comment) -> s5PlacesTagged false / true / true. On *comment* Kasia likes "it's a chair" inside the minute.
//    fx (guarded, after the choice): wes.exposure +1 (any; cap 30), +1 more if tagged; reid.radar +1 only if tagged and < 9. drew.bond +1.
// b5 Drew, as president: "It's a porch joke. It stays on the porch."  b6 Tanner: 4N-12 reunion when. Dani 9:40: u back? (her second text is the_crossing's.)
// b7 out on the glider ("the Kappa seat": NARRATION ONLY; nobody has said it aloud since April), the other half empty.
// NEVER: her name on Facebook; anyone explaining "the Desk" to Kasia; a party; Wes answering Kasia's question.
// Flags: s5PlacesTagged, s5PlacesCheckin, s5KasiaDesk, s5DrewReserved.
PART('open_for_business', {
  title: "Open for Business",
  location: "Bloomington · the Lambda Nu porch, North Jordan",
  time: 'Fri Aug 27, 2010 · 9:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Nobody had called it anything. It was the first Friday, and the tarp was off the glider, and by nine o’clock there were eleven brothers on the porch with a cooler, which is not a function. A function has a list. Wes had looked into the cooler once, as the man who signed the risk plan, and had counted who was twenty-one, and had taken a Coke out of it and sat down." },
    { t: 'p', text: "He had the glider. Nobody had offered it to him and nobody had taken the other half. Sully was on the rail with a Coke of his own and a lime in it. Altman and Faircloth had the steps and one conversation between them. Somewhere up the row a dock was playing “Dynamite,” all the way through, once, to a street of open windows." },
    { t: 'p', text: "Naveen Krishnamurthy was not a brother and had never let that keep him off a porch. He had come by with a Kindle. The new one had shipped that morning, and he had made the mistake of saying what it held." },
    { t: 'p', text: "“Three thousand five hundred books,” said Teo. “Name ten you’ve finished.”" },
    { t: 'p', text: "“It’s got a month of battery.”" },
    { t: 'p', text: "“So has a book,” said Sully. Raman had the thing by then and was holding it over the hedge, and Naveen was telling him, calmly, what it had cost." },
    { t: 'p', text: "Rhett Strand had the top step and the new telephone. He had had Places for nine days. He had decided on the first of them that it was his, and had since put himself on the map at a dry cleaner’s, a Kroger, and the Monroe County clerk’s office, where he had no business. He held the phone up now, at arm’s length, and swung it slowly along the porch like a man with a Geiger counter. It stopped on the glider." },
    // E6 read (§1.5 #4): s5e6Gate. Rhett hands back what Wes gave him at the Congress gate. pass | plain | look.
    { t: 'if', cond: "f.s5e6Gate === 'pass'", then: [
      { t: 'p', text: "“Three-day pass got renewed, I see,” said Rhett. He did not look up from the screen. He said it mildly, to the telephone, in the voice he had for reading a seating chart, and his thumb went on working. “Hold still, darling. Strand is filing.”" }
    ], else: [
      { t: 'if', cond: "f.s5e6Gate === 'plain'", then: [
        { t: 'p', text: "“Your friend’s seat, darling,” said Rhett. He did not look up from the screen. He said it mildly, to the telephone, with the smallest weight on the one word and none at all on anything else he had been told at that gate, and his thumb went on working. “Hold still. Strand is filing.”" }
      ], else: [
        { t: 'p', text: "Rhett said nothing. He looked at Wes over the top of the telephone, steadily, as he had once been looked at himself at a gate in Chicago, and he went on looking while his thumb did the typing blind. He lasted the whole of it. Then he smiled, and looked down, and pressed one thing more." }
      ] }
    ] },
    { t: 'p', text: "Wes’s own phone moved against his leg a second later." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Rhett Strand · Places', items: [
      { from: 'Rhett Strand', text: "Rhett Strand is at Phi Lambda Nu, with Wes Kincaid.", time: 'Fri 9:02 PM' },
      { from: 'Rhett Strand', text: "the Desk’s porch. open for business.", time: 'Fri 9:02 PM' },
      { from: 'Drew Lindquist', text: "reserved seating", time: 'Fri 9:04 PM' }
    ] },
    { t: 'p', text: "There was a small map with a pin in it. The pin stood in North Jordan Avenue, about where his feet were. Drew had answered from four yards off, at the rail, without seeming to take his telephone out. A few of the others put a thumb on it. It was a porch joke, and it had been one since April, and every man who laughed knew whose chair stood folded at the end of the rail." },
    { t: 'p', text: "“Is the Desk—” said Altman." },
    { t: 'p', text: "“—open Saturdays,” said Faircloth." },
    { t: 'p', text: "“Strand does not publish hours. Strand publishes the porch.” Rhett put the telephone against his chest, like a man covering a receiver. “The Desk, gentlemen, was a summer thing. Strand filed that from the field, and stands by it. It is Strand’s further view that summer has two days left in it, and that a porch ought to be open when a season closes. In case anybody comes by to see it done.”" },
    { t: 'p', text: "“Three days,” said Teo, who had the ledger on his knee and was entering the cooler. “Classes are Monday.”" },
    { t: 'p', text: "“Strand does not count Sundays. Nothing has ever happened on one.”" },
    { t: 'p', text: "They looked at Wes then, six or seven of them, kindly, to see what he would do with it. It was the way they looked at a brother whose car had been filled with packing peanuts. He drank some of his Coke. Sully, on the rail, found a thing to study at the far end of the street, and went on studying it until they had all looked somewhere else." },
    { t: 'p', text: "Then, at fourteen past, somebody answered who was not on the porch." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Rhett Strand · Places', items: [
      { from: 'Kasia Kowalczyk', text: "THE DESK??", time: 'Fri 9:14 PM' }
    ] },
    { t: 'p', text: "Rhett had made a friend of her in a park three weeks ago, on the strength of forty-one photographs. He looked at the name for a moment. For once he did not have anything ready." },
    { t: 'set', fx: { flag: { s5PlacesCheckin: true, s5KasiaDesk: true, s5DrewReserved: true } } },
    { t: 'choice', id: 's5e07c13_untag', style: 'phone', app: 'fb', thread: 'Rhett Strand · Places', prompt: "*Rhett Strand is at Phi Lambda Nu, with Wes Kincaid.*", options: [
      { tag: 'Untag', text: "Take his name off it.", noSend: true,
        fx: { flag: { s5PlacesTagged: false }, log: "Fri Aug 27. Rhett checked me in on the porch. I took my name off it." },
        blocks: [
          { t: 'p', text: "There was a small gray word for it under his own name, and he pressed it. *With Wes Kincaid* went out of the line. The rest stayed where it was: Rhett, the house, the pin, the caption with the word in it, Drew, Kasia. He had taken one man off a porch. The porch was still there." },
          { t: 'p', text: "Rhett saw it go. “Mm,” he said, to nobody, and wrote nothing more." }
        ] },
      { tag: 'Leave', text: "Leave it.", noSend: true,
        fx: { flag: { s5PlacesTagged: true }, log: "Fri Aug 27. Rhett checked me in on the porch. I left my name on it." },
        blocks: [
          { t: 'p', text: "He left it. He was on the porch. A man could not very well object to being reported in a place where eleven people could see him sitting. He put the phone face down on the slat beside him, and his name stayed in the line, between the house and the caption with the word in it." },
          { t: 'p', text: "Rhett saw that nothing had happened. “Mm,” he said, to nobody, and wrote nothing more." }
        ] },
      { tag: 'Joke', text: "Leave it, and answer her: *it’s a chair*", sms: "it’s a chair", time: 'Fri 9:15 PM',
        fx: { flag: { s5PlacesTagged: true }, log: "Fri Aug 27. Rhett checked me in on the porch. I left my name on it and told Kasia the Desk was a chair." },
        blocks: [
          { t: 'p', text: "It was true. There was a chair. It stood folded at the end of the rail, and it had been called a good many things. He sent three words under his own name, in front of the house, and Kasia Kowalczyk liked them inside of the minute. He could not tell from a thumb whether she believed them." },
          { t: 'p', text: "Rhett read it and laughed down his nose. “The witness,” he said, “has identified the furniture.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'if', cond: "f.s5PlacesTagged", then: [
      { t: 'if', cond: "(s['wes.exposure'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
      { t: 'if', cond: "(s['reid.radar'] || 0) < 9", then: [ { t: 'set', fx: { stat: { 'reid.radar': 1 } } } ] }
    ] },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Rhett Strand · Places', items: [
      { from: 'Bernadette Travers', text: "Kasia. Call me.", time: 'Fri 9:16 PM' }
    ] },
    { t: 'p', text: "That was all of it. Bernadette Travers had spent a summer writing one word under other people’s pictures. Tonight she had written three, with two full stops, and they were not for the porch. Nobody on the porch answered Kasia’s question. A question like that could be let lie on Facebook, where things lay. It could not be explained there." },
    { t: 'p', text: "Drew Lindquist came along the rail with the work chart under his arm. He did not sit. He stood where the glider’s arm was and looked out at the street, and when he spoke it went no farther than the two of them. It was the president talking." },
    { t: 'p', text: "“It’s a porch joke,” said Drew. “It stays on the porch.”" },
    { t: 'p', text: "“It’s on a map.”" },
    { t: 'p', text: "“I know where it is. I’m telling you where it stays.” He looked along at the top step, where Rhett was showing Faircloth the clerk’s office. “I’ll talk to Strand. Not tonight. Tonight he’d enjoy it.” He tapped the chart twice on the glider’s arm and went back up the rail." },
    { t: 'if', cond: "(s['drew.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'drew.bond': 1 } } } ] },
    { t: 'p', text: "The Kindle came back over the hedge unharmed. The dock up the row had gone on to something else. Wes’s phone moved twice more before ten." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Briscoe 4', items: [
      { from: 'tanner', text: "4N-12 reunion when", time: 'Fri 9:31 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "u back?", time: 'Fri 9:40 PM' }
    ] },
    { t: 'p', text: "He answered neither one yet. Tanner was on the fourth floor of somewhere, with letters he could not wear this fall. Dani would have a price for the delay. They would both keep until morning." },
    { t: 'p', text: "He turned the phone dark and held it. In the spring Rhett had named this glider the Kappa seat, for a girl who sat on one half of it, and then had given her a chair of her own instead. Wes was on his half. The other half moved when he moved, as it was built to. There was nobody on it." }
  ],
  next: 'on_top'
});
