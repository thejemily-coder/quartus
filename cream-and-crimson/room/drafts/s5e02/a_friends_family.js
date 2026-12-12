// S5E02 a_friends_family — "A Friend's Family" — TIER-1 (Wes/Caroline). CALL #103. The Kincaids' back step, Carmel.
// Sat May 29, 11:48 PM EDT. Heat 2. The sprinkler print drying on the kitchen table behind him (seam from twelve_forty).
// The mud has failed (announced at suppertime). Thursday's House vote on the service ban; Tack would say "Huh."
// c9 s5e02c9_weekend (heat and wire | tomorrow's race | both, the race second). On the race roads, exactly:
// "A friend's family has passes. I'm going down for the day." No name, no pronoun that points. She takes it whole.
// She begins Tuesday: "It was arranged." June by name: the tenth; a line through the eleventh and twelfth.
// Close: "Good night, Wes." (her S5 #11.) "Night."
// NEVER: who the friend is; her asking; "I'll be thinking of you"; the gig; Reid; a promise about the visit's content; "August: ?".
// Flags: s5e2Weekend (heat | race | both); s5RaceTold (race roads only). fx: calls.count +1 (-> 103), caroline.trust +1.
PART('a_friends_family', {
  title: "A Friend’s Family",
  location: "Carmel · the Kincaids’ back step",
  time: 'Sat May 29, 2010 · 11:48 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "Behind him, through the screen, his sister’s print lay on a dish towel on the kitchen table with a saucer on each corner. It had been there since one o’clock that morning. The Hendersons’ sprinkler, at night, lit from underneath, every drop a wire. Nobody had been allowed to move it and nobody had tried." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sat 11:48 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. They have given up on the mud.”" },
    { t: 'p', text: "“I heard. It was on in the garage.”" },
    { t: 'p', text: "“It was announced at suppertime. Three days of it. A man in a good shirt stood at a lectern and said that they had not been able to stop the flow. He said it as though it were weather. As though it had come in off the water, and not out of a hole that his own firm had drilled.” She was not doing a voice. She was simply angry, cleanly, on a Saturday night. “Your father had it right. They tried the big fix, once, and for three days they let people say *stable.*”" },
    { t: 'p', text: "“What’s next?”" },
    { t: 'p', text: "“A cap. A smaller one than the last. I gather there is to be a saw.” She let it go; he heard her let it go, like setting down something hot. “And the House voted on Thursday. You will have had that on the radio.”" },
    { t: 'p', text: "“The service ban.”" },
    { t: 'p', text: "“The House has voted to stop requiring people to lie as a condition of being shot at. The desk approves. It observes that the motion took seventeen years to carry, and would have fitted on an index card. And it is to wait on a study, due in December, of whether the troops will mind. Nobody, I notice, commissioned a study before asking them to lie.”" },
    { t: 'p', text: "He thought of a man on a dozer in Clarksville, with a daughter who had named it." },
    { t: 'p', text: "“Tack served under it. The whole time he was in.”" },
    { t: 'p', text: "“What does Mr. Tackett say?”" },
    { t: 'p', text: "“He’d say *Huh.*”" },
    { t: 'p', text: "“Yes. I have heard him say it. One wants it translated, and then one sees that it has already ruled.” She moved the phone. “Now. I have been talking since I rang. Item, please, from the correspondent. His week.”" },
    { t: 'choice', id: 's5e02c9_weekend', style: 'dialogue', prompt: "*She asked for his week as an Item. Tomorrow was part of it.*", options: [
      { tag: 'The week', text: "Give her the heat and the wire.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e2Weekend: 'heat' }, log: "Sat May 29, call #103. She asked for my week. I gave her the heat and the wire." },
        blocks: [
          { t: 'p', text: "“Item. It was ninety on the slab by ten every morning and it didn’t let up. The bars get too hot to hold bare. You can’t tie in thick gloves, so you tie fast. I’m at about one in three that I don’t have to cut out and do over.”" },
          { t: 'p', text: "“That is thirty-three percent.”" },
          { t: 'p', text: "“It’s up from nine.”" },
          { t: 'p', text: "“Then I retract the tone. From nine to thirty-three in a week is a landslide. Men have been sent to the Senate on less.” She considered. “And is it good work? I am not asking whether it is hard. You have told me that it is hard. I am asking the other thing.”" },
          { t: 'p', text: "“Yeah. It is. You tie a mat, and Tuesday they pour on it, and it’s under there for good. Nobody’s ever going to see it again. But it’s why the floor holds.”" },
          { t: 'p', text: "“That is the best case for a floor that I have ever heard made.” It was dry, and it was fond. “Thank you. That was a real Item. I shall think of it on Tuesday, when I am standing on somebody else’s.”" },
          { t: 'p', text: "He had tomorrow in his mouth, and he let it stay there. It was a day off. It was his. She had not asked him to account for his days, and he found that he could keep one to himself without it turning into a lie. He was not sure she would have agreed. He noted that he was not sure." }
        ] },
      { tag: 'Tomorrow', text: "Tomorrow’s race: “A friend’s family has passes.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e2Weekend: 'race', s5RaceTold: true }, log: "Sat May 29, call #103. I told her I'd be at the 500 tomorrow. A friend's family has passes. That was all of it, and none of it was a lie." },
        blocks: [
          { t: 'p', text: "“Item. I’m going to the race tomorrow.”" },
          { t: 'p', text: "“*The* race.”" },
          { t: 'p', text: "“The 500. A friend’s family has passes. I’m going down for the day.”" },
          { t: 'p', text: "He had built it on the slab on Friday, and taken it apart, and built it again. It was eleven words, and every one of them was true. It had no name in it. It had no *he* and no *she.* It was the same size and shape as a sentence she had carried in her own mouth all one Saturday morning, about a friend’s brother, in case anybody asked. He did not think she missed that. She did not remark on it." },
          { t: 'p', text: "She took it whole. He heard her do it: one breath, no longer than any other." },
          { t: 'p', text: "“Then you will be in a crowd of three hundred thousand,” said Caroline, “and I shall know precisely where you are. It is a novel sensation.”" },
          { t: 'p', text: "“I’ve never been. Twenty miles from it my whole life. We always had it on the radio in the garage.”" },
          { t: 'p', text: "A pause." },
          { t: 'p', text: "“I shall listen to it,” she said. “I gather one listens.”" },
          { t: 'p', text: "“One does.”" },
          { t: 'p', text: "“Then one will. There is a radio in the kitchen that nobody has turned on since the Carter administration. I shall be discovered at it. I shall say that it is sociology.”" }
        ] },
      { tag: 'Both', text: "The heat and the wire. Then tomorrow.",
        fx: { stat: { 'caroline.trust': 1 }, flag: { s5e2Weekend: 'both', s5RaceTold: true }, log: "Sat May 29, call #103. I gave her the week on the slab, and then tomorrow: the 500, a friend's family's passes. No name. No lie." },
        blocks: [
          { t: 'p', text: "“Item. It was ninety on the slab by ten every morning. The bars get too hot to hold bare, and you can’t tie in thick gloves, so you tie fast. I’m at about one in three that hold.”" },
          { t: 'p', text: "“Up from one in eleven. The desk keeps your figures. That is a landslide, Kincaid.”" },
          { t: 'p', text: "“And I’m going to the race tomorrow. The 500. A friend’s family has passes. I’m going down for the day.”" },
          { t: 'p', text: "He had put it second on purpose, so that it would be one more thing in a week and not an announcement. It was eleven words and each of them was true. It had no name in it, and no *he* and no *she.* It was the same size and shape as a sentence she had once carried about a friend’s brother, in case anybody asked. He did not think she missed that. She did not remark on it." },
          { t: 'p', text: "She took it whole: one breath, no longer than any other." },
          { t: 'p', text: "“Then you will be in a crowd of three hundred thousand,” said Caroline, “and I shall know precisely where you are. It is a novel sensation.” A pause. “I shall listen to it. I gather one listens.”" },
          { t: 'p', text: "“One does. In a garage, usually.”" },
          { t: 'p', text: "“I have a kitchen. It will have to serve. I shall say that it is sociology.”" }
        ] }
    ] },
    { t: 'p', text: "The moths were at the porch light again. He watched one of them make the same mistake four times." },
    { t: 'p', text: "“I begin on Tuesday,” Caroline said." },
    { t: 'p', text: "“Downtown.”" },
    { t: 'p', text: "“Downtown. A firm, in the Loop, four days in the week. I have been issued a lanyard. It came by post, in advance, so that I should have the weekend to get used to my photograph.” She stopped. When she went on, the voice was the desk’s, and he had never heard the desk so close to bitter. “It was arranged. I did not apply. A telephone call was made, by one gentleman to another, and a place was found. I shall be very good at it. I shall be early, and accurate, and I shall leave nothing on anybody’s chair. And at the end of August it will be entered as somebody else’s kindness.”" },
    { t: 'p', text: "“It’ll still be you who was good at it.”" },
    { t: 'p', text: "“Yes. That is the part I should like to have minded less.” A breath. “I did not intend to say that. It is the telephone. One says things straight on it now and they come out with edges.”" },
    { t: 'p', text: "“I’ll take the edges.”" },
    { t: 'p', text: "“I know that you will. It is why you get them.”" },
    { t: 'p', text: "He looked back through the screen at the print on the table, the water standing in the air. There was one more thing, and it had a name, and it was his to say, because she had told him on a napkin to telephone a date." },
    { t: 'p', text: "“June,” he said. “The napkin says Chicago. I can drive up the tenth, after work.”" },
    { t: 'p', text: "“The tenth.”" },
    { t: 'p', text: "“It’s a Thursday. I’d be late.”" },
    { t: 'p', text: "“You would be on time. You have never once been late; you only announce it.” Paper again: a heavier page than an index card, a ribbon drawn across it. “I have a planner open. I put a line through the eleventh and the twelfth last Sunday, before you had said a word. I have written nothing beside them. In this house that is conspicuous. Every other square has a committee in it.”" },
    { t: 'p', text: "“Nobody’s asked?”" },
    { t: 'p', text: "“Nobody reads my planner. It has been my one advantage since I was eleven.”" },
    { t: 'p', text: "Twelve days. He did not say the number. He put it with the other one, the hundred and three, where he kept the things that had her handwriting on them." },
    { t: 'if', cond: "f.s5RaceTold === true", then: [
      { t: 'p', text: "“Go to bed,” she said. “You have a crowd in the morning, and you are not to be tired at it.”" }
    ], else: [
      { t: 'p', text: "“Go to bed,” she said. “You have one day off in seven. You are to be idle at it properly.”" }
    ] },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Good night, Wes.”" },
    { t: 'p', text: "There was no catch in it this time and no breath taken first. It was only what she said now." },
    { t: 'p', text: "“Night.”" }
  ],
  next: 'the_500'
});
