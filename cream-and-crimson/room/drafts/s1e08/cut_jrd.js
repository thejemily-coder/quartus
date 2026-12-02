PART('cut_jrd', {
  title: "Principal Office",
  location: "Read Center · the second-floor lounge",
  time: 'Sun Nov 8, 2009 · 10:40 PM',
  pov: 'caroline',
  heat: 0,
  blocks: [
    { t: 'p', text: "The show about advertising men was ending its season on the lounge television. Eight days ago she had gone down Kirkwood as the wife from it, in white gloves, on the husband’s arm. Tonight she had the far cushion and a laptop, and she had not looked up since the opening titles." },
    { t: 'p', text: "Whitney Blanton had the good end of the couch and was watching closely enough for two." },
    { t: 'p', text: "The Indiana Secretary of State kept a business search: a gray form with one box in it. The name had come off an assignment recorded at the county in October. Nobody had needed to tell her, and nobody had." },
    { t: 'p', text: "*JRD HOLDINGS LLC.* Formed October 2009. The registered agent was a lawyer on the courthouse square. She had never heard of him. That was the service he sold." },
    { t: 'p', text: "Under him was a line the form was required to have. *Principal office address.*" },
    { t: 'p', text: "It was a suite number, on a street in Winnetka, Illinois." },
    { t: 'p', text: "She did not read to the end of it. She had written that address on a cream envelope, with a fountain pen, every December since she was twelve. It came off her mother’s list. It went in her best hand, under a name." },
    { t: 'p', text: "She took the elastic off the black notebook and turned back to a Tuesday in October. Two names were there, and two times, copied from a sheet of paper she had then given back. She wrote the address under them. She did not look at the screen to do it." },
    { t: 'p', text: "A page from a binder. A lot with a porch on it. A note on a house. She had followed each one separately, the way you are supposed to, and each had walked her to one family. She knew what their doorbell sounded like." },
    { t: 'if', cond: "f.ledger === 'held'", then: [
      { t: 'p', text: "One new message was in her inbox, dated Friday, from a university office, answering a request she had filed in October. *No responsive record located (guest log, Oct. 8–9, p. 41).* She worked out who had known since Monday. On Tuesday he had sat across a table from her and done a problem about a flood. He had gotten it right." },
      { t: 'set', fx: { stat: { 'caroline.trust': -1 }, flag: { carolineKnowsGone: true } } }
    ] },
    { t: 'p', text: "She told no one. It was not ready. A search result is not a source; it is a place to start asking. That was the reason, and it was a good one, and she noticed that she had needed it to be." },
    { t: 'p', text: "During a commercial Whitney looked down the couch. A laptop was open to something gray and official, and a girl was copying out of it. Only she was not copying. Her eyes stayed on the page, and the pen went across in three short lines, the way a hand goes on an address it has written before." },
    { t: 'card', kind: 'location', text: "Upstairs · the other wing" },
    { t: 'p', text: "*Sun 11/8. Saab in 6:40 w/ roommate. Dust to the windows. Not Chicago. Not Zeta. (Sat tailgate: R. alone, with his father’s bank.)*" },
    { t: 'p', text: "Whitney had been at that tailgate. He had stood under a tent with four men in quarter-zips and nobody on his arm. She had brought him a plate and been kind to him. That was all she had done." },
    { t: 'p', text: "Under it she added: *Writes an address w/o looking.* She did not know whose. She put the pad away. A thing you had told was a thing you had spent." },
    { t: 'card', kind: 'time', text: "11:57 PM" },
    { t: 'p', text: "The lounge had emptied. The television was selling a truck to nobody. The laptop was still open on her knees, with the address on it." },
    { t: 'p', text: "At half past four that morning she had said she could not say these words. She could type them. Typing them had never been the difficulty. *The desk is closed.* She sent it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', quiet: true, items: [
      { from: 'CORRECTIONS DESK', text: "The desk is closed.", time: 'Sun 11:57 PM' }
    ] },
    { t: 'p', text: "It was accurate. For the first time, it was also holding something." },
    { t: 'set', fx: { flag: { jrdTraced: true, whitneySawAddress: true } } }
  ],
  next: 'tag_bench'
});
