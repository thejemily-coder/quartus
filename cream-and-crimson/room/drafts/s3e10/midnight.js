// S3E10 midnight — "Entered" — TIER-1 (Group A, the desk; Kelsey's 12:14 lines per B's brief, verbatim from the sheet).
// Mon Mar 8, 11:58 PM - Tue Mar 9, 12:22 AM. Briscoe, the north stair. Call #53 (#52 is B's to place in oscars: A's sentence, verbatim).
// 11:58 exactly, CORRECTIONS DESK. She opens on Read's radiator: "The desk has been told it can be bled. The desk would like to know by
// whom." (Thursday's radiators were talked on BOTH roads, so this works on both; played straight, no narration pointing at it.)
// 12:00 by the Hamilton: she stops at the second hand. THE MIDNIGHT ITEM VERBATIM (ruling 8; mirrors Feb 3's "The desk is nineteen."):
// "Item. The source is nineteen. The desk would like that entered." e10m11_item received [canon; ruleFourReply 'received'] -> "The desk
// taught it to you." "Yes." "Good." / thanks -> "The desk is not owed thanks for arithmetic." / whitlock -> a pause. "Kincaid."
// NO "happy birthday" and NO "Wes" from her on any road; nothing points out that she doesn't. Close 12:09: "The desk is closing early.
// Good night, Kincaid." calls.count +1 -> 53. 12:14 Kelsey from the A-D-Tau house, whisper-yelling (the alarm she slept through;
// Lindsay *let* her; "happy birthday, I love you, I'm so *mad*"); "Love you."; "Tomorrow you're mine. Well, tonight. Tomorrow-tonight.
// *Go to sleep.*" She does not ask who was first; he volunteers nothing; no lie. Not a ledger item. 12:22 Isaiah's Hostess cupcake,
// one candle unlit, the card DON'T NARRATE. No interior. Flags: deskMidnight, itemReply.
PART('midnight', {
  title: "Entered",
  location: "Briscoe Quad · the north stair",
  time: 'Mon Mar 8, 2010 · 11:58 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the stair at 11:52 with the Hamilton on and the phone in his hand, on the step above the radiator between three and four. The landing window had the lot in it, and the lot had three cars in it and a shopping cart that had come from a long way off to die there. The radiator knocked once. He had his elbows on his knees." },
    { t: 'p', text: "It had been a day with a lot of things due in it. The Morrow had gone back across the circulation desk at Wells at two minutes past nine, read once and renewed twice, and the clerk had scanned it and said *You’re clear*, as if he had been worried. Three fifth-graders had done a worksheet on fractions at a folding table in a room that smelled like a gym. A girl named Destiny had got it right at five o’clock and had not said thank you. She had said *Come back Monday.* He had said he would." },
    { t: 'p', text: "He wound the watch. Twenty turns. It did not need it. The second hand went round past the twelve and started again." },
    { t: 'p', text: "It rang at 11:58. Not 11:57, and not 11:59. The second hand was on the twelve when the screen lit." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: '11:58 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She was not in the car. There was no blower. There was a room around her, small, with a hard floor, and a radiator in it that was making, he could hear down the line, a noise like a man trying to start a lawn mower in another county." },
    { t: 'p', text: "“The radiator at Read has been making that sound since six,” she said. “The desk has reported it to the front desk, which has reported it to a man named Gary, who has not been seen. **The desk has been told it can be bled. The desk would like to know by whom.**”" },
    { t: 'p', text: "“Gary.”" },
    { t: 'p', text: "“Gary is a rumor.”" },
    { t: 'p', text: "“Then you. You need a key. Little brass one, square socket. The RA’s got one or the front desk does. Rag under the valve, quarter turn, wait for the hiss to turn into water, close it. Don’t open it all the way. If you open it all the way you’ll be bleeding it onto your roommate’s shoes.”" },
    { t: 'p', text: "“My roommate is asleep with her shoes on the shelf, in pairs, facing out. They are the safest shoes in Bloomington.” A pause. The radiator at Read went through its lawn mower again. “A quarter turn.”" },
    { t: 'p', text: "“A quarter turn.”" },
    { t: 'p', text: "“Noted.”" },
    { t: 'p', text: "He was looking at the Hamilton. He did not know that he was until he was. The second hand came down the left side of the dial, past the nine, past the ten, and she had stopped talking." },
    { t: 'p', text: "She had stopped talking at the second hand. He could hear her not talking. He could hear the radiator in her room and a car on Fee Lane under his own window, both at once, and the second hand went past the eleven and up the last of the dial, and touched the twelve." },
    { t: 'p', text: "“**Item. The source is nineteen. The desk would like that entered.**”" },
    { t: 'choice', id: 'e10m11_item', style: 'dialogue', prompt: "*12:00, by the Hamilton.*", options: [
      { tag: 'Received', text: "“Received.”", cond: "f.ruleFourReply === 'received'",
        fx: { flag: { deskMidnight: true, itemReply: 'received' }, log: "Tue Mar 9, 12:00 AM. An item from the desk. Received." },
        blocks: [
          { t: 'p', text: "“Received.”" },
          { t: 'p', text: "“**The desk taught it to you.**”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“**Good.**”" }
        ] },
      { tag: 'Thanks', text: "“The source thanks the desk.”",
        fx: { flag: { deskMidnight: true, itemReply: 'thanks' }, log: "Tue Mar 9, 12:00 AM. An item from the desk. I thanked it." },
        blocks: [
          { t: 'p', text: "“The source thanks the desk.”" },
          { t: 'p', text: "“**The desk is not owed thanks for arithmetic.**”" }
        ] },
      { tag: 'Whitlock', text: "“Thank you, Whitlock.”",
        fx: { flag: { deskMidnight: true, itemReply: 'whitlock' }, log: "Tue Mar 9, 12:00 AM. An item from the desk. Thank you, Whitlock." },
        blocks: [
          { t: 'p', text: "“Thank you, Whitlock.”" },
          { t: 'p', text: "A pause. Not long. Long enough." },
          { t: 'p', text: "“**Kincaid.**”" },
          { t: 'p', text: "That was all." }
        ] }
    ] },
    { t: 'p', text: "Then she went on, in exactly the voice of the radiator, as if an item were an item and the next one was the next one." },
    { t: 'p', text: "“The desk has a column on the source’s Monday. It would like it filled.”" },
    { t: 'p', text: "So he filled it. The Morrow, returned: the clerk, *You’re clear*. She said the desk had known men buried with fewer fines and less ceremony. Banneker he gave her in one sentence, three kids and a worksheet and a girl who did not say thank you, and she did not ask for a second sentence, and he understood that she was keeping the rest of it for some other time, the way you leave the last of something on the plate on purpose." },
    { t: 'p', text: "Then Colin at the dining-room table at ten past seven, without looking up from the minutes: *Tomorrow’s registered. Eight to midnight. The sign is Trevor’s fault.*" },
    { t: 'p', text: "“The desk has heard of Trevor,” she said. “It understands his signs are load-bearing.”" },
    { t: 'p', text: "“Nobody ever asks for the sign.”" },
    { t: 'p', text: "“That is generally the burden of a sign.”" },
    { t: 'p', text: "She did not say anything about eight o’clock, or midnight, or Tuesday. He did not ask her to. The radiator at Read knocked, and the radiator under him knocked back, as though they had heard each other." },
    { t: 'p', text: "At nine minutes past twelve she turned a page and did not write on it." },
    { t: 'p', text: "“**The desk is closing early. Good night, Kincaid.**”" },
    { t: 'p', text: "“Good night, Whitlock.”" },
    { t: 'beat', text: "*11:04*" },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, log: "Mon Mar 8, 11:58 PM. Call fifty-three. The desk entered an item." } },
    { t: 'p', text: "He sat with it. The lot. The cart. A light went off on the second floor of the building across Fee Lane and another one came on beside it, as if somebody had moved from one room to the next. He did not get up." },
    { t: 'p', text: "The phone began, after a minute, to do the other thing it did at midnight on a birthday, which was buzz in his hand every few seconds with the wall. Facebook had reminded Carmel. A girl from his chemistry class senior year who had not spoken to him since graduation wrote *happy bday!!* A cousin in Muncie. Kyle Brandt, from wherever Kyle was, in capitals: *CATCHER IS 19!!!* He read them all and answered none of them yet." },
    { t: 'p', text: "A guy from 3 North came up the stair with a pizza box, at that hour, on a Monday, and stopped two steps below him. “Facebook says it’s your birthday.”" },
    { t: 'p', text: "“It is.”" },
    { t: 'p', text: "“Nice,” the guy said, with real feeling, and went on up with the pizza, and the fire door at four banged shut behind him." },
    { t: 'p', text: "At 12:14 the phone went again in his hand, and the screen said KELSEY (SCOREBOARD)." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "KELSEY (SCOREBOARD) · incoming call", time: '12:14 AM' }
    ] },
    { t: 'p', text: "She was whispering. She was whispering at the top of her lungs, which was a thing only Kelsey could do, a whisper with the volume of a shout and none of the sound. She was in the A-D-Tau house, where she was now allowed to be after ten, because she was a member, because of Friday. He could hear the house around her, old and creaking and full of sleeping women." },
    { t: 'p', text: "“*I set an ALARM.* I set an alarm for 11:59 and I slept through it and Lindsay *let* me, happy birthday, I love you, I’m so *mad.*”" },
    { t: 'p', text: "He laughed. He laughed so suddenly he had to put his hand over the phone, on the stair, alone, like he was in church." },
    { t: 'p', text: "“Love you.”" },
    { t: 'p', text: "“She was *right there.* She was in the *chair.* She watched it go off. She says I said *five more minutes, Mom,* which I would *never.*” A board creaked somewhere near her, and she went quieter, and then louder again, because she could not help it. “Okay. Okay. Tomorrow you’re mine. Well, tonight. Tomorrow-tonight. *Go to sleep.*”" },
    { t: 'p', text: "“You go to sleep.”" },
    { t: 'p', text: "“I *am* asleep. I’m *so* asleep. I’m asleep and I’m *mad* and I *love* you. Bye. Happy birthday. *Bye.*”" },
    { t: 'p', text: "She hung up before he could say it again. He sat looking at the screen until it went to the clock, and then to black." },
    { t: 'card', kind: 'time', text: "12:22 AM" },
    { t: 'p', text: "He went in. 4N-12 was dark and smelled faintly of Icy Hot, as it would now, he suspected, until May. Isaiah was asleep on his side facing the wall, the way he slept when he had a five-fifteen, with one arm off the bed." },
    { t: 'p', text: "On Wes’s pillow there was a Hostess cupcake, the chocolate kind with the white squiggle across the top, still in its cellophane, with one birthday candle pushed through the cellophane into the middle of the squiggle. The candle was not lit. There were no matches anywhere in the room. Isaiah did not believe in fire in a dormitory and had once said so to an RA at some length." },
    { t: 'p', text: "Under the cupcake there was an index card. It said, in Isaiah’s square block capitals, in pencil:" },
    { t: 'p', text: "***DON’T NARRATE.***" },
    { t: 'p', text: "Wes sat on the edge of the bed in the dark and ate the cupcake, cellophane off, candle out and set on the desk, in four bites, without a sound, and did not narrate." }
  ],
  next: 'lambda_eight'
});
