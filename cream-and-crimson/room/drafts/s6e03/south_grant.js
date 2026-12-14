// S6E03 south_grant — "South Grant" — TIER-1. Group B. sc 5, target 1,300. heat 2.
// Sat Sep 11, 2010, 9:40 – 11:05 PM. A house party on South Grant Street: independents, a porch, a yard. No letters; nobody from the row; no Zeta.
// ALYSSA MULVANEY (APPROVED profile): 18 (b. Apr 22, 1992; said on the page), freshman, Massapequa, Foster Quad; means to be a prosecutor in Nassau County.
//    FIXED: "Ask me something. I'm a great answer." (once) / Mr. Corcoran (one passage, never a device) / "That's rough." and he kisses her / "Walk me back to Foster?"
// m3 s6e03m3_answer (weather | sit) -> s6e3Steps. He asks her nothing real on either. Sets s6Alyssa.
// She is NOT cover: nobody on Jordan ever hears. He tells her one true thing about himself: his first name and that he is a sophomore. Nothing of his day.
// Both have been drinking, both clear; she sets the pace; she takes his hand at the light. (Her roommate, home in Avon, is said at her door: foster.)
// NEVER: her age left vague; anything of the row; Zetas; him asking about Mr. Corcoran; him telling her one true thing about his day.
PART('south_grant', {
  title: "South Grant",
  location: "Bloomington · a house party on South Grant Street",
  time: 'Sat Sep 11, 2010 · 9:40 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "He walked south, because north was Jordan." },
    { t: 'p', text: "He did not pick a street. He crossed Third with the light and kept going, into the blocks where the houses had couches on the porches and bicycles chained to the gas meters. Nobody down here had letters over the door. He heard the party from a block off. There was a bass line, and somebody shouting a name across a yard, and the general noise of sixty people who had no home game to recover from." },
    { t: 'p', text: "It was a big gray house on South Grant with a porch across the front and Christmas lights stapled along the gutter in September. The yard was full. The grass had been dead for a month and was being finished off by sneakers. He stood on the sidewalk and looked at the faces, as he had learned to do on Jordan, and he did not know one of them. There was no Zeta, and nobody in a lavaliere. Nobody was counting anything. A boy in a bicycle cap handed him a look that meant *sure, whatever,* and went back to his conversation. Nobody in that yard had ever heard of the row." },
    { t: 'p', text: "There was a cooler on the porch with its lid gone. He took a beer out of the ice and opened it. It was the second thing he had done wrong that day, and he knew the count." },
    { t: 'p', text: "Three girls had the porch steps. Two of them were listening." },
    { t: 'p', text: "“—and she goes, ‘Is that near the city?’ And I go, ‘It’s fifty minutes on the Long Island Rail Road, so, spiritually, no.’ And she writes it *down.* My R.A. is keeping a file on me. I’m eighteen, I’ve been in Indiana for seventeen days, and I have a file.”" },
    { t: 'p', text: "She was small and quick, with dark hair pulled back any way it would go, and a gray IU T-shirt so new that it still had the fold lines in it. She talked with both hands and the cup. The vowels were ones he had only ever heard on television. *Cawl. Tawk.* She saw him listening from the top step and did not stop, and did not lower her voice. She simply added him to the audience." },
    { t: 'p', text: "“You. Beer guy. You live here?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Me neither. Nobody does. I’ve asked nine people whose house this is and they all said Josh.” She put a hand up to him, to be shaken, from two steps down. “Alyssa. Mulvaney. Massapequa. That’s Long Island, that’s Nassau County, and that is not the city, and if you call it the city I’ll know everything about you.”" },
    { t: 'p', text: "“Wes.”" },
    { t: 'p', text: "“Wes. Okay. You’re not a freshman. You hold that like you’ve held one before.”" },
    { t: 'p', text: "“Sophomore.”" },
    { t: 'p', text: "“A sophomore. Ladies, we’ve got a sophomore.” The other two looked him over. One wore a Colts jersey. The other had not yet said a word, and did not say one now. They looked at each other, and at Alyssa, and came to some agreement, and the one in the jersey said they were going to go find the bathroom, which would take two of them. They went. It was neatly done. Alyssa watched them go with respect." },
    { t: 'p', text: "“They’re from my floor. Foster. They think I’m a lot.” She moved over on the step to make a place, and did not look to see whether he took it. “I am a lot. I’m going to be a prosecutor in Nassau County. You have to be a lot. The other side gets a whole lawyer.”" },
    { t: 'p', text: "She said *Nassau County* the way other people gave a street address. She was eighteen, and in her first month of college, and there was nothing unsettled about her anywhere. She knew what she was going to do, and where, and that tonight she was going to be on these steps." },
    { t: 'p', text: "“Ask me something,” Alyssa said. “I’m a great answer.”" },
    { t: 'choice', id: 's6e03m3_answer', style: 'dialogue', prompt: "“Ask me something. I’m a great answer.”", options: [
      { tag: 'Deflect', text: "“Is it always this loud on this street?”",
        fx: { flag: { s6e3Steps: 'weather', s6Alyssa: true }, log: "Sat Sep 11, South Grant. A freshman from Long Island told me to ask her something. I asked about the noise." },
        blocks: [
          { t: 'p', text: "“Is it always this loud on this street?”" },
          { t: 'p', text: "“That’s not a question. That’s weather.” She was not offended. She looked at him the way a person looks at a vending machine that has given the wrong thing, and then decides to eat it. “I don’t know. I’ve been on this street forty minutes. Sit down, you’re blocking Josh’s lights.”" },
          { t: 'p', text: "He sat down on the step beside her." }
        ] },
      { tag: 'Sit', text: "Sit down on the step beside her. Ask nothing.",
        fx: { flag: { s6e3Steps: 'sit', s6Alyssa: true }, log: "Sat Sep 11, South Grant. A freshman from Long Island told me to ask her something. I sat down next to her and didn't." },
        blocks: [
          { t: 'p', text: "He came down two steps and sat beside her, in the place she had made. He drank some of the beer." },
          { t: 'p', text: "“Okay. He sits. He has a beverage.” She waited, and nothing came, and she nodded. “Strong and silent. Fine. I’ll do both parts, I’ve got the lungs.”" }
        ] }
    ] },
    { t: 'p', text: "She did both parts. She was good at it. She could not stand a silence and never let one get started. She told him the dining hall at Foster put corn in things. She told him nobody in Indiana honked, at anything, ever, and that she had stood at a crosswalk on Tenth for a full minute waiting for someone to be rude to her and been waved across by a truck. She told him her roommate said *ope.* He said “Yeah” where it went. He laughed twice, and both times it was real. It was the easiest thing he had done all day. He had only to sit there and let her talk." },
    { t: 'p', text: "Inside, somebody’s iPod was working through the Arcade Fire record that had come out in August, the one about the suburbs. The Christmas lights blinked along the gutter." },
    { t: 'p', text: "“It’s a weird night for a party,” she said. She said it to the yard. “I mean, I came. I’m not saying.”" },
    { t: 'p', text: "He drank." },
    { t: 'p', text: "“Okay, so.” She turned the cup round in her hands. For the first time she was not going fast. “There’s a guy across the street from us. There was. Mr. Corcoran. He was a firefighter, he had the house with the flag. He went in that morning and he didn’t come home. I was nine. So every year, tonight, my whole block walks down to the memorial, everybody, with the folding chairs, and then they come back and sit in the street. I’ve gone every year. This is the first one I’m not there.” She looked at the cup. “I called my mother at six. She put the phone out the window so I could hear the street.”" },
    { t: 'p', text: "The yard went on being loud. She had stopped, and left the next place for him. It was the only one she had left all night." },
    { t: 'p', text: "He knew what went there. Anybody would have. *What was he like. Could you hear them.* It was one question, and it would have cost him nothing but being a person on a step beside her for the length of her answer. He had it in his mouth. He found that he could not ask it. He had been in a room that afternoon with a television going, and he had no more room in him for the day, hers or anybody’s." },
    { t: 'p', text: "“That’s rough,” he said." },
    { t: 'p', text: "And he kissed her." },
    { t: 'p', text: "It was a good kiss. He knew how to make one. He put his hand at the side of her face and took his time, and she tasted of light beer and of spearmint gum. After a second of plain surprise she kissed him back with a great deal of energy and her fingers hooked in his sleeve." },
    { t: 'p', text: "When it was over she sat back and looked at him with her head on one side. She looked at him as she might someday look at a witness who had answered a different question from the one that was put. He watched her see what the kiss had been done in place of. Then he watched her decide to let that go, for tonight. She did it on purpose, as she did everything." },
    { t: 'p', text: "“Okay,” Alyssa said. “That’s one way to go.”" },
    { t: 'p', text: "She finished what was in her cup and set it on the step. She stood, and brushed off the seat of her jeans, and looked down at him." },
    { t: 'p', text: "“Walk me back to Foster?”" },
    { t: 'p', text: "It was a mile and more, north, clear across the campus. He stood up. She had had two beers in an hour and a half and he had had most of one. She went down the walk ahead of him in a straight line, quickly, and he went after her. She did not go back in to tell the two from her floor. She took out a phone, thumbed six words into it without breaking stride, and put it away." },
    { t: 'p', text: "She set the pace up Grant, and it was a New York pace. She talked the whole way: about the Colts jersey, and a professor who said *criminal justice* as if it were a trade school, and what an assistant district attorney made in the first year, which she knew to the dollar. At Third the light was against them. She stopped on the curb, still talking, and reached over without looking and took his hand." }
  ],
  next: 'foster'
})
