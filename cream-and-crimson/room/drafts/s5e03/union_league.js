// S5E03 union_league — [EXTERIOR] [S] — Thu Jun 10, 2010, 12:40 PM CDT. The Union League Club, Chicago. No Wes. Group E. Cap 300.
// Seen as a waiter would see it. Graham narrates lunch; Big Tom lets him ("boss" to the waiter; "Counselor" to Graham: his coinages).
// Big Tom has extended something (never said what) "until the children are settled." Graham: generous. Big Tom: patient, which is cheaper.
// One clause: the firm is pleased with Graham's daughter; Big Tom had heard. No handshake.
// NEVER: what is extended; an amount; Pilsen; any interior; Reid's or Caroline's names (neither used); Wes's name.
// Flag: s5BigTomExtends [S].
PART('union_league', {
  title: "Patient",
  location: "Chicago · the Union League Club",
  time: 'Thu Jun 10, 2010 · 12:40 PM CDT',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The window table on the second floor was set for two at half past twelve, and by twenty to one both men were in it, and the waiter, who had worked that room eleven years, knew them both by the way they took a menu. The one in tweed read it aloud. The big one never opened his." },
    { t: 'p', text: "Half the room had a red tie on. The city had said that morning that it would be tomorrow, and nobody downtown expected to do much work on a Friday that had the Cup in it." },
    { t: 'p', text: "The tweed one talked through the soup. He talked about the soup. He talked about the Hawks and about a man at his club in Lake Forest and about the bond market as though it were a horse he had once owned. The big one ate, and listened, and called the waiter *boss,* and once laughed with his whole chest, so that two tables turned round and, seeing who it was, turned back. He was the kind of man a room checks on and then leaves alone." },
    { t: 'p', text: "Over the coffee the big one said something short, and the waiter, setting down the cream, heard the end of it." },
    { t: 'p', text: "“—until the children are settled.”" },
    { t: 'p', text: "“That’s generous, Tom.”" },
    { t: 'p', text: "“It’s patient.” The big man stirred his coffee, though he had put nothing in it. “Patient’s cheaper, Counselor.”" },
    { t: 'p', text: "The tweed one said the firm was very pleased with his daughter. The big one said he had heard." },
    { t: 'p', text: "They went down the stairs together and out onto Jackson into the heat, and did not shake hands at the door. They had known each other too long for that. The waiter cleared the cups. One was full." },
    { t: 'set', fx: { flag: { s5BigTomExtends: true } } }
  ],
  next: 'north'
});
