PART('forest_steps', {
  title: "Where a Watch Goes",
  location: "Forest Quad · the front steps",
  time: 'Sat Nov 7, 2009 · 5:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "forest steps. i have a pineapple and nobody to eat it with. this is a medical emergency", time: 'Sat 5:02 PM' }
    ] },
    { t: 'p', text: "She was on the top step in her nursing quarter-zip with her knees up, with the last of the afternoon arranged around her like a yard sale: a cellophane fruit basket, a plastic knife from the dining hall, a pink citation folded in quarters, and a letter on program letterhead with soft creases." },
    { t: 'p', text: "“Paige’s mom sent it,” she said, before he had sat down. “To say thank you. With a *pineapple.* I’m the only girl on four with a pineapple and no friends.” She held up the plastic knife. “I’ve been at it forty minutes. I’ve made progress. Don’t look at the progress.”" },
    { t: 'p', text: "He sat on the step below her. The pineapple looked like it had lost a fight with a raccoon." },
    { t: 'p', text: "She handed him the letter. *A conversation regarding professional conduct,* with an associate dean. “I’m pretty sure the conduct is the part where she didn’t die.” The citation she did not hand him. “Court’s the nineteenth. My dad wants to drive down and wear a tie at it. I told him it’s a *Thursday*, he has *prescriptions.*”" },
    { t: 'p', text: "“And Marcus?”" },
    { t: 'p', text: "“He texted *proud of you* on Wednesday.” She sawed at the pineapple. “It took him four days to find the word. I think he had to borrow it.”" },
    { t: 'p', text: "Then she put the knife down and reached for his wrist." },
    { t: 'p', text: "She had done it for years: two fingers on the inside of his left wrist, just under the strap, without asking, while she talked about something else. She had done it on the fourth floor of Briscoe at five in the morning a week ago, and said *eighty,* and sent him to bed." },
    { t: 'p', text: "Her hand stopped in the air, an inch off." },
    { t: 'p', text: "There was a band of pale skin where the watch went: a place where something lived, and wasn’t." },
    { t: 'p', text: "Her face did a thing. Then it stopped doing it." },
    { t: 'p', text: "“Wes. Where is it.”" },
    { t: 'p', text: "“A friend’s holding it. A senior. He took it.”" },
    { t: 'p', text: "She shut her eyes." },
    { t: 'p', text: "“Before.”" },
    { t: 'p', text: "“Before.”" },
    { t: 'p', text: "“Okay.” She breathed in through her nose and out through her mouth, the way they taught you to do it for somebody else. “Okay.” She opened her eyes. “So there’s one person down here who knows what it means when it comes off.”" },
    { t: 'p', text: "“He doesn’t know why.”" },
    { t: 'p', text: "“He doesn’t have to.”" },
    { t: 'p', text: "Then she finished what she had started. Two fingers, on the bare place, light. She looked at her own wrist, at the black Garmin that counted other people’s hearts for a living, and her lips moved." },
    { t: 'if', cond: "f.sat === 'denny'", then: [
      { t: 'p', text: "“Fifty-eight.” She frowned at it, which on Hannah was the beginning of interest. “Huh. Where’ve you *been?*”" },
      { t: 'p', text: "“A lake.”" },
      { t: 'p', text: "“Go back to the lake. Whatever’s at the lake, go back to it.”" }
    ] },
    { t: 'if', cond: "f.sat === 'hartsock'", then: [
      { t: 'p', text: "“Sixty-two.” She looked at him over the fingers. “You talked to somebody.”" },
      { t: 'p', text: "“On the phone.”" },
      { t: 'p', text: "“Good. It shows. Do it again. Do it on purpose. Do it before you need to.”" }
    ] },
    { t: 'if', cond: "f.sat === 'steps'", then: [
      { t: 'p', text: "“Seventy-four. Sitting.” She looked at his shins and his shoes and put it together without help. “You ran. You ran something stupid with no water, and you threw up, and then you ran it again.”" },
      { t: 'p', text: "He said nothing." },
      { t: 'p', text: "“You punish like a Catholic, and you’re not even one.”" }
    ] },
    { t: 'p', text: "She took the fingers back. That was all she touched him. He kept his own hands on his knees." },
    { t: 'if', cond: "f.sully === 'hannah'", then: [
      { t: 'set', fx: { flag: { sullyHelp: true } } },
      { t: 'p', text: "“I got asked something. A guy in my pledge class said I could tell one person, and he picked you. *The nurse who bossed you on Halloween.*”" },
      { t: 'p', text: "He told her: the redhead from the flu clinic who had called the shot a scrimmage. The knee. Tuesday. The sweats, the legs, the yawning. *The swine,* which it wasn’t. Nothing about the barn; that wasn’t Sully’s to give, or his." },
      { t: 'p', text: "“That’s not flu,” she said. “That’s somebody coming off something by himself, which is the dumbest way to do it.” “Tonight, if he can’t keep water down, the ER. Otherwise Monday, Student Health, and I’ll walk him. Tell him the nurse is bossy.”" },
      { t: 'p', text: "“He knows.”" }
    ] },
    { t: 'p', text: "She went back to the pineapple. She had worked out a method, finally, and she cut a slice that was almost a slice and handed it down to him on the blade, and they ate on the steps of Forest with the juice running into their sleeves. She licked her thumb." },
    { t: 'p', text: "“If somebody’s finally making you need something, I hope she’s careful with it.”" },
    { t: 'p', text: "“She is.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "A window was open on the second floor behind them, and a radio in it was doing the scores from around the conference, in the voice radios use for losses. *At Memorial Stadium, Wisconsin thirty-one, Indiana twenty-eight.* Somebody up there said a word their mother would not have liked." },
    { t: 'if', cond: "f.sat === 'steps'", then: [
      { t: 'p', text: "It was the first he had heard of it. He had been four hundred yards away all afternoon." }
    ] },
    { t: 'p', text: "“We had it,” Hannah said." },
    { t: 'p', text: "“We always have it.”" },
    { t: 'p', text: "She handed him the last almost-slice, and he ate it, and she wiped the knife on the cellophane and put the citation back in her pocket." }
  ],
  next: 'dani_quiet'
});
