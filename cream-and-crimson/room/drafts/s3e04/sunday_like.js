// S3E04 sunday_like — TIER-1 (W/C). Call #21, seven minutes by her count (6:55 on the card). calls.count 20 -> 21 (exactly 21 on every road).
// The retrospect paragraph holds calls #17-#20 (Wed 6:10 PM, five; Thu-night 12:15 AM, seven; Fri 11:30 PM, eight; Sat near midnight, six);
// their +1s are set in lounge_union, signout_walk and bank_saturday (two there). No flags. No Caroline meter moves.
// She gives no reason that names a house rule; nothing about Reid's reading; no birthday; surnames.
PART('sunday_like', {
  title: "A Public Act",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Mon Feb 1, 2010 · 12:10 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step by six minutes past twelve, without a book. The fire door shut behind him on its arm. Through it he could still hear somebody’s laptop in the lounge, playing a thing with a laugh track to nobody." },
    { t: 'p', text: "It had rung every night that week. Wednesday at ten past six, five minutes, before a president. Thursday at a quarter past twelve, seven, with an alumnae tea still on her hands: “It is told it pours well. It poured.” Friday at half past eleven, eight, when he had reported a haircut and she had said, “Then the source has been vetted. The desk knows a vetting. They begin with tea and end with scissors.” Saturday near midnight, six, from a house where forty men had gone silent at once, “and the desk timed it: four seconds, which for that house is a retreat.” He had not set out to keep the times. He had them anyway, like innings." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '12:10 AM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk has seven minutes and has put the duster down.”" },
    { t: 'p', text: "“It’s Monday.”" },
    { t: 'p', text: "“It is entered as Sunday’s. The desk has not slept on Monday and does not recognize it.” Her stair light must have gone; he heard a sleeve, and then her voice from a little higher. “Item. The desk has liked a thing in public. At four minutes past twelve, on Miss Arnett’s wall, where it is a friend. It notes that it is not one on the source’s, and that this is by design and not by oversight.”" },
    { t: 'p', text: "“Whose design?”" },
    { t: 'p', text: "“The desk’s. The design has an expiry. The desk will say when.”" },
    { t: 'p', text: "He let it stand. She had given him dates before, and had kept every one. He supposed she had her reasons for what went on a wall. Most people did." },
    { t: 'p', text: "“Mr. Halloran has written on a wall,” she said. “He was very pleased with the phrase. He has used it at two dinners.”" },
    { t: 'p', text: "“I saw it.”" },
    { t: 'p', text: "“Everyone has. That is what a wall is for. The source had corrections.”" },
    { t: 'p', text: "“Three. The house owed six thousand four hundred and ten dollars by the thirty-first. It’s cured. To the dollar.”" },
    { t: 'p', text: "“To the dollar. The desk has sat through a great many treasurers and has not once heard that said and meant. Entered, with something like awe.”" },
    { t: 'p', text: "“The N over our door leans. About a degree. A man in Fort Wayne carved it in 1962. He told me on the telephone where to look.”" },
    { t: 'p', text: "“Then it has been wrong since 1962 and nobody has issued a correction. The desk admires the restraint.”" },
    { t: 'p', text: "He laughed. He had walked under that letter since August." },
    { t: 'p', text: "“And I told my mother. I said I was seeing somebody, and she said, ‘A Kelsey?’”" },
    { t: 'p', text: "“She had it already.”" },
    { t: 'p', text: "“My brother wrote it on his arm a week ago. He spelled it wrong.”" },
    { t: 'p', text: "“Then your mother read a forearm, said nothing, and held it seven days for a second source.” There was a pause, and he could hear her being pleased. “The desk would hire her. It could not afford her.”" },
    { t: 'p', text: "“She wants notice. Before a Sunday.”" },
    { t: 'p', text: "“So she should. Give it in writing.” The radiator knocked on her side, twice. “The file on Arnett comma Kelsey has four lines. The desk mentions it so that the source need not wonder.”" },
    { t: 'p', text: "There had been three things in it on the twenty-third. She had read them out to him, and shut it so that he could hear." },
    { t: 'p', text: "“What are they?”" },
    { t: 'p', text: "“It is a file, Kincaid.”" },
    { t: 'p', text: "“The desk read it to me once.”" },
    { t: 'p', text: "“The desk was opening it. One reads a file aloud when it is opened. After that one keeps it.” A coat moved. “That is seven. Good night, Kincaid.”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*6:55*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Call twenty-one." } },
    { t: 'p', text: "He sat a minute. Upstairs there was a blue page with fifty-some names under it, and one of them had got there by way of somebody else’s wall, at four minutes past twelve, on purpose. He thought it was a decent thing for a friend to have done. She kept a file on his girlfriend and would not read it to him, and he thought that was decent too." },
    { t: 'p', text: "The penny was heads up." }
  ],
  next: 'tag_scarf'
});
