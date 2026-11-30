PART('pyle_night', {
  title: "Things in a Case",
  location: "Ernie Pyle Hall · the lobby; then Seventh Street",
  time: "Tue Sep 15, 2009 · 9:20 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Correction: Mr. Kincaid stated on Sept. 3 that Ernie Pyle's effects were 'in a case in there, I think.' The case exists. The 'I think' was carrying a great deal. The building is open until ten.", time: '8:47 PM' }
    ] },
    { t: 'p', text: "He read it at his desk with a Finite problem set open under his elbow. It was a correction. It was also the first thing she had ever sent him with a closing time in it, and a closing time was on the record, and you could act on the record. He was on Seventh Street by 9:11, which was most of a mile in twenty-four minutes, at a walk, because a person did not run to a lobby." },
    { t: 'p', text: "He went in by the door he had held." },
    { t: 'if', cond: "f.e3door === 'followed'", then: [
      { t: 'p', text: "“You’ve been here,” she said, before the closer had finished." },
      { t: 'p', text: "“Eight feet of it.”" },
      { t: 'p', text: "“I measured it at six. You were very absorbed in a card.”" }
    ], else: [
      { t: 'if', cond: "f.e3door === 'asked'", then: [
        { t: 'p', text: "“I used your verb,” she said, before the closer had finished." },
        { t: 'p', text: "“It was yours.”" },
        { t: 'p', text: "“It was mine until you made me say it out loud. Now it’s on file.”" }
      ], else: [
        { t: 'p', text: "“You never came in,” she said, before the closer had finished." },
        { t: 'p', text: "“You said hold it. You didn’t say come in.”" },
        { t: 'p', text: "She stopped. He watched her go back over a Thursday. “No. I didn’t. I noticed that at the corkboard.” From her, he was fairly sure, that was a thank-you with the receipt stapled to it." }
      ] }
    ] },
    { t: 'p', text: "She was on the lobby bench in a gray sweater with the sleeves pushed up, and a narrow spiral-top pad on her knee, and no pearls. That was twice. Behind her, through the open interior window, the long room was lit and half empty; somebody had a radio on low, and somebody else was typing with two fingers, hard. She did not get up to show it to him. He understood that he was being received in the lobby. The room was five days old and it was hers." },
    { t: 'p', text: "He took the far end of the bench, where he could see the door. There were four feet of varnished oak between them, and a pad. The top page was full, margin to margin, in the small slanted hand. She had turned it face down when he came in, and then, he saw, thought better of that and turned it back." },
    { t: 'p', text: "She was not looking at him. She was squaring the pad to the edge of the bench, which took her two tries." },
    { t: 'p', text: "“I gather it was quite a weekend. Whitney gathers. I’m downstream.”" },
    { t: 'p', text: "“It was a tailgate.”" },
    { t: 'p', text: "“It was a *photograph* of a tailgate; I have no idea what the tailgate was.” And then, light as anything, with a hinge in the middle of it: “She wears your lanyard like a campaign medal. I do hope someone’s told her what Kelley’s placement rate is this year.”" },
    { t: 'p', text: "It was accurate. It was the fall of 2009 and the banks were not hiring. It was also pointed, with care, at a girl who sat at a desk until midnight for her tuition, and it had come out in the silver voice, the one for thirty people. He watched her hear where it landed. Her cheek went in so hard he could see it from four feet." },
    { t: 'choice', id: 'e3m4_leak', style: 'dialogue', prompt: "“…what Kelley’s placement rate is this year.”", options: [
      { tag: 'Name it', text: "“That’s the second time you’ve told me something about her. I’ve never said her name to you.”",
        fx: { stat: { 'caroline.tension': 1 }, flag: { leak: 'named' }, log: "Told Caroline what he had noticed." },
        blocks: [
          { t: 'p', text: "“That’s the second time you’ve told me something about her,” he said. “I’ve never said her name to you.”" },
          { t: 'beat', text: "A full second." },
          { t: 'p', text: "“Her name is on a tag in a photograph. I can read.”" },
          { t: 'p', text: "“I know you can.”" },
          { t: 'p', text: "“Then we’re agreed that I can read.”" },
          { t: 'p', text: "He let her have it. They both knew what he had let her have." }
        ] },
      { tag: 'Let it pass', text: "“Okay.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { leak: 'passed' }, log: "Let one go by." },
        blocks: [
          { t: 'p', text: "“Okay,” he said." },
          { t: 'p', text: "It was the surrender one. She had the short yes and the chair; she had not been given this one before. Her head came up sharply, as if he had raised his voice." },
          { t: 'p', text: "“Don’t do that.”" },
          { t: 'p', text: "“Do what?”" },
          { t: 'p', text: "“Be *kind* about it.”" }
        ] },
      { tag: 'History', text: "“This is very Schleswig-Holstein of you.”",
        fx: { stat: { 'caroline.bond': 1 }, flag: { leak: 'history' }, log: "Reached for the nineteenth century." },
        blocks: [
          { t: 'p', text: "“This is very Schleswig-Holstein of you.”" },
          { t: 'p', text: "“I beg your pardon?”" },
          { t: 'p', text: "“Only three people ever understood what the fight was about. One died, one went mad, and one forgot.”" },
          { t: 'p', text: "The cheek let go by a millimeter. “Which am I.”" },
          { t: 'p', text: "“You’re the one who remembers and says she forgot.”" },
          { t: 'p', text: "“Palmerston. You’re misquoting *Palmerston* at me in a public building.”" }
        ] }
    ] },
    { t: 'p', text: "He didn’t say anything else. He looked at her, level, the way he would have looked at a pitcher who had just shaken him off twice." },
    { t: 'p', text: "“I’m not doing anything, Kincaid. I’m being accurate.”" },
    { t: 'p', text: "He saw her hear that one too. She stood, left the pad on the bench, and walked across the marble to the glass case on the far wall, and stopped in front of it with her back to him and her arms folded. She stayed like that for a while." },
    { t: 'p', text: "He gave it a minute. Then he went and stood at the other end of the case." },
    { t: 'p', text: "There wasn’t much in it. A photograph of a small man in a knit cap, squinting. A column, typed, gone the color of weak tea. A portable typewriter with the paint worn off the space bar." },
    { t: 'p', text: "“Dana, Indiana,” he said. “He edited the *Daily Student* in this town and left a semester short of the degree. He wrote about the men who carried the rifles instead of the men who moved the pins. A machine gun got him on Ie Shima, April eighteenth, 1945, with the war in Europe three weeks from over.”" },
    { t: 'p', text: "She let him. It was the first thing all night that had been his, and she seemed to know it." },
    { t: 'p', text: "“He wrote one about a dead captain,” he said. “They bring him down a mountain on a mule, at night, and the men come up one at a time in the dark to say goodbye to him. There isn’t an adjective in it.”" },
    { t: 'p', text: "She was looking at the typewriter." },
    { t: 'p', text: "“Mine’s a Royal,” she said, to the glass." },
    { t: 'p', text: "She did not explain that she owned a typewriter, or why an eighteen-year-old in Read Center would. He didn’t ask. He put it with the time and the paragraph and the fifth newspaper, where he kept the things she had set down without meaning to." },
    { t: 'p', text: "When she turned around she had the BlackBerry out already, and all her color back." },
    { t: 'p', text: "“Yesterday. Have you seen it?”" },
    { t: 'p', text: "He had; the whole floor had. Monday afternoon, in the chatter before a network interview, with the terms agreed, the President had called Kanye West a jackass. A reporter from a different network had put it on Twitter. The network had since apologized. Sully had it as his Facebook status." },
    { t: 'p', text: "“He said *off the record.*” She could not stand still; she took the marble in threes, case to bench and back. “They agreed. And somebody typed it with his thumbs because it was *fun.* Do you know what that does? Every person who was ever going to tell a reporter one true thing just watched that and closed the door.”" },
    { t: 'p', text: "He could not leave a clean target alone. It was a known defect. “He’s the President. He called a man a jackass in a room full of microphones.”" },
    { t: 'p', text: "“*After the terms were set.*”" },
    { t: 'choice', id: 'e3c5_jackass', style: 'dialogue', prompt: "“After the terms were set.”", options: [
      { tag: 'Push back', text: "“There’s no off the record for a President. He works for the people in the room.”",
        fx: { stat: { 'caroline.tension': 1, 'wes.politics': -1 }, flag: { jackass: 'public' }, log: "Argued about the record in a dead reporter’s lobby." },
        blocks: [
          { t: 'p', text: "“There’s no off the record for a President,” he said. “He works for the people in the room.”" },
          { t: 'p', text: "“So nobody with power may ever say a true thing quietly.”" },
          { t: 'p', text: "“Not to a press pool.”" },
          { t: 'p', text: "“Then they’ll only say false ones loudly, and you’ll have built that. Congratulations. It has your name on the cornerstone.”" },
          { t: 'p', text: "She went to the bench, picked up the pad, wrote one word on it, and put it down again face up. He could not read it upside down from there. He had a feeling he was meant to try." }
        ] },
      { tag: 'Agree', text: "“A deal’s a deal. Off means off. Doesn’t matter who’s talking.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { jackass: 'deal' }, log: "Argued about the record in a dead reporter’s lobby." },
        blocks: [
          { t: 'p', text: "“A deal’s a deal,” he said. “Off means off. Doesn’t matter who’s talking.”" },
          { t: 'p', text: "She had her next three sentences loaded. He watched them find out there was nowhere to put them." },
          { t: 'p', text: "“Yes,” she said. “It doesn’t.” Then, quieter: “People think it’s a courtesy. It’s the whole building.”" },
          { t: 'p', text: "She looked at him as though he had passed her something across a table before she’d asked for it. It lasted about as long as she could stand." },
          { t: 'p', text: "“Now argue the other side. I had three sentences and I’m not wasting them.”" }
        ] },
      { tag: 'History', text: "“They’ve kept bigger things than ‘jackass.’ A wheelchair, for twelve years. Was that right?”",
        fx: { stat: { 'caroline.tension': 1, 'caroline.bond': 1 }, flag: { jackass: 'history', historyBanter: true }, log: "Argued about the record in a dead reporter’s lobby." },
        blocks: [
          { t: 'p', text: "“They’ve kept bigger things than ‘jackass,’” he said. “A wheelchair, for twelve years. A whole press corps that looked at the President every day and never once took the picture. Was that right?”" },
          { t: 'p', text: "She stopped on the marble, mid-three." },
          { t: 'p', text: "“That’s—” The cheek. “When does a promise to a source become a lie to a reader. That’s what you’re asking me.”" },
          { t: 'p', text: "“I’m asking.”" },
          { t: 'p', text: "“I haven’t decided.”" },
          { t: 'p', text: "She had said it to him a dozen times, and every time it had meant *I know and I’m not telling.* He looked at her face. This time it meant what the words meant." }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'p', text: "It ran twenty minutes. She made him defend every inch of it until she was bored, and she was not bored." },
    { t: 'p', text: "“A source isn’t a person you like,” she said. “It’s a person you *promised.*”" },
    { t: 'p', text: "“You’re describing a priest.”" },
    { t: 'p', text: "“I’m describing a profession. Priests have better hours.”" },
    { t: 'p', text: "“And if he’s lying to you? Off the record?”" },
    { t: 'p', text: "“Then you’ve been lied to in confidence, and you go and find someone who’ll say the true thing on it. You don’t get to burn him because it was a slow afternoon.”" },
    { t: 'p', text: "“It was the one thing anybody said all week that the entire country agreed with.”" },
    { t: 'p', text: "“Which is *exactly* why it’s the test. Nobody was ever tempted to break a promise about soybeans.”" },
    { t: 'if', cond: "f.jackass !== 'history'", then: [
      { t: 'p', text: "“They never photographed the wheelchair,” he said. “Twelve years. A whole press corps kept bigger things than ‘jackass’ off the record, and you’d have written the editorial against it.”" },
      { t: 'p', text: "That stopped her for a full second, on one foot." },
      { t: 'p', text: "“That’s a different argument, and it’s a better one, and I’m not having it tonight.”" }
    ], else: [
      { t: 'p', text: "“You’d have written the editorial against the wheelchair,” he said. “In 1938. Unsigned.”" },
      { t: 'p', text: "“I’d have written both editorials and let them fight. I’m not having that one tonight, Kincaid. It’s better than this one and I’m busy.”" }
    ] },
    { t: 'p', text: "“Fine. This one. The reporter keeps his word and tells ten million people the President said nothing worth hearing.” He was enjoying himself; she could tell, and it was making her worse. “So it isn’t lying, as long as everybody agreed beforehand that it never happened.”" },
    { t: 'p', text: "“Area Man Finds Loophole In Seventh Commandment.”" },
    { t: 'p', text: "“That’s adultery.”" },
    { t: 'p', text: "The radio in the long room got through about four words of a weather report." },
    { t: 'p', text: "“*I know what it is, Kincaid.*”" },
    { t: 'p', text: "And then the honk. The real one: one syllable, enormous, a goose over a quarry. It hit the marble and the glass case and came back off the ceiling. Her hand went flat over her mouth. In the interior window a head appeared, a copy editor’s by the look of it, with a red pen through its hair, and regarded the lobby with professional disappointment, and withdrew." },
    { t: 'p', text: "“You wanted the ninth,” he said. “False witness.”" },
    { t: 'p', text: "“I *wanted,*” said Caroline Whitlock through her fingers, “to be at a different school.”" },
    { t: 'p', text: "He laughed. He couldn’t have stopped it; it had been coming for twenty minutes. She watched him over the top of her hand, and her eyes did the rest of the honk for her, and for about the length of a weather report nobody in the lobby of Ernie Pyle Hall was winning anything." },
    { t: 'p', text: "At ten a custodian came through with a ring of keys and looked at the two of them the way you look at chairs left out. They went out by the door. He held it. She let him, without remark, which he supposed was a ruling." },
    { t: 'p', text: "Seventh Street, walking, the lamps on. A foot of air between a gray sleeve and his arm, the same foot as last time. He asked the only thing he was allowed to." },
    { t: 'p', text: "“Is it on the record that you went in?”" },
    { t: 'p', text: "“It’s on *a* record. They’ve given me a brief. Flu clinics. Three paragraphs, no name on it.”" },
    { t: 'p', text: "“No name.”" },
    { t: 'p', text: "“Nobody gets a name on a brief, Kincaid. I checked. I was prepared to be offended.” Four steps. “Nobody looked up when I walked in. Nine people. I’ve never been in a room where nobody looked up.”" },
    { t: 'p', text: "She did not say what that was like. He did not have a way to ask, in daylight rules, under a streetlamp." },
    { t: 'p', text: "Neither of them mentioned a file that had been updated from a photograph, on Monday, at 11:41 at night. It walked along between them in the foot of air and kept up fine." },
    { t: 'p', text: "At the news box on the curb she stopped." },
    { t: 'p', text: "“It’s night,” he said." },
    { t: 'p', text: "“It is.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“I haven’t decided.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "The one that pulls up a chair. She looked at the chair for some time." },
    { t: 'p', text: "“Not tonight. I’ve had a great many opinions, and I’d ask something I’d have to pay for.”" },
    { t: 'p', text: "“Is there a—”" },
    { t: 'p', text: "“Obviously.”" },
    { t: 'p', text: "She shifted the pad to her other hand. The public voice went back on like a porch light." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "He tapped the top of the news box twice. “Whitlock.”" },
    { t: 'p', text: "She went off toward Read, bare-necked, not hurrying. He stood by the box until the sweater was the same gray as the street. From a second-floor window in the next building somebody was playing a song that had come out that morning, a slow one, a kid from Cleveland half singing about being all right. He had never heard it before. He listened to it through to the end, on the curb, with his hands in his pockets, and then went home the long way." }
  ],
  next: 'porch_rounds'
});
