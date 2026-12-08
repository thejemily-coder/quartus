// S4E04 smith_avenue_sunday — "Hear Him Once" — TIER-1 (Group B, Kelsey) — [ext] EXTERIOR. Sun Mar 28, 3:40 - 4:50 PM; 9:05 - 9:30 PM.
// Lindsay's house, Smith Avenue. 3:40 Bree at the door with the envelope, on her break from the bakery (brunch's shift at two holds;
// Shayna phoned her from the desk); "He didn't say anything. Shayna said he didn't *ask* anything."; camera in her pocket. 4:05 Kelsey
// reads it still crying: THE LETTER IN FULL (B's final text; matches the_letter), last line by s4e4LastLine. One wet laugh at "Doors: 0."
// Stops at the last line. Three drafts typed and deleted (prose, not phone blocks: drafts never post), then the 4:48 text verbatim.
// 9:05 the couch, the letter on her knees; Lindsay has read it twice. The verdict: the stairwell cited again (direction corrected to the
// page: Caroline sat with Wes), the held half VERBATIM (spent once, here), "every single thing you ever beat him at", per-road m7 CALL /
// m6 CHANGE lines, the last line quoted per c11 road; vouch +1 (clamped; canon 4, the peak). Last words: "Hear him once. Then decide."
// Kelsey says nothing back; folds it along its folds, then once more, smaller, for STUBS. No interior. -> sunday_call.
PART('smith_avenue_sunday', {
  title: "Hear Him Once",
  location: "Smith Avenue · Lindsay’s house",
  time: 'Sun Mar 28, 2010 · 3:40 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Bree knocked on the front door of the house on Smith Avenue the way she knocked on everything, three times and then the door, and Lindsay opened it." },
    { t: 'p', text: "Bree was on the porch in her coat with her bakery apron under it and flour on one sleeve, out of breath, her camera stuffed deep in her coat pocket where it had been since yesterday. She had a long white envelope in her hand, and she was looking past Lindsay, into the front room, at the couch, where Kelsey sat in a pair of Lindsay’s sweatpants with the afghan round her shoulders." },
    { t: 'p', text: "“Shayna called me at work. I’m on my break.” Bree came two steps into the room. “He brought it to the desk at three. He didn’t stay.” She looked at the envelope in her own hand. “Shayna said he didn’t *ask* anything. Not where you were. Not to call. He put it down and left.”" },
    { t: 'p', text: "Kelsey looked at the envelope." },
    { t: 'p', text: "Bree crossed the rest of the room and put it in her hands. Then she stood there a second in her apron with her arms at her sides, looking down at her roommate, and she did not take the camera out of her pocket, and she did not say anything about anything. She bent down and put her forehead against the top of Kelsey’s head, once, hard, the way you knock heads with a teammate before a serve." },
    { t: 'p', text: "“I’m late,” Bree said into her hair, and went. The front door shut behind her. They heard her running down the porch steps." },
    { t: 'p', text: "Kelsey held the envelope in both hands. *KELSEY ARNETT*, in block capitals pressed so hard they stood up on the back. She turned it over, and back." },
    { t: 'p', text: "She held it for twenty-five minutes without opening it. Lindsay sat in the armchair across from her and watched her hold it, and did not say anything, and did not pick up a magazine." },
    { t: 'card', kind: 'time', text: "4:05 PM" },
    { t: 'p', text: "She opened it with her thumb, along the top, carefully, the way you open a card you think you might keep. The page inside was yellow, from a legal pad, folded in thirds. She unfolded it on her knees." },
    { t: 'p', text: "She was crying before she had read a word. She had been crying on and off since noon, quietly, the way it rains some days, and she went on doing it while she read." },
    { t: 'p', text: "It was ruled. Somebody had ruled it, with a straightedge, in three columns, like a box score." },
    { t: 'p', text: "**OFFICIAL SCOREBOARD — KELSEY ARNETT — SINCE JANUARY**" },
    { t: 'p', text: "**1.** 1/15 · FLIP CUP · *7–0. OFFICIAL.* (8–0 on the night. The eighth was a courtesy, and you don’t put courtesies in writing.) Appeals filed: one. Denied. You don’t appeal seven-oh." },
    { t: 'p', text: "**2.** 2/14 · TROPHIES AWARDED · *1.* Bowling. $3.00. Gold man on a fake marble base. Plate (taped on): FLIP CUP — LAMBDA NU INVITATIONAL — K. ARNETT — 7–0. This is not a bowling statistic. No one has questioned it." },
    { t: 'p', text: "**3.** CO-REC FINAL · NOTORIOUS D.I.G. · *16–14. Champions.* Notarized." },
    { t: 'p', text: "**4.** 2/20 · “I LOVE YOU” · *You. First.* Ruling, from your parents’ porch step in Franklin, barn light on: “That’s on the board forever.” Ruling stands." },
    { t: 'p', text: "**5.** THE LAMP · Garage sale, Franklin, eighth grade. Shell on the base. *Paid for in gas.* Carried 800 miles in a beach towel, lit seven nights. Lamp 1, Everybody Who Said You Can’t Pack A Lamp 0." },
    { t: 'p', text: "**6.** A SECRET, SWORN ON THE LAMP · *CLASSIFIED.* You know which. It stays sworn." },
    { t: 'p', text: "**7.** 3/10 · BIRTHDAY, PART TWO · One Hostess. One candle. One second verse that does not exist. *You kept the candle.* I heard it go in the box." },
    { t: 'p', text: "**8.** DAILY · DOORS OF BLOOMINGTON, THANKED · *All of them.* Doors: 0." },
    { t: 'p', text: "**9.** 3/22 · THE HAMILTON · Wound by you, two turns, maybe three. “Let me.” I let you. *You won that one too.*" },
    { t: 'p', text: "**10.** 3/20 · “SCOREBOARD?” “TIE.” · Upon further review the ruling on the field is overturned. *I lost first.* You know what I mean. Nobody else reading this does. (Hi, Bree.)" },
    { t: 'p', text: "**11.** 3/13–3/21 · BEST WEEK OF YOUR LIFE · *This one.* Ranked by you over volleyball camp, getting into IU, and your bid. I was there. For the record, I agree." },
    { t: 'p', text: "═══════════════" },
    { t: 'if', cond: "f.s4e4LastLine === 'record'", then: [
      { t: 'p', text: "*OVERALL RECORD SINCE JANUARY: You — everything on this page. Me — one. I got you. That’s the only one I can’t lose.*" }
    ] },
    { t: 'if', cond: "f.s4e4LastLine === 'plain'", then: [
      { t: 'p', text: "*There’s one thing on here I can’t afford to lose. It’s you. That’s the whole list.*" }
    ] },
    { t: 'if', cond: "f.s4e4LastLine === 'first'", then: [
      { t: 'p', text: "*You said it first. That’s on the board forever. I’m not asking you to say it again. I’m asking to stay on the board. I can’t lose you.*" }
    ] },
    { t: 'p', text: "*W.*" },
    { t: 'p', text: "Across the room Lindsay watched her sister read it." },
    { t: 'p', text: "She went down the page line by line with one finger, the way she read a lineup, the tears still coming. At the eighth line Kelsey laughed. It came out of her wet and sudden, one short broken sound, half a sob, and she put the back of her wrist against her mouth, and it was a laugh. Peyton lifted his head off the rug to see." },
    { t: 'p', text: "Then she read on, and at the bottom, under the double line, she stopped laughing." },
    { t: 'p', text: "She read the last line. She sat very still with the page on her knees and her wrist still against her mouth, and read it again, and did not move for a long time." },
    { t: 'p', text: "Then she reached down beside her for the Razr, on the cushion, and opened it." },
    { t: 'p', text: "She typed something with her thumb. Lindsay could see the little screen from the armchair, at an angle, and did not pretend she couldn’t." },
    { t: 'p', text: "*the eighth was NOT a courtesy*" },
    { t: 'p', text: "Kelsey looked at it. She pressed the clear key, again and again, and it went backward, one letter at a time, until the box was empty." },
    { t: 'p', text: "*why did you have to make it funny*" },
    { t: 'p', text: "She deleted that too, slower." },
    { t: 'p', text: "*i miss*" },
    { t: 'p', text: "She looked at that one longest. Then it went, letter by letter, *s*, *s*, *i*, the *m*, the space, the *i*, and the box was empty again, and she sat holding the open phone in one hand and the letter in the other." },
    { t: 'card', kind: 'time', text: "4:48 PM" },
    { t: 'p', text: "She typed it in one go, without stopping, the way she typed everything, with her thumb, without looking at the keys, and sent it before she could look at it." },
    { t: 'phone', app: 'sms', owner: 'kelsey', thread: 'Wes', items: [
      { from: 'kelsey', text: "tomorrow. after my 1:00. i'll hear you out.", time: 'Sun 4:48 PM' }
    ] },
    { t: 'p', text: "She shut the phone. She put it face down on the arm of the couch, and put the letter on her knees on top of the afghan, and her two hands flat on the letter." },
    { t: 'p', text: "Lindsay, in the armchair, had watched all of it, and said nothing yet." },
    { t: 'card', kind: 'time', text: "9:05 PM" },
    { t: 'p', text: "One lamp on. Peyton asleep across the rug." },
    { t: 'p', text: "The letter was on Kelsey’s knees. At half past eight she had held it out across the couch without a word, and Lindsay had read it all the way down, and turned it over, and read it again from the top, and handed it back." },
    { t: 'p', text: "Lindsay was on the coffee table, facing her, elbows on her knees. She had been quiet, for her, for a day and a night." },
    { t: 'p', text: "“Okay,” Lindsay said. “I’m going to say the rest of it now.”" },
    { t: 'p', text: "Kelsey looked at her over the letter." },
    { t: 'p', text: "“Thursday, in that kitchen, I told you about the stairwell. A girl who sits on a stairwell with a boy the night somebody dumps him. I said that’s the most just-friends thing there is.” Lindsay nodded at herself. “I said that. I still think that. I’m not taking it back because some idiot with a flip phone took a picture of a sweatshirt. I hate the sweatshirt. I would burn the sweatshirt. I still think that.”" },
    { t: 'p', text: "She reached out and tapped the yellow page on Kelsey’s knee, once, with one finger, on the double line." },
    { t: 'p', text: "“He wrote down every single thing you ever beat him at, Kels. Every one. The *doors.*” Her mouth went, at the corner, and came back. “That’s not a guy who’s leaving. That’s a guy who’s been keeping *score*, and the score’s you.”" },
    { t: 'if', cond: "f.s4e4LastLine === 'record'", then: [
      { t: 'p', text: "“*I got you. That’s the only one I can’t lose.*” She said it flat, the way she read a recipe off a card, not doing a voice, so it would just be the words. “Kels. A boy who’s on his way out doesn’t count what he’s got left.”" }
    ] },
    { t: 'if', cond: "f.s4e4LastLine === 'plain'", then: [
      { t: 'p', text: "“*There’s one thing on here I can’t afford to lose. It’s you. That’s the whole list.*” She said it flat, the way she read a recipe off a card, not doing a voice, so it would just be the words. “Kels. That’s the whole *list.* He said so.”" }
    ] },
    { t: 'if', cond: "f.s4e4LastLine === 'first'", then: [
      { t: 'p', text: "“*I’m not asking you to say it again. I’m asking to stay on the board.*” She said it flat, the way she read a recipe off a card, not doing a voice, so it would just be the words. “Kels. He’s not even asking you to say it back. He’s asking to *stay*.”" }
    ] },
    { t: 'p', text: "“And he stopped. I watched him. You said please and he stood outside that yellow house like somebody had nailed his shoes to the sidewalk. He sent one text and then he did what it said.”" },
    { t: 'if', cond: "f.s4e4Text === 'alone'", then: [
      { t: 'p', text: "“*I’m not going anywhere.* And he hasn’t. He’s just not going anywhere near *you*, because you said.”" }
    ] },
    { t: 'if', cond: "f.s4e4Text === 'stopped'", then: [
      { t: 'p', text: "“*That’s the only reason.* Kels. He told you the only reason.”" }
    ] },
    { t: 'if', cond: "f.s4e4Text === 'yours'", then: [
      { t: 'p', text: "“*It’s yours.* He let you keep the whole thing.”" }
    ] },
    { t: 'if', cond: "f.s4e4Voicemail === 'call'", then: [
      { t: 'p', text: "“And he called once this morning and didn’t leave anything. I saw your screen.” Lindsay shrugged. “That’s a boy who remembered you said leave me alone. He got as far as the beep and remembered.”" }
    ] },
    { t: 'if', cond: "f.s4e4Status === 'change'", then: [
      { t: 'p', text: "“Bree says the Facebook thing was dumb.” She held up a hand before Kelsey could say anything. “It was. Boys are dumb at one in the morning. It’s practically a *law.*”" }
    ] },
    { t: 'p', text: "She stopped, and looked at her sister for a while, and when she went on her voice had gone lower, the way it went when she was doing the back of somebody’s neck and needed them to hold still." },
    { t: 'p', text: "“He’s such a great guy, Kels. He loves you. He’s worth putting up with the weird.”" },
    { t: 'p', text: "Peyton sighed on the rug." },
    { t: 'p', text: "Kelsey did not say anything. She looked down at the page on her knees." },
    { t: 'p', text: "“I’m not telling you what to do. I’ve been wrong once this week already.” She stood up off the coffee table and picked up the two empty mugs, both hers. “You said tomorrow. So tomorrow you hear the whole thing, every word, and you don’t do the voice, and you don’t let him make it a bit.”" },
    { t: 'p', text: "She went to the kitchen doorway and stopped there, with her back to the room." },
    { t: 'p', text: "“Hear him once,” Lindsay said. “Then decide.”" },
    { t: 'if', cond: "(s['lindsay.vouch'] || 0) < 5", then: [ { t: 'set', fx: { stat: { 'lindsay.vouch': 1 } } } ] },
    { t: 'p', text: "Kelsey said nothing back." },
    { t: 'p', text: "She sat on the couch with the letter on her knees, and after a while she folded it, along its own folds, in thirds, the way it had come, with the heading on the outside. Then she folded it once more, the other way, smaller, into a hard little square that would fit in the corner of a shoebox, and held it shut in her fist in her lap." }
  ],
  next: 'sunday_call'
});
