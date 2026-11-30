PART('michigan_wake', {
  title: "Victorians",
  location: "Briscoe Quad · 4th-floor lounge",
  time: "Sat Sep 26, 2009 · 3:20 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Michigan 36, Indiana 33, in Ann Arbor. They had led in the fourth quarter. “Hail to the Victors” was coming out of the caged TV, and Sully Sullivan was lying on the carpet with a towel over his face and his hands folded on his chest, like a man laid out in a front parlor for viewing." },
    { t: 'p', text: "Teo sat at his head. Tanner had removed his blazer, which nobody had ever seen him do, and hung it over a chair like crepe on a door. There had been a call. By half past three the lounge had five versions of it, and the ball was somewhere different in each." },
    { t: 'p', text: "“We lost by three,” Lincoln said. “Is this the correct amount of grief for three?”" },
    { t: 'p', text: "“We were *three and oh*, Linc.” Isaiah was in the windowsill seat, peeling his third banana. “We had one week of being a football school. Let the man lie in state.”" },
    { t: 'p', text: "Juice had not watched. He had been at his desk for nine hours and felt, he said, “incredible, statistically.” Zeta had had him to dinner four times. “I asked Hannah her favorite food,” he said. “Bench-partner reconnaissance. She said she doesn’t really have one. Who doesn’t have one?” Wes, who had never once heard her answer that question about herself, ate a chip." },
    { t: 'p', text: "“Zeta’s doing a thing Tuesday,” Juice said to the carpet. “Everybody’s invited. Tanner’s going. Tanner, you’re going.”" },
    { t: 'p', text: "“I’m going,” said Tanner, to the blazer on the chair. He did not say *we.* Isaiah peeled the banana a little slower." },
    { t: 'p', text: "Teo had Drew’s payment-plan sheet folded in four in his back pocket, and had not told anyone what he’d decided. He asked Wes about the Finite homework and nothing else. “Problem nine. The one with the bins.” He listened to the answer with great attention, a man with a bigger number in his pocket who would rather talk about a small one." },
    { t: 'p', text: "Sully had found a card under his door Thursday: no words, a ballpoint drawing of a whistle. It was taped to his door now, at eye level. He thought it was the funniest thing that had ever happened to him. He was the loosest man in the room, and it was three in the afternoon." },
    { t: 'p', text: "Naveen’s site had four hundred hits. “People will type anything,” he said, with the air of a scientist, “into a box marked *Anonymous.*” He had not known that a week ago. He seemed to be deciding what it was worth." },
    { t: 'p', text: "Lincoln had rewritten the set. The first line was now *My friends are here.*" },
    { t: 'p', text: "Isaiah’s manila envelope was on the sill beside him, sealed, addressed in his square hand. It had not gone anywhere on the twenty-fifth. “Monday,” he said. “They said Monday’s fine.” Two-a-days, day thirteen. He started the fourth." },
    { t: 'p', text: "Dani was on the arm of the couch in the staff polo, ten minutes off shift. She had the weather report, and she gave it to the TV. “My dad took a drive Thursday. Didn’t say where. Two hours each way.” She crunched her ice. Nobody said *Warsaw*." },
    { t: 'if', cond: "has('noraRingtoneKept')", then: [
      { t: 'p', text: "Then Wes’s pocket went off. “Mr. Brightside,” the opening bars, at full volume, into a room of the bereaved." },
      { t: 'p', text: "Sully sat up under the towel. “*Coming out of my cage—*”" },
      { t: 'p', text: "The whole floor took the second line. Tanner took it. Isaiah took it with the harmony. Lincoln, who had learned it Sunday, came in a word late and committed. Wes let it ring one bar longer than he had to, which everyone noticed and nobody remarked on." },
      { t: 'p', text: "“It’s a tax,” Dani told the room." }
    ], else: [
      { t: 'p', text: "Then Wes’s pocket went off: a marimba, polite, the factory tone. Nobody sang. He answered on the first ring." }
    ] },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "NORA · incoming call", time: '3:31 PM' }
    ] },
    { t: 'p', text: "He took it to the window at the end of the hall. Nora was in the darkroom at Carmel High on a Saturday; he could hear the fan and the safelight hum and the absence of anyone else." },
    { t: 'p', text: "“I developed the roll from the tailgate,” she said. “There’s one of your hands on a cooler. It’s good. I’m not sending it.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“There’s one of Mom looking at you and that girl. I’m not sending that either.” Water running somewhere, a tray being tipped. Then, in the same voice, as if it were the next frame on the contact sheet: “A kid at school said a Mahler’s at IU.”" },
    { t: 'p', text: "It was not a question. In a year and a half she had never once said the name to him on a phone." },
    { t: 'choice', id: 'e3m10_nora', style: 'dialogue', prompt: "“A kid at school said a Mahler’s at IU.”", options: [
      { tag: 'Truth', text: "“He’s here. I saw him. Nothing happened.”",
        fx: { stat: { 'nora.trust': 1 }, log: "Told Nora the truth on the phone." },
        blocks: [
          { t: 'p', text: "“Okay.” His word, in her mouth. A pause with a fan in it. “That’s the first time you’ve told me a thing before I had to find it out.”" },
          { t: 'p', text: "She hung up first." }
        ] },
      { tag: 'Question back', text: "“Who said that?”",
        fx: { stat: { 'nora.trust': -1 }, log: "Asked Nora who had told her." },
        blocks: [
          { t: 'p', text: "“*Wes.* That’s Mom’s move.”" },
          { t: 'p', text: "“…He’s here.”" },
          { t: 'p', text: "“I know he’s here. I said so. I wanted to see what you’d do.”" }
        ] },
      { tag: 'Handle', text: "“Don’t worry about it.”",
        fx: { stat: { 'nora.trust': -1, 'wes.temperFloor': 1 }, log: "Told Nora not to worry about it." },
        blocks: [
          { t: 'p', text: "Silence on the line, long enough to develop a print in." },
          { t: 'p', text: "“Cool. Yep. I’ll go not worry.” Click." }
        ] }
    ] },
    { t: 'p', text: "When he came back the band had finished and the TV had gone to a studio with men in suits being reasonable about it. Sully took the towel off his face and sat up like Lazarus with a hangover." },
    { t: 'p', text: "“There’s a party on the porch tonight,” he announced. “Last one before they decide who’s worth a damn. We’re gonna drink to the Wolverines’ health and mean none of it.”" }
  ],
  next: 'porch_three'
});
