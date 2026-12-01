PART('lot_fight', {
  title: "Careful",
  location: "The Briscoe lot · the far row, under the one light that works",
  time: 'Sun Oct 25, 2009 · 10:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sunday night the fourth-floor lounge had a rerun on, and five people not watching it. He was one of them. He was hungry, and somebody was seeing to that." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "getting food. u want. say yes", time: 'Sun 10:20 PM' },
      { from: 'wes', text: "yes", time: 'Sun 10:21 PM' }
    ] },
    { t: 'p', text: "At 10:52 the phone went again, and it was not her." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The lot. Now, please.", time: 'Sun 10:52 PM' }
    ] },
    { t: 'p', text: "He read it standing up. He did not remember standing up." },
    { t: 'p', text: "There was no *Correction* on the front of it. There was no desk in it, and no Mr. Kincaid. He had six weeks of her in that thread, and in six weeks she had never once sent him anywhere. It was the *please* that told him how bad it was." },
    { t: 'p', text: "He took the north stairs. On three he walked across the clean square and did not look at it. He went out by the dock door, which had no desk at it and no book." },
    { t: 'p', text: "The far row was the one along Fee Lane. It had four lights and one of them worked, and that one buzzed. Under it stood a silver Accord, backed in, and beside the Accord a Saab with a canvas top, nosed in, so that the two cars faced opposite ways. She had put it where she always put it. Nobody was parked within sixty yards of either one." },
    { t: 'p', text: "She was against the Saab’s rear fender with her arms crossed. The wax jacket was done up to the neck. She had no newspaper and no notebook. He looked for the pencil, and there was no pencil. He had seen her with nothing in her hands once before, and that morning a boy had been in an ambulance." },
    { t: 'p', text: "He stopped at the far corner of his own car. That left the width of an Accord between them. Neither of them did anything about it." },
    { t: 'p', text: "“You’ve parked in the same spot since September,” said Caroline." },
    { t: 'p', text: "“I’m a creature of habit.”" },
    { t: 'p', text: "“You’re a creature of exits. It’s the spot nearest the road.”" },
    { t: 'p', text: "“Area Woman Notices.”" },
    { t: 'p', text: "“Don’t do me to me.”" },
    { t: 'p', text: "He laughed. It was out before he had looked at her properly. One corner of her mouth went with it, and she took the corner back. It had been almost a knock. It was the last easy thing." },
    { t: 'p', text: "“There is a book.”" },
    { t: 'p', text: "He kept his hands in the Carhartt and said nothing." },
    { t: 'p', text: "“At about ten o’clock last night a pledge told his chapter president that the Briscoe front desk keeps a guest book. That it’s ruled off by hand. With a ruler.” She gave it as she would have given it to an editor, in order, with nothing on it. “I heard that at 1:52 this afternoon. I’m telling you the minute so you know I’m not guessing.”" },
    { t: 'p', text: "She did not say who she had heard it from. There was one person it could have been, and rule four stood between the two cars like a third party." },
    { t: 'if', cond: "f.toldCarolineNames", then: [
      { t: 'p', text: "“You gave me two names on Tuesday. I said I had to get it from where it lives. I have spent five days working out how to ask a university for a page without saying which page.” Each word was set down separately. “And the house across from yours has known since last night exactly where it lives. So I am behind the people on it. I have never in my life been behind the people on it.”" }
    ], else: [
      { t: 'if', cond: "f.names === 'never'", then: [
        { t: 'p', text: "“On Tuesday you asked me what the oldest thing on my shelf was. I went home and thought about that for an hour. It was a very good question.” Each word was set down separately. “It was also a door you shut on my hand. I know now what was eight inches from it. I learned it this afternoon. After Tanner Hollis. After Garrett Strickland.”" }
      ], else: [
        { t: 'p', text: "“You said, *when it’s mine to hand you, you’re first.*” She had it word for word. She would. “I’m not first, Kincaid. I’m after Tanner Hollis. I’m after Garrett Strickland. I found out what you were holding from the one person I can’t ask a follow-up.”" }
      ] }
    ] },
    { t: 'p', text: "A car went by on Seventeenth, a long way off. Neither of them looked at it." },
    { t: 'p', text: "“So I want a name. Not for print. Not for the notebook; you’ll have noticed that I didn’t bring it. For me. So that I can go to a person and ask for a page the way a page is asked for, before the people on it decide it was never there.” Her arms tightened. “A document I can’t trace is a rumor with a ruled line under it.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "She waited for the rest. With him there was usually a more interesting question along in a moment. There wasn’t one." },
    { t: 'p', text: "“The person has a job,” he said. “As of two weeks ago the job has a written warning on it. And she didn’t show it to a newspaper. She showed it to me.”" },
    { t: 'p', text: "*She.*" },
    { t: 'p', text: "It was not news to either of them. The air changed anyway, as it does when a door is opened in another part of a house." },
    { t: 'p', text: "“I didn’t say *she,*” said Caroline." },
    { t: 'p', text: "“No. I did.” He heard how it sounded, and went on anyway. “You don’t know who—”" },
    { t: 'p', text: "“I know who keeps a book at a desk with a ruler. I’ve signed it.” Her chin came up a quarter inch. “In very small writing.”" },
    { t: 'p', text: "He heard that go by. She had carried the binder into it herself and walked on past. He did not think she knew what she had set down." },
    { t: 'p', text: "“Then you don’t need me.”" },
    { t: 'p', text: "“I need you to *say* it. I can’t go to a person on a deduction, Kincaid. I can go on an introduction. That’s the whole difference between a reporter and somebody who reads binders.”" },
    { t: 'p', text: "“Then you know what you’re asking.”" },
    { t: 'p', text: "His hands had come out of his pockets. He did not know when. He was not a person who talked with his hands. The right one was open in the air between the two cars, palm up, as if the thing he meant were sitting on it and she had only to look." },
    { t: 'p', text: "“Your paper has my name in it. It doesn’t have yours. I agreed to that, and I’d agree to it again tomorrow. So I get to say this.” The hand turned over. “You’re asking me to spend somebody else. You want a person, so your story can have a page. I gave you me. I don’t have another one to give you that’s mine.”" },
    { t: 'p', text: "“I’m asking you to let me do it properly. There’s a difference between burning a person and asking a person a question. I ask very well. People thank me afterward.”" },
    { t: 'p', text: "“They do. And then they’re in a notebook.”" },
    { t: 'p', text: "“They’re in a notebook because it *happened.*”" },
    { t: 'p', text: "“It happened to her at work. She has a file now, with one page in it, and I’m how it got there. I’m not giving it a second page so that you can get somewhere ahead of Garrett Strickland.”" },
    { t: 'p', text: "“That is not why I—”" },
    { t: 'p', text: "“It’s some of why.”" },
    { t: 'p', text: "Her mouth opened and shut. She would not say a thing that wasn’t so, not even to win. It was the most inconvenient thing about fighting her, and he was finding it out as he went." },
    { t: 'p', text: "“…It’s some of why,” said Caroline." },
    { t: 'p', text: "It was coming out in order. Every clause had a place to stand. He could see three sentences ahead, the way he had once been able to see a whole infield, and it frightened him a little, how much of it there was. He was angry at her. He looked for what usually came with that, and it was not there. There was only the anger, and it could talk." },
    { t: 'p', text: "“And you’d never burn a source,” he said. “You’d sooner lose the story. I’m not going to do it for you.”" },
    { t: 'p', text: "That one hit something. He saw it land, and he could not see what it had landed on. The color went out of her face all at once. For a second, under the light, she was as white as the paint on the asphalt." },
    { t: 'p', text: "Then she was very exact." },
    { t: 'p', text: "“That was unkind.”" },
    { t: 'p', text: "“It was accurate.”" },
    { t: 'p', text: "“Don’t use my line.”" },
    { t: 'p', text: "“You left it lying around.”" },
    { t: 'p', text: "The light buzzed. It was night, and the game was suspended, and this was the fight she had told him in August she hadn’t decided about. He was still inside her rules. He noticed that, and stayed in them." },
    { t: 'p', text: "“Statement.”" },
    { t: 'p', text: "She turned her face to the Saab’s taillight. Those were the terms." },
    { t: 'p', text: "“A newspaper with an editor over it ran three inches, and you didn’t write them. So you ran it yourself. Alone, with nobody over you, about a house you’re in every weekend.” Both hands were out now, a foot apart, as if he were showing her the size of it. “I don’t know why it’s yours. I think you do.”" },
    { t: 'p', text: "“Received.”" },
    { t: 'p', text: "Nothing came after it. He counted seven seconds against the buzz of the light. He had known her two months, and he had never once seen her without the next sentence." },
    { t: 'p', text: "There was a sentence available to him. He could feel the shape of it. It had a name in it." },
    { t: 'choice', id: 'e7m5_rule4', style: 'dialogue', prompt: "*There is a sentence with Reid in it. It is a question.*", options: [
      { tag: 'Hold', text: "Don’t. Rule four.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { rule4: 'held' } },
        blocks: [
          { t: 'p', text: "He let the seven seconds be seven seconds. He put nothing into them." },
          { t: 'p', text: "She noticed what had not been asked. She always did. He saw her do it, at the edge of her eye, the way you see a figure go into a column." }
        ] },
      { tag: 'The gap', text: "Make it a statement. “Statement. Somebody told you there was a book, at a table, and didn’t know what he was telling you.”",
        fx: { stat: { 'caroline.tension': 1 }, flag: { rule4: 'gap' } },
        blocks: [
          { t: 'p', text: "“Statement,” he said. “Somebody told you there was a book. At a table. And didn’t know what he was telling you.”" },
          { t: 'p', text: "“Received.”" },
          { t: 'p', text: "Then, very low, to the taillight: “You’ve gotten good at that.”" },
          { t: 'p', text: "“You invented it.”" },
          { t: 'p', text: "“I invented it for *me.*”" }
        ] },
      { tag: 'Break it', text: "Ask it. “Does Reid know what you do at eleven o’clock on a Wednesday?”",
        fx: { stat: { 'caroline.trust': -2 }, flag: { rule4: 'broke', rule4Pushed: true } },
        blocks: [
          { t: 'p', text: "“Does Reid know what you do at eleven o’clock on a Wednesday?”" },
          { t: 'p', text: "He had never said that name to her as the subject of a question. It sounded, out loud in a parking lot, like something knocked off a shelf." },
          { t: 'p', text: "“Rule four.” It was flat. She did not look away from the taillight. “That’s a forfeit. And there’s no game to forfeit in. So it’s only a thing you did.”" },
          { t: 'p', text: "He could have given the minute. So could she, and she would." }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'p', text: "She came back from it on the attack. It was how she came back from anything. She did not raise her voice. She never had. It only got more exact, like a thing being typed." },
    { t: 'if', cond: "f.rule4 === 'broke'", then: [
      { t: 'p', text: "“You’re being careful with me. You have been since Tuesday. You answer a question with a question, and you stand a car away, and then you ask the one question you agreed not to, and you ask it *carefully.* I didn’t agree to careful. I agreed to someone who’d tell me I was wrong to my face in a library. And now you go upstairs and you make it official on the internet and since then you’re careful, and it’s all for—”" }
    ], else: [
      { t: 'p', text: "“You’re being careful with me. That’s what this is. You’ve been careful with me since Tuesday. I have watched you be careful with a vending machine, Kincaid, I know what it looks like. You answer a question with a question and you stand a car away and you’re so *reasonable.* I didn’t agree to careful. I agreed to someone who’d tell me I was wrong to my face in a library. And now there’s a—you go upstairs and you make it official on the internet and since then you’re careful, and it’s all for—”" }
    ] },
    { t: 'p', text: "She stopped." },
    { t: 'p', text: "It was not a trailing off. It was a stop, like a hand closed on a wire. Her mouth was still in the shape of the next word. Her eyes went up to the fifth-floor windows and came back, fast, and she knew that he had seen them go. The cheek went in. He could see it from a car away." },
    { t: 'p', text: "What she said next was level. It came half a second late, and she said it to the asphalt." },
    { t: 'p', text: "“—for things that break. You save it for things that break. I’m not one.” A breath. “That’s all I meant.”" },
    { t: 'p', text: "He had half of it. He knew which word she had swallowed. He did not know what it would have cost her to say it. He knew only that it would have cost something, because he had never before seen her pay to keep a sentence in." },
    { t: 'p', text: "His hands were still out. The light buzzed over the two of them." },
    { t: 'choice', id: 'e7c5_fight', style: 'dialogue', prompt: "*“That’s all I meant.”*", options: [
      { tag: 'Don’t press', text: "Let her have it. “Okay.” The *I heard you* one.",
        fx: { stat: { 'caroline.trust': 2, 'caroline.ledger': 1 }, flag: { fight: 'okay', lotFight: true }, log: "Sunday night. The Briscoe lot. The room has been released." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'p', text: "“Which—” It was reflex. She shut her eyes on it. “No. Don’t tell me which.”" },
          { t: 'p', text: "He didn’t." },
          { t: 'p', text: "He had let the sentence stand, in front of the one other person who knew what it was standing in for, and she opened her eyes in time to watch him do it. He had the clear impression that of everything he could have said, it was the thing she would find hardest to forgive. It had been kind." }
        ] },
      { tag: 'The exhibit', text: "The binder. “In nine-forty-one. Out nine-forty-three. October third. I never asked you. I’m not asking now. I’m telling you I can read small writing.”",
        fx: { stat: { 'caroline.tension': 1, 'caroline.trust': -1 }, flag: { fight: 'binder', usedBinder: true, lotFight: true }, log: "Sunday night. The Briscoe lot. The room has been released." },
        blocks: [
          { t: 'p', text: "“In nine-forty-one,” he said. “Out nine-forty-three. October third. I never asked you. I’m not asking now. I’m telling you I can read small writing.”" },
          { t: 'p', text: "She went as still as a photograph. He had seen her do it once before, in a doorway, with a ticket stub in her hand." },
          { t: 'p', text: "“That’s a public record.”" },
          { t: 'p', text: "“Posted is public. You said that.”" },
          { t: 'p', text: "“I made an error in the hour.”" },
          { t: 'p', text: "“For two minutes.”" },
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“What did you come up there to say?”" },
          { t: 'p', text: "She would not make something up. He watched her look for a true thing she could give him instead, and not find one small enough." },
          { t: 'p', text: "“I’m not going to tell you.”" },
          { t: 'p', text: "“On or off?”" },
          { t: 'p', text: "“It’s night, it’s suspended, and I’m standing in a parking lot. Pick whichever is worse.”" },
          { t: 'p', text: "He had used a thing with a clock on it. That was legal; she had written the law. It was also the first time he had ever fought her to win the point, and they both knew whose method it was. She looked at him as you would look at a locked door that had just spoken." }
        ] },
      { tag: 'Dani, plainly', text: "Say the true thing about yourself instead. “I’m not being careful with you. I’m being careful with her. Those aren’t the same and I’m not sorry about either.”",
        fx: { stat: { 'caroline.trust': 1, 'caroline.tension': 1, 'dani.trust': 1 }, flag: { fight: 'her', lotFight: true }, log: "Sunday night. The Briscoe lot. The room has been released." },
        blocks: [
          { t: 'p', text: "“I’m not being careful with you,” he said. “I’m being careful with her. Those aren’t the same and I’m not sorry about either.”" },
          { t: 'p', text: "He had said the word. There was no heat in it at all. He said it as a fact about a person he owed, and his right hand set it down in the air between the cars and left it there." },
          { t: 'p', text: "She took it like a correction she was going to have to sign." },
          { t: 'p', text: "“…No,” said Caroline. “They aren’t the same.”" },
          { t: 'p', text: "A breath went out of her. He could see it under the light." },
          { t: 'p', text: "“She’s lucky.”" },
          { t: 'p', text: "It was out before the editor got to it. He saw her hear it. It was accurate, and it was hers, and she could not have it back." },
          { t: 'p', text: "“That isn’t a statement. Don’t receive it.”" },
          { t: 'p', text: "“I didn’t hear anything.”" },
          { t: 'p', text: "“*Good.*”" }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['dani.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'dani.trust': 10 } } } ] },
    { t: 'p', text: "She uncrossed her arms. For a second she had nothing to do with her hands. Then she put them in the pockets of the wax jacket. It was his move, and he watched her hear herself make it." },
    { t: 'p', text: "“The study group will not meet on Tuesday.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“The room has been released. I released it this afternoon. Before I came.”" },
    { t: 'p', text: "So she had decided before she sent for him. She had come anyway." },
    { t: 'p', text: "“This was a mistake.” She heard that one too, and went back for it. “Not the— Coming *here* was a mistake. I have a column. I stood in a parking lot, under a light.”" },
    { t: 'p', text: "“Nobody’s out here.”" },
    { t: 'p', text: "“You don’t know that. I don’t know that. That’s what a column is.”" },
    { t: 'p', text: "Then she laughed. It was one breath, through the nose, and it was not the honk or anything related to it. Neither of them was glad of it." },
    { t: 'p', text: "“I’ve never had a fight before. Is it always this *stupid?*”" },
    { t: 'p', text: "“I don’t know. I don’t have them either.”" },
    { t: 'p', text: "She looked at him over the roof of his car a moment longer, as if there were a correction to that and she had left it at home with the notebook. Then she got into the Saab." },
    { t: 'p', text: "It did not turn over. They both waited through that, she inside it and he out. On the second try it caught. She did not knock on anything. She did not say good night. The taillights went along the row and out onto Fee Lane, and he knew, as you know weather, that nothing would come at 11:57." },
    { t: 'p', text: "He stood there. His hands were still out of his pockets. He looked at them, and put them away." },
    { t: 'p', text: "At the far edge of the lot, by the sidewalk, somebody small was standing very still under a tree, holding something in both hands. By the time he was sure, she was walking toward the dock door. She was not walking fast. He did not know how long she had been there." },
    { t: 'p', text: "Behind him a Jeep with its doors off went down Fee Lane, with a bulldog in the passenger seat. He did not turn around for it." },
    { t: 'p', text: "(In the Jeep, Rhett Strand had seen two shapes under a light, a car’s width apart, and had known the posture of both. “Oh, good,” he said to Herman B. “They’ve started.” The dog did not answer. There was nobody else in the Jeep.)" }
  ],
  next: 'cut_gyros'
});
