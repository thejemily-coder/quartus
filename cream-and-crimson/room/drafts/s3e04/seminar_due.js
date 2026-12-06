// S3E04 seminar_due — "The library is a woman from Madison". Group E (Opus). heat 0. No meter moves.
// e4m4_morrow: morrowBack ('returned'|'renewed'). "I know." answers E3's "Bring the book back when you know."
// Immy opens "Well? Would I like her?" (immySaid 'like'). She does not have Kelsey's name and does not ask for it.
// Nothing flirtatious from Wes. She ends it herself. The 11th is not explained. Lowell: "Still folded." (the form, inside left).
// Vilna, Dec 1812: the magazines, the hill outside the city, the treasury wagons. Historical only; no Bloomington weather.
PART('seminar_due', {
  title: "The Library Is a Woman from Madison",
  location: "Ballantine Hall · the seminar room",
  time: 'Mon Jan 25, 2010 · 2:25 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Lowell had Monday back, and he stood in the doorway with the clipboard as though he had personally gone and fetched it. “Monday,” he said, to each of them as they came in, “on a Monday. I would ask you not to get used to it.”" },
    { t: 'p', text: "Under the year on the board he had written *DECEMBER,* and under that, smaller, *VILNA,* and capped the marker." },
    { t: 'p', text: "Immy had done the reading alone. She had said on the telephone that she would, and that she would be insufferable about it in the room, and she was a woman who kept her appointments. She was in her chair at twenty-five past two with the photocopies already flagged in three colors and the steel thermos standing beside them like a witness she meant to call. When Lowell asked the table what the army found at Vilna, she answered before he had finished asking." },
    { t: 'p', text: "Food. That was the joke of it, and she told it without smiling. The magazines at Vilna were full: flour and biscuit and meat for weeks, for an army that no longer existed in the size it had been counted for. What came in at the gates was not an army but a crowd, and the crowd broke the doors and ate standing up in the streets, and the clerks who tried to issue the stores by the book were knocked down by the people the book was for. Then, outside the city, a hill. It had iced. The wagons with the treasury in them could not get up it. So the escort opened the pay chests on the slope and every man helped himself to his arrears, a fistful at a time, until the Cossacks came over the top and helped themselves to the rest." },
    { t: 'p', text: "“The army paid itself,” Immy said. “On a hill. It is the only payroll in the whole campaign that ran on time.”" },
    { t: 'p', text: "Pruitt wrote that down under the Colts hat. Ms. Ferris laughed and then looked round to see whether she was allowed to." },
    { t: 'p', text: "“And before Mr. Kincaid asks who signed for it,” Immy said, “nobody did. That is the point. I have saved him the trouble.”" },
    { t: 'p', text: "“Then who counted it?” Wes said." },
    { t: 'p', text: "She opened her mouth and closed it. It was a small, good silence, and she let him have it, which was how she conceded things: by not filling the space. Then she found a footnote, and the footnote had a man in Paris in the spring with a ledger and a very long face, trying to make the figures come out, and she read it aloud as though she had planted it there herself." },
    { t: 'p', text: "Lowell did nothing at all, which was how he did it, and took the last half hour for the frontier." },
    { t: 'p', text: "He handed nothing back that week. At twenty past four he gathered his own papers instead and came down the length of the table toward the door, and on the way he passed behind Wes’s chair, where the coat was hung. He looked at the coat. The left side. The inside pocket, where a single sheet folded once makes a ridge that a man who has been looking for it can see from a yard away." },
    { t: 'p', text: "“Still folded,” Lowell said. Only that. He went out." },
    { t: 'p', text: "Wes sat for a second with the back of his neck warm. Across the table, Immy had watched the whole thing and was pretending she had been capping her thermos." },
    { t: 'p', text: "The room emptied round them. The girl with the pen left last but one, slowly, and looked back once from the door, as though she had paid for the first half of something and wanted to see the second." },
    { t: 'p', text: "Immy swung her bag over her head and across her, like a bandolier, and settled the strap on her shoulder. She stayed on her side of the table." },
    { t: 'p', text: "“Well?” she said. “Would I like her?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Damn.” She said it to the ceiling, with feeling, the way somebody says it on finding that a book they wanted is out. Then she came back down. “Don’t tell me her name. I would look her up. I would find her high-school newspaper. I am a historian and it is a sickness.”" },
    { t: 'p', text: "He did not tell her the name." },
    { t: 'p', text: "“It is the twenty-fifth,” Immy said. “I am the library.”" },
    { t: 'p', text: "He took the Morrow out of his bag. It had been in the bag since December and it had the bag’s shape now, a slight bow in the spine, a corner gone soft. The spine said *With Napoleon in Russia* in gold that had mostly come off. Inside the front cover was the Jefferson County Public Library’s slip, stamped *DISCARD* in purple, and under the stamp, in Immy’s pencil, *JAN 25.*" },
    { t: 'choice', id: 'e4m4_morrow', style: 'dialogue', prompt: "*She asked him to bring it back when he knew.*", options: [
      { tag: 'Honest', text: "Give it back: “I know.”",
        fx: { flag: { morrowBack: 'returned' }, log: "The book was due." },
        blocks: [
          { t: 'p', text: "He put it on the table and slid it across to her side. “I know.”" },
          { t: 'p', text: "She looked at him for a moment. Then she picked the book up and held it flat on her palm, as if it were a thing that could be weighed, and weighed it, and him with it." },
          { t: 'p', text: "“And unread.”" },
          { t: 'p', text: "“Four hundred and thirty.”" },
          { t: 'p', text: "“I said I would not take it unread. I am taking it.” She tucked it under her arm. “Note that the library may break its own rules. It is the only privilege of the office.”" },
          { t: 'p', text: "She opened the front cover to check the stamp, from habit, and stopped. Her bus transfer was there, on the flyleaf: the Madison one, the one that had stood at page four-twelve since the eleventh, laid in square against the gutter." },
          { t: 'p', text: "“You moved my bookmark.”" },
          { t: 'p', text: "“It wasn’t holding anything up.”" },
          { t: 'p', text: "She looked at the transfer. She looked at him, and then away, at the board, where *VILNA* still was." },
          { t: 'p', text: "“…No,” she said. “That’s clean.”" }
        ] },
      { tag: 'Honest', text: "“Renew me. I’m not done with it.”",
        fx: { flag: { morrowBack: 'renewed' }, log: "The book was due." },
        blocks: [
          { t: 'p', text: "He kept his hand on it. “Renew me. I’m not done with it.”" },
          { t: 'p', text: "Her eyes came up off the book and stayed on him." },
          { t: 'p', text: "“With the book.”" },
          { t: 'p', text: "“With the book.”" },
          { t: 'p', text: "She held out her hand, palm up, and he gave it to her, and she opened it to the DISCARD slip and took the pencil from behind her ear. Under *JAN 25* she wrote *FEB 22,* in the same square library hand, as though she had trained for it. She gave the book back by the spine." },
          { t: 'p', text: "“The library extends,” Immy said. “The library does not approve.”" }
        ] }
    ] },
    { t: 'p', text: "She went round the end of the table toward the far door and stopped there, with one hand on the frame, a yard and then some from anything." },
    { t: 'p', text: "“The eleventh stands, Kincaid,” she said. “It is a date. It is not an invitation.”" },
    { t: 'p', text: "She did not wait to see what he did with that. He heard her boots in the stairwell, going down two at a time, quickly, as if somebody were keeping score and she was ahead." }
  ],
  next: 'monday_call'
});
