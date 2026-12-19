// S6E12 blue_box — "The Blue Box" — COLD OPEN (Group C). sc 1, target ~700.
// FRI Nov 5, 2010, 8:50-9:05 AM. North Jordan Avenue, the blue mailbox; the visitor lot.
// Beats 1-2 are the episode's ONE SEALED PLANT (§14.1), written EXACTLY and EXTERIOR: Caroline mails a postcard, picture side in;
//   Nora, parking, sees a girl in a good coat mail a postcard from behind at sixty yards and thinks nothing of it. Never explained;
//   never referred to again in E12; Wes never sees the box; nothing on either side of the card; Caroline does not look up.
// Nora is 17: a sister's school visit. The words "official visit" are in nobody's mouth.
// m1 s6e12m1_lot (both | park) -> s6e12Lot. Reads E11 m14 (s6e11Nora = film): "You said bring two. You said film." Fixed: s6PostcardNov5.
PART('blue_box', {
  title: "The Blue Box",
  location: "North Jordan Avenue",
  time: 'Fri Nov 5, 2010 · 8:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "North Jordan Avenue · 8:50 AM" },
    { t: 'p', text: "At ten minutes to nine on a Friday in November, North Jordan Avenue was bright and cold and almost empty. On the corner stood a blue mailbox, the old kind, with a rounded top and a door that pulled down on a hinge." },
    { t: 'p', text: "Caroline Whitlock came up the sidewalk with her coat buttoned to the throat. She had a stack of IDS proofs under one arm, squared and held with a rubber band. In her other hand she had a postcard. She carried it with the picture side turned in, flat against her glove." },
    { t: 'p', text: "She stopped at the box. She turned the card over once and read the address side, the way she read a headline before she let it go. Then she pulled the door down, put the postcard in, and let the door fall shut." },
    { t: 'p', text: "She pulled it down again a few inches and looked inside. The chute was empty. She let it close." },
    { t: 'p', text: "She went south, toward Ernie Pyle, at her ordinary pace. She did not look back at the box, or across the street." },
    { t: 'set', fx: { flag: { s6PostcardNov5: true } } },
    { t: 'p', text: "Across the street a gray Honda Odyssey, with a Carmel Greyhounds parking tag swinging from the mirror, was backing into a space in the visitor lot. It went in crooked. It pulled out, and went in again, crooked the other way." },
    { t: 'p', text: "The driver was seventeen. She wore an army jacket and kept both hands on the wheel, because the van was her mother’s. A man with a coffee crossed behind her and she waited for him. Through the windshield, while she waited, she saw a girl in a good coat at the mailbox on the corner. She saw her from behind and from sixty yards off: a postcard, a little door, a girl walking away." },
    { t: 'p', text: "She thought nothing of it. She put the van in drive, pulled forward, cut the wheel, and backed in a third time. It was straight." },
    { t: 'card', kind: 'time', text: "9:00 AM · the visitor lot" },
    { t: 'p', text: "Wes came across the lot at nine o’clock by the Hamilton. He had been told by text, at two minutes past eleven the night before, that late was not a time, apparently. He did not intend to be told twice." },
    { t: 'p', text: "Nora got out of their mother’s van as if she had been getting out of it for years. The Pentax was already on her right hand, the strap wound twice around her wrist. The Nikon rode in the bag on her shoulder. In her other hand she held Ellen’s steel travel mug, with the lid on tight." },
    { t: 'p', text: "She had driven sixty miles by herself, for the first time in her life. He could see it on her. He could also see that she would like that not to be mentioned by anyone, ever, starting now." },
    { t: 'choice', id: 's6e12m1_lot', style: 'dialogue', prompt: "Your sister, out of your mother’s van, alone for the first time on that road. Not that.", options: [
      { tag: 'Cameras', text: "“You brought both.”",
        fx: { flag: { s6e12Lot: 'both' }, log: "Fri Nov 5, the visitor lot. Nora drove down alone with two cameras. I noticed the cameras." },
        blocks: [
          { t: 'p', text: "“You brought both,” he said." },
          { t: 'p', text: "“Obviously.” She looked at him as though he had told her the sky was up. But her shoulders came down an inch. He had picked the right thing to notice, and she knew that he had picked it." }
        ] },
      { tag: 'Parking', text: "“You parked it straight.”",
        fx: { flag: { s6e12Lot: 'park' }, log: "Fri Nov 5, the visitor lot. Nora drove down alone. I told her she'd parked it straight." },
        blocks: [
          { t: 'p', text: "“You parked it straight,” he said." },
          { t: 'p', text: "Nora glanced back at the van, as if it might be listening. “It took three tries.” She lowered her voice, though there was nobody in the lot. “Don’t tell Mom it took three.”" },
          { t: 'p', text: "“I didn’t see any tries.”" },
          { t: 'p', text: "“Good.”" }
        ] }
    ] },
    { t: 'p', text: "She lifted her right wrist an inch, with the Pentax hanging off it, and then the bag an inch. She was reading his text back to him, item by item, as their mother read back a permission slip." },
    { t: 'p', text: "“You said bring two,” she said. She patted the side pocket of the bag, which was square with little boxes. “You said film.”" },
    { t: 'p', text: "He had said film. What he had not said was that the film was his end of it. There were three rolls of Tri-X in the inside pocket of his jacket, in the paper bag from the store. She would get them tomorrow. She would pretend they were not a present, and he would let her." },
    { t: 'p', text: "“Good,” he said. “Admissions is this way.”" },
    { t: 'p', text: "She locked the van with the key and then checked the handle, twice, which was also their mother. They walked up the block together in the cold, with the sun low and white on the limestone." },
    { t: 'p', text: "Nora carried the Pentax at her hip the whole way and did not lift it once. She did not shoot the trees, or a boy on a skateboard with a tuba case, who was asking for it." },
    { t: 'p', text: "Wes knew what that meant. In June she had shot everything on this campus as if none of it were hers. Today she was deciding whether the place deserved a frame." }
  ],
  next: 'darkroom'
});
