// S6E13 near_the_exit — "Near the Exit" — TIER-1 (sc 16; Group B; target ~1,500). Thu Nov 11, 2010, 12:25 – 12:56 PM. The Indiana Memorial Union, a two-top by the windows.
// DECISIONS S6E13-7: KENDRA SITS DOWN. Every option begins "Yes." About ten minutes; more amused than hurt; no night, no number; a kind of peace.
// c12 s6e13c12_exit (yes | door | knew) -> s6KendraAnswer. Fixed: s6KendraSat, s6KendraPaid. Reads s6KendraThree (stay), s6KendraDoor (slow) on the canon path.
// The 12:52 / 12:56 texts are FIXED, EXACT. Caroline: no contraction.
// NEVER: a night, a number, a flirtation that goes anywhere; Kendra hurt, bitter or pursuing; Caroline's name said to Kendra; the reason for the cover
// ("something else" is as far as it goes); the upfront line; Kendra told about Nicole, Hannah or the count.
PART('near_the_exit', {
  title: "Near the Exit",
  location: "Indiana Memorial Union · a two-top by the windows",
  time: 'Thu Nov 11, 2010 · 12:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had a turkey sandwich and Brutus. He had read Brutus for Tuesday and argued him for an hour, and he was reading him again on Thursday for no credit, because the man had turned out to be right about more than Wes liked. The two-top was by the tall windows on the south side. The light came in cold and clear across the page." },
    { t: 'p', text: "Somebody stopped at the table. He saw a wool coat first, charcoal, buttoned, and a planner held under one arm with four pens clipped along its cover in a row. Then he looked up." },
    { t: 'p', text: "It was Kendra Pryor. She had the same blunt dark hair at the jaw and the same gold studs. He had not been this close to her since a kitchen on Tenth Street at six in the morning, the ninth of September." },
    { t: 'p', text: "She did not sit. She did not put the planner down. She looked at him with her head level and her mouth just short of a smile. When she spoke there was nothing hurt in it anywhere. She sounded like a person who has checked a figure three times and is now going to read it to the client." },
    { t: 'p', text: "“I heard the Piper story,” Kendra said. “I was standing near the exit too, wasn’t I.”" },
    { t: 'choice', id: 's6e13c12_exit', style: 'dialogue', prompt: "*“I was standing near the exit too, wasn’t I.”* It is not really a question. She is owed a true answer, and there is only one.", options: [
      { tag: 'Truth', text: "“Yes.”",
        fx: { flag: { s6KendraAnswer: 'yes' }, log: "Thu Nov 11, the Union. Kendra Pryor asked if she'd been standing near the exit too. I said yes." },
        blocks: [
          { t: 'p', text: "“Yes,” Wes said." },
          { t: 'p', text: "He did not put anything after it. He had thought for two months about what he would put after it, and when it came to the point there was nothing that improved it." }
        ] },
      { tag: 'Truth', text: "“Yes. The front door at Sig’s. On purpose.”",
        fx: { flag: { s6KendraAnswer: 'door' }, log: "Thu Nov 11, the Union. Kendra Pryor asked if she'd been standing near the exit too. I said yes: the front door at Sig's, on purpose." },
        blocks: [
          { t: 'p', text: "“Yes,” Wes said. “The front door at Sig’s. On purpose.”" },
          { t: 'p', text: "He gave her the door and the intent, because those were the two things she had worked out by herself and had never had confirmed. He watched her check them off." }
        ] },
      { tag: 'Truth', text: "“Yes. And you knew it on the sidewalk.”",
        fx: { flag: { s6KendraAnswer: 'knew' }, log: "Thu Nov 11, the Union. Kendra Pryor asked if she'd been standing near the exit too. I said yes, and that she knew it on the sidewalk." },
        blocks: [
          { t: 'p', text: "“Yes,” Wes said. “And you knew it on the sidewalk.”" },
          { t: 'p', text: "“I knew it on the top step,” Kendra said. “I confirmed it on the sidewalk. I like to confirm.”" }
        ] }
    ] },
    { t: 'p', text: "She looked at him for a second with her head tilted. Then she pulled out the other chair and sat down, with her coat on, and laid the planner on the table between his sandwich and his book." },
    { t: 'set', fx: { flag: { s6KendraSat: true } } },
    { t: 'p', text: "“Okay,” Kendra said. “I’m sitting, because nobody has ever just said yes to me before. Usually I get a paragraph. I had a rebuttal for the paragraph.”" },
    { t: 'p', text: "“You can still have the paragraph. It’s yours. I owe it to you.”" },
    { t: 'p', text: "“Is it short?”" },
    { t: 'p', text: "“It’s short.”" },
    { t: 'p', text: "She turned one hand over on the planner. *Go.*" },
    { t: 'p', text: "“In September there were two doors out of that kitchen,” Wes said. “The alley was right there, and it was the way to your place. I walked you the long way instead, down the hall and out the front, past three Zetas on the steps, with my hand on your back. I did it slowly. I wanted the row to have something to say about me that wasn’t something else. That’s all it was for. You were sitting on a porch rail doing your week, and you’d been straight with me inside of a minute, and I used you for a headline.”" },
    { t: 'p', text: "She was listening with her whole face. It was how she had listened in September, to everything." },
    { t: 'p', text: "“You had a name and I made you a story,” he said. “Somebody told me that in September, in exactly those words. She was right, and I should have brought it to you then. I’m sorry.”" },
    { t: 'p', text: "Kendra let it sit for a moment. She did not ask who the somebody was." },
    { t: 'p', text: "“That’s a good paragraph,” she said. “It’s got a topic sentence.” She unbuttoned the top button of her coat, which he took to mean that she was staying a little. “I told you that night I wasn’t looking for a boyfriend. I was looking for a good story. So technically I got what I ordered.” She lifted one shoulder. “I just didn’t know I was the B-plot.”" },
    { t: 'p', text: "“You weren’t a B-plot.”" },
    { t: 'p', text: "“I was *placed,* Kincaid. I’m a marketing major. I know a placement when I’ve been one. I knew it by eight the next morning, when a Zeta from my business law section texted me before breakfast.” She said it with a certain professional respect. “Seven hours. That’s good distribution.”" },
    { t: 'p', text: "He did not have anything to say to that which was not another apology. He kept it to the one." },
    { t: 'p', text: "“Here’s what bugged me,” Kendra said. She put a finger down on the planner. “You stayed. Till six. Cover guys don’t stay. A cover guy is out by one with his shoes in his hand, because the photo’s already been taken. You lay there on your back all night and then you rinsed my cup.” She shook her head. “I had you figured wrong in one direction, and then I had you figured wrong in the other, and I hate being wrong twice.”" },
    { t: 'p', text: "“The staying wasn’t cover.”" },
    { t: 'p', text: "“I know. That’s why I’m sitting.”" },
    { t: 'p', text: "Behind her a table of four got up with their trays and another four sat down at it. A boy in a Kelley fleece went by and said, “Hey, Pryor,” and she lifted two fingers without turning her head." },
    { t: 'p', text: "“And you took the long way,” she said." },
    { t: 'p', text: "“Was it.”" },
    { t: 'p', text: "She grinned. It was her own line from a sidewalk on East Third, come back to her across a lunch table with his answer still attached, and she enjoyed it thoroughly. “It was,” Kendra said. “God. You even said it the same.”" },
    { t: 'p', text: "He found that he was smiling too. He had not expected to get through this conversation at all, and here he was liking her again, the same as he had on a porch rail. She was quick, and she put her cards down first. None of that had changed." },
    { t: 'p', text: "“And now you ‘wanted something more serious,’” she said. She made the quotation marks with the two fingers. “Kincaid. I’m a marketing major. That’s a rebrand. Two weeks ago you were the guy who goes through girls, and this week you’re the guy who wanted too much commitment from a Sig Theta.” She sat back. “It’s a good one. Whoever wrote it should be paid.”" },
    { t: 'p', text: "“She wrote it herself.”" },
    { t: 'p', text: "“Then she should be paid double. That’s an unprompted testimonial from the person leaving.” Kendra looked at him closely for a moment, and then let that go. She plainly had a question about it. She plainly decided it was not hers. “So is the story over, or is there a sequel?”" },
    { t: 'p', text: "“It’s over. There wasn’t supposed to be a you in it.”" },
    { t: 'p', text: "“There usually isn’t,” Kendra said. “That’s sort of the business.”" },
    { t: 'p', text: "She said it lightly, and she meant it, and it was the nearest that she came all lunch to telling him what it had cost. He heard it. He did not make her say it twice." },
    { t: 'p', text: "They talked for a few minutes more, about nothing that mattered. The internship had asked her back for the summer and she had made them put a number on it first. She asked what the book was, and he said it was a man in 1788 who thought that judges would end up answering to nobody. She said that sounded like her group project, and that her group project was in blue pen and would stay there until December." },
    { t: 'p', text: "Then she looked at the clock over the food court and slid the planner toward herself." },
    { t: 'p', text: "She unclipped the purple pen first. Purple was for things that had already happened. She opened the planner a long way back, to September, and found a Wednesday, and wrote four words in the space under it in her small upright capitals. He could not read them upside down. He did not try very hard. It was her book." },
    { t: 'p', text: "“Thanks,” Kendra said, capping the purple. “That’s useful.”" },
    { t: 'p', text: "She clipped it back in its place and took the blue one. Blue was people she had to be nice to. She turned forward to today and wrote the date, and after it one word. He could read that one. It was his last name." },
    { t: 'p', text: "“You’ve been moved,” she said. “Don’t make it weird.”" },
    { t: 'p', text: "“I won’t.”" },
    { t: 'set', fx: { flag: { s6KendraPaid: true } } },
    { t: 'p', text: "She stood, and buttoned the top button of the coat, and got the planner under her arm with the pens outward. Neither of them had a phone out. Nobody had asked for a number, and nobody had put a night on the table. It had not been that kind of table. It was better than that, and he thought they both knew it." },
    { t: 'p', text: "“Eat your sandwich,” Kendra said. “You look weirdly healthy.”" },
    { t: 'p', text: "She went off through the tables toward the Kelley side of the building, in no hurry, and did not look back. Somebody else said “Pryor” on the way and got the two fingers." },
    { t: 'p', text: "He ate half of the sandwich. Then he got his phone out. There was one person who was owed a report on this, and she had not asked for one." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'wes', text: "kendra pryor sat down at my table. i told her yes. i told her she had a name and i made her a story. i said it was somebody elses line.", time: 'Thu 12:52 PM' },
      { from: 'caroline', text: "Then it has at last been delivered to the right address. I am glad that she sat. C.", time: 'Thu 12:56 PM' }
    ] },
    { t: 'p', text: "He read it twice. In September she had told him that he owed a girl an answer, and she had not mentioned it since. She had only waited. He put the phone away and opened Brutus where he had left off, and finished the sandwich." }
  ],
  next: 'a_whole_backstory'
});
