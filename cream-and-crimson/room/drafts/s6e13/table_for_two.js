// S6E13 table_for_two — "Table for Two" — TIER-1 (Group A). sc 12, target ~800 on any path.
// WED Nov 10, 2010, 5:20-5:45 PM. Lambda Nu, third floor front. CALL #162 (hers; nine minutes).
// REVISION NOTES REV-1 (B1) GOVERN: the Tallent dinner is THURSDAY at seven, so every line here says TOMORROW; tonight is not a Reid night.
// REV-2 (B2): she learns only of the COFFEE (Thursday, half past three). "An old friend tonight. Late." / "I am not asking tonight. I am noting
//   that you told me." stand (no name; Hannah is never named).
// Caroline EXTERIOR ONLY (a voice on a telephone), NO CONTRACTIONS. No jealousy from her on the page; no definition of "dating"; she does not name
//   anybody's bed; he does not ask her not to go; no "love". One plain true sentence, his (beat 3).
// KNOWLEDGE: Caroline asked in October NOT to be told the Collins girl's name ("a tan coat and a binder"); he does not say it here.
// Ellen's and Teddy's texts are family context only. m10 s6e13m10_chairs (one | hungry) -> s6e13Chairs.
// Effects: s6Call162, s6ToldHerNicole, calls.count +1 (-> 162).
PART('table_for_two', {
  title: "Table for Two",
  location: "Lambda Nu · third floor front",
  time: 'Wed Nov 10, 2010 · 5:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was at the desk with a clean shirt on and the window going dark when his mother found him. She had been owed a number since last Thursday." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Thanksgiving. I am counting chairs and I need a number by Friday. How many are you?", time: 'Wed 5:21 PM' }
    ] },
    { t: 'p', text: "A week ago he would have had to think about it. It was a short sum now." },
    { t: 'choice', id: 's6e13m10_chairs', style: 'phone', app: 'sms', thread: 'mom', time: 'Wed 5:22 PM', prompt: "Ellen Kincaid is counting chairs. She is not asking who. She is asking how many.", options: [
      { tag: 'Plain', text: "*one. me.*", sms: "one. me.",
        fx: { flag: { s6e13Chairs: 'one' }, log: "Wed Nov 10. Mom asked how many chairs I am for Thanksgiving. I told her one." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "one. me.", time: 'Wed 5:22 PM' },
            { from: 'mom', text: "One. Thank you. That was not so hard.", time: 'Wed 5:23 PM' },
            { from: 'mom', text: "226. —T.", time: 'Wed 5:24 PM' }
          ] }
        ] },
      { tag: 'Joke', text: "*one. i eat like two.*", sms: "one. i eat like two.",
        fx: { flag: { s6e13Chairs: 'hungry' }, log: "Wed Nov 10. Mom asked how many chairs I am for Thanksgiving. I told her one, and that I eat like two." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "one. i eat like two.", time: 'Wed 5:22 PM' },
            { from: 'mom', text: "One chair. Two plates. I know who I raised.", time: 'Wed 5:23 PM' },
            { from: 'mom', text: "226. —T.", time: 'Wed 5:24 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Teddy’s number had come in under hers, on her phone, as it did every day." },
    { t: 'p', text: "At 5:35 the phone went again, and it was not his mother." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "CORRECTIONS DESK · incoming call", time: 'Wed 5:35 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { s6Call162: true } } },
    { t: 'p', text: "She was on the back stair at Kappa Rho. He knew the sound of it by now. There was a hair dryer going two floors above her, and she had not begun with the Desk. There was no Desk in it at all." },
    { t: 'p', text: "“You learned where I shall be tomorrow evening from Reid,” Caroline said, “across a tray, with a French fry in his hand. I did not care for that. I should have told you myself, and I am telling you now, late.”" },
    { t: 'p', text: "He sat back in the chair." },
    { t: 'p', text: "“I am dining at Tallent tomorrow at seven. I shall not be reachable afterward. You know what that sentence means, and I am not going to dress it.”" },
    { t: 'p', text: "“I know what it means.”" },
    { t: 'p', text: "He did. She had never once made him guess at it, and she had never once described it. He had come to think that those were the same courtesy." },
    { t: 'p', text: "“I am not apologizing for the dinner. I am apologizing for the tray.”" },
    { t: 'p', text: "He took it. It went in under the good mood and sat there, and it was heavy, and the good mood did not go anywhere. He had found out on Monday night that he was going to have to carry both. He had not expected to be handed the second one so politely." },
    { t: 'p', text: "“I’m in a good mood this week,” he said. “And tomorrow night I’m going to be in a worse one. Both are true. I’m not asking you to fix the second one.”" },
    { t: 'p', text: "The hair dryer stopped. He heard her breathe." },
    { t: 'p', text: "“No,” Caroline said. “But I am glad to be told. I should rather have your Thursdays reported than managed.”" },
    { t: 'p', text: "“Then I’ve got two more things to report.”" },
    { t: 'p', text: "“Go on.”" },
    { t: 'p', text: "“The girl from Collins texted me yesterday. The tan coat.”" },
    { t: 'p', text: "“And the binder. I asked to keep the inventory there.”" },
    { t: 'p', text: "“It’s staying there. She wants the conversation I offered her in October. She said maybe not the apology. Coffee, tomorrow, half past three.”" },
    { t: 'p', text: "“Good.” It came at once, and warmly. “She is owed it, and you are owed nothing by it. Go.”" },
    { t: 'set', fx: { flag: { s6ToldHerNicole: true } } },
    { t: 'p', text: "“And I’m seeing an old friend tonight. Late.”" },
    { t: 'p', text: "There was a pause on the stair. It was not a long one. He did not fill it, and he did not give her a name, because a name had not been asked for." },
    { t: 'p', text: "“I am not asking tonight,” Caroline said. “I am noting that you told me.”" },
    { t: 'p', text: "“That’s everything I’ve got,” he said." },
    { t: 'p', text: "“It is a good deal. You used to give me rather less, and a week afterward.” She did not say it unkindly. She said it as a person reads out an improved figure." },
    { t: 'p', text: "Her voice had not changed. She had taken the thing from him and set it down where she could find it again, and she had not turned it over to see what was underneath." },
    { t: 'p', text: "“Now,” she said, and some of the height came back into it. “The crossword. Thirty-one across was OVER. I altered it. The puzzle is now incorrect in ink, and I regret nothing.”" },
    { t: 'p', text: "At lunch she had turned the puzzle around on the table for him, without a word, for as long as it took to read one answer in ink. Then she had turned it back and carried her tray away." },
    { t: 'p', text: "He laughed. It got out of him before he could decide whether he was allowed to, with tomorrow sitting where it was." },
    { t: 'p', text: "“There,” Caroline said. “That is the sound I wanted to leave with.” She breathed in. “Wind your watch, Kincaid.”" },
    { t: 'p', text: "She hung up first. The screen said nine minutes." },
    { t: 'p', text: "He looked at the Hamilton. It was a quarter to six, and the watch was not due until ten, and she knew that as well as he did. She had only wanted to give him an instruction that he could keep." }
  ],
  next: 'sign_off'
});
