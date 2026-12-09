// S4E07 breakfast — "In Lieu" — TIER-1 (Group A, the desk). Card: SEVENTEEN HOURS EARLIER. Fri Apr 9, 2010.
// (1) 12:31 – 12:34 AM, the LAST THREE MINUTES of call #72 (already counted: calls.count is NOT incremented). The ruling: the desk is
// CLOSED for the formal (telephone, walk, text), a courtesy to Miss Arnett's night, not a rule; it opens at seven for BREAKFAST, off the
// street. m2 s4e7m2_closed (he accepts on every road). 19:04 on the screen. (2) 5:15 AM Sully *56.* m3 s4e7m3_sully.
// (3) 7:05 – 8:10 AM, an unnamed diner on South Walnut past the tracks. POLITICAL BANTER: the May 4 primary (five Republicans: Coats,
// Hostettler, Stutzman, Bates, Behney; the Democrats have no Senate primary, a committee picks; Ellsworth only as "the congressman from
// Evansville", rumor). c2 s4e7c2_primary (coats +0 | stutzman +1 | noballot -1; clamped). THE FIFTH PAPER / the clock: Zeta's response
// due at five; her one question at 5:01; "They will make four fifty-eight. It is that sort of house."; the alumni dinner tomorrow
// ("decorative"); HOLD never mentioned. IDS: Wes raises Pohl; she has asked for until the thirtieth; c3 s4e7c3_pohl (push | ask | leave).
// Saturday's dinner, once: "In pen again. The desk remains in pencil." She sends him off at 8:10: "Go and be somebody's date, Kincaid.
// Be good at it. The desk is closed." No touch. No "Wes". (4) Coda 11:12 AM, a lecture hall: Stevens (letter 10:30 AM); m4
// s4e7m4_stevens; he does not file. NEVER here: the formal's details, the tie, the dress, Wednesday's walk, the lie, what she bent,
// "Not yet.", "Noted.", a plain "I'm sorry", any hint of Saturday. Reid's name: zero. Her interior is never written.
// Flags: deskClosedFormal, fridayBreakfast, primaryBanter, pohlDeadline 'apr30', stevensUnfiled; s4e7Closed, s4e7Sully, s4e7Primary,
// s4e7Pohl, s4e7Stevens.
PART('breakfast', {
  title: "In Lieu",
  location: "Briscoe Quad · the fourth-floor stair",
  time: 'Fri Apr 9, 2010 · 12:31 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'card', kind: 'time', text: "SEVENTEEN HOURS EARLIER" },
    { t: 'p', text: "Minute seventeen. They had done the correction on page two, which had corrected a man’s middle initial and got his first name wrong doing it, and they had done Lowell, who had now had the essays so long that the desk believed he was reading them aloud to a cat. He was on the fourth-floor stair with his back against the cinderblock and his feet two steps down. It had been a call about nothing, and he had thought it was winding down the way those did, each of them taking a little longer to answer." },
    { t: 'p', text: "Then she let a second go by, and when she spoke again her voice had come level. He knew that voice. It meant the next thing was not small." },
    { t: 'p', text: "“Item,” she said." },
    { t: 'p', text: "He took his head off the wall." },
    { t: 'p', text: "“The desk will be closed tonight. It is Friday already; the desk has checked. All of it will be closed: the telephone, the walk, the text.” She said the three of them like a clerk reading out an inventory. “Miss Arnett’s house is giving a formal. The desk does not ring in the middle of someone’s formal, and it does not sit in a pocket through one, either, being wondered about.”" },
    { t: 'p', text: "Somewhere below him a door opened on a floor and shut again." },
    { t: 'p', text: "“That is not a rule,” she said. “Nobody has made one, and the desk understands that nobody intends to. It is a courtesy, and the desk extends it.”" },
    { t: 'p', text: "He did not say anything. He was looking at the fire door, at the small wired window in it, and he could feel exactly how big the thing was that she had just set down, and that she had set it down as if it were a saucer. The desk had been closed before, by exams and by other people’s rules. It had never once shut itself for Kelsey. Nobody had asked it to. Kelsey had said, eleven days ago, that she did not want rules. And here was the desk, at half past twelve, making a present of the one night he would not have known how to ask for." },
    { t: 'p', text: "“It will open at seven in the morning instead,” she said. “This morning. For breakfast. Off the street. The correspondent may bring an appetite and the accounting.”" },
    { t: 'p', text: "So that was the other half. It did not close; it moved. There would be no call tonight because there would be a breakfast first, in daylight, with eggs on the table, where nobody had to step out of a ballroom to take it. She was not giving the day up. She was only moving it to where it could not get onto Kelsey’s night. He understood that all at once, the whole way down, and he knew that she knew he would, and neither of them was going to say a word about it." },
    { t: 'set', fx: { flag: { deskClosedFormal: true, fridayBreakfast: true } } },
    { t: 'choice', id: 's4e7m2_closed', style: 'dialogue', prompt: "*The desk has ruled.*", options: [
      { tag: 'Desk', text: "“Received.”",
        fx: { flag: { s4e7Closed: 'received' }, log: "Fri Apr 9, 12:33 AM, the end of the call. The desk closed itself for Kelsey's formal and opened for breakfast instead. I said received." },
        blocks: [
          { t: 'p', text: "“Received,” he said." },
          { t: 'p', text: "It was the desk’s kind of word, and he gave it back in the desk’s kind of voice, or near it. There was a very short silence on the line." },
          { t: 'p', text: "“Seven,” she said. “The desk will find the place and inform the correspondent. It asks only that he not be the first one there. It would like to be found sitting.”" }
        ] },
      { tag: 'Plain', text: "“That’s decent of the desk.”",
        fx: { flag: { s4e7Closed: 'decent' }, log: "Fri Apr 9, 12:33 AM, the end of the call. The desk closed itself for Kelsey's formal and opened for breakfast instead. I told it that was decent." },
        blocks: [
          { t: 'p', text: "“That’s decent of the desk,” he said." },
          { t: 'p', text: "“The desk is occasionally decent. It does not care to be thanked for it.” The clerk’s voice was a shade quicker than it needed to be. “Seven. It will find the place and inform the correspondent.”" }
        ] },
      { tag: 'Appetite', text: "“Breakfast.”",
        fx: { flag: { s4e7Closed: 'breakfast' }, log: "Fri Apr 9, 12:33 AM, the end of the call. The desk closed itself for Kelsey's formal and opened for breakfast instead. I said: breakfast." },
        blocks: [
          { t: 'p', text: "“Breakfast,” he said. It was the half of it he could pick up without his voice doing anything." },
          { t: 'p', text: "“Seven. The desk will find the place.” A beat. “It has rarely seen the correspondent before nine in the morning. It is prepared to be disappointed.”" }
        ] }
    ] },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "The clasp clicked, and the screen said *19:04.* He sat on the stair a while with the phone on his knee. Seventy-two. It was the same number it had been at a quarter past twelve; nothing had been added to it. He went back up the hall in his socks and lay down, and at twelve fifty a text came in with an address on South Walnut and nothing else, not even a period." },
    { t: 'card', kind: 'time', text: "5:15 AM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "56.", time: 'Fri 5:15 AM' }
    ] },
    { t: 'choice', id: 's4e7m3_sully', style: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', time: 'Fri 5:15 AM', prompt: "*56.*", options: [
      { tag: 'The number', text: "“56.”", sms: "56.",
        fx: { flag: { s4e7Sully: 'same' }, log: "Fri Apr 9, 5:15 AM. Sully sent 56. I sent it back." },
        blocks: [ { t: 'p', text: "He sent it back with one thumb and did not go back to sleep. He had an alarm set for six fifteen, which he had not done since two-a-days, and he lay and waited for it." } ] },
      { tag: 'The news', text: "“56. Formal tonight.”", sms: "56. Formal tonight.",
        fx: { flag: { s4e7Sully: 'formal' }, log: "Fri Apr 9, 5:15 AM. Sully sent 56. I sent it back and told him about the formal." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "dance bad on purpose. its kinder", time: 'Fri 5:16 AM' }
          ] },
          { t: 'p', text: "Through the wall, the bedspring. Wes lay and looked at the ceiling. He had an alarm set for six fifteen, which he had not done since two-a-days, and he did not need it." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "South Walnut Street · 7:05 AM" },
    { t: 'p', text: "It was past the tracks, a mile south of anything with Greek letters on it: a low building with a gravel lot and a sign that said EAT, and under that, in smaller letters, as if someone had thought it over, BREAKFAST ALL DAY. The morning was cool and very clear. There were four pickups in the lot and a county truck with a light bar, and his Accord, and no navy Saab, because she had walked or been dropped off or arrived by some means of her own that he would not be told about." },
    { t: 'p', text: "Inside there was a counter with a pie case at the end of it, and a row of vinyl booths the color of a catcher’s mitt, and a road crew in orange vests taking up the two tables by the window. There were three old men at the counter in seed caps, and they turned round together when the door went, looked him over, and turned back. Nobody in the room was under forty. She had found the one place in Bloomington where neither house would turn up before nine, and it had taken her twenty minutes in the middle of the night." },
    { t: 'p', text: "She was in the back booth, facing the door, in the camel coat. There were three newspapers squared at her left elbow, in a stack, and a fourth open in front of her, and a cup. She looked up when he was halfway down the aisle. She did not smile. She did the other thing, the one where her eyes went to his collar and then his hair and then, briefly, his shoes, as if she were checking a proof." },
    { t: 'p', text: "“Seven-oh-five,” she said. “The desk had him down for a quarter past. It has lost a dollar to itself.”" },
    { t: 'p', text: "“I set an alarm.”" },
    { t: 'p', text: "“He set an *alarm.*” She folded the open paper in half, and then in half again. “Sit down, Kincaid. You look like a person who has been told there is a morning and has come to see.”" },
    { t: 'p', text: "He sat. The vinyl was cold through his jeans. It came to him, pulling the menu out from behind the napkin holder, that he had never eaten a meal alone with her anywhere but the Commons. That was under the clock, with half the freshman class going by with trays. Otherwise there were stairs and a porch and a telephone. He looked at the menu so as not to look at that." },
    { t: 'p', text: "The waitress came with the pot. She was sixty or so and had a pencil in her hair that she had clearly forgotten about, and she poured his coffee without asking whether he wanted any." },
    { t: 'p', text: "“You know what you want, hon, or do you need a minute with it?”" },
    { t: 'p', text: "“Two eggs over medium, bacon, wheat toast. Please.”" },
    { t: 'p', text: "“And you’re set, sweetheart? You don’t want anything on that toast but toast?”" },
    { t: 'p', text: "“I am entirely content. Thank you,” Caroline said, and the waitress looked at her for a second, the way people did, deciding whether they had been made fun of, and decided they had not, and went." },
    { t: 'p', text: "“You’re having toast,” he said." },
    { t: 'p', text: "“The desk is having toast and one poached egg, which is on its way and which it ordered at ten to seven, before witnesses. The correspondent was told to bring an appetite. Nobody told the desk.” She moved her cup an inch to the left to make room for his elbows, which he had put on the table. “Now. The desk has been reading about your party.”" },
    { t: 'p', text: "And there it was. She had not said good morning to him. This was how she said it." },
    { t: 'p', text: "“It’s got one?”" },
    { t: 'p', text: "“It has five. For one seat.” She laid a finger on the top paper of the stack, which was the *Star.* “The fourth of May. A senator who had the seat until a dozen years ago and has come back for it, the way one comes back for an umbrella. A former congressman. A state senator. And two businessmen, a Mr. Bates and a Mr. Behney, who the desk gathers have each looked at Washington and concluded that what it lacks is them.” She lifted the finger. “Five candidates. It is practically a democracy.”" },
    { t: 'p', text: "“And what’s your party got?”" },
    { t: 'p', text: "“The desk’s party,” she said, with dignity, “has dispensed with the electorate as a matter of efficiency.”" },
    { t: 'p', text: "He laughed into the coffee. It was too hot and he did it anyway." },
    { t: 'p', text: "“Bayh quit in *February,*” he said. “Right on top of the deadline. And nobody got on the ballot.”" },
    { t: 'p', text: "“Nobody got on. So there is no primary. There is a committee, of the state party, which will meet in a room and choose, and the desk will be informed of its own nominee by the newspapers.” She turned her cup a little by the handle. “Everyone says the congressman from Evansville. Everyone has been saying it for seven weeks. Nobody has voted for him, because nobody is going to be asked.”" },
    { t: 'p', text: "“You’re going to get a senator the way you get a Kappa president.”" },
    { t: 'p', text: "“The desk’s mother was elected by a single vote, Kincaid. It was a far more open contest than this one.” But the corner of her mouth had gone. “You vote in Hamilton County. It is your first primary. The desk would like to know what the correspondent intends to do with it.”" },
    { t: 'choice', id: 's4e7c2_primary', style: 'dialogue', prompt: "*Five candidates. One seat. His first primary.*", options: [
      { tag: 'Coats', text: "“Coats. He’s held the seat. He knows where the cloakroom is.”",
        fx: { flag: { s4e7Primary: 'coats', primaryBanter: true }, log: "Fri Apr 9, breakfast. The May primary. I said Coats: he's held the seat, he knows where the cloakroom is." },
        blocks: [
          { t: 'p', text: "“Coats,” he said. “He’s held the seat. He knows where the cloakroom is.”" },
          { t: 'p', text: "“He knew where it was a dozen years ago. They may have moved it.” She said it mildly. “The desk grants experience. It does. It observes only that the correspondent is nineteen years old, has been handed the first primary ballot of his life with five names on it, and has looked down the list for the one who has already had a turn.”" },
          { t: 'p', text: "“That’s not—I’m picking the guy who can do the job on the first day.”" },
          { t: 'p', text: "“You are picking the returning furniture. It is a respectable instinct. It is how Lake Forest chooses everything.” She took a small bite of toast and attended to it. “The desk merely notes that a young man who has spent a year telling it that institutions ought to be made to answer has found one that went away for twelve years and proposes to let it back in without a question.”" },
          { t: 'p', text: "“I’ve got a question. I’ve got five of them. I get to ask them on the fourth of May, in a booth, with a pen. Who do you get to ask?”" },
          { t: 'p', text: "She opened her mouth and then, visibly, closed it. “A committee,” she said. “By letter. The desk concedes the pen.”" },
          { t: 'p', text: "He had the pen. She had the furniture. He was going to hear *returning furniture* every time the man’s name came up until November, and he knew it, and so did she." }
        ] },
      { tag: 'Stutzman', text: "“Stutzman. Somebody under fifty who’s actually been living here.”",
        fx: { flag: { s4e7Primary: 'stutzman', primaryBanter: true }, log: "Fri Apr 9, breakfast. The May primary. I said Stutzman: somebody under fifty who's actually been living here." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.politics': 1 } } } ] },
          { t: 'p', text: "“Stutzman,” he said. “The state senator. Somebody under fifty who’s actually been living here.”" },
          { t: 'p', text: "“Ah.” She set the toast down. “So the correspondent’s standard for the United States Senate is a birthday and an address.”" },
          { t: 'p', text: "“My standard is he’s been in Indiana while Indiana was happening.”" },
          { t: 'p', text: "“That is a real point and the desk will not pretend otherwise. A man who wants the seat back might have stayed in the state.” She waited a beat. “But it is one point, and you have said it as if it were two. *Under fifty* is not a qualification, Kincaid. It is a thing that happens to everyone and then stops. The correspondent has been nineteen for exactly one month and is already holding a man’s age against him from the other direction.”" },
          { t: 'p', text: "“I’m not holding it against—fine. Strike the fifty. He lives here. That’s the argument.”" },
          { t: 'p', text: "“Struck. The address stands.” She picked the toast up again. “The desk will say this for your party: it is at least having the argument in front of people.”" },
          { t: 'p', text: "“And yours is having it in a room.”" },
          { t: 'p', text: "“Mine is having it in a room,” she agreed, “and has not asked the desk to bring a chair.”" },
        ] },
      { tag: 'No ballot', text: "“I haven’t sent for the ballot.”",
        fx: { flag: { s4e7Primary: 'noballot', primaryBanter: true }, log: "Fri Apr 9, breakfast. The May primary. I admitted I haven't sent for the ballot. She did not let it go." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) > -10", then: [ { t: 'set', fx: { stat: { 'wes.politics': -1 } } } ] },
          { t: 'p', text: "“I haven’t sent for the ballot,” he said." },
          { t: 'p', text: "She put her cup down in its saucer. She did it very gently, the way you would set down something that might go off." },
          { t: 'p', text: "“He has not sent for the ballot.”" },
          { t: 'p', text: "“It’s absentee. There’s a form. It goes to the clerk in Noblesville and they mail you—”" },
          { t: 'p', text: "“Nineteen years old,” she said, to the pie case, with real pleasure. “A history major. He has an opinion about the Congress of Vienna. He has been heard in a seminar room, by witnesses, on the subject of whether people matter or only forces. And the first time the state of Indiana offers to count him, he has not *sent for the ballot.*”" },
          { t: 'p', text: "“I’ve had a hearing. I’ve had midterms. I’ve had a house on probation and a—I’ve been a little busy, okay?”" },
          { t: 'p', text: "“So has everyone who has ever not voted. It is the whole history of the practice.”" },
          { t: 'p', text: "“That’s not fair.” It came out harder than breakfast called for, and one of the road crew glanced round. He lowered it and it stayed hard. “You don’t even have a primary. You’re sitting there with a committee. I’ve got a ballot I haven’t sent for and you’ve got a ballot that doesn’t *exist,* and somehow I’m the one who doesn’t care? I care. I’m going to do it today. I’ll print the form at Wells and I’ll walk it to the mailbox myself. I’ll send you a picture of the mailbox.”" },
          { t: 'p', text: "She had not moved. She was looking at him over the rim of the cup, which she had picked up again at some point and not drunk from, and she went on looking for about a second longer than the argument needed. There was no offence in her face, and nothing that looked like winning, either." },
          { t: 'p', text: "“The desk has no ballot,” she said then, quite evenly. “That is entered, and it stings, and you were right to say it.” She drank. “It will want to see the envelope, Kincaid. Not the mailbox. The envelope, with the stamp on.”" },
          { t: 'p', text: "He sat back. His ears were hot. He had been yelled at, sort of, and then he had yelled, sort of, and he had the feeling he sometimes had with her, that he had been led across a room to a particular spot and had only found it out by standing there." }
        ] }
    ] },
    { t: 'p', text: "His eggs came, and her one egg, in a white cup, with the pencil still in the waitress’s hair. He ate one of the eggs and a piece of the bacon and then mostly moved the rest. He had ordered like a person with an appetite, which was a thing he had had to remember to do for eleven days. She took the top off her egg with the side of her spoon in one stroke, like a person who had been taught, and if she saw what his fork was doing she did not file it." },
    { t: 'p', text: "The fourth paper, the one she had folded, was the *IDS.* It lay by her saucer with page three up. He could read it upside down: a box of two inches at the bottom of the page, under an ad for a tanning place, about bicycle racks. No name under it. She saw him read it and did not cover it, and did not turn it round for him either." },
    { t: 'p', text: "“Your house thing,” he said. “Their answer. When’s it due?”" },
    { t: 'p', text: "“Today.” She said it to the papers. “The chapter’s response is due at the Dean’s office in writing by five. At one minute past, a paper will telephone that office from a newsroom and ask it one question. Was it received.”" },
    { t: 'p', text: "“That’s it? One?”" },
    { t: 'p', text: "“It is the only one that has an answer today. If the answer is yes, the paper prints yes. If the answer is ‘we don’t comment,’ the paper prints the time at which it asked.” She salted the egg. “Either is a fact. One is merely shorter.”" },
    { t: 'p', text: "He thought of a long window on Jordan Avenue on Tuesday night, and a table behind it, and who had been standing at the head of it. She had looked through it one second longer than the rest of them. Neither of them had said so then, and neither of them said so now." },
    { t: 'p', text: "“They’ll make five,” he said." },
    { t: 'p', text: "“They will make four fifty-eight. It is that sort of house.” She said it without heat, as she might have told him which fork. “It will go over by hand, in a folder, carried by someone in a tie, and he will ask for a receipt and be given one. They are never late with paper. It is one of the two or three things they are really good at.”" },
    { t: 'p', text: "She ate a little of the egg. Then, in the same voice, looking at the spoon: “They have their alumni to dinner tomorrow night. Sixty of them, in blazers. There will be speeches about the roof.” The spoon went back into the cup. “The desk will be decorative.”" },
    { t: 'p', text: "He knew the word. It was an old one of hers, from a telephone call in November at three in the morning, and it had not been a joke that time. This morning she said it lightly, as one more thing on tomorrow’s calendar, and she had already gone on to her toast." },
    { t: 'p', text: "He let her get through one corner of it. Then he asked what he had been carrying since Tuesday." },
    { t: 'p', text: "“Did you answer Pohl?”" },
    { t: 'p', text: "The knife stopped. It started again." },
    { t: 'p', text: "“The desk has asked Miss Pohl for until the thirtieth.”" },
    { t: 'p', text: "“Of April.”" },
    { t: 'p', text: "“Of April. She was not delighted. She said the fall was filling up and that she had two sophomores who would take Greek life tomorrow and spell everyone’s name right.” The butter went on, edge to edge. “The desk gave its reason on Tuesday, on the telephone, and you heard it. The reason has not improved. It has only acquired a date. There is a hearing on the twenty-seventh, concerning a house on the street in question, and a ruling due by the thirtieth. One does not accept a beat on a street three weeks before one learns what the street is going to be.”" },
    { t: 'p', text: "It was a good reason. It was true, every word; it would have stood up in front of anybody. And it had another reason under it, which she had not said and was not going to. The house in question had her boyfriend’s letters on it, the ones she wore on a chain. The paper that was going to telephone at one minute past five had no name on it anywhere, and that was the same person who would be signing the other one. He saw all of it. She watched him see it, and went on buttering the toast." },
    { t: 'set', fx: { flag: { pohlDeadline: 'apr30' } } },
    { t: 'choice', id: 's4e7c3_pohl', style: 'dialogue', prompt: "*A byline. For the fall. Until the thirtieth.*", options: [
      { tag: 'Push', text: "“Sign it. You haven’t had your name on anything since September.”",
        fx: { flag: { s4e7Pohl: 'push' }, log: "Fri Apr 9, breakfast. Pohl's offer. I told her to sign it; she hasn't had her name on anything since September. It came out angrier than I planned." },
        blocks: [
          { t: 'p', text: "“Sign it,” he said. “You haven’t had your name on anything since September.”" },
          { t: 'p', text: "“The desk is aware of the month.”" },
          { t: 'p', text: "“I don’t think it is.” He put his fork down. He had not planned to, and now he had, and it was like stepping off a curb he had not seen. “I don’t think you are. You write better than anybody in that building. Not *for a freshman.* Anybody. I’ve read the ones with names on them; I read them every day, because I’m looking for you, and I can tell which two inches are yours from across a room, because they’re the only ones where every word had to fight to get in. And it runs under a tanning ad with nothing on it. For seven months. And she finally holds out the one thing you’ve wanted since before I knew you, and you ask for three more weeks, so you can be polite to a *calendar.*”" },
          { t: 'p', text: "It had got loud, for a diner. Not loud; but it had an edge on it that he heard only after it was out, and he felt his face go. He had been carrying that since about October. He had not known it was angry." },
          { t: 'p', text: "She did not answer at once. She was looking at him over the cup, steadily, with the toast forgotten in her other hand. She let it go on a beat too long, as if he had said something in a language she had not known he spoke, and she wanted to hear whether there was any more of it." },
          { t: 'p', text: "“The correspondent,” she said at last, “is cross on the desk’s behalf.” She looked at the clock over the pie case. “Before eight. With eggs.”" },
          { t: 'p', text: "“I’m not cross. I’m—yeah. Okay. I’m cross.”" },
          { t: 'p', text: "“He is cross.” She set the cup down, and something about her shoulders had changed; she sat for a moment like a person who has been handed a coat that turns out to be warm. “The date stands. The thirtieth. But the desk heard that, Kincaid. All of it. It would like that known.”" },
          { t: 'p', text: "He picked his fork back up, because he had to do something with his hand." }
        ] },
      { tag: 'Ask', text: "“What do you want to do?”",
        fx: { flag: { s4e7Pohl: 'ask' }, log: "Fri Apr 9, breakfast. Pohl's offer. I asked her what she wants to do. She said the desk was afraid someone would ask that." },
        blocks: [
          { t: 'p', text: "“What do you want to do?” he said." },
          { t: 'p', text: "He did not ask what she ought to do, or what was wise. She took that in. The knife lay down on the edge of the plate." },
          { t: 'p', text: "“The desk,” she said, “was afraid someone would ask that.”" },
          { t: 'p', text: "“Somebody should’ve.”" },
          { t: 'p', text: "“Nobody has. Miss Pohl asked whether it could. A number of people would ask whether it should, if they knew, which they do not.” She looked at the two inches under the tanning ad. “It wants its name on a thing. It has wanted that for a good deal longer than the correspondent has known it. It did not picture getting it this way: for the one subject on which it would have to leave out half of what it knows by the second paragraph.” She squared the folded paper to the edge of the table. “That is all the answer there is this morning. The desk would rather the correspondent had it than nobody.”" },
          { t: 'p', text: "“Then I’ve got it.”" },
          { t: 'p', text: "“Then you have.” And she picked the toast up as though nothing had been said at all." }
        ] },
      { tag: 'Leave it', text: "“It’s yours to answer.”",
        fx: { flag: { s4e7Pohl: 'leave' }, log: "Fri Apr 9, breakfast. Pohl's offer. I told her it's hers to answer. She said: how restful." },
        blocks: [
          { t: 'p', text: "“It’s yours to answer,” he said. “I’m not going to tell you what to do with your own name.”" },
          { t: 'p', text: "“How restful,” she said." },
          { t: 'p', text: "She let it sit a second, the word, and he knew where it was from and on which street she had last used it; and she knew he knew, and gave him one dry look across the toast to show there was no charge for it." },
          { t: 'p', text: "“The desk means that kindly. Mostly. Everyone else who knows of the offer has a view, and that is one person, and she is the one who made it.” She finished the corner. “It will answer on the thirtieth. It will tell the correspondent first, by telephone, before it tells Miss Pohl. That is not a courtesy. He would only find it out by reading the paper, and he would be insufferable.”" },
          { t: 'p', text: "“I’d be a little insufferable.”" },
          { t: 'p', text: "“You would cut it out and keep it,” she said, “in a book,” and reached for the jam." }
        ] }
    ] },
    { t: 'p', text: "The road crew got up all together and paid at the register one at a time. The old men at the counter were on to the price of diesel. It was twenty to eight and the light had come round the building and was lying across the end of their table, on the sugar and the ketchup and the three squared newspapers, and he had got through about half his plate. The waitress took it and said, “Something wrong with it, hon?” and he said no ma’am, it was good, and she filled his cup again without believing him." },
    { t: 'p', text: "“Tomorrow’s the mothers,” he said. He had not known he was going to say it. It seemed like something the accounting ought to have in it. “Kelsey’s mom and her grandmother are up for the weekend. There’s a dinner Saturday at seven, on the square. I’m on the list.” He turned his cup. “In pen.”" },
    { t: 'p', text: "“In pen again,” Caroline said." },
    { t: 'p', text: "She was looking at her toast. It was the last triangle, and she seemed to find it amusing." },
    { t: 'p', text: "“The desk remains in pencil.”" },
    { t: 'p', text: "She smiled, then; a small real one, at the toast and not at him. She had sent him something about pen and pencil once before, on Easter night, from a third floor in Lake Forest. She did not say so, and he did not either. She ate the toast. So she knew where he would be at seven o’clock on Saturday, and who with, and that it had been written down. It was nothing. It was one more line on his calendar that she had in her head next to her own." },
    { t: 'p', text: "At the register she paid for her egg and her toast and her coffee out of a small flat wallet, to the penny, and stood aside, and he paid for his. The desk did not treat and was not treated. The waitress looked from one of them to the other and plainly could not work out what she had been waiting on. She gave up and handed them each a mint." },
    { t: 'card', kind: 'time', text: "8:10 AM" },
    { t: 'p', text: "Out on the sidewalk the gravel lot was nearly empty, and the sun was on the tracks. A freight had gone through while they ate and he had not even heard it. She had the three newspapers under her arm and the fourth in her coat pocket, folded to the bike racks, and she stood on the walk with her free hand in the other pocket and looked north up Walnut toward the courthouse dome." },
    { t: 'p', text: "“You want a ride?” he said. “I’ve got the car.”" },
    { t: 'p', text: "“The desk will walk. It walked here. It thinks well on South Walnut; nobody knows it.” She turned, and gave him the proofreader’s look once more, collar and hair and shoes. Whatever she found, she let it stand." },
    { t: 'p', text: "“Go and be somebody’s date, Kincaid,” she said. “Be good at it.”" },
    { t: 'p', text: "He nodded." },
    { t: 'p', text: "“The desk is closed.”" },
    { t: 'p', text: "She went north. She did not look back, and she did not hurry, and the camel coat got smaller up the east side of Walnut Street past a muffler shop and a place that sold trophies. He stood by his car with the keys in his hand and watched her as far as the corner. Then he made himself stop, and got in, and sat a minute with the engine off. He had most of a day ahead of him. Tonight there would be no stair, and nobody had taken it from him. It had been handed to him across a table. He turned the key." },
    { t: 'card', kind: 'location', text: "A lecture hall · 11:12 AM" },
    { t: 'p', text: "It went along the back row off somebody’s laptop, the way a thing does: a girl with the *Times* open under her notes said “Oh, wow,” quietly, and the boy next to her leaned over, and then the boy next to him. Three minutes before class, in a hall that smelled of dry-erase marker, with the professor still untangling a cord. Wes got it fourth-hand and then, craning, off the screen itself." },
    { t: 'p', text: "Justice Stevens had told the White House he was retiring. The letter had gone over at ten thirty that morning. He would leave at the end of the term." },
    { t: 'p', text: "He had his phone out before the sentence was finished in his head. He was already down the contacts to the C’s. *Corrections Desk.* It was the single best item of the whole semester; it was a Supreme Court seat, on a Friday, in a midterm year; it was thirty-four years and Obama’s second seat in two years, and she would have six opinions about it and four of them would be about the coverage. He could hear exactly how she would say *Item.* His thumb was over the name." },
    { t: 'p', text: "Then he remembered. It had been three hours since a sidewalk on South Walnut. The telephone, the walk, the text." },
    { t: 'choice', id: 's4e7m4_stevens', style: 'action', prompt: "*Corrections Desk. The desk is closed.*", options: [
      { tag: 'Honor it', text: "Put the phone away.",
        fx: { flag: { s4e7Stevens: 'away', stevensUnfiled: true }, log: "Fri Apr 9, 11:12 AM. Justice Stevens is retiring. The desk was closed. I put the phone away." },
        blocks: [
          { t: 'p', text: "He put the phone face down on the fold-out desk, and then, because that was not far enough, into his jacket pocket, and then he took his hand out of the pocket." }
        ] },
      { tag: 'Almost', text: "Type it out. Delete it.",
        fx: { flag: { s4e7Stevens: 'typed', stevensUnfiled: true }, log: "Fri Apr 9, 11:12 AM. Justice Stevens is retiring. The desk was closed. I typed the item and deleted it." },
        blocks: [
          { t: 'p', text: "He typed it. *Item. Stevens.* It was two words and it looked like something you would shout up a stairwell. He looked at it sitting in the box over the keyboard, with her last text above it, an address on South Walnut and nothing else. Then he held the delete key down until the box was empty, and put the phone in his jacket." }
        ] }
    ] },
    { t: 'p', text: "The professor found the right end of the cord. The hall settled. Somewhere on the other side of campus she had certainly seen it; she had probably had it before the *Times* did, and she had nobody to say *Item* to either. He did not let himself go any farther into that than the one thought." },
    { t: 'p', text: "It was the first item in seven months he did not file." }
  ],
  next: 'fourwinds'
});
