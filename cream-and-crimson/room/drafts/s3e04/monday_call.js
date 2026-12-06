// S3E04 monday_call — TIER-1 (W/C). Call #15, nine minutes by her count (8:51 on the card). calls.count 14 -> 15.
// Reads room25 (plain | counsel | watch; plain is the fallback). No new flags. No Caroline meter moves.
// Surnames; she does not ask after Kelsey; he does not say Kelsey may come Tuesday (he does not know it).
PART('monday_call', {
  title: "Nine Minutes and a Silver Service",
  location: "Briscoe Quad, the north stairs · Read Center, the east stair (heard)",
  time: 'Mon Jan 25, 2010 · 11:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step by ten past eleven, with the penny by his heel. The shirt was upstairs on a hanger, ironed, with nothing left to do. He had answered one question at half past ten that morning. Nobody since had asked him what he said." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:20 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The desk has nine minutes and a silver service.”" },
    { t: 'p', text: "“A what?”" },
    { t: 'p', text: "“A pot for tea, a pot for coffee, a tray, two pairs of tongs, and a thing with a hinge that nobody in the house can name. There is a tea on Thursday, for the alumnae, and the desk has been set to polish. It is told it polishes well. You see the difficulty.”" },
    { t: 'p', text: "“They’ll want it polished again.”" },
    { t: 'p', text: "“They will want it polished until the desk is an alumna. It has brought the cream jug home in a sock.” He could hear the cloth, a small dry squeak, and under it the radiator on her stair. “That light has gone out twice. I have been signalling it with a jug.”" },
    { t: 'p', text: "He laughed. It went up the well ahead of him." },
    { t: 'p', text: "“A man came from Columbus today with a binder,” she said. “The desk is told he belted it into a car.”" },
    { t: 'p', text: "“Who told the desk?”" },
    { t: 'p', text: "“A boy on a porch with a highlighter wrote down a rental. He writes down a great deal. I am shown it at dinner as though it were his needlepoint.”" },
    { t: 'p', text: "“He did belt it. Passenger side.”" },
    { t: 'p', text: "“Then the boy is accurate, and the desk will say that for him and no more. The room, Kincaid.”" },
    { t: 'if', cond: "f.room25 === 'watch'", then: [
      { t: 'p', text: "“I told them about the watch.”" },
      { t: 'p', text: "The cloth stopped. It was a beat, and he could hear all of it." },
      { t: 'p', text: "“To three strangers.”" },
      { t: 'p', text: "“Two sentences.”" },
      { t: 'p', text: "“The desk had it in rather more, and was not a stranger.” The cloth started again. She went on lightly, as if she were turning a thing over to look for the hallmark. “It is checking whether it minds. It does not. Enter that it checked.”" },
      { t: 'p', text: "“Entered.”" }
    ], else: [
      { t: 'if', cond: "f.room25 === 'counsel'", then: [
        { t: 'p', text: "“I gave them the letter again.”" },
        { t: 'p', text: "“Four sentences. And did they want a fifth?”" },
        { t: 'p', text: "“He said he’d hoped for one.”" },
        { t: 'p', text: "“People do. Do not write it for them.”" },
        { t: 'p', text: "He had said nearly that to Ohio, in her words, at a quarter to eleven. He did not report it. She would have wanted a royalty." }
      ], else: [
        { t: 'p', text: "“They asked if I was a risk. I said no, and that I’d know first.”" },
        { t: 'p', text: "“Would you.”" },
        { t: 'p', text: "“Yes.”" },
        { t: 'p', text: "“Entered without amendment.”" },
        { t: 'p', text: "She had not made it a question, and he had not answered it like one. The cloth went round the jug." }
      ] }
    ] },
    { t: 'p', text: "“He said he had twelve minutes and meant to use nine.”" },
    { t: 'p', text: "“Then Columbus and the desk keep the same hours. I should not like that to get about the house.” A step scraped. “And the ruling?”" },
    { t: 'p', text: "“There isn’t one. They’ll write. I asked on the porch whether it had gone well or badly, and he said, ‘It’s usually both.’”" },
    { t: 'p', text: "“That is Mr. Ambrose. He ought to be paid by the word; he would be very rich or very poor.”" },
    { t: 'p', text: "“Which?”" },
    { t: 'p', text: "“The desk has not ruled. It is usually both.”" },
    { t: 'p', text: "He laughed again, and this time she let a second go by for it, which was as near as the desk came to taking a bow." },
    { t: 'p', text: "“Session Three stands,” she said. “Tuesday, at nine. The altos have their Tuesdays back, and the desk means to spend one before the house notices it is gone.”" },
    { t: 'p', text: "“The quorum’s got a new folder. It says ‘Restored.’”" },
    { t: 'p', text: "“Of course it does. He will have wanted ‘Reinstated’ and thought better of it.” The jug was set down on concrete, carefully, with a small round sound. “The desk will bring four notes and a handbook. Bring your hill.”" },
    { t: 'p', text: "“It’s a river now. The hill was last week.”" },
    { t: 'p', text: "“Then bring the river. That is nine. Good night, Kincaid.”" },
    { t: 'p', text: "He turned his wrist over. It was not nine. She rounded up; she always had." },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'p', text: "The clasp clicked, and the line went." },
    { t: 'beat', text: "*8:51*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Call fifteen." } },
    { t: 'p', text: "He stayed where he was for a minute. All day people had asked him whether the room went well, and he had said “Fine,” which was true and no use to anyone. She had asked for it as a filing, and he had found that he had one. The penny was heads up. He left it so." }
  ],
  next: 'dani_tuesday3'
});
