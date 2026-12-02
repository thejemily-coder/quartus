PART('watch_back', {
  title: "Watch Check",
  location: "Phi Lambda Nu · the kitchen",
  time: 'Sun Nov 8, 2009 · 8:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "On a Sunday morning the kitchen was the cleanest room at Lambda Nu. Teo had made it that way in October, and then he had written down who was to keep it so. The rota was taped inside a cabinet door. Every shelf in the walk-in had a date on it. There were eggs out on the counter, and coffee made, and two mugs." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'wes', text: "here.", time: 'Sun 8:31 AM' },
      { from: 'dani', text: "there he is.", time: 'Sun 8:32 AM' }
    ] },
    { t: 'p', text: "He sat down at the table. A gray fedora hung on the back of his chair. Inside the band was a strip of label tape in Teo’s printing: *KINCAID. HELD 10/31. RETURNED 11/8.* Nobody was in the kitchen to be thanked for it." },
    { t: 'p', text: "Tack was at the stove in a gray T-shirt, with the cap on. Wes had not spoken to him since the porch, thirty-two hours ago. He did not speak to him now." },
    { t: 'p', text: "Tack turned the burner off. He took a dish towel from the oven door and folded it in four and laid it on the table. He set the Hamilton on the towel." },
    { t: 'p', text: "“I wound it. Twenty.” He sat down across from it. “I counted you once.”" },
    { t: 'p', text: "The second hand was going around. The strap had kept the curve of a wrist." },
    { t: 'p', text: "“You were reaching for it. Right hand. You know you do that?”" },
    { t: 'if', cond: "f.knowsTell6 === 'denny'", then: [
      { t: 'p', text: "“I found out yesterday.”" },
      { t: 'p', text: "“Who told you?”" },
      { t: 'p', text: "“My uncle. My grandfather did it.”" },
      { t: 'p', text: "Tack took that in. He turned his mug a quarter turn on the table." },
      { t: 'p', text: "“Runs in a line, then. So does mine. Good. Then I ain’t got to be the one.”" }
    ], else: [
      { t: 'if', cond: "f.knowsTell6 === 'self'", then: [
        { t: 'p', text: "“I worked it out on the phone yesterday. With somebody.”" },
        { t: 'p', text: "Tack did not ask who. He turned his mug a quarter turn on the table." },
        { t: 'p', text: "“Good. Then I ain’t got to be the one.”" }
      ], else: [
        { t: 'p', text: "“No.”" },
        { t: 'p', text: "He had run stadium steps on it for an hour and a half the morning before, and had not once looked at what it was." },
        { t: 'p', text: "Tack turned his mug a quarter turn on the table. “Well. Now you do.”" }
      ] }
    ] },
    { t: 'p', text: "He let that sit." },
    { t: 'p', text: "“You weren’t angry. You were happy. I know that face. Don’t lie to me in my own house.”" },
    { t: 'p', text: "Wes did not lie to him. He did not say anything. The word lay on the table next to the watch, and it was the right word." },
    { t: 'p', text: "“It ain’t a bad man’s face,” Tack said. “It’s a man who found the one room in his head where everything’s simple. I got one. Mine’s got sand in it.”" },
    { t: 'p', text: "He drank some coffee. The next part he read off like a duty roster." },
    { t: 'p', text: "“Brickman went to that truck at 8:05 and 9:28. First time he come back and put a blanket on the boy. Second time he come back and took it off. I don’t know who’s on the other end of that phone. Somebody is.”" },
    { t: 'p', text: "Wes picked the watch up off the towel. It was warm. It had spent two nights in a breast pocket, and it had kept the time in there. He ran the strap through the keeper and buckled it at the worn hole." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Which one’s that?”" },
    { t: 'p', text: "“The one where you’re right.”" },
    { t: 'p', text: "“I’ll take it. I don’t get many.”" },
    { t: 'p', text: "Tack looked at the wrist, and then at him." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "He said it quietly. It was not a drill call, and it was not a joke. The house had been shouting it across a lawn for a month without knowing what it had hold of." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "Tack nodded, and got up, and put a plate of eggs in front of him." },
    { t: 'p', text: "Drew Lindquist came in at the back door with the clipboard under his arm, like a man serving papers." },
    { t: 'p', text: "“The chair asked for a fact with a date on it. I have one.”" },
    { t: 'p', text: "He set it down beside the towel. In August the house across the street had quoted Lambda Nu’s arrears to the dollar. Drew had gone back through his own books to find where that dollar came from. The figure matched one draft. The draft had existed in exactly one email, sent on Friday the fourteenth of August to the executive board." },
    { t: 'p', text: "“Four recipients. The chair. The treasurer. The house manager. The pledge educator.” He touched the clipboard once for each. “I’m one. I’d bet the clipboard it isn’t Colin. And Tack can’t open an attachment.”" },
    { t: 'p', text: "“I can’t,” Tack said." },
    { t: 'p', text: "Nobody said the fourth name. Drew had not come to say it. He had come with a date and a list." },
    { t: 'if', cond: "f.cole === 'listened'", then: [
      { t: 'p', text: "Wes had heard it once already, from the other side of Jordan. On a landing on Wednesday a boy who carried dry cleaning had told him about a pledge guy with an ear, who came in at a back door on Tuesdays, and what he was called over there. *The bench.* Now there was an email, and a truck. *Two sources,* he thought. He knew whose voice he had thought it in." }
    ], else: [
      { t: 'p', text: "That was one. A truck in Owen County made it two: 8:05, and 9:28. *Two sources,* Wes thought. He knew whose voice he had thought it in." }
    ] },
    { t: 'p', text: "“Where’s Brick on a Sunday?”" },
    { t: 'p', text: "Drew looked up from the clipboard. “Unloading the truck behind Kilroy’s. He does it for an alum. Why?”" },
    { t: 'p', text: "Wes ate the eggs. He did not answer, and Drew, who preferred a thing he did not have to pay back, did not ask twice." },
    { t: 'p', text: "Tack looked once more at the watch, on the wrist, where it lived. Then he picked up his coffee and stayed in his chair." },
    { t: 'p', text: "The truck came at one. Wes went alone." }
  ],
  next: 'kilroys'
});
