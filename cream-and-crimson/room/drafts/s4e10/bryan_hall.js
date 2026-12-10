// S4E10 bryan_hall — "A Door" — TIER-1 (Wes/Caroline). Bryan Hall, a second-floor corridor. Thu Apr 22, 4:38–5:20 PM. Wes, Caroline; a clerk.
// Lunch as report (tray waiting; the Gulf, once, without the voice; verified). POHL'S TEST: 800 words before the semester ends; the idea in
// one breath (what this building does on the Monday after the race). Wrong counters first; 4:52. m7 s4e10m7_door (hold the outer door and
// wait | go in and stand behind her): he watches her get a door open: no charm; a name, the paper, the exact title of the record, a statute
// she does not cite "yet", patience. The clerk (sixty, cardigan, lanyard): the summary exists; nobody has asked; Monday; the blank form.
// "There's no line for the one who telephoned." He thinks of two people and names neither (the boy who said *call* twice in a basement; the
// girl cited for calling on Halloween). "I know somebody who got cited for calling." / "Then ask her, and tell her she may say no to me by
// name." The story she could not print since November, one sentence. Happy; her hand above his elbow four steps (the Mar 11 touch again, in
// daylight; NOT a new numbered touch). "The desk has assigned you." AFTERMATH: "When she beckons, you come." NEVER: the Fifth Paper by name;
// the HOLD; Zeta's hearing; Hannah's name; Cole's or Owen's name; a claim about university policy; a number of referrals; "Wes".
// Flags: specStarted, callerLine. No stats.
PART('bryan_hall', {
  title: "A Door",
  location: "Bryan Hall · the second floor",
  time: 'Thu Apr 22, 2010 · 4:38 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "At lunch his tray had been waiting, with the fork across it. The papers on the table had the Gulf in them, a rig on fire off Louisiana and eleven men missing, and she read it to him straight, without the voice, and neither of them made an item of it." },
    { t: 'card', kind: 'location', text: "Bryan Hall · 4:38 PM" },
    { t: 'p', text: "She was on the front steps at twenty to five with her bag on her shoulder and a legal pad held against it, and she started talking before he had reached the bottom step." },
    { t: 'p', text: "“Eight hundred words out of this building before the semester ends. That is the test. It is not paid and it is not promised.” She turned and went up ahead of him, and held the heavy door with her hip without looking to see whether he had it. “It is the first piece of the beat I asked for. I did not ask for it so that I could write about the people I eat breakfast with. So I am going to write about this building, and what it does on the Monday after the race.”" },
    { t: 'p', text: "“What does it do?”" },
    { t: 'p', text: "“That is the piece.” The hall inside was cool and smelled of floor wax and old radiators. She was already reading the directory on the wall. “How many students it refers, and for what, and who does the referring, and what the form looks like. Nobody has ever asked to see the form. I checked.”" },
    { t: 'set', fx: { flag: { specStarted: true } } },
    { t: 'p', text: "The first office on the directory sent them to a second, on the second floor, and the second, which was a woman behind a counter eating almonds out of a jar, sent them along the corridor to a third with frosted glass in the door and a sign taped under it in a typeface somebody had chosen in 1995. She thanked each person by name, off the nameplate, and walked on. By the time they stood outside the frosted glass it was 4:52." },
    { t: 'p', text: "There was a hand-lettered card on the door. *Office closes promptly at 5:00.*" },
    { t: 'p', text: "Caroline looked at the card, and at her watch, and squared the legal pad against her chest." },
    { t: 'choice', id: 's4e10m7_door', style: 'action', prompt: "*Eight minutes.*", options: [
      { tag: 'Hold', text: "Hold the outer door. Wait in the hall.",
        fx: { log: "Thu Apr 22, Bryan Hall. Eight minutes before the office closed. I held the door and waited in the hall while she went in." },
        blocks: [
          { t: 'p', text: "He reached past her and pulled the door open and held it, and stayed where he was. This was hers. A man standing behind her would make it a different conversation, and she did not need a different one." },
          { t: 'p', text: "She went in. The door was the kind on a slow arm, and he kept a hand flat on it, so that it stood a foot open, and he could see most of the room through the gap: a counter, a computer the color of old teeth, a fern, a bulletin board, and a woman of about sixty in a gray cardigan, with her glasses on a chain and a lanyard round her neck, who looked at the clock first and at Caroline second." }
        ] },
      { tag: 'Witness', text: "Go in with her. Stand behind her.",
        fx: { log: "Thu Apr 22, Bryan Hall. Eight minutes before the office closed. I went in with her and stood behind her, and kept my mouth shut." },
        blocks: [
          { t: 'p', text: "He went in after her and stood a step behind her left shoulder, with his hands in his pockets, where he could see everything and say nothing. She had asked for a witness. A witness did not talk." },
          { t: 'p', text: "The room was small: a counter, a computer the color of old teeth, a fern, a bulletin board, and a woman of about sixty in a gray cardigan, with her glasses on a chain and a lanyard round her neck. She looked at the clock first, and at Caroline second, and at him last and longest, as if he might be the trouble. He tried to look like furniture." }
        ] }
    ] },
    { t: 'p', text: "He had never watched her do this." },
    { t: 'p', text: "There was no charm in it at all. She did not smile more than she would at anybody. She said her name, both halves of it, and the name of the paper, and that she was a student, and that she was working on spec, which she explained in one sentence before she could be asked. Then she said what she wanted, and she said it by its exact title. It was a long title, and she said it without looking at the pad, as if it were the name of a street she lived on." },
    { t: 'p', text: "The woman said she was not sure that was something they gave out." },
    { t: 'p', text: "Caroline said that she understood, and that there was a statute that covered records of that kind, and that she was not citing it. She said *yet* at the end, very lightly, and left it on the counter between them like a coin. Then she simply stood there. She did not fill the silence. She was patient the way a hand flat on a table is patient. It was 4:55 and she had all the time in the world." },
    { t: 'p', text: "The woman looked at her for a while. Then she took her glasses off the chain and put them on, and turned to the computer, and typed with two fingers." },
    { t: 'p', text: "“It exists,” she said, sounding surprised. “We do it every week. It goes to two offices. Nobody’s ever asked for it.”" },
    { t: 'p', text: "“I am asking for it,” said Caroline." },
    { t: 'p', text: "“I’ll have to check with my director. Monday.”" },
    { t: 'p', text: "“Monday is very kind.” She wrote it down, and the woman’s name with it. “May I look at the form in the meantime? The blank one. The one that starts it.”" },
    { t: 'p', text: "The woman reached under the counter, into a wire tray, and handed her a single sheet, as if it were a menu. It was 4:58." },
    { t: 'card', kind: 'location', text: "The corridor · 5:01 PM" },
    { t: 'p', text: "She read it standing up, in the middle of the corridor, with the frosted door shut and locked behind them and the legal pad under her arm. He read it over her shoulder. There was a box for the student, and his ID number, and the date and time. There was a box for the alleged violation, with a list to tick. There was a box for the reporting officer or staff member, and a box for a witness, if any, and a narrative, five lines long." },
    { t: 'p', text: "She turned it over and back. She read it again." },
    { t: 'p', text: "“There’s no line,” Caroline said slowly, “for the one who telephoned.”" },
    { t: 'p', text: "He looked. She was right. There was the person in trouble, and the person who found him, and the person who wrote it up. There was nowhere on the page for the person who had picked up a phone." },
    { t: 'set', fx: { flag: { callerLine: true } } },
    { t: 'p', text: "He thought of two people. He named neither of them, even to himself, for longer than it took to see their faces. One was a boy who had said *call* twice in a basement in October, and had not been listened to, and had been the only one who said it. The other was a girl who had made the call on Halloween, and stayed on a bathroom floor until the ambulance came, and had been written up for half a beer for her trouble." },
    { t: 'p', text: "Only one of those was his to offer, and only partly." },
    { t: 'p', text: "“I know somebody who got cited for calling,” he said." },
    { t: 'p', text: "Caroline looked up from the form." },
    { t: 'p', text: "“Would she talk to me?”" },
    { t: 'p', text: "“I’d have to ask her. It’s hers.”" },
    { t: 'p', text: "“Then ask her.” She did not ask who. He watched her decide not to. “And tell her that she may say no to me by name. She should have that. Nobody else has offered it to her, I expect.”" },
    { t: 'p', text: "“No,” he said. “Nobody has.”" },
    { t: 'p', text: "She looked back down at the form. Five lines for a narrative, and no line for the caller. He could see the piece arrive in her. It came up into her face from somewhere under it. It was the piece. She knew it." },
    { t: 'p', text: "She did not say that it was also the story she had been unable to print since November. He saw that it was. He did not say so either." },
    { t: 'p', text: "Then she was happy. She did not hide it. She was flushed along the cheekbones and talking fast, about the summary, and Monday, and the director. She had put the pencil behind her ear and forgotten it there. She folded the blank form into thirds and put it in the legal pad like a letter from someone she liked." },
    { t: 'p', text: "On the stairs going down she took his arm just above the elbow. It was the same hand in the same place as a night in March, at a curb at the edge of Dunn Meadow, in the dark. This was a university building at five in the afternoon, with a man coming up the other side carrying boxes. She held on for four steps, and talked through all four, and let go at the landing as if she had only needed the rail." },
    { t: 'card', kind: 'location', text: "Outside · 5:14 PM" },
    { t: 'p', text: "The afternoon had gone gold on the limestone. She stood on the walk and looked at the building she was going to write about, like someone looking at a house she intended to buy." },
    { t: 'p', text: "“Ruth Ann wishes to see a bicycle race,” she said. “She has never seen a race of any kind. I have told her we are taking her tomorrow.”" },
    { t: 'p', text: "“We are?”" },
    { t: 'p', text: "“The desk has assigned you.” She smiled at the building and not at him. “Bring something to sit on that isn’t your binder. Good afternoon, Kincaid.”" },
    { t: 'p', text: "She went off toward the Union with the pencil still behind her ear. He stood on the walk and watched her go as far as the corner." },
    { t: 'p', text: "*When she beckons, you come.* It came back to him in Kelsey’s voice, on the walk outside Bryan Hall, with the sun on it. He had come. She had said *twenty to five* at a side door at a quarter to two on Monday morning, and he had been on the steps at twenty to five. He had held a door, or stood in a room and said nothing, and watched her open a building with her name and her patience. He had liked it more than anything else he had done all day." },
    { t: 'p', text: "He did not know what a person was supposed to do with that. He walked back up Jordan to the house, where there was baked ziti for forty, and a binder with a white half-page at the end of it." }
  ],
  next: 'the_plan'
});
