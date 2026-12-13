// S5E05 state_line — "State Line" — TIER-1. Sun Jul 25, 2010. The Skyway and the Indiana line ~6:15 PM CDT; I-65; Remington; Carmel.
// TIME ZONES (ruling 16): Lake County and Jasper County IN (the Skyway, Gary, the Remington exit) keep CENTRAL time, so phone stamps
//   are CDT until Carmel. Tack (Clarksville, Central) rings at 7:30 EDT = 6:30 CDT. Lincoln rings at 9:00 PM EDT (he keeps Eastern; the
//   phone shows 8:00 PM); voicemail stamped 8:04 PM; "It is nine-oh-four" is Lincoln's clock. Pump at Remington ~8:10 PM CDT; Carmel
//   ~10:55 PM EDT. (The sheet's "Remington ~9:20 PM EDT" is the same moment in Eastern terms: Remington is on Central time.)
// E5 READ s5e5Laps === 'road' (lap_by_lap c12): his reply to Doug sent from the Skyway toll plaza. One if-block.
// c13 * s5e05c13_line (tack | twelve | name) -> s5e5StateLine. One sentence aloud to the windshield. 'name' is NOT counted in his
//   "Caroline" tally (nobody hears it); continuity editor logs it separately. 'tack' = Tack's sentence from the porch, the core clause.
// Tack (DECISIONS F3): "Sunday, Catcher." / "Sunday." / "Report." / Wes reports that he TOLD her what Tack said, in Tack's words, and
//   PROMISED to ask when they are back in Bloomington, not before, and that she never has to answer. Her reply ("In Bloomington.") he
//   KEEPS, on Tack's screen-door terms (tacks_porch: "Whatever she says back, you keep. That's hers."). A silence the length of an overpass. Tack, verbatim, all of it: "That'll do." Rare approval; he hangs up. ("You will." is CUT.)
//   LEDGER: Tack now knows of the promise only (not her reply, the bed, the hour or anything else). s5e5TackSundays (boolean).
// Lincoln voicemail, verbatim: "Kincaid. It is nine-oh-four on a Sunday. I am entering an absence without notice, which is your first.
//   I do not hold grudges. I hold minutes." Knowledge: Lincoln's own rule is NOTES by telephone, minutes from August (S5E01; E4's
//   installment-5 text); the narration reads "I hold minutes" as this one being held for August.
// E4 READ R13 (s5e4Drawer: open | phone | cup; REAL = open), the last clause, ONE if-chain. NOTE: in s5e04.js the 'cup' option is the Stanley
//   Cup ("Forty-nine years between Cups. I can wait till August."), not a coffee cup; written to the page as printed.
// m13 s5e05m13_minutes (now | text | monday) -> s5e5Lincoln; lincoln.bond +1 on 'now' (guarded at 30). s5LincolnMissed 1.
// The hall lamp; the envelope squared under it (hm seam); he does not look at it.
// NEVER: "Noted."; "I hear a city."; Wes noticing the bill; a call to Caroline tonight; "Not yet."; "I didn't ask her anything." as the
//   report; "You will."; where or when in the night the promise was made, to Tack.
// Flags: s5e5StateLine, s5e5Lincoln, s5LincolnMissed, s5e5TackSundays.
PART('state_line', {
  title: "State Line",
  location: "The Chicago Skyway; I-65 south; Carmel",
  time: 'Sun Jul 25, 2010 · 6:15 PM CDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "The Skyway went up over the South Side like a ramp built for jumping it. From the top he could see the whole of what the water had done, and none of it showed: a flat brown country of roofs and yards and curbs with something on every curb, all of it drying in the six o’clock sun as if nothing had happened to anybody. Then the mills came up on the left, rust and steam and flame at the top of a stack, and the refinery beyond them, silver, the size of a town." },
    // E5 READ: s5e5Laps 'road' (lap_by_lap c12): the answer from the road.
    { t: 'if', cond: "f.s5e5Laps === 'road'", then: [
      { t: 'p', text: "At the toll plaza, in the line of cars, with the window down and his change in his hand, he picked the phone up off the seat and typed with his thumb." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
        { from: 'wes', text: "lambda copies. only a three hour delay this time. every lap", time: 'Sun 6:19 PM' }
      ] },
      { t: 'p', text: "The car behind him tapped its horn. He paid the man." }
    ] },
    { t: 'p', text: "The road came down off the bridge, and the sign went by on a gantry, green and plain: the state line. Nobody had ever painted a line. There was the same road on both sides of it, and the same mills, and a hawk sitting on a light pole that did not care which state it was in." },
    { t: 'p', text: "He said something out loud, to nobody." },
    { t: 'choice', id: 's5e05c13_line', style: 'dialogue', prompt: "*The Indiana line. One sentence, out loud, to the windshield.*", options: [
      { tag: 'Tack', text: "Tack’s sentence.",
        fx: { flag: { s5e5StateLine: 'tack' }, log: "Sun Jul 25, the state line. I said Tack's sentence out loud to the windshield." },
        blocks: [
          { t: 'p', text: "“A man who don’t ask ain’t patient,” he told the windshield, in Tack’s voice and then, when it did not sound like anything in Tack’s voice, in his own. It was the second time that weekend he had said it out loud. It was a good deal easier to a windshield." }
        ] },
      { tag: 'Count', text: "“Twelve days.”",
        fx: { flag: { s5e5StateLine: 'twelve' }, log: "Sun Jul 25, the state line. I said \"Twelve days\" out loud to the windshield." },
        blocks: [
          { t: 'p', text: "“Twelve days,” he told the windshield. It sounded less like a festival in his mouth than in hers. It sounded like a count, which was the only thing he had ever been any good at." }
        ] },
      { tag: 'Her name', text: "Her name, once, to nobody.",
        fx: { flag: { s5e5StateLine: 'name' }, log: "Sun Jul 25, the state line. I said her name out loud, once, to nobody." },
        blocks: [
          { t: 'p', text: "“Caroline,” he told the windshield." },
          { t: 'p', text: "The last time he had said it, it had been heard from an inch away, and answered. Nobody heard it now. That was the point of saying it there. It went out the open window at sixty-five miles an hour and over the median and into Indiana, and he felt better and worse, both, the way you feel after you set down a thing you have been carrying and find your arms don’t know what to do." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "6:30 PM CDT · I-65 south" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 6:30 PM' }
    ] },
    { t: 'p', text: "He put it on speaker in the cup holder." },
    { t: 'p', text: "“Sunday, Catcher.”" },
    { t: 'p', text: "“Sunday.”" },
    { t: 'p', text: "“Report.”" },
    { t: 'p', text: "He watched the road a while. There was no way to put it but the way it was." },
    { t: 'p', text: "“I told her what you said. Your words; I didn’t dress it up. Then I told her I’d ask when we’re back in Bloomington, and not before. I said she doesn’t ever have to answer. I said she ought to know she’s got the choice of not carrying it by herself.”" },
    { t: 'p', text: "Tack did not say anything. Wes passed a camper with Ohio plates." },
    { t: 'p', text: "What she had said back he kept. Tack had told him at the screen door that it was hers, and it was two words long, and she had said them the way she put a date in her planner, in ink." },
    { t: 'p', text: "There was a silence on the line the length of an overpass. He drove under the overpass while it lasted, and out the other side, into the light." },
    { t: 'p', text: "“That’ll do,” said Tack." },
    { t: 'p', text: "He hung up. That was all of it. It was the shortest Sunday they had had all summer. It was also the best one. Tack did not grade on effort, and he did not say that a thing would do unless it would. Wes drove the next forty miles with Tack’s two words sitting in the passenger seat, where she had sat on Saturday with her notebook shut on her knee." },
    { t: 'set', fx: { flag: { s5e5TackSundays: true } } },
    { t: 'p', text: "At eight, past Rensselaer, with the corn on both sides gone gold and long-shadowed, the phone lit up again. The lane closures at Lowell had cost him most of an hour. He was doing seventy between two trucks, and he let it ring. The screen said 8:00. Lincoln kept Eastern time, as he kept everything, and in Bloomington it was nine on a Sunday, to the minute." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Lincoln', items: [
      { from: 'Lincoln', text: "Lincoln · missed call", time: 'Sun 8:00 PM' },
      { from: 'Lincoln', text: "Lincoln · voicemail (0:31)", time: 'Sun 8:04 PM' }
    ] },
    { t: 'card', kind: 'time', text: "8:10 PM CDT · the Remington exit" },
    { t: 'p', text: "He listened to it at the pump at Remington, under the turbines, where he had stopped once before in June on the way home from the same city, with the nozzle ticking in the tank and the bugs going at the lights." },
    { t: 'p', text: "“Kincaid. It is nine-oh-four on a Sunday. I am entering an absence without notice, which is your first. I do not hold grudges. I hold minutes.”" },
    { t: 'p', text: "There were no minutes till August. Lincoln had said so himself, in capitals. Wes understood that this one was being held for them." },
    // E4 READ R13 (s5e4Drawer): the last clause of Lincoln's voicemail. One if-chain; all three options written.
    { t: 'if', cond: "f.s5e4Drawer === 'open'", then: [
      { t: 'p', text: "A pause, with a pencil in it. “The drawer you opened remains open. I am told that is how drawers work.” Click." }
    ], else: [
      { t: 'if', cond: "f.s5e4Drawer === 'phone'", then: [
        { t: 'p', text: "A pause, with a pencil in it. “The matter you declined to discuss by telephone is being discussed, by telephone, with your voicemail. It is not a satisfactory colleague.” Click." }
      ], else: [
        { t: 'p', text: "A pause, with a pencil in it. “You told me forty-nine years between Cups, and that you could wait until August. I find that I can also wait until August. Not one day after.” Click." }
      ] }
    ] },
    { t: 'set', fx: { flag: { s5LincolnMissed: 1 } } },
    { t: 'choice', id: 's5e05m13_minutes', style: 'action', prompt: "*An absence, entered. Installment six is due on the first.*", options: [
      { tag: 'Now', text: "Ring him back from the pump.",
        fx: { flag: { s5e5Lincoln: 'now' }, log: "Sun Jul 25, the pump at Remington. I missed Lincoln's Sunday call driving home. I rang him back from the pump." },
        blocks: [
          { t: 'p', text: "He rang back with the nozzle still in the tank. Lincoln picked up on the first ring and said nothing, which was how he said hello." },
          { t: 'p', text: "“I was doing seventy between two trucks.”" },
          { t: 'p', text: "“Then you were correct not to answer, and incorrect to be there at nine.” A pencil moved. “The absence is amended to a lateness. A lateness is a lesser thing. Installment six falls due on the first. Drive with both hands.”" },
          { t: 'if', cond: "s['lincoln.bond'] < 30", then: [ { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } } ] }
        ] },
      { tag: 'Text', text: "Text: *absence acknowledged. sunday.*",
        fx: { flag: { s5e5Lincoln: 'text' }, log: "Sun Jul 25, the pump at Remington. I missed Lincoln's Sunday call driving home. I texted that the absence was acknowledged." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Lincoln', items: [
            { from: 'wes', text: "absence acknowledged. sunday.", time: 'Sun 8:12 PM' },
            { from: 'Lincoln', text: "ACKNOWLEDGMENT RECEIVED. THE ABSENCE STANDS. INSTALLMENT 6 DUE 8/1.", time: 'Sun 8:13 PM' }
          ] }
        ] },
      { tag: 'Monday', text: "Let it stand till Monday.",
        fx: { flag: { s5e5Lincoln: 'monday' }, log: "Sun Jul 25, the pump at Remington. I missed Lincoln's Sunday call driving home. I let it stand till Monday." },
        blocks: [
          { t: 'p', text: "He put the phone in his pocket. Monday. Lincoln would rather have it right on Monday than wrong at a gas pump, and he would enter that too." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:55 PM EDT · Carmel" },
    { t: 'p', text: "The house was dark but for the lamp in the front hall, which his mother left on for whoever was last, and he was last. He came in quietly with the bag on his shoulder, and took his boots off on the mat, out of habit." },
    { t: 'p', text: "There was mail on the hall table, under the lamp. An envelope was squared under it, edge to the edge of the table, the way envelopes were always squared there. He did not look at it. It was always there; there was always one. He went up the stairs in his socks with the city still in his ears, and set the alarm for five." }
  ],
  next: 'rained'
});
