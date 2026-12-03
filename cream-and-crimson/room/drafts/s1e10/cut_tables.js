PART('cut_tables', {
  title: "Thankful For",
  location: "Merrillville · Batesville · Carmel · Kokomo · Noblesville",
  time: 'Thu Nov 26, 2009 · 1:00 PM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "Merrillville · 12:00 PM Central" },
    { t: 'set', fx: { cast: { denise: { name: 'Denise Castellano', role: 'Dani’s mother · Merrillville', bio: 'Runs the table in the bi-level off Broadway. Lends the Buick, full, on the condition of a phone call from a real house.' } } } },
    { t: 'p', text: "A bi-level off Broadway, a Mary in the yard, a Bears flag on the carport. Ray Castellano carved in the apron Gina had bought him, which had a cartoon steak on it and said something about the grill being his. He carved with total concentration, a man with one job today and equal to it. Nonna sat at the head in her good cardigan and gave the turkey a look that said she had seen better and buried most of them. Little Ray ate like a furnace. Sophia, who was seven, was cheating at a game nobody else knew they were playing." },
    { t: 'p', text: "“Take the Buick,” Denise said. “Fill it. Call from his mother’s, so I know it’s a real house.”" },
    { t: 'p', text: "Dani’s coat hung on the hook by the door. In its pocket was a folded letter from a financial aid office that she had been carrying for three weeks and had told nobody about." },
    { t: 'p', text: "“The surgeon’s kid,” Ray said, to the turkey. “Saturday.”" },
    { t: 'p', text: "“Dad.”" },
    { t: 'p', text: "“I’m gonna be nice. I practiced.”" },
    { t: 'p', text: "Denise looked at her husband across the table for one second longer than the remark needed. He kept carving." },
    { t: 'p', text: "Dani was out the door at ten to one with a foil pan on the passenger seat. In case their turkey was dry." },
    { t: 'card', kind: 'location', text: "Batesville · 1:30 PM" },
    { t: 'p', text: "On Julie Renner’s refrigerator, under a magnet from a casket company, was a page off a legal pad headed *WHO SENT WHAT,* two columns long. Since Sunday there was a third column. She had headed it *WHO ASKED.*" },
    { t: 'if', cond: "f.offer === 'owen'", then: [
      { t: 'p', text: "There was one name in it, in Owen’s hand, not hers. *W. Kincaid.*" }
    ], else: [
      { t: 'p', text: "There was nothing in it yet. She had left it up anyway." }
    ] },
    { t: 'p', text: "Owen sat at the kitchen computer while the old Dell thought about it. The box on the screen said *What’s on your mind?* He typed a thing and deleted it. He typed it again, the same, and looked at it a long time. Behind him his mother stood at the stove with a spoon and did not come and read over his shoulder, which she had been practicing. He clicked Share." },
    { t: 'p', text: "**Owen Renner** *is thankful to be here. really here.*" },
    { t: 'card', kind: 'location', text: "Carmel · 2:10 PM" },
    { t: 'p', text: "A larger house, on a street Wes Kincaid knew the name of. A long table. A father who carved like a closing argument and said nothing while he did it." },
    { t: 'p', text: "Cole sat beside his brother. Grant was nineteen and handsome on the right side, and the family had learned, without anybody ever bringing it up, to hand him things from the right. The gravy boat came around on the left. Cole had moved it across before he knew he had." },
    { t: 'p', text: "Under the table his phone was open to a thread called GRANT. The draft in it said *for me,* and it was eleven days old. He did not send it. He looked at the side of his brother’s face, the good side." },
    { t: 'p', text: "“One,” he said. To nobody. About nothing." },
    { t: 'p', text: "“One what, man?”" },
    { t: 'p', text: "“Nothing. Pass the rolls.”" },
    { t: 'p', text: "Later, in the upstairs bathroom with the fan on, he found a status from a kid in his pledge class. He read it twice. Under it he typed one word: ***same.***" },
    { t: 'card', kind: 'location', text: "Kokomo · 2:30 PM" },
    { t: 'p', text: "The Kowalczyks ate at the kitchen table, with the radio off and a television on in the next room for the noise. Her father said grace in Polish, the long one, and then in English, the short one. There was a chair pulled out at the end with nobody in it, and a plate set in front of it anyway, with a little of everything." },
    { t: 'p', text: "Kasia reached to push the chair in." },
    { t: 'p', text: "“She is standing up,” her mother said. “Leave it.”" },
    { t: 'p', text: "Kasia left it." },
    { t: 'card', kind: 'location', text: "Noblesville · 2:52 PM" },
    { t: 'p', text: "The Reyes dock on Morse. The boat had come out of the water in October and sat on its lift under a blue tarp. In the house behind her, the Lions were losing on a television, as they were losing on televisions all over the state." },
    { t: 'p', text: "Hannah sat at the end of the dock in her nursing quarter-zip with a plate on her knee that she was not eating from. In the back pocket of her jeans was a diversion agreement, folded in four. She had not taken it out of the pocket since last Thursday. She had not needed to. She knew what it said." },
    { t: 'p', text: "She opened a thread she had had since she was fifteen. Two words, no capital." },
    { t: 'phone', app: 'sms', owner: 'hannah', thread: 'Wes', items: [
      { from: 'hannah', text: "you eating?", time: '2:52 PM' }
    ] },
    { t: 'p', text: "Send." }
  ],
  next: 'carmel'
});
