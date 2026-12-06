// S3E04 tag_scarf — "A Friday". Group D (Opus). Tag · cutaway · exterior only, camera only, no interior, no dialogue. heat 0.
// New fact: Strickland has matched the scarf to a name. Flag scarfMatched. No stat (the tag is a fact, not a point).
// The clipboard line is verbatim from S3E02's tag. He writes "Arnett, Kelsey." He does NOT turn to Monday (Mon. H's girl out 1:41 is E7's).
// Reid is not in the room. The wall's three words are Reid's "you sly dog." The end summary is spoiler-free.
PART('tag_scarf', {
  title: "A Friday",
  location: "The Zeta Chi house, North Jordan Avenue · the trophy room",
  time: 'Mon Feb 1, 2010 · 12:40 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "Monday, 12:40 AM" },
    { t: 'p', text: "A long table under glass cases, from the end of it. Cups and plates and a crowned boar in bronze, lit from above. One lamp on, and a laptop open, and a man in a fleece with a flag pin on it, alone, sitting very straight." },
    { t: 'p', text: "The laptop had a blue page up. A wall. At the top of it a line in the usual gray: a name, *is in a relationship with,* another name. Beside the second name, small, a thumbnail of a girl in a yellow scarf, laughing at whoever was holding the camera. Under the line, three words in lower case, from his own social chair:" },
    { t: 'beat', text: "*you sly dog.*" },
    { t: 'p', text: "Garrett Strickland looked at it for as long as it took. He did not lean in. He did not smile." },
    { t: 'p', text: "He reached along the table without looking and drew a clipboard to him across the wood. He lifted the door list off the top of it and turned the ruled sheets back, one at a time, past dates, to a Friday. A line in a pledge’s square capitals, small:" },
    { t: 'beat', text: "*Fri. LN exch. w/ ADT. K. on walk w/ blonde, yellow scarf. 12:02.*" },
    { t: 'p', text: "He uncapped a pen. Beside the line, in a different hand, smaller still, he wrote two words." },
    { t: 'beat', text: "*Arnett, Kelsey.*" },
    { t: 'p', text: "He capped the pen and laid it parallel to the clipboard. The next sheet stood a little proud of the rest, at the corner. He did not turn on to the Monday. He let the door list fall back over the page, and closed the laptop, and the room was lit only from the cases." },
    { t: 'set', fx: { flag: { scarfMatched: true } } },
    { t: 'card', kind: 'act', text: "END OF EPISODE FOUR. Next: “Worth It.”" },
    { t: 'end', summary: "Monday a room with the lights on, and one question. Tuesday a sentence finished on the day she said it would be. The desk filed a statement. Cole Mahler was asked standing up. Thursday a book was signed, and you told her who was behind the desk. Friday a pair of scissors. The weekend, a phone bank and an N that leans. Sunday it went on a wall." }
  ]
});
