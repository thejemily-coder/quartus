// S3E04 sunday_home — "A Kelsey?" Group F (Opus). Teddy (11) on the kitchen landline; Nora (16) off the line; Ellen; Jim one syllable ("Hm.").
// e4m12_kelsey: ellenKnowsK ◆; ellenK ('name'|'room'). No meter moves.
// Audit: Jim has one syllable; nothing about the form, History or teaching (Wes's); "that spring" not said; Ellen asks nothing of Dani or Hannah;
// "a Sunday" is not dated. IU's loss is the floater at the horn only; no names. Teddy's KELSY? arm (S3E03) is why Ellen already has the name.
PART('sunday_home', {
  title: "A Kelsey?",
  location: "Briscoe Quad, the north stairs · Carmel, the Kincaid kitchen (heard)",
  time: 'Sun Jan 31, 2010 · 7:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on the step with the penny before it rang. He had spent two days at a dining table with a telephone against his ear, asking old men for money. This one would not ask him for anything he did not have." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Home', items: [
      { from: 'Home', text: "HOME · incoming call", time: '7:00 PM' }
    ] },
    { t: 'p', text: "It was Teddy. It was always Teddy on Sundays. He had the kitchen phone off the wall and the cord stretched into the pantry, and he did not say hello." },
    { t: 'p', text: "“I saw it.”" },
    { t: 'p', text: "“The last one.”" },
    { t: 'p', text: "“I’m not discussing it.” There was a pause in which Teddy very nearly discussed it: a floater, at the horn, after they had come all the way back from thirteen down. “Tell Isaiah it wasn’t his fault.”" },
    { t: 'p', text: "“He’ll be glad to hear it.”" },
    { t: 'p', text: "“He wasn’t even *in.* You can’t lose it if you’re not in. That’s the rule. Tell him I said that’s the rule.”" },
    { t: 'p', text: "“I’ll tell him.”" },
    { t: 'p', text: "Teddy’s voice came closer to the receiver and went down, the way it did for the important plays." },
    { t: 'p', text: "“Is Kelsy with a Y or an E-Y.”" },
    { t: 'p', text: "“E-Y.”" },
    { t: 'p', text: "Teddy breathed out through his nose, the breath of a scorer who had entered a thing wrong in ink. “I *had* it Y. On my arm. For like four days.”" },
    { t: 'p', text: "“I saw.”" },
    { t: 'p', text: "“Everybody saw. Mom saw.” A pencil was found. “E-Y. Okay. It’s in.” Then, at a slightly different angle, as if he had turned his head toward the stairs: “Nora says you owe her a fact. She says it’s a tax. She says you know what for.”" },
    { t: 'p', text: "He knew what for. A vault was not free; nothing on the third stair of that house was free." },
    { t: 'p', text: "“Tell her she announces herself in the third person.”" },
    { t: 'p', text: "Teddy relayed it at the top of his voice. There was a silence from the stairs while it was examined for flaws." },
    { t: 'p', text: "“Okay,” said Nora, off the line." },
    { t: 'p', text: "Then nearer, as if she had come down a step to say it and would go back up directly after: “That’s a good one.”" },
    { t: 'p', text: "He had decided it on the walk back from Jordan Avenue. Sometime tonight a thing was going to go on a wall where anybody could read it, and his mother would not have been caught dead on that wall, and he did not want her to have it from a sixth-grader’s arm. She had had that for a week already." },
    { t: 'p', text: "“Ted. Is Mom there?”" },
    { t: 'p', text: "“She’s grading.” This was a warning. Then, away from the phone: “*Mom.* It’s Wes. He wants *you.*” As though it were unusual. It was a little unusual." },
    { t: 'p', text: "He heard the kitchen: the dishwasher in its long middle cycle, a television in the family room that nobody was watching, his mother taking the receiver in the hand that did not have a pen in it." },
    { t: 'p', text: "“This is Ellen Kincaid.” She said it to her own son. She said it to every telephone." },
    { t: 'p', text: "“Mom. I’m seeing somebody.”" },
    { t: 'p', text: "On the counter in Carmel, a felt-tip pen was put down. He heard the cap go on it first. She never put a pen down uncapped; the greens dried out." },
    { t: 'p', text: "“A Kelsey?”" },
    { t: 'p', text: "Not a question, quite. A teacher reading a name off a roll she had already seen, on a forearm, across her own kitchen, seven mornings running, and had said nothing about, because nobody had told her yet, and she did not take a thing as told until it was." },
    { t: 'choice', id: 'e4m12_kelsey', style: 'dialogue', prompt: "*She has the name. She would like the rest from him.*", options: [
      { tag: 'Plain', text: "“Her name’s Kelsey.”",
        fx: { flag: { ellenKnowsK: true, ellenK: 'name' }, log: "Told Mom." },
        blocks: [
          { t: 'p', text: "“Her name’s Kelsey.”" },
          { t: 'p', text: "“With an E-Y, I’m informed. Your brother has corrected the record.” He could hear her smiling and not letting him hear it. “Kelsey.” She tried it out, as she tried a new student’s name on the first day, so as never to get it wrong on the second." }
        ] },
      { tag: 'Warm', text: "“She’s from Franklin. She’s going to teach third grade.”",
        fx: { flag: { ellenKnowsK: true, ellenK: 'room' }, log: "Told Mom." },
        blocks: [
          { t: 'p', text: "“She’s from Franklin. She’s going to teach third grade.”" },
          { t: 'p', text: "There was a pause on the line. He could hear his mother have it, at the counter: a girl who had picked a room with small chairs in it, on purpose, at eighteen. Twenty-four years of other people’s children went by in that pause." },
          { t: 'p', text: "“Is she,” Ellen said." }
        ] }
    ] },
    { t: 'p', text: "“Is she kind?”" },
    { t: 'p', text: "He should have known it would be the second question. It was the one she got to, about anybody, in the end." },
    { t: 'p', text: "“She thanks doors.”" },
    { t: 'p', text: "His mother was silent long enough for the dishwasher to change its mind about something." },
    { t: 'p', text: "“Then bring her a Sunday,” she said. “Not this one. I want notice.”" },
    { t: 'p', text: "In the family room behind her, where the game was on for nobody, his father said:" },
    { t: 'p', text: "“Hm.”" },
    { t: 'p', text: "“*THAT’S FIVE,*” Teddy shouted, from somewhere under the stairs." },
    { t: 'p', text: "The record had been four. Wes sat on the step in Bloomington with his free hand over his eyes and laughed without any noise, and his mother let him, and did not ask him anything else. She had the name and the doors, and notice was coming." },
    { t: 'p', text: "“Eat something,” she said, and gave the telephone back to an eleven-year-old." }
  ],
  next: 'fb_official'
});
