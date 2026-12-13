// S5E05 cold_open — "The Decision" — TIER-1 (Wes/Caroline, by phone). CALLS #117 (recalled, one clause) and #118.
// Thu Jul 8, 2010, 9:00–10:20 PM EDT. The Kincaid den; the Bold in Lake Forest.
// V: "The Decision", ESPN, 9 PM ET, Boys & Girls Club of Greenwich, Connecticut; the sentence at about 9:28.
// She rings early from the habit of Thursday (no piece this week). "Explain it to me as though I were a hostile editor."
// c1 s5e05c1_decision (cleveland | player | teddy) -> s5e5Decision; no stat fx. In every option she takes the other side for sport, then
//   the true one, verbatim: "He was entitled to go. He was not entitled to make them watch."
// E4 READ R9 (s5e4Teddy: audit | name | witness; REAL = witness): Teddy's form of address, ONE if-block. Placed at the sentence (9:28), since his line
//   says Cleveland "has been robbed".
// E4 READ R2 (s5e4Driveway: weeks | belt | thanks; REAL = thanks): the planner, ONE if-block. 'thanks' answers the driveway exchange
//   ("Thank you for coming to my house." / "Thank you for having me in it.") without re-quoting her own line.
// Jim: "Hm." (one). Ellen folds a towel and does not look at the phone; she says nothing (ELLEN IS DONE).
// Tennessee: Wes tells her Tack has something to say that does not go on a phone (she did not know); she does not ask what.
// NEVER: the Bulls or any suitor list; the Cleveland owner's letter; Reid's opinion (rule four); "Not yet."; his "Caroline"; her "Wes" (rationed: none here).
// Flags: s5e5Decision. fx: calls.count +2 (-> 118). Touches: none.
PART('cold_open', {
  title: "The Decision",
  location: "Carmel · the Kincaids’ den",
  time: 'Thu Jul 8, 2010 · 9:00 PM EDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "On Tuesday she had rung at ten to twelve to report that the pie had reached Winnetka level, and to have that entered. It was the hundred and seventeenth call, and he had entered it." },
    { t: 'p', text: "On Thursday at nine the whole house was in the den, because ESPN had given a man an hour. He was sitting in a director’s chair in a checked shirt, in the gymnasium of a boys’ and girls’ club in Greenwich, Connecticut. There were children in rows behind him who had been told to sit still. Across from him a second man held a stack of cards. It had been on for twenty minutes and nothing had been said yet. That appeared to be the show." },
    { t: 'p', text: "Teddy was on the floor with the yardstick across his knees. He had never been to Cleveland. He was for Cleveland as he was for any party that had come without counsel. “Somebody has to be,” he had said at supper, and had brought the yardstick in case." },
    { t: 'p', text: "His father was in his chair with the *Star* shut on his knee. He was watching it the way he watched film of another man’s operation. His mother had the end of the couch and the laundry basket, and was folding towels in thirds." },
    { t: 'p', text: "At twenty past nine the telephone lit on the arm of the couch." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Thu 9:20 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 2 } } },
    { t: 'p', text: "It was a foot from his mother’s elbow. She laid a towel on the stack, squared it, and took up the next. She did not look at the telephone. He picked it up and went as far as the doorway, where he could put a shoulder on the frame and still see the set." },
    { t: 'p', text: "“Kincaid. There is no piece this week. I have rung from the habit of Thursday, and I find that the habit has a television in it. What is that?”" },
    { t: 'p', text: "“That’s the Decision.”" },
    { t: 'p', text: "“Whose?”" },
    { t: 'p', text: "“LeBron James. He’s telling everybody where he’s going to play basketball.”" },
    { t: 'p', text: "“For an hour.”" },
    { t: 'p', text: "“He hasn’t told us yet.”" },
    { t: 'p', text: "“I have never in my life cared where a man played basketball.” She said it comfortably; she was sitting down to something. “I should like to be made to, for ten minutes. It will be good for my range. Explain it to me as though I were a hostile editor.”" },
    { t: 'p', text: "“He’s from Akron. That’s forty miles from Cleveland. Cleveland got him at eighteen, out of high school. He’s been the best player alive for most of seven years, and they haven’t won it. Now his contract’s up, and he can go anyplace he wants.”" },
    { t: 'p', text: "“Then he may go. Where is the story?”" },
    { t: 'p', text: "“He didn’t call them. He bought an hour of television instead. The ad money goes to the boys’ club, which is the kids, so nobody can say anything.”" },
    { t: 'p', text: "“I see. The children are there so that he cannot be criticized in front of them. That is not charity, Kincaid. That is seating.” The Bold shifted against her ear. “And the man with the cards?”" },
    { t: 'p', text: "“He asks the questions. He’s been asking for twenty minutes.”" },
    { t: 'p', text: "“And has not asked it. Then he is no editor of mine. One asks it first and fills the hour afterward.”" },
    { t: 'p', text: "At twenty-eight past nine the man with the cards asked it, and the man in the chair said that he was going to take his talents to South Beach." },
    { t: 'p', text: "Nobody in the gymnasium made a sound. Teddy lay down. He did it slowly, flat on his back on the carpet, and brought the yardstick up along his chest in both hands, like a knight on a tomb." },
    { t: 'p', text: "“Hm,” said his father." },
    // E4 READ R9 (s5e4Teddy): Teddy's form of address at the phone. One if-block; all three options written.
    { t: 'if', cond: "f.s5e4Teddy === 'audit'", then: [
      { t: 'p', text: "“Tell the audit lady Cleveland has been robbed,” Teddy said, to the ceiling, “and I want it entered.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Teddy === 'name'", then: [
        { t: 'p', text: "“Tell Caroline Cleveland has been robbed,” Teddy said, to the ceiling, “and I want it entered.” He used the name as he had used it all the weekend of the Fourth, as a thing he had been given leave to use. On the couch his mother folded a towel. Her eyes did not move." }
      ], else: [
        { t: 'p', text: "“Tell the witness Cleveland has been robbed,” Teddy said, to the ceiling, “and I want it entered.” She had been the witness in that house since the third of July. She had been handed to him as a hostile one; Teddy had kept the title and let the adjective go, as a courtesy between professionals." }
      ] }
    ] },
    { t: 'p', text: "“My brother says Cleveland’s been robbed. He wants it entered.”" },
    { t: 'p', text: "“The desk has it. I heard the room go.” A pause. “Did he say *talents?*”" },
    { t: 'p', text: "“He did.”" },
    { t: 'p', text: "“In the plural. And he is taking them to a beach.” She considered it. “My grandmother holds that a man who speaks of his own talents has just told you how many he believes he has. I had thought it was only a thing she said about bankers.”" },
    { t: 'p', text: "On the set they had cut to a bar in Cleveland. Nobody in it was saying anything either. A man in a jersey had both hands on top of his head." },
    { t: 'p', text: "“Well?” said Caroline. “You have explained it very fairly, and I distrust that in a man with a brother on the floor. Whose side are you on?”" },
    { t: 'choice', id: 's5e05c1_decision', style: 'dialogue', prompt: "*Whose side. Teddy is flat on the carpet, listening with his whole body.*", options: [
      { tag: 'Cleveland', text: "“He owed them a phone call.”",
        fx: { flag: { s5e5Decision: 'cleveland' }, log: "Thu Jul 8, the den. LeBron picked Miami on television. She asked whose side I was on. I said he owed Cleveland a phone call." },
        blocks: [
          { t: 'p', text: "“Cleveland’s,” he said. “He owed them a phone call.”" },
          { t: 'p', text: "“*Thank* you,” said Teddy, from the carpet." },
          { t: 'p', text: "“Then I shall take the young man,” said Caroline, at once. “He is twenty-five. He has carried out a contract to the letter for seven years, and a city has mistaken a lease for a marriage. Nobody telephones a landlord to break the news gently. I could keep that up until ten.”" }
        ] },
      { tag: 'The player', text: "“He’s twenty-five. He picked a job.”",
        fx: { flag: { s5e5Decision: 'player' }, log: "Thu Jul 8, the den. LeBron picked Miami on television. She asked whose side I was on. I said he was twenty-five and he picked a job." },
        blocks: [
          { t: 'p', text: "“His,” he said. “He’s twenty-five. He picked a job.”" },
          { t: 'p', text: "The yardstick came up off Teddy’s chest and pointed at him, at arm’s length, and stayed there." },
          { t: 'p', text: "“Then I am for Cleveland,” said Caroline, at once. “A job is picked in an office, with the door shut. This one was picked on a stage, in front of children, while the last employer watched from a sofa. One does not resign by parade. I could keep that up until ten.”" }
        ] },
      { tag: 'Teddy', text: "“I’m on the side of whoever’s twelve.”",
        fx: { flag: { s5e5Decision: 'teddy' }, log: "Thu Jul 8, the den. LeBron picked Miami on television. She asked whose side I was on. I said whoever's twelve." },
        blocks: [
          { t: 'p', text: "“I’m on the side of whoever’s twelve,” he said." },
          { t: 'p', text: "Teddy did not move. He went a little pink, lying there, and looked harder at the ceiling." },
          { t: 'p', text: "“Then I am against them,” said Caroline, at once, “on principle. The twelve-year-olds have had a front seat for an hour, and they have learned that a man may leave home on television. Somebody must speak for the adults, and there are so few. I could keep that up until ten.”" }
        ] }
    ] },
    { t: 'p', text: "“But?”" },
    { t: 'p', text: "“But that is sport.” Her voice came down out of the argument and was only hers. “Here is the true one. He was entitled to go. He was not entitled to make them watch.”" },
    { t: 'p', text: "He looked at his brother on the carpet, and at the rows of children on the set, who had still not been told that they could move." },
    { t: 'p', text: "“That’s it,” he said." },
    { t: 'p', text: "“It generally is, on the second attempt. The first is for exercise.” A page turned." },
    // E4 READ R2 (s5e4Driveway): the planner. One if-block; all three options written.
    { t: 'if', cond: "f.s5e4Driveway === 'weeks'", then: [
      { t: 'p', text: "“I have the planner open. You gave me a measurement on a driveway, and I said that I should check it. I have. It comes out at Friday the twenty-third. It is in ink, and it has held.”" }
    ], else: [
      { t: 'if', cond: "f.s5e4Driveway === 'belt'", then: [
        { t: 'p', text: "“I have the planner open. The pie arrived belted. I cannot say the same for my composure. The next entry is Friday the twenty-third, and it is in ink.”" }
      ], else: [
        { t: 'p', text: "“I have the planner open. I was thanked on a driveway on Monday for coming to a house. It appears to be my turn to have you in a city, and the page gives it as a Friday.” She did not say which Friday, or what it was written in. He could hear what it was written in." }
      ] }
    ] },
    { t: 'p', text: "“The twenty-third,” he said. “Sunday’s going to be late, though. I’m in Tennessee Saturday and Sunday. I’ll call from the road.”" },
    { t: 'p', text: "“Tennessee.”" },
    { t: 'p', text: "“Tack. He’s got something to say to me. He says it doesn’t go on a phone.”" },
    { t: 'p', text: "There was a short quiet. He had seen her take a fact that way across a table, looking at it once before she picked it up." },
    { t: 'p', text: "“Then it is something Mr. Tackett has thought about,” said Caroline. “A man does not have another man drive three hundred miles for a remark. Listen with your hat off.”" },
    { t: 'p', text: "She did not ask what it was. He noticed, and was glad of it. He had no idea what it was." },
    { t: 'p', text: "“From the road, then. I shall be up. Go and see to your brother; I believe he has been wronged.” The line went quiet." },
    { t: 'p', text: "He went back in. His mother had finished the towels and gone on to the washcloths. His father had opened the *Star* again, which was his whole review. On the set the man with the cards was still asking, though there was nothing left to ask, and it went on like that until twenty past ten, when somebody in Connecticut finally let the children go home." },
    { t: 'p', text: "“Did she enter it?” said Teddy." },
    { t: 'p', text: "“She entered it.”" },
    { t: 'p', text: "Teddy thought about that. He did not appear to find it sufficient. He settled the yardstick and addressed the ceiling." },
    { t: 'p', text: "“I want it entered.”" },
    { t: 'card', kind: 'act', text: "HIGH WATER" }
  ],
  next: 'dawn_pour'
});
