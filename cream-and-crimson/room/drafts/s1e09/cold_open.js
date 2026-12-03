PART('cold_open', {
  title: "Eight Chairs",
  location: "Phi Lambda Nu · the back steps",
  time: 'Mon Nov 9, 2009 · 8:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 1, 'caroline.seen': 0 } } },
    { t: 'set', fx: { stat: { 'wes.temper': -1 } } },
    { t: 'card', kind: 'act', text: "Act One · The Ninth" },
    { t: 'p', text: "The back steps of Lambda Nu were poured concrete, three of them, and in November they held the cold the way a bank holds money. Wes sat on the middle one with the accounting book on his knee and the porch light off, because the porch light brought moths in August and in November brought Rhett." },
    { t: 'p', text: "Thirty-five minutes to chapter." },
    { t: 'p', text: "The form lay flat on chapter eight. Under it, in order: a photocopy of a page that no longer existed, a correction signed with three initials, and six pages of Caulaincourt on the retreat from Moscow that he had been assigned in October and was now reading for pleasure, which nobody on Jordan Avenue would ever believe. It was getting to be a good book, chapter eight. It had everything in it except accounting." },
    { t: 'p', text: "Eight boxes ticked. Emergency contact: Ellen Kincaid. Hazing policy: read. Alcohol policy: read, and read again by the house manager in a voice. The pen was capped and clipped to the cover. He had clipped it there at six, and it had not moved." },
    { t: 'p', text: "Across the gravel lot the Ram was parked nose-in to the fence. Brick came out the kitchen door with a thirty-rack of empties on his shoulder, saw Wes on the steps, and went past him to the recycling bins without a word. He set the cans in one at a time, carefully, so they would not clank. On the way back he lifted two fingers off the cardboard. Wes lifted two off the book." },
    { t: 'p', text: "That was all. Across the street, on the second floor of a house with a boar on its crest, a man had been told on Sunday night that there was nothing here. He believed it. Since Sunday Wes had walked around inside what that man believed, and he had expected it to feel like a lie he was telling. It felt like a level floor. He could put a glass down on it." },
    { t: 'p', text: "He did not uncap the pen. He called home." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'wes', text: "Calling Home…", time: '8:26 PM' }
    ] },
    { t: 'p', text: "Second ring. The sound of a red pen going down on a stack of paper, which he could have picked out of a lineup." },
    { t: 'p', text: "“This is Ellen Kincaid.”" },
    { t: 'p', text: "“It’s me.”" },
    { t: 'p', text: "“I know it’s you, it says *Wes* on the screen, I’m being professional. I have thirty-one essays on whether Hamlet is mad or pretending and so far the answer is *yes.*” Paper moved. “What’s wrong.”" },
    { t: 'p', text: "“Nothing’s wrong. I’m asking you something easy.” He looked at the lot. “Isaiah. For Thanksgiving. Could he—”" },
    { t: 'p', text: "“Does he eat pork?”" },
    { t: 'p', text: "“I didn’t finish.”" },
    { t: 'p', text: "“You finished in September, you just didn’t know it. Find out what he doesn’t eat. I’ll put him in Connor’s room, and Connor can sleep with his feet off the end of the couch. It builds character.” Away from the phone, louder: “Teddy, it’s *yes.* He’s coming. *Yes.*”" },
    { t: 'p', text: "From somewhere deeper in the house, a sixth-grader shouted a name with two A’s in it as if it were the final score." },
    { t: 'p', text: "Then his father, farther off, from the den or the garage, not coming to the phone: “Tell him to bring shoes he can run in.”" },
    { t: 'p', text: "“Your father says—”" },
    { t: 'p', text: "“I heard.”" },
    { t: 'p', text: "“Good.” She was writing something down; he could hear it, a list in a teacher’s hand on the back of a Hamlet. “That’s eight chairs.” The pen stopped. “Seven is the number I’ve been looking at since August. Eight’s a table.”" },
    { t: 'p', text: "He had not thought of it as a number. She had thought of it as nothing else, probably since August." },
    { t: 'p', text: "Then a quiet on the line that was hers, not his. He knew the difference. His quiets were the kind people asked about. Hers was a woman at a kitchen counter in Carmel with her glasses pushed up, deciding which of her questions she was allowed tonight." },
    { t: 'p', text: "“Are you eating?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“You sound like you’re outside.”" },
    { t: 'p', text: "“I’m outside.”" },
    { t: 'p', text: "“Wear the coat.”" },
    { t: 'p', text: "He was wearing the coat. He looked down at the book on his knee. The pen was in his right hand now, and he did not remember unclipping it. Question nine was at the top of the second page in a typeface somebody at the national had chosen to look calm. *Arrested, charged, adjudicated.* Two boxes under it. His mother was breathing on the line, the way she did when she was waiting to see if there was more." },
    { t: 'choice', id: 'e9c1_nine', style: 'action', prompt: "*Question nine is due in thirty-five minutes. The person who knows what the word “sealed” bought is on the phone.*", options: [
      { tag: 'Ask her', text: "“Mom. There’s a form. It asks about before. What do I put?”",
        fx: { stat: { 'wes.want': -1 }, flag: { nine: 'no', nineEllen: true }, log: "Monday, the back steps. Eight chairs. A box." },
        blocks: [
          { t: 'p', text: "“Mom. There’s a form. For the house. It asks about before.” He made himself finish. “What do I put?”" },
          { t: 'p', text: "The red pen went down. He heard it roll a little and stop against something." },
          { t: 'p', text: "When she spoke again it was the other voice, the one from the front of a classroom, each word set down where she wanted it and nowhere else. “Mr. Feeney was very clear with us. When a form asks, the answer is no. That is what it’s *for,* Wesley. That’s what we—”" },
          { t: 'p', text: "She did not say the next word. He heard her not say it. It had a dollar sign on it." },
          { t: 'p', text: "“You write no.”" },
          { t: 'p', text: "A breath, and she was his mother again, smaller. “Don’t tell your father I said it that plainly.”" },
          { t: 'p', text: "He wrote it with her on the line. Two strokes in the little box, and her breathing in his ear while he did it, the way she used to sit at the kitchen table while he did long division so the numbers would behave. It did not feel like lying. It felt like minding." },
          { t: 'p', text: "“Love you,” she said. “Find out about the pork.”" }
        ] },
      { tag: 'No', text: "Say goodnight. Hang up. Tick *No.*",
        fx: { stat: { 'wes.temperFloor': 1, 'wes.temper': 1, 'wes.want': -1 }, flag: { nine: 'no' }, log: "Monday, the back steps. Eight chairs. A box." },
        blocks: [
          { t: 'p', text: "“I’m wearing it,” he said. “I’ve got chapter. I’ll find out about the pork.”" },
          { t: 'p', text: "“Love you. Wear the coat.”" },
          { t: 'p', text: "“I’m wearing the coat.”" },
          { t: 'p', text: "She hung up first, the way she always did, so that nobody had to." },
          { t: 'p', text: "Then the box. Two strokes of a pen, a short one and a long one. It took less time than *yes* would have taken to spell." },
          { t: 'p', text: "He had now told it to a university, by leaving it out. To a girl on a loading dock, by half. And to a national office in Ohio, in ink, on a Monday, with nobody on the line. He capped the pen. The hand that did it was perfectly steady, and he noticed that, and did not like noticing it." }
        ] },
      { tag: 'Blank', text: "Leave nine empty. Sign the bottom. Hand it in like that.",
        fx: { stat: { 'colin.bond': 1 }, flag: { nine: 'blank' }, log: "Monday, the back steps. Eight chairs. A box." },
        blocks: [
          { t: 'p', text: "“I’m wearing it,” he said. “Tell Teddy he can make Isaiah a sign.”" },
          { t: 'p', text: "“He’s already making Isaiah a sign. Love you.” She hung up first." },
          { t: 'p', text: "He signed the bottom of the second page. *Wesley Kincaid,* under eight answers and one white box." },
          { t: 'p', text: "It was the only honest thing the form had room for. He knew it was also a flare. A *no* goes in the folder with the others. A blank is the one answer somebody has to pick up and ask about. He had just handed a stranger the question instead of the answer, and he could not tell, sitting there, whether that was courage or just a different way of making somebody else hold it." }
        ] }
    ] },
    { t: 'p', text: "He folded the form once, along the staple, and put it back in chapter eight on top of everything else." },
    { t: 'p', text: "Under his feet, through the foundation, Colin had started the record. It came up through the concrete as a bass line and a tired man’s voice with all the words taken out, a song you could only have named if you already knew it. Wes knew it. He sat through the whole of it, with the book shut on his knee, and when it ended he stood. The screen door slapped behind him. Somewhere under the kitchen a croquet mallet came down twice on a card table." }
  ],
  next: 'chapter_ten'
});
