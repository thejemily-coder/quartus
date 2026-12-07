// S3E09 cold_open — "Monday". Group C (Opus; tier-1 care). heat 0. No meter moves.
// Mon Feb 22, 7:40 AM. Teter front desk (Shayna Briggs†, organic chemistry): a Kroger bag "For Kelsey. Or 'the boy.' It says both."
// The yellow scarf, washed, folded in thirds, and Hannah's card verbatim (shirtReply 'good'): "they're always good. here's yours back.
// it held a head very well. monday." Hannah is not seen (Shayna: running tights, a big watch). He lays the scarf over Kelsey's desk chair
// under the paper heart; she is asleep with one foot out from under the quilt. #42 was in her hall at 12:50 (one clause, no speech).
// The walk to Briscoe: Sully's 5:15 "ten." (Sat Feb 13 = one; Mon Feb 22 = ten). e9m1_number (phone, hannah; numFeb22 '28'|'9'|'1';
// s3e07 grammar: *Monday. One number.*); scarfBack fixed. Her reply is 10:40 PM and is read at the top of tack_porch.
// 9:10 AM Kelsey: the scarf is going to the bake table (seam to bake_table). Nothing about the sled hill is retold.
PART('cold_open', {
  title: "Monday",
  location: "Teter Quad · the front desk; then Jordan Avenue",
  time: 'Mon Feb 22, 2010 · 7:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came down the Teter stairs at twenty to eight in yesterday’s shirt, with his coat over his arm and his hair doing something on one side that he could feel and could not fix. The desk had rung in her hall at ten to one. After that he had climbed back into the loft, where there was not room for him, and slept in it anyway." },
    { t: 'p', text: "Shayna Briggs was on the front desk with an organic chemistry text open flat under both forearms, six feet of her folded into a chair built for someone smaller. She did not look up. She lifted a Kroger bag off the floor by two fingers, the way you lift something out of a lost-and-found, and held it out over the counter." },
    { t: 'p', text: "“For Kelsey,” she said. “Or ‘the boy.’ It says both.”" },
    { t: 'p', text: "It did. On the side of the bag, in black marker, in square capitals that did not slope at all: *KELSEY — OR THE BOY.*" },
    { t: 'p', text: "“Ten after seven,” Shayna said, to the chemistry. “Running tights. A watch like a heart monitor. She didn’t want to come up. She said you’d be down.”" },
    { t: 'p', text: "In the bag was the yellow scarf. It had been washed in somebody else’s detergent and folded in thirds with the corners squared, the way they fold things in a hospital, and on top of it was a card from a drugstore with nothing printed inside, and four lines in the same square hand." },
    { t: 'beat', text: "*they’re always good. here’s yours back. it held a head very well. monday.*" },
    { t: 'p', text: "He read it twice at the counter. Shayna turned a page." },
    { t: 'p', text: "He went back up. Kelsey was asleep in the loft on her stomach with one foot out from under the quilt, bare to the ankle, as if some time in the night she had been about to get up and had thought better of it. Bree’s alarm was going through the wall, patiently, to nobody. He did not wake her. He laid the scarf over the back of her desk chair on its own folds, under the paper heart pinned at its four corners with his capitals on it, and stood the card against her mug, and let himself out with the door held so it would not click." },
    { t: 'card', kind: 'time', text: "7:48 AM" },
    { t: 'p', text: "Jordan Avenue was gray and wet, the snow along the curbs gone the color of newspaper, and the sky had not decided anything yet. Sully’s number had come at five-fifteen into the loft, *ten.*, and he had sent it back without opening his eyes. It was Monday. There was one more to send." },
    { t: 'p', text: "He took the phone out at the corner and opened the thread he sent one thing to a week." },
    { t: 'choice', id: 'e9m1_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:49 AM', prompt: "*Monday. One number.*", options: [
      { tag: 'A date', text: "“28”", sms: "28",
        fx: { flag: { numFeb22: '28' } } },
      { tag: 'A birthday', text: "“9”", sms: "9",
        fx: { flag: { numFeb22: '9' } } },
      { tag: 'A count', text: "“1”", sms: "1",
        fx: { flag: { numFeb22: '1' } } }
    ] },
    { t: 'set', fx: { flag: { scarfBack: true } } },
    { t: 'p', text: "Nothing came back. Nothing ever came back before night. He put the phone away and walked on toward Briscoe with his hands in his coat, past a girl dragging a cello case through the slush like a body, and thought it was like her, to give a thing back washed." },
    { t: 'card', kind: 'time', text: "9:10 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "THE SCARF!!!! she WASHED it. she folded it like the army. hannah reyes is a saint", time: 'Mon 9:10 AM' },
      { from: 'kelsey', text: "arnett is wearing it to the bake table. union 12-1. come buy something it's for the dig. bring quarters i do voices", time: 'Mon 9:11 AM' }
    ] },
    { t: 'set', fx: { log: "Mon Feb 22. The scarf came back washed. A number for Monday." } }
  ],
  next: 'bake_table'
});
