// S6E02 careful — "Careful" — TIER-1 ★★ (DECISIONS S6E02-1, S6E02-4). Group A. sc 2, target 2,100, cap 2,250.
// Sat Sep 4, 2010, 9:20 to about 10:10 AM. The Saab, top up; the Bloomingfoods lot out on East Third, engine running; the corner of Tenth.
// FIXED, verbatim: "I want this to keep happening." / "We have to be careful." / "Of him hearing it from anyone. Including us."
// c1 ★ s6e02c1_careful (plain | who | after) -> s6Careful; sets s6SealingKiss, s6KissEra. The question (Q-2) is asked on all three.
// fx (fixed, guarded): caroline.trust +1 (<45), wes.want +1 (<35), wantQ +1, caroline.steps +1 (C2).
// K3 the sealing kiss (hers; his hand put at her jaw by her); K4 the seat belt (hers). Kissing only. Nothing below the collarbone but her palm on his chest.
// E1 READ: P2 (s6KissAfter: nothing | okay | name), P3 (s6WhatYouWant: plain | promise | quiet), P4 (s6TruePart: which | okay | other). One block each.
// SHE DOES NOT MENTION COURTNEY IN ANY FORM. The silence is played in his interior only; the name is not printed in this scene.
// NEVER: a list or numbering of rules; "what are we"; "last night"; "not yet"; a kiss at the Tenth curb; "I love you"; narration that she has decided anything.
// Budgets: her "Wes" x1; his "Caroline" x0. Caroline exterior only; no contractions.
// REVISION (S6E02-9): Reid is at the lake until SUNDAY night; her road report says so. (S6E02-15): CALL #139, Sat 11:05 PM, an ordinary late call
//    (calls.count +1 -> 139); HE tells her at the start that he is on the porch with company (the "cannot talk freely" habit, his half; hers is in the_sixth).
// Scene order: next is now a_day_not_a_promise (her_own_room has moved to Sunday night, after it).
PART('careful', {
  title: "Careful",
  location: "East Third Street · the Bloomingfoods lot",
  time: 'Sat Sep 4, 2010 · 9:20 AM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "With the top up the Saab was a different room. It was smaller and darker, and it had a ceiling. He had ridden in it for a year with the sky on, and now the canvas sat four inches over his head, and he could hear her breathe." },
    { t: 'p', text: "She went east on Third. It was six minutes. She drove them at the limit, with both hands, past the stadium lots and the car wash and a church with its sign already changed for Sunday." },
    // E1 READ P2 — s6KissAfter (nothing | okay | name): the first words between them since "I won't."
    { t: 'if', cond: "f.s6KissAfter === 'okay'", then: [
      { t: 'p', text: "“You are going to say ‘okay,’” she said, at the second light. “I can see it coming up the road.”" },
      { t: 'p', text: "He had been going to say it. He shut his mouth on it and drank some coffee, and one corner of her mouth went in." }
    ], else: [
      { t: 'if', cond: "f.s6KissAfter === 'name'", then: [
        { t: 'p', text: "“You are permitted the name,” she said, at the second light. “Not in that room.”" },
        { t: 'p', text: "She meant the library. At the gate it had been the one word he had, when she sat back with both hands on the wheel, and she had told him that she knew, and that she had been there. Now she had ruled on it as on a point of usage, where it could go and where it could not." },
        { t: 'p', text: "He did not use it. It was enough for the present to have been told." }
      ], else: [
        { t: 'p', text: "“What is in this?” he said, at the second light. They were the first words between them since the curb." },
        { t: 'p', text: "“Coffee. I asked for it black. I was asked whether I was sure.”" },
        { t: 'p', text: "He drank some. He had said nothing at the gate about what happened there, and he said nothing about it now. One corner of her mouth went in. She had noticed, and that was as much as she meant to say about it." }
      ] }
    ] },
    { t: 'p', text: "The co-op sat back from the road behind its own lot. She did not take the first row. She drove to the far end and backed in, nose out, between a pickup with a ladder rack and a cart corral, and she left the engine running." },
    { t: 'p', text: "It was Saturday morning, and the lot was full of people with canvas bags. A man was loading mulch into a hatchback, a bag at a time, and setting each one down as if it could be hurt. A woman went by with a child on her hip and a flat of something green. There were bicycles chained to a rail. None of these people had ever been on North Jordan. Nobody here was nineteen, or had a house." },
    { t: 'p', text: "She did not unbuckle her belt. She held her cup in both hands and turned it, a quarter turn, and another. The black wire on her watchband went round with it." },
    { t: 'p', text: "Then she spoke, to the windshield first and to him second." },
    { t: 'p', text: "“I want this to keep happening.”" },
    { t: 'p', text: "She said it plainly, at the pitch she used for a headline. She put no clause in front of it and none after. It was the most direct sentence she had given him in a year. It sat in the car with the engine running under it." },
    { t: 'p', text: "“So do I,” he said." },
    { t: 'p', text: "It was three words, and there was nothing else in him to put beside them. She must have heard that. She looked at him. She looked at him for long enough that the man with the mulch set down two more bags." },
    { t: 'p', text: "“Wes,” she said." },
    { t: 'p', text: "Nothing came after it. She turned the cup once more and looked at the windshield again." },
    { t: 'p', text: "“We have to be careful.”" },
    { t: 'choice', id: 's6e02c1_careful', style: 'dialogue', prompt: "“We have to be careful.”", options: [
      { tag: 'Plain', text: "“Careful of what?”",
        fx: { flag: { s6Careful: 'plain', s6SealingKiss: true, s6KissEra: true }, log: "Sat Sep 4. In a grocery lot on East Third she said we had to be careful. I asked her of what." },
        blocks: [
          { t: 'p', text: "“Careful of what?”" },
          { t: 'p', text: "He asked it flat, as he had asked the other one at the gate. He did not lean on any word of it." },
          { t: 'p', text: "“Of him hearing it from anyone,” she said. “Including us.”" }
        ] },
      { tag: 'Push', text: "“Careful of what. Or of who.”",
        fx: { flag: { s6Careful: 'who', s6SealingKiss: true, s6KissEra: true }, log: "Sat Sep 4. In a grocery lot on East Third she said we had to be careful. I asked her of what, or of who." },
        blocks: [
          { t: 'p', text: "“Careful of what,” he said. “Or of who.”" },
          { t: 'p', text: "She heard the second half. He saw her hear it. Her eyes came off the windshield and went to the pickup’s ladder rack and came back. Then she answered the first half." },
          { t: 'p', text: "“Of him hearing it from anyone,” she said. “Including us.”" }
        ] },
      { tag: 'Wait', text: "Let her finish all of it. Then ask.",
        fx: { flag: { s6Careful: 'after', s6SealingKiss: true, s6KissEra: true }, log: "Sat Sep 4. In a grocery lot on East Third she said we had to be careful. I let her finish, and then I asked her of what." },
        blocks: [
          { t: 'p', text: "He said nothing. He let her have the room, and she took it." },
          { t: 'p', text: "“Reid cannot hear it. Not from the row, and not from my face. I have a very poor face for it. I have had it looked at.”" },
          { t: 'p', text: "She drank some coffee." },
          { t: 'p', text: "“Not where your brothers live. Not where he does. This morning I sat in your library for nine minutes in order to be seen sitting in it, and that is all that room is good for now.” She turned the cup. “And anyone who knows either of us is a witness. I counted them on the way here. It is most of the town.”" },
          { t: 'p', text: "The man with the mulch shut his hatch. She had come to the end of it." },
          { t: 'p', text: "“Careful of what?” he said." },
          { t: 'p', text: "“I wondered when.” She did not smile. “Of him hearing it from anyone. Including us.”" }
        ] }
    ] },
    { t: 'if', cond: "f.s6Careful !== 'after'", then: [
      { t: 'p', text: "She let that stand a moment. Then she went on, and it was not a list. She said it as she would have told him the way to a house." },
      { t: 'p', text: "“He cannot hear it. Not from the row, and not from my face. I have a very poor face for it. I have had it looked at.”" },
      { t: 'p', text: "She drank some coffee." },
      { t: 'p', text: "“Not where your brothers live. Not where he does. This morning I sat in your library for nine minutes in order to be seen sitting in it, and that is all that room is good for now.” She turned the cup. “And anyone who knows either of us is a witness. I counted them on the way here. It is most of the town.”" },
      { t: 'p', text: "The man with the mulch shut his hatch." }
    ] },
    { t: 'set', fx: { stat: { 'wantQ': 1 } } },
    { t: 'p', text: "“The rest I shall tell you as it comes up,” she said. “It will come up.”" },
    // E1 READ P3 — s6WhatYouWant (plain | promise | quiet): one interior sentence on the second question.
    { t: 'if', cond: "f.s6WhatYouWant === 'promise'", then: [
      { t: 'p', text: "That made two questions in two days, and it was the second since he had told her in Chicago that he would ask." }
    ], else: [
      { t: 'if', cond: "f.s6WhatYouWant === 'quiet'", then: [
        { t: 'p', text: "That made two questions in two days, and this one he had not needed her name to carry." }
      ], else: [
        { t: 'p', text: "That made two questions in two days, and he had put both of them flat." }
      ] }
    ] },
    { t: 'p', text: "He did not ask a third." },
    { t: 'p', text: "There was a third. It had been in the car since the corner of Tenth. She had sat at a table in the Union yesterday at half past twelve, with a newspaper, while her boyfriend told Thursday night back to the two of them, from the pong table to the third floor, and was proud of it. She had turned a page. Whether she had already had it from somebody else by then, Wes did not know and would not find out. Nine hours after that lunch she had driven him to a gate." },
    { t: 'p', text: "She had not said a word about it then, and she was not saying one now. He waited for it. He waited through the cup going round in her hands, and through the witnesses, and through the count of the town. It was in the car like a third coffee. She drank her own around it. There was a yellow dress in it and a staircase and twenty to six in the morning, and she had the outline of all that, and she looked through the windshield at a cart corral." },
    { t: 'p', text: "He understood by degrees that he was not going to be handed it. He understood too that not being handed it was not the same as being let off. If she had asked him he would have had something to do. He would have had to answer. What she gave him was a parking lot, and her profile, and a thing he could not thank her for, since nobody had mentioned it." },
    { t: 'p', text: "He did not raise it. It was hers to raise." },
    { t: 'p', text: "“That is what I have,” she said, “for a Saturday.”" },
    // E1 READ P4 — s6TruePart (which | okay | other): his word when she is done.
    { t: 'if', cond: "f.s6TruePart === 'okay'", then: [
      { t: 'p', text: "“Okay,” he said." },
      { t: 'p', text: "“That word is going to be worn through by October.”" }
    ], else: [
      { t: 'if', cond: "f.s6TruePart === 'other'", then: [
        { t: 'p', text: "“I can be competent,” he said." },
        { t: 'p', text: "It was her word. She had given it to him at a porch rail on Thursday, for the half of a speech that he had built and had told her he was sorry for. He handed it back to her now as a thing that she could use." },
        { t: 'p', text: "“I know that you can. I watched.”" },
        { t: 'p', text: "She said it to the windshield. On Thursday the word had sounded like a thing she was sorry to have taught him. This morning she had work for it." }
      ], else: [
        { t: 'p', text: "“All right,” he said." },
        { t: 'p', text: "She let it stand." }
      ] }
    ] },
    { t: 'p', text: "She set her cup on the dashboard, up against the glass. She looked in the mirror. Then she turned her head and looked at the lot, all of it, from the store doors along the first row and down the second, as she might have read a column for a wrong date. She did it without any embarrassment. She did not pretend to be looking for anything else." },
    { t: 'p', text: "It was that look that told him what careful was going to be. It was going to be this: her eyes going over a place and coming back, every time, before anything. She would be as good at it as she was at the rest." },
    { t: 'p', text: "Then she pressed the catch on her belt and let it run back, and turned in the seat, and kissed him." },
    { t: 'p', text: "It was shorter than the gate, and surer. She had not had to find out anything this time. Her mouth tasted of coffee and not of peppermint, and it was warm from the cup. Her hand took hold of his collar, on the left side, and held it shut, as if he might otherwise get out." },
    { t: 'p', text: "His own hands were on his knees. He had put them there without thinking. She reached down for the right one, without looking and without taking her mouth from his, and lifted it, and put it against her jaw. Then she let go of it. It was the first time she had ever told his hand anything at all." },
    { t: 'p', text: "He held her face. The bone of it was small under his palm, and warm, and it moved when she kissed him. He could feel her pulse with the heel of his hand, under the ear. It was going faster than her mouth was." },
    { t: 'p', text: "She ended it. She went back three inches and stayed there, with her fist still in his collar. The wire on her watchband lay against the side of his neck. It was cold, and for a second he felt every turn of it." },
    { t: 'p', text: "“Yes,” she said, to nothing he had asked." },
    { t: 'if', cond: "(s['caroline.trust'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.trust': 1 } } } ] },
    { t: 'if', cond: "(s['wes.want'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'wes.want': 1 } } } ] },
    { t: 'set', fx: { stat: { 'caroline.steps': 1 } } },
    { t: 'p', text: "She let his collar go and smoothed it once with two fingers. She sat round to the front. She drew the belt across and buckled it, and took her cup down from the glass and found that it was empty, and put it between her knees. She pushed in the clutch and put the car in reverse." },
    { t: 'p', text: "The car did not move. Her hand stayed on the shifter." },
    { t: 'p', text: "“Once more,” she said. “Then I am a person with a newspaper.”" },
    { t: 'p', text: "She took it out of gear and leaned across to him as she was. The belt let her come about a foot. Then it locked, with a small flat sound, and held her by the shoulder six inches short of his mouth, with her chin up and her eyes already half shut." },
    { t: 'p', text: "She opened her eyes. She looked down at the strap across her chest." },
    { t: 'p', text: "She said one word. It was not a word that the *Daily Student* could have printed, and she gave it every consonant it had, clearly, as if it were being taken down." },
    { t: 'p', text: "He laughed. He could not have stopped it. She found the catch with her thumb, and the belt ran back, and she came the last six inches very fast and kissed him while he was still laughing. Then she was laughing as well. It was not a sound she made in company. It was low and unsteady, and it went into his mouth. He had heard her laugh down a telephone on a hundred nights and across a porch on a dozen. He had not known that it could be felt." },
    { t: 'p', text: "This one she did not end so neatly. It ran out. They stayed where they were, an inch apart, breathing, while a boy in an apron brought in a train of carts across the top of the lot with a noise like a freight yard." },
    { t: 'p', text: "“There,” she said. She sat back and buckled the belt for the second time, and pulled it twice to see that it would hold. “That is very tiresome. I do not see how people get anything done.”" },
    { t: 'p', text: "She backed out of the space and drove him home." },
    { t: 'p', text: "Going west she gave him the arrangements. She gave them in the order of the clock. She had the desk on Tuesday and on Thursday. There was a budget meeting at four tomorrow that would run to six." },
    { t: 'p', text: "“Reid is at the lake until tomorrow night. He telephoned at eight. I am told that the water is cold.”" },
    { t: 'p', text: "It was a road report. She gave it in the voice she kept for company, the pleasant level one, and for half a block it was a different car. He could have been anyone she was giving a lift. Then they passed the car wash, and it was the Saab again. Her mouth was still a little out of order. She put the back of her wrist against it at a red light, and looked at the wrist." },
    { t: 'p', text: "He looked at her. He had not meant anything by it." },
    { t: 'p', text: "“Monday,” she said. “I have not decided. Do not look at me as though I had.”" },
    { t: 'p', text: "He looked at the road. He had been told on a Saturday in August not to ask about Chicago again, and he had not, for seven days. He did not ask now." },
    { t: 'p', text: "She did not take him to his house. She stopped on Tenth, twenty yards short of the corner, at the curb, in daylight, and kept her hands on the wheel. A girl was crossing in front of them with a laundry basket on her hip and a box of detergent on top of it. The girl looked at the car, as people did. It was a good-looking car." },
    { t: 'p', text: "“Kincaid,” Caroline said." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "They said it for the street. He got out, and took her cup with his own, since she had no place for it. The door shut like a good suitcase. She pulled away without looking at him and turned north." },
    { t: 'p', text: "He walked up Jordan with two empty paper cups, one inside the other. The row was getting up. On a porch across the way a boy in boxer shorts was looking at a keg as though it owed him money. Wes had her coffee on his mouth, and a ring of small cold marks drying on the side of his neck, and he had the word. He turned it over, all the way up the street, as she had turned the cup. He was still doing it when he reached his own walk." },
    { t: 'card', kind: 'time', text: "11:05 PM" },
    { t: 'p', text: "The telephone rang at five past eleven. It had rung at about that hour on a hundred and thirty-eight nights before this one, and he had wondered since ten o’clock whether a parking lot had put a stop to it. It had not. He was on the porch, in the chair with the tape on it. Sully was on the rail with a Coke, and Naveen was on the end post with his laptop." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 11:05 PM' }
    ] },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock. I’m on the porch. Sully’s on the rail, and Naveen.”" },
    { t: 'p', text: "He said that first, before she could say anything that a porch ought not to hear half of. Nobody had made a rule of it. It was only what he owed her now, at the start of a call, and he found that he had known it without being told." },
    { t: 'p', text: "“Then I shall do the talking, and you will say ‘yes’ and ‘no,’ like a witness. I am in my room, and the door is shut. The lamp is on. I have forty inches of school board under it, and a board member who said ‘irregardless’ twice into a microphone.”" },
    { t: 'p', text: "She talked for half an hour. It was the call they had had since June. She gave him the board, and a levy, and a man who wanted a variance for a sign, and she asked whether a person could be quoted saying ‘irregardless’ without its looking like malice. He said yes, and no, and once he said, “Sixty watts,” and she said that it was, and that it was sufficient. Nothing in his half of it would have told the porch that anything had happened that morning. Once she stopped in the middle of the levy. He heard her breathe. Then she went on with the levy." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Sully did not look round. “School board?”" },
    { t: 'p', text: "“Forty inches.”" },
    { t: 'p', text: "“Jesus,” said Sully, with respect, and drank his Coke." }
  ],
  next: 'a_day_not_a_promise'
});
