// S4E06 what_it_can_prove — "A Gap" — TIER-1 (Group C; Wes/Caroline by text). Wed Apr 7, 5:15 AM (prelude) / 5:20 – 6:30 PM.
// Prelude: Sully *54.* (m7 s4e6m7_sully: same | duck -> *what duck*). 5:20 Lincoln at 4N-12 with the floor ledger of publications:
// "The *Fifth Paper* has posted. Four fifty-five. The gap is closed. It was the longest on my list." He does not know the editor; he
// leaves the laptop. Wes reads the post: procedure; the calendar (response due Fri Apr 9 by five; hearing Tue Apr 27; decision within
// three business days, i.e. by Fri Apr 30); "abeyance" in her December words ("From the Old French. It means gaping."); "more than one
// ... Yes."; last line "It prints what it can prove." He sees how much stands on what he told her; not a word of it shows. He does not
// wonder whether the HOLD was opened. Isaiah, tying a shoe: "You reading the news or is the news reading you." m8 s4e6m8_wear
// (blue | tie [kelsey.ledger +1, clamped 25] | church); m9 s4e6m9_read (good | twice | nothing). 6:30 down and over to Teter.
// "the Dean of Students' office" only. Flags: s4e6Sully, s4e6Wear, s4e6Read.
PART('what_it_can_prove', {
  title: "A Gap",
  location: "Briscoe Quad · 4 North, the hall and 4N-12",
  time: 'Wed Apr 7, 2010 · 5:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sully’s number had come through the wall at 5:15 that morning, the bedspring and the buzz, while it was still dark." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "54.", time: 'Wed 5:15 AM' }
    ] },
    { t: 'choice', id: 's4e6m7_sully', style: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', time: 'Wed 5:15 AM', prompt: "*54.*", options: [
      { tag: 'The number', text: "“54.”", sms: "54.",
        fx: { flag: { s4e6Sully: 'same' }, log: "Wed Apr 7, 5:15 AM. Sully sent 54. I sent it back." },
        blocks: [ { t: 'p', text: "He sent it back and was asleep again before the phone stopped glowing on his chest." } ] },
      { tag: 'Day of the duck', text: "“54. Day of the duck.”", sms: "54. Day of the duck.",
        fx: { flag: { s4e6Sully: 'duck' }, log: "Wed Apr 7, 5:15 AM. Sully sent 54. I sent it back: day of the duck." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
            { from: 'sully', text: "what duck", time: 'Wed 5:16 AM' }
          ] },
          { t: 'p', text: "Sully had no idea what a duck was doing in this. At a quarter past five there was no way to explain a duck, so Wes didn’t, and through the wall the bedspring went again, a man lying back down unsatisfied." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "5:20 PM" },
    { t: 'p', text: "Lincoln knocked twice, the way he always knocked, two even knocks with a space between them you could have set a cup in. Naveen knocked once and came in. Everybody else on 4 North just came in." },
    { t: 'p', text: "He stood in the doorway of 4N-12 in his necktie with his laptop open on one forearm like a waiter’s tray and the floor ledger under the other arm. The floor ledger was a green clothbound book from the Kelley bookstore in which Lincoln kept, among other things, a list of every publication on campus that anybody on the floor had ever read, and the date it had last printed. In February he had read one line of it aloud to the ledger itself, *has not posted since December*, and written two words beside it: *A gap.*" },
    { t: 'p', text: "“The *Fifth Paper* has posted,” Lincoln said. “Four fifty-five. The gap is closed. It was the longest on my list.”" },
    { t: 'p', text: "Isaiah, on the bottom bunk with one sneaker on, looked up and then down again." },
    { t: 'p', text: "Lincoln turned the laptop round so that the screen faced the room and read the headline aloud, the way he read anything aloud, every word given the same weight, as if each one had paid the same amount to get in." },
    { t: 'p', text: "“‘How a House Is Heard. Semicolon. A Calendar.’” He looked at it a moment longer. “It has a semicolon in a headline. Nobody does this. I respect it.” He set the laptop on Wes’s desk. “It also contains a number. I have read it once. You may read it. Return it when you are finished. Knock twice; once is Naveen.”" },
    { t: 'p', text: "He went. He did not ask who wrote it. Last night he had sat at the end of a library table with his thermos squared to its edge and minuted the person who had, across from him, for three hours, and he would go on not knowing, and it was the one thing on 4 North that Lincoln Zhou did not have a column for." },
    { t: 'p', text: "Wes sat down and read it." },
    { t: 'p', text: "***HOW A HOUSE IS HEARD; A CALENDAR***" },
    { t: 'p', text: "It began with what an organizational hearing was. It said the university did not ask a chapter’s members one at a time what they had done; it asked the chapter. It said there was one on the calendar this month, and that it would not name the chapter. Then it went in order, in the voice he knew from October, dry and exact, the voice of somebody reading a receipt aloud to the person who had lost it." },
    { t: 'p', text: "*First, a notice. The Dean of Students’ office writes to the chapter and says what it is said to have done. An officer of the chapter signs for it.*" },
    { t: 'p', text: "*Second, a written response. The chapter answers in writing, before the hearing.*" },
    { t: 'p', text: "*Third, a hearing. University staff hear the chapter, which may bring an adviser. The hearing is closed. In the matter now pending it is set for Tuesday, April 27.*" },
    { t: 'p', text: "*Fourth, a record. A panel may weigh the chapter’s response, and statements given in person by individual students. Asked whether the record in the current matter includes more than one statement given in person, the office said: “Yes.”*" },
    { t: 'p', text: "*Fifth, a decision, in writing, within three business days. For a hearing on the 27th, that is no later than Friday, April 30.*" },
    { t: 'p', text: "*Until then, the matter is said to be in abeyance. The word is from the Old French. It means gaping: a mouth held open, waiting to be fed. In law it is a title with no present owner. It is not a finding. It is the time before one.*" },
    { t: 'p', text: "He stopped there." },
    { t: 'p', text: "He knew that paragraph. Not the subject of it; the sentences. He had been given them across a table at Wells in December, under the west windows, when the word was his and he was the one being held in it, and she had said it in three syllables and looked at it and then told him she would not have chosen it for him. He had carried the definition around for a month after that. He had given it to Teddy over the potatoes in Carmel in December, in her cadence, as if it were his." },
    { t: 'p', text: "It was the first place in the post he found himself. His name was nowhere in it." },
    { t: 'p', text: "He went back up and read the fourth part again. *More than one.* Then he sat with it." },
    { t: 'p', text: "February third: a boy coming out of Franklin Hall into the cold and sitting down on the step, *I said it. Nobody typed me.* February fourth: another boy, the one who had said *call* twice on a night in October, crossing the same quad a day behind him, because he had been asked, standing up. Wes had told her that, on the phone, at one in the morning, in the order it happened. Two boys, two days." },
    { t: 'p', text: "And there they were, in a sentence, without a face or a name or a night between them. *More than one. Yes.* Nobody who read it would see anybody cross anything." },
    { t: 'p', text: "He read the whole thing a second time, slower, and this time he read the questions instead of the answers. When is the response due. How long after. Is it open. May the record include. Is the number greater than one. None of them was a hard question. Anybody was allowed to ask them. Only, nobody would have thought to; nobody would have known that the fourth one was the one with something behind it, unless somebody had told them what was back there." },
    { t: 'p', text: "He had. Every question on the page was standing on something he had said to her in the dark, and you could not see a single board of it." },
    { t: 'p', text: "He thought of the twenty-seventh. He did not know whether it was Owen’s day. He thought it probably was. It had not come from Owen, and it had not come from him; it had come out of an office, on the record, because somebody had known exactly which door to knock on and had knocked on it in daylight with her own voice." },
    { t: 'p', text: "The last line was the paper’s own. It had been the last line in October, too, under a mortgage." },
    { t: 'p', text: "*This paper knows a calendar and a number. It prints what it can prove.*" },
    { t: 'p', text: "Somewhere under that post, in a list he would never see, there was a draft about a fraternity president, the one she had told him about in December, and his own name nowhere she had said. He knew it was there. He did not wonder, even to himself, whether she had opened it today. It was not his to wonder about. He closed the laptop." },
    { t: 'p', text: "Isaiah had got the second sneaker on. He was tying it with his foot up on the desk chair, double knot, the way he did before film, and he had been watching Wes read for some time over the top of his own knee." },
    { t: 'p', text: "“You reading the news,” Isaiah said, “or is the news reading you.”" },
    { t: 'p', text: "Wes looked at him." },
    { t: 'p', text: "Isaiah pulled the knot tight, took his foot down, picked up his bag, and went out to film, and did not wait for an answer, because he had not asked a question." },
    { t: 'card', kind: 'time', text: "6:02 PM" },
    { t: 'p', text: "He knocked twice on Lincoln’s door and handed the laptop back. Lincoln took it in both hands and said, “It is minuted,” and shut the door." },
    { t: 'p', text: "Then there was the closet. Reid had said the square, and seven, and *forks.* Kelsey had a dress she had never worn." },
    { t: 'choice', id: 's4e6m8_wear', style: 'action', prompt: "*Tallent. What do you wear?*", options: [
      { tag: 'Blue shirt', text: "The blue oxford. No tie.",
        fx: { flag: { s4e6Wear: 'blue' }, log: "Wed Apr 7. Wore the blue oxford to Tallent. No tie." },
        blocks: [ { t: 'p', text: "The blue oxford, the one whose second button would not stay done. He ironed it on Lincoln’s principle, collar from the points in, and buttoned it to the second button, and it held, for now, out of courtesy." } ] },
      { tag: 'The tie', text: "The tie. The one with her knot in it.",
        fx: { flag: { s4e6Wear: 'tie' }, log: "Wed Apr 7. Wore the tie to Tallent. The one with the February knot." },
        blocks: [
          { t: 'p', text: "He owned one tie. In February, in a stairwell, Caroline had pulled his own bad knot out of it and tied it again properly, and told him the old one was an offense, and he had never once undone hers since; when he took it off at all he took it off over his head and put it on the same way, whole, like a medal. Since February it had lain coiled on Kelsey’s desk at Teter beside the lamp, where he had left it." },
          { t: 'p', text: "Kelsey knew whose knot it was. He had told her that week, because she had asked. He put on the white shirt; he would put the tie on at Teter, in her room, over his head." },
          { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } } ] }
        ] },
      { tag: 'Church tie', text: "His father’s gray tie, from Easter.",
        fx: { flag: { s4e6Wear: 'church' }, log: "Wed Apr 7. Wore my dad's gray tie to Tallent, the Easter one." },
        blocks: [ { t: 'p', text: "His father’s gray tie, which his mother had looped over the hanger with the white shirt on Saturday morning in Carmel, for church, without asking him whether he wanted one. He had worn it in the third pew in Franklin and forgotten to give it back. He knotted it himself in the mirror on the back of the door, on the second try, and it was not a good knot, but it was his." } ] }
    ] },
    { t: 'card', kind: 'time', text: "6:12 PM" },
    { t: 'p', text: "He sat on the edge of the bed, dressed, with a quarter of an hour in hand and nothing to put in them, and took out the phone." },
    { t: 'choice', id: 's4e6m9_read', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Wed 6:12 PM', prompt: "*CORRECTIONS DESK*", options: [
      { tag: 'Good', text: "*Good.*", sms: "Good.",
        fx: { flag: { s4e6Read: 'good' }, log: "Wed Apr 7, 6:12 PM. Texted the desk one word: Good." },
        blocks: [
          { t: 'p', text: "Her word. What she said about clean copy, when she said anything." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "The desk does not know what the correspondent is referring to. It thanks him.", time: 'Wed 6:14 PM' }
          ] },
          { t: 'p', text: "He read it twice and put the phone face down on his knee, and sat there grinning at the floor of 4N-12 like a fool, in his good clothes, alone." }
        ] },
      { tag: 'Read it twice', text: "*Read it. Twice.*", sms: "Read it. Twice.",
        fx: { flag: { s4e6Read: 'twice' }, log: "Wed Apr 7, 6:12 PM. Told the desk I'd read it twice." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'CORRECTIONS DESK', text: "Once is the usual number.", time: 'Wed 6:13 PM' }
          ] },
          { t: 'p', text: "Not a word about which thing. Not a word that it was hers. Only the house rule, sent back to him, about how many times a person ought to need to read anything." }
        ] },
      { tag: 'Say nothing', text: "Put the phone away. You’ll see her in half an hour.", noSend: true,
        fx: { flag: { s4e6Read: 'nothing' }, log: "Wed Apr 7, 6:12 PM. Didn't text the desk about the post." },
        blocks: [ { t: 'p', text: "There was nothing he could put in a text about it that she would not have to pretend not to understand, and in half an hour she would be in the front seat of a Range Rover with the fraternity president in the draft. He put the phone in his pocket. Some things you said by not saying them; she had taught him that, too." } ] }
    ] },
    { t: 'card', kind: 'time', text: "6:28 PM" },
    { t: 'p', text: "He went down the stairs and out past the desk and across the quad toward Teter in the evening light, which was long and yellow and warm for April. It had rained a little in the afternoon and stopped. The sidewalks were drying in patches, dark and pale, like something halfway through being forgotten." },
    { t: 'p', text: "He would have Kelsey on the steps by twenty to seven, and a black Range Rover right behind her. In between, he walked, and the post walked with him, every line of it, the way a song does that you did not choose: *more than one; Yes; it prints what it can prove.*" }
  ],
  next: 'tallent'
});
