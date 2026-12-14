// S6E01 thats_my_boy — "That's My Boy" — TIER-1 ★ (Planning Q5, second hearing; DECISIONS S6E01). Group C. sc 18, cap 1,500, target 1,400.
// Fri Sep 3, 2010, 12:30 PM. The Indiana Memorial Union. Wes has slept ninety minutes.
// Reads s6TwistName (full | first | last; all three written) and s6e1Cookout (stay: Reid's glance at Wes's hands, then the settling; radar -1 back to 8).
// m12 s6e01m12_union (play | flat | eat) -> s6e1Union; sets s6CoverSeen. On every option he bumps the fist.
// ★ "Defends the family name, then closes with a Pi Theta. That's my boy." verbatim. Caroline: "Mm." and the salt he did not ask for; no touch.
// REV (DECISIONS, the function after the blow-up): Reid has heard she stayed on Wes's arm and reads it as exactly right (the April logic is his own). No radar change.
// s6CoverSeen: ONE interior sentence, no plan. reid.radar ends at 8 on every path. "There he is." is NOT used. No "cover". No Courtney name at the table.
// Wes learns here that she has heard it; he cannot know when she first did. Caroline exterior only; no contractions; not cold enough for Reid to register.
// Seam to errand: Reid goes north tonight (a thing at the house at four, then the road); "Lampshade" said once by Reid.
// The lampshade Reid sat on is "the one in Read" (her freshman room), so it does not contradict right_porch's "The shade did not survive Natalie."
PART('thats_my_boy', {
  title: "That’s My Boy",
  location: "Bloomington · the Indiana Memorial Union",
  time: 'Fri Sep 3, 2010 · 12:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had a tray with a tuna sandwich on it, and he was not eating it. He had been not eating it for six minutes. The Union was full and loud, and the light came in at the tall windows in long bars with dust going round in them, and everything had a slight halo, as if it had been cut out and pasted onto the room." },
    { t: 'p', text: "Caroline came across the room at half past twelve exactly, in a gray skirt and the white shirt, with the paper under her arm. She did not hurry and she did not slow. She put the paper on the table and sat down across from him." },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "She looked at him. She looked at him the way she looked at a page when it was first handed to her, the whole of it once, top to bottom, before she put a pencil anywhere near it. Then she unfolded the paper." },
    { t: 'p', text: "She did not ask him how his night had been. He noticed that. He did not know what to make of it, and he was too tired to make anything. Across the room somebody dropped a tray, and the whole Union applauded, as it did every day, and she did not look round." },
    { t: 'p', text: "“The tuna is a mistake,” said Caroline." },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“It has been a mistake since the Eisenhower administration. They keep it on for the alumni.” She turned a page. “You look as though you have been awake.”" },
    { t: 'p', text: "“I have.”" },
    { t: 'p', text: "She turned another page. That was all. Ninety seconds, and he could not say it, and she did not ask it, and under the table nothing touched anything. On Wednesday the side of her shoe had rested against the side of his for as long as it took her to stand. Today her feet were crossed at the ankle under her own chair, and his were under his, and there was a yard of linoleum between them that he could have drawn on a map." },
    { t: 'p', text: "Then Reid came in." },
    { t: 'p', text: "He came across the room from the north doors with both arms already out, in a faded Loyola T-shirt and flip-flops, delighted. He had the day off. He had decided that he had the day off, which in Reid’s experience was how days off were made. People looked up from their trays as he went past, and he said hey to three of them by name." },
    { t: 'p', text: "“Brother K. Stand up. Stand up, I’m serious.”" },
    { t: 'p', text: "Wes stood up. Reid hugged him, standing, in the middle of the Union, both arms this time, and thumped him twice, and held him off at arm’s length to look at him like a man inspecting a horse he had won in a raffle. Then he dropped into the chair next to Caroline and put his arm along the back of hers." },
    { t: 'p', text: "“Care. You hear about this guy?”" },
    { t: 'p', text: "He told it. He had not been there, and he told it better than anyone who had: the pong table, the kid from Evansville, Beta Omicron, “some kid in a visor, Care, a *visor,* at night,” and the line. He said “the backup boyfriend” laughing, with his arm along her chair, because to Reid it was the funniest thing anybody had said on the row in a year. It was about a friend so good that a stranger had mistaken him for the real thing. He found that touching. He said it twice." },
    { t: 'p', text: "“And Kincaid gets up in his face. Doesn’t touch him. Doesn’t have to. And then he goes—”" },
    { t: 'if', cond: "f.s6TwistName === 'first'", then: [
      { t: 'p', text: "Reid put his hand on his heart. “‘Reid is my friend.’ Just that. Like it was the whole argument.”" }
    ] },
    { t: 'if', cond: "f.s6TwistName === 'last'", then: [
      { t: 'p', text: "Reid dropped his voice an octave. “‘Halloran’s my friend.’ Like we’re in a war movie. Like I’m in a foxhole somewhere.”" }
    ] },
    { t: 'if', cond: "f.s6TwistName !== 'first' && f.s6TwistName !== 'last'", then: [
      { t: 'p', text: "Reid put his hand flat on the table. “‘Reid Halloran is my friend.’ Full name. Like a subpoena.”" }
    ] },
    { t: 'p', text: "He shook his head at the wonder of it. A Beta Omicron had come up to him at the Zeta door at one in the morning, he said, to apologize, on behalf of the house, for the visor. Reid had accepted on behalf of the row. “I said, buddy, it’s fine, he’s a Lambda, they’re emotional.” He bumped Caroline gently with his shoulder. “Care got the first half last night. I told it to her at the house, she came over special. She didn’t get the second half.” He grinned. “Second half hadn’t happened yet.”" },
    { t: 'p', text: "Caroline turned a page." },
    { t: 'p', text: "“And this one.” Reid tipped his head at her with real pride, as at a teammate who had run the play. “Goes right back on his arm, the Beta Omicron tells me. Whole rest of the night. That’s how you do it. You step off the guy, the visor’s right. I said that in April. Did I not say that in April?”" },
    { t: 'p', text: "“You did,” said Caroline, to the paper. “At length.”" },
    { t: 'p', text: "Wes had read it the same way on the patio. He found that he did not care to have Reid agree with him." },
    { t: 'p', text: "Reid sat back, and grinned across the table at Wes, and held up a fist." },
    { t: 'p', text: "“Defends the family name, then closes with a Pi Theta. That’s my boy.”" },
    { t: 'p', text: "It went into the table between the three of them and stayed there." },
    { t: 'p', text: "Caroline was beside him. She had heard every word. She was turning a page of the paper, and she did not stop turning it, and she did not look up, and nothing in the whole of her changed. And Wes understood that she had heard it now, from Reid, at this table, if not before; and that he would never know whether this was the first time." },
    { t: 'choice', id: 's6e01m12_union', style: 'dialogue', prompt: "“That’s my boy.” The fist is in the air.", options: [
      { tag: 'Play', text: "“I learned from the best, pal.”",
        fx: { flag: { s6e1Union: 'play', s6CoverSeen: true }, log: "Fri Sep 3. At lunch Reid told the party back to me and called me his boy. I played along." },
        blocks: [
          { t: 'p', text: "“I learned from the best, pal.” He bumped the fist. It cost exactly what he had thought it would." },
          { t: 'p', text: "Reid threw his head back. “*Pal.* He calls me pal. Care, he’s calling me pal.”" }
        ] },
      { tag: 'Flat', text: "“It was a party.”",
        fx: { flag: { s6e1Union: 'flat', s6CoverSeen: true }, log: "Fri Sep 3. At lunch Reid told the party back to me and called me his boy. I said it was a party." },
        blocks: [
          { t: 'p', text: "“It was a party.” He bumped the fist, because there was nothing else to do with it." },
          { t: 'p', text: "“It was a *party,*” said Reid, to Caroline, as if it were the best line of the day. “Listen to him. Mister Modest. It was a party.”" }
        ] },
      { tag: 'Eat', text: "Say nothing. Eat the tuna.",
        fx: { flag: { s6e1Union: 'eat', s6CoverSeen: true }, log: "Fri Sep 3. At lunch Reid told the party back to me and called me his boy. I didn't say anything." },
        blocks: [
          { t: 'p', text: "He bumped the fist, because he had to, and picked up the tuna sandwich and bit into it, and it was every bit as bad as she had said." },
          { t: 'p', text: "Reid took the silence as modesty and loved him for it. “Look at him. Won’t even talk about it. That’s a *gentleman,* Care.”" }
        ] }
    ] },
    { t: 'p', text: "“Mm,” said Caroline." },
    { t: 'p', text: "She reached across the table and picked up the salt and passed it to him. He had not asked for it. He took it. Their fingers did not touch; she set the shaker down between them first, an inch nearer him than it needed to be, and let go of it before his hand arrived. That was all she did. Reid did not see it, because there was nothing to see." },
    { t: 'p', text: "“‘Mm,’” said Reid, delighted, to Wes. “You hear that? That’s a review. From her that’s a rave. I got a ‘mm’ once for a birthday present. A *bracelet.* I framed it. Not the bracelet. The ‘mm.’”" },
    { t: 'if', cond: "f.s6e1Cookout === 'stay'", then: [
      { t: 'p', text: "Reid’s eyes came down to Wes’s hands on the tray, one on the salt, one flat by the sandwich, and rested there for a moment the way they had rested on two chairs on a lawn on Sunday night. Then they came off. He was already reaching for one of Wes’s chips." },
      { t: 'if', cond: "(s['reid.radar'] || 0) > 8", then: [ { t: 'set', fx: { stat: { 'reid.radar': -1 } } } ] }
    ] },
    { t: 'p', text: "Wes watched Reid’s whole body settle, the shoulders coming down and the arm along her chair going heavy, like a man who had been carrying some small thing all week without knowing it and had just set it down, and he saw that it had settled when he said *Pi Theta,* and he saw that he had seen it." },
    { t: 'p', text: "Reid ate the chip. “Okay. My weekend. Back north tonight, there’s a thing at the house at four and then I’m on the road. The lake till Sunday night. Labor Day. Somebody hold the street for me.”" },
    { t: 'p', text: "“The street will manage,” said Caroline." },
    { t: 'p', text: "“Care’s got some errand.” He squeezed her shoulder. “Lampshade. I offered. Apparently I can’t be trusted with a lampshade.”" },
    { t: 'p', text: "“You sat on the one in Read.”" },
    { t: 'p', text: "“I was *pushed.*”" },
    { t: 'p', text: "“You were not pushed. You were standing beside it and then you were sitting on it. There was no third party.”" },
    { t: 'p', text: "Reid laughed and kissed her temple and got up. “Second lunch. Anybody want anything? Brother K, not the tuna. Nobody wants the tuna.” He went off toward the grill line with his flip-flops slapping the floor, and said hey to two more people on the way." },
    { t: 'p', text: "Thirty seconds. She did not look up from the paper." },
    { t: 'p', text: "“Eat something that is not the tuna, Kincaid,” said Caroline, to page six. “You are no use to anyone on no sleep.”" },
    { t: 'p', text: "It was the only warm thing she said, and she said it without lifting her eyes, and then Reid was back with two cheeseburgers and a story about the man at the grill." }
  ],
  next: 'are_you'
});
