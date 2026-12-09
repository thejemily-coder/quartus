// S4E05 two_oh_seven — "Asleep." — TIER-1 (Group A, the desk). The long text exchange. Sun Apr 4 (Easter), 2:07 – 4:12 AM EDT
// (1:07 – 3:12 AM CDT). Wes on the Arnetts' den couch, then the floor; Caroline in Lake Forest, her third-floor room (exterior through her
// texts only). The sequence stated ONCE, plainly, no comment: she went up at 1:48; he waited for the house; he texted at 2:07, nineteen
// minutes after her door closed. m13 opener (Asleep. / House is down. / Desk open?) -> within 40 seconds, on all roads: *The desk never
// closed.* About two hours, ~120 messages; ~40 phone blocks on the page. Content: the houses (Rick through the ceiling; Mamaw Jean's door;
// the Arnett & Sons furnace; her mother's alarm that chimes like a hotel; Nonny's milk walk; the butler's-pantry ice-maker every eleven
// minutes); Butler (her father's study, sound off; "in the manner of a man accepting a parcel"); Nonny's onion-skin eggs; the hymn she
// will be made to sing ("Hail Thee, Festival Day", PD; no lyrics); the jukebox song not on her mother's radio ("Jukeboxes are random." —
// her line, his knowing callback); the desk register loose (Statement / Received / Noted / Item); ONE item about Reid's text, struck by
// her next message: *Withdrawn.* (Wes: *Struck.*); his iPhone at 11%, the outlet behind the couch, he lies on the floor so the cord reaches.
// NOTHING about the floor (Monday), the lie, Kelsey, or "without anybody noticing", by either. No love, kiss, confession, sex.
// End: *Go to sleep, Wes.* (S4 #6) / *You first.* / *The desk is already asleep. This is a recording.* He laughs into the quilt.
// Stats (clamped): caroline.bond +1 (cap 30). Texts are not calls (calls.count +0). Flags: s4e5Opener, longTexts, s4e5WesCount 2.
PART('two_oh_seven', {
  title: "Asleep.",
  location: "Franklin · the Arnetts' den",
  time: 'Sun Apr 4, 2010 · 2:07 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Kelsey had gone back up the stairs at twelve minutes to two. He had heard her door shut at the top of them. Then he had lain on the couch under the quilt and waited for the house to be asleep, and at seven minutes past two, nineteen minutes after her door closed, he picked the phone up off the floor." },
    { t: 'p', text: "The den was dark except for the green numbers on the cable box. The Hamilton lay on the end table where he had put it, ticking to itself. Upstairs, nothing moved." },
    { t: 'choice', id: 's4e5m13_opener', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Sun 2:07 AM', prompt: "*CORRECTIONS DESK*", options: [
      { tag: 'Asleep', text: "*Asleep.*", sms: "Asleep.",
        fx: { flag: { s4e5Opener: 'asleep' }, log: "Easter Sunday, 2:07 AM. I texted the desk: Asleep." },
        blocks: [ { t: 'p', text: "One word. The house’s, not his." } ] },
      { tag: 'House is down', text: "*House is down.*", sms: "House is down.",
        fx: { flag: { s4e5Opener: 'down' }, log: "Easter Sunday, 2:07 AM. I texted the desk: House is down." },
        blocks: [ { t: 'p', text: "Like a ballgame called for rain. He looked at it after it went and thought it sounded like somebody else." } ] },
      { tag: 'Desk open?', text: "*Desk open?*", sms: "Desk open?",
        fx: { flag: { s4e5Opener: 'open' }, log: "Easter Sunday, 2:07 AM. I texted the desk: Desk open?" },
        blocks: [ { t: 'p', text: "Her word, with a question mark on it, which she would not have used." } ] }
    ] },
    { t: 'p', text: "Thirty-one seconds." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk never closed.", time: 'Sun 2:07 AM' }
    ] },
    { t: 'p', text: "He put the phone on his chest, face up, and looked at the ceiling, and then picked it up again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "The man of the house snores. I'm directly under him. It comes through the ceiling like a truck downshifting.", time: 'Sun 2:09 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Statement. My father does not snore. He hums. In his sleep. Tonight it is Sinatra.", time: 'Sun 2:10 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Which one.", time: 'Sun 2:10 AM' },
      { from: 'CORRECTIONS DESK', text: "My Kind of Town. It has come up through two floors and a staircase. It remains, the desk is informed, his kind of town.", time: 'Sun 2:11 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. My mother's alarm system chimes like a hotel elevator whenever a door opens anywhere in the house. Three tones, ascending. It has chimed four times since midnight. None of the doors was mine.", time: 'Sun 2:12 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Who's opening doors at 1 in Lake Forest", time: 'Sun 2:12 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Nonny. She walks from the coach house to the kitchen for warm milk and back again. She will not be told about the alarm. She regards it as my mother's.", time: 'Sun 2:13 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Mamaw Jean's door is shut. Upstairs, end of the hall. I'm told she reads lips, not walls.", time: 'Sun 2:14 AM' },
      { from: 'CORRECTIONS DESK', text: "Then you are safe as long as you do not face her.", time: 'Sun 2:14 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "She has my birthday on the church calendar. In pen.", time: 'Sun 2:15 AM' },
      { from: 'CORRECTIONS DESK', text: "The desk was informed on Thursday, by the source. It would like it noted that it has never been written anywhere in pen.", time: 'Sun 2:15 AM' }
    ] },
    { t: 'p', text: "Somewhere under the floor the furnace caught and came on with a long low roar, and every vent in the den breathed at once. It was an Arnett & Sons. You could tell. It did not apologize for anything." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Furnace just came on. Rick put it in himself. It sounds like a 747 that's proud of itself.", time: 'Sun 2:19 AM' },
      { from: 'CORRECTIONS DESK', text: "There is an ice maker in the butler's pantry that drops a tray every eleven minutes. I have timed it twice tonight. It is the most dependable thing in this house.", time: 'Sun 2:20 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Where'd you watch Butler", time: 'Sun 2:22 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "In my father's study, with the sound off. My father wished to save the sound for the second game. He did not explain the preference and the desk did not ask.", time: 'Sun 2:23 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "You watched the Final Four on mute.", time: 'Sun 2:23 AM' },
      { from: 'CORRECTIONS DESK', text: "It is the only way to watch basketball. One can see what everyone is doing with their hands.", time: 'Sun 2:24 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. At the end, the Hayward boy had the rebound in the manner of a man accepting a parcel.", time: 'Sun 2:25 AM' }
    ] },
    { t: 'p', text: "He laughed. He got it into the pillow in time. It was exactly what it had looked like: the ball coming off the rim to him, and him taking it, carefully, with both hands, as if he had been told it was fragile and there was a signature required." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Mamaw Jean, at the end, to the TV: \"That Hayward boy needs a sandwich.\"", time: 'Sun 2:26 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk has just laughed aloud on the third floor. Out loud. It apologizes to Lake Forest.", time: 'Sun 2:26 AM' },
      { from: 'wes', text: "She'd want him fed first. Then he can sign for it.", time: 'Sun 2:27 AM' },
      { from: 'CORRECTIONS DESK', text: "Noted.", time: 'Sun 2:27 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "The kitchen TV here was a second behind the living room. Every basket went off twice. The whole house cheered and then the kitchen cheered.", time: 'Sun 2:28 AM' },
      { from: 'CORRECTIONS DESK', text: "An echo with a kitchen in it. The desk would like to have heard that.", time: 'Sun 2:29 AM' }
    ] },
    { t: 'p', text: "They went on. He stopped looking at the clock on the cable box and then stopped noticing he had stopped. The thread grew down the screen and off the top of it, gray bubbles and green ones, hers long and punctuated and his short, and every time he thought it had reached its natural end, one of them sent something else." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "You said your grandmother has views on eggs.", time: 'Sun 2:41 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Statement. Nonny dyes eggs with onion skins. Yellow onions, saved in a paper bag since Ash Wednesday. She presses a leaf against each egg, parsley or fern, wraps it in a square of old stocking, ties it with thread, and boils it in the skins.", time: 'Sun 2:44 AM' },
      { from: 'CORRECTIONS DESK', text: "They come out the color of a violin. With the ghost of the leaf on them, pale. She has done it every Easter since Truman.", time: 'Sun 2:45 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Every Easter since Truman.", time: 'Sun 2:45 AM' },
      { from: 'CORRECTIONS DESK', text: "She says Truman would have approved. She has never said why. The coach house smells like a soup no one intends to make.", time: 'Sun 2:46 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "When we were little Teddy used to dye every egg every color. They came out the color of a parking lot.", time: 'Sun 2:47 AM' },
      { from: 'CORRECTIONS DESK', text: "The desk would like that egg entered into the record. Next to Nonny's. For contrast.", time: 'Sun 2:48 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. Nonny's light is on in the coach house. The desk can see it from the window. The desk will not go and ask.", time: 'Sun 2:53 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Warm milk again?", time: 'Sun 2:53 AM' },
      { from: 'CORRECTIONS DESK', text: "Or the eggs. They are finished. She checks on them anyway, the way one checks on a sleeping child.", time: 'Sun 2:54 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. The radio in my mother's kitchen has played one station since 1988. The desk listened to it all afternoon, over the eggs. The song from the jukebox did not come on.", time: 'Sun 3:02 AM' }
    ] },
    { t: 'p', text: "He read that one twice." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Jukeboxes are random.", time: 'Sun 3:03 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "So the desk has been told. By an authority.", time: 'Sun 3:04 AM' }
    ] },
    { t: 'p', text: "At ten past three the phone put a box over the thread: *Low Battery. 10% of battery power remaining.* The phone had been on all day, at Carmel, at the game, in the yard, and it was older than it acted." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "10%. Hold on.", time: 'Sun 3:10 AM' },
      { from: 'CORRECTIONS DESK', text: "The desk will hold. The desk is at about half and is insufferable about it.", time: 'Sun 3:10 AM' }
    ] },
    { t: 'p', text: "The charger was in his bag by the door. The only outlet was behind the couch, low on the wall, and the cord was the spare, a stubby white dock cable he had never thrown out, which had never in its life reached anything. He knelt and fed it down behind the cushions by feel and plugged it in, and it reached the edge of the rug and not one inch farther. So he got down on the floor. He pulled the quilt off the couch after him and lay on his back on the carpet between the couch and the coffee table with the phone on his chest, tethered, like something at the end of a line. The carpet smelled faintly of dog. The ceiling was very far away." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Plugged in. The cord is about a foot long. I'm where it reaches.", time: 'Sun 3:14 AM' },
      { from: 'CORRECTIONS DESK', text: "Received. The desk is under a duvet that has been ironed. We are each at our stations.", time: 'Sun 3:15 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. Mr. Halloran texted at ten o'clock to say that the Hallorans will expect us at one, and that it would be, quote, all good. The desk would observe that it has now been told things are all good twice this week and is beginning to", time: 'Sun 3:19 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Withdrawn.", time: 'Sun 3:19 AM' }
    ] },
    { t: 'p', text: "He lay on the floor with the phone on his chest and looked at the half sentence, which did not end, and at the one word under it. He did not ask what it had been beginning to. He knew how the desk felt about things that had been withdrawn." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Struck.", time: 'Sun 3:20 AM' },
      { from: 'CORRECTIONS DESK', text: "Thank you.", time: 'Sun 3:20 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Statement. It is 2:31 here and 3:31 where you are. The desk is an hour behind you. It finds that it does not care for it.", time: 'Sun 3:31 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "You can catch up. It's only an hour.", time: 'Sun 3:31 AM' },
      { from: 'CORRECTIONS DESK', text: "The desk has never caught up to anything. Things wait for the desk. It is a matter of posture.", time: 'Sun 3:32 AM' }
    ] },
    { t: 'p', text: "After that there was no subject. They sent each other things the way you pass things across a table when the meal is over and nobody wants to get up: a line from Lowell; a sign she had seen on the Edens that said ENTRANCE ONLY with no exit anywhere; the name of Lindsay’s beagle, which she wanted spelled; the Cubs, who would open on Monday in Atlanta and lose, she reported, with dignity. He laughed at the Cubs into the quilt. She sent *Noted.* to something he had not meant as a statement, and he sent *Received.* to something she had, and once, at nearly four, neither of them sent anything for six minutes, and he lay on the floor with his eyes shut and the phone warm on his chest, and was not asleep, and did not want to be, and then it buzzed." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Item. A bird has begun outside. It is far too early and it is very sure of itself.", time: 'Sun 4:03 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "Same here. Owl, I think. On the barn.", time: 'Sun 4:04 AM' },
      { from: 'CORRECTIONS DESK', text: "Then it is a conspiracy, across two states, and the desk will not dignify it.", time: 'Sun 4:05 AM' }
    ] },
    { t: 'p', text: "The screen said 4:11. The battery icon had gone from red to a sliver of green. Upstairs, the truck downshifted, and went on." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Go to sleep, Wes.", time: 'Sun 4:12 AM' }
    ] },
    { t: 'p', text: "Four words. The last of them was his name, and not the other one." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "You first.", time: 'Sun 4:12 AM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk is already asleep. This is a recording.", time: 'Sun 4:12 AM' }
    ] },
    { t: 'p', text: "He laughed. It came up out of him all at once and he turned his face into the quilt and laughed into it, hard, with his whole chest, without a sound, so the house would not hear, until his eyes were wet and the phone slid off his ribs onto the carpet and lay there, lit, on the end of its short white cord." },
    { t: 'p', text: "Then it went dark." },
    { t: 'set', fx: { flag: { longTexts: true, s4e5WesCount: 2 } } },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'p', text: "He did not get back up on the couch. He lay where the cord reached, under the quilt, on the floor of the Arnetts’ den, and listened to the owl on the barn, and the furnace, and the house asleep above him, all of it, every room; and somewhere in there, long before the window thought about going gray, he slept." }
  ],
  next: 'the_pew'
});
