// S3E04 signout_walk — TIER-1 (Kelsey), heat 0. [U] the Dani telling.
// e4c11_edit ◆: daniEdited, kKnowsDani; daniEditHow ('short'|'terms'|'decent'). Three phrasings, each true.
// GUARDRAIL 11: no reason is given, asked for, hinted, displayed or locked, and the narration does not remark on one.
// Dani's sign-out lines are the sheet's ("Get home safe, hon." / "Night, ladies."); she says no word to Wes; "Carmel" is not said.
// Caroline is not mentioned or thought of. Lindsay's text is verbatim. One sentence for call #18 (12:15 AM, seven minutes): calls.count +1.
PART('signout_walk', {
  title: "Is It Weird, Me Signing Her Book?",
  location: "The Briscoe lobby, then the walk to Teter",
  time: 'Thu Jan 28, 2010 · 10:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At ten to eleven the three of them were at the counter in their coats, and smelled of rice. Dani was on the stool. She had Kelsey’s ID down off the nail before Kelsey had her mitten off, and she handed it across. The time was already written in the binder, in the column for it." },
    { t: 'p', text: "“**Get home safe, hon.**”" },
    { t: 'p', text: "The drawer on her side opened and shut. A peppermint came across the counter under two fingers. It was the second one, and it was for the road." },
    { t: 'p', text: "“Thank you, Dani!”" },
    { t: 'p', text: "Bree and Shayna got their cards back off the same nail. “Night, ladies,” Dani said." },
    { t: 'p', text: "Then she turned the binder round. She turned it to face him, and laid the pen across it by the cap, and looked at the page. He printed the time on the host’s line. She turned the binder back and squared it to the edge of the counter. That was all." },
    { t: 'p', text: "Outside it was cold, and their breath stood about them. Bree took Shayna by the sleeve. “We’re walking fast now,” she told her. “It’s a thing we do.” They went on ahead, on purpose, and were soon a good way off. Kelsey had the peppermint in her cheek. He could hear it against her teeth." },
    { t: 'p', text: "“Okay, I *love* the desk girl. She gave me one out of her own drawer. I saw. There’s no bowl.” She walked four or five steps. She read a room faster than he did, and she had been in that one twice. “She didn’t look at you once. Is that a you thing or a her thing?”" },
    { t: 'p', text: "He had had it for a week. He had been asked on a loading dock, last Thursday, whether she knew, and he had said not yet." },
    { t: 'choice', id: 'e4c11_edit', style: 'dialogue', prompt: "*She asked. He has had the sentence since Thursday.*", options: [
      { tag: 'Short', text: "“That’s Dani. We dated last semester. It didn’t work out.”",
        fx: { flag: { daniEdited: true, kKnowsDani: true, daniEditHow: 'short' }, log: "Told Kelsey about Dani." },
        blocks: [
          { t: 'p', text: "“That’s Dani. We dated last semester. It didn’t work out.”" }
        ] },
      { tag: 'Plain', text: "“That’s Dani. She was my girlfriend, August to December. She ended it. We’re friends, on her terms.”",
        fx: { flag: { daniEdited: true, kKnowsDani: true, daniEditHow: 'terms' }, log: "Told Kelsey about Dani." },
        blocks: [
          { t: 'p', text: "“That’s Dani. She was my girlfriend, August to December. She ended it. We’re friends, on her terms.”" }
        ] },
      { tag: 'Warm', text: "“Dani. We went out in the fall. It didn’t work out, and she’s been more than decent about it since.”",
        fx: { flag: { daniEdited: true, kKnowsDani: true, daniEditHow: 'decent' }, log: "Told Kelsey about Dani." },
        blocks: [
          { t: 'p', text: "“Dani. We went out in the fall. It didn’t work out, and she’s been more than decent about it since.”" }
        ] }
    ] },
    { t: 'p', text: "Kelsey stopped walking." },
    { t: 'p', text: "“Oh,” she said. The peppermint had stopped too. Then: “*Oh.* And she was that nice to me.”" },
    { t: 'p', text: "“She would be.”" },
    { t: 'p', text: "“Does she know I’m— does she know who I was, when I walked in?”" },
    { t: 'p', text: "“She knew there was somebody. I told her a week ago, before I’d told you about her. That’s the wrong order. She read your name off the book tonight.”" },
    { t: 'p', text: "Kelsey took that in. She stood on the walk with her hands in her coat pockets and went back over the evening. He watched her do it. She went through the door and up to the counter, and found the place." },
    { t: 'p', text: "“‘Arnett. Two T’s.’” She did it in Dani’s voice, and did it kindly, and had the vowels nearly right. “I thought she was just being thorough. She was being thorough *and* that.” She shut her eyes. “So I signed in at your ex-girlfriend’s desk and told her I loved her pen.”" },
    { t: 'p', text: "“It’s a good pen.”" },
    { t: 'p', text: "“It’s a *great* pen, that’s not the—” She opened her eyes. She was nearly laughing, and she was pink, and she was not sure yet which of the two it was going to be. “I called it a mistake pen with a job. To her face.”" },
    { t: 'p', text: "“She laughed.”" },
    { t: 'p', text: "“She *did* laugh.” That helped. He saw it help. She shifted the peppermint to the other cheek and looked back along the walk at the lobby windows, which were lit, with the top of a stool in one of them." },
    { t: 'p', text: "“**Is it weird, me signing her book?**”" },
    { t: 'p', text: "“**She’d tell you if it was.**”" },
    { t: 'p', text: "“**Okay.**”" },
    { t: 'p', text: "She believed it. She had spent four minutes with Dani in two visits, and she had taken her measure, and it was the right one. She stood there a moment longer. Then her chin came up. She had decided something, and she did it as she went up for a ball, all at once and with nothing held back for the landing." },
    { t: 'p', text: "“I’m gonna be nice to her. Not weird nice. Regular nice.”" },
    { t: 'p', text: "“Regular’s right.”" },
    { t: 'p', text: "“Like I’d be anyway. I’m not gonna bring her a muffin.” She thought. “I’d kind of like to bring her a muffin. No. Regular.” She got the wrapper out of her mitten. It was cellophane, with a red stripe, twisted at both ends. She flattened it against her leg. “And I’m keeping the wrapper.”" },
    { t: 'p', text: "It went into her coat pocket, for the shoebox. She did up the flap on it." },
    { t: 'p', text: "“Does she like those? The peppermints. Or is it just what she’s got.”" },
    { t: 'p', text: "“She likes them.”" },
    { t: 'p', text: "“Then that’s two she gave away, and they were hers.” She said it mostly to herself, and nodded, and filed it wherever she kept the scores that did not go on her wrist." },
    { t: 'p', text: "Then she took his hand, and they went after the others. She was on to the next thing inside ten steps. He counted them." },
    { t: 'p', text: "“Okay. Friday. Three o’clock. Do you own a shirt with a collar that isn’t the Monday one? The Monday one’s a pile shirt now. I don’t want Linds cutting hair onto a pile shirt.”" },
    { t: 'if', cond: "f.shirt25 === 'blue'", then: [
      { t: 'p', text: "“There’s a white one.”" },
      { t: 'p', text: "“Is it ironed?”" },
      { t: 'p', text: "“It can be.”" }
    ], else: [
      { t: 'p', text: "“There’s a blue one. My mother sent it in August.”" },
      { t: 'p', text: "“Has it been out of the plastic?”" },
      { t: 'p', text: "“It can be.”" }
    ] },
    { t: 'p', text: "“‘It can be.’ Bud. You’re meeting my *sister.*” She swung his hand. “She’s gonna like you. She’s gonna act like she hasn’t decided. She decided when I said your name on the phone, I heard her decide.”" },
    { t: 'p', text: "They caught up with Bree and Shayna at the corner. Bree looked at their two hands, and at Kelsey’s face, and asked nothing. She would have all of it by midnight." },
    { t: 'p', text: "At the Teter door Kelsey turned round on the step, which made her taller than he was. She was pleased about it every time." },
    { t: 'p', text: "“Linds is gonna text you. Do not be weird. She asks ten things and the tenth one’s about me and nobody knows what it is.”" },
    { t: 'p', text: "“Nobody?”" },
    { t: 'p', text: "“It changes. She asked Bree if she could swim.” She kissed him from the step, and took her time over it, with Bree holding the door and counting aloud. She tasted of peppermint. “Night, boyfriend. Thank you for the rice.” Then she thanked the door, and it shut behind the three of them." },
    { t: 'card', kind: 'time', text: "11:20 PM" },
    { t: 'p', text: "He was halfway back when the phone went in his coat. It was a number he did not have." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0139', items: [
      { from: 'lindsay', text: "this is lindsay arnett. kelsey's sister. i'm a senior and i own scissors. friday at 3. she'll give you the address.", time: 'Thu 11:20 PM' }
    ] },
    { t: 'p', text: "He read it under a lamp on the walk. It had periods in it. He saved the number, and went in by the front. At a quarter past twelve the desk rang, and had seven minutes." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } }
  ],
  next: 'lindsay_kitchen'
});
