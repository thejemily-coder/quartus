// S3E08 teter_knot — "Ooh" — TIER-1 (Group B, Kelsey). Thu Feb 18, 5:25-5:45 PM, Teter, Kelsey and Bree's room. Heat 0.
// Opens on the good knot (wells_stair ended 4:53 PM). B KNOWS NOTHING OF THE STAIRWELL BUT WHAT WES SAYS ON TELL: no prose about the
// tying, the hands, the landing or the words; no interior about Caroline on either road. The lamp on the rail is bare; the paper heart
// (I LIKE YOU SO MUCH IT'S STUPID, his capitals) is pinned over the desk; Tori's scarf.
// ROOM NOTE (deviation, logged): the sheet's "bottom bunk / top bunk" is rendered against the established room: Kelsey's bed is the loft
// over the desk (S3E04-E07) and Bree's is her own raised bed across the room; Kelsey is on the floor, Bree up in her bed.
// e8c4_knot ★ (tieTold told|friend). TELL [canon expectation]: "It *was.* God bless her."; the closet mirror; "You always give me the
// whole thing. I like that about you." (napTold 'strange' callback, one clause); Bree: "Is that roses girl? She knows *knots?*" /
// "She knows everything, Bree, she's a Kappa." kelsey.trust +1 (clamp; E8 stop 17); kelsey.ledger +1 (hidden; clamp at the E8 stop 10).
// FRIEND: "It *was.*" and "You should teach Tyler." True, one name short; no meter; NO narration, no aside, no beat after it.
// Both roads: warm, never a test; she asks nothing twice; she straightens the collar with both hands like hanging a picture; "Friday. You
// look like a *brother.*"; can't come Friday ("like a *widow*"); Saturday is Franklin: the clinic at ten; Pam has asked twice whether he
// eats breakfast. No "I love you" (Saturday); nothing physical beyond the collar and one kiss at the door. The knot stays tied for dinner.
PART('teter_knot', {
  title: "Ooh",
  location: "Teter Quad · Kelsey’s room",
  time: 'Thu Feb 18, 2010 · 5:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came by on the way to house dinner because she had drilled him all week and she ought to see the coat. It was the one coat he owned that buttoned, and it had never been anywhere." },
    { t: 'p', text: "Kelsey was on the floor of the room with her back against the dresser, in sweatpants and Tori’s scarf, with a highlighter in her teeth and an ed psych packet across her knees. Bree was up in her own bed with a laptop on her stomach. The radiator was going. Somebody down the hall was drying her hair, and had been for some time." },
    { t: 'p', text: "Above Kelsey’s desk the paper heart was pinned at four corners, square, his capitals in red marker: I LIKE YOU SO MUCH IT’S STUPID. The trophy stood on the shelf at the head of the loft, looking down its lane. The lamp clipped to the loft rail was bare." },
    { t: 'p', text: "She took the highlighter out of her mouth." },
    { t: 'p', text: "“Stand there.” She pointed it at the middle of the floor. He stood there. She got up off the carpet in one movement, the way she got up off a court, and came and looked." },
    { t: 'p', text: "She looked at the coat first, and nodded at it. She looked at the shirt. Then she looked at the tie, and her eyebrows went up and stayed up." },
    { t: 'p', text: "“*Ooh.* Who did *that?*”" },
    { t: 'p', text: "She touched the knot with one finger, lightly, on the front of it, the way you touch a thing in a museum when the guard has gone round the corner. It was small and even, and it sat where it was supposed to sit. All week it had sat under his left ear." },
    { t: 'choice', id: 'e8c4_knot', style: 'dialogue', prompt: "*She’s seen every knot you tied this week. This isn’t one of them.*", options: [
      { tag: 'Tell', text: "“Caroline. In a stairwell. She said mine was an offense.”",
        fx: { flag: { tieTold: 'told' }, log: "Thu Feb 18. Kelsey asked who tied the tie. I told her." },
        blocks: [
          { t: 'p', text: "“Caroline. In a stairwell. She said mine was an offense.”" },
          { t: 'p', text: "Kelsey put her head back and laughed at the ceiling tile." },
          { t: 'p', text: "“It *was.* God bless her.” She took him by both elbows and turned him round to face the long mirror on the closet door, so that he could see it properly, and stood behind him and looked at it over his shoulder. “Look at that. That’s a *grown-up* knot. That’s a knot that’s going to get a mortgage.”" },
          { t: 'p', text: "In the mirror she had her chin about level with his shoulder and the highlighter still in her hand. She caught his eye in the glass." },
          { t: 'p', text: "“You always give me the whole thing. I like that about you. The nap, and now the stairwell. You’re like a little *newspaper.*”" },
          { t: 'p', text: "From up in the bed across the room, Bree did not look away from her laptop. “Is that roses girl?”" },
          { t: 'p', text: "“That’s roses girl.”" },
          { t: 'p', text: "“She knows *knots?*”" },
          { t: 'p', text: "“She knows everything, Bree, she’s a Kappa.” Kelsey turned him back round by the elbows. “They probably have a class.”" },
          { t: 'if', cond: "(s['kelsey.trust'] || 0) < 17", then: [ { t: 'set', fx: { stat: { 'kelsey.trust': 1 } } } ] },
          { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] }
        ] },
      { tag: 'Friend', text: "“A friend. Mine was an offense.”",
        fx: { flag: { tieTold: 'friend' } },
        blocks: [
          { t: 'p', text: "“A friend. Mine was an offense.”" },
          { t: 'p', text: "“It *was.*” She had both hands on her hips, admiring it, with her head on one side. “Look at that. That’s a *grown-up* knot. That’s a knot that’s going to get a mortgage.” She leaned in close and studied the way it was made. “You should teach Tyler. He wore a clip-on to Travis’s wedding and it fell in the punch.”" }
        ] }
    ] },
    { t: 'p', text: "She did not fix anything, because there was nothing to fix. She took his collar in both hands, one side and then the other, and set it down flat over the tie, and stood back a step with her head on one side, as if she had just hung a picture and was deciding about level." },
    { t: 'p', text: "“Friday,” she said. “You look like a *brother.*”" },
        { t: 'p', text: "“I can’t come,” she said. “I know. I *know,* it’s the men’s, it’s a secret, there’s a candle or a goat or whatever. I’m going to be in the lounge refreshing Facebook like a *widow.*”" },
    { t: 'p', text: "“There’s no goat.”" },
    { t: 'p', text: "“That’s what a guy with a goat would say.”" },
    { t: 'p', text: "“Arnett will be in her chair by the window,” said Bree, without looking up. “Arnett will be wearing black.”" },
    { t: 'p', text: "“Arnett will be wearing *sky blue,* Bree, because Arnett has a Big now, and her Big gave her a scarf.” Kelsey sat down on the edge of the desk chair and pulled one sock up. “And Saturday’s Franklin. The clinic’s at ten. We have to leave by quarter after eight, because I have to set up the cart, and you’re *on* the cart, I already told everybody.”" },
    { t: 'p', text: "“What’s on the cart?”" },
    { t: 'p', text: "“Balls. Forty fourth-graders. You. My mom asked twice if you eat breakfast. Not *if you’re hungry.* If you *eat breakfast.* Like it’s a church you might not belong to.”" },
    { t: 'p', text: "“I eat breakfast.”" },
    { t: 'p', text: "“I told her you eat whatever’s in front of you, and she said *well, that’s not the same thing, Kelsey Mae.*” She looked at the clock over the door. “You’re late. Go. You’re going to be late in a *perfect knot,* and that’s worse, because people will see it.”" },
    { t: 'p', text: "He went. At the door she caught him by the lapel, with two fingers, and kissed him once, quickly, on the mouth, and let go, and did not touch the knot again." },
    { t: 'p', text: "“Don’t sleep in it,” she said. “I mean it. That knot’s got to last till Friday.”" }
  ],
  next: 'bunker'
});
