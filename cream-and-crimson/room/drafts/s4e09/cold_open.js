// S4E09 cold_open — "Flexibly" — TIER-1 (Group A). Fri Apr 16, 1:25–1:41 PM, Jordan Avenue, the Read side door to Third.
// 1:05 text ("For appearances."). The walk on orders. THE SWITCH (Q5): she begins last Friday's breakfast formula and abandons it at
// "breakf—" for a flexibly late call both evenings; never explained. m1 s4e9m1_late (any | how | both): all a yes. One line owns why
// Saturday is easy (he told Whitney's date—unnamed here—Thursday he was driving and not staying; reason not offered, not asked).
// The pencil jab ("That was beneath the desk. It stands."). The conditions asked on the page; "Kincaid. Tie it yourself." Sully: 63.
// NEVER: an explanation of the switch, "Wes", a touch, Whitney's name, Reid, the face named, Immy seen by Caroline.
// Flags: formalCalls, s4e9Late. No stat moves (orders.jokes unchanged; "for appearances" is the standing joke).
PART('cold_open', {
  title: "Flexibly",
  location: "Jordan Avenue · the Read side door to Third Street",
  time: 'Fri Apr 16, 2010 · 1:25 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "It was the last hour of the warm spell and everybody on Jordan seemed to know it. There were girls on the Read lawn on towels with their books shut. The air was close and did not move. Off to the west, past the stadium lights, the sky had gone a dull even gray, like the underside of a pan, and it was coming this way without any hurry." },
    { t: 'p', text: "He had a garment bag over his shoulder by the hook and a duffel in the other hand, and his shirt was stuck to his back under the strap. The text had come at five past one, while he was looking for his other dress shoe." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "The desk will be on Jordan at 1:25. For appearances.", time: 'Fri 1:05 PM' }
    ] },
    { t: 'p', text: "She was. She stood at the foot of the side steps in a white shirt with the cuffs turned back twice and a gray skirt, with her bag on her shoulder and nothing in her hands. She had seen him from half a block off; he had watched her see him. By the time he was close enough to read her face, it had been put in order, and there was nothing left on it to read." },
    { t: 'p', text: "“Kincaid. You have a body in that.”" },
    { t: 'p', text: "“It’s a suit.”" },
    { t: 'p', text: "“The gray.”" },
    { t: 'p', text: "“The gray. The navy’s on the back of my door. Under instruction.”" },
    { t: 'p', text: "“Then it is where it ought to be.” She fell in on his left, on the street side, at the distance the two houses had agreed on without ever measuring it. “Three blocks. The desk has been asked to be seen, and it prefers to be seen walking. It photographs as purpose.”" },
    { t: 'p', text: "They were seen. A girl on a towel put her sunglasses up into her hair to do it properly. Two boys carrying a couch across the street stopped in the middle of the road with the couch between them. It had been five days of this, and he had found there was nothing to do with being looked at except go on walking through it." },
    { t: 'p', text: "She walked half a block without speaking. Then she drew a breath, and he knew the sentence before it had gone four words. It was level, and she had put it together beforehand. He had heard one built just like it a week ago, past midnight, on the telephone, with his back against a stairwell wall." },
    { t: 'p', text: "“The desk had thought it might do as it did last Friday. Close for the evening, as a courtesy to the occasion, and open at breakf—”" },
    { t: 'p', text: "She stopped on the half-word." },
    { t: 'p', text: "She did not stop walking. She took one step, and a second. He was looking at the side of her face, and he saw it happen in her mouth: the rest of the word was there, and she shut her lips on it and did not let it out. She looked at the garment bag. It might have been the garment bag. It might have been the air a foot in front of it." },
    { t: 'p', text: "“No,” Caroline said. “The desk withdraws that.”" },
    { t: 'p', text: "He waited." },
    { t: 'p', text: "“The desk will be open late. Flexibly. Both evenings.” She was not building this one. It came out a piece at a time, in the order she found it. “Whenever the correspondent finds himself at liberty. It does not much care how late.”" },
    { t: 'p', text: "Last Friday the courtesy had been to Kelsey’s night. This Friday she had got as far as *breakf* before finding that she had no one to be courteous to." },
    { t: 'choice', id: 's4e9m1_late', style: 'dialogue', prompt: "*Flexibly. Both evenings.*", options: [
      { tag: 'Yes', text: "“Any hour.”",
        fx: { flag: { s4e9Late: 'any', formalCalls: true }, log: "Fri Apr 16, Jordan Avenue. She started to offer breakfast and switched to a late call both nights. I said any hour." },
        blocks: [
          { t: 'p', text: "“Any hour,” he said." },
          { t: 'p', text: "It was out before she had quite closed her mouth. He heard how fast it was. So did she." },
          { t: 'p', text: "“The desk had prepared a second paragraph, in case of resistance,” she said. “It appears it won’t be wanted.”" }
        ] },
      { tag: 'Ask', text: "“How late is flexibly?”",
        fx: { flag: { s4e9Late: 'how', formalCalls: true }, log: "Fri Apr 16, Jordan Avenue. She started to offer breakfast and switched to a late call both nights. I asked how late flexibly was." },
        blocks: [
          { t: 'p', text: "“How late is flexibly?” he said. He was already smiling. It was not a question about whether." },
          { t: 'p', text: "“The desk has not used the word before and is finding out. One. Two. Later, if it must.” She shifted the strap of her bag. “It does not sleep a great deal in April. Somebody may as well have the use of that.”" },
          { t: 'p', text: "“Then I’ll call.”" }
        ] },
      { tag: 'Yes', text: "“Both nights.”",
        fx: { flag: { s4e9Late: 'both', formalCalls: true }, log: "Fri Apr 16, Jordan Avenue. She started to offer breakfast and switched to a late call both nights. I said both nights." },
        blocks: [
          { t: 'p', text: "“Both nights,” he said. He was not asking. He was taking delivery." },
          { t: 'p', text: "“Both. The desk can count as far as two.” She said it to the sidewalk ahead of them. “Tonight, and tomorrow. In that order.”" },
          { t: 'p', text: "“I’ll call.”" }
        ] }
    ] },
    { t: 'p', text: "He was all too happy about it, and it was on his face before he could do anything. She looked over once and saw it there. She looked back at the street." },
    { t: 'p', text: "“You needn’t look like that. It is a telephone call.”" },
    { t: 'p', text: "“Two.”" },
    { t: 'p', text: "“Two telephone calls. For appearances.”" },
    { t: 'p', text: "“Nobody can see a phone call.”" },
    { t: 'p', text: "“No,” she said. “That had occurred to the desk.”" },
    { t: 'p', text: "Tonight would be a matter of finding somewhere with a signal. Tomorrow was already simple. He had sent one text about it on Thursday night, to say that he was driving himself to Indianapolis and would not be staying over, and had got back *a boy with an exit. how organized.* His parents’ house was twenty minutes north of the Circle. He did not offer Caroline any of that as a reason. She did not ask him for one." },
    { t: 'p', text: "They crossed at the light. The gray in the west had come up over the tops of the trees." },
    { t: 'p', text: "“And the historian,” Caroline said. “Is she still bringing the pencil.”" },
    { t: 'p', text: "“She said she would.”" },
    { t: 'p', text: "“Then I hope she finds something to do with it.”" },
    { t: 'p', text: "He turned his head. She was looking straight down Jordan with her chin level. Nothing in her face had moved. The sentence was just there between them on the sidewalk, and it had not been polite." },
    { t: 'p', text: "“That was beneath the desk,” she said, after four more steps. “It stands.”" },
    { t: 'p', text: "He did not laugh. It took some doing. On Wednesday night this same girl had been told about the historian, and had said *good,* and had entered it, and had not asked her name. He had a garment bag cutting into his shoulder and a bus to catch, and something had got loose in his chest that had no business there this week." },
    { t: 'p', text: "“You said there were conditions,” she said." },
    { t: 'p', text: "“Three.”" },
    { t: 'p', text: "“Is the desk allowed one of them?”" },
    { t: 'p', text: "“I have to tie my own tie.”" },
    { t: 'p', text: "She took that in. A week ago today a girl had tied one on him in a room at Teter, and had tied it well, and he had stood still for it. He did not say so. Caroline did not need it said. Back in February, on a stair, she had turned down his collar herself, and neither of them said that either." },
    { t: 'p', text: "“And the other two?”" },
    { t: 'p', text: "“Those are hers.”" },
    { t: 'p', text: "“Hm,” Caroline said. “A woman with terms.” She did not say it as praise." },
    { t: 'p', text: "She stopped at the corner of Third. From there he could see the rest of his way: the long lawn, the columns, and a charter bus at the curb with its engine running and its luggage doors up. Somebody had got a cooler wedged in one of them. Somebody else was up on the porch rail with his feet hanging. She was not coming any farther. She had come three blocks, to the foot, and she looked at the bus as she might have looked at a train she had no ticket for." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Tie it yourself.”" },
    { t: 'p', text: "She turned up Third toward her own house. She walked as she always did, quickly, with her bag held against her side so it would not swing. He stood on the corner with the duffel and watched her go. A month ago he would have looked for one house’s length and then turned around. He stood there for four, and knew he was doing it, and went on doing it until a delivery truck pulled across and he could not see her." },
    { t: 'p', text: "His phone went in his pocket. The boy on the porch rail, forty yards off, had his own phone held up over his head like a lighter." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "63.", time: 'Fri 1:41 PM' },
      { from: 'wes', text: "63. I can see you.", time: 'Fri 1:41 PM' }
    ] },
    { t: 'p', text: "He got the garment bag onto his other shoulder and went down the block toward the bus." }
  ],
  next: 'county_line'
});
