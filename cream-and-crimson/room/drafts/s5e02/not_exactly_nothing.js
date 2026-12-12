// S5E02 not_exactly_nothing — "Not Exactly Nothing" — TIER-1 (Piper). USER BEAT (3), Q7. The Kincaids' back step, Carmel.
// Thu May 27, 8:50 PM (Doug's invitation) and 9:35-10:05 PM (Wes calls Doug; he has never called her). Heat 2.
// c7 s5e02c7_truth (order | neither | vague): on every road BOTH user items in full, no names, no Carmel:
// (1) he is sleeping with an ex; they are transparent about everything, including that they are not getting back together;
// (2) someone else who is "not exactly nothing, but not really anything right now either." She laughs at (2); he laughs too;
// he says it isn't helpful, there's not really anything going on there, but she is relevant if they're having this conversation.
// She pictures the pearls and DOES NOT ASK. "oh-for-two" (the Wright ceiling, the Sig Theta roof). "I'm a caller, Lambda. I don't
// need a pit crew." "You're fun. Don't make it weird." (as a standing rule). Her week (the booth, the sponsor tag, WIUX). Logistics. Yes.
// NEVER: a name; Carmel; Ruth Ann / "the Amish one"; Piper pushing or hurt; "talking"; "Track's open".
// Flags: s5e2PiperTruth, s5PiperTold. Stats: piper.spark +1 (8 -> 9; cap 20), piper.closer +1 (0 -> 1; cap 10). Not a desk call: calls.count untouched.
PART('not_exactly_nothing', {
  title: "Not Exactly Nothing",
  location: "Carmel · the Kincaids’ back step",
  time: 'Thu May 27, 2010 · 9:35 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "PROGRAMMING NOTE. the internship ends tomorrow at carb day. sunday i am OFF DUTY for the first time in my life", time: 'Thu 8:50 PM' },
      { from: 'Doug', text: "i have two infield wristbands and a cooler with your name on it. the name is lambda. it's in sharpie. it's not coming off", time: 'Thu 8:50 PM' },
      { from: 'Doug', text: "say yes or say something funnier", time: 'Thu 8:51 PM' }
    ] },
    { t: 'p', text: "He read it at the kitchen sink with a wire brush in his other hand. He read it again on the back step, where the concrete still had the day in it and the Hendersons’ yard was going blue." },
    { t: 'p', text: "He had two things that were funnier. *define cooler.* That was one. He typed it and looked at it. Then he took it out a letter at a time, because either one would have been a third time, and she had been counting since April." },
    { t: 'p', text: "*Doug* sat between *Dad* and *Drew.* He had never once pressed it." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'wes', text: "Calling Doug…", time: 'Thu 9:35 PM' }
    ] },
    { t: 'p', text: "It rang. Somewhere in Speedway a flip phone was making the sound of a car going by very fast, and she was letting it. It went by once. It went by twice. He could picture her looking at it." },
    { t: 'p', text: "The line opened on a television and a screen door and no hello." },
    { t: 'p', text: "“**Lambda** is *calling.*” It was the booth, pitched for the back row. “Folks, I’m being told the phone works in *both directions.* This is unprecedented. We’re going to stay with this.”" },
    { t: 'p', text: "“Hi, Piper.”" },
    { t: 'p', text: "“He’s on a *telephone.* With his *voice.* We have no file footage of this.”" },
    { t: 'p', text: "“You said you’re a caller. I figured it ought to come in on your equipment.”" },
    { t: 'p', text: "“Oh, that’s good. That’s *annoyingly* good. Okay. I’m sitting down. I’m on a tire. Go.”" },
    { t: 'p', text: "“I want to say yes.”" },
    { t: 'p', text: "“That’s not a yes. That’s a yes with a *trailer* on it.”" },
    { t: 'p', text: "“There’s two things you ought to have first. You asked me twice. Once under a ceiling in Wright, and once on a roof. I didn’t answer you either time.”" },
    { t: 'p', text: "The television went off. He heard that, the small click of it, and then just the screen door breathing on its spring." },
    { t: 'p', text: "“I’m listening,” Piper said. It was nearly her own voice." },
    { t: 'choice', id: 's5e02c7_truth', style: 'dialogue', prompt: "*She asked twice. Both things, then, in whatever order he can stand.*", options: [
      { tag: 'Truth', text: "In order. Plain.",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e2PiperTruth: 'order', s5PiperTold: true }, log: "Thu May 27. I called Doug for the first time and told her both things, in order, before I said yes to Sunday." },
        blocks: [
          { t: 'p', text: "“One. I’m sleeping with an ex. We’re transparent with each other about everything. That includes that we’re not getting back together. She said it first, and I said it back, and nobody’s waiting for it to change.”" },
          { t: 'p', text: "“Copy.” Small, quick, a pencil going." },
          { t: 'p', text: "“Two. There’s someone else.” He looked at the Hendersons’ sprinkler head, which was down for the night. “She’s not exactly nothing. But she’s not really anything right now either.”" }
        ] },
      { tag: 'Deflect', text: "“Two things. Neither one’s a girlfriend.”",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e2PiperTruth: 'neither', s5PiperTold: true }, log: "Thu May 27. I called Doug for the first time. I told her neither one was a girlfriend, then told her both, before I said yes to Sunday." },
        blocks: [
          { t: 'p', text: "“Two things. Neither one’s a girlfriend.”" },
          { t: 'p', text: "“Strong open. Leading with the *disclaimer.*”" },
          { t: 'p', text: "“I’m sleeping with an ex. We’re transparent with each other about everything, and that includes that we’re not getting back together. That’s the first one.”" },
          { t: 'p', text: "“And the second one is also not a girlfriend.”" },
          { t: 'p', text: "“The second one is someone else.” He looked at the Hendersons’ sprinkler head, which was down for the night. “She’s not exactly nothing. But she’s not really anything right now either.”" }
        ] },
      { tag: 'Blunt', text: "The vague one first. Get it over with.",
        fx: { stat: { 'piper.spark': 1, 'piper.closer': 1 }, flag: { s5e2PiperTruth: 'vague', s5PiperTold: true }, log: "Thu May 27. I called Doug for the first time and told her both things, the vague one first, before I said yes to Sunday." },
        blocks: [
          { t: 'p', text: "“I’m going to do the bad one first.”" },
          { t: 'p', text: "“There’s a *bad* one. Folks.”" },
          { t: 'p', text: "“There’s someone.” He looked at the Hendersons’ sprinkler head, which was down for the night. “She’s not exactly nothing. But she’s not really anything right now either.” He kept going before she could get in. “And the other thing’s simple. I’m sleeping with an ex. We’re transparent with each other about everything, and that includes that we’re not getting back together.”" }
        ] }
    ] },
    { t: 'p', text: "There was a short silence on the line. Then she laughed." },
    { t: 'p', text: "It was not the booth’s laugh. It came up out of her like something she had dropped a wrench on. He heard the phone go away from her face and come back, and she was still going." },
    { t: 'p', text: "“*Not exactly nothing.*” She could hardly get it out. “Lambda. That’s not a status. That’s a *weather report.* That’s a guy in a tie in front of a map. *Not exactly nothing, clearing by evening.*”" },
    { t: 'p', text: "He was laughing too. He had not planned to. He sat on his parents’ back step with his elbows on his knees and laughed at the truest sentence he owned, said out loud to a girl on a tire, and it sounded exactly as bad as she said it did." },
    { t: 'p', text: "“The first one I get,” she said, when she could. “The first one’s a *lease.* Two adults, everything in writing, nobody’s renewing. Fine. Great. I respect a lease. But the *second* one. You called me on the *phone* to tell me there’s a forty percent chance of a person.”" },
    { t: 'p', text: "“I’d have said thirty.”" },
    { t: 'p', text: "“He’d have said *thirty,*” and that set her off again, and it set him off, and for a while the call was just the two of them being no use to each other from twenty-five miles apart." },
    { t: 'p', text: "“It’s not helpful,” he said, finally." },
    { t: 'p', text: "“It is *so* not helpful.”" },
    { t: 'p', text: "“There’s not really anything going on there. That part’s just true. But she’s a person who’s relevant, if you and I are going to have this conversation. So she’s in it.”" },
    { t: 'p', text: "“She’s in it.”" },
    { t: 'p', text: "“She’s in it.”" },
    { t: 'p', text: "The laugh ran down. For about half a second there was nobody in the booth at all. He could hear her breathe, and a dog a long way behind her, and he had the idea that she was looking at something that was not in the garage. He did not know what. She did not tell him. She did not ask him one thing." },
    { t: 'p', text: "“Okay,” Piper said. “That’s an answer. That’s the first one you ever gave me. You went oh-for-two in the spring, I kept the box score.”" },
    { t: 'p', text: "“I know you did.”" },
    { t: 'p', text: "“The ceiling one I liked. I told you so at the time. The roof one I let slide, because you’d just talked me off a gutter and it seemed rude.”" },
    { t: 'p', text: "“That was generous.”" },
    { t: 'p', text: "“It was *strategy.* I knew I’d get you in May. Everybody tells the truth in May. It’s the heat. Guys who’ve lied to my dad about a gearbox since March walk in around the twentieth and just *confess.*”" },
    { t: 'p', text: "“And here’s mine, since we’re doing this. I’m a caller, Lambda. I don’t need a pit crew.” She said it flatly, the way she had told him once that her tooth was structural. “I’m not asking who’s on the team. I’m not asking to be on the team. I’m asking for Sunday. A fence. A cooler. And whatever happens after that happens on a roof, and the roof’s got rules.”" },
    { t: 'p', text: "“What are the rules?”" },
    { t: 'p', text: "“You’ll get them at the roof. You’re fun. Don’t make it weird. That one’s not a roof rule, that one’s just standing. That one’s the whole constitution.”" },
    { t: 'p', text: "“I can do that.”" },
    { t: 'p', text: "“I know you can. That’s why there’s a cooler. I don’t Sharpie a cooler on a maybe.”" },
    { t: 'p', text: "“When did you Sharpie it?”" },
    { t: 'p', text: "“That’s a roof question,” Piper said, with dignity, “and we are not on a roof.”" },
    { t: 'p', text: "A moth was working on the porch light. She wanted to know why he sounded like he was lying down, and he said he was sitting up, this was just what he sounded like now. He had spent a week on a lumber pile and four days tying wire. He could not make a fist before nine in the morning." },
    { t: 'p', text: "“Lambda has a *trade.*”" },
    { t: 'p', text: "“Lambda has a reel on his belt and ten bad ties in his pocket.”" },
    { t: 'p', text: "“I don’t know what any of that is and I’m keeping all of it. Keep the belt.”" },
    { t: 'p', text: "He asked how her eleven days had been, and she was back in the booth before he had finished asking." },
    { t: 'p', text: "“Eleven days of carrying coffee up a staircase to four men in headsets, Lambda. I know how every one of them takes it. One of them takes it *wrong.* Tuesday they let me read a sponsor tag. Not on the air. Off the air, into the real microphone, to hear how it sat.”" },
    { t: 'p', text: "“How’d it sit?”" },
    { t: 'p', text: "“A man who’s had a headset on for forty years took his glasses off and told me I talk too fast.” A beat. “And then he said, do it again.”" },
    { t: 'p', text: "“That’s good.”" },
    { t: 'p', text: "“That’s the best thing that’s ever happened to me, and I had to go stand in a stairwell about it.” She went on without a seam. “You know I had a shift? In the spring. WIUX, Sunday mornings, two to six. Nobody’s up. That’s the point, you can’t hurt anybody. They sent me to a women’s tennis match once and it rained, and I called a rain delay for forty minutes. Forty minutes of a tarp. Nothing happening. A guy with a squeegee.” She sounded fond of him. “Which is the whole job. Anybody can call a pass.”" },
    { t: 'p', text: "He thought that was probably true of more than radio, and kept it to himself." },
    { t: 'p', text: "“*Logistics,*” Piper said, and the back row got it again. “Sixteenth and Georgetown. The corner. Six in the morning, and I mean six, the gates go at six and after that it’s a migration. Park on a lawn. Pay the lawn. Bring nothing glass. Wear real shoes, it’s an infield, and wear a shirt you do not love.”" },
    { t: 'p', text: "“What happens to the shirt?”" },
    { t: 'p', text: "“*May* happens to the shirt.”" },
    { t: 'p', text: "“Six. Sixteenth and Georgetown.”" },
    { t: 'p', text: "“Say the other thing.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“He said *yes,* folks.” Quietly, for her, almost to herself; he had the impression of a fist going up in a dark garage with nobody there to see it. “Lambda is *entered.* Get some sleep. Hydrate. Doug’s clear.”" },
    { t: 'p', text: "The line shut like a flip phone. He sat a minute longer with the step warm under him. He had told two people the truth in two weeks, in two different directions, and neither of them had asked him for anything he did not have. He was not used to it. He thought he could get used to it." },
    { t: 'p', text: "Inside, his mother had left the light on over the stove. He went in and found a shirt he did not love." }
  ],
  next: 'twelve_forty'
});
