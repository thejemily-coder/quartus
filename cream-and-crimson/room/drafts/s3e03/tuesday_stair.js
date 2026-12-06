// S3E03 tuesday_stair — TIER-1 (W/C). Call #9 (five minutes, by her count). calls.count 8 -> 9. Flags: wellsMoved, immyLast.
// Ends on fork A (e3c2_smolensk): neutral option text, no tags, no hint. immyS3 1 -> 2 on GO only (it is a FLAG, set 0/1 in S3E01; bible §5.5: 0, 1 or 2). Assembler fix: was stat +1.
PART('tuesday_stair', {
  title: "The Desk Has Moved a Tuesday",
  location: "Briscoe Quad, the north stairs · the Kappa Rho house, a back stair (heard)",
  time: 'Tue Jan 19, 2010 · 8:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '8:10 PM' }
    ] },
    { t: 'p', text: "Ten past eight. She had not used that one either. He had quit guessing the hours a week ago and taken to carrying the phone face up instead, and he was through the fire door and on the step with the penny before the third ring." },
    { t: 'p', text: "It was not the car, and it was not her stair. There was a wall close behind her, and on the other side of the wall some forty girls were singing in parts. They stopped. A piano gave them one note, twice, like a parent. They started again." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“Notice. Tuesday’s session is vacated; the house has a song practice and the desk has been conscripted as an alto. Session Two will sit Thursday at nine. Bring the quorum.”" },
    { t: 'p', text: "“The quorum has a name.”" },
    { t: 'p', text: "“The quorum has a function. Thursday.”" },
    { t: 'p', text: "“Thursday. He’ll want it in writing.”" },
    { t: 'p', text: "“He will have it in writing by nine tomorrow, and he will have drafted it himself. I shall only be asked to initial.”" },
    { t: 'set', fx: { flag: { wellsMoved: true } } },
    { t: 'p', text: "The piano gave the note a third time. Somebody over there was not getting it." },
    { t: 'p', text: "“An alto,” he said." },
    { t: 'p', text: "“The desk was heard for nine seconds by a junior with a pitch pipe, and sorted. It was not consulted. It is told the altos carry the lamb.”" },
    { t: 'p', text: "“The one with the descant.”" },
    { t: 'p', text: "“The descant is the sopranos’, and they are welcome to it. The altos have four notes and are asked to mean them. Report, Kincaid. One item. They are counting heads in there, and mine is one of the ones they count.”" },
    { t: 'p', text: "He had one. It was the only thing in the day he could put in a sentence and hand through a wall." },
    { t: 'p', text: "“A make-up seminar. Monday was a holiday and he doesn’t give those back, so it was Monday at half past two this afternoon. He had us do the retreat out of the commissariat’s ledgers. Smolensk first, and then backward.”" },
    { t: 'p', text: "“From the wrong end. Good. Most things are clearer from the wrong end.”" },
    { t: 'p', text: "“You count the bread first. Then you go and find out who didn’t get any.”" },
    { t: 'p', text: "“That is the whole of accounting. Kelley takes four terms over it and charges for the chairs.”" },
    { t: 'p', text: "He laughed, low, for the stairwell’s sake. On her side a door opened and the singing came through it entire, all four notes and the lamb, and a voice on top of the singing that wanted somebody." },
    { t: 'p', text: "“Coming!” she said, away from the telephone. It was her other voice. It sat a third higher than the one he knew and it had a smile built into it, and any house on that street would have been glad to have it at a sing." },
    { t: 'p', text: "Then the first one, close, and quick." },
    { t: 'p', text: "“Five minutes. Entered.”" },
    { t: 'p', text: "The clasp, and the line went. She had not said good night. A girl with a pitch pipe had been standing in the door." },
    { t: 'beat', text: "*4:52*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "The desk rounded up. He looked at the Hamilton anyway, from habit, and let it have the eight seconds." },
    { t: 'p', text: "He did not go back up. The bulb was humming in its cage and the step was no colder than his desk chair, and he had the Morrow in his bag, with her bus transfer standing up out of it where it had stood since the eleventh. He got it out. He was at Smolensk. According to its owner, so was everybody." },
    { t: 'card', kind: 'time', text: "9:20 PM" },
    { t: 'p', text: "He had made nine pages. The Emperor was burning his own papers in a courtyard when the phone went against the concrete beside him, twice." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "SMOLENSK. MY ROOM. BRING THE MORROW.", time: 'Tue 9:20 PM' },
      { from: 'immy', text: "THAT IS AN INVITATION NOT A SUMMONS. I CAN DO VILNA ALONE. I WOULD RATHER NOT.", time: 'Tue 9:21 PM' }
    ] },
    { t: 'p', text: "He read them with a finger in the book. She typed everything in capitals, including, he assumed, her grocery lists. The second one had taken her a minute longer than the first, and she had sent it all the same." },
    { t: 'p', text: "Collins was eight minutes off, by the side door. There was a slanted ceiling over there, and a string of lights shaped like peppers, and a girl in gray wool socks who read footnotes standing on a mattress. He had been there on Wednesday. He had liked it. He liked her. Neither of those had ever been the question." },
    { t: 'p', text: "It was Tuesday night. Wednesday had a court in it, at nine-forty, and a sky-blue shirt with a number ironed on by somebody who had never ironed a number before. After the court there was a door." },
    { t: 'p', text: "He shut the Morrow on the transfer. The penny was by his heel, heads up, where it had been all year." },
    { t: 'choice', id: 'e3c2_smolensk', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: '9:24 PM', prompt: "*An invitation. Not a summons.*", options: [
      { text: "Call her.", noSend: true,
        fx: { flag: { immyLast: 'phoned' }, log: "Session Two moves to Thursday." },
        goto: 'immy_call' },
      { text: "Go, and bring the Morrow.", noSend: true,
        fx: { flag: { immyS3: 2, immyLast: 'went' }, log: "Session Two moves to Thursday." },
        goto: 'collins_last' }
    ] }
  ]
});
