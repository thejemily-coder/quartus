// S3E06 ruling_noon — "Mr. Wesley J. Kincaid" ★. Group D (Opus). heat 0.
// Notice first (Sun Feb 28, Kelsey, six chairs), then the envelope. ★ e6c9_ruling: rulingRead ('ellen' canon | 'nora' | 'wait'), rulingIn true on all roads.
// ellen: fatherSon +1 (clamp 20) -> 13. nora: nora.trust +1 (clamp 20) -> 12. wait: no point; the board, nineteen days.
// Every road: wes.exposure SET to 12 (the national closes its file). The body is the national office; no law, no lawyer, no hearing.
// The operative sentence is verbatim from the sheet. The letter is dated Fri Feb 5; nobody remarks on the date.
// Kelsey text (fixed, verbatim) on ellen/nora here; on WAIT he does not yet know he is cleared, so the same text is sent from the porch in pledge_back,
// after Colin says "cleared" (no false statement on any road). kToldCleared set wherever the text is sent. Jim does not text.
// April 2008 is not named. No "abeyance" to Kelsey. Nothing winks at what she has not been told.
PART('ruling_noon', {
  title: "Mr. Wesley J. Kincaid",
  location: "Briscoe Quad, the fourth-floor hall · Carmel, the Kincaid kitchen (heard)",
  time: 'Tue Feb 9, 2010 · 11:55 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It had snowed in the night and it was still at it, without conviction, the way a thing keeps on after everybody has stopped watching. There were a few inches on the sills of 4 North and a few more on the roof of the parking garage across the way, and the university had looked at all of it at five in the morning and decided that Indiana had seen snow before. Classes were on. Somebody had made a snow angel on the quad in the dark and then, by the footprints, thought better of it halfway." },
    { t: 'p', text: "“Forty-three,” Sully had said through the wall at a quarter past five, to nobody, to the ceiling. Wes had said it back, to the same ceiling. That was hours ago. He had been to accounting since and come back with the knees of his jeans wet through, and he was going to Jordan Avenue at one to shovel a porch that would need shoveling again by four." },
    { t: 'p', text: "At the end of the hall, past the elevators, there was a nook with a bench in it and a beige house phone on the wall that had not worked since the Clinton administration. The floor used it for crying and for calling home, which were often the same call. He took the bench because it was empty, and because he had been meaning all morning to make a call from somewhere with a door that was not his own." },
    { t: 'p', text: "The phone rang in his hand before he could." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'Home', text: "HOME · incoming call", time: '11:55 AM' }
    ] },
    { t: 'p', text: "It was not Teddy. On a Tuesday at noon it would not be Teddy; it would not be anybody, because there was nobody home on a Tuesday at noon. So the roads up there were worse than the ones out the window. He had time to think that, and that he had been going to call her anyway, and he got in first, which almost never happened, before she could tell her own son who she was." },
    { t: 'p', text: "“Mom. I was going to call you. I’m giving notice.”" },
    { t: 'p', text: "There was the smallest pause in Carmel. He had knocked her off a sentence she had already started, and she was setting it down somewhere to be picked up again." },
    { t: 'p', text: "“Go on.”" },
    { t: 'p', text: "“Sunday the twenty-eighth. Kelsey. For dinner. If that’s enough notice.”" },
    { t: 'p', text: "He heard the cap go on the green pen. Then nothing, for exactly as long as it took a woman who had taught English for twenty-four years to write a date on a calendar that hung inside a cabinet door, in ink, where it could not be undone." },
    { t: 'p', text: "“Notice received. The twenty-eighth. I will set six.” A beat. “Does she eat red meat.”" },
    { t: 'p', text: "“She eats everything.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "“*SIX,*” said Teddy, from what sounded like underneath the kitchen table, with the satisfaction of a boy who had been at five for a week and a half." },
    { t: 'p', text: "“Your brother is keeping count,” his mother said. “There was no school. I am told it is a holiday.” Then she was quiet for a moment, and when she spoke again it was in another voice: the one she used when she had already decided to be calm, and had been deciding it for some while, and was now going to carry the decision across the room without spilling it. He knew that voice. He had heard it in a hospital corridor the night Teddy broke his arm, and once, memorably, about a dent in the Accord." },
    { t: 'p', text: "“That isn’t why I called.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“The mail came at half past eleven. He came up the driveway on foot; I don’t know why they still come. There is an envelope on the counter.” A breath. “It came between the gas bill and a catalog from a company that sells fleece to people who already own fleece. It is from Columbus, Ohio. It is addressed to Mr. Wesley J. Kincaid. At this house.”" },
    { t: 'p', text: "He stood up. He did not know he had until he was standing, in a hall, in his socks, with the phone against his ear and the dead beige telephone at the level of his eyes." },
    { t: 'p', text: "It had been in the mail since before Christmas, in a way. Not this envelope; the idea of it. He had been waiting on an envelope from Columbus since a Tuesday in December, through the stairs and the snow and the porch and a room in January where a man had asked him one question and he had answered it in his own words. He had got good at the waiting. He had got so good at it that he had nearly stopped hearing it, the way you stop hearing a radiator. And now the radiator had stopped, and he heard that." },
    { t: 'p', text: "A Kelley kid went past him to the elevators with a towel round his neck, singing something under his breath. The elevator came and took him." },
    { t: 'choice', id: 'e6c9_ruling', style: 'dialogue', prompt: "*Columbus, on the counter in Carmel, between the gas bill and the fleece.*", options: [
      { tag: 'Trust', text: "“Read it to me.”",
        fx: { flag: { rulingRead: 'ellen', rulingIn: true }, log: "Tue Feb 9. Columbus ruled. Deemed." },
        blocks: [
          { t: 'p', text: "“Read it to me.”" },
          { t: 'p', text: "“You’re asking me to open your mail.”" },
          { t: 'p', text: "“I’m asking.”" },
          { t: 'p', text: "She did not say anything to that. He heard the receiver go to her shoulder, and the cap come off the green pen, and the cap go under the flap. Ellen Kincaid had never owned a letter opener. She said they were for people who received a great many letters and enjoyed it. The paper tore in one long clean pull, the whole length of the envelope, like a seam." },
          { t: 'p', text: "Then she read it to him. She read it straight through in the voice she used for grades, at the kitchen counter, without inflection, as though it were somebody’s paper on *The Scarlet Letter* and she had not yet decided what it was going to get. She read the letterhead. She read everything." },
          { t: 'p', text: "“‘Phi Lambda Nu Fraternity. Office of Risk Management. Columbus, Ohio.’ There is a crest. I am not going to read you the crest. ‘February fifth, two thousand ten. Mr. Wesley J. Kincaid,’ and this address, correctly, with the zip. ‘Re: Member Risk Acknowledgment, Question Nine.’ ‘Dear Mr. Kincaid.’ ‘This office has completed its review. It has considered your written response of January fifth and the meeting held at your chapter on January twenty-fifth.’ New paragraph.”" },
          { t: 'p', text: "She did not slow down for it. That was how he knew it was coming: she did not slow down." },
          { t: 'p', text: "“‘Your response to Question 9 is deemed to have been given in good-faith reliance on advice concerning a sealed matter; this office makes no further inquiry.’”" },
          { t: 'p', text: "From somewhere behind her, from the family room, from the chair with the bad arm that nobody else sat in, his father, who was home between cases because the roads had cancelled his morning, said:" },
          { t: 'p', text: "“Hm.”" },
          { t: 'p', text: "It was the long one. There were several, and the family had them sorted the way other families sorted the dog’s barks. The short one was a receipt. The one that went down at the end was a diagnosis. The long one, the one that stayed level and lasted nearly a second and then just stopped, came perhaps twice a year. He had heard it when Maggie got into medical school. He had heard it in the bleachers at Zionsville the summer Wes was fifteen, when he threw a runner out at second from his knees, and then never again about baseball." },
          { t: 'p', text: "His mother kept reading. “‘The status of your candidacy for membership, held in abeyance since December 8, 2009, is restored, effective the date of this letter. Initiation for your pledge class may proceed on Friday, February 19. Matters concerning the chapter have been communicated to its officers under separate cover. Sincerely, Dale Purvis, Director of Risk Management.’ He signs in fountain pen. He has blotted it.” A pause. “The semicolon is correct. I would not have expected it of Ohio.”" },
          { t: 'p', text: "“Your father says hm,” she said." },
          { t: 'p', text: "“I heard.”" },
          { t: 'p', text: "“It’s a good hm.”" },
          { t: 'p', text: "He heard her fold it. She folded it on its own folds, in thirds, exactly as somebody in Columbus had folded it on Friday, because a letter had folds and you respected them. Then he heard the refrigerator door: not opened, only touched, the small hollow knock of a palm against it." },
          { t: 'p', text: "“I am putting it on the board,” his mother said. “Under the magnet with the cardinal. You can have it when you bring this girl to my table.”" },
          { t: 'p', text: "The cardinal had been on that refrigerator since he was in the second grade. It had held up report cards, a recital program, a parking ticket Connor had been made to pay himself, and, for one whole summer, nothing at all, because nobody in the house wanted to be the one to take down what had been there. He thought of the letter in thirds under a red plastic bird, in the kitchen, where anybody could see it and nobody would read it, and he found he had to sit back down on the bench." },
          { t: 'p', text: "“Okay,” he said. “Thanks, Mom.”" },
          { t: 'p', text: "“Eat something,” said Ellen Kincaid, and hung up, the way she always did, before anybody could say anything that would have to be answered." },
          { t: 'if', cond: "(s.fatherSon || 0) < 20", then: [ { t: 'set', fx: { stat: { fatherSon: 1 } } } ] }
        ] },
      { tag: 'Ask', text: "“Is it still sealed?”",
        fx: { flag: { rulingRead: 'nora', rulingIn: true }, log: "Tue Feb 9. Columbus ruled. Deemed." },
        blocks: [
          { t: 'p', text: "“Mom. Is it still sealed?”" },
          { t: 'p', text: "There was a pause of the kind his mother did not have very often, in which she visibly declined to be the one who said it." },
          { t: 'p', text: "“It’s open,” she said, flatly. “It was open when I came down. I’m putting your sister on.”" },
          { t: 'p', text: "He heard the receiver change hands, or start to. He heard his mother say “Nora,” once, in the voice that went up the stairs without having to climb them. He heard the third stair, or the fourth, and a door, and then Teddy, very close to the mouthpiece, delighted to be the one: “She’s not coming. She went up. She *took* it.”" },
          { t: 'p', text: "“Your sister,” said his mother, retrieving the phone, “would like to do this her own way. I am told it is a tax.” And she hung up, which in Ellen Kincaid was a form of tact." },
          { t: 'p', text: "He stood in the nook with the phone in his hand. It buzzed. Then it buzzed again. *Mr. Brightside* would have been the ring for a call; for a message it only buzzed, small and polite, four times, a few seconds apart, like somebody knocking who did not want to wake the house." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "[picture message]", time: '12:02 PM' },
            { from: 'nora', text: "[picture message]", time: '12:02 PM' },
            { from: 'nora', text: "[picture message]", time: '12:03 PM' },
            { from: 'nora', text: "[picture message]", time: '12:03 PM' }
          ] },
          { t: 'p', text: "No words. Four quarters of one page, shot from straight above on the kitchen counter the way she had been taught to shoot a document in the darkroom class, flat, square, her own shadow kept out of the frame. They came through the size of stamps and in the wrong order. He turned the phone sideways and put them right with his thumb, on a screen three and a half inches across, in a hallway, standing up." },
          { t: 'p', text: "The top left was the letterhead and a crest he did not care about. The top right was the date, *February 5, 2010*, and his own name in a typewriter face, *Mr. Wesley J. Kincaid*, and the address of a house with a cardinal on its refrigerator. The bottom right was a signature in fountain pen and a blot. The bottom left was the paragraph. She had put it last on purpose. He knew she had." },
          { t: 'p', text: "*Your response to Question 9 is deemed to have been given in good-faith reliance on advice concerning a sealed matter; this office makes no further inquiry.*" },
          { t: 'p', text: "He read it himself. Nobody read it to him. That was the tax, and he saw that it was, and that she had paid it for him and charged him for it in the same four pictures: he got to have it in his own eyes first, in his own hand, before anybody’s voice was on it. Then the next sentence: abeyance, since December 8, *restored, effective the date of this letter.* Then a date: *Friday, February 19.*" },
          { t: 'p', text: "Two minutes. Then:" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "ok.", time: '12:05 PM' },
            { from: 'nora', text: "it says deemed. deemed is good right", time: '12:05 PM' },
            { from: 'wes', text: "deemed is good.", time: '12:06 PM' }
          ] },
          { t: 'p', text: "Sixteen. She had the vocabulary of somebody who read the whole newspaper, and every so often it ran out on her, on a word like that, and she would not look it up in front of anybody. She had asked him. He stood in the hall with the phone and was absurdly proud of that, and of the four pictures, and of the *ok.*, which was hers, and which he knew better than to answer." },
          { t: 'if', cond: "(s['nora.trust'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] }
        ] },
      { tag: 'Wait', text: "“Leave it. I’ll open it when I’m home.”",
        fx: { flag: { rulingRead: 'wait', rulingIn: true }, log: "Tue Feb 9. Columbus wrote. It’s on the board, sealed." },
        blocks: [
          { t: 'p', text: "“Leave it. I’ll open it when I’m home.”" },
          { t: 'p', text: "A pause, in which a mother did arithmetic. He could hear her do it. He could hear the calendar on the inside of the cabinet door, where a date had been written in green two minutes before." },
          { t: 'p', text: "“That’s the twenty-eighth.”" },
          { t: 'p', text: "“I know.”" },
          { t: 'p', text: "“That is nineteen days, Wesley.”" },
          { t: 'p', text: "“I know. It’s mine. I want to open it myself. At the counter.”" },
          { t: 'p', text: "She was quiet. He thought she would argue. She had argued with him about smaller things than nineteen days, about a tie, about the word *fine*. But she had also once stood in a kitchen and made a decision that was his and not hers to make, and had made it anyway, because she had to, and had never pretended otherwise; and he thought perhaps she heard that in what he had said, and was letting him have one that was only his." },
          { t: 'p', text: "“It is on the board,” said his mother. “I am not opening it. I would like that noted.”" },
          { t: 'p', text: "“Noted.”" },
          { t: 'p', text: "“Can I hold it up to the light?” said Teddy, from somewhere low." },
          { t: 'p', text: "“*No,*” said two people, in two cities." },
          { t: 'p', text: "He heard the refrigerator take it: the small hollow knock of a palm, and then nothing, the sound of a thing being where it was going to stay. The cardinal magnet had held up report cards and a recital program and a parking ticket of Connor’s and, for one long summer, nothing at all. Now it was holding Columbus, sealed, at the height of his mother’s eyes." },
          { t: 'p', text: "“Eat something,” she said, and hung up." }
        ] }
    ] },
    { t: 'set', fx: { setStat: { 'wes.exposure': 12 } } },
    { t: 'if', cond: "f.rulingRead === 'wait'", then: [
      { t: 'p', text: "He sat on the bench with the phone face up on his knee. He did not know what it said. Somewhere in Carmel a page in thirds knew, under a plastic bird, and would go on knowing for nineteen days, and he had arranged that himself, on purpose, in a hallway, and could not now have said why except that it was his name on it and he wanted to be holding it when he found out." },
      { t: 'p', text: "It was a very Kincaid thing to have done. He knew that, and did it anyway. Then he put on his boots and his coat and went down four flights and out into the snow, toward Jordan Avenue and a porch, with no idea at all what was waiting on it." }
    ], else: [
      { t: 'p', text: "He sat on the bench for a while with the phone face up on his knee." },
      { t: 'p', text: "It was over. That was what the sentence was for, and it did what it was for: a man in Columbus had looked at four of his sentences and one of his mother’s commas and had decided to stop asking, and had said so in writing, in fountain pen, and the asking had stopped. Since December it had been a word, and the word had been on him like a wet coat. Now the word was gone. And what was under it was exactly where it had always been, under the other seal, the court’s, which no letter from Ohio could lift and which this one had not tried to. Columbus had closed its file. It had not closed anything else, and it had never said it would. He had not known, until he was sitting under a dead telephone feeling it, that some part of him had hoped it might." },
      { t: 'p', text: "He let that be true for about a minute. Then he took his thumb to the other thread at the top of his phone, the one that had a scoreboard in its name, and wrote it the way he would have told it to Teddy: what happened, in the order it happened, small enough to carry." },
      { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
        { from: 'wes', text: "the national had my paperwork on hold. they cleared it today. i'm back on the pledge list. initiation's the 19th.", time: '12:14 PM' },
        { from: 'kelsey', text: "PAPERWORK. you're such a kincaid. THE 19TH!! i'm bringing donuts to the pledge class. all of him", time: '12:15 PM' }
      ] },
      { t: 'set', fx: { flag: { kToldCleared: true } } },
      { t: 'p', text: "Fifty-one seconds. She typed on a flip phone that made her hunt for every capital, and she had got the capitals in, and the two exclamation points, and *all of him*, in fifty-one seconds, in what he happened to know was the middle of a class. He could see her doing it with the phone in her lap and her face perfectly straight for somebody’s benefit and her foot going." },
      { t: 'p', text: "He laughed out loud, by himself, in the nook where the floor went to cry. A girl coming out of the stairwell looked at him and decided it was the good kind." },
      { t: 'p', text: "Then he put on his boots and his coat and went down four flights and out into the snow. His father did not text. His father did not, as a rule. Whatever he had to say about it was in a kitchen in Carmel, under a cardinal, where it would keep." }
    ] }
  ],
  next: 'pledge_back'
});
