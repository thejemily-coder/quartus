// S4E06 seventy_one — "The Desk Has Read the Bill" — TIER-1 (Group A, the desk). Call #71. POLITICAL BANTER. Wed Apr 7, 12:20 – 1:01 AM
// (Tue night). Briscoe north stairs. He walked Kelsey nowhere tonight (she is at A-D-Tau until late; formal favors). Entry: she is
// "reading a long document for work" (which paper is not said); "the second-longest thing the desk has read this month." She has read
// the law; NO page count ("depends on who set the margins"); NO dollar figure. FACTS (beat sheet §9 only): signed Tue Mar 23, 2010;
// the reconciliation act signed Tue Mar 30 (the student-loan changes rode on it); most coverage begins 2014; the Congressional Budget
// Office scored it as reducing the deficit over ten years; no public option; the House bill's Commissioner did not survive the Senate.
// c6 s4e6c6_accounting (s4e6Accounting window | assumptions | concede; wes.politics +0 / +1 / -1, clamped): three written rounds; she
// wins a different point on each. THE SORE SPOT: "Correction. On the tenth of September this desk reported the public option as
// 'resting.' ... The desk regrets nothing. It is merely *furious.*" / "I heard a negotiation." / "For forty-seven days you were even
// right." THE "WES CARES" SEED (small, deniable, never explained): she pushes the accounting past where it is fun; "That is not what a
// liability is, and you know it."; a breath that is not offence; "There. Entered." ("Noted." is NOT used.) Tomorrow is not discussed.
// Stats: calls.count +1 (-> 71). Flags: healthCareBanter. "Kincaid" throughout; no "Wes"; no "Caroline" from him.
PART('seventy_one', {
  title: "The Desk Has Read the Bill",
  location: "Briscoe Quad · the north stairs, the third step",
  time: 'Wed Apr 7, 2010 · 12:20 AM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He had walked nobody anywhere. Kelsey was at the A-D-Tau house until all hours with a glue gun and a hundred and forty favors, and had told him so at six, by text, in capitals. So there had been no Teter, no step under the light, no eleven minutes back. He had come up from Wells with Lincoln and done cost accounting at his desk until the numbers went soft, and at twenty past twelve the phone lit on the ledger, and he was down the hall before Isaiah could turn over." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Wed 12:20 AM' }
    ] },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "“Good evening. The desk is reading a long document for work and has come up for air.”" },
    { t: 'p', text: "She did not say which paper the work was for. He had stood on the library steps four hours ago and been told that a paper was going to go and ask what day it was. He sat down on the third step and left it alone." },
    { t: 'p', text: "“How long is long?”" },
    { t: 'p', text: "“It is the second-longest thing the desk has read this month.”" },
    { t: 'p', text: "“What beat it?”" },
    { t: 'p', text: "“The law, Kincaid.” A page went over on her end, crisply. “The health-care law. All of it.”" },
    { t: 'p', text: "Of course she had. In the fall she had gone through the House’s version in pieces, with a pencil, and had reported on it to him as if it were a serial. He leaned his head back on the cinderblock. He had not known until this second how long it had been since she had picked a fight with him about the government. February. It had been since February, and he had missed it, as you miss a noise in a house. He felt his shoulders come down off his ears. It was the one fight they had that had nobody in it but the two of them and three hundred million strangers." },
    { t: 'p', text: "“All of it,” he said. “How many pages is all of it?”" },
    { t: 'p', text: "“The desk will not say, because that depends entirely on who set the margins, and it has now seen three sets. But all of it. Both acts. The one he signed on the twenty-third of March, which was a Tuesday. And the repairs, which he signed the Tuesday after, with the student loans riding on the back of them like a child on a bicycle.”" },
    { t: 'p', text: "“You read the reconciliation bill.”" },
    { t: 'p', text: "“It is the better of the two. It is shorter and it knows what it wants.” She let a second go. “The desk has one bereavement to report. You will remember the Commissioner.”" },
    { t: 'p', text: "“The guy who didn’t exist.”" },
    { t: 'p', text: "“He was invented in the first hundred pages of the House bill and given a very great deal to do. He did not survive the Senate. He is not in the law anywhere; the desk looked. Nobody has said a word about it.” A pause, grave. “The desk misses him.”" },
    { t: 'p', text: "He was grinning at a radiator. “You’re the only person in Indiana who read it.”" },
    { t: 'p', text: "“The desk is one of perhaps nine people in the country who read it, and four of those were paid. It does not say so to boast.” She did, a little. “For a year everyone the desk knows has held an opinion about a document. It seemed to the desk that somebody ought to go and see whether the document was in.”" },
    { t: 'p', text: "“Was it in?”" },
    { t: 'p', text: "“It was in. It was not at all what its mother said about it. They rarely are.”" },
    { t: 'p', text: "“Okay. So what’s it do? Give me the brief. Two inches.”" },
    { t: 'p', text: "“Very little, at first, which is the part nobody has been told. Most of the coverage does not begin until 2014. The desk will be twenty-three and will have forgotten what it was promised.” The page again. “And the Congressional Budget Office has scored the pair of them as reducing the deficit over ten years. The desk mentions that only because the correspondent has just drawn breath.”" },
    { t: 'p', text: "He had. She could hear a breath being drawn in Briscoe from the other side of campus; she had been able to since about October." },
    { t: 'choice', id: 's4e6c6_accounting', style: 'dialogue', prompt: "*The score.*", options: [
      { tag: 'The window', text: "“It’s ten years of revenue against six years of spending.”",
        fx: { flag: { s4e6Accounting: 'window', healthCareBanter: true }, log: "Wed Apr 7, call #71. The desk has read the health-care law. I argued the ten-year window: ten years of revenue, six of spending." },
        blocks: [
          { t: 'p', text: "“It’s ten years of revenue against six years of spending,” he said. “The taxes start early. The coverage starts in 2014; you just said so. Score that over ten years and of course it comes out ahead. Anything balances if you start the clock early.”" },
          { t: 'p', text: "“That is a real objection,” she said, and he sat up a little, because she did not hand those out. “The desk concedes the clock. It then observes that the correspondent has just described, with disapproval, a household that puts money by for four years before it buys the thing. The desk had understood that Carmel was in favor of those.”" },
          { t: 'p', text: "“A household doesn’t then go on buying it every year forever.”" },
          { t: 'p', text: "“A household does exactly that. It is what a household is, Kincaid; ask your mother what groceries are. The question is whether the money goes on arriving as well. The office says that it does. The desk read the footnotes.” The page. “That is where they keep it.”" },
          { t: 'p', text: "“Keep what?”" },
          { t: 'p', text: "“Whatever one was hoping not to find. In this case it was not there. The desk was as surprised as you are.”" },
          { t: 'p', text: "He had the clock. She had the groceries. He marked it a split and knew, marking it, that she had not." }
        ] },
      { tag: 'The assumptions', text: "“It only balances if Congress makes every cut it booked.”",
        fx: { flag: { s4e6Accounting: 'assumptions', healthCareBanter: true }, log: "Wed Apr 7, call #71. The desk has read the health-care law. I argued the assumptions: it only balances if Congress makes every cut it booked." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'wes.politics': 1 } } } ] },
          { t: 'p', text: "“It only balances if Congress makes every cut it booked,” he said. “Every one. On schedule. For ten years.” He waited a beat. “Has Congress met Congress?”" },
          { t: 'p', text: "There was a short hard sound on the line, and then nothing, which meant a wrist had gone to a mouth." },
          { t: 'p', text: "“That is very nearly good,” she said, when she could. “The desk will take it for the masthead. It is also not an argument about the law. It is an argument about people, and the correspondent has been on record since August as a forces man.”" },
          { t: 'p', text: "“Forces would cut it. People won’t.”" },
          { t: 'p', text: "“The office scores the statute as it is written. It does not score the character of the men who wrote it. If it did, nothing would ever have scored.” The page. “The correspondent prepares balance sheets. The desk has watched him. He does not stand beside one afterward apologizing for what management may do in the spring.”" },
          { t: 'p', text: "He did not have an answer to that which was not *somebody should.* She had the laugh from him and the point from him, both, and she had only paid for one of them." }
        ] },
      { tag: 'Concede', text: "“The score’s the score. I don’t believe a ten-year anything.”",
        fx: { flag: { s4e6Accounting: 'concede', healthCareBanter: true }, log: "Wed Apr 7, call #71. The desk has read the health-care law. I gave her the score and said I don't believe a ten-year anything." },
        blocks: [
          { t: 'if', cond: "(s['wes.politics'] || 0) > -10", then: [ { t: 'set', fx: { stat: { 'wes.politics': -1 } } } ] },
          { t: 'p', text: "“The score’s the score,” he said. “I’m not going to tell you they added it wrong. I just don’t believe a ten-year anything. Nobody at Kelley would sign it.”" },
          { t: 'p', text: "“Kelley,” she said, “made the desk price a thirty-year bond last Tuesday. A man did it on a projector, to the penny, without blushing. Nobody left the room.”" },
          { t: 'p', text: "“That’s a contract. That’s a fixed coupon. This is ten years of guessing what four Congresses do.”" },
          { t: 'p', text: "“Then the correspondent does not disbelieve the arithmetic. He disbelieves the future.” The page. “So does the desk. It is why it reads. But one cannot vote against the future, Kincaid; it is not on the ballot. One can only ask for the best estimate going and write down who made it.”" },
          { t: 'p', text: "“And blame them later.”" },
          { t: 'p', text: "“By name. In the second paragraph.” He could hear how much she liked that. He had given her the score at the top and she had taken the rest of the field anyway, a yard at a time, for the pleasure of it." }
        ] }
    ] },
    { t: 'p', text: "He was down a point and he knew exactly where the ball was. It had been lying in the open all night. She had read every page of the thing and had told him what was in it, and she had not once said what was not." },
    { t: 'p', text: "“And your public option?” he said." },
    { t: 'p', text: "Silence. One second of it, which he counted on the Hamilton. Somewhere under her a door opened and shut." },
    { t: 'p', text: "“Correction,” Caroline said." },
    { t: 'p', text: "The desk came all the way up, every corner square, like a flag at a funeral." },
    { t: 'p', text: "“On the tenth of September this desk reported the public option as ‘resting.’ It was not resting. It has since been buried, by a gentleman from Connecticut, without the desk’s consent. The desk regrets—”" },
    { t: 'p', text: "She stopped. He waited. He was holding the phone with both hands." },
    { t: 'p', text: "“The desk regrets nothing,” she said. “It is merely *furious.*”" },
    { t: 'p', text: "He laughed so that it went up three flights. He put his forehead down on his knee and laughed into it. That correction was the first thing she had ever sent him. It had come at a quarter past two on a school night, from a number that did not have a name yet, and he had read it in the dark, twice; and now, seven months on, with an act of Congress signed twice, she had filed the last of it." },
    { t: 'p', text: "“I heard a negotiation,” he said, when he had the breath." },
    { t: 'p', text: "“You heard one, Kincaid.” Dry as a cracker. “For forty-seven days you were even right. The desk has the dates. It does not enjoy having them.”" },
    { t: 'p', text: "Neither of them told the rest of it. They did not need to. A vending machine in September, a muted television, a girl with a can of Diet Coke who had already pronounced the thing dead; and a boy from Carmel who said a door had been left open on purpose, and by a quarter past two had got a correction for it, in writing, from the girl. It was still in his phone. He had never deleted anything she sent." },
    { t: 'p', text: "“So we’re even.”" },
    { t: 'p', text: "“We are nothing of the kind.” And he heard her turn, not a page this time but herself, on the stair, settling her back against something; and when she came on again her voice had a brightness in it that he ought to have known. “Since the correspondent has leaned on his discipline all evening, the desk has a question about it. A deficit. That is a liability.”" },
    { t: 'p', text: "“The debt’s the liability. The deficit’s what you add to it every year.”" },
    { t: 'p', text: "“But owed.”" },
    { t: 'p', text: "“The debt’s owed. Sure.”" },
    { t: 'p', text: "“To whom?”" },
    { t: 'p', text: "“Whoever holds the bonds. Banks. Other countries. Somebody’s retirement.”" },
    { t: 'p', text: "“Then a great deal of it is owed by the country to the country. The desk’s understanding is that a thing one owes oneself nets to nothing. One may write it on either side.”" },
    { t: 'p', text: "“You can’t net it. It’s not one person. It’s the Treasury owing a guy in Fort Wayne.”" },
    { t: 'p', text: "“The gentleman in Fort Wayne is a citizen. The desk nets him.”" },
    { t: 'p', text: "“You don’t get to net him, Whitlock.”" },
    { t: 'p', text: "“Then the desk will carry him as an asset. He sounds a steady sort.” She was enjoying it; he could hear her being reasonable at him, one even sentence after another, and for the first three it had been funny. “It is only that the desk has begun to suspect these columns are a matter of taste. One has a thing, and one puts it on the left if one is cheerful and the right if one is not. The desk could do the correspondent’s major in an afternoon, with a ruler—”" },
    { t: 'p', text: "“That is not what a liability is, and you know it.”" },
    { t: 'p', text: "It was out before he had picked it. He heard it in the stairwell after it had gone: level, every word with its edges on, not a contraction anywhere. The voice he did not like. It was the second time in a week that it had come out of him at her, and this time there was not even a hypothetical to blame. It was a balance sheet. She had been wrong about a balance sheet, on purpose, four times running, and he had spoken to her as if she had insulted his mother." },
    { t: 'p', text: "He opened his mouth to take it back." },
    { t: 'p', text: "On the line there was a breath. It was not a hurt one. He knew her hurt one; it went in through the nose and stayed. This one went in a little quick and came out slowly, and that was all it was, a breath, on a stair on the other side of campus." },
    { t: 'p', text: "“There,” she said. “Entered.”" },
    { t: 'p', text: "“…What’s entered?”" },
    { t: 'p', text: "“The hour, Kincaid. It is one minute past one, and the desk has four sections left of a very long document.” The brightness had not gone anywhere; it had only gone back under the desk voice, where she kept it." },
    { t: 'p', text: "“I didn’t mean to—”" },
    { t: 'p', text: "“The desk accepts the definition. It will carry the gentleman in Fort Wayne as a liability, under protest. Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She hung up first." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "The screen said *41:07.* He sat with it. Neither of them had said the word *dinner;* that had all been done on paper, under a table, and filed. What he had was the other thing. He had lost his temper over double-entry bookkeeping at one in the morning, and she had said *there,* and he could not make it mean anything, however he held it. He picked up the penny. He put it back. He went down the hall, and the fire door stuck where it always stuck, and he put his shoulder into it harder than it needed." }
  ],
  next: 'proper_channels'
});
